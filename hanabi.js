/*The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var df=0,Lc=1,pf=2;var Fh=1,mf=2,qn=3,xi=0,Nt=1,Ut=2,mi=0,gi=1,na=2,Dc=3,Uc=4,gf=5,Di=100,vf=101,xf=102,yf=103,_f=104,Mf=200,bf=201,Sf=202,wf=203,yo=204,_o=205,Tf=206,Ef=207,Af=208,Cf=209,Rf=210,If=211,Pf=212,Lf=213,Df=214,Mo=0,bo=1,So=2,vs=3,wo=4,To=5,Eo=6,Ao=7,Oh=0,Uf=1,Nf=2,vi=0,Ff=1,Of=2,zf=3,Bf=4,kf=5,Vf=6,Hf=7;var zh=300,xs=301,ys=302,Co=303,Ro=304,ba=306,Io=1e3,Fi=1001,Po=1002,jt=1003,Gf=1004;var Er=1005;var Kt=1006,Wa=1007;var Oi=1008;var Mn=1009,Bh=1010,kh=1011,Qs=1012,Dl=1013,zi=1014,Nn=1015,Gi=1016,Ul=1017,Nl=1018,_s=1020,Vh=35902,Hh=1021,Gh=1022,_n=1023,Wh=1024,Xh=1025,ps=1026,Ms=1027,or=1028,Fl=1029,qh=1030,Ol=1031;var zl=1033,Kr=33776,jr=33777,Qr=33778,ea=33779,Lo=35840,Do=35841,Uo=35842,No=35843,Fo=36196,Oo=37492,zo=37496,Bo=37808,ko=37809,Vo=37810,Ho=37811,Go=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,Zo=37817,$o=37818,Jo=37819,Ko=37820,jo=37821,ta=36492,Qo=36494,el=36495,Yh=36283,tl=36284,nl=36285,il=36286;var ia=2300,sl=2301,Xa=2302,Nc=2400,Fc=2401,Oc=2402;var Wf=3200,Xf=3201;var qf=0,Yf=1,pi="",on="srgb",ws="srgb-linear",Sa="linear",st="srgb";var Ki=7680;var zc=519,Zf=512,$f=513,Jf=514,Zh=515,Kf=516,jf=517,Qf=518,ed=519,Bc=35044;var kc="300 es",Zn=2e3,sa=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vc=1234567,Js=Math.PI/180,er=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function Bl(i,e){return(i%e+e)%e}function td(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function nd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ks(i,e,t){return(1-t)*i+t*e}function id(i,e,t,n){return Ks(i,e,1-Math.exp(-t*n))}function sd(i,e=1){return e-Math.abs(Bl(i,e*2)-e)}function rd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ld(i,e){return i+Math.random()*(e-i)}function cd(i){return i*(.5-Math.random())}function hd(i){i!==void 0&&(Vc=i);let e=Vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ud(i){return i*Js}function fd(i){return i*er}function dd(i){return(i&i-1)===0&&i!==0}function pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $h={DEG2RAD:Js,RAD2DEG:er,generateUUID:Ts,clamp:Vt,euclideanModulo:Bl,mapLinear:td,inverseLerp:nd,lerp:Ks,damp:id,pingpong:sd,smoothstep:rd,smootherstep:ad,randInt:od,randFloat:ld,randFloatSpread:cd,seededRandom:hd,degToRad:ud,radToDeg:fd,isPowerOfTwo:dd,ceilPowerOfTwo:pd,floorPowerOfTwo:md,setQuaternionFromProperEuler:gd,normalize:Bt,denormalize:fs},Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],S=s[1],w=s[4],M=s[7],R=s[2],E=s[5],A=s[8];return r[0]=o*v+a*S+l*R,r[3]=o*m+a*w+l*E,r[6]=o*d+a*M+l*A,r[1]=c*v+u*S+f*R,r[4]=c*m+u*w+f*E,r[7]=c*d+u*M+f*A,r[2]=h*v+p*S+g*R,r[5]=h*m+p*w+g*E,r[8]=h*d+p*M+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=t*f+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new Fe;function Jh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=ra("canvas");return i.style.display="block",i}var Hc={};function Zs(i){i in Hc||(Hc[i]=!0,console.warn(i))}function xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function yd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _d(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ye={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gc=[.64,.33,.3,.6,.15,.06],Wc=[.2126,.7152,.0722],Xc=[.3127,.329],qc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[ws]:{primaries:Gc,whitePoint:Xc,transfer:Sa,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:Wc,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:Gc,whitePoint:Xc,transfer:st,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:Wc,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var ji,rl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ji===void 0&&(ji=ra("canvas")),ji.width=e.width,ji.height=e.height;let n=ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ya(s[o].image)):r.push(Ya(s[o]))}else r=Ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,Qt=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Kt,o=Oi,a=_n,l=Mn,c=i.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ts(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Io:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Io:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=zh;Qt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(p+1)/2,R=(d+1)/2,E=(u+h)/4,A=(f+v)/4,I=(g+m)/4;return w>M&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=A/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=I/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-v)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==h||c!==p||u!==g){let m=1-a,d=l*h+c*p+u*g+f*v,S=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let R=Math.sqrt(w),E=Math.atan2(R,d*S);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let M=a*S;if(l=l*m+h*M,c=c*m+p*M,u=u*m+g*M,f=f*m+v*M,m===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*p-c*h,e[t+1]=l*g+u*h+c*f-a*p,e[t+2]=c*g+u*p+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new O,Zc=new bn,Sn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Cr.subVectors(this.max,Hs),Qi.subVectors(e.a,Hs),es.subVectors(e.b,Hs),ts.subVectors(e.c,Hs),li.subVectors(es,Qi),ci.subVectors(ts,es),Ei.subVectors(Qi,ts);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ei.z,Ei.y,li.z,0,-li.x,ci.z,0,-ci.x,Ei.z,0,-Ei.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ei.y,Ei.x,0];return!$a(t,Qi,es,ts,Cr)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,Qi,es,ts,Cr))?!1:(Rr.crossVectors(li,ci),t=[Rr.x,Rr.y,Rr.z],$a(t,Qi,es,ts,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vn=[new O,new O,new O,new O,new O,new O,new O,new O],vn=new O,Ar=new Sn,Qi=new O,es=new O,ts=new O,li=new O,ci=new O,Ei=new O,Hs=new O,Cr=new O,Rr=new O,Ai=new O;function $a(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);let a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Sd=new Sn,Gs=new O,Ja=new O,wn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Ja)),this.expandByPoint(Gs.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new O,Ka=new O,Ir=new O,hi=new O,ja=new O,Pr=new O,Qa=new O,la=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ka.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Ka);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ir),a=hi.dot(this.direction),l=-hi.dot(Ir),c=hi.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let v=1/u;f*=v,h*=v,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ka).addScaledVector(Ir,h),p}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){ja.subVectors(t,e),Pr.subVectors(n,e),Qa.crossVectors(ja,Pr);let o=this.direction.dot(Qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let l=a*this.direction.dot(Pr.crossVectors(hi,Pr));if(l<0)return null;let c=a*this.direction.dot(ja.cross(hi));if(c<0||l+c>o)return null;let u=-a*hi.dot(Qa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,o,a,l,c,u,f,h,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,p,g,v,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,g=c*u,v=c*f;t[0]=h+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,g=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,Td)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ui.crossVectors(n,$t),ui.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ui.crossVectors(n,$t)),ui.normalize(),Lr.crossVectors($t,ui),s[0]=ui.x,s[4]=Lr.x,s[8]=$t.x,s[1]=ui.y,s[5]=Lr.y,s[9]=$t.y,s[2]=ui.z,s[6]=Lr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],S=n[3],w=n[7],M=n[11],R=n[15],E=s[0],A=s[4],I=s[8],b=s[12],x=s[1],C=s[5],k=s[9],N=s[13],V=s[2],$=s[6],G=s[10],K=s[14],H=s[3],ee=s[7],ce=s[11],_e=s[15];return r[0]=o*E+a*x+l*V+c*H,r[4]=o*A+a*C+l*$+c*ee,r[8]=o*I+a*k+l*G+c*ce,r[12]=o*b+a*N+l*K+c*_e,r[1]=u*E+f*x+h*V+p*H,r[5]=u*A+f*C+h*$+p*ee,r[9]=u*I+f*k+h*G+p*ce,r[13]=u*b+f*N+h*K+p*_e,r[2]=g*E+v*x+m*V+d*H,r[6]=g*A+v*C+m*$+d*ee,r[10]=g*I+v*k+m*G+d*ce,r[14]=g*b+v*N+m*K+d*_e,r[3]=S*E+w*x+M*V+R*H,r[7]=S*A+w*C+M*$+R*ee,r[11]=S*I+w*k+M*G+R*ce,r[15]=S*b+w*N+M*K+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*l*f-s*c*f-r*a*h+n*c*h+s*a*p-n*l*p)+v*(+t*l*p-t*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+m*(+t*c*f-t*a*p-r*o*f+n*o*p+r*a*u-n*c*u)+d*(-s*a*u-t*l*f+t*a*h+s*o*f-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],S=f*m*c-v*h*c+v*l*p-a*m*p-f*l*d+a*h*d,w=g*h*c-u*m*c-g*l*p+o*m*p+u*l*d-o*h*d,M=u*v*c-g*f*c+g*a*p-o*v*p-u*a*d+o*f*d,R=g*f*l-u*v*l-g*a*h+o*v*h+u*a*m-o*f*m,E=t*S+n*w+s*M+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=S*A,e[1]=(v*h*r-f*m*r-v*s*p+n*m*p+f*s*d-n*h*d)*A,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*d+n*l*d)*A,e[3]=(f*l*r-a*h*r-f*s*c+n*h*c+a*s*p-n*l*p)*A,e[4]=w*A,e[5]=(u*m*r-g*h*r+g*s*p-t*m*p-u*s*d+t*h*d)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*A,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*p+t*l*p)*A,e[8]=M*A,e[9]=(g*f*r-u*v*r-g*n*p+t*v*p+u*n*d-t*f*d)*A,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*d+t*a*d)*A,e[11]=(u*a*r-o*f*r-u*n*c+t*f*c+o*n*p-t*a*p)*A,e[12]=R*A,e[13]=(u*v*s-g*f*s+g*n*h-t*v*h-u*n*m+t*f*m)*A,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*A,e[15]=(o*f*s-u*a*s+u*n*l-t*f*l-o*n*h+t*a*h)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,g=r*f,v=o*u,m=o*f,d=a*f,S=l*c,w=l*u,M=l*f,R=n.x,E=n.y,A=n.z;return s[0]=(1-(v+d))*R,s[1]=(p+M)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(h+d))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+w)*A,s[9]=(m-S)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);let c=1/r,u=1/o,f=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Zn){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),h=(n+s)/(n-s),p,g;if(a===Zn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn){let l=this.elements,c=1/(t-e),u=1/(n-s),f=1/(o-r),h=(t+e)*c,p=(n+s)*u,g,v;if(a===Zn)g=(o+r)*f,v=-2*f;else if(a===sa)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new O,xn=new ft,wd=new O(0,0,0),Td=new O(1,1,1),ui=new O,Lr=new O,$t=new O,$c=new ft,Jc=new bn,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ed=0,Kc=new O,is=new bn,Gn=new ft,Dr=new O,Ws=new O,Ad=new O,Cd=new bn,jc=new O(1,0,0),Qc=new O(0,1,0),eh=new O(0,0,1),th={type:"added"},Rd={type:"removed"},ss={type:"childadded",child:null},eo={type:"childremoved",child:null},qt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new hn,n=new bn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Fe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ws,Dr,this.up):Gn.lookAt(Dr,Ws,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Gn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rd),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new O(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new O,Wn=new O,to=new O,Xn=new O,rs=new O,as=new O,nh=new O,no=new O,io=new O,so=new O,ro=new it,ao=new it,oo=new it,Ui=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Wn.subVectors(n,t),to.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(Wn),l=yn.dot(to),c=Wn.dot(Wn),u=Wn.dot(to),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ro.setScalar(0),ao.setScalar(0),oo.setScalar(0),ro.fromBufferAttribute(e,t),ao.fromBufferAttribute(e,n),oo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ro,r.x),o.addScaledVector(ao,r.y),o.addScaledVector(oo,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Wn.subVectors(e,t),yn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),yn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rs.subVectors(s,n),as.subVectors(r,n),no.subVectors(e,n);let l=rs.dot(no),c=as.dot(no);if(l<=0&&c<=0)return t.copy(n);io.subVectors(e,s);let u=rs.dot(io),f=as.dot(io);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(rs,o);so.subVectors(e,r);let p=rs.dot(so),g=as.dot(so);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(as,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return nh.subVectors(r,s),a=(f-u)/(f-u+(p-g)),t.copy(s).addScaledVector(nh,a);let d=1/(m+v+h);return o=v*d,a=h*d,t.copy(n).addScaledVector(rs,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Bl(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lo(o,r,e+1/3),this.g=lo(o,r,e),this.b=lo(o,r,e-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Ye.fromWorkingColorSpace(Dt.copy(this),e),Math.round(Vt(Dt.r*255,0,255))*65536+Math.round(Vt(Dt.g*255,0,255))*256+Math.round(Vt(Dt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,s=Dt.g,r=Dt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=on){Ye.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,s=Dt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Ur);let n=Ks(fi.h,Ur.h,t),s=Ks(fi.s,Ur.s,t),r=Ks(fi.l,Ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Ze;Ze.NAMES=Kh;var Id=0,Bi=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ts(),this.name="",this.blending=gi,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=_o,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ha=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new O,Nr=new Je,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}};var ua=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fa=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pd=0,an=new ft,co=new qt,os=new O,Jt=new Sn,Xs=new Sn,wt=new O,Ft=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?fa:ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(Jt.min,Xs.min),Jt.expandByPoint(wt),wt.addVectors(Jt.max,Xs.max),Jt.expandByPoint(wt)):(Jt.expandByPoint(Xs.min),Jt.expandByPoint(Xs.max))}Jt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)wt.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),wt.add(os)),s=Math.max(s,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new O,l[I]=new O;let c=new O,u=new O,f=new O,h=new Je,p=new Je,g=new Je,v=new O,m=new O;function d(I,b,x){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,x),h.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),u.sub(c),f.sub(c),p.sub(h),g.sub(h);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[I].add(v),a[b].add(v),a[x].add(v),l[I].add(m),l[b].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,b=S.length;I<b;++I){let x=S[I],C=x.start,k=x.count;for(let N=C,V=C+k;N<V;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new O,M=new O,R=new O,E=new O;function A(I){R.fromBufferAttribute(s,I),E.copy(R);let b=a[I];w.copy(b),w.sub(R.multiplyScalar(R.dot(b))).normalize(),M.crossVectors(E,b);let C=M.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,C)}for(let I=0,b=S.length;I<b;++I){let x=S[I],C=x.start,k=x.count;for(let N=C,V=C+k;N<V;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new Ct(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new ft,Ci=new la,Fr=new wn,sh=new O,Or=new O,zr=new O,Br=new O,ho=new O,kr=new O,rh=new O,Vr=new O,gt=class extends qt{constructor(e=new Ft,t=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(ho.fromBufferAttribute(f,e),o?kr.addScaledVector(ho,u):kr.addScaledVector(ho.sub(t),u))}t.add(kr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(Fr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Fr,sh)===null||Ci.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ih.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,R=w;M<R;M+=3){let E=a.getX(M),A=a.getX(M+1),I=a.getX(M+2);s=Hr(this,d,e,n,c,u,f,E,A,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let S=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=Hr(this,o,e,n,c,u,f,S,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],d=o[m.materialIndex],S=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,R=w;M<R;M+=3){let E=M,A=M+1,I=M+2;s=Hr(this,d,e,n,c,u,f,E,A,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let S=m,w=m+1,M=m+2;s=Hr(this,o,e,n,c,u,f,S,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ld(i,e,t,n,s,r,o,a){let l;if(e.side===Nt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:i}}function Hr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Or),i.getVertexPosition(l,zr),i.getVertexPosition(c,Br);let u=Ld(i,e,t,n,Or,zr,Br,rh);if(u){let f=new O;Ui.getBarycoord(rh,Or,zr,Br,f),s&&(u.uv=Ui.getInterpolatedAttribute(s,a,l,c,f,new Je)),r&&(u.uv1=Ui.getInterpolatedAttribute(r,a,l,c,f,new Je)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new O,materialIndex:0};Ui.getNormal(Or,zr,Br,h.normal),u.face=h,u.barycoord=f}return u}var tr=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(f,2));function g(v,m,d,S,w,M,R,E,A,I,b){let x=M/A,C=R/I,k=M/2,N=R/2,V=E/2,$=A+1,G=I+1,K=0,H=0,ee=new O;for(let ce=0;ce<G;ce++){let _e=ce*C-N;for(let De=0;De<$;De++){let He=De*x-k;ee[v]=He*S,ee[m]=_e*w,ee[d]=V,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[d]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),f.push(De/A),f.push(1-ce/I),K+=1}}for(let ce=0;ce<I;ce++)for(let _e=0;_e<A;_e++){let De=h+_e+$*ce,He=h+_e+$*(ce+1),X=h+(_e+1)+$*(ce+1),Q=h+(_e+1)+$*ce;l.push(De,He,Q),l.push(He,X,Q),H+=6}a.addGroup(p,H,b),p+=H,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Ud={clone:bs,merge:kt},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},da=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new O,ah=new Je,oh=new Je,Ht=class extends da{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,ah,oh),t.subVectors(oh,ah)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,ll=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(ls,cs,e,t);s.layers=this.layers,this.add(s);let r=new Ht(ls,cs,e,t);r.layers=this.layers,this.add(r);let o=new Ht(ls,cs,e,t);o.layers=this.layers,this.add(o);let a=new Ht(ls,cs,e,t);a.layers=this.layers,this.add(a);let l=new Ht(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new Ht(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pa=class extends Qt{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:xs,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tr(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:mi});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Kt),new ll(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},uo=new O,Od=new O,zd=new Fe,Yn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uo.subVectors(n,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zd.getNormalMatrix(e),s=this.coplanarPoint(uo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new wn,Gr=new O,ma=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],S=s[13],w=s[14],M=s[15];if(n[0].setComponents(l-r,h-c,m-p,M-d).normalize(),n[1].setComponents(l+r,h+c,m+p,M+d).normalize(),n[2].setComponents(l+o,h+u,m+g,M+S).normalize(),n[3].setComponents(l-o,h-u,m-g,M-S).normalize(),n[4].setComponents(l-a,h-f,m-v,M-w).normalize(),t===Zn)n[5].setComponents(l+a,h+f,m+v,M+w).normalize();else if(t===sa)n[5].setComponents(a,f,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bd(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jn=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let S=d*h-o;for(let w=0;w<c;w++){let M=w*f-r;g.push(M,-S,0),v.push(0,0,1),m.push(w/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){let w=S+c*d,M=S+c*(d+1),R=S+1+c*(d+1),E=S+1+c*d;p.push(w,M,E),p.push(M,R,E)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,zp=`struct PhysicalMaterial {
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
}`,Bp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:kd,alphahash_pars_fragment:Vd,alphamap_fragment:Hd,alphamap_pars_fragment:Gd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:$d,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:ep,clipping_planes_fragment:tp,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:vp,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:_p,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:bp,fog_vertex:Sp,fog_pars_vertex:wp,fog_fragment:Tp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Up,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:zp,lights_fragment_begin:Bp,lights_fragment_maps:kp,lights_fragment_end:Vp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:$p,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:em,morphtarget_pars_vertex:tm,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:vm,dithering_pars_fragment:xm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:bm,shadowmap_vertex:Sm,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:Am,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:zm,background_vert:Bm,background_frag:km,backgroundCube_vert:Vm,backgroundCube_frag:Hm,cube_vert:Gm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:$m,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:eg,meshlambert_vert:tg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:ag,meshphong_vert:og,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:vg,sprite_frag:xg},re={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Un={basic:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:kt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:kt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:kt([re.points,re.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:kt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:kt([re.common,re.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:kt([re.sprite,re.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:kt([re.common,re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:kt([re.lights,re.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Un.physical={uniforms:kt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Wr={r:0,b:0,g:0},Ii=new hn,yg=new ft;function _g(i,e,t,n,s,r,o){let a=new Ze(0),l=r===!0?0:1,c,u,f=null,h=0,p=null;function g(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?t:e).get(w)),w}function v(S){let w=!1,M=g(S);M===null?d(a,l):M&&M.isColor&&(d(M,1),w=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,w){let M=g(w);M&&(M.isCubeTexture||M.mapping===ba)?(u===void 0&&(u=new gt(new tr(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:bs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ii.copy(w.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Ii)),u.material.toneMapped=Ye.getTransfer(M.colorSpace)!==st,(f!==M||h!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new gt(new Jn(2,2),new un({name:"BackgroundMaterial",uniforms:bs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(M.colorSpace)!==st,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,w){S.getRGB(Wr,jh(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),l=w,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:v,addToRenderList:m}}function Mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(x,C,k,N,V){let $=!1,G=f(N,k,C);r!==G&&(r=G,c(r.object)),$=p(x,N,k,V),$&&g(x,N,k,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(x,C,k,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function f(x,C,k){let N=k.wireframe===!0,V=n[x.id];V===void 0&&(V={},n[x.id]=V);let $=V[C.id];$===void 0&&($={},V[C.id]=$);let G=$[N];return G===void 0&&(G=h(l()),$[N]=G),G}function h(x){let C=[],k=[],N=[];for(let V=0;V<t;V++)C[V]=0,k[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:N,object:x,attributes:{},index:null}}function p(x,C,k,N){let V=r.attributes,$=C.attributes,G=0,K=k.getAttributes();for(let H in K)if(K[H].location>=0){let ce=V[H],_e=$[H];if(_e===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(_e=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(_e=x.instanceColor)),ce===void 0||ce.attribute!==_e||_e&&ce.data!==_e.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(x,C,k,N){let V={},$=C.attributes,G=0,K=k.getAttributes();for(let H in K)if(K[H].location>=0){let ce=$[H];ce===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor));let _e={};_e.attribute=ce,ce&&ce.data&&(_e.data=ce.data),V[H]=_e,G++}r.attributes=V,r.attributesNum=G,r.index=N}function v(){let x=r.newAttributes;for(let C=0,k=x.length;C<k;C++)x[C]=0}function m(x){d(x,0)}function d(x,C){let k=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;k[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),V[x]!==C&&(i.vertexAttribDivisor(x,C),V[x]=C)}function S(){let x=r.newAttributes,C=r.enabledAttributes;for(let k=0,N=C.length;k<N;k++)C[k]!==x[k]&&(i.disableVertexAttribArray(k),C[k]=0)}function w(x,C,k,N,V,$,G){G===!0?i.vertexAttribIPointer(x,C,k,V,$):i.vertexAttribPointer(x,C,k,N,V,$)}function M(x,C,k,N){v();let V=N.attributes,$=k.getAttributes(),G=C.defaultAttributeValues;for(let K in $){let H=$[K];if(H.location>=0){let ee=V[K];if(ee===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),ee!==void 0){let ce=ee.normalized,_e=ee.itemSize,De=e.get(ee);if(De===void 0)continue;let He=De.buffer,X=De.type,Q=De.bytesPerElement,ge=X===i.INT||X===i.UNSIGNED_INT||ee.gpuType===Dl;if(ee.isInterleavedBufferAttribute){let se=ee.data,Se=se.stride,Ce=ee.offset;if(se.isInstancedInterleavedBuffer){for(let Be=0;Be<H.locationSize;Be++)d(H.location+Be,se.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Be=0;Be<H.locationSize;Be++)m(H.location+Be);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Be=0;Be<H.locationSize;Be++)w(H.location+Be,_e/H.locationSize,X,ce,Se*Q,(Ce+_e/H.locationSize*Be)*Q,ge)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)d(H.location+se,ee.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);i.bindBuffer(i.ARRAY_BUFFER,He);for(let se=0;se<H.locationSize;se++)w(H.location+se,_e/H.locationSize,X,ce,_e*Q,_e/H.locationSize*se*Q,ge)}}else if(G!==void 0){let ce=G[K];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(H.location,ce);break;case 3:i.vertexAttrib3fv(H.location,ce);break;case 4:i.vertexAttrib4fv(H.location,ce);break;default:i.vertexAttrib1fv(H.location,ce)}}}}S()}function R(){I();for(let x in n){let C=n[x];for(let k in C){let N=C[k];for(let V in N)u(N[V].object),delete N[V];delete C[k]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let k in C){let N=C[k];for(let V in N)u(N[V].object),delete N[V];delete C[k]}delete n[x.id]}function A(x){for(let C in n){let k=n[C];if(k[x.id]===void 0)continue;let N=k[x.id];for(let V in N)u(N[V].object),delete N[V];delete k[x.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function bg(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function l(c,u,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==_n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Nn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:R,maxSamples:E}}function wg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,w=S*4,M=d.clippingState||null;l.value=M,M=u(g,h,w,p);for(let R=0;R!==w;++R)M[R]=t[R];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,M=p;w!==v;++w,M+=4)o.copy(f[w]).applyMatrix4(S,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Tg(i){let e=new WeakMap;function t(o,a){return a===Co?o.mapping=xs:a===Ro&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Co||a===Ro)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var nr=class extends da{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ds=4,lh=[.125,.215,.35,.446,.526,.582],Ni=20,fo=new nr,ch=new Ze,po=null,mo=0,go=0,vo=!1,Li=(1+Math.sqrt(5))/2,hs=1/Li,hh=[new O(-Li,hs,0),new O(Li,hs,0),new O(-hs,0,Li),new O(hs,0,Li),new O(0,Li,-hs),new O(0,Li,hs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(po,mo,go),this._renderer.xr.enabled=vo,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Gi,format:_n,colorSpace:ws,depthBuffer:!1},s=uh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=Ag(r,e,t)}return s}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,n,s){let a=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(ch),u.toneMapping=vi,u.autoClear=!1;let p=new ha({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),g=new gt(new tr,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(ch),v=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let w=this._cubeSize;Xr(s,S*w,d>2?w:0,w,w),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xs||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Xr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hh[(s-r-1)%hh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new gt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ni-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let d=[],S=0;for(let A=0;A<Ni;++A){let I=A/v,b=Math.exp(-I*I/2);d.push(b),A===0?S+=b:A<m&&(S+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/S;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:w}=this;h.dTheta.value=g,h.mipInt.value=w-n;let M=this._sizeLods[s],R=3*M*(s>w-ds?s-w+ds:0),E=4*(this._cubeSize-M);Xr(t,R,E,3*M,2*M),l.setRenderTarget(t),l.render(f,fo)}};function Eg(i){let e=[],t=[],n=[],s=i,r=i-ds+1+lh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ds?l=lh[o-i+ds-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,v=3,m=2,d=1,S=new Float32Array(v*g*p),w=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,I=E>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];S.set(b,v*g*E),w.set(h,m*g*E);let x=[E,E,E,E,E,E];M.set(x,d*g*E)}let R=new Ft;R.setAttribute("position",new Ct(S,v)),R.setAttribute("uv",new Ct(w,m)),R.setAttribute("faceIndex",new Ct(M,d)),e.push(R),s>ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uh(i,e,t){let n=new cn(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ag(i,e,t){let n=new Float32Array(Ni),s=new O(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function fh(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function dh(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function Cg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Co||l===Ro,u=l===xs||l===ys;if(c||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ga(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new ga(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,e,t,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let v=h.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(f){let h=[],p=f.index,g=f.attributes.position,v=0;if(p!==null){let S=p.array;v=p.version;for(let w=0,M=S.length;w<M;w+=3){let R=S[w+0],E=S[w+1],A=S[w+2];h.push(R,E,E,A,A,R)}}else if(g!==void 0){let S=g.array;v=g.version;for(let w=0,M=S.length/3-1;w<M;w+=3){let R=w+0,E=w+1,A=w+2;h.push(R,E,E,A,A,R)}}else return;let m=new(Jh(h)?fa:ua)(h,1);m.version=v;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Pg(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*o),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(h,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,v,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*v[S];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,e,t){let n=new WeakMap,s=new it;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*R*4*f),A=new oa(E,M,R,f);A.type=Nn,A.needsUpdate=!0;let I=w*4;for(let x=0;x<f;x++){let C=m[x],k=d[x],N=S[x],V=M*R*4*x;for(let $=0;$<C.count;$++){let G=$*I;p===!0&&(s.fromBufferAttribute(C,$),E[V+G+0]=s.x,E[V+G+1]=s.y,E[V+G+2]=s.z,E[V+G+3]=0),g===!0&&(s.fromBufferAttribute(k,$),E[V+G+4]=s.x,E[V+G+5]=s.y,E[V+G+6]=s.z,E[V+G+7]=0),v===!0&&(s.fromBufferAttribute(N,$),E[V+G+8]=s.x,E[V+G+9]=s.y,E[V+G+10]=s.z,E[V+G+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new Je(M,R)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ug(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var va=class extends Qt{constructor(e,t,n,s,r,o,a,l,c,u=ps){if(u!==ps&&u!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ps&&(n=zi),n===void 0&&u===Ms&&(n=_s),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eu=new Qt,ph=new va(1,1),tu=new oa,nu=new ol,iu=new pa,mh=[],gh=[],vh=new Float32Array(16),xh=new Float32Array(9),yh=new Float32Array(4);function Es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mh[s];if(r===void 0&&(r=new Float32Array(s),mh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wa(i,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Mt(t,n)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),Mt(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(_t(t,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),Mt(t,n)}}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ph.compareFunction=Zh,r=ph):r=eu,t.setTexture2D(e||r,s)}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nu,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||iu,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tu,s)}function e0(i){switch(i){case 5126:return Ng;case 35664:return Fg;case 35665:return Og;case 35666:return zg;case 35674:return Bg;case 35675:return kg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function t0(i,e){i.uniform1fv(this.addr,e)}function n0(i,e){let t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function i0(i,e){let t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function s0(i,e){let t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function r0(i,e){let t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a0(i,e){let t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o0(i,e){let t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function l0(i,e){i.uniform1iv(this.addr,e)}function c0(i,e){i.uniform2iv(this.addr,e)}function h0(i,e){i.uniform3iv(this.addr,e)}function u0(i,e){i.uniform4iv(this.addr,e)}function f0(i,e){i.uniform1uiv(this.addr,e)}function d0(i,e){i.uniform2uiv(this.addr,e)}function p0(i,e){i.uniform3uiv(this.addr,e)}function m0(i,e){i.uniform4uiv(this.addr,e)}function g0(i,e,t){let n=this.cache,s=e.length,r=wa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eu,r[o])}function v0(i,e,t){let n=this.cache,s=e.length,r=wa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nu,r[o])}function x0(i,e,t){let n=this.cache,s=e.length,r=wa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||iu,r[o])}function y0(i,e,t){let n=this.cache,s=e.length,r=wa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tu,r[o])}function _0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return d0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return y0}}var hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e0(t.type)}},ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}},fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xo=/(\w+)(\])?(\[|\.)?/g;function _h(i,e){i.seq.push(e),i.map[e.id]=e}function M0(i,e,t){let n=i.name,s=n.length;for(xo.lastIndex=0;;){let r=xo.exec(n),o=xo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_h(t,c===void 0?new hl(a,i,e):new ul(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new fl(a),_h(t,f)),t=f}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);M0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Mh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b0=37297,S0=0;function w0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bh=new Fe;function T0(i){Ye._getMatrix(bh,Ye.workingColorSpace,i);let e=`mat3( ${bh.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+w0(i.getShaderSource(e),o)}else return s}function E0(i,e){let t=T0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function A0(i,e){let t;switch(e){case Ff:t="Linear";break;case Of:t="Reinhard";break;case zf:t="Cineon";break;case Bf:t="ACESFilmic";break;case Vf:t="AgX";break;case Hf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qr=new O;function C0(){Ye.getLuminanceCoefficients(qr);let i=qr.x.toFixed(4),e=qr.y.toFixed(4),t=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function I0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $s(i){return i!==""}function wh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Th(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(L0,U0)}var D0=new Map;function U0(i,e){let t=ze[e];if(t===void 0){let n=D0.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dl(t)}var N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(N0,F0)}function F0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ah(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function z0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case ys:e="ENVMAP_TYPE_CUBE";break;case ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ys&&(e="ENVMAP_MODE_REFRACTION"),e}function k0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oh:e="ENVMAP_BLENDING_MULTIPLY";break;case Uf:e="ENVMAP_BLENDING_MIX";break;case Nf:e="ENVMAP_BLENDING_ADD";break}return e}function V0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=O0(t),c=z0(t),u=B0(t),f=k0(t),h=V0(t),p=R0(t),g=I0(r),v=s.createProgram(),m,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),d.length>0&&(d+=`
`)):(m=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),d=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ze.tonemapping_pars_fragment:"",t.toneMapping!==vi?A0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,E0("linearToOutputTexel",t.outputColorSpace),C0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=dl(o),o=wh(o,t),o=Th(o,t),a=dl(a),a=wh(a,t),a=Th(a,t),o=Eh(o),a=Eh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=S+m+o,M=S+d+a,R=Mh(s,s.VERTEX_SHADER,w),E=Mh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(E).trim(),$=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,E);else{let K=Sh(s,R,"vertex"),H=Sh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+K+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||V==="")&&(G=!1);G&&(C.diagnostics={runnable:$,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:d}})}s.deleteShader(R),s.deleteShader(E),I=new gs(s,v),b=P0(s,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,b0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}var G0=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ml(e),t.set(e,n)),n}},ml=class{constructor(e){this.id=G0++,this.code=e,this.usedTimes=0}};function W0(i,e,t,n,s,r,o){let a=new ca,l=new pl,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,x,C,k,N){let V=k.fog,$=N.geometry,G=b.isMeshStandardMaterial?k.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),H=K&&K.mapping===ba?K.image.height:null,ee=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_e=ce!==void 0?ce.length:0,De=0;$.morphAttributes.position!==void 0&&(De=1),$.morphAttributes.normal!==void 0&&(De=2),$.morphAttributes.color!==void 0&&(De=3);let He,X,Q,ge;if(ee){let nt=Un[ee];He=nt.vertexShader,X=nt.fragmentShader}else He=b.vertexShader,X=b.fragmentShader,l.update(b),Q=l.getVertexShaderID(b),ge=l.getFragmentShaderID(b);let se=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,Be=N.isBatchedMesh===!0,rt=!!b.map,Ve=!!b.matcap,dt=!!K,U=!!b.aoMap,sn=!!b.lightMap,Ge=!!b.bumpMap,We=!!b.normalMap,Te=!!b.displacementMap,ct=!!b.emissiveMap,we=!!b.metalnessMap,T=!!b.roughnessMap,y=b.anisotropy>0,F=b.clearcoat>0,Y=b.dispersion>0,J=b.iridescence>0,q=b.sheen>0,Me=b.transmission>0,le=y&&!!b.anisotropyMap,de=F&&!!b.clearcoatMap,qe=F&&!!b.clearcoatNormalMap,te=F&&!!b.clearcoatRoughnessMap,pe=J&&!!b.iridescenceMap,Ee=J&&!!b.iridescenceThicknessMap,Re=q&&!!b.sheenColorMap,me=q&&!!b.sheenRoughnessMap,Xe=!!b.specularMap,Oe=!!b.specularColorMap,at=!!b.specularIntensityMap,P=Me&&!!b.transmissionMap,ae=Me&&!!b.thicknessMap,W=!!b.gradientMap,Z=!!b.alphaMap,fe=b.alphaTest>0,he=!!b.alphaHash,Ue=!!b.extensions,xt=vi;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Pt={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:He,fragmentShader:X,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Be,batchingColor:Be&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ws,alphaToCoverage:!!b.alphaToCoverage,map:rt,matcap:Ve,envMap:dt,envMapMode:dt&&K.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:sn,bumpMap:Ge,normalMap:We,displacementMap:h&&Te,emissiveMap:ct,normalMapObjectSpace:We&&b.normalMapType===Yf,normalMapTangentSpace:We&&b.normalMapType===qf,metalnessMap:we,roughnessMap:T,anisotropy:y,anisotropyMap:le,clearcoat:F,clearcoatMap:de,clearcoatNormalMap:qe,clearcoatRoughnessMap:te,dispersion:Y,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Ee,sheen:q,sheenColorMap:Re,sheenRoughnessMap:me,specularMap:Xe,specularColorMap:Oe,specularIntensityMap:at,transmission:Me,transmissionMap:P,thicknessMap:ae,gradientMap:W,opaque:b.transparent===!1&&b.blending===gi&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:fe,alphaHash:he,combine:b.combine,mapUv:rt&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:sn&&v(b.lightMap.channel),bumpMapUv:Ge&&v(b.bumpMap.channel),normalMapUv:We&&v(b.normalMap.channel),displacementMapUv:Te&&v(b.displacementMap.channel),emissiveMapUv:ct&&v(b.emissiveMap.channel),metalnessMapUv:we&&v(b.metalnessMap.channel),roughnessMapUv:T&&v(b.roughnessMap.channel),anisotropyMapUv:le&&v(b.anisotropyMap.channel),clearcoatMapUv:de&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(b.sheenRoughnessMap.channel),specularMapUv:Xe&&v(b.specularMap.channel),specularColorMapUv:Oe&&v(b.specularColorMap.channel),specularIntensityMapUv:at&&v(b.specularIntensityMap.channel),transmissionMapUv:P&&v(b.transmissionMap.channel),thicknessMapUv:ae&&v(b.thicknessMap.channel),alphaMapUv:Z&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(We||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(rt||Z),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Se,skinning:N.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:De,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:rt&&b.map.isVideoTexture===!0&&Ye.getTransfer(b.map.colorSpace)===st,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(b.emissiveMap.colorSpace)===st,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ut,flipSided:b.side===Nt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ue&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&b.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function d(b){let x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)x.push(C),x.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(S(x,b),w(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function S(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function w(b,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let x=g[b.type],C;if(x){let k=Un[x];C=Ud.clone(k.uniforms)}else C=b.uniforms;return C}function R(b,x){let C;for(let k=0,N=u.length;k<N;k++){let V=u[k];if(V.cacheKey===x){C=V,++C.usedTimes;break}}return C===void 0&&(C=new H0(i,x,b,r),u.push(C)),C}function E(b){if(--b.usedTimes===0){let x=u.indexOf(b);u[x]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:I}}function X0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,h,p,g,v,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),e++,d}function a(f,h,p,g,v,m){let d=o(f,h,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(f,h,p,g,v,m){let d=o(f,h,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||q0),n.length>1&&n.sort(h||Ch),s.length>1&&s.sort(h||Ch)}function u(){for(let f=e,h=i.length;f<h;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Y0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Rh,i.set(n,[o])):s>=r.length?(o=new Rh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ze};break;case"SpotLight":t={position:new O,direction:new O,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function $0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var J0=0;function K0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j0(i){let e=new Z0,t=$0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new ft,o=new ft;function a(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,S=0,w=0,M=0,R=0,E=0,A=0;c.sort(K0);for(let b=0,x=c.length;b<x;b++){let C=c[b],k=C.color,N=C.intensity,V=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=k.r*N,f+=k.g*N,h+=k.b*N;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],N);A++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=C.shadow.matrix,S++}n.directional[p]=G,p++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(k).multiplyScalar(N),G.distance=V,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;let K=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,K.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=$,M++}v++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(k).multiplyScalar(N),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let K=C.shadow,H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(N),G.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==M||I.numSpotMaps!==R||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=M,I.numSpotMaps=R,I.numLightProbes=A,n.version=J0++)}function l(c,u){let f=0,h=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let w=c[d];if(w.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(w.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),h++}else if(w.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Ih(i){let e=new j0(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ih(i),e.set(s,[a])):r>=o.length?(a=new Ih(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gl=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`;function nv(i,e,t){let n=new ma,s=new Je,r=new Je,o=new it,a=new gl({depthPacking:Xf}),l=new vl,c={},u=t.maxTextureSize,f={[xi]:Nt,[Nt]:xi,[Ut]:Ut},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let d=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(mi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=d!==qn&&this.type===qn,V=d===qn&&this.type!==qn;for(let $=0,G=E.length;$<G;$++){let K=E[$],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||N===!0||V===!0){let _e=this.type!==qn?{minFilter:jt,magFilter:jt}:{};H.map!==null&&H.map.dispose(),H.map=new cn(s.x,s.y,_e),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ce=H.getViewportCount();for(let _e=0;_e<ce;_e++){let De=H.getViewport(_e);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),k.viewport(o),H.updateMatrices(K,_e),n=H.getFrustum(),M(A,I,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===qn&&S(H,I),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,x,C)};function S(E,A){let I=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new cn(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,I,h,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,I,p,v,null)}function w(E,A,I,b){let x=null,C=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)x=C;else if(x=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=x.uuid,N=A.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let $=V[N];$===void 0&&($=x.clone(),V[N]=$,A.addEventListener("dispose",R)),x=$}if(x.visible=A.visible,x.wireframe=A.wireframe,b===qn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:f[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=i.properties.get(x);k.light=I}return x}function M(E,A,I,b,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let N=e.update(E),V=E.material;if(Array.isArray(V)){let $=N.groups;for(let G=0,K=$.length;G<K;G++){let H=$[G],ee=V[H.materialIndex];if(ee&&ee.visible){let ce=w(E,ee,b,x);E.onBeforeShadow(i,E,A,I,N,ce,H),i.renderBufferDirect(I,null,N,ce,E,H),E.onAfterShadow(i,E,A,I,N,ce,H)}}}else if(V.visible){let $=w(E,V,b,x);E.onBeforeShadow(i,E,A,I,N,$,null),i.renderBufferDirect(I,null,N,$,E,null),E.onAfterShadow(i,E,A,I,N,$,null)}}let k=E.children;for(let N=0,V=k.length;N<V;N++)M(k[N],A,I,b,x)}function R(E){E.target.removeEventListener("dispose",R);for(let I in c){let b=c[I],x=E.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}var iv={[Mo]:bo,[So]:Eo,[wo]:Ao,[vs]:To,[bo]:Mo,[Eo]:So,[Ao]:wo,[To]:vs};function sv(i,e){function t(){let P=!1,ae=new it,W=null,Z=new it(0,0,0,0);return{setMask:function(fe){W!==fe&&!P&&(i.colorMask(fe,fe,fe,fe),W=fe)},setLocked:function(fe){P=fe},setClear:function(fe,he,Ue,xt,Pt){Pt===!0&&(fe*=xt,he*=xt,Ue*=xt),ae.set(fe,he,Ue,xt),Z.equals(ae)===!1&&(i.clearColor(fe,he,Ue,xt),Z.copy(ae))},reset:function(){P=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let P=!1,ae=!1,W=null,Z=null,fe=null;return{setReversed:function(he){if(ae!==he){let Ue=e.get("EXT_clip_control");ae?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let xt=fe;fe=null,this.setClear(xt)}ae=he},getReversed:function(){return ae},setTest:function(he){he?se(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(he){W!==he&&!P&&(i.depthMask(he),W=he)},setFunc:function(he){if(ae&&(he=iv[he]),Z!==he){switch(he){case Mo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=he}},setLocked:function(he){P=he},setClear:function(he){fe!==he&&(ae&&(he=1-he),i.clearDepth(he),fe=he)},reset:function(){P=!1,W=null,Z=null,fe=null,ae=!1}}}function s(){let P=!1,ae=null,W=null,Z=null,fe=null,he=null,Ue=null,xt=null,Pt=null;return{setTest:function(nt){P||(nt?se(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(nt){ae!==nt&&!P&&(i.stencilMask(nt),ae=nt)},setFunc:function(nt,mn,Bn){(W!==nt||Z!==mn||fe!==Bn)&&(i.stencilFunc(nt,mn,Bn),W=nt,Z=mn,fe=Bn)},setOp:function(nt,mn,Bn){(he!==nt||Ue!==mn||xt!==Bn)&&(i.stencilOp(nt,mn,Bn),he=nt,Ue=mn,xt=Bn)},setLocked:function(nt){P=nt},setClear:function(nt){Pt!==nt&&(i.clearStencil(nt),Pt=nt)},reset:function(){P=!1,ae=null,W=null,Z=null,fe=null,he=null,Ue=null,xt=null,Pt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,S=null,w=null,M=null,R=null,E=null,A=new Ze(0,0,0),I=0,b=!1,x=null,C=null,k=null,N=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=K>=2);let ee=null,ce={},_e=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),He=new it().fromArray(_e),X=new it().fromArray(De);function Q(P,ae,W,Z){let fe=new Uint8Array(4),he=i.createTexture();i.bindTexture(P,he),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<W;Ue++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ae+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return he}let ge={};ge[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(vs),Ge(!1),We(Lc),se(i.CULL_FACE),U(mi);function se(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Se(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Ce(P,ae){return f[P]!==ae?(i.bindFramebuffer(P,ae),f[P]=ae,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Be(P,ae){let W=p,Z=!1;if(P){W=h.get(ae),W===void 0&&(W=[],h.set(ae,W));let fe=P.textures;if(W.length!==fe.length||W[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ue=fe.length;he<Ue;he++)W[he]=i.COLOR_ATTACHMENT0+he;W.length=fe.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function rt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Ve={[Di]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};Ve[yf]=i.MIN,Ve[_f]=i.MAX;let dt={[Mf]:i.ZERO,[bf]:i.ONE,[Sf]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function U(P,ae,W,Z,fe,he,Ue,xt,Pt,nt){if(P===mi){v===!0&&(Se(i.BLEND),v=!1);return}if(v===!1&&(se(i.BLEND),v=!0),P!==gf){if(P!==m||nt!==b){if((d!==Di||M!==Di)&&(i.blendEquation(i.FUNC_ADD),d=Di,M=Di),nt)switch(P){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}S=null,w=null,R=null,E=null,A.set(0,0,0),I=0,m=P,b=nt}return}fe=fe||ae,he=he||W,Ue=Ue||Z,(ae!==d||fe!==M)&&(i.blendEquationSeparate(Ve[ae],Ve[fe]),d=ae,M=fe),(W!==S||Z!==w||he!==R||Ue!==E)&&(i.blendFuncSeparate(dt[W],dt[Z],dt[he],dt[Ue]),S=W,w=Z,R=he,E=Ue),(xt.equals(A)===!1||Pt!==I)&&(i.blendColor(xt.r,xt.g,xt.b,Pt),A.copy(xt),I=Pt),m=P,b=!1}function sn(P,ae){P.side===Ut?Se(i.CULL_FACE):se(i.CULL_FACE);let W=P.side===Nt;ae&&(W=!W),Ge(W),P.blending===gi&&P.transparent===!1?U(mi):U(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let Z=P.stencilWrite;a.setTest(Z),Z&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ct(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(P){x!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),x=P)}function We(P){P!==df?(se(i.CULL_FACE),P!==C&&(P===Lc?i.cullFace(i.BACK):P===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),C=P}function Te(P){P!==k&&(G&&i.lineWidth(P),k=P)}function ct(P,ae,W){P?(se(i.POLYGON_OFFSET_FILL),(N!==ae||V!==W)&&(i.polygonOffset(ae,W),N=ae,V=W)):Se(i.POLYGON_OFFSET_FILL)}function we(P){P?se(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function T(P){P===void 0&&(P=i.TEXTURE0+$-1),ee!==P&&(i.activeTexture(P),ee=P)}function y(P,ae,W){W===void 0&&(ee===null?W=i.TEXTURE0+$-1:W=ee);let Z=ce[W];Z===void 0&&(Z={type:void 0,texture:void 0},ce[W]=Z),(Z.type!==P||Z.texture!==ae)&&(ee!==W&&(i.activeTexture(W),ee=W),i.bindTexture(P,ae||ge[P]),Z.type=P,Z.texture=ae)}function F(){let P=ce[ee];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ee(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(P){He.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),He.copy(P))}function me(P){X.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function Xe(P,ae){let W=c.get(ae);W===void 0&&(W=new WeakMap,c.set(ae,W));let Z=W.get(P);Z===void 0&&(Z=i.getUniformBlockIndex(ae,P.name),W.set(P,Z))}function Oe(P,ae){let Z=c.get(ae).get(P);l.get(ae)!==Z&&(i.uniformBlockBinding(ae,Z,P.__bindingPointIndex),l.set(ae,Z))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,ce={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,S=null,w=null,M=null,R=null,E=null,A=new Ze(0,0,0),I=0,b=!1,x=null,C=null,k=null,N=null,V=null,He.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Se,bindFramebuffer:Ce,drawBuffers:Be,useProgram:rt,setBlending:U,setMaterial:sn,setFlipSided:Ge,setCullFace:We,setLineWidth:Te,setPolygonOffset:ct,setScissorTest:we,activeTexture:T,bindTexture:y,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:pe,texImage3D:Ee,updateUBOMapping:Xe,uniformBlockBinding:Oe,texStorage2D:qe,texStorage3D:te,texSubImage2D:q,texSubImage3D:Me,compressedTexSubImage2D:le,compressedTexSubImage3D:de,scissor:Re,viewport:me,reset:at}}function Ph(i,e,t,n){let s=rv(n);switch(t){case Hh:return i*e;case Wh:return i*e;case Xh:return i*e*2;case or:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case qh:return i*e*2/s.components*s.byteLength;case Ol:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case zl:return i*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:case No:return Math.max(i,16)*Math.max(e,8)/4;case Lo:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yh:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rv(i){switch(i){case Mn:case Bh:return{byteLength:1,components:1};case Qs:case kh:case Gi:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case zi:case Dl:case Nn:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function av(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):ra("canvas")}function v(T,y,F){let Y=1,J=we(T);if((J.width>F||J.height>F)&&(Y=F/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let q=Math.floor(Y*J.width),Me=Math.floor(Y*J.height);f===void 0&&(f=g(q,Me));let le=y?g(q,Me):f;return le.width=q,le.height=Me,le.getContext("2d").drawImage(T,0,0,q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Me+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,y,F,Y,J=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=y;if(y===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),y===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),y===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),y===i.RGBA){let Me=J?Sa:Ye.getTransfer(Y);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Me===st?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(T,y){let F;return T?y===null||y===zi||y===_s?F=i.DEPTH24_STENCIL8:y===Nn?F=i.DEPTH32F_STENCIL8:y===Qs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zi||y===_s?F=i.DEPTH_COMPONENT24:y===Nn?F=i.DEPTH_COMPONENT32F:y===Qs&&(F=i.DEPTH_COMPONENT16),F}function R(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==jt&&T.minFilter!==Kt?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function E(T){let y=T.target;y.removeEventListener("dispose",E),I(y),y.isVideoTexture&&u.delete(y)}function A(T){let y=T.target;y.removeEventListener("dispose",A),x(y)}function I(T){let y=n.get(T);if(y.__webglInit===void 0)return;let F=T.source,Y=h.get(F);if(Y){let J=Y[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(T),Object.keys(Y).length===0&&h.delete(F)}n.remove(T)}function b(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let F=T.source,Y=h.get(F);delete Y[y.__cacheKey],o.memory.textures--}function x(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let J=0;J<y.__webglFramebuffer[Y].length;J++)i.deleteFramebuffer(y.__webglFramebuffer[Y][J]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=T.textures;for(let Y=0,J=F.length;Y<J;Y++){let q=n.get(F[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[Y])}n.remove(T)}let C=0;function k(){C=0}function N(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function V(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function $(T,y){let F=n.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,T,y);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function G(T,y){let F=n.get(T);if(T.version>0&&F.__version!==T.version){X(F,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function K(T,y){let F=n.get(T);if(T.version>0&&F.__version!==T.version){X(F,T,y);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function H(T,y){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Q(F,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let ee={[Io]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},ce={[jt]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},_e={[Zf]:i.NEVER,[ed]:i.ALWAYS,[$f]:i.LESS,[Zh]:i.LEQUAL,[Jf]:i.EQUAL,[Qf]:i.GEQUAL,[Kf]:i.GREATER,[jf]:i.NOTEQUAL};function De(T,y){if(y.type===Nn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Kt||y.magFilter===Wa||y.magFilter===Er||y.magFilter===Oi||y.minFilter===Kt||y.minFilter===Wa||y.minFilter===Er||y.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ee[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ee[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ee[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ce[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ce[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==Er&&y.minFilter!==Oi||y.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function He(T,y){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",E));let Y=y.source,J=h.get(Y);J===void 0&&(J={},h.set(Y,J));let q=V(y);if(q!==T.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[q].usedTimes++;let Me=J[T.__cacheKey];Me!==void 0&&(J[T.__cacheKey].usedTimes--,Me.usedTimes===0&&b(y)),T.__cacheKey=q,T.__webglTexture=J[q].texture}return F}function X(T,y,F){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);let J=He(T,y),q=y.source;t.bindTexture(Y,T.__webglTexture,i.TEXTURE0+F);let Me=n.get(q);if(q.version!==Me.__version||J===!0){t.activeTexture(i.TEXTURE0+F);let le=Ye.getPrimaries(Ye.workingColorSpace),de=y.colorSpace===pi?null:Ye.getPrimaries(y.colorSpace),qe=y.colorSpace===pi||le===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let te=v(y.image,!1,s.maxTextureSize);te=ct(y,te);let pe=r.convert(y.format,y.colorSpace),Ee=r.convert(y.type),Re=w(y.internalFormat,pe,Ee,y.colorSpace,y.isVideoTexture);De(Y,y);let me,Xe=y.mipmaps,Oe=y.isVideoTexture!==!0,at=Me.__version===void 0||J===!0,P=q.dataReady,ae=R(y,te);if(y.isDepthTexture)Re=M(y.format===Ms,y.type),at&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,pe,Ee,null));else if(y.isDataTexture)if(Xe.length>0){Oe&&at&&t.texStorage2D(i.TEXTURE_2D,ae,Re,Xe[0].width,Xe[0].height);for(let W=0,Z=Xe.length;W<Z;W++)me=Xe[W],Oe?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ee,me.data):t.texImage2D(i.TEXTURE_2D,W,Re,me.width,me.height,0,pe,Ee,me.data);y.generateMipmaps=!1}else Oe?(at&&t.texStorage2D(i.TEXTURE_2D,ae,Re,te.width,te.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,pe,Ee,te.data)):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,pe,Ee,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Oe&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Re,Xe[0].width,Xe[0].height,te.depth);for(let W=0,Z=Xe.length;W<Z;W++)if(me=Xe[W],y.format!==_n)if(pe!==null)if(Oe){if(P)if(y.layerUpdates.size>0){let fe=Ph(me.width,me.height,y.format,y.type);for(let he of y.layerUpdates){let Ue=me.data.subarray(he*fe/me.data.BYTES_PER_ELEMENT,(he+1)*fe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,he,me.width,me.height,1,pe,Ue)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,te.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Re,me.width,me.height,te.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,te.depth,pe,Ee,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Re,me.width,me.height,te.depth,0,pe,Ee,me.data)}else{Oe&&at&&t.texStorage2D(i.TEXTURE_2D,ae,Re,Xe[0].width,Xe[0].height);for(let W=0,Z=Xe.length;W<Z;W++)me=Xe[W],y.format!==_n?pe!==null?Oe?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Re,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ee,me.data):t.texImage2D(i.TEXTURE_2D,W,Re,me.width,me.height,0,pe,Ee,me.data)}else if(y.isDataArrayTexture)if(Oe){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Re,te.width,te.height,te.depth),P)if(y.layerUpdates.size>0){let W=Ph(te.width,te.height,y.format,y.type);for(let Z of y.layerUpdates){let fe=te.data.subarray(Z*W/te.data.BYTES_PER_ELEMENT,(Z+1)*W/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,pe,Ee,fe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,Ee,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,pe,Ee,te.data);else if(y.isData3DTexture)Oe?(at&&t.texStorage3D(i.TEXTURE_3D,ae,Re,te.width,te.height,te.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,Ee,te.data)):t.texImage3D(i.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,pe,Ee,te.data);else if(y.isFramebufferTexture){if(at)if(Oe)t.texStorage2D(i.TEXTURE_2D,ae,Re,te.width,te.height);else{let W=te.width,Z=te.height;for(let fe=0;fe<ae;fe++)t.texImage2D(i.TEXTURE_2D,fe,Re,W,Z,0,pe,Ee,null),W>>=1,Z>>=1}}else if(Xe.length>0){if(Oe&&at){let W=we(Xe[0]);t.texStorage2D(i.TEXTURE_2D,ae,Re,W.width,W.height)}for(let W=0,Z=Xe.length;W<Z;W++)me=Xe[W],Oe?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,pe,Ee,me):t.texImage2D(i.TEXTURE_2D,W,Re,pe,Ee,me);y.generateMipmaps=!1}else if(Oe){if(at){let W=we(te);t.texStorage2D(i.TEXTURE_2D,ae,Re,W.width,W.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ee,te)}else t.texImage2D(i.TEXTURE_2D,0,Re,pe,Ee,te);m(y)&&d(Y),Me.__version=q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Q(T,y,F){if(y.image.length!==6)return;let Y=He(T,y),J=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let q=n.get(J);if(J.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+F);let Me=Ye.getPrimaries(Ye.workingColorSpace),le=y.colorSpace===pi?null:Ye.getPrimaries(y.colorSpace),de=y.colorSpace===pi||Me===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let qe=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!qe&&!te?pe[Z]=v(y.image[Z],!0,s.maxCubemapSize):pe[Z]=te?y.image[Z].image:y.image[Z],pe[Z]=ct(y,pe[Z]);let Ee=pe[0],Re=r.convert(y.format,y.colorSpace),me=r.convert(y.type),Xe=w(y.internalFormat,Re,me,y.colorSpace),Oe=y.isVideoTexture!==!0,at=q.__version===void 0||Y===!0,P=J.dataReady,ae=R(y,Ee);De(i.TEXTURE_CUBE_MAP,y);let W;if(qe){Oe&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Xe,Ee.width,Ee.height);for(let Z=0;Z<6;Z++){W=pe[Z].mipmaps;for(let fe=0;fe<W.length;fe++){let he=W[fe];y.format!==_n?Re!==null?Oe?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,he.width,he.height,Re,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,Xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,he.width,he.height,Re,me,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,Xe,he.width,he.height,0,Re,me,he.data)}}}else{if(W=y.mipmaps,Oe&&at){W.length>0&&ae++;let Z=we(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){Oe?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,Re,me,pe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,pe[Z].width,pe[Z].height,0,Re,me,pe[Z].data);for(let fe=0;fe<W.length;fe++){let Ue=W[fe].image[Z].image;Oe?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,Ue.width,Ue.height,Re,me,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,Xe,Ue.width,Ue.height,0,Re,me,Ue.data)}}else{Oe?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,me,pe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,Re,me,pe[Z]);for(let fe=0;fe<W.length;fe++){let he=W[fe];Oe?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,Re,me,he.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,Xe,Re,me,he.image[Z])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),q.__version=J.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ge(T,y,F,Y,J,q){let Me=r.convert(F.format,F.colorSpace),le=r.convert(F.type),de=w(F.internalFormat,Me,le,F.colorSpace),qe=n.get(y),te=n.get(F);if(te.__renderTarget=y,!qe.__hasExternalTextures){let pe=Math.max(1,y.width>>q),Ee=Math.max(1,y.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,q,de,pe,Ee,y.depth,0,Me,le,null):t.texImage2D(J,q,de,pe,Ee,0,Me,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),We(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,J,te.__webglTexture,0,Ge(y)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,J,te.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(T,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let Y=y.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,q=M(y.stencilBuffer,J),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Ge(y);We(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,q,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,T)}else{let Y=y.textures;for(let J=0;J<Y.length;J++){let q=Y[J],Me=r.convert(q.format,q.colorSpace),le=r.convert(q.type),de=w(q.internalFormat,Me,le,q.colorSpace),qe=Ge(y);F&&We(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,de,y.width,y.height):We(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,de,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,de,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let J=Y.__webglTexture,q=Ge(y);if(y.depthTexture.format===ps)We(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(y.depthTexture.format===Ms)We(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ce(T){let y=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let Y=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=Y}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Se(y.__webglFramebuffer,T)}else if(F){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),se(y.__webglDepthbuffer[Y],T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),se(y.__webglDepthbuffer,T,!1);else{let Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(T,y,F){let Y=n.get(T);y!==void 0&&ge(Y.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ce(T)}function rt(T){let y=T.texture,F=n.get(T),Y=n.get(y);T.addEventListener("dispose",A);let J=T.textures,q=T.isWebGLCubeRenderTarget===!0,Me=J.length>1;if(Me||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[le]=[];for(let de=0;de<y.mipmaps.length;de++)F.__webglFramebuffer[le][de]=i.createFramebuffer()}else F.__webglFramebuffer[le]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)F.__webglFramebuffer[le]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Me)for(let le=0,de=J.length;le<de;le++){let qe=n.get(J[le]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&We(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){let de=J[le];F.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[le]);let qe=r.convert(de.format,de.colorSpace),te=r.convert(de.type),pe=w(de.internalFormat,qe,te,de.colorSpace,T.isXRRenderTarget===!0),Ee=Ge(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,F.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),se(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)ge(F.__webglFramebuffer[le][de],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else ge(F.__webglFramebuffer[le],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let le=0,de=J.length;le<de;le++){let qe=J[le],te=n.get(qe);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),De(i.TEXTURE_2D,qe),ge(F.__webglFramebuffer,T,qe,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),m(qe)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Y.__webglTexture),De(le,y),y.mipmaps&&y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)ge(F.__webglFramebuffer[de],T,y,i.COLOR_ATTACHMENT0,le,de);else ge(F.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,le,0);m(y)&&d(le),t.unbindTexture()}T.depthBuffer&&Ce(T)}function Ve(T){let y=T.textures;for(let F=0,Y=y.length;F<Y;F++){let J=y[F];if(m(J)){let q=S(T),Me=n.get(J).__webglTexture;t.bindTexture(q,Me),d(q),t.unbindTexture()}}}let dt=[],U=[];function sn(T){if(T.samples>0){if(We(T)===!1){let y=T.textures,F=T.width,Y=T.height,J=i.COLOR_BUFFER_BIT,q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(T),le=y.length>1;if(le)for(let de=0;de<y.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let de=0;de<y.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let qe=n.get(y[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,J,i.NEAREST),l===!0&&(dt.length=0,U.length=0,dt.push(i.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.resolveDepthBuffer===!1&&(dt.push(q),U.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let de=0;de<y.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let qe=n.get(y[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ge(T){return Math.min(s.maxSamples,T.samples)}function We(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(T){let y=o.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function ct(T,y){let F=T.colorSpace,Y=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==ws&&F!==pi&&(Ye.getTransfer(F)===st?(Y!==_n||J!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Be,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=We}function ov(i,e){function t(n,s=pi){let r,o=Ye.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===_n)return i.RGBA;if(n===Wh)return i.LUMINANCE;if(n===Xh)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===or)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===qh)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===ea)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===Uo||n===No)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===Qo||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yh||n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ln=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,v=new yl,m=t.getContextAttributes(),d=null,S=null,w=[],M=[],R=new Je,E=null,A=new Ht;A.viewport=new it;let I=new Ht;I.viewport=new it;let b=[A,I],x=new xl,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=w[X];return Q===void 0&&(Q=new js,w[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=w[X];return Q===void 0&&(Q=new js,w[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=w[X];return Q===void 0&&(Q=new js,w[X]=Q),Q.getHandSpace()};function N(X){let Q=M.indexOf(X.inputSource);if(Q===-1)return;let ge=w[Q];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let X=0;X<w.length;X++){let Q=M[X];Q!==null&&(M[X]=null,w[X].disconnect(Q))}C=null,k=null,v.reset(),e.setRenderTarget(d),p=null,h=null,f=null,s=null,S=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cn(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ge=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?Ms:ps,ge=m.stencil?_s:zi);let Se={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=new XRWebGLBinding(s,t),h=f.createProjectionLayer(Se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new cn(h.textureWidth,h.textureHeight,{format:_n,type:Mn,depthTexture:new va(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(X){for(let Q=0;Q<X.removed.length;Q++){let ge=X.removed[Q],se=M.indexOf(ge);se>=0&&(M[se]=null,w[se].disconnect(ge))}for(let Q=0;Q<X.added.length;Q++){let ge=X.added[Q],se=M.indexOf(ge);if(se===-1){for(let Ce=0;Ce<w.length;Ce++)if(Ce>=M.length){M.push(ge),se=Ce;break}else if(M[Ce]===null){M[Ce]=ge,se=Ce;break}if(se===-1)break}let Se=w[se];Se&&Se.connect(ge)}}let G=new O,K=new O;function H(X,Q,ge){G.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(ge.matrixWorld);let se=G.distanceTo(K),Se=Q.projectionMatrix.elements,Ce=ge.projectionMatrix.elements,Be=Se[14]/(Se[10]-1),rt=Se[14]/(Se[10]+1),Ve=(Se[9]+1)/Se[5],dt=(Se[9]-1)/Se[5],U=(Se[8]-1)/Se[0],sn=(Ce[8]+1)/Ce[0],Ge=Be*U,We=Be*sn,Te=se/(-U+sn),ct=Te*-U;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ct),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Se[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let we=Be+Te,T=rt+Te,y=Ge-ct,F=We+(se-ct),Y=Ve*rt/T*we,J=dt*rt/T*we;X.projectionMatrix.makePerspective(y,F,Y,J,we,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ee(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,ge=X.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),x.near=I.near=A.near=Q,x.far=I.far=A.far=ge,(C!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,k=x.far),A.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,x.layers.mask=A.layers.mask|I.layers.mask;let se=X.parent,Se=x.cameras;ee(x,se);for(let Ce=0;Ce<Se.length;Ce++)ee(Se[Ce],se);Se.length===2?H(x,A,I):x.projectionMatrix.copy(A.projectionMatrix),ce(X,x,se)};function ce(X,Q,ge){ge===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=er*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let _e=null;function De(X,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){let ge=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let se=!1;ge.length!==x.cameras.length&&(x.cameras.length=0,se=!0);for(let Ce=0;Ce<ge.length;Ce++){let Be=ge[Ce],rt=null;if(p!==null)rt=p.getViewport(Be);else{let dt=f.getViewSubImage(h,Be);rt=dt.viewport,Ce===0&&(e.setRenderTargetTextures(S,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),e.setRenderTarget(S))}let Ve=b[Ce];Ve===void 0&&(Ve=new Ht,Ve.layers.enable(Ce),Ve.viewport=new it,b[Ce]=Ve),Ve.matrix.fromArray(Be.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Be.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(rt.x,rt.y,rt.width,rt.height),Ce===0&&(x.matrix.copy(Ve.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),se===!0&&x.cameras.push(Ve)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Ce=f.getDepthInformation(ge[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(e,Ce,s.renderState)}}for(let ge=0;ge<w.length;ge++){let se=M[ge],Se=w[ge];se!==null&&Se!==void 0&&Se.update(se,Q,c||o)}_e&&_e(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let He=new Qh;He.setAnimationLoop(De),this.setAnimationLoop=function(X){_e=X},this.dispose=function(){}}},Pi=new hn,uv=new ft;function fv(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,jh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,w,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,S,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Nt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Nt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=e.get(d),w=S.envMap,M=S.envMapRotation;w&&(m.envMap.value=w,Pi.copy(M),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(Pi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=w*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,w){let M=w.program;n.uniformBlockBinding(S,M)}function c(S,w){let M=s[S.id];M===void 0&&(g(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(S,R);let E=e.render.frame;r[S.id]!==E&&(h(S),r[S.id]=E)}function u(S){let w=f();S.__bindingPointIndex=w;let M=i.createBuffer(),R=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let w=s[S.id],M=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,A=M.length;E<A;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,x=I.length;b<x;b++){let C=I[b];if(p(C,E,b,R)===!0){let k=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],V=0;for(let $=0;$<N.length;$++){let G=N[$],K=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+V,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,V),V+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,w,M,R){let E=S.value,A=w+"_"+M;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{let I=R[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(S){let w=S.uniforms,M=0,R=16;for(let A=0,I=w.length;A<I;A++){let b=Array.isArray(w[A])?w[A]:[w[A]];for(let x=0,C=b.length;x<C;x++){let k=b[x],N=Array.isArray(k.value)?k.value:[k.value];for(let V=0,$=N.length;V<$;V++){let G=N[V],K=v(G),H=M%R,ee=H%K.boundary,ce=H+ee;M+=ee,ce!==0&&R-ce<K.storage&&(M+=R-ce),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=K.storage}}}let E=M%R;return E>0&&(M+=R-E),S.__size=M,S.__cache={},this}function v(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function m(S){let w=S.target;w.removeEventListener("dispose",m);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var xa=class{constructor(e={}){let{canvas:t=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=vi,this.toneMappingExposure=1;let M=this,R=!1,E=0,A=0,I=null,b=-1,x=null,C=new it,k=new it,N=null,V=new Ze(0),$=0,G=t.width,K=t.height,H=1,ee=null,ce=null,_e=new it(0,0,G,K),De=new it(0,0,G,K),He=!1,X=new ma,Q=!1,ge=!1,se=new ft,Se=new ft,Ce=new O,Be=new it,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function dt(){return I===null?H:1}let U=n;function sn(_,L){return t.getContext(_,L)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let L="webgl2";if(U=sn(L,_),U===null)throw sn(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ge,We,Te,ct,we,T,y,F,Y,J,q,Me,le,de,qe,te,pe,Ee,Re,me,Xe,Oe,at,P;function ae(){Ge=new Rg(U),Ge.init(),Oe=new ov(U,Ge),We=new Sg(U,Ge,e,Oe),Te=new sv(U,Ge),We.reverseDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),ct=new Lg(U),we=new X0,T=new av(U,Ge,Te,we,We,Oe,ct),y=new Tg(M),F=new Cg(M),Y=new Bd(U),at=new Mg(U,Y),J=new Ig(U,Y,ct,at),q=new Ug(U,J,Y,ct),Re=new Dg(U,We,T),te=new wg(we),Me=new W0(M,y,F,Ge,We,at,te),le=new fv(M,we),de=new Y0,qe=new Q0(Ge),Ee=new _g(M,y,F,Te,q,p,l),pe=new nv(M,q,We),P=new dv(U,ct,We,Te),me=new bg(U,Ge,ct),Xe=new Pg(U,Ge,ct),ct.programs=Me.programs,M.capabilities=We,M.extensions=Ge,M.properties=we,M.renderLists=de,M.shadowMap=pe,M.state=Te,M.info=ct}ae();let W=new _l(M,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let _=Ge.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ge.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(_){_!==void 0&&(H=_,this.setSize(G,K,!1))},this.getSize=function(_){return _.set(G,K)},this.setSize=function(_,L,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,K=L,t.width=Math.floor(_*H),t.height=Math.floor(L*H),z===!0&&(t.style.width=_+"px",t.style.height=L+"px"),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(G*H,K*H).floor()},this.setDrawingBufferSize=function(_,L,z){G=_,K=L,H=z,t.width=Math.floor(_*z),t.height=Math.floor(L*z),this.setViewport(0,0,_,L)},this.getCurrentViewport=function(_){return _.copy(C)},this.getViewport=function(_){return _.copy(_e)},this.setViewport=function(_,L,z,B){_.isVector4?_e.set(_.x,_.y,_.z,_.w):_e.set(_,L,z,B),Te.viewport(C.copy(_e).multiplyScalar(H).round())},this.getScissor=function(_){return _.copy(De)},this.setScissor=function(_,L,z,B){_.isVector4?De.set(_.x,_.y,_.z,_.w):De.set(_,L,z,B),Te.scissor(k.copy(De).multiplyScalar(H).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(_){Te.setScissorTest(He=_)},this.setOpaqueSort=function(_){ee=_},this.setTransparentSort=function(_){ce=_},this.getClearColor=function(_){return _.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(_=!0,L=!0,z=!0){let B=0;if(_){let D=!1;if(I!==null){let ne=I.texture.format;D=ne===zl||ne===Ol||ne===Fl}if(D){let ne=I.texture.type,ue=ne===Mn||ne===zi||ne===Qs||ne===_s||ne===Ul||ne===Nl,ve=Ee.getClearColor(),xe=Ee.getClearAlpha(),Pe=ve.r,Ne=ve.g,ye=ve.b;ue?(g[0]=Pe,g[1]=Ne,g[2]=ye,g[3]=xe,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Pe,v[1]=Ne,v[2]=ye,v[3]=xe,U.clearBufferiv(U.COLOR,0,v))}else B|=U.COLOR_BUFFER_BIT}L&&(B|=U.DEPTH_BUFFER_BIT),z&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),de.dispose(),qe.dispose(),we.dispose(),y.dispose(),F.dispose(),q.dispose(),at.dispose(),P.dispose(),Me.dispose(),W.dispose(),W.removeEventListener("sessionstart",wc),W.removeEventListener("sessionend",Tc),Ti.stop()};function Z(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let _=ct.autoReset,L=pe.enabled,z=pe.autoUpdate,B=pe.needsUpdate,D=pe.type;ae(),ct.autoReset=_,pe.enabled=L,pe.autoUpdate=z,pe.needsUpdate=B,pe.type=D}function he(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ue(_){let L=_.target;L.removeEventListener("dispose",Ue),xt(L)}function xt(_){Pt(_),we.remove(_)}function Pt(_){let L=we.get(_).programs;L!==void 0&&(L.forEach(function(z){Me.releaseProgram(z)}),_.isShaderMaterial&&Me.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,z,B,D,ne){L===null&&(L=rt);let ue=D.isMesh&&D.matrixWorld.determinant()<0,ve=hf(_,L,z,B,D);Te.setMaterial(B,ue);let xe=z.index,Pe=1;if(B.wireframe===!0){if(xe=J.getWireframeAttribute(z),xe===void 0)return;Pe=2}let Ne=z.drawRange,ye=z.attributes.position,$e=Ne.start*Pe,ot=(Ne.start+Ne.count)*Pe;ne!==null&&($e=Math.max($e,ne.start*Pe),ot=Math.min(ot,(ne.start+ne.count)*Pe)),xe!==null?($e=Math.max($e,0),ot=Math.min(ot,xe.count)):ye!=null&&($e=Math.max($e,0),ot=Math.min(ot,ye.count));let ht=ot-$e;if(ht<0||ht===1/0)return;at.setup(D,B,ve,z,xe);let Xt,et=me;if(xe!==null&&(Xt=Y.get(xe),et=Xe,et.setIndex(Xt)),D.isMesh)B.wireframe===!0?(Te.setLineWidth(B.wireframeLinewidth*dt()),et.setMode(U.LINES)):et.setMode(U.TRIANGLES);else if(D.isLine){let be=B.linewidth;be===void 0&&(be=1),Te.setLineWidth(be*dt()),D.isLineSegments?et.setMode(U.LINES):D.isLineLoop?et.setMode(U.LINE_LOOP):et.setMode(U.LINE_STRIP)}else D.isPoints?et.setMode(U.POINTS):D.isSprite&&et.setMode(U.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)et.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))et.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let be=D._multiDrawStarts,kn=D._multiDrawCounts,tt=D._multiDrawCount,gn=xe?Y.get(xe).bytesPerElement:1,Ji=we.get(B).currentProgram.getUniforms();for(let Zt=0;Zt<tt;Zt++)Ji.setValue(U,"_gl_DrawID",Zt),et.render(be[Zt]/gn,kn[Zt])}else if(D.isInstancedMesh)et.renderInstances($e,ht,D.count);else if(z.isInstancedBufferGeometry){let be=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,kn=Math.min(z.instanceCount,be);et.renderInstances($e,ht,kn)}else et.render($e,ht)};function nt(_,L,z){_.transparent===!0&&_.side===Ut&&_.forceSinglePass===!1?(_.side=Nt,_.needsUpdate=!0,Tr(_,L,z),_.side=xi,_.needsUpdate=!0,Tr(_,L,z),_.side=Ut):Tr(_,L,z)}this.compile=function(_,L,z=null){z===null&&(z=_),d=qe.get(z),d.init(L),w.push(d),z.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),_!==z&&_.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();let B=new Set;return _.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ne=D.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let ve=ne[ue];nt(ve,z,D),B.add(ve)}else nt(ne,z,D),B.add(ne)}),w.pop(),d=null,B},this.compileAsync=function(_,L,z=null){let B=this.compile(_,L,z);return new Promise(D=>{function ne(){if(B.forEach(function(ue){we.get(ue).currentProgram.isReady()&&B.delete(ue)}),B.size===0){D(_);return}setTimeout(ne,10)}Ge.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let mn=null;function Bn(_){mn&&mn(_)}function wc(){Ti.stop()}function Tc(){Ti.start()}let Ti=new Qh;Ti.setAnimationLoop(Bn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(_){mn=_,W.setAnimationLoop(_),_===null?Ti.stop():Ti.start()},W.addEventListener("sessionstart",wc),W.addEventListener("sessionend",Tc),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(L),L=W.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,L,I),d=qe.get(_,w.length),d.init(L),w.push(d),Se.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X.setFromProjectionMatrix(Se),ge=this.localClippingEnabled,Q=te.init(this.clippingPlanes,ge),m=de.get(_,S.length),m.init(),S.push(m),W.enabled===!0&&W.isPresenting===!0){let ne=M.xr.getDepthSensingMesh();ne!==null&&Ga(ne,L,-1/0,M.sortObjects)}Ga(_,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ee,ce),Ve=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ve&&Ee.addToRenderList(m,_),this.info.render.frame++,Q===!0&&te.beginShadows();let z=d.state.shadowsArray;pe.render(z,_,L),Q===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,D=m.transmissive;if(d.setupLights(),L.isArrayCamera){let ne=L.cameras;if(D.length>0)for(let ue=0,ve=ne.length;ue<ve;ue++){let xe=ne[ue];Ac(B,D,_,xe)}Ve&&Ee.render(_);for(let ue=0,ve=ne.length;ue<ve;ue++){let xe=ne[ue];Ec(m,_,xe,xe.viewport)}}else D.length>0&&Ac(B,D,_,L),Ve&&Ee.render(_),Ec(m,_,L);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),_.isScene===!0&&_.onAfterRender(M,_,L),at.resetDefaultState(),b=-1,x=null,w.pop(),w.length>0?(d=w[w.length-1],Q===!0&&te.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ga(_,L,z,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){B&&Be.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Se);let ue=q.update(_),ve=_.material;ve.visible&&m.push(_,ue,ve,z,Be.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||X.intersectsObject(_))){let ue=q.update(_),ve=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Be.copy(_.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Be.copy(ue.boundingSphere.center)),Be.applyMatrix4(_.matrixWorld).applyMatrix4(Se)),Array.isArray(ve)){let xe=ue.groups;for(let Pe=0,Ne=xe.length;Pe<Ne;Pe++){let ye=xe[Pe],$e=ve[ye.materialIndex];$e&&$e.visible&&m.push(_,ue,$e,z,Be.z,ye)}}else ve.visible&&m.push(_,ue,ve,z,Be.z,null)}}let ne=_.children;for(let ue=0,ve=ne.length;ue<ve;ue++)Ga(ne[ue],L,z,B)}function Ec(_,L,z,B){let D=_.opaque,ne=_.transmissive,ue=_.transparent;d.setupLightsView(z),Q===!0&&te.setGlobalState(M.clippingPlanes,z),B&&Te.viewport(C.copy(B)),D.length>0&&wr(D,L,z),ne.length>0&&wr(ne,L,z),ue.length>0&&wr(ue,L,z),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ac(_,L,z,B){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new cn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Gi:Mn,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let ne=d.state.transmissionRenderTarget[B.id],ue=B.viewport||C;ne.setSize(ue.z,ue.w);let ve=M.getRenderTarget();M.setRenderTarget(ne),M.getClearColor(V),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&Ee.render(z);let xe=M.toneMapping;M.toneMapping=vi;let Pe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),Q===!0&&te.setGlobalState(M.clippingPlanes,B),wr(_,z,B),T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ye=0,$e=L.length;ye<$e;ye++){let ot=L[ye],ht=ot.object,Xt=ot.geometry,et=ot.material,be=ot.group;if(et.side===Ut&&ht.layers.test(B.layers)){let kn=et.side;et.side=Nt,et.needsUpdate=!0,Cc(ht,z,B,Xt,et,be),et.side=kn,et.needsUpdate=!0,Ne=!0}}Ne===!0&&(T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne))}M.setRenderTarget(ve),M.setClearColor(V,$),Pe!==void 0&&(B.viewport=Pe),M.toneMapping=xe}function wr(_,L,z){let B=L.isScene===!0?L.overrideMaterial:null;for(let D=0,ne=_.length;D<ne;D++){let ue=_[D],ve=ue.object,xe=ue.geometry,Pe=B===null?ue.material:B,Ne=ue.group;ve.layers.test(z.layers)&&Cc(ve,L,z,xe,Pe,Ne)}}function Cc(_,L,z,B,D,ne){_.onBeforeRender(M,L,z,B,D,ne),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),D.onBeforeRender(M,L,z,B,_,ne),D.transparent===!0&&D.side===Ut&&D.forceSinglePass===!1?(D.side=Nt,D.needsUpdate=!0,M.renderBufferDirect(z,L,B,D,_,ne),D.side=xi,D.needsUpdate=!0,M.renderBufferDirect(z,L,B,D,_,ne),D.side=Ut):M.renderBufferDirect(z,L,B,D,_,ne),_.onAfterRender(M,L,z,B,D,ne)}function Tr(_,L,z){L.isScene!==!0&&(L=rt);let B=we.get(_),D=d.state.lights,ne=d.state.shadowsArray,ue=D.state.version,ve=Me.getParameters(_,D.state,ne,L,z),xe=Me.getProgramCacheKey(ve),Pe=B.programs;B.environment=_.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(_.isMeshStandardMaterial?F:y).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Pe===void 0&&(_.addEventListener("dispose",Ue),Pe=new Map,B.programs=Pe);let Ne=Pe.get(xe);if(Ne!==void 0){if(B.currentProgram===Ne&&B.lightsStateVersion===ue)return Ic(_,ve),Ne}else ve.uniforms=Me.getUniforms(_),_.onBeforeCompile(ve,M),Ne=Me.acquireProgram(ve,xe),Pe.set(xe,Ne),B.uniforms=ve.uniforms;let ye=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ye.clippingPlanes=te.uniform),Ic(_,ve),B.needsLights=ff(_),B.lightsStateVersion=ue,B.needsLights&&(ye.ambientLightColor.value=D.state.ambient,ye.lightProbe.value=D.state.probe,ye.directionalLights.value=D.state.directional,ye.directionalLightShadows.value=D.state.directionalShadow,ye.spotLights.value=D.state.spot,ye.spotLightShadows.value=D.state.spotShadow,ye.rectAreaLights.value=D.state.rectArea,ye.ltc_1.value=D.state.rectAreaLTC1,ye.ltc_2.value=D.state.rectAreaLTC2,ye.pointLights.value=D.state.point,ye.pointLightShadows.value=D.state.pointShadow,ye.hemisphereLights.value=D.state.hemi,ye.directionalShadowMap.value=D.state.directionalShadowMap,ye.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ye.spotShadowMap.value=D.state.spotShadowMap,ye.spotLightMatrix.value=D.state.spotLightMatrix,ye.spotLightMap.value=D.state.spotLightMap,ye.pointShadowMap.value=D.state.pointShadowMap,ye.pointShadowMatrix.value=D.state.pointShadowMatrix),B.currentProgram=Ne,B.uniformsList=null,Ne}function Rc(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=gs.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Ic(_,L){let z=we.get(_);z.outputColorSpace=L.outputColorSpace,z.batching=L.batching,z.batchingColor=L.batchingColor,z.instancing=L.instancing,z.instancingColor=L.instancingColor,z.instancingMorph=L.instancingMorph,z.skinning=L.skinning,z.morphTargets=L.morphTargets,z.morphNormals=L.morphNormals,z.morphColors=L.morphColors,z.morphTargetsCount=L.morphTargetsCount,z.numClippingPlanes=L.numClippingPlanes,z.numIntersection=L.numClipIntersection,z.vertexAlphas=L.vertexAlphas,z.vertexTangents=L.vertexTangents,z.toneMapping=L.toneMapping}function hf(_,L,z,B,D){L.isScene!==!0&&(L=rt),T.resetTextureUnits();let ne=L.fog,ue=B.isMeshStandardMaterial?L.environment:null,ve=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ws,xe=(B.isMeshStandardMaterial?F:y).get(B.envMap||ue),Pe=B.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ne=!!z.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ye=!!z.morphAttributes.position,$e=!!z.morphAttributes.normal,ot=!!z.morphAttributes.color,ht=vi;B.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ht=M.toneMapping);let Xt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,et=Xt!==void 0?Xt.length:0,be=we.get(B),kn=d.state.lights;if(Q===!0&&(ge===!0||_!==x)){let rn=_===x&&B.id===b;te.setState(B,_,rn)}let tt=!1;B.version===be.__version?(be.needsLights&&be.lightsStateVersion!==kn.state.version||be.outputColorSpace!==ve||D.isBatchedMesh&&be.batching===!1||!D.isBatchedMesh&&be.batching===!0||D.isBatchedMesh&&be.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&be.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&be.instancing===!1||!D.isInstancedMesh&&be.instancing===!0||D.isSkinnedMesh&&be.skinning===!1||!D.isSkinnedMesh&&be.skinning===!0||D.isInstancedMesh&&be.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&be.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&be.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&be.instancingMorph===!1&&D.morphTexture!==null||be.envMap!==xe||B.fog===!0&&be.fog!==ne||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==te.numPlanes||be.numIntersection!==te.numIntersection)||be.vertexAlphas!==Pe||be.vertexTangents!==Ne||be.morphTargets!==ye||be.morphNormals!==$e||be.morphColors!==ot||be.toneMapping!==ht||be.morphTargetsCount!==et)&&(tt=!0):(tt=!0,be.__version=B.version);let gn=be.currentProgram;tt===!0&&(gn=Tr(B,L,D));let Ji=!1,Zt=!1,ks=!1,ut=gn.getUniforms(),Dn=be.uniforms;if(Te.useProgram(gn.program)&&(Ji=!0,Zt=!0,ks=!0),B.id!==b&&(b=B.id,Zt=!0),Ji||x!==_){Te.buffers.depth.getReversed()?(se.copy(_.projectionMatrix),yd(se),_d(se),ut.setValue(U,"projectionMatrix",se)):ut.setValue(U,"projectionMatrix",_.projectionMatrix),ut.setValue(U,"viewMatrix",_.matrixWorldInverse);let ai=ut.map.cameraPosition;ai!==void 0&&ai.setValue(U,Ce.setFromMatrixPosition(_.matrixWorld)),We.logarithmicDepthBuffer&&ut.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ut.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),x!==_&&(x=_,Zt=!0,ks=!0)}if(D.isSkinnedMesh){ut.setOptional(U,D,"bindMatrix"),ut.setOptional(U,D,"bindMatrixInverse");let rn=D.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ut.setValue(U,"boneTexture",rn.boneTexture,T))}D.isBatchedMesh&&(ut.setOptional(U,D,"batchingTexture"),ut.setValue(U,"batchingTexture",D._matricesTexture,T),ut.setOptional(U,D,"batchingIdTexture"),ut.setValue(U,"batchingIdTexture",D._indirectTexture,T),ut.setOptional(U,D,"batchingColorTexture"),D._colorsTexture!==null&&ut.setValue(U,"batchingColorTexture",D._colorsTexture,T));let Vs=z.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Re.update(D,z,gn),(Zt||be.receiveShadow!==D.receiveShadow)&&(be.receiveShadow=D.receiveShadow,ut.setValue(U,"receiveShadow",D.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Dn.envMap.value=xe,Dn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(Dn.envMapIntensity.value=L.environmentIntensity),Zt&&(ut.setValue(U,"toneMappingExposure",M.toneMappingExposure),be.needsLights&&uf(Dn,ks),ne&&B.fog===!0&&le.refreshFogUniforms(Dn,ne),le.refreshMaterialUniforms(Dn,B,H,K,d.state.transmissionRenderTarget[_.id]),gs.upload(U,Rc(be),Dn,T)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(gs.upload(U,Rc(be),Dn,T),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ut.setValue(U,"center",D.center),ut.setValue(U,"modelViewMatrix",D.modelViewMatrix),ut.setValue(U,"normalMatrix",D.normalMatrix),ut.setValue(U,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let rn=B.uniformsGroups;for(let ai=0,oi=rn.length;ai<oi;ai++){let Pc=rn[ai];P.update(Pc,gn),P.bind(Pc,gn)}}return gn}function uf(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function ff(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(_,L,z){we.get(_.texture).__webglTexture=L,we.get(_.depthTexture).__webglTexture=z;let B=we.get(_);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=z===void 0,B.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,L){let z=we.get(_);z.__webglFramebuffer=L,z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,z=0){I=_,E=L,A=z;let B=!0,D=null,ne=!1,ue=!1;if(_){let xe=we.get(_);if(xe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),B=!1;else if(xe.__webglFramebuffer===void 0)T.setupRenderTarget(_);else if(xe.__hasExternalTextures)T.rebindTextures(_,we.get(_.texture).__webglTexture,we.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ye=_.depthTexture;if(xe.__boundDepthTexture!==ye){if(ye!==null&&we.has(ye)&&(_.width!==ye.image.width||_.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(_)}}let Pe=_.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ue=!0);let Ne=we.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ne[L])?D=Ne[L][z]:D=Ne[L],ne=!0):_.samples>0&&T.useMultisampledRTT(_)===!1?D=we.get(_).__webglMultisampledFramebuffer:Array.isArray(Ne)?D=Ne[z]:D=Ne,C.copy(_.viewport),k.copy(_.scissor),N=_.scissorTest}else C.copy(_e).multiplyScalar(H).floor(),k.copy(De).multiplyScalar(H).floor(),N=He;if(Te.bindFramebuffer(U.FRAMEBUFFER,D)&&B&&Te.drawBuffers(_,D),Te.viewport(C),Te.scissor(k),Te.setScissorTest(N),ne){let xe=we.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,xe.__webglTexture,z)}else if(ue){let xe=we.get(_.texture),Pe=L||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,xe.__webglTexture,z||0,Pe)}b=-1},this.readRenderTargetPixels=function(_,L,z,B,D,ne,ue){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=we.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve){Te.bindFramebuffer(U.FRAMEBUFFER,ve);try{let xe=_.texture,Pe=xe.format,Ne=xe.type;if(!We.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&z>=0&&z<=_.height-D&&U.readPixels(L,z,B,D,Oe.convert(Pe),Oe.convert(Ne),ne)}finally{let xe=I!==null?we.get(I).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(_,L,z,B,D,ne,ue){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=we.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve){let xe=_.texture,Pe=xe.format,Ne=xe.type;if(!We.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=_.width-B&&z>=0&&z<=_.height-D){Te.bindFramebuffer(U.FRAMEBUFFER,ve);let ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.bufferData(U.PIXEL_PACK_BUFFER,ne.byteLength,U.STREAM_READ),U.readPixels(L,z,B,D,Oe.convert(Pe),Oe.convert(Ne),0);let $e=I!==null?we.get(I).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,$e);let ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xd(U,ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ne),U.deleteBuffer(ye),U.deleteSync(ot),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,L=null,z=0){_.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,_=arguments[1]);let B=Math.pow(2,-z),D=Math.floor(_.image.width*B),ne=Math.floor(_.image.height*B),ue=L!==null?L.x:0,ve=L!==null?L.y:0;T.setTexture2D(_,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,ue,ve,D,ne),Te.unbindTexture()},this.copyTextureToTexture=function(_,L,z=null,B=null,D=0){_.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,_=arguments[1],L=arguments[2],D=arguments[3]||0,z=null);let ne,ue,ve,xe,Pe,Ne,ye,$e,ot,ht=_.isCompressedTexture?_.mipmaps[D]:_.image;z!==null?(ne=z.max.x-z.min.x,ue=z.max.y-z.min.y,ve=z.isBox3?z.max.z-z.min.z:1,xe=z.min.x,Pe=z.min.y,Ne=z.isBox3?z.min.z:0):(ne=ht.width,ue=ht.height,ve=ht.depth||1,xe=0,Pe=0,Ne=0),B!==null?(ye=B.x,$e=B.y,ot=B.z):(ye=0,$e=0,ot=0);let Xt=Oe.convert(L.format),et=Oe.convert(L.type),be;L.isData3DTexture?(T.setTexture3D(L,0),be=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(T.setTexture2DArray(L,0),be=U.TEXTURE_2D_ARRAY):(T.setTexture2D(L,0),be=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let kn=U.getParameter(U.UNPACK_ROW_LENGTH),tt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),gn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ji=U.getParameter(U.UNPACK_SKIP_ROWS),Zt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,xe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Pe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ne);let ks=_.isDataArrayTexture||_.isData3DTexture,ut=L.isDataArrayTexture||L.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let Dn=we.get(_),Vs=we.get(L),rn=we.get(Dn.__renderTarget),ai=we.get(Vs.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,rn.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let oi=0;oi<ve;oi++)ks&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(_).__webglTexture,D,Ne+oi),_.isDepthTexture?(ut&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(L).__webglTexture,D,ot+oi),U.blitFramebuffer(xe,Pe,ne,ue,ye,$e,ne,ue,U.DEPTH_BUFFER_BIT,U.NEAREST)):ut?U.copyTexSubImage3D(be,D,ye,$e,ot+oi,xe,Pe,ne,ue):U.copyTexSubImage2D(be,D,ye,$e,ot+oi,xe,Pe,ne,ue);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ut?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(be,D,ye,$e,ot,ne,ue,ve,Xt,et,ht.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(be,D,ye,$e,ot,ne,ue,ve,Xt,ht.data):U.texSubImage3D(be,D,ye,$e,ot,ne,ue,ve,Xt,et,ht):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,D,ye,$e,ne,ue,Xt,et,ht.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,D,ye,$e,ht.width,ht.height,Xt,ht.data):U.texSubImage2D(U.TEXTURE_2D,D,ye,$e,ne,ue,Xt,et,ht);U.pixelStorei(U.UNPACK_ROW_LENGTH,kn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,gn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ji),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Zt),D===0&&L.generateMipmaps&&U.generateMipmap(be),Te.unbindTexture()},this.copyTextureToTexture3D=function(_,L,z=null,B=null,D=0){return _.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,B=arguments[1]||null,_=arguments[2],L=arguments[3],D=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,L,z,B,D)},this.initRenderTarget=function(_){we.get(_).__webglFramebuffer===void 0&&T.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?T.setTextureCube(_,0):_.isData3DTexture?T.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?T.setTexture2DArray(_,0):T.setTexture2D(_,0),Te.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,Te.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var ir=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var sr=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,u=jt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new ft,Lh=new ft,Yr=[],Dh=new Sn,pv=new ft,qs=new gt,Ys=new wn,ya=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Dh.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Ys.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Lh.multiplyMatrices(n,us),qs.matrixWorld=Lh,qs.raycast(e,Yr);for(let o=0,a=Yr.length;o<a;o++){let l=Yr[o];l.instanceId=r,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,or,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ml=class extends Bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new ft,bl=new la,Zr=new wn,$r=new O,rr=class extends qt{constructor(e=new Ft,t=new Ml){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;Uh.copy(s).invert(),bl.copy(e.ray).applyMatrix4(Uh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,v=p;g<v;g++){let m=c.getX(g);$r.fromBufferAttribute(f,m),Nh($r,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,v=p;g<v;g++)$r.fromBufferAttribute(f,g),Nh($r,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nh(i,e,t,n,s,r,o){let a=bl.distanceSqToPoint(i);if(a<t){let l=new O;bl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _a=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,h=new O,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let S=[],w=d/n,M=0;d===0&&o===0?M=.5/t:d===n&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let E=R/t;f.x=-e*Math.cos(s+E*r)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(s+E*r)*Math.sin(o+w*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(E+M,1-w),S.push(c++)}u.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){let w=u[d][S+1],M=u[d][S],R=u[d+1][S],E=u[d+1][S+1];(d!==0||o>0)&&p.push(w,M,E),(d!==n-1||l<Math.PI)&&p.push(M,R,E)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Jr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,a=2*t-n;break;case Oc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:o=e,l=2*n-t;break;case Oc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-h*m+2*h*v-h*g,S=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,w=(-1-p)*m+(1.5+p)*v+.5*g,M=p*m-p*v;for(let R=0;R!==a;++R)r[R]=d*o[u+R]+S*o[c+R]+w*o[l+R]+M*o[f+R];return r}},wl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Tl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&mv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[h+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=sl;var Vi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=ia;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Tn{};El.prototype.ValueTypeName="color";var Al=class extends Tn{};Al.prototype.ValueTypeName="number";var Cl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends Tn{InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ia;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Tn{};Rl.prototype.ValueTypeName="vector";var Il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},gv=new Il,Pl=class{constructor(e){this.manager=e!==void 0?e:gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vl="\\[\\]\\.:\\/",vv=new RegExp("["+Vl+"]","g"),Hl="[^"+Vl+"]",xv="[^"+Vl.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",Hl),_v=/(WCOD+)?/.source.replace("WCOD",xv),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Sv=new RegExp("^"+yv+_v+Mv+bv+"$"),wv=["material","materials","bones","map"],Ll=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(e){let t=Sv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Ll;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var fn=Uint8Array,As=Uint16Array,Ev=Int32Array,su=new fn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ru=new fn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Av=new fn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),au=function(i,e){for(var t=new As(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Ev(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},ou=au(su,2),lu=ou.b,Cv=ou.r;lu[28]=258,Cv[258]=28;var cu=au(ru,0),Rv=cu.b,Hx=cu.r,Xl=new As(32768);for(je=0;je<32768;++je)Kn=(je&43690)>>1|(je&21845)<<1,Kn=(Kn&52428)>>2|(Kn&13107)<<2,Kn=(Kn&61680)>>4|(Kn&3855)<<4,Xl[je]=((Kn&65280)>>8|(Kn&255)<<8)>>1;var Kn,je,lr=(function(i,e,t){for(var n=i.length,s=0,r=new As(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new As(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new As(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=e-i[s],f=o[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)a[Xl[f]>>l]=c}else for(a=new As(n),s=0;s<n;++s)i[s]&&(a[s]=Xl[o[i[s]-1]++]>>15-i[s]);return a}),cr=new fn(288);for(je=0;je<144;++je)cr[je]=8;var je;for(je=144;je<256;++je)cr[je]=9;var je;for(je=256;je<280;++je)cr[je]=7;var je;for(je=280;je<288;++je)cr[je]=8;var je,hu=new fn(32);for(je=0;je<32;++je)hu[je]=5;var je;var Iv=lr(cr,9,1);var Pv=lr(hu,5,1),Gl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},En=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Wl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Lv=function(i){return(i+7)/8|0},Dv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new fn(i.subarray(e,t))};var Uv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],An=function(i,e,t){var n=new Error(e||Uv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,An),!t)throw n;return n},Nv=function(i,e,t,n){var s=i.length,r=n?n.length:0,o=s*8,a=!t,l=e.i,c=a||l!=2,u=e.f||0,f=e.p||0,h=e.b||0,p=e.l,g=e.d,v=e.m,m=e.n;if(!s||u&&!p)return a?new fn(0):t.subarray(0,e.b||0);a&&(t=new fn(s*3));var d=function(rt){var Ve=t.length;if(rt>Ve){var dt=new fn(Math.max(Ve*2,rt));dt.set(t),t=dt}};do{if(!p){u=En(i,f,1);var S=En(i,f+1,3);if(f+=3,S)if(S==1)p=Iv,g=Pv,v=9,m=5;else if(S==2){var E=En(i,f,31)+257,A=En(i,f+10,15)+4,I=E+En(i,f+5,31)+1;f+=14;for(var b=new fn(I),x=new fn(19),C=0;C<A;++C)x[Av[C]]=En(i,f+C*3,7);f+=A*3;for(var k=Gl(x),N=(1<<k)-1,V=lr(x,k,1),C=0;C<I;){var $=V[En(i,f,N)];f+=$&15;var w=$>>4;if(w<16)b[C++]=w;else{var G=0,K=0;for(w==16?(K=3+En(i,f,3),f+=2,G=b[C-1]):w==17?(K=3+En(i,f,7),f+=3):w==18&&(K=11+En(i,f,127),f+=7);K--;)b[C++]=G}}var H=b.subarray(0,E),ee=b.subarray(E);v=Gl(H),m=Gl(ee),p=lr(H,v,1),g=lr(ee,m,1)}else An(1);else{var w=Lv(f)+4,M=i[w-4]|i[w-3]<<8,R=w+M;if(R>s){l&&An(0);break}c&&d(h+M),t.set(i.subarray(w,Math.min(R,w+t.length-h)),h),e.b=h+=M,e.p=f=R*8,e.f=u;continue}if(f>o){l&&An(0);break}}c&&d(h+131072);for(var ce=(1<<v)-1,_e=(1<<m)-1,De=f;;De=f){var G=p[Wl(i,f)&ce],He=G>>4;if(f+=G&15,f>o){l&&An(0);break}if(G||An(2),He<256)t[h++]=He;else if(He==256){De=f,p=null;break}else{var X=He-254;if(He>264){var C=He-257,Q=su[C];X=En(i,f,(1<<Q)-1)+lu[C],f+=Q}var ge=g[Wl(i,f)&_e],se=ge>>4;ge||An(3),f+=ge&15;var ee=Rv[se];if(se>3){var Q=ru[se];ee+=Wl(i,f)&(1<<Q)-1,f+=Q}if(f>o){l&&An(0);break}c&&d(h+131072);var Se=h+X;if(h<ee){var Ce=r-ee,Be=Math.min(ee,Se);for(Ce+h<0&&An(3);h<Be;++h)t[h]=n[Ce+h]}for(;h<Se;++h)t[h]=t[h-ee]}}e.l=p,e.p=De,e.b=h,e.f=u,p&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u&&(c||h<t.length));return h!=t.length&&a?Dv(t,0,h):t.subarray(0,h)};var Fv=new fn(0);var Ov=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&An(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&An(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function uu(i,e){return Nv(i.subarray(Ov(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var zv=typeof TextDecoder<"u"&&new TextDecoder,Bv=0;try{zv.decode(Fv,{stream:!0}),Bv=1}catch{}var kv=[["01 | SkyTree \u2022 steel lattice",12174,61728],["02 | \u5929\u671B\u30C7\u30C3\u30AD \u2022 spire",2056,11796],["03 | \u58A8\u7530 \u2022 skyline",44016,72924],["04 | \u8857\u533A \u2022 east",35884,77706],["05 | Office towers",45856,151956],["06 | Riverside apartments",25928,88692],["07 | Asahi \u2022 golden hall",5544,26856],["08 | Sumida park \u2022 embankment",15888,75096],["09 | \u543E\u59BB\u6A4B \u2022 illuminated spans",9102,48852],["10 | \u5C4B\u5F62\u8239 1",6676,32868],["10 | \u5C4B\u5F62\u8239 2",5948,29280],["10 | \u5C4B\u5F62\u8239 3",5924,28596],["10 | \u5C4B\u5F62\u8239 4",6756,33012],["10 | \u5C4B\u5F62\u8239 5",5900,28632],["10 | \u5C4B\u5F62\u8239 6",5996,28920],["10 | \u5C4B\u5F62\u8239 7",5708,28164],["08 | Riverside \u2022 festival",34068,167556],["09 | Girder plates",12622,72912],["02 | Skytree \u2022 radial mullions",3280,15420],["25 | \u6D45\u8349 \u2022 \u685C\u306E\u30C6\u30E9\u30B9 \u2022 Floor",24,108],["21 | \u6D45\u8349 \u2022 \u685C\u306E\u30C6\u30E9\u30B9",37760,172464],["21 | \u6D45\u8349 \u2022 \u6841",92,480],["26 | \u5C4B\u5F62\u8239 \u2022 \u8239\u9996\u7532\u677F \u2022 Floor",16,42],["22 | \u5C4B\u5F62\u8239 \u2022 \u8239\u9996\u7532\u677F",16568,84702],["22 | \u5C4B\u5F62\u8239 \u2022 \u8ED2\u3068\u63D0\u706F",4096,22992],["22 | \u5C4B\u5F62\u8239 \u2022 \u8239\u5BA4",64,288],["27 | \u6A4B\u8A70 \u2022 \u77F3\u7573 \u2022 Floor",24,108],["23 | \u6A4B\u8A70 \u2022 \u77F3\u7573",40319,187668],["28 | \u5C55\u671B\u5BA4 \u2022 \u7A93\u8FBA \u2022 Floor",8,36],["24 | \u5C55\u671B\u5BA4 \u2022 \u7A93\u8FBA",44378,224460],["41 | \u4E0A\u91CE\u5F0F \u2022 \u7E04",5224,29088],["42 | \u6771 \u2022 \u7E04",4266,23604],["55 | \u5C4B\u4E0A \u2022 \u591C\u98A8 Floor",8,36],["51 | \u5C4B\u4E0A \u2022 \u591C\u98A8",30648,155352],["56 | \u4E18 \u2022 \u590F\u8349 Floor",8,36],["52 | \u4E18 \u2022 \u590F\u8349",120974,355620],["57 | \u96FB\u8ECA \u2022 \u7A93\u969B Floor",8,36],["53 | \u96FB\u8ECA \u2022 \u7A93\u969B",4324,22920],["14 | Sumida \u2022 two banks",23412,106380],["09 | \u543E\u59BB\u6A4B \u2022 abutments",640,3168],["14 | Sumida \u2022 bridges",1744,7848],["13 | Tokyo \u2022 waterfront districts",22424,100908],["14 | Sumida \u2022 bends",432,1944],["31 | \u6D74\u8863 \u2022 \u671D\u9854",3618,19620],["33 | \u9AEA\u98FE\u308A",8216,48630],["35 | \u56E3\u6247",1213,6948],["37 | \u9EBB\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",7300,39312],["32 | \u6D74\u8863 \u2022 \u9752\u6D77\u6CE2",2932,15744],["34 | \u9AEA",4926,25836],["36 | \u30AB\u30E1\u30E9",97,576],["38 | \u958B\u895F\u30B7\u30E3\u30C4",7046,37380]],ec=location.protocol!=="file:",j=i=>document.getElementById(i),vt=O,Pn=Math.random,Qe=(i,e)=>i+Pn()*(e-i),lt=Math.PI,Ke=$h.clamp,Pu=document.createElement("canvas");if(!Pu.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"}))throw j("loading").textContent="\u6B64\u8BBE\u5907\u672A\u80FD\u542F\u52A8 3D \u753B\u9762\u3002\u8BF7\u7528\u65B0\u7248 Safari \u6216 Chrome \u6253\u5F00\uFF0C\u5E76\u786E\u8BA4\u8BBE\u5907\u652F\u6301 WebGL 2\u3002",Error("WebGL 2 unavailable");var zt=new xa({canvas:Pu,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});j("view").prepend(zt.domElement);var ii=new ir,Ae=new Ht(51,1,.18,3900),jn=Ae.clone(),Le=i=>({value:i}),ke={exposure:Le(1),emit:Le(Array.from({length:4},()=>new it(0,0,0,0))),tint:Le(Array.from({length:4},()=>new vt)),wakes:Le(Array.from({length:7},()=>new it)),time:Le(0),sun:Le(new vt),lightPos:Le(new vt),res:Le(new Je)},tn=(i,e,t={},n={})=>new un({vertexShader:i,fragmentShader:e,uniforms:{...ke,...t},...n}),$i=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
float fb(vec2 p){float a=0.;float w=.53; for(int i=0;i<5;i++){a+=noise(p)*w;p=mat2(1.71,1.07,-1.07,1.71)*p+9.41;w*=.51;}return a;}`,Os=navigator.maxTouchPoints>0||innerWidth<840,ka=()=>Ke((1.2-Ae.aspect)*1.36,0,1);ke.floorActors=Le(new it);ke.venue=Le(0);ke.portrait=Le(0);ke.lampPos=Le(Array.from({length:2},()=>new it));ke.soilAO=Le(null);ke.shore=Le(new vt);ke.footYaw=Le(new Je);ke.afterglow=Le(0);ke.strongColor=Le(new vt);ke.primary=Le(new it);var St="free",Xi="auto",mr=Os?1:2,nn=()=>Xi==="auto"?mr:Number(Xi),Vv=["\u4F4E","\u4E2D","\u9AD8","\u6781\u81F4"],vr={free:"\u81EA\u7531\u89C2\u8D4F",festival:"\u5341\u4E94\u5206\u949F\u6F14\u51FA",endless:"\u65E0\u9650\u82B1\u706B",night:"\u6DF1\u591C\u966A\u4F34"},At={active:!1,base:null},qi=[.19,.83,.73];try{let i=JSON.parse(localStorage.getItem("sumida-settings"));["auto","0","1","2","3"].includes(i?.q)&&(Xi=i.q),i?.v?.length===3&&i.v.every(e=>Number.isFinite(e)&&e>=0&&e<=1)&&(qi=i.v)}catch{}function fu(){try{localStorage.setItem("sumida-settings",JSON.stringify({q:Xi,v:qi}))}catch{}}var du=[["\u5782\u67F3","\u5E38\u89C1","\u7EC6\u957F\u7684\u91D1\u679D\u968F\u91CD\u529B\u4E0B\u5782\uFF0C\u50CF\u6CB3\u5CB8\u591C\u98CE\u4E2D\u7684\u67F3\u6761\u3002"],["\u516B\u91CD\u83CA","\u5E38\u89C1","\u4E24\u91CD\u82B1\u82AF\u6B21\u7B2C\u7EFD\u653E\uFF0C\u8D64\u6A59\u8272\u82B1\u74E3\u95F4\u5D4C\u7740\u91D1\u8272\u6D41\u661F\u3002"],["\u7261\u4E39","\u5E38\u89C1","\u9752\u84DD\u8272\u661F\u70B9\u77ED\u4FC3\u800C\u660E\u4EAE\uFF0C\u82B1\u74E3\u5728\u591C\u7A7A\u91CC\u4E00\u95EA\u800C\u8FC7\u3002"],["\u5343\u8F6E","\u73CD\u7A00","\u4E00\u6735\u5927\u82B1\u6563\u6210\u8BB8\u591A\u5C0F\u82B1\uFF0C\u4EFF\u4F5B\u661F\u7FA4\u540C\u65F6\u76DB\u653E\u3002"],["\u661F\u73AF","\u5C11\u89C1","\u94F6\u7EFF\u661F\u706B\u6CBF\u503E\u659C\u7684\u5706\u73AF\u5C55\u5F00\uFF0C\u5728\u98CE\u4E2D\u7F13\u7F13\u4E0B\u843D\u3002"],["\u9526\u51A0","\u73CD\u7A00","\u5C42\u5C42\u91D1\u96E8\u5728\u7A7A\u4E2D\u53D8\u8272\uFF0C\u518D\u788E\u6210\u95EA\u70C1\u7684\u7EC6\u5C0F\u4F59\u70EC\u3002"],["\u5FC3\u5F62","\u9650\u5B9A","\u73AB\u7470\u8272\u7684\u53CC\u5F27\u76F8\u9047\uFF0C\u628A\u590F\u591C\u7684\u5FC3\u613F\u7559\u5728\u7A7A\u4E2D\u3002"]],Lu=i=>i<95?"\u5F00\u5E55":i<244?"\u5E8F\u7AE0":i<464?"\u5C55\u6F14":i<556?"\u95F4\u594F":i<790?"\u9AD8\u6F6E":i<866?"\u8C22\u5E55":i<900?"\u6563\u573A":"\u6F14\u51FA\u7ED3\u675F",Du=new gt(new _a(3200,40,24),tn(`
varying vec3 dir;
void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,`
varying vec3 dir;
uniform float time,venue;uniform vec3 sun,lightPos;
${$i}
void main(){
 vec3 d=normalize(dir);float y=max(0.,d.y);
 vec2 p=d.xz/(.18+y)*vec2(2.7,3.6)+vec2(.005*time,4.);
 float n=fb(p+fb(p*1.4)*1.37);
 float high=fb(p*vec2(.63,1.39)+vec2(5.,-.003*time));
 float horizon=exp(-6.9*y);
 float district=.45+.55*noise(vec2(8.*d.x,7.*d.z));
 vec3 c=mix(vec3(.036,.079,.169),vec3(.227,.294,.401),horizon);
 c+=vec3(.211,.12,.056)*exp(-11.*y)*district;
 float billow=smoothstep(.35,.77,n+.17*(high-.5));
 c+=vec3(.062,.081,.112)*(billow-.34)+vec3(.032,.044,.073)*smoothstep(.43,.76,high);
 c+=vec3(.102,.066,.057)*billow*horizon*district;
 c+=sun*(.043+.171*n)*exp(-length(d-normalize(lightPos-cameraPosition))*5.);
 if(venue==5.){
  float hills=.043+.117*fb(d.xz*vec2(5.,4.1)+9.);
  float nearer=.003+.104*fb(d.xz*vec2(11.,6.));
  vec3 haze=vec3(.206,.245,.318)+vec3(.107,.068,.048)*horizon*district;
  c=mix(haze,c,smoothstep(hills-.003,hills+.004,y));
  c=mix(haze*.77+vec3(.04,.047,.064)*high,c,smoothstep(nearer-.002,nearer+.003,y));
 }
 vec2 q=d.xy*480.;float h=hash(floor(q));
 c+=step(.9974,h)*smoothstep(.122,.358,y)*(.4+.32*sin(2.*time+452.*h))*exp(-15.*dot(fract(q)-.5,fract(q)-.5));
 gl_FragColor=vec4(c,1.);
}`,{},{side:Nt,depthWrite:!1}));Du.renderOrder=50;ii.add(Du);var br=`
 uniform vec4 emit[4];
 uniform vec3 tint[4];
 // GGX distribution, Schlick Fresnel and Smith visibility in the shared scene space.
 vec3 brdf(vec3 n,vec3 v,vec3 l,vec3 albedo,float rough,float metal){
   vec3 h=normalize(l+v);
   float nh=max(dot(n,h),0.),nl=max(dot(n,l),0.),nv=max(.01,dot(n,v));
   float a2=rough*rough*rough*rough,k=(rough+1.)*(rough+1.)*.125;
   float q=1.+nh*nh*(a2-1.);
   vec3 f=mix(vec3(.035),albedo,metal);
   f+=(1.-f)*pow(1.-clamp(dot(h,v),0.,1.),5.);
   return nl*((1.-f)*(1.-metal)*albedo*.31831+f*.07958*a2/max(.0001,q*q*mix(nl,1.,k)*mix(nv,1.,k)));
 }
 vec3 flashAt(vec3 p,vec3 n){
  vec3 c=vec3(0.);
  for(int i=0;i<4;i++){
   vec3 v=emit[i].xyz-p;
   float d=length(v);
   c+=tint[i]*emit[i].w*(.24+.84*abs(dot(n,v/max(d,1.))))/(1.+.000012*d*d);
  }return c;
 }`,Hv=tn(`
attribute vec3 pigment;
uniform float time,family,portrait;
varying vec3 c,p,obj,smoothN;
void main(){
 smoothN=normalMatrix*normal;obj=position;c=pigment/70.;
 vec3 drifting=position;
 if(family==24.||family==21.){
   float k=family==24.?1.34:.56;
   drifting.y+=max(0.,position.y-.9)*portrait*k;
 }
 if((family==41.||family==42.)&&c.r>.13){
    drifting.x+=.009*sin(time*1.34+position.x*.66)*smoothstep(.0,.7,c.r);
 }
 if(family==52.){
    if(c.g>c.r*1.21)drifting.x+=.043*sin(time*1.56+position.z*1.51+position.x)*smoothstep(-1.43,-.95,position.y);
 }
 if(family==53.)drifting.y+=max(.0,position.y+.2)*portrait*.94;
 p=(modelMatrix*vec4(drifting,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,`
varying vec3 c,p,obj,smoothN;
uniform float family,time,venue;
${$i}
${br}
void main(){
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 vec3 eye=normalize(cameraPosition-p);
 vec3 v=c;
 vec3 N=abs(n);
 float depth=length(cameraPosition-p),l=max(v.x,max(v.y,v.z));
 float fog=1.-exp(-max(0.,depth-150.)*.0011);
 vec3 air=mix(vec3(.221,.263,.337),vec3(.123,.187,.278),smoothstep(.0,.37,p.y/depth));
 vec3 h=flashAt(p,n);
 float side=.45+.55*N.z+.12*N.y;
 if(family==13.){
   // Window phase is tied to world coordinates. Fade small mullions in the distance.
   float x=N.z>.5?p.x:p.z;
   vec2 grid=vec2(x*.36,p.y*.303);
   vec2 uv=fract(grid);
   float unit=hash(floor(grid)+floor((N.z>.5?p.z:p.x)*.5));
   float width=.22+.09*sin(87.*c.b);
   vec2 mask=abs(uv-.5);
   float window=(1.-smoothstep(width,width+.056,mask.x))*(1.-smoothstep(.25,.34,mask.y));
   float stair=smoothstep(.917,.966,fract(x*.047));
   vec3 emitColor=mix(vec3(.59,.79,1.),vec3(1.,.686,.403),smoothstep(.14,.63,hash(floor(grid*.24))));
   float floorLit=smoothstep(.54,.99,unit)+.22*stair;
   float ao=mix(.72,1.,smoothstep(5.,13.,p.y));
   v=c*(.55+.22*N.z+.34*N.y)*ao;
   if(N.y<.5){
     v+=emitColor*window*(.07+floorLit*.88);
     v+=vec3(.046,.055,.065)*(1.-smoothstep(.015,.081,uv.y));
   }
   v+=h*.18;
   if(l>1.)v=c;
 }else if(family==14.){
   float spot=exp(-.34*abs(mod(p.x+10.,20.)-10.));
   v=c*(.48+.32*N.y+.24*N.z);
   v+=vec3(.17,.091,.045)*spot*exp(-abs(p.y-4.)*.41);
   if(l>1.)v=c*.78;
   v+=h*.15;
 }else if(family<=2.){
  v*=vec3(.902,.933,.978);
  v*=.44+.46*N.z+.24*N.x;
  if(family==2.){
   float a=atan(p.z+1030.,p.x-475.);
   v*=.84+.24*sin(a*2.+.63);
   if(p.y>508.)v*=1.14+.15*cos(p.y*1.8);
   if(p.y<458.&&l<1.8)v*=1.08+.19*sin(a*29.);
  }
  v+=h*.218;
  float band=.5+.5*cos(.063*p.y+1.3);
  v*=.83+.31*band;
  if(family==2.&&l>1.1)v+=vec3(.39,.43,.54);
  fog*=.44;
 }else if(family<7.){
  float x=(N.x>.7?p.z:p.x);
  float room=fract((p.y-.08)/3.25);
  float blinds=hash(floor(vec2(x*1.46,p.y*.28)));
  float ledge=smoothstep(.28,.75,room);
  if(l<.25){
    float ao=.73+.15*room+.19*noise(p.xy*.45);
    v*=side*ao*vec3(.77,.85,.88);
    v+=vec3(.036,.029,.024)*pow(max(0.,1.-p.y/48.),2.)*(.13+.87*noise(p.xz*.41));
  }else{
    v*=side*(.64+.48*blinds)*(.69+.42*ledge);
    float bar=abs(fract(x*.79)-.5);
    v*=.69+.31*smoothstep(.01,.16,bar);
    float unit=hash(floor(vec2(x*.29,p.y*.308))+floor(p.z));
    v*=mix(vec3(.79,.97,1.19),vec3(1.24,.94,.71),smoothstep(.26,.67,unit));
    v*=mix(.67,1.67,smoothstep(.11,.94,unit));
    if(blinds>.888&&ledge>.61)v*=1.51;
    v+=brdf(n,eye,normalize(vec3(.57,.39,.79)),c,.36,.35)*.16;
  }
  v+=h*(.164+.184*N.y+.16*smoothstep(.7,1.,room));
  if(depth>540.)v=mix(v,vec3(dot(v,vec3(.24,.62,.14))),.34)*.8;
 }else if(family==7.){
  if(p.z>-329.&&p.y>40.6){
   n=normalize(smoothN*mat3(viewMatrix));if(dot(n,eye)<0.)n=-n;
   vec3 r=reflect(-eye,n);
   float y=r.y+.09*sin(r.x*4.);
   float shore=exp(-abs(y+.16)*8.);
   float spec=pow(max(0.,dot(n,normalize(vec3(.42,-.78,.42)+eye))),27.);
   float spec2=pow(max(0.,dot(n,normalize(vec3(-.8,.43,.53)+eye))),16.);
   v=vec3(.235,.128,.049)+vec3(.51,.29,.059)*(.6+.46*n.y+.18*cos(6.*y));
   v+=vec3(.37,.25,.075)*shore*(.55+.45*noise(r.xz*40.));
   v+=vec3(1.,.77,.33)*(spec*1.43+spec2*.71);
   v*=.54+.39*pow(max(0.,dot(eye,n)),.67);
   v+=brdf(n,eye,normalize(vec3(.39,.76,.34)),vec3(.83,.52,.14),.32,.88)*.34;
   v+=h*.24;
  }else{
   v*=side*(.41+.23*noise(p.xy*.52))+.06;
   if(p.y>101.)v*=1.01;
   v+=h*.12;
  }
 }else if(family==8.){
  float spot=exp(-abs(mod(p.x+5.,10.)-5.)*.54);
  v*=mix(.531,.6,step(1.4,l));
  v+=vec3(.21,.13,.054)*spot*(.43+noise(p.xy*1.74));
  v+=h*.135;
 }else if(family==9.){
  float t=dot(p.xz-vec2(-151.,-32.),vec2(.287,-.953));
  float fall=exp(-abs(mod(t+8.,16.)-8.)*.43);
  v*=mix(.55+.28*N.y+.16*N.z,.84,step(2.8,l));
  v+=vec3(.21,.101,.046)*fall*exp(-.27*abs(p.y-16.));
  if(p.y<9.3)v*=.74+.29*noise(p.xy*1.28);
  float amber=dot(v,vec3(.39,.51,.1));
  v=mix(amber*vec3(1.04,.94,.92),v,.59)*.66;
  v=mix(v,vec3(.127,.182,.262),.18+.11*smoothstep(30.,310.,depth));
  v+=h*.218;
 }else if(family==10.){
  v*=.52+N.y*.15+N.z*.42;
  if(l>1.7)v*=vec3(.576,1.44,.89);
  if(l<.66)v*=.75;
  v=v*.79+h*(.16+.37*N.y);
  v+=vec3(.19,.068,.018)*exp(-abs(obj.y-.45)*1.1)*(.37+.63*noise(p.xz*.9));
 }else if(family>=51.){
  float roll=.5+.5*sin(p.z*.37+time*4.4+p.x*.137);
  v*=.36+.45*N.y+.115*N.x;
  if(l>.8)v+=vec3(.215,.129,.07);
  if(family==53.){
    float floorGlow=.38*exp(-abs(abs(obj.x)-6.5)*.56);
    v*=vec3(.92,.894,.88)*(.75+.19*roll+floorGlow);
    v+=vec3(.061,.051,.045)*N.x*(.3+smoothstep(-1.45,1.5,obj.y));
    if(l>.82)v+=vec3(.21,.157,.103);
  }
  if(family==52.){
   bool leaf=c.g>1.21*c.r,bark=c.r>1.14*c.g;
   vec2 uv=vec2(obj.x+.78*obj.z,obj.y);
   float ridges=noise(uv*vec2(51.,3.6)+noise(uv*9.)*1.39);
   float pores=noise((obj.xz+obj.y)*83.);
   if(!leaf){
    n=normalize(smoothN*mat3(viewMatrix));
    if(dot(n,eye)<0.)n=-n;
    n=normalize(n+vec3(pores-.5,ridges-.5,noise(uv*24.)-.5)*(bark?.48:.33));
    v=c*vec3(.51,.59,.71)*(bark?.47+.53*ridges:.66+.51*pores);
    v+=brdf(n,eye,normalize(vec3(.43,.65,-.61)),c,.73+.18*pores,0.)*1.25;
    v*=.46+.54*smoothstep(-1.43,-1.24,obj.y);
   }else{
    v*=.54+.35*noise(p.xz*1.69);
    if(obj.y< -1.455){
       v=c*(.31+.37*noise(obj.xz*7.)+.32*noise(obj.xz*1.18));
    }
    v+=vec3(.033,.059,.041)*abs(dot(n,normalize(vec3(.22,.45,-.67))));
   }
  }
  v+=h*.21;
 }else if(family>=41.){
  float k=max(.0,dot(eye,n));
  if(l>.54){
   float rib=.93+.065*cos(obj.y*361.);
   v=(v*vec3(.61,.69,.73)+vec3(.155,.093,.03))*(.48+.49*k)*rib;
   v+=vec3(.189,.068,.012)*pow(k,4.)*(1.+.041*sin(4.1*time+obj.x));
  }else{
   v*=.51;
   v+=vec3(.10,.073,.053)*pow(1.-k,1.8);
  }
  v+=h*.061;
 }else{
  float edge=pow(1.-max(0.,dot(eye,n)),3.);
  if(l>.78){
    float curve=pow(max(.0,dot(eye,n)),1.55);
    v*=.35+.36*curve;
    if(family<22.5)v+=vec3(.11,.055,.019)*pow(curve,4.);
    if(family==23.){float beam=length(vec2((abs(obj.x)-5.98)*3.,(obj.y-1.12)*1.63));v*=max(.31,.91-.48*beam);v+=vec3(.29,.18,.103)*exp(-beam*beam*4.);}
    v*=.97+.056*sin(obj.y*378.);
    v+=vec3(.065,.03,.005);
  }else{
   v*=.31+.53*max(0.,dot(n,normalize(vec3(.3,.74,-.53))))+.22*N.y;
   v+=vec3(.27,.101,.026)*edge*max(0.,n.y+.32);
   v+=vec3(.063,.029,.016)*abs(n.x)*noise(obj.xy*19.);
  }
  v+=h*(.153+.25*edge);
 }
 if(family>=21.&&l<.84){
  vec3 moon=normalize(vec3(.48,.81,-.36));
  float edge=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  float grain=noise(vec2(obj.x+obj.z,obj.y)*vec2(46.,8.));
  float metal=family==53.||family==51.?.45:.12;
  v+=brdf(n,eye,moon,c,.48+.31*grain,metal)*vec3(.61,.82,1.24);
  v+=vec3(.028,.038,.058)*(.62+.51*n.y)+vec3(.057,.031,.016)*(.5-.5*n.z);
  v+=vec3(.087,.114,.16)*(family==52.?.44:1.)*edge*(.5+.5*grain);
 }
 if(l>2.8&&v.g<.29)v*=.67+.33*cos(time*3.14+p.y*.1);
 if(family<15.)air+=vec3(.064,.034,.017)*exp(-abs(p.y-26.)*.015);
 v=mix(v,air,fog*mix(.91,.47,smoothstep(.3,1.,l)));
 if(family<=10.)v=mix(v,vec3(.13,.168,.23),.037+.032*noise(p.xy*.043));
 if(family<11.||family>=21.)v=min(v,vec3(family<9.?1.34:.92));
 float focal=family==41.||family==42.?.62:mix(.53,1.,smoothstep(.8,2.6,depth));
 gl_FragColor=vec4(v,focal);
}`,{family:Le(0)},{side:Ut}),Gv=tn(`
varying vec3 local,wp;
void main(){
 local=position;wp=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,`
uniform float family,time,afterglow;
uniform sampler2D soilAO;
uniform vec4 floorActors,primary;
uniform vec2 footYaw;
uniform vec3 strongColor;
varying vec3 local,wp;
${$i}
${br}
float line(float d,float w){
 float aa=max(.0001,fwidth(d)*.84);
 return 1.-smoothstep(w-aa,w+aa,abs(d));
}
float grid(vec2 p,vec2 w){
 vec2 s=abs(fract(p)-.5);
 return max(line(.5-s.x,w.x),line(.5-s.y,w.y));
}
float contact(vec2 foot, vec2 p, float angle,float male){
 vec2 d=p-foot;
 vec2 dir=normalize(vec2(-.4+.24*afterglow,1.));
 float distanceAlong=max(0.,dot(d,dir));
 vec2 shadow=d-dir*clamp(distanceAlong,0.,1.31);
 float body=exp(-dot(shadow,shadow)*(21.-min(14.,9.*distanceAlong))-1.73*length(d));
 vec2 pos=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*d;
 vec2 shape=vec2(abs(pos.x)-(.076+.022*male),pos.y-sign(pos.x)*(.011+.023*male))*vec2(14.,7.75);
 float shoes=exp(-.85*dot(shape,shape));
 float contact=exp(-1.65*dot(shape,shape));
 return clamp(1.-.54*shoes-.32*contact-(.44+.143*afterglow)*body-.12*exp(-6.*dot(d,d)),.115,1.);
}
void main(){
 vec2 p=local.xz;
 vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
 float upward=abs(n.y);
 float q=noise(p*5.)-.5, stone=fb(p*vec2(1.7,2.7));
 vec3 c=vec3(0.);
 float grout=0.,gloss=.0;
 vec3 base=vec3(.22,.246,.295);
 float ledge=0.;
 
 if(family==25.){
  vec2 uv=p*vec2(1.13,2.28);
  uv.x+=floor(uv.y)*.5;
  grout=grid(uv,vec2(.005,.011));
  base+=vec3(.028,.03,.034)*(hash(floor(uv))-.5)*2.;
  float rim=abs(p.y+6.74);
  if(rim<.096){
    float gridline=max(line(rim-.089,.006),line(abs(fract(p.x*34.)-.5),.22));
    base=mix(vec3(.028,.033,.04),vec3(.215,.224,.229),gridline);grout=0.;
  }
  if(p.y< -7.08)base=vec3(.29,.247,.221);
  float lamp=mod(p.x,2.22)-1.11;
  float src=length(vec2(lamp*2.,p.y+7.57));
  c+=vec3(.53,.274,.123)*exp(-2.41*min(length(p-vec2(-5.73,-7.34)),length(p-vec2(4.38,-7.34))));
  base*=1.-.213*smoothstep(3.29,4.25,abs(p.x))*(1.-smoothstep(.59,1.524,abs(p.y+4.42)));
  c+=vec3(.94,.46,.166)*.75*exp(-src*2.7);
  ledge=exp(-abs(p.y+7.53)*8.);
  gloss=.26;
 }else if(family==26.){
  vec2 uv=p*vec2(5.72,.39);
  uv.y+=hash(vec2(floor(uv.x),3.));
  grout=grid(uv,vec2(.016,.0018));
  float grain=noise(vec2(p.x*134.+q*1.2,p.y*.96))*.21+noise(p*vec2(49.,.42))*.28;
  base=vec3(.388,.208,.112)*(.52+grain+hash(vec2(floor(uv.x),7.))*.26);
  float nail=length((abs(fract(uv)-.5)-vec2(.32,.481))*vec2(.175,2.56));
  if(nail<.005)base*=.41;
  float deck=abs(abs(p.x)-2.94);
  float beam=length(vec2((abs(p.x)-3.076)*1.56,mod(p.y+5.05,1.84)-.92));
  c+=vec3(.45,.195,.046)*exp(-3.85*beam);
  base*=1.-.43*exp(-length((vec2(abs(p.x),p.y)-vec2(2.,-5.52))*vec2(5.,6.)));
  base*=1.-.28*exp(-length((vec2(abs(p.x),p.y)-vec2(2.41,-5.01))*vec2(5.,6.)));
  c+=vec3(.389,.194,.064)*exp(-deck*2.2)*(.45+.55*noise(vec2(.24,p.y*2.8)));
  ledge=exp(-abs(p.y+6.56)*9.);
  gloss=.34;
 }else if(family==27.){
  vec2 uv=p*vec2(1.6,3.2);
  uv.x+=floor(uv.y)*.49;
  grout=grid(uv,vec2(.009,.014));
  base=vec3(.27,.247,.258)*(.78+.3*hash(floor(uv)));
  if(abs(abs(p.x)-2.14)<.31)base=vec3(.147,.16,.196);
  float stripe=abs(abs(p.x)-2.14);
  if(stripe<.103){
    vec2 tile=abs(fract(p*vec2(5.,4.))-.5);
    float dotGrid=1.-smoothstep(.013,.018,length((fract(p*20.)-.5)*.05));
    base=vec3(.395,.28,.157)*(.82+.44*dotGrid+.19*step(.481,tile.y));
    grout=0.;
  }
  if(stripe<.301&&stripe>.261)base=vec3(.411,.308,.214);
  float drain=abs(p.y+6.51);
  if(drain<.094){
   float holes=step(.18,abs(fract(p.x*33.)-.5));
   base=vec3(.092,.083,.087)+vec3(.105,.093,.093)*holes;
  }
  c+=vec3(.42,.245,.097)*exp(-1.09*length(vec2(abs(p.x)-5.49,p.y+7.02)));
  float xi=mod(p.x-1.5,2.)-1.;
  c+=vec3(.41,.192,.081)*exp(-2.5*length(vec2(xi*2.,p.y+7.08)));
  ledge=exp(-abs(p.y+7.14)*5.);
  gloss=.32;
 }else if(family>=55.){
  if(family==56.){
   base=mix(vec3(.09,.138,.127),vec3(.255,.223,.193),1.-smoothstep(.66,2.24,abs(p.x-.25*sin(p.y))+stone*.38));
   base*=.67+.47*noise(p*26.)+.45*noise(p*1.81);
   base*=.79+.28*noise(p*84.)+.097*step(.77,noise(p*37.));
  }else if(family==55.){
   base=vec3(.209,.229,.269);
   grout=grid(p*1.33,vec2(.006));
   c+=vec3(.44,.201,.091)*exp(-2.1*length(vec2(mod(p.x+.56,3.36)-1.68,p.y+5.38)));
   gloss=.26;
  }else{
   base=vec3(.245,.225,.178)+.048*noise(p*131.);
   base*=1.-.36*exp(-abs(p.y+1.22)*3.)*smoothstep(1.5,1.9,abs(p.x));
   base*=1.-.38*exp(-abs(abs(p.x)-8.5)*3.);
   c+=vec3(.25,.195,.114)*exp(-.88*length(vec2(abs(p.x)-6.51,p.y+.92)));
   c+=vec3(.12,.079,.043)*exp(-abs(p.y+1.87)*4.);
   gloss=.43;
  }
 }else{
  vec2 uv=p*vec2(.935,.708);
  grout=grid(uv,vec2(.0021,.0019));
  base=vec3(.146,.183,.234)*(.87+.16*stone+.06*hash(floor(uv)));
  base+=vec3(.059)*line(fract(uv.x)-.99,.002);
  if(abs(p.y+4.74)<.092)base=vec3(.06,.062,.079)+vec3(.105)*line(abs(fract(p.x*39.)-.5),.2);
  float pedestal=min(length(p-vec2(2.69,-4.041)),length(p-vec2(-4.07,-4.18)));
  base*=.27+.73*smoothstep(.19,.45,pedestal);
  float brass=line(pedestal-.409,.006)+line(pedestal-.447,.0025);
  base+=vec3(.212,.135,.057)*brass;
  c+=vec3(.74,.326,.105)*exp(-5.6*abs(p.y+5.061));
  c+=vec3(.37,.205,.068)*line(p.y+4.57,.013);
  c+=vec3(.28,.135,.04)*line(p.y+4.45,.004);
  gloss=.62;ledge=exp(-abs(p.y+5.08)*3.);
 }
 vec3 eye=normalize(cameraPosition-wp);
 vec3 inc=normalize(primary.xyz-wp);
 float broad=pow(max(.0,dot(reflect(-eye,n),inc)),14.);
 vec3 rim=strongColor*afterglow;
 vec3 v=base*(.68+.43*stone+q*.085+.11*noise(p*195.))*(1.-.56*grout);
 v*=vec3(.62,.71,.917)+rim*.36;
 v+=gloss*(.54+.39*stone-.14*grout)*broad*(vec3(.227,.304,.43)+rim*.67);
 v+=vec3(.088,.047,.021)*exp(-abs(p.x+3.37)*1.3);
 v*=.55+.45*upward;
 if(family==25.||family==27.){
   vec2 kiosk=vec2(abs(p.x)-9.77,p.y+(family==25.?2.63:1.32));
   float stall=length(max(abs(kiosk)-vec2(3.12,.77),0.));
   v*=.49+.51*smoothstep(.02,.71,stall);
   v+=vec3(.18,.087,.032)*exp(-stall*1.32);
 }
 v+=c;
 vec2 micro=vec2(noise(p*126.),noise(p*91.+19.))-.5;
 vec3 normalDetail=normalize(n+vec3(micro.x,0.,micro.y)*(family==56.?.46:.13));
 v+=brdf(normalDetail,eye,normalize(vec3(.4,.7,-.64)),base,.89-.47*gloss+.09*q,.036)*vec3(.65,.82,1.14);
 v+=vec3(.028,.019,.014)*smoothstep(.01,.8,upward);
 if(family==56.)v*=texture2D(soilAO,p/vec2(24.,12.)+.5).r;
 v*=contact(floorActors.xy,p,footYaw.x,.0)*contact(floorActors.zw,p,footYaw.y,1.);
 gl_FragColor=vec4(v*(1.-ledge*.4),1.);
}`,{family:Le(25)},{side:Ut}),Wv=tn(`
attribute vec3 pigment;
uniform float family;
uniform mat4 bones[10];
uniform float blink;
uniform vec4 gesture;
uniform vec2 pivotStep;
uniform vec4 gait;
varying vec3 obj,vn,wp;
varying vec2 paint;
void main(){
 int j=int(pigment.b+.1);
 obj=position;
 paint=pigment.rg;
 vec3 p=position;
 if(family==35.||family==36.){
   p-=family==35.?vec3(.34,1.342,-.238):vec3(.361,1.586,-.257);
   p+=vec3(family==35.?.223:.252,family==35.?1.014:1.075,-.327);
 }
 if(j>=11){
   float finger=float(j-11);
   float curl=gesture.x+gesture.y*step(.5,finger);
   float tip=smoothstep(.308,.369,-p.z);
   p.x-=tip*curl*.026;p.z+=tip*curl*.033;
   p.y+=tip*.006*(1.5-finger)*(1.-curl);
   if(j==11)p.z-=gesture.y*tip*.021;
   j=7;
 }
 if(j==10){
  float eyeY=mod(family,2.)>.5?1.5293:1.598;
  p.y=mix(p.y,eyeY,blink*.91);j=1;
 }
 vec3 n=normal;
 float y=p.y;
 if(j==0||j>=8){
   float side=j==8?0.:j==9?1.:smoothstep(-.06,.06,p.x);
   vec2 delta=mix(gait.xy,gait.zw,side);
   float weight=1.-smoothstep(.105,.896,y);
   if(j==0&&(pigment.r==2.||pigment.r==9.))weight*=.74;
   p.z+=weight*delta.x;
   float heel=(1.-smoothstep(.08,.31,y))*step(y,.265);
   float rock=mix(pivotStep.x,pivotStep.y,side);
   p.y+=heel*max(0.,rock)*.045;
   p.z+=heel*rock*.036;
   if(pigment.r==2.||pigment.r==9.){
    float hem=(1.-smoothstep(.12,.88,y));
    p.z+=hem*(.008*gesture.z+.012*gesture.w*sin(18.*p.x+6.*p.y));
    p.x+=hem*.009*gesture.z;
   }
   p.y+=delta.y*(1.-smoothstep(.12,.58,y));
   p.z-=delta.y*.84*(1.-smoothstep(.0,.33,abs(y-.47)));
   mat4 m=bones[0];float t=smoothstep(.28,1.22,y);
   p=mix(p,(m*vec4(p,1.)).xyz,t);n=mix(n,mat3(m)*n,t);
 }else{
   mat4 m=bones[j];
   p=(m*vec4(p,1.)).xyz;
   n=mat3(m)*n;
 }
 wp=(modelMatrix*vec4(p,1.)).xyz;vn=mat3(modelMatrix)*n;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,`
uniform vec3 dye,trim,locks,skinTone;
varying vec2 paint;
varying vec3 obj,vn,wp;
uniform float family,time,venue,afterglow;
uniform vec4 primary;
uniform vec3 strongColor;
${br}
${$i}
float petals(vec2 p){
 float a=atan(p.y,p.x);
 float shape=length(p)-(.225+.086*cos(5.*a));
 return (1.-smoothstep(-.016,.016,shape))*smoothstep(.03,.079,length(p));
}
float printFlower(vec2 p){
 vec2 c=floor(p),q=fract(p)-.5;
 float m=hash(c);
 q+=vec2(.11*cos(m*17.),.15*sin(m*28.));
 q=mat2(cos(m*11.),sin(m*11.),-sin(m*11.),cos(m*11.))*q;
 float r=length(q),a=atan(q.y,q.x);
 float large=petals(q)*(1.-.53*smoothstep(.79,1.,cos(5.*a)));
 float stamen=1.-smoothstep(.035,.053,r);
 float tiny=petals((q-vec2(.28,.24))*2.35);
 float leaf=1.-smoothstep(.04,.068,length((q-vec2(-.31,.093))*vec2(1.22,.53)));
 return max(max(large*.86,stamen),max(tiny,leaf*.44))*mix(.42,1.,m);
}
float wavePrint(vec2 uv){
 float pat=0.;
 for(int i=0;i<2;i++){
  vec2 q=fract(uv+vec2(float(i)*.5))-.5;
  float d=length(q*vec2(1.,.95));
  pat+=step(.005,q.y)*smoothstep(.7,.96,cos(48.*d))*(1.-smoothstep(.355,.478,d));
 }
 return pat;
}
void main(){
 vec3 n=normalize(vn),eye=normalize(cameraPosition-wp);
 if(dot(eye,n)<0.)n=-n;
 bool woman=mod(family,2.)>.5;
 float tag=floor(paint.x+.14);
 float sh=paint.y/70.;
 vec3 warm=vec3(1.,.57,.21),paper=vec3(.92,.81,.59);
 vec3 base=vec3(.27,.18,.122);
 vec3 cloth=woman?vec3(.14,.236,.385):vec3(.087,.24,.258);
 if(venue==1.||venue==3.)cloth=woman?vec3(.355,.119,.12):vec3(.105,.143,.246);
 vec3 shine=vec3(0.);
 float gloss=.2;
 vec2 uv=vec2(obj.x+obj.z*.079,obj.y-obj.z*.122);
 if(abs(obj.x)>.155)uv.x+=sign(obj.x)*.66*obj.z;
 cloth=dye;
 if(tag==1.){
  base=skinTone;
  gloss=.23;
 }else if(tag==2.){
  float pattern=family>=37.?0.:woman?printFlower(uv*9.1):wavePrint(uv*vec2(17.,14.));
  base=mix(cloth,woman?vec3(.93,.65,.467):vec3(.549,.645,.63),pattern*(woman?.85:.48));
  float weave=sin(obj.y*1130.)*sin((obj.x+obj.z)*770.);
  float fold=sin(uv.x*109.+noise(uv*vec2(21.,5.))*3.1+1.6*sin(9.*uv.y));
  base*=.945+.097*fold;
  n=normalize(n+.052*vec3(fold,0.,cos(uv.x*89.)));
  base*=.91+.045*weave+.058*sin(dot(obj,vec3(69.,21.,39.)))+.11*noise(uv*vec2(47.,6.));
  gloss=.09;
 }else if(tag==3.){
  base=locks;
  float hair=.42+.35*noise(vec2(obj.x*690.+sin(obj.y*28.)*6.,obj.y*7.))+.23*noise(obj.zy*vec2(530.,14.));
  base*=hair*1.23;gloss=hair*.47;
 }else if(tag==4.){base=paper;}
 else if(tag==5.){base=trim*(.91+.084*cos(uv.y*270.)+.068*wavePrint(uv*19.));gloss=.12;}
 else if(tag==6.){base=woman?vec3(.88,.42,.25):vec3(.43,.52,.52);}
 else if(tag==7.){base=vec3(.726,.454,.193);gloss=.49;}
 else if(tag==8.){base=vec3(.997,.815,.569);gloss=.49;}
 else if(tag==9.){base=trim;gloss=.07;}
 else if(tag==10.){base=vec3(.194,.105,.073);}
 else if(tag==11.){base=vec3(.67,.245,.207);}
 else if(tag==12.){base=vec3(.14,.36,.346);gloss=.21;}
 else if(tag==13.){base=vec3(.927,.613,.267);}
 else if(tag==14.){base=paper;}
 else if(tag==15.){base=vec3(.08,.081,.1);gloss=.45;}
 else if(tag==16.){
  vec2 phone=(obj.xy-vec2(.361,1.647))/vec2(.076,.151);
  vec2 q=vec2(phone.x,1.98*phone.y-.11);
  float a=atan(q.y,q.x),r=length(q);
  float light=(.086+.65*pow(max(0.,cos(21.*a)),6.))*smoothstep(.04,.31,r)*(1.-smoothstep(.28,.4,r));
  shine=vec3(.038,.077,.142)+mix(warm,strongColor,.7)*(.22+afterglow*.68)*(light+.61*exp(-7.*r));
  shine+=vec3(.26,.178,.13)*step(-.324,phone.y)*step(phone.y,-.197)*step(.45,noise(vec2(floor(phone.x*21.),floor(phone.y*48.))));
  base=vec3(.018);
 }else if(tag==17.){base=vec3(.955,.91,.85);shine+=.2;}
 vec3 sky=vec3(.258,.338,.508)*(.85+.62*max(n.y,0.));
 vec3 lantern=vec3(.48,.295,.152)*max(0.,dot(n,normalize(vec3(-.92,.73,.3))));
 float edge=pow(1.-clamp(dot(n,eye),0.,1.),2.24);
 vec3 towards=normalize(primary.xyz-wp);
 vec3 key=mix(warm,strongColor,.45)*(.23+.57*afterglow);
 float direct=max(0.,dot(n,towards));
 float backlight=smoothstep(-.57,.11,dot(n,towards));
 if(!woman&&tag!=16.)sky+=vec3(.075,.096,.117)*exp(-6.*length(obj-vec3(.36,1.645,-.27)));
 vec3 v=sh*base*(sky+lantern+key*(.123+direct*.89)+vec3(.086,.046,.026));
 v*=.65+.35*smoothstep(.025,.659,obj.y);
 v+=.56*edge*(key*(.44+.86*backlight)+vec3(.084,.109,.165))*(.68+gloss);
 float rough=clamp(.9-gloss+.055*(noise(uv*76.)-.5),.41,.94);
 v+=brdf(n,eye,normalize(vec3(-.5,.74,.14)),base,rough,tag==7.? .68:.0)*warm*.41;
 v+=base*vec3(.17,.12,.095)*(.42+.58*max(n.y,0.));
 if(tag==3.)v+=vec3(.108,.124,.162)*pow(max(0.,dot(n,normalize(vec3(.36,.63,.79)))),5.)*(.45+.73*gloss);
 if(tag==1.){
   v+=vec3(.07,.03,.016)*smoothstep(-.35,.34,dot(n,towards));
   float cheek=length((vec2(abs(obj.x),obj.y)-vec2(.047,woman?1.497:1.568))*vec2(38.,49.));
   v+=vec3(.09,.015,.009)*exp(-cheek*cheek)*step(obj.z,-.04);
   float faceY=obj.y-(woman?1.428:1.494);
   if(obj.z<-.05&&faceY>0.){
    v+=vec3(.094,.061,.044)*smoothstep(.01,.074,faceY);
    v*=1.-.25*smoothstep(.128,.195,faceY);
   }
   if(obj.z>-.05)v*=.89+.11*smoothstep(.0,.061,faceY);
 }
 v+=mix(warm,key,.57)*pow(max(.0,n.y),5.)*gloss*.35;
 v*=.52+.48*smoothstep(.001,.164,obj.y);
 gl_FragColor=vec4(v+shine,1.);
}`,{family:Le(31)},{side:Ut}),Uu=[],Ln=Array.from({length:7},()=>new ln),xr=new ln,Et=[new ln,new ln];for(let i of Ln)ii.add(i);for(let i of Et)xr.add(i);var Wi=[],Nu=Array.from({length:7},()=>[]),Ua;function Xv(i,e,t){let n=new ln,s=new Map,r=i.attributes.position,o=i.index.array,a=new vt,l=new vt,c=new vt;for(let u=0;u<o.length;u+=3){a.fromBufferAttribute(r,o[u]),l.fromBufferAttribute(r,o[u+1]),c.fromBufferAttribute(r,o[u+2]);let f=Math.floor((a.x+l.x+c.x)/(3*t))*65536+Math.floor((a.z+l.z+c.z)/(3*t)),h=s.get(f);h||(h={box:new Sn,ids:[]},s.set(f,h)),h.box.expandByPoint(a).expandByPoint(l).expandByPoint(c),h.ids.push(o[u],o[u+1],o[u+2])}for(let{box:u,ids:f}of s.values()){let h=new Ft;for(let p in i.attributes)h.setAttribute(p,i.attributes[p]);h.setIndex(f),h.boundingBox=u,h.boundingSphere=u.getBoundingSphere(new wn),n.add(new gt(h,e))}return n}async function qv(){let i;if(typeof EMBEDDED<"u"){let n=atob(EMBEDDED);i=new Uint8Array(n.length);for(let s=0;s<n.length;s++)i[s]=n.charCodeAt(s)}else{let n=await window.hanabiModel||await fetch("./sumida.bin?v=6",{cache:"force-cache"});if(window.hanabiModel=null,!n.ok)throw Error("missing data");i=new Uint8Array(await n.arrayBuffer())}let e=new DataView(i.buffer,i.byteOffset,i.byteLength),t=0;for(let[n,s,r]of kv){let u=function(){let f=uu(a),h=new DataView(f.buffer,f.byteOffset,f.byteLength),p=new Float32Array(3*s),g=24;for(let E=0;E<3;E++){let A=h.getFloat32(E*8,!0),I=h.getFloat32(E*8+4,!0),b=0;for(let x=E;x<3*s;x+=3)b=b+f[g]+(f[g+s]<<8)&65535,p[x]=A+I*b,g++;g+=s}let v=f.slice(g,g+=3*s),m=new(s<65536?Uint16Array:Uint32Array)(r);for(let E=0,A=0;E<r;E++){let I,b=0,x=0;do{if(g>=f.length||x>28)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");I=f[g++],b|=(I&127)<<x,x+=7}while(I&128);if(A+=b>>>1^-(b&1),A<0||A>=s)throw Error("\u9876\u70B9\u7D22\u5F15\u5F02\u5E38");m[E]=A}let d=new Ft;d.setAttribute("position",new Ct(p,3)),d.setAttribute("pigment",new Ct(v,3)),d.setIndex(new Ct(m,1));let S=parseInt(n);(S===7||S===52)&&d.computeVertexNormals(),S===52&&Yv(d);let w=S>=31&&S<=38,M=(w?Wv:S>=25&&S<=28||S>=55?Gv:Hv).clone();Object.assign(M.uniforms,ke),M.uniforms.family=Le(S);let R=(S===52||S===13||S===14)&&s>5e3?Xv(d,M,S===52?8:400):new gt(d,M);if(R.name=n,n.includes("\u8ED2\u3068\u63D0\u706F")&&(Ua=R),w?(d.computeVertexNormals(),Kv(Et[(S-31)%2],R,S),R.renderOrder=4):S>=51?(Ln[4+(S-51)%4].add(R),R.renderOrder=3):S>=41?(Ln[0].add(R),Wi.push(R),R.renderOrder=4):S>=21?(Ln[(S-21)%4].add(R),R.renderOrder=3):ii.add(R),n.startsWith("10")){d.computeBoundingSphere();let E=d.boundingSphere.center.clone();d.translate(-E.x,-E.y,-E.z),R.position.copy(E),Uu.push({mesh:R,center:E})}},o=e.getUint32(t,!0);t+=4;let a=i.subarray(t,t+o);if(t+=o,a.length!==o)throw Error("\u6A21\u578B\u672A\u4E0B\u8F7D\u5B8C\u6574");let l=parseInt(n),c=l>=51?4+(l-51)%4:l>=21&&l<=28?(l-21)%4:0;c===0?u():Nu[c].push(u)}}var Si=(i=0)=>new cn(1,1,{type:zt.extensions.has("EXT_color_buffer_float")||zt.extensions.has("EXT_color_buffer_half_float")?Gi:Mn,samples:i}),Gt=Si(0),ei=Si(),tc;function Yv(i){let e=i.attributes.position,t=new Uint8Array(512*256).fill(255);for(let l=0;l<e.count;l++){let c=e.getY(l)+1.43;if(c<-.21||c>.105)continue;let u=Math.round(e.getX(l)*21.333+256),f=Math.round(e.getZ(l)*21.333+128);for(let h=-6;h<=6;h++)for(let p=-6;p<=6;p++){let g=u+p+(f+h)*512;t[g]=Math.min(t[g],255-178*Math.exp(-(p*p+h*h)*.109))}}let n=new sr(t,512,256,or);n.magFilter=Kt,n.minFilter=Kt,n.needsUpdate=!0,ke.soilAO.value=n;let s=543,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=tn(`
 attribute vec3 tone;
 varying vec3 p,albedo,n;
 uniform float time;
 void main(){
  vec4 q=instanceMatrix*vec4(position,1.);
  float wind=.074*sin(1.6*time+q.x+1.7*q.z)+.054*sin(time*.76+q.z*2.);
  q.x+=wind*position.y*position.y*2.4;
  p=(modelMatrix*q).xyz;
  n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
  albedo=tone*instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,`
 varying vec3 p,albedo,n;
 ${br}
 void main(){
  vec3 normal=normalize(n),v=normalize(cameraPosition-p);
  float light=abs(dot(normal,normalize(vec3(.41,.79,-.43))));
  vec3 col=albedo*(vec3(.39,.54,.79)+vec3(.59,.56,.42)*light+.51*flashAt(p,normal));
  col+=brdf(normal,v,normalize(vec3(-.41,.47,.91)),albedo,.74,.0)*.33;
  gl_FragColor=vec4(col,.69+.31*smoothstep(.9,2.7,length(cameraPosition-p)));
 }`,{},{side:Ut});function a(l,c,u=!1){let f=[],h=[],p=[];function g(S,w,M,R){f.push(S,w,M),h.push(...R)}for(let S=0;S<(l?4:8);S++){let w=S*2.4,M=Math.cos(w),R=Math.sin(w),E=.14+.22*r();for(let A=0;A<4;A++){let I=A/3,b=(l?.003:.011)*(1-.96*I),x=.038+(l?.029:.138)*I*I,C=[.19,.317,.167].map(N=>N*(.28+.91*I)),k=f.length/3;for(let N of[-1,1])g(M*x+N*R*b,I*E,R*x-N*M*b,C);A&&p.push(k-2,k-1,k,k,k-1,k+1)}if(l){for(let A of[-1,1]){let I=f.length/3;for(let[b,x]of[[0,0],[.04,.03],[.073,.044],[.038,.004]])g(M*.045+b*A,E*.45+x,R*.045+x,[.18,.34,.21]);p.push(I,I+1,I+2,I,I+2,I+3)}for(let A=0;A<5;A++){let I=f.length/3;for(let[b,x,C]of[[0,0,0],[-.54,.013,.005],[0,.021,.011],[.54,.013,.005]])g(M*.067+Math.cos(A*1.257+b)*x,E+C,R*.067+Math.sin(A*1.257+b)*x,x?[.97,.81,.64]:[1,.47,.12]);p.push(I,I+1,I+2,I,I+2,I+3)}}}let v=new Ft;v.setAttribute("position",new Tt(f,3)),v.setAttribute("tone",new Tt(h,3)),v.setIndex(p),v.computeVertexNormals();let m=new ya(v,o,c),d=new qt;for(let S=0;S<c;){let w=(r()-.5)*18,M=r()*8.62-5.88;if(Math.abs(w)<1.63+.21*Math.sin(M)&&M>-4.05||Math.abs(w)>5&&r()<.57)continue;let R=.32+.84*r(),E=.7+.31*Math.cos(2*w+M)+.21*r(),A=-1.436;if(u){w=(r()-.5)*23.3;let I=r()*3.4;M=-5.84-I;let b=Math.atan2(M,w),x=Math.max(0,I*Math.hypot(w,M)/Math.abs(M)-.28);A=-1.51-Math.pow(x,1.23)*(.36+.044*Math.sin(5*b)+.026*Math.sin((x+.28)*.85+6*b))}d.position.set(w,A,M),d.rotation.y=r()*6.283,d.scale.set(R,E*R,R),d.updateMatrix(),u&&(d.scale.multiplyScalar(1.45),d.updateMatrix()),m.setMatrixAt(S,d.matrix),m.setColorAt(S++,new Ze(.77+.47*r(),.73+.36*r(),.82+.38*r()))}return m.computeBoundingSphere(),Ln[5].add(m),m}tc=a(!1,3100),a(!0,105),a(!1,850,!0)}var Zv=[["435e86","a94435","312331","d59373"],["28535d","866a47","211e28","b67b60"],["8d4148","c08754","3d2a24","ce896b"],["344568","988263","292229","c18869"],["b5987f","415978","543125","c48261"],["6b857f","383a53","36252a","c08665"],["68597b","b48158","292531","d39477"],["556979","4c3c40","3f2d2a","ac7053"],["618180","964949","462f24","c98a6b"],["71505a","544452","29202a","cb8965"],["495783","ad5942","292433","da9778"],["355c61","978059","2f2424","ba7d60"]].map(i=>i.map(e=>new vt(...e.match(/../g).map(t=>parseInt(t,16)/255)))),$v=[[0,1],[2,5],[4,3],[6,7],[8,9],[10,11]],Ra=(i,e,t)=>i+(e-i)*t,yr=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),Jv=new hn;function hr(i,e,t,n,s,r,o,a){i.makeRotationFromEuler(Jv.set(r,o,a,"YXZ"));let l=i.elements;l[12]=t-t*l[0]-n*l[4]-s*l[8],l[13]=n-t*l[1]-n*l[5]-s*l[9],l[14]=s-t*l[2]-n*l[6]-s*l[10],e&&i.premultiply(e)}function Kv(i,e,t){var r;let n=(r=i.userData).rig??(r.rig={bones:Array.from({length:10},()=>new ft),gait:new it,meshes:[]}),s=e.material.uniforms;s.gesture=Le(new it),s.pivotStep=Le(new Je),s.blink=Le(0),s.bones=Le(n.bones),s.gait=Le(n.gait);for(let o of["dye","trim","locks","skinTone"])s[o]=Le(new vt);e.userData.kind=t,i.add(e),n.meshes.push(e),e.geometry.boundingSphere=new wn(new vt(0,.93,0),1.35)}var jv=["watch","sky","fan","read","photo","point","walk","talk"],Cn=[{},{}],en,pu="",Fn=0;function Qv(){let i=ie+"/"+!!oe;if(i!==pu){pu=i,Fn=0,en={wait:Qe(5.8,10),left:0,turn:0};for(let e=0;e<2;e++){let t=Et[e],n=$v[oe?5:ie][e],s=[4,5,7,8,9].includes(n),r=Cn[e]={j:e,casual:s,state:oe?"watch":[["fan","photo"],["sky","read"],["point","watch"],["watch","photo"],["fan","sky"]][ie][e],left:Qe(2.5,5.4)+e,phase:Pn()*6.28,rate:Qe(.87,1.16),offset:0,distance:Pn(),speed:0,age:0,cool:{},w:{},last:-1,h:oe?1:[1.01,.993,.976,1.022,1.042,.985,1.027,1.043,.989,.963][n]};t.scale.set([.97,1.03,1.06,1.05,.965,1.08,1,.975,1.075,.958,1,1][n],r.h,1);for(let o of t.children){let a=o.userData.kind;o.userData.active=a>=35&&a<=36||a>=37===s,o.visible=o.userData.active,["dye","trim","locks","skinTone"].forEach((l,c)=>o.material.uniforms[l].value.copy(Zv[n][c]))}r.w[r.state]=1}}}function Ta(i,e,t){i.cool[i.state]=Fn+Qe(6,13),i.state=e,i.left=t,i.age=0}function ex(i){Fn+=i;let e=(ie===0||ie===2)&&Ae.aspect>1.09;if(en.left>0){if(en.left-=i,en.turn+=i,en.left<=0||!e){en.left=0,en.wait=Qe(17,34);for(let t of Cn)Ta(t,t.j?"read":"sky",Qe(3,5))}}else if(e&&(en.wait-=i)<=0&&Cn.every(t=>t.state!=="walk")){en.left=Qe(5.5,8.4),en.turn=0;for(let t of Cn)Ta(t,"talk",en.left+.2)}for(let t of Cn){if(t.age+=i,(t.left-=i)<=0&&t.state!=="talk"&&t.state!=="walk"){let n={watch:4,sky:5,point:2,walk:4,fan:t.j?0:4,read:t.j?5:0,photo:t.j?4:0};(Cn[1-t.j].state==="walk"||Ps.z<-1.35)&&(n.walk=0);let s=[];for(let r in n)if(r!==t.state&&!(t.cool[r]>Fn)&&Cn[1-t.j].state!==r)for(let o=0;o<n[r];o++)s.push(r);Ta(t,s[Math.floor(Pn()*s.length)]||"watch",Qe(2.7,5.7)),t.state==="walk"&&(t.goal=t.offset<-.4?0:-Math.min(Qe(.96,1.68),Vu[ie][t.j][1]-Hu[ie][1]-.28),t.direction=Math.sign(t.goal-t.offset))}if(t.state==="walk"){let n=Math.abs(t.goal-t.offset),s=t.direction===1?lt:0,r=Math.abs(yr(Et[t.j].rotation.y,s))<.37?Math.min(.76*t.rate,Math.sqrt(2.7*n)):0;t.speed+=Ke(r-t.speed,-i*1.75,i*1.55);let o=Math.min(n,t.speed*i);t.offset+=t.direction*o,t.distance+=o,n<.006&&(t.speed=0,Ta(t,"watch",Qe(2,4)))}}}function Fu(i,e,t,n,s,r){let o=Cn[i],a=e.userData.rig;if(oe)e.rotation.y=s;else{if(n+=o.offset,o.state==="talk"){let N=Et[1-i].position;s=Math.atan2(t-N.x,n-N.z)}else o.state==="walk"&&(s=o.direction===1?lt:0);e.rotation.y+=Ke(yr(e.rotation.y,s),-r*3.65,r*3.65),Fn===0&&(e.rotation.y=s)}e.position.set(t,-bt[ie][7],n);let l=e.position.distanceTo(Ps),c=l>(nn()<2?4.6:6.3);for(let N of a.meshes)if(N.userData.active){let V=N.userData;V.high??(V.high=N.geometry),c&&!V.low&&(V.low=tx(V.high)),N.geometry=c?V.low:V.high}if(c&&!oe&&Fn-o.last<.062)return;let u=c&&!oe?Math.min(.1,Fn-o.last):r;o.last=Fn;let f=o.phase+Fn*o.rate,h=Math.min(1,o.speed/.55),p=o.w;for(let N of jv)p[N]=Ra(p[N]||0,+(o.state===N),1-Math.exp(-u*5.35));let g=p.photo+p.read,v=p.talk,m=Math.floor(en.turn/1.75)%2===i,d=(m?.093:.024)*v*Math.sin(en.turn*5.1),S=v*(m?.07:.55+.17*Math.sin(4.2*f)),w=.003*Math.sin(f*1.86),M=.032*Math.sin(f*.89)+.019*Math.sin(.41*f),R=o.distance/.84,E=R%1,A=yr(o.previousHeading??e.rotation.y,e.rotation.y);o.previousHeading=e.rotation.y,o.turnPhase=(o.turnPhase||0)+Math.abs(A)*3.9,o.turn=Ra(o.turn||0,Math.min(1,Math.abs(A)/Math.max(.001,u*2.4)),1-Math.exp(-u*14));let I=Math.sin(o.turnPhase)*o.turn*(1-h);o.stride=Ra(o.stride||0,h,1-Math.exp(-u*14));function b(N,V){N%=1;let $=(N-.5)*2,G=N<.5?N*.84-.21:.21-.42*$*$*(3-2*$);a.gait.setComponent(V,G*o.stride),a.gait.setComponent(V+1,N<.5?0:.068*Math.sin(lt*$)*o.stride)}b(E,0),b(E+.5,2);let x=Math.sin(R*2*lt)*h,C=a.bones,k=C[0];hr(k,null,0,.94,0,.026*p.read-.026*p.sky,.046*x+.064*p.point,M+.024*x),k.elements[13]+=w+.014*h*(1-Math.cos(R*4*lt)),hr(C[1],k,0,i?1.501:1.434,0,.114+.295*p.sky+.142*p.point-.49*p.read-.13*v+d+.035*Math.sin(f*1.48),.118*Math.sin(f*.66)+.065*Math.cos(f*.83)-.24*g-.116*p.point,.032*Math.sin(f*.97));for(let N of[-1,1]){let V=N===1?5:2,$=N*(i?.252:.223),G=i?1.368:1.307,K=N>0,H=.06+N*.36*x+.03*Math.cos(1.7*f),ee=.2+.13*h+.032*Math.sin(1.35*f),ce=.079;K?(H+=.44*p.fan+.43*p.read+1.39*p.photo+1.76*p.point+.54*S,ee+=1.18*p.fan+1.17*p.read+.92*p.photo+.15*p.point+.9*S,ce+=.11*p.fan+.085*p.point+.08*S):(H+=.73*p.photo+.36*p.read+.2*S,ee+=1.18*p.photo+.83*p.read+.37*S),ce+=.028*v*Math.sin(f*3.1),K&&(H+=.042*p.point*Math.sin(f*2.15),ee+=.062*p.read*Math.cos(f*3.1));let _e=K?.25*g+.08*p.point:-.44*g;hr(C[V],k,$*.82,G,0,H,_e,N*ce),hr(C[V+1],C[V],$,G-.293,0,ee-lt/2,0,0),hr(C[V+2],C[V+1],$,G-.293,-.269,K?(lt/2-H-ee)*(g+p.fan)+p.fan*.31*Math.sin(f*5.65):0,0,0)}for(let N of a.meshes){let V=N.userData.kind;N.material.uniforms.gesture.value.set(.12+.76*(g+p.fan),p.point*.87,x+.28*Math.sin(f*1.9),o.stride),N.material.uniforms.pivotStep.value.set(I,-I),N.material.uniforms.blink.value=Math.max(0,1-Math.abs((f+1.15)%4.07-.11)/.11),N.visible=N.userData.active&&(V===35?p.fan>.36:V===36?g>.36:!0)}}function tx(i){let e=i.attributes.position,t=i.attributes.pigment,n=new Map,s=new Uint16Array(e.count),r=[];for(let a=0;a<e.count;a++){let l=[t.getX(a),t.getZ(a),Math.round(e.getX(a)*65),Math.round(e.getY(a)*65),Math.round(e.getZ(a)*65)].join("/");n.has(l)||n.set(l,a),s[a]=n.get(l)}for(let a=0;a<i.index.count;a+=3){let l=s[i.index.array[a]],c=s[i.index.array[a+1]],u=s[i.index.array[a+2]];l!==c&&c!==u&&u!==l&&r.push(l,c,u)}let o=new Ft;for(let a in i.attributes)o.setAttribute(a,i.attributes[a]);return o.setIndex(r),o.boundingSphere=i.boundingSphere,o}var Na=new gt(new Jn(4e3,4e3).rotateX(-lt/2),tn(`
varying vec3 wp;
void main(){ wp=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`
uniform sampler2D map;
uniform vec2 res;
uniform float time,venue;
varying vec3 wp;
uniform vec4 wakes[7],lampPos[2];
${$i}
${br}
vec2 aim;
float drift,crest,sliver,swell;
float band(vec2 pos,float width,float roll){
 vec2 az=pos-cameraPosition.xz;
 vec2 r=az/max(length(az),.01);
 float facing=dot(r,aim);
 float side=dot(vec2(-r.y,r.x),aim);
 float dx=abs(side+drift*roll)/width;
 float hot=exp(-dx*dx*2.9);
 float halo=exp(-dx*1.33);
 float glints=mix(.093,1.12,crest)+.41*sliver;
 return smoothstep(.53,.85,facing)*((.365*halo+.67*hot)*glints+.075*halo);
}
void main(){
 vec2 st=gl_FragCoord.xy/res;st.y=1.-st.y;
 vec3 ray=normalize(wp-cameraPosition);
 aim=normalize(ray.xz);
 float d=distance(wp.xz,cameraPosition.xz);
 float t=time;
 float depth=max(.001,-ray.y);
 // Long swells and shorter capillary ripples. Reduce the detail towards the horizon.
 float u=atan(aim.x,-aim.y);
 vec2 p=vec2(u*28.3,156.*pow(.012+depth,.696));
 float k=1.-smoothstep(.41,1.09,fwidth(p.y)*1.32);
 float longWave=noise(p*vec2(.49,.38)+vec2(.062*t,-.162*t))-.5;
 vec2 q=p+vec2(.131,1.06)*longWave;
 q.y+=.162*sin(q.x*1.69+.631*t+q.y*.51);
 float a=noise(q+vec2(-.152*t,.335*t))-.5;
 float b=noise(q*vec2(2.27,1.95)+vec2(.27*t,-.46*t)+a*.92)-.5;
 float f=noise(q*vec2(4.52,4.2)+vec2(-.294*t,.54*t)+.67*b)-.5;
 float ripple=sin(6.79*(q.y+.62*a+.29*b+.075*f)+1.16*longWave+.91*t);
 swell=.65*a+.56*b+.19*longWave+(.25*f+.094*ripple)*k;
 crest=smoothstep(.109,.384,swell+.098*ripple);
 sliver=k*smoothstep(.51,.983,ripple)*smoothstep(-.14,.23,swell+.18*f);
 drift=.055*a+.039*b+.023*longWave+.01*f;
 vec3 wn=normalize(vec3(.12*(b-a),1.,.11*swell+.025*ripple));
 float fres=pow(1.-clamp(dot(-ray,wn),0.,1.),3.);
 drift+=wn.x*.11;
 float m=mix(.6,1.24,smoothstep(.009,.235,depth));
 vec2 center=st*vec2(.91,.66)+vec2(.045,.17)+vec2(.376*drift,.128*swell+.32*wn.z)*m;
 vec3 city=vec3(0.);
 for(int i=-3;i<=3;i++){
  float s=float(i);
  vec2 uv=center+vec2(.00226*s,(.0068+.0025*abs(s))*s)*m;
  city+=texture2D(map,clamp(uv,.001,.999)).rgb*(.211-abs(s)*.04);
 }
 vec3 c=vec3(.032,.071,.12)*(.93+.21*fres+.21*longWave+.36*swell);
 c+=city*vec3(.77,.87,.975)*(.367+.257*fres+.52*swell+.104*sliver);
 c+=vec3(.042,.06,.083)*(.51*crest+.67*sliver);
 // Fire trails form broad paths with a bright central glint on the wave crests.
 vec3 fire=vec3(0.);
 for(int i=0;i<4;i++){
  if(emit[i].w>.0001){
   vec3 l=emit[i].xyz;
   float broad=band(l.xz,.155,1.45);
   float spark=band(l.xz,.058,1.23);
   float tail=smoothstep(.016,.11,depth);
   float plane=exp(-abs(depth-.247)*2.36);
   fire+=mix(tint[i],vec3(1.,.925,.776),.16)*pow(emit[i].w,.75)*(.69*broad+.93*spark)*plane*(.26+.87*tail);
  }
 }
 c+=fire;
 c+=vec3(.21,.123,.058)*band(vec2(190.,-316.),.055,1.03);
 float glitter=noise(vec2(u*41.+drift*16.,q.y*.41+t*.32));
 c+=vec3(.125,.088,.059)*smoothstep(.64,.9,glitter)*(.26+crest+sliver*.36);
 c=mix(c,vec3(.16,.215,.303),.54*smoothstep(276.,860.,d));
 vec3 amber=vec3(1.,.552,.214);
 // Illumination from the bridge spans, tower and the lanterns near the viewing place.
 float dist=smoothstep(.005,.085,depth);
 float bridge=band(vec2(-105.,-147.),.071,.91)+band(vec2(-81.,-225.),.046,.86)+band(vec2(-66.,-274.),.044,.71);
 c+=vec3(.196,.09,.043)*bridge*(.78+.22*dist);
 c+=vec3(.063,.138,.207)*band(vec2(475.,-1030.),.05,.91);
 for(int i=0;i<2;i++){
  c+=amber*band(lampPos[i].xz,.065,.87)*lampPos[i].w*(.085+.101*dist)*smoothstep(.012,.18,depth);
 }
 // The light stops at each hull. A small spreading wake trails each moving boat.
 float wake=0.;
 for(int i=0;i<7;i++){
  vec4 boat=wakes[i];
  vec2 dv=wp.xz-boat.xy;
  float len=abs(dv.x);
  float behind=distance(cameraPosition.xz,boat.xy)-d;
  float across=abs(dv.y-dv.x*boat.z);
  float track=abs(across-.17*len-1.12-.49*longWave);
  float spray=exp(-.073*len-.82*track)*smoothstep(5.,10.,len);
  wake+=spray*(.48+.52*cos(track*4.32+1.63*t+len*.61));
  if(behind>.0){
   float fall=exp(-behind*.045);
   float span=clamp(8.7/max(30.,d+behind),.039,.17);
   float v=band(boat.xy,span,.94);
   v+=.45*band(boat.xy+vec2(6.1,6.1*boat.z),.039,.71);
   v+=.42*band(boat.xy-vec2(6.1,6.1*boat.z),.032,.75);
   c+=amber*v*.536*fall;
  }
 }
 c+=vec3(.239,.285,.301)*wake*(.46+.77*crest+.52*sliver);
 gl_FragColor=vec4(min(c,vec3(.865)),1.);
}`,{map:Le(ei.texture)},{side:Ut}));ii.add(Na);var Ou=new ir,nx=new nr(-1,1,1,-1,0,2),mc=new gt(new Jn(2,2));mc.frustumCulled=!1;Ou.add(mc);var zu=(i,e)=>tn("varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",`varying vec2 st;uniform sampler2D img;uniform vec2 res;uniform float time; ${i}`,{img:Le(Gt.texture),...e},{depthTest:!1,depthWrite:!1}),_i=zu(`
 uniform vec2 delta;uniform float first;
 vec3 tap(float s){
 vec3 v=texture2D(img,st+s*delta).rgb;
 return first>.5?v*smoothstep(.95,1.75,max(max(v.r,v.g),v.b)):v;
 }
 void main(){gl_FragColor=vec4(.227*tap(0.)+.316*(tap(1.385)+tap(-1.385))+.0705*(tap(3.231)+tap(-3.231)),1.);}`,{delta:Le(new Je),first:Le(0)}),Mi=[2,4,8,16,32].map(i=>[Si(),Si(),i]),nc=zu(`
uniform float exposure;uniform sampler2D b0,b1,b2,b3,b4;
${$i}
void main(){
 vec4 raw=texture2D(img,st);
 vec3 c=raw.rgb;
 if(raw.a<.9){
  vec2 off=vec2(1./res.x,1./res.y)*clamp(res.y*.00132,1.,3.);
  vec3 lens=vec3(0.);
  for(int i=0;i<9;i++){float a=float(i)*.698132; lens+=texture2D(img,st+off*vec2(cos(a),sin(a))).rgb;}
  c=mix(c,lens/9.,.76*(1.-raw.a));
 }
 vec3 glow=texture2D(b0,st).rgb*.38+texture2D(b1,st).rgb*.32+texture2D(b2,st).rgb*.31+texture2D(b3,st).rgb*.38+texture2D(b4,st).rgb*.45;
 c+=glow*vec3(.57,.54,.53);
 if(dot(st-.5,st-.5)>.123&&max(c.r,c.b)>.39){
   vec2 edge=(st-.5)/res;
   c.rb=mix(c.rb,vec2(texture2D(img,st+edge).r,texture2D(img,st-edge).b),.12);
 }
 c=max(vec3(0.),c-.003);
 vec3 x=pow(c,vec3(1.775))*exposure*.672;
 x+=.087*c*exp(-c*6.4);
 vec3 y=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 c=pow(clamp(y,0.,1.),vec3(.45455));
 c*=vec3(1.015,1.012,1.006)*(1.-.21*dot(st-.5,st-.5));
 c+=(hash(gl_FragCoord.xy+fract(time))-.5)*.012;
 gl_FragColor=vec4(c,1.);
}`,Object.fromEntries(Mi.map(([i,e],t)=>["b"+t,Le(e.texture)])));function Ia(i,e){mc.material=i,zt.setRenderTarget(e),zt.render(Ou,nx)}var mu=0,gu=-1,ic=!0,vu=new vt,xu=new bn;function zs(i=null){if(ic||gu!==ie||i||nn()===3||++mu>=(nn()===0?6:nn()===1?4:3)||xu.angleTo(Ae.quaternion)>.012||vu.distanceToSquared(Ae.position)>.42||Math.abs(Ae.fov-jn.fov)>.48){gu=ie,mu=0,ic=!!i,vu.copy(Ae.position),xu.copy(Ae.quaternion),jn.copy(Ae),jn.position.y*=-1,jn.rotation.x*=-1,jn.projectionMatrix.elements[0]*=.91,jn.projectionMatrix.elements[5]*=.66,jn.projectionMatrixInverse.copy(jn.projectionMatrix).invert(),Ln.forEach(s=>s.visible=!1),Na.visible=!1;for(let s of pn)s.points.layers.set(1),s.smoke.layers.set(1),s.ribbons.layers.set(1);zt.setRenderTarget(ei),zt.render(ii,jn);for(let s of pn)s.points.layers.set(0),s.smoke.layers.set(0),s.ribbons.layers.set(0);Na.visible=!0,Ln[ie].visible=!0}zt.setRenderTarget(Gt),zt.render(ii,Ae);let t=Gt,n=0;for(let[s,r,o]of Mi){if(++n>(nn()===0?3:nn()===1?4:5)){zt.setRenderTarget(r),zt.clear();continue}_i.uniforms.first.value=+(o===2),_i.uniforms.img.value=t.texture,_i.uniforms.delta.value.set(1/s.width,0),Ia(_i,s),_i.uniforms.first.value=0,_i.uniforms.img.value=s.texture,_i.uniforms.delta.value.set(0,1/r.height),Ia(_i,r),t=r}Ia(nc,i)}var bi=Os?.92:1;function _r(){let i=innerWidth,e=innerHeight;Ae.aspect=i/e,Ae.updateProjectionMatrix();let t=Math.min(1.5,devicePixelRatio,Math.sqrt((Os?[415e3,782e3,117e4,184e4]:[635e3,119e4,209e4,319e4])[nn()]/(i*e)))*bi,n=Math.round(i*t),s=Math.round(e*t);zt.setSize(n,s,!1),ke.res.value.set(n,s),ic=!0;let r=nn()===3?2:0;Gt.samples!==r&&(Gt.dispose(),Gt.samples=r),Gt.setSize(n,s),ei.setSize(Math.round(n*[.27,.36,.5,.72][nn()]),Math.round(s*[.27,.36,.5,.72][nn()]));for(let[o,a,l]of Mi)o.setSize(Math.ceil(n/l),Math.ceil(s/l)),a.setSize(o.width,o.height)}window.addEventListener("resize",_r);_r();var si=[["\u91D1\u51A0\u5782\u67F3",[1,.547,.162],[1,.846,.502]],["\u516B\u91CD\u7EA2\u82AF",[1,.241,.067],[1,.723,.263]],["\u9752\u74F7\u7261\u4E39",[.31,.725,.94],[.83,.949,1]],["\u7D2B\u6676\u5343\u8F6E",[.552,.52,1],[1,.82,.506]],["\u94F6\u8272\u661F\u73AF",[.438,.858,.805],[1,.9,.661]],["\u9526\u51A0\u98DE\u7011",[1,.472,.117],[1,.905,.623]],["\u590F\u591C\u5FC3\u613F",[1,.267,.316],[1,.781,.631]]],Ea={transparent:!0,depthWrite:!1,blending:na},Bu=`
attribute vec4 strand;
attribute vec4 variation;
uniform float age,kind,rad,lead,light,variant;
uniform vec3 hue,hue2;
uniform vec2 res;
varying vec3 flux;
varying float grain;
float r1,r2,r3,layer,spin,life,willow,ring,late;
vec3 dir;
float phase;
void initPath(){
 layer=strand.w; r1=variation.x;r2=variation.y;r3=variation.z;
 spin=variant+variation.w;
 late=step(2.5,layer);
 willow=kind==0.?1.:kind==5.?.84:0.;
 ring=step(3.5,kind);
 life=(2.59+willow*.52+.671*lead)*(.82+.362*r1);
 if(layer<.5)life=1.34+1.12*r1;
 else if(layer<1.5)life*=.859;
 if(layer>2.5)life=2.87+1.25*r1;
 if(kind==5.)life+=.33;
 if(kind==6.)life*=.928;
 float a=(kind>=3.)?(.07+.146*sin(variant)):variant*.22;
 dir=vec3(cos(a)*strand.x-sin(a)*strand.z,strand.y,sin(a)*strand.x+cos(a)*strand.z);
 phase=10.*r2+variant;
}
float decay(float t){return 1.-smoothstep(life*(.634+.138*r3),life,t);}
float speed(){return layer<.5?2.52:layer<1.5?1.79:1.48-willow*.405+(.5-r1)*.18;}
vec3 at(float t){
 float f=1.-exp(-t*speed());
 if(kind==6.)f=1.-exp(-t*2.27);
 vec3 p=dir*f;
 if(kind==3.&&layer==2.){
   vec3 flower=vec3(.759*cos(spin-variant),.759*sin(spin-variant),dir.z);
   float split=1.-exp(-4.26*max(0.,t-.658-.146*r2));
   p=flower*f+(dir-flower)*split;
 }
 if(kind==5.)p.y+=.102*f*(1.-abs(dir.y));
 float down=(.019+willow*.015+late*.013)*(.82+.38*r2);
 p.y+=.018*t-down*(kind==6.?.61:1.)*t*t*(1.+.19*t)*mix(.26,1.,step(.5,layer));
 p.x+=t*t*(.0068+.0039*r1);
 vec3 turbulence=vec3(sin(phase+6.*t),.55*sin(spin+7.6*t),sin(spin+5.42*t));
 p+=(.00142+.00165*r1)*t*turbulence;
 return p*rad;
}
vec3 tone(float t,float tail){
 vec3 hot=vec3(1.,.946,.809);
 vec3 tint=hue;
 if(layer<.5)tint=mix(hot,hue2,.32);
 else if(layer<1.5)tint=hue2;
 else if(layer>2.5)tint=mix(hue,hue2,.49);
 else if(kind==1.)tint=mix(hue,hue2,step(.714,r3));
 else if(kind==5.)tint=mix(hue2,hue,smoothstep(.57,2.26,t));
 else if(kind==4.)tint=mix(hue,hue2,.2);
 float star=1.-smoothstep(.0,.091,tail);
 tint=mix(tint,hot,(.21+.22*r1)*star+.48*(1.-smoothstep(.035,.38,t)));
 return tint;
}
float luminous(float t){
 float fading=decay(t);
 float early=smoothstep(.058,.63,t);
 float twinkle=.91+.09*sin(phase*4.+t*(8.+r2*11.));
 if(kind==3.)twinkle*=.55+.45*pow(.5+.5*cos(phase*13.+t*16.),2.);
 if(kind==5.)twinkle*=.46+.71*pow(.5+.5*sin(18.*t+phase*11.),3.);
 if(kind==3.&&layer==2.)twinkle*=.28+1.12*smoothstep(.63,.92,t);
 return fading*twinkle*light*(.009+.991*early);
}
`,ix=Bu+`
varying float crossline;
void main(){
 initPath();
 float t=max(.0,age);
 float tailLife=layer<.5?.519:layer<1.5?1.04:mix(.968,1.47,willow);
 if(layer>2.5)tailLife=1.58;
 if(layer>1.5&&kind==3.)tailLife=.718;
 if(kind==2.&&layer>1.5)tailLife=.724;
 if(kind==4.&&layer>1.5&&layer<2.5)tailLife=.41;
 if(kind==6.)tailLife=.273;
 if(kind==5.)tailLife=1.72;
 float start=max(t-tailLife*(.82+.37*r2),0.);
 float k=speed();
 // Uniform sampling in radius, with extra distance at the ends for falling branches.
 float u=position.x;
 float stamp=mix(-log(mix(exp(-k*t),exp(-k*start),u))/k,mix(t,start,u),.38);
 vec3 p=at(stamp),q=at(stamp+.013);
 vec4 mv=modelViewMatrix*vec4(p,1.),a=projectionMatrix*mv,b=projectionMatrix*(modelViewMatrix*vec4(q,1.));
 vec2 difference=(a.xy/a.w-b.xy/b.w)*res;
 vec2 side=normalize(vec2(-difference.y,difference.x)+vec2(1.e-6));
 float size=res.y*.001135*clamp(projectionMatrix[1][1]*285./(-mv.z),.66,1.52);
 float width=max(.92,size*(.93+.51*r3+.67*exp(-u*17.)));
 a.xy+=side*position.y*width*2.*a.w/res;
 gl_Position=a;
 crossline=position.y;
 float along=exp(-u*(1.625+.99*r2))*(1.-smoothstep(.762,1.,u));
 float ripple=.795+.24*cos(stamp*42.+phase);
 float alpha=luminous(t)*(.53+.769*r1)*along;
 alpha*=.92+.41*lead*smoothstep(.66,1.47,t);
 alpha*=mix(1.,ripple,smoothstep(.5,2.,t));
 if(layer<.5)alpha*=.47;
 if(layer>2.5)alpha*=.74;
 if(kind==2.||kind==4.)alpha*=.78;
 alpha*=mix(.68,1.,lead)*clamp(size/width,.59,1.08);
 grain=stamp;
 flux=tone(t,u)*alpha;
}`,sx=`
varying vec3 flux;varying float grain,crossline;
void main(){
 float profile=exp(-crossline*crossline*4.6);
 gl_FragColor=vec4(flux*profile,1.);
}`,rx=Bu+`
void main(){
 initPath();
 float t=max(0.,age);
 float head=1.-step(.00001,position.x);
 float ageBehind=position.x*(.44+.36*r1+willow*.65);
 float stamp=max(.0,t-ageBehind);
 float seed=fract(position.y+phase*4.321);
 float seed2=fract(position.z+spin*6.738);
 vec3 p=at(stamp);
 float h=t-stamp;
 vec3 scatter=vec3(seed-.5,seed2-.5,fract(8.*seed+7.*seed2)-.5);
 p+=rad*(.007+.038*h)*scatter*(1.-head);
 p.y-=h*h*rad*(.016+.024*seed);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 float blink=sin(21.*r2+stamp*53.+t*13.+43.*seed);
 float a=mix(.108+.62*seed,1.586+.68*seed,head);
 a+=step(.784,seed2)*(.17+.843*pow(abs(blink),3.))*(.64+1.03*lead);
 a*=exp(-h*1.88)*luminous(t)*(.54+.51*r2)*(.83+.24*lead);
 a*=smoothstep(.013,.285,stamp);
 if(layer<.5)a*=.66;
 if(kind==6.&&layer>1.5)a*=1.53;
 float sz=(1.05+.758*seed+(.924+.37*r2)*head+.29*blink);
 gl_PointSize=clamp(res.y*sz*.00108*projectionMatrix[1][1]*502./(-mv.z),1.09,10.74);
 flux=mix(tone(t,position.x),hue2,.19+.22*seed2)*a;
 grain=seed;
}`,yu=`
varying vec3 flux;varying float grain;
void main(){
 vec2 uv=gl_PointCoord-.5;
 gl_FragColor=vec4(flux*exp(-dot(uv,uv)*13.),1.);
}`,ax=`
uniform float age,rad,variant,light;
uniform vec2 res;
varying vec3 flux;varying float grain;
void main(){
 float t=1.+age/1.58;
 float f=position.x;
 float s=clamp(t-f*.49,0.,1.);
 float tip=1.-step(.01,f);
 vec3 p=vec3(.012*rad*(sin(11.*s+variant)-sin(11.+variant))+.116*f+s*(1.-s)*rad*.059,modelMatrix[3].y*(1.75*s-.75*s*s-1.),0.);
 p.x+=f*1.6*(position.z-.5);
 p.y-=f*1.6*position.y;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(res.y*.0012*(1.45+tip*2.9+position.z),1.49,12.);
 flux=vec3(1.,.656,.245)*light*(.6+position.y+tip*2.39)*exp(-f*5.)*smoothstep(.0,.2,t);
 grain=position.z;
}`,_u=`
varying vec2 tc;
uniform float size;
void main(){
 tc=uv*2.-1.;
 vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
 v.xy+=tc*size;gl_Position=projectionMatrix*v;
}`,ox=`
uniform vec3 hue,lightPos,sun;
uniform mat4 modelMatrix;
uniform float age,variant,lead;
varying vec2 tc;
${$i}
void main(){
 float l=length(tc);
 if(l>1.)discard;
 vec2 p=tc*vec2(3.37,4.87)+vec2(variant,age*.068);
 float n=fb(p*1.61+vec2(fb(p*1.22-age*.12),fb(p*.88+age*.135))*1.63);
 float m=fb(p*3.92+1.62*n);
 float softness=mix(n,m,.27);
 float a=max(0.,softness-.32)*pow(1.-l,1.61);
 float t=max(age,0.);
 vec3 c=mix(vec3(.216,.324,.472),hue,.39*exp(-.56*t));
 c+=sun*.41*exp(-distance(lightPos,modelMatrix[3].xyz)*.003);
 c+=mix(vec3(.51),hue,.68)*(.62+.24*lead)*exp(-t*1.06);
 float alpha=min(.448,a*(.66+lead*1.12))*smoothstep(0.,.4,t)*(1.-smoothstep(1.79,6.43,t));
 gl_FragColor=vec4(min(vec3(.71),c),alpha);
}`,lx=`
uniform vec3 hue,hue2;
uniform float age,lead,light;
varying vec2 tc;
void main(){
 float l=length(tc);
 if(l>1.)discard;
 float t=max(age,0.);
 float flash=1.15*exp(-t*9.1);
 float glow=(.072+.062*exp(-.95*t))*exp(-l*3.37);
 float spark=exp(-l*(17.+8.*t))*(.41+.608*lead);
 float white=exp(-l*(76.+12.*t))*(3.73-.5*t);
 float beam=exp(-abs(tc.y)*395.-abs(tc.x)*18.)*.14;
 vec3 lightColor=mix(hue,vec3(1.,.916,.691),.3);
 vec3 c=lightColor*(glow+spark+flash*exp(-l*17.))+vec3(1.,.94,.772)*(white+beam);
 c*=light*(1.-smoothstep(.65,2.16,t))*(1.-smoothstep(.58,1.,l));
 gl_FragColor=vec4(c,1.);
}`,gc=[],pn=[],ql=new Map,ur,Yl=new Jn(2,2),Wt=0;function cx(i,e,t){let n=[],s=[],r=24681+197*i+12017*e|0,o=()=>((r=Math.imul(1664525,r)+1013904223|0)>>>0)/4294967296,a=(R,E)=>R+(E-R)*o(),l=e?1:.56,c=t?.63:1;function u(R,E,A,I,b){n.push(R*I,E*I,A*I,b),s.push(o(),o(),o(),o()*36)}function f(R,E,A,I){let b=Math.ceil(R*c*l);for(let x=0;x<b;x++){let C=x*2.3999632+a(-.042,.042),k=1-2*(x+.5)/b,N=Math.sqrt(1-k*k);u(N*Math.cos(C),k,N*Math.sin(C),E*a(1-A,1+A),I)}}if(f(46,.127,.36,0),f(i===6?18:78,i===1?.489:i===4?.279:.366,.087,1),i===0&&e&&f(57,.637,.149,1),i===6){let R=Math.ceil(229*c*l);for(let E=0;E<R;E++){let A=2*lt*(E+o()*.72)/R,I=Math.sin(A)**3,b=(13*Math.cos(A)-5*Math.cos(2*A)-2*Math.cos(3*A)-Math.cos(4*A)+2)/16;u(I,b,a(-.07,.07),a(.936,1),2)}}else if(i===4){let R=Math.ceil(129*c*l),E=.433,A=.528;for(let I=0;I<R;I++){let b=2*lt*(I+a(-.34,.34))/R,x=Math.cos(b),C=Math.sin(b)*Math.cos(A);(I%9||o()>.75)&&u(x*Math.cos(E)-C*Math.sin(E),x*Math.sin(E)+C*Math.cos(E),Math.sin(b)*Math.sin(A)+a(-.07,.07),a(.893,1.013),2)}f(66,.623,.09,3)}else if(i===3){let R=Math.ceil(17*l);for(let E=0;E<R;E++){let A=E*2*lt/R,I=Math.cos(A),b=Math.sin(A),x=.21*Math.cos(A*3.7);for(let C=0;C<13*c;C++){let k=lt*2*C/(13*c);u(I*.797+Math.cos(k)*.139,b*.797+Math.sin(k)*.139,x+a(-.057,.057),a(.92,1),2),s[s.length-1]=A}}f(108,.704,.137,3)}else{i===5&&f(106,.68,.096,3),f(i===0?201:i===2?275:250,.937,i===2?.043:.083,2);let R=Math.ceil((i===0?42:28)*c*l);for(let E=0;E<R;E++){let A=2*lt*(E+a(-.123,.123))/R,I=a(-.35,.35);for(let b=0;b<(i===0?3:2);b++){let x=A+a(-.018,.018)+.012*b,C=I+a(-.119,.119),k=Math.sqrt(1-C*C);u(Math.cos(x)*k,Math.sin(x)*k,C,a(.882,1.023),b===1?3:2)}}}let h=new ar,p=new ar,g=t?14:22,v=e?t?22:36:t?12:19,m=[],d=[],S=[];for(let R=0;R<=g;R++)if(m.push(R/g,-1,0,R/g,1,0),R<g){let E=2*R;d.push(E,E+1,E+2,E+2,E+1,E+3)}for(let R=0;R<v;R++)S.push(R/v,o(),o());h.setAttribute("position",new Tt(m,3)),h.setIndex(d),p.setAttribute("position",new Tt(S,3));let w=new ki(new Float32Array(n),4),M=new ki(new Float32Array(s),4);for(let R of[h,p])R.setAttribute("strand",w),R.setAttribute("variation",M),R.instanceCount=n.length/4;return{ribbon:h,specks:p}}function hx(i){if(!ur){let a=[];for(let l=0;l<128;l++)a.push(l/128,Pn(),Pn());ur=new Ft,ur.setAttribute("position",new Tt(a,3))}let e=new rr(ur,tn(rx,yu,i,Ea)),t=new gt(Yl,tn(ix,sx,i,{...Ea,side:Ut,forceSinglePass:!0})),n=new gt(Yl,tn(_u,ox,i,{transparent:!0,depthWrite:!1,blending:gi})),s=new gt(Yl,tn(_u,lx,i,Ea)),r=new rr(ur,tn(ax,yu,i,Ea)),o=[e,t,n,s,r];for(let a of o)a.frustumCulled=!1,a.renderOrder=a===n?2:6;return{points:e,ribbons:t,smoke:n,center:s,lift:r,all:o}}function ux(i,e,t,n){let[s,r,o,a,l,,c]=i,u=+(c===1),f=nn()<2||bi<.74,h=t+7*u+14*(f?1:0);ql.has(h)||ql.set(h,cx(t,u,f));let{ribbon:p,specks:g}=ql.get(h),v=new vt(...si[t][1]),m=new vt(...si[t][2]),d=(s*1.717+n*4.062+.736)%6.28318;St==="night"&&(v.lerp(new vt(.86,.699,.569),.4),m.lerp(new vt(.85,.78,.696),.46));let S={age:Le(e),kind:Le(t),lead:Le(u),size:Le(1),rad:Le(1),light:Le(1),variant:Le(d),hue:Le(v),hue2:Le(m)},w=gc.pop()||hx(S);w.points.geometry=g,w.ribbons.geometry=p;for(let M of w.all)Object.assign(M.material.uniforms,S),ii.add(M);pn.push({...w,...S,k:t,d:a,r:i[6]?121:l*440,fx:r,fy:o,sz:l,pass:n,x:0,y:0,z:-a})}var Mu=new bn,Cs=new vt,fx=new hn;function dx(i){let[,e,t,n,s,r,o]=bt[ie],a=ka(),l=Math.tan(Fa(o)*lt/360),c=i.fx,u=i.fy;ie===6&&(u+=.028,c-=.032);let f=i.lead.value;f?(c=.5+(c-.5)*Ke(1.78/Ae.aspect,.64,1.08),u+=a*.033,ie===1&&(u+=.019),ie===2&&(c-=.039),(ie===2||ie===1)&&(c-=a*.019)):(c=.5+(c-.5)*Ke(1.78/Ae.aspect,.66,1),c+=a*(i.fx<.3?-.036:.036),u+=a*(i.fx<.3?.061:.112));let h=i.d,p=(f?Math.min(i.sz,Ae.aspect*.377):i.sz*Math.min(1,Ae.aspect*.992))*2*l*h;Cs.set((c-.5)*Ae.aspect*2*l*h,(.5-u)*2*l*h,-h),Mu.setFromEuler(fx.set(r+xc(),s+Ds(),0,"YXZ")),Cs.applyQuaternion(Mu),i.x=Cs.x+e,i.y=Cs.y+t,i.z=Cs.z+n,(ie===6||ie===5)&&(p*=.865),i.rad.value=p,i.size.value=p*1.45,i.light.value=f?Os?1.174:1.063:Ke(.45*(i.sz/.105),.153,.404),St==="night"&&(i.light.value*=.75),f&&i.k===4&&(i.light.value*=1.29),f&&(i.k===2||i.k===3)&&(i.light.value*=1.13),i.points.position.set(i.x,i.y,i.z);for(let g of[i.ribbons,i.center,i.lift])g.position.copy(i.points.position);i.smoke.position.copy(i.points.position),i.smoke.position.x+=i.age.value*8.74,i.smoke.position.y+=i.age.value*2.62}function px(i,e){let t=Cs.copy(i.points.position).applyMatrix4(Ae.matrixWorldInverse);return i.rad.value*(1-Math.exp(-e*(i.k===0?1.074:1.48)))*Ae.projectionMatrix.elements[5]/Math.max(4,-t.z)}function sc(i){Wt+=i,ke.time.value=Wt;let e=[],t=[],n=0;ke.sun.value.setScalar(0);for(let a=pn.length-1;a>=0;a--){let l=pn[a],c=l.age.value+=i;if(c>6.56){for(let f of l.all)ii.remove(f);gc.push({points:l.points,ribbons:l.ribbons,smoke:l.smoke,center:l.center,lift:l.lift,all:l.all}),pn.splice(a,1);continue}dx(l);let u=l.lead.value;if(l.lift.visible=c<0,l.points.visible=l.ribbons.visible=c>=0&&c<(u?4.14:3.04),l.smoke.visible=c>=0&&c<(nn()===0?3.63:6.44),l.center.visible=c>=0&&c<=2.24,c>=0){let f=(.57*Math.exp(-c*3.7)+.51*Math.exp(-c*.58))*(u?1.18:.294);e.push({a:l,p:f}),u&&t.push({a:l,p:f}),f>n&&(n=f,ke.sun.value.copy(l.hue.value).multiplyScalar(f),ke.lightPos.value.copy(l.points.position)),!l.sounded&&c>=l.d*[1,.87,1.08,1.28,1.16,1.63,1.34][ie]/343&&(l.sounded=!0,_x(l))}}e.sort((a,l)=>l.p-a.p);let s=t[0]||e[0];if(s){let{a,p:l}=s;ke.strongColor.value.copy(a.hue.value).lerp(a.hue2.value,.32),ke.afterglow.value=Math.min(1,l*1.23),ke.primary.value.set(a.x,a.y,a.z,l)}else ke.afterglow.value=0,ke.primary.value.set(0,246,-540,0);let r=0;for(let a=0;a<4;a++){let l=e[a],c=ke.emit.value[a];if(!l){c.w=0;continue}let{a:u,p:f}=l;c.set(u.x,u.y,u.z,f),ke.tint.value[a].copy(u.hue.value).lerp(u.hue2.value,.22),r+=f}let o=1.065-.186*Math.min(1,r*.79);ke.exposure.value+=(o-ke.exposure.value)*(i?1-Math.exp(-i*(o<ke.exposure.value?18:3)):1),Uu.forEach(({mesh:a,center:l},c)=>{a.position.x=l.x+(c%2?1:-1)*Math.sin(Wt*.049+c)*6,a.position.y=l.y+Math.sin(Wt*1.65+c)*.074,a.rotation.x=.021*Math.sin(Wt*1.3+c),ke.wakes.value[c].set(a.position.x,a.position.z,[.095,-.45,.38,-.26,.31,.33,-.2][c],1),a.rotation.z=.005*Math.sin(Wt*1.5+c)})}var mx=[[0,.578,.308,548,.294,0,1],[.47,.264,.382,528,.107,2],[.87,.359,.44,490,.059,1],[3.15,.553,.323,567,.285,4,1],[4.33,.251,.37,508,.111,2],[5.6,.585,.301,563,.291,5,1],[6.04,.317,.364,520,.092,1],[6.39,.202,.421,481,.064,2],[8.1,.559,.311,562,.284,3,1],[9.68,.24,.411,476,.103,4],[11.11,.576,.309,557,.286,2,1],[11.9,.265,.368,532,.124,0],[14.4,.553,.321,572,.273,6,1],[15.2,.281,.406,550,.108,0],[16.08,.592,.312,565,.273,1,1],[17.8,.28,.38,486,.109,0],[18.15,.548,.307,527,.282,2,1],[20.1,.253,.379,601,.115,4],[20.6,.599,.312,585,.278,3,1],[22.39,.537,.308,565,.286,1,1],[24.21,.259,.38,500,.111,0],[25.13,.586,.314,552,.297,0,1],[26.18,.228,.376,519,.099,2],[28,.544,.308,578,.283,2,1],[28.44,.263,.38,525,.121,0],[28.91,.35,.42,630,.076,1],...Array.from({length:6},(i,e)=>[29.35+e*.17,.157+e*.08,.463+.019*Math.cos(e),457,.044,e%2?2:0]),[30.37,.584,.306,580,.303,0,1]];function Zl(i){let e=[],t=801797,n=0,s=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296,r=(a,l,c,u=!0,f=.536+s()*.068)=>e.push([a,f,u?.313+s()*.039:.373+s()*.061,469+s()*119,c,l,+u]);function o(a,l,c,u,f,h){for(let p=a;p<l;p+=c*(.76+.48*s())){let g=u[n++%u.length];r(p,g,f*(.835+.16*s())),s()<h&&r(p+.43+s()*.39,(g+2)%6,.071+.049*s(),!1,.21+s()*.1),h>.9&&n%3===2&&r(p+.98,1,.068,!1,.365)}}if(i==="festival"){o(4,91,11.2,[0,2,1,4],.205,.13),o(98,240,6.4,[1,2,4,0,5,3,6],.253,.41),o(246,460,4.3,[3,1,0,2,4,5,2,6],.278,.73),o(481,548,19.8,[2,4,0],.185,0),o(558,785,2.79,[1,2,3,0,5,6,4,5],.29,.97),o(792,853,4.6,[5,0,5],.298,.61);for(let a=0;a<5;a++)r(855+a*.53,a%2?5:0,.081+.007*a,!1,.163+a*.108);r(858.36,5,.214,!0,.358),r(860.13,0,.305,!0,.603)}else i==="night"?o(3.4,175,14.1,[0,2,4,0,6,5],.218,.06):o(2.15,98.8,2.74,[0,5,3,1,4,2,6],.286,.72);return e.sort((a,l)=>a[0]-l[0])}var gx={free:mx,night:Zl("night"),festival:Zl("festival"),endless:Zl("endless")},vx={free:34,festival:900,night:180,endless:102},Rt=1.495,rc="";function ku(){for(let i of pn){let{points:e,ribbons:t,smoke:n,center:s,lift:r,all:o}=i;for(let a of o)ii.remove(a);gc.push({points:e,ribbons:t,smoke:n,center:s,lift:r,all:o})}pn.length=0}function ac(i,e=0){Object.hasOwn(vr,i)&&(ku(),rc="",St=i,Rt=e,document.body.classList.toggle("quiet",i==="night"),Sr(),vc(0,!0),zs(),i==="night"?ri(`\u4ECA\u591C\u306F\u3001\u3082\u3046\u5C11\u3057\u3060\u3051\u3053\u3053\u306B\u3044\u3088\u3046\u3002
\u4ECA\u665A\uFF0C\u5C31\u5728\u8FD9\u91CC\u518D\u5F85\u4E00\u4F1A\u513F\u5427\u3002`):i!=="festival"&&ri(vr[i]),Bs())}function vc(i,e=!1){let t=vx[St],n=St==="festival";Rt+=i;let s=hc();s!==null&&!(n&&Rt>=900)&&Math.abs(s-Rt)>.37&&(Rt=s,ku(),e=!0,i=0),n&&(Rt=Math.min(900,Rt));let r=n?Lu(Rt):"";if(r!==rc&&(rc=r,ri(r),Sr()),n&&Rt===900&&!e){sc(i),Au();return}let o=gx[St],a=Rt-(e?6.55:i-1.58),l=Rt+1.58;for(let c=Math.floor(a/t);c<=Math.floor(l/t);c++){if(n&&c!==0||St!=="free"&&c<0)continue;let u=a-t*c,f=l-t*c,h=0,p=o.length;for(;h<p;){let g=h+p>>1;o[g][0]<=u+1e-8?h=g+1:p=g}for(;h<o.length&&o[h][0]<=f+1e-8;h++){let g=o[h],v=c>0&&St!=="night"?(g[5]+c)%7:g[5],m=Rt-g[0]-t*c;ux(g,e?m:m-i,v,c),e&&m>1.28&&(pn[pn.length-1].sounded=!0)}}sc(i),Au()}var bt=[["\u6D45\u8349\u6CB3\u5CB8",0,10,12,.063,.184,51,1.87],["\u5C4B\u5F62\u8239\u4E0A",-9,3.3,-47,.041,.198,58,1.8],["\u6865\u7554\u957F\u5ECA",-86,7,9,-.134,.184,52,1.84],["\u9AD8\u7A7A\u4FEF\u77B0",99,111,60,.178,.055,55,1.82],["\u57CE\u5E02\u5929\u53F0",48,68,24,.127,.113,54,1.76],["\u65E0\u4EBA\u5C71\u5761",-48,82,132,.031,.109,56,1.43],["\u6DF1\u591C\u5217\u8F66",-42,22,26,-.041,.103,61,1.46]],Vu=[[[-1.64,-2.55,-.12],[-.94,-3.26,-.16]],[[-1.7,-2.27,-.29],[1.85,-2.51,.22]],[[-2.02,-3.12,-.18],[-.83,-2.85,-.13]],[[-1.76,-2.71,-.42],[1.69,-2.62,.38]],[[-1.76,-2.65,-.12],[1.38,-2.51,.24]],[],[]],Hu=[[2.61,-6.98,1.95],[2.47,-5.1,1.82],[3.71,-6.59,2.13],[2.97,-4.19,2.2],[2.88,-4.9,2.1],[2.02,-3.81,1.91],[1.19,-1.53,1.36]],ie=0,wi=new vt,Ps=new vt,In=0,ni=0,Yi=51,It=new Set,Ot,oc=0,On=new Map;Ae.rotation.order="YXZ";var Ds=()=>-ka()*.099,xc=()=>ka()*.045;function Fa(i){return Ke(i+Math.max(0,1.13-Ae.aspect)*52,24,98)}var bu;function dn(i,e=!1,t=!1){if(clearTimeout(bu),!e&&!t){Fs(),j("view").animate([{opacity:1},{opacity:.01}],{duration:212,easing:"ease-in"}),bu=setTimeout(()=>dn(i,!1,!0),207);return}if(oe&&!e&&i!==ie){wx((i+bt.length)%bt.length);return}ie=(i+bt.length)%bt.length;let[n,s,r,o,a,l,c]=bt[ie];for(let u of Nu[ie].splice(0))u();ke.venue.value=ie;for(let u=0;u<bt.length;u++)Ln[u].visible=u===ie;Ln[ie].add(xr),xr.visible=ie<5,Sr(),wi.set(0,0,0),Ps.copy(wi),In=a,ni=l,Yi=c,j("place").textContent=n,j("count").textContent="0"+(ie+1)+"\u3000/\u300007",e||(Fs(),Yu()),At.base=null,At.aim=null,Gu(0,!0),pn.length&&sc(0),t&&zs()}function xx(i){if((ie<5||oe)&&Qv(),xr.visible=!!oe||ie<5,oe)Tx(i);else for(let s of Et)s.visible=!0;!oe&&ie<5&&ex(i),ie===5&&tc&&(tc.count=[860,1550,2440,3100][nn()]);let e=ka(),t=bt[ie],n=Math.tan(Fa(t[6])*lt/360)/Math.tan(t[6]*lt/360);for(let s=0;s<2&&ie<5&&!oe;s++){let r=Et[s],o=Vu[ie][s],a=o[0],l=o[1],c=o[2],u=Ke(Ae.aspect/1.778*n,.42,1.15);a*=u,l-=e*(ie===1?.08:.06);let f=(s===0?-.685:.55)*Ae.aspect*Math.tan(Fa(t[6])*lt/360)*Math.cos(t[5]+xc()),h=-l*Math.tan(Math.atan(f)-Ds());(ie===0||ie===2)&&s===1&&(a+=(1-u)*.66);let p=ie===0||ie===2?Ke((1.14-Ae.aspect)*3.34,0,1):e;a=a*(1-p)+h*p,Fu(s,r,a,l,c,i)}if(ke.floorActors.value.set(Et[0].position.x,Et[0].position.z,Et[1].position.x,Et[1].position.z),ke.footYaw.value.set(Et[0].rotation.y,Et[1].rotation.y),oe)for(let s=0;s<2;s++)Et[s].visible||ke.floorActors.value.setComponent(2*s,1e3);xr.visible||ke.floorActors.value.set(1e3,1e3,1e3,1e3),ke.portrait.value=e,Ua&&(Ua.position.z=.326+e*1.624);for(let s=0;s<Wi.length;s++){let r=Wi[s],o=s===0?-1:1,a=Ke(Ae.aspect/1.778*n,.42,1.42);r.scale.set(.56+.44*a,1-.05*e,1),r.position.x=-Math.tan(Ds())*4.25+o*(1.95*(a-1)-.04)+(s===1?e*.311:0),r.position.y=e*1.74}}function Su(i){let[e,t,n]=Hu[ie];function s(r,o,a){let l=i.x-r,c=i.z-o,u=Math.hypot(l,c);u<a&&(u<1e-4?i.z+=a:(i.x+=l*(a/u-1),i.z+=c*(a/u-1)))}if(ie<5&&!oe)for(let r of Et)s(r.position.x,r.position.z,.694);if(ie===3&&s(2.69,-4.041,.71),ie===1)for(let r of[-1,1])s(r*2,-5.52,.677);i.x=Ke(i.x,-e,e),i.z=Ke(i.z,t,n),i.y=0}function Gu(i,e=!1){let[,t,n,s,r,o]=bt[ie],a=i*(It.has("ShiftLeft")?3.1:1.46),l=(It.has("KeyW")-It.has("KeyS"))*a,c=(It.has("KeyD")-It.has("KeyA"))*a,u=In-r+Ds();wi.x+=c*Math.cos(u)-l*Math.sin(u),wi.z-=c*Math.sin(u)+l*Math.cos(u),At.active&&Lx(),In=Ke(In+(It.has("ArrowLeft")-It.has("ArrowRight"))*i*.53,r-(ie===6?.68:1.06),r+(ie===6?.68:1.06)),ni=Ke(ni+(It.has("ArrowUp")-It.has("ArrowDown"))*i*.52,-1.05,.395);let f=e?1:1-Math.exp(-i*5.6),h=e?1:1-Math.exp(-i*12);xx(i),Su(wi),Ps.lerp(wi,f),Su(Ps);let p=Ln[ie],g=ie===6?1:0,v=ie===1?1:0,m=v*(.009*Math.sin(Wt*1.24)+.002*Math.sin(2.37*Wt)),d=v*.006*Math.sin(Wt*1.14);p.position.set(t+g*32*Math.sin(Wt*.128),n+g*.01*Math.sin(9*Wt)+v*.053*Math.sin(Wt*1.58),s),p.rotation.set(d,r,m,"YXZ"),Ae.position.copy(Ps).applyQuaternion(p.quaternion).add(p.position),Ae.rotation.x+=(ni+xc()+d-Ae.rotation.x)*h,Ae.rotation.y+=(In+Ds()-Ae.rotation.y)*h,Ae.rotation.z=m+g*.003*Math.sin(2.1*Wt),Ae.fov+=(Fa(Yi)-Ae.fov)*h,oe&&Ex(p,r,o),Ae.updateProjectionMatrix(),Ae.updateMatrixWorld(!0),oe&&Ax();for(let S=0;S<2;S++){let w=2*S-1,M=ie===0?new vt(w*(S?3.75:3.49)*Wi[S].scale.x+Wi[S].position.x,1.88*Wi[S].scale.y+Wi[S].position.y,-4.03):ie===1?new vt(w*2.76,1.96,-3.18+Ua.position.z):new vt(w*5.98,1.12,-7.02);M.applyQuaternion(p.quaternion).add(p.position),ke.lampPos.value[S].set(M.x,M.y,M.z,ie>=3?0:1)}}var Us=[],Mr=[],wu=0,Tu=0,Eu=0,$l=0,Ie,Pa,Rs,Yt=!1,Jl,Aa;function ti(i,e,t,n,s,r,o="lowpass",a=1,l=.006,c=Us[1]){let u=Ie.createBufferSource(),f=Ie.createGain(),h=Ie.createBiquadFilter(),p=Ie.createStereoPanner();u.buffer=Rs,u.loop=!0,u.playbackRate.value=a,h.type=o,h.frequency.setValueAtTime(t,i),h.frequency.exponentialRampToValueAtTime(n,i+e),h.Q.value=o==="bandpass"?1.8:.63,p.pan.value=r,f.gain.setValueAtTime(0,i),f.gain.linearRampToValueAtTime(s,i+l),f.gain.exponentialRampToValueAtTime(s*.001,i+e),u.connect(h).connect(f).connect(p).connect(c),u.start(i,Pn()*5),u.stop(i+e+.03),u.onended=()=>{u.disconnect(),f.disconnect(),h.disconnect(),p.disconnect()}}function yx(...i){ti(...i)}function _x(i,e=Ie?.currentTime){if(!Yt||!Ie)return;let t=i.points.position.clone().applyMatrix4(Ae.matrixWorldInverse),n=Ke(t.x/Math.max(186,-t.z)*1.4,-1,1),s=Ke(i.r/113,.22,1.16)*Qe(.89,1.05)*[1,1.03,.93,.69,.88,.57,.53][ie],r=[.89,1.18,1.09,1.23,1.04,.77,1.28][i.k];ti(e,.56,4160*r,580,.57*s,n),ti(e+.014,1.11,1020,96,.92*s,n),ti(e,3.8,184*r,43,2.33*s,n);let o=Ie.createOscillator(),a=Ie.createGain();o.frequency.setValueAtTime(Qe(81,107)*r,e),o.frequency.exponentialRampToValueAtTime(31,e+.55),a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.3*s,e+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+1.16),o.connect(a).connect(Us[1]),o.start(e),o.stop(e+1.2),i.lead.value&&ti(e+.41,4.36,116,40,1.06*s,-n*.73);for(let l=0;l<(i.lead.value?5:2);l++)ti(e+.135*l+Qe(.065,.17),3.23,Qe(245,810),66,.64*s/(l+1)**.62,Qe(-1,1));for(let l=0;l<(i.lead.value?[19,9,7,16,8,23,5][i.k]:4);l++)ti(e+Qe(.27,1.95),Qe(.044,.25),Qe(1250,4300),420,Qe(.036,.137)*s,Ke(n+Qe(-.34,.34),-1,1))}function Mx(i){Ie=i,Jl=Ie.createGain(),Pa=Ie.createGain(),Pa.gain.value=0,Aa=Ie.createWaveShaper(),Aa.oversample="4x",Aa.curve=Float32Array.from({length:8193},(n,s)=>.881*Math.tanh((s/4096-1)*1.76));let e=Ie.createDynamicsCompressor();e.threshold.value=-18,e.knee.value=10,e.ratio.value=2.65,e.attack.value=.003,e.release.value=.25,Us=qi.map(()=>{let n=Ie.createGain();return n.gain.value=0,n.connect(Jl),n}),Mr=Array.from({length:6},()=>{let n=Ie.createGain();return n.gain.value=0,n.connect(Us[2]),n}),Jl.connect(e).connect(Aa).connect(Pa).connect(Ie.destination),Rs=Ie.createBuffer(1,Ie.sampleRate*7,Ie.sampleRate);let t=Rs.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Qe(-1,1);for(let n of[-1,1]){let s=Ie.sampleRate,r=s*17,o=Ie.createBuffer(1,r,s),a=o.getChannelData(0);for(let u=0;u<350;u++){let f=Math.floor(Pn()*r),h=Math.floor(Qe(.19,.65)*s),p=Qe(101,292),g=Qe(-.23,.14),v=0,m=Qe(8e-4,.0034);for(let d=0;d<h;d++){let S=d/h;v+=2*lt*p*(1+S*g)/s,a[(f+d)%r]+=m*Math.sin(S*lt)**2*(Math.sin(v)+.72*Math.sin(v*2)+.44*Math.sin(v*3)+.3*Math.sin(v*5))}}for(let u=0;u<150;u++){let f=Math.floor(s*Qe(.03,.64)),h=Math.floor(Pn()*r),p=0,g=Qe(.008,.039);for(let v=0;v<f;v++)p+=.19*(Qe(-1,1)-p),a[(h+v)%r]+=g*p*Math.sin(lt*v/f)**2}let l=Ie.createBuffer(1,s*9,s),c=l.getChannelData(0);for(let u=0;u<c.length;u++){let f=u/s;c[u]=.013*Math.pow(.5+.5*Math.sin(f*2.29),1.58)*(.56+.43*Math.cos(f*241))*(Math.sin(2*lt*f*4125+1.33*Math.sin(f*33))+.43*Math.sin(2*lt*f*4671)+Qe(-.49,.49))}for(let[u,f,h,p,g]of[[o,2450,1,1,0],[Rs,305,.138,.7,1],[Rs,1950,.043,.89,2],[l,4800,.73,.946,3],[Rs,145,.216,.61,4]]){let v=Ie.createBufferSource(),m=Ie.createStereoPanner(),d=Ie.createBiquadFilter(),S=Ie.createGain(),w=Ie.createOscillator(),M=Ie.createGain();v.buffer=u,v.loop=!0,m.pan.value=n*.74,d.frequency.value=f,v.playbackRate.value=p+n*.023,S.gain.value=h,w.frequency.value=Qe(.085,.31),M.gain.value=h*.41,w.connect(M).connect(S.gain),w.start(),v.connect(d).connect(S).connect(m).connect(Mr[g]),v.start(0,Pn()*3)}}}function Sr(){if(!Ie)return;let i=St==="night",e=St==="festival"&&Rt>=866,t=[[1,.64,.82,.53,0,.73],[.34,.76,1.58,.13,0,1],[.83,.98,.78,.27,0,.59],[.32,.19,.089,0,0,0],[.18,1.17,.22,.26,0,.04],[.032,.63,.075,1.16,0,0],[.24,.36,.102,0,1,.022]][ie],n=Ie instanceof OfflineAudioContext?Wt:Ie.currentTime;Us.forEach((s,r)=>s.gain.setTargetAtTime(qi[r]*(r===0&&e?0:i?[.47,.37,.86][r]:1),n,e?1.4:.16)),Mr.forEach((s,r)=>s.gain.setTargetAtTime(t[r],n,.48))}function Au(){if(!Ie||!Yt)return;let i=Ie instanceof OfflineAudioContext?Wt:Ie.currentTime;if(i>=Tu){Tu=i+Qe(11,22);for(let e=0;e<4;e++)ti(i+e*1.2,3.5,860,230,.107,-.86+.51*e,"lowpass",.71,.76,Mr[5])}if(ie===6&&i>=Eu){Eu=i+1.32;for(let e of[0,.188])ti(i+e,.43,438,86,.28,.2,"lowpass",.71,.014,Mr[4])}if(i>=wu&&qi[0]>.001){let e=[0,7,14,16,19,14,7,4,-3,4,9,12,16,9,4,0,-5,2,7,11,14,7,2,0,-8,-1,4,7,11,4,-1,2][$l++%32];for(let[t,n]of[[1,.048],[2,.009],[3,.0028]]){let s=Ie.createOscillator(),r=Ie.createGain();s.frequency.value=t*220*2**(e/12),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(n,i+.059),r.gain.exponentialRampToValueAtTime(3e-5,i+4.1),s.connect(r).connect(Us[0]),s.start(i),s.stop(i+4.12)}wu=i+($l%8===0?3.77:$l%4===0?1.89:.942)}}var bx=1;function gr(){Ie||Mx(new AudioContext),Sr(),Ie.resume(),Yt=!Yt,Pa.gain.setTargetAtTime(Yt?bx:0,Ie.currentTime,.06),j("sound").title=Yt?"\u9759\u97F3 (M)":"\u5F00\u542F\u58F0\u97F3 (M)",j("wave").setAttribute("d",Yt?"M16 9q3 3 0 6m3-9q5 6 0 12":"m16 10 5 5m0-5-5 5"),ri(Yt?"\u6CB3\u98CE\u4E0E\u82B1\u706B\u3000\xB7\u3000\u58F0\u97F3\u5DF2\u5F00\u542F":"\u5DF2\u9759\u97F3")}var Cu;function ri(i){clearTimeout(Cu),j("notice").textContent=i,j("notice").classList.add("show"),Cu=setTimeout(()=>j("notice").classList.remove("show"),2400)}var Ns=document.createElement("div");Ns.id="duo";Ns.hidden=!0;Ns.innerHTML='<button id="pairStatus"></button><span id="tagA"></span><span id="tagB"></span><button id="stick" aria-label="\u79FB\u52A8"><i></i></button><button id="face" aria-label="\u9762\u5411\u5BF9\u65B9">\u76F8\u671B</button>';document.body.append(Ns);j("pairStatus").onclick=()=>oe&&Mc();var Ls=[0,0],Oa=null;function Wu(i){let e=j("stick").getBoundingClientRect(),t=(i.clientX-e.left-e.width/2)/30,n=(i.clientY-e.top-e.height/2)/30,s=Math.max(1,Math.hypot(t,n));Ls=[t/s,n/s],j("stick").firstChild.style.transform="translate("+Ls[0]*27+"px,"+Ls[1]*27+"px)"}j("stick").onpointerdown=i=>{Oa=i.pointerId,i.currentTarget.setPointerCapture(Oa),Wu(i)};j("stick").onpointermove=i=>{i.pointerId===Oa&&Wu(i)};function yc(){Ls=[0,0],Oa=null,j("stick").firstChild.style.transform=""}j("stick").onlostpointercapture=yc;window.addEventListener("blur",yc);j("face").onclick=()=>{oe&&(oe.face=!0)};function Sx(){let i=ie===6?-1.14:-2.76,e=ie===6?.62:.89;return[-1,1].map(t=>({x:e*t,z:i-t*.065,yaw:t*lt/2,speed:0,distance:0}))}function Xu(i,e){let t=e?1:-1;return i.x=t*Ke(i.x*t,.47,[1.85,1.78,1.94,1.86,1.84,1.26,.97][ie]),i.z=Ke(i.z,[-4.75,-4.21,-4.85,-3.95,-4.23,-3.53,-1.47][ie],ie===6?-.68:-2.29),i}function lc(i){!oe||!Number.isInteger(i)||i<0||i>6||(oe.poses=null,oe.goal=null,oe.face=!0,dn(i,!0),Yu())}function wx(i){oe.host?(oe.rev++,lc(i),oe.send?.("state")):oe.paired?(oe.want=i,oe.send?.("move")):ri("\u8FDE\u63A5\u540E\u53EF\u4E00\u8D77\u5207\u6362\u5730\u70B9")}function Tx(i){let e=oe,t=e.host?0:1;e.poses||(e.poses=Sx()),Fn+=i;let n=e.poses[t],s=e.poses[1-t],r=e.goal,o=It.has("KeyD")-It.has("KeyA")+Ls[0],a=It.has("KeyS")-It.has("KeyW")+Ls[1];mt.open&&(o=a=0);let l=i*1.13/Math.max(1,Math.hypot(o,a)),c=n.x,u=n.z;n.x+=l*o,n.z+=l*a,Xu(n,t);let f=Math.hypot(n.x-c,n.z-u);if(It.has("KeyC")&&(e.face=!0),f>1e-6&&(e.face=!1,n.aim=Math.atan2(c-n.x,u-n.z)),(e.face||n.aim==null)&&(n.aim=Math.atan2(n.x-s.x,n.z-s.z)),n.yaw+=yr(n.yaw,n.aim)*(1-Math.exp(-i*13)),n.distance+=f,n.speed=f/Math.max(.001,i),r){let h=1-Math.exp(-i*13);s.yaw+=h*yr(s.yaw,r.yaw);let p=r.x-s.x,g=r.z-s.z,v=Math.hypot(p,g),m=Math.min(h*v,i*1.67);s.x+=p*m/Math.max(1e-5,v),s.z+=g*m/Math.max(1e-5,v),s.distance+=m,s.speed=Math.min(1.15,m/Math.max(i,.001)+r.speed*.14)}for(let h=0;h<2;h++){let p=e.poses[h],g=Et[h];g.visible=h===t||e.paired,Cn[h].distance=p.distance,Cn[h].speed=p.speed,Cn[h].state=p.speed>.07?"walk":"watch",Fu(h,g,p.x,p.z,p.yaw,i)}}function Ex(i,e,t){let[n,s]=oe.poses,r=ie===6,o=(n.x+s.x)/2,a=Math.max(n.z,s.z),l=Math.min(n.z,s.z),c=Math.min(.31,(s.x-n.x-.73)/Math.max(.1,a-l)),u=Ke(In-e,-c,c),f=Math.abs(n.x-s.x)*.5+.43,h=r?1.32:Ke(a+4.11,.55,1.75),p=Ke(o+u*(h-a),r?-.58:-1.51,r?.58:1.51),g=Math.atan2(p-o,h-(a+l)*.5),v=Math.max(1.63,h-a-Math.abs(Math.sin(g))*f),m=bt[ie][7],d=r?1.21:1.48,S=Math.max((f+Math.abs(g)*(a-l)*.53)/(Ae.aspect*.89),1.54),w=Math.max(2*Math.atan(S/v)*180/lt,(r?65:53)+Ke(Yi-bt[ie][6],-7,12)),M=Ke(ni-t,-.055,.058)-Math.atan((d-1.18)/v);Ae.position.set(p,d-m,h).applyQuaternion(i.quaternion).add(i.position),Ae.rotation.set(M,g,0,"YXZ"),Ae.quaternion.premultiply(i.quaternion),Ae.fov=Math.min(138,w)}var fr=new vt;function Ax(){for(let i=0;i<2;i++){let e=j(i?"tagB":"tagA"),t=oe.poses[i],n=Et[i],s=i===(oe.host?0:1);if(e.hidden=!n.visible,!n.visible)continue;fr.set(0,1.9,0),n.localToWorld(fr),fr.project(Ae),e.style.left=50+fr.x*50+"%",e.style.top=50-fr.y*50+"%";let r=(i?"B":"A")+(s?" \xB7 \u6211":" \xB7 \u5728\u7EBF");e.textContent!==r&&(e.textContent=r),e.dataset.pose=[t.x,t.z,t.yaw,t.speed].map(o=>o.toFixed(3)).join(",")}}var oe=null,Cx="wss://test.mosquitto.org:8081/mqtt",cc=i=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>e.toString(16).padStart(2,"0")).join(""),_c=/^[a-f0-9]{24}$/;function hc(){return oe?Math.max(0,(Date.now()-oe.epoch+oe.correction)/1e3):null}function uc(){return oe?oe.ready?oe.paired?"\u540C\u770B\u4E2D \xB7 2 \u4EBA":oe.lost?oe.lost:oe.host?"\u623F\u95F4\u5DF2\u5F00 \xB7 \u7B49\u5F85\u597D\u53CB":"\u7B49\u5F85\u623F\u4E3B\u786E\u8BA4\u2026":oe.error||"\u6B63\u5728\u8FDE\u63A5\u2026":"\u672A\u8054\u673A"}function Is(){j("rstate")&&(j("rstate").textContent=uc()),Ns.hidden=!oe,j("pairStatus").textContent=uc(),Ns.classList.toggle("paired",!!oe?.paired)}function Kl(i,e){i.paired=!1,i.goal=null,i.want=null,i.lost=e,Et[i.host?1:0].visible=!1,j(i.host?"tagB":"tagA").hidden=!0,Is()}function Va(i=!0){let e=oe;if(e){i&&e.ready?e.send("bye",e.peer,!0).finally(()=>setTimeout(()=>e.ws?.close(),150)):e.ws?.close(),clearInterval(e.pulse),clearTimeout(e.deadline),clearTimeout(e.retry),oe=null,yc();try{sessionStorage.removeItem("summer:"+e.token)}catch{}if(location.hash.startsWith("#watch="))try{history.replaceState(null,"",location.pathname+location.search)}catch{}Is(),dn(ie,!0)}}function qu(i){try{sessionStorage.setItem("summer:"+i.token,JSON.stringify({me:i.me,host:i.host,peer:i.peer,when:Date.now(),index:ie,poses:i.poses,epoch:i.epoch,mode:St,rev:i.rev}))}catch{}}function Rx(i){Va(!1),zn("\u672A\u80FD\u52A0\u5165",'<p id="refused">'+i+'</p><button id="solo" class="wide">\u7EE7\u7EED\u5355\u4EBA\u89C2\u8D4F</button>'),j("solo").onclick=()=>mt.close()}async function za(i,e=!1,t=null){if(!crypto.subtle||!_c.test(i)){ri("\u8BF7\u7528 HTTPS \u6253\u5F00\u5E76\u68C0\u67E5\u623F\u95F4\u53F7");return}Va();let n=oe={token:i,host:e,me:t?.me||cc(8),epoch:t?.epoch||Math.round(Date.now()-Rt*1e3),correction:0,peer:t?.peer||null,last:Date.now(),rev:t?.rev||0,poses:t?.poses,face:!0,seq:0,serial:Date.now(),seen:new Map,paired:!1,ready:!1};try{history.replaceState(null,"","#watch="+i)}catch{}dn(t?.index??ie,!0),Is(),t&&ac(t.mode,hc());let s=h=>new TextEncoder().encode(h),r=h=>new TextDecoder().decode(h),o=async h=>new Uint8Array(await crypto.subtle.digest("SHA-256",s(h+i))),a=await crypto.subtle.importKey("raw",await o("key/"),"AES-GCM",!1,["encrypt","decrypt"]),l="sumida/v3/"+Array.from((await o("topic/")).slice(0,16),h=>h.toString(16).padStart(2,"0")).join(""),c=h=>[0,h.length,...s(h)];function u(h){if(!h||h.id===n.me||!/^([a-f0-9]{16})$/.test(h.id)||h.h===e||typeof h.h!="boolean"||h.to&&h.to!==n.me||!Number.isSafeInteger(h.seq)||!Number.isSafeInteger(h.serial)||!Number.isSafeInteger(h.at)||Math.abs(h.at-Date.now())>12e4)return;let p=n.seen.get(h.id);if(p&&(h.serial<p.serial||h.serial===p.serial&&h.seq<=p.seq))return;if(n.seen.size>40&&n.seen.clear(),n.seen.set(h.id,{serial:h.serial,seq:h.seq}),h.type==="bye"&&n.peer===h.id){n.peer=null,Kl(n,e?"\u597D\u53CB\u5DF2\u79BB\u5F00 \xB7 \u7B49\u5F85\u52A0\u5165":"\u623F\u4E3B\u5DF2\u79BB\u5F00 \xB7 \u53EF\u8FD4\u56DE\u5355\u4EBA");return}if(e){if(!["hello","move"].includes(h.type))return;if(n.peer&&n.peer!==h.id){h.type==="hello"&&n.send("full",h.id);return}if(!n.peer&&h.type!=="hello")return}else{if(h.type==="full"&&h.to===n.me&&!n.paired){Rx("\u623F\u95F4\u5DF2\u6EE1\uFF0C\u4EC5\u9650\u4E24\u4EBA\u3002");return}if(h.type!=="state"||h.to!==n.me||n.peer&&n.peer!==h.id||!Object.hasOwn(vr,h.mode)||!Number.isSafeInteger(h.epoch))return}if(!Number.isInteger(h.view)||h.view<0||h.view>6||!Number.isSafeInteger(h.rev)||!Array.isArray(h.pos)||h.pos.length!==4||!h.pos.every(Number.isFinite))return;let g=!n.paired;if(n.last=Date.now(),n.peer=h.id,n.paired=!0,n.lost=null,e)h.rev===n.rev&&Number.isInteger(h.want)&&h.want>=0&&h.want<=6&&h.want!==ie&&(n.rev++,lc(h.want),n.send("state"));else{let v=h.at-Date.now()+75;n.correction=g?v:Ra(n.correction,v,.05),n.epoch=h.epoch,h.view!==ie&&lc(h.view),(h.rev!==n.rev||h.view===n.want)&&(n.want=null),n.rev=h.rev,(g||St!==h.mode)&&ac(h.mode,hc())}if(h.view===ie&&h.rev===n.rev){let[v,m,d,S]=h.pos;n.goal=Xu({x:v,z:m,yaw:d%(2*lt),speed:Ke(S,0,1.2)},e?1:0),g&&Object.assign(n.poses[e?1:0],n.goal)}g&&(Is(),Bs(),qu(n)),e&&(h.type==="hello"||g)&&n.send("state")}function f(){if(oe!==n)return;clearTimeout(n.retry);let h=n.ws=new WebSocket(Cx,"mqtt");h.binaryType="arraybuffer",n.deadline=setTimeout(()=>h.close(),18e3);function p(g,v){if(h.readyState!==1)return;let m=v.length,d=[];do{let S=m%128;m>>=7,d.push(m?S+128:S)}while(m);h.send(new Uint8Array([g,...d,...v]))}n.send=async(g,v=n.peer,m=!1)=>{if(!n.ready||oe!==n||h.bufferedAmount>8192)return;let d=n.poses[e?0:1],S=Date.now(),w=crypto.getRandomValues(new Uint8Array(12)),M=[d.x,d.z,d.yaw,d.speed].map(A=>+A.toFixed(4)),R={id:n.me,h:e,type:g,to:v,seq:++n.seq,serial:n.serial,at:S,view:ie,rev:n.rev,pos:M};e?(R.mode=St,R.epoch=n.epoch):R.want=n.want;let E=await crypto.subtle.encrypt({name:"AES-GCM",iv:w},a,s(JSON.stringify(R)));(m||oe===n&&h===n.ws)&&p(48,[...c(l),...w,...new Uint8Array(E)])},h.onopen=()=>p(16,[...c("MQTT"),4,2,0,22,...c("sm"+cc(8))]),h.onclose=()=>{oe!==n||h!==n.ws||(clearInterval(n.pulse),clearTimeout(n.deadline),n.ready=!1,n.error="\u8FDE\u63A5\u4E2D\u65AD \xB7 \u81EA\u52A8\u91CD\u8BD5\u4E2D",Kl(n,n.paired?"\u6B63\u5728\u6062\u590D\u540C\u770B\u2026":null),n.retry=setTimeout(f,2100+Pn()*900))},h.onerror=()=>h.close(),h.onmessage=async g=>{if(oe!==n||h!==n.ws||g.data.byteLength>32768)return;let v=new Uint8Array(g.data);for(let m=0;m<v.length;){let d=v[m++]>>4,S=0,w=1,M;do M=v[m++],S+=(M&127)*w,w*=128;while(M&128&&w<268435456);let R=v.subarray(m,m+S);if(m+=S,d===2&&R[1]===0&&p(130,[0,1,...c(l),0]),d===9&&R[2]===0&&!n.ready){clearTimeout(n.deadline),n.ready=!0,n.error="",n.started=Date.now(),Is();let A=0,I="";n.pong=Date.now(),n.pulse=setInterval(()=>{let b=Date.now();if(b-n.pong>23e3){h.close();return}n.paired&&b-n.last>6500&&Kl(n,"\u5BF9\u65B9\u6389\u7EBF \xB7 \u7B49\u5F85\u91CD\u8FDE"),e&&n.peer&&!n.paired&&b-n.last>9300&&(n.peer=null),!e&&!n.paired&&!n.lost&&b-n.started>9e3&&(n.lost="\u672A\u627E\u5230\u623F\u4E3B \xB7 \u6B63\u5728\u91CD\u8BD5",Is());let x=n.poses[e?0:1],C=[x.x,x.z,x.yaw,x.speed].map(k=>k.toFixed(3)).join();b-A<950&&(!n.paired||I===C)||(I=C,A=b,!e||n.paired?n.send(e?"state":n.paired?"move":"hello"):p(192,[]))},80)}if(d===13&&(n.pong=Date.now()),d!==3||R.length>1200||r(R.slice(2,l.length+2))!==l)continue;n.pong=Date.now();let E=R.slice(l.length+2);try{let A=await crypto.subtle.decrypt({name:"AES-GCM",iv:E.slice(0,12)},a,E.slice(12));oe===n&&h===n.ws&&u(JSON.parse(r(A)))}catch{}}}}n.run=f,f()}window.addEventListener("offline",()=>oe?.ws?.close());window.addEventListener("online",()=>{oe&&oe.ws?.readyState===3&&oe.run()});window.addEventListener("pagehide",()=>{oe&&(qu(oe),oe.ws?.close())});window.addEventListener("pageshow",i=>{i.persisted&&oe&&oe.ws?.readyState===3&&oe.run()});function Ix(){let i=location.hash.slice(7);if(!(!location.hash.startsWith("#watch=")||!_c.test(i))){if(performance.getEntriesByType("navigation")[0]?.type==="reload")try{let e=JSON.parse(sessionStorage.getItem("summer:"+i));if(e&&Date.now()-e.when<6e4){za(i,e.host,e);return}}catch{}zn("\u4E00\u8D77\u770B\u82B1\u706B",'<p>\u52A0\u5165\u53CC\u4EBA\u623F\u95F4\uFF0C\u548C\u597D\u53CB\u5728\u540C\u4E00\u5730\u70B9\u770B\u82B1\u706B\u3002\u901A\u8FC7\u516C\u5171\u4E2D\u7EE7\u52A0\u5BC6\u540C\u6B65\u52A8\u4F5C\u3001\u573A\u666F\u548C\u6F14\u51FA\u65F6\u95F4\uFF0C\u7167\u7247\u53EA\u7559\u5728\u672C\u673A\u3002</p><button class="wide" id="join">\u52A0\u5165\u540C\u770B</button>'),j("join").onclick=()=>{mt.close(),za(i)}}}function Ru(){return(location.protocol==="file:"?"https://29-hs.github.io/sumida-hanabi/":location.origin+location.pathname)+"#watch="+oe.token}function Mc(){zn("\u4E00\u8D77\u770B\u82B1\u706B",'<p id="rstate">'+uc()+"</p>"+(oe?'<p>\u623F\u95F4\u53F7</p><input class="roomCode" readonly id="code" value="'+oe.token+'"><button id="invite" class="wide">\u590D\u5236\u9080\u8BF7\u94FE\u63A5</button><button id="leave" class="wide">\u79BB\u5F00\u540C\u770B</button><p id="linkText"></p><p>\u6447\u6746\u6216 WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u73AF\u89C6\uFF0C\u53CC\u6307\u7F29\u653E\u3002\u70B9\u300C\u76F8\u671B\u300D\u6216\u6309 C \u8F6C\u5411\u597D\u53CB\u3002\u5207\u6362\u5730\u70B9\u65F6\u4E24\u4EBA\u4F1A\u4E00\u8D77\u524D\u5F80\u3002</p>':'<button id="createRoom" class="wide">\u4ECE\u5F53\u524D\u8FDB\u5EA6\u521B\u5EFA\u53CC\u4EBA\u623F\u95F4</button><input class="roomCode" id="joinCode" placeholder="\u7C98\u8D34\u623F\u95F4\u53F7\u6216\u9080\u8BF7\u94FE\u63A5" maxlength="500"><button id="enterCode" class="wide">\u52A0\u5165\u623F\u95F4</button><p>\u901A\u8FC7 Mosquitto \u516C\u5171\u6D4B\u8BD5\u4E2D\u7EE7\u52A0\u5BC6\u540C\u6B65\u52A8\u4F5C\u3001\u89C2\u666F\u70B9\u548C\u6F14\u51FA\u65F6\u95F4\u3002\u4EC5\u5C06\u9080\u8BF7\u5206\u4EAB\u7ED9\u4FE1\u4EFB\u7684\u597D\u53CB\uFF0C\u7167\u7247\u4FDD\u5B58\u5728\u672C\u673A\u3002</p>')),oe?(j("leave").onclick=()=>{Va(),mt.close(),ri("\u5DF2\u79BB\u5F00\u540C\u770B")},j("invite").onclick=async()=>{try{await navigator.clipboard.writeText(Ru()),j("invite").textContent="\u5DF2\u590D\u5236\u9080\u8BF7\u94FE\u63A5"}catch{j("linkText").textContent=Ru()}}):(j("createRoom").onclick=async()=>{await za(cc(12),!0),oe&&Mc()},j("enterCode").onclick=()=>{let i=j("joinCode").value.trim().split("#watch=").pop().toLowerCase();if(!_c.test(i)){j("rstate").textContent="\u623F\u95F4\u53F7\u5E94\u4E3A 24 \u4F4D\uFF0C\u8BF7\u68C0\u67E5\u9080\u8BF7\u94FE\u63A5";return}mt.close(),za(i)})}function Yu(){j("view").animate([{opacity:.02},{opacity:1}],{duration:560,easing:"ease-out"})}function Px(i){if(i.beta==null||i.alpha==null)return;let e=(Ia.orientation?.angle||window.orientation||0)*lt/180,t=i.alpha,n=i.beta*Math.cos(e)-i.gamma*Math.sin(e);At.base||(At.base={x:t,y:n,yaw:In,pitch:ni});let s=At.base;At.aim=[s.yaw+Ke((t-s.x+540)%360-180,-61,61)*.012,s.pitch+Ke(n-s.y,-58,32)*.011]}function Lx(){At.aim&&(In+=(At.aim[0]-In)*.134,ni+=(At.aim[1]-ni)*.134)}async function Dx(){try{if(!At.active&&typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()!=="granted")throw 0;At.active=!At.active,At.base=null,At.aim=null,window[At.active?"addEventListener":"removeEventListener"]("deviceorientation",Px),bc()}catch{j("tilt").textContent="\u8BBE\u5907\u672A\u6388\u6743"}}window.addEventListener("orientationchange",()=>{At.base=null});function bc(){let i=Math.floor(Rt/60)+"\u2032 "+String(Math.floor(Rt%60)).padStart(2,"0")+"\u2033",e=St==="festival"?Lu(Rt)+"\u3000"+i:vr[St];zn("\u590F\u591C\u8BBE\u5B9A",'<p class="section">'+e+'</p><div class="modes">'+Object.entries(vr).map(([t,n])=>'<button data-mode="'+t+'" class="'+(t===St?"chosen":"")+'">'+n+"</button>").join("")+'</div><p class="aside">'+(oe?"\u5207\u6362\u6A21\u5F0F\u4F1A\u9000\u51FA\u540C\u770B\u3002":"\u5341\u4E94\u5206\u949F\u6F14\u51FA\u7ED3\u675F\u540E\uFF0C\u591C\u7A7A\u4F1A\u6062\u590D\u5B81\u9759\u3002\u6DF1\u591C\u966A\u4F34\u4E0D\u8BA1\u5206\u3002")+'</p><div class="modes"><button id="watch">\u4E00\u8D77\u770B\u82B1\u706B</button><button id="locations">'+bt[ie][0]+' \u203A</button></div><div class="row">\u753B\u8D28<select id="quality" aria-label="\u753B\u8D28"><option value="auto">\u81EA\u52A8</option>'+Vv.map((t,n)=>'<option value="'+n+'">'+t+"</option>").join("")+"</select></div>"+["\u80CC\u666F\u97F3\u4E50","\u70DF\u82B1\u97F3\u6548","\u73AF\u5883\u97F3"].map((t,n)=>'<label class="row">'+t+'<input data-bus="'+n+'" type="range" min="0" max="100" value="'+Math.round(qi[n]*100)+'"></label>').join("")+'<div class="modes"><button id="switchAudio">'+(Yt?"\u9759\u97F3":"\u5F00\u542F\u58F0\u97F3")+'</button><button id="instructions">\u64CD\u4F5C\u8BF4\u660E</button></div>'+(window.DeviceOrientationEvent&&navigator.maxTouchPoints?'<button class="wide" id="tilt">'+(At.active?"\u5173\u95ED":"\u5F00\u542F")+"\u9640\u87BA\u4EEA</button>":"")),j("quality").value=Xi,j("quality").onchange=t=>{Xi=t.target.value,bi=1,_r(),fu()},j("watch").onclick=Mc,j("instructions").onclick=rf,j("locations").onclick=()=>{if(Os){of();return}zn("\u9009\u62E9\u89C2\u666F\u70B9",'<div class="modes">'+bt.map((t,n)=>'<button data-view="'+n+'">'+t[0]+"</button>").join("")+"</div>");for(let t of document.querySelectorAll("[data-view]"))t.onclick=()=>{mt.close(),dn(+t.dataset.view)}},j("tilt")&&(j("tilt").onclick=Dx),j("switchAudio").onclick=()=>{gr(),bc()};for(let t of document.querySelectorAll("[data-bus]"))t.oninput=()=>{qi[+t.dataset.bus]=+t.value/100,Yt||(gr(),j("switchAudio").textContent="\u9759\u97F3"),Sr(),fu()};for(let t of document.querySelectorAll("[data-mode]"))t.onclick=()=>{Va(),mt.close();let n=t.dataset.mode;ac(n,n==="free"?1.495:0),n==="night"&&!Yt&&gr()}}function Ux(){let i=new gt(new Jn(38,11),tn(`
 varying vec2 p;
 void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,`
 varying vec2 p;uniform float time;
 void main(){
  float a=abs(mod(p.x+time*7.14,37.)-18.5);
  float b=abs(mod(p.x+time*11.16,3.1)-1.55);
  float truss=(1.-smoothstep(.034,.134,a))*.73;
  float side=(1.-smoothstep(-2.04,-1.99,p.y))*(.31+.36*step(b,.051));
  float warm=exp(-abs(p.y-3.2-.04*p.x)*10.-abs(abs(p.x)-4.8)*.45);
  vec3 v=mix(vec3(.035,.061,.092),vec3(.97,.64,.35),warm);
  gl_FragColor=vec4(v,truss+side+warm*.27);
 }`,{},{transparent:!0,depthWrite:!1}));i.position.z=-6.8,i.renderOrder=9,Ln[6].add(i)}Ux();var Zi=zt.domElement,mt=j("panel"),Nx=j("content"),Zu=()=>{let[i,e]=[...On.values()];return Math.hypot(i.x-e.x,i.y-e.y)},$u=()=>{let[i,e]=[...On.values()];return{x:(i.x+e.x)/2,y:(i.y+e.y)/2}};Zi.onpointerdown=i=>{let e=pc;pc=!1,Zi.setPointerCapture(i.pointerId),On.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ot={x:i.clientX,y:i.clientY,moved:e},On.size>1&&(oc=Zu(),Ot.moved=!0,Ot.mid=$u())};Zi.onpointermove=i=>{if(!Ot||!On.has(i.pointerId))return;if(On.set(i.pointerId,{x:i.clientX,y:i.clientY}),On.size>1){let n=Zu(),s=$u();if(Ot.mid){let r=(Ot.mid.x-s.x)*.108,o=(s.y-Ot.mid.y)*.108,a=In-bt[ie][4]+Ds();wi.x+=(r*Math.cos(a)-o*Math.sin(a))*.185,wi.z-=(r*Math.sin(a)+o*Math.cos(a))*.185}Yi=Ke(Yi+(oc-n)*.135,14,76),oc=n,Ot.mid=s;return}let e=i.clientX-Ot.x,t=i.clientY-Ot.y;(Math.abs(e)+Math.abs(t)>2||Ot.moved)&&(In+=e*Ae.fov*.017/innerHeight,ni+=t*Ae.fov*.017/innerHeight,Ot={x:i.clientX,y:i.clientY,moved:!0})};Zi.onpointerup=Zi.onpointercancel=i=>{if(On.delete(i.pointerId),Ot&&!Ot.moved&&i.type==="pointerup"&&Ju(),On.size===1){Ot={...[...On.values()][0],moved:!0};return}Ot=null};Zi.onwheel=i=>{Yi=Ke(Yi+Math.sign(i.deltaY)*3.7,24,70)};function Ju(){Fs(),document.body.classList.toggle("hidden")}async function Ku(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ri("\u8F7B\u70B9\u753B\u9762\u53EF\u9690\u85CF\u754C\u9762\uFF0C\u6A2A\u5C4F\u89C6\u91CE\u66F4\u5BBD")}}var Rn={},Qn=null,jl=!1,fc;function Fx(){return new Promise(i=>{try{let e=indexedDB.open("sumida-photos",1);e.onupgradeneeded=()=>e.result.createObjectStore("shots"),e.onerror=e.onblocked=()=>i(),e.onsuccess=()=>{fc=e.result;let t=fc.transaction("shots");for(let n=0;n<si.length;n++){let s=t.objectStore("shots").get(n);s.onsuccess=()=>{s.result&&(Rn[n]=s.result)}}t.oncomplete=t.onabort=i}}catch{i()}})}var Ox=["#ffbf57","#ff5976","#63d4ff","#ce82ff","#8fffd0","#ffdf94","#fb8388"];function ju(){j("score").textContent=Object.keys(Rn).length+" / "+si.length,[...j("meter").children].forEach((i,e)=>i.style.background=Rn[e]?Ox[e]:"")}function zx(){let i=zt.capabilities.maxTextureSize>=2048?1920:1280,e=Ae.aspect,t=e>=1?i:Math.round(i*e),n=e>=1?Math.round(i/e):i,s={main:Gt,refl:ei,levels:Mi,res:ke.res.value.clone()},r=new cn(t,n,{depthBuffer:!1}),o=new Uint8Array(t*n*4);function a(){ke.res.value.set(Gt.width,Gt.height),Na.material.uniforms.map.value=ei.texture,nc.uniforms.img.value=Gt.texture,Mi.forEach(([p,g],v)=>nc.uniforms["b"+v].value=g.texture)}function l(){zt.setRenderTarget(null),Gt.dispose(),ei.dispose(),r.dispose(),Mi.forEach(([p,g])=>{p.dispose(),g.dispose()}),Gt=s.main,ei=s.refl,Mi=s.levels,a()}try{Gt=Si(),ei=Si(),Gt.setSize(t,n),ei.setSize(Math.ceil(t*.5),Math.ceil(n*.5)),Mi=s.levels.map(([,,p])=>{let g=Si(),v=Si();for(let m of[g,v])m.depthBuffer=!1,m.setSize(Math.ceil(t/p),Math.ceil(n/p));return[g,v,p]}),a(),zs(r),zt.readRenderTargetPixels(r,0,0,t,n,o)}finally{l()}let c=document.createElement("canvas");c.width=t,c.height=n;let u=c.getContext("2d"),f=u.createImageData(t,n),h=t*4;for(let p=0;p<n;p++)f.data.set(o.subarray((n-p-1)*h,(n-p)*h),p*h);return u.putImageData(f,0,0),c.toDataURL("image/jpeg",.957)}function Qu(i){if(/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1){Ha(i),dc("\u957F\u6309\u4E0A\u65B9\u7167\u7247\uFF0C\u9009\u62E9\u5B58\u50A8\u5230\u76F8\u518C");return}let e=document.createElement("a");e.download="\u9685\u7530\u5DDD-"+i.name+"-"+Date.now()+".jpg",e.href=i.url,e.click()}async function ef(i){try{let e=Uint8Array.from(atob(i.url.split(",")[1]),n=>n.charCodeAt(0)),t=new File([e],"\u9685\u7530\u5DDD-"+i.name+".jpg",{type:"image/jpeg"});if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t],title:"\u9685\u7530\u5DDD \xB7 "+i.name});return}if(navigator.clipboard?.write&&window.ClipboardItem){let n=await createImageBitmap(t),s=document.createElement("canvas");s.width=n.width,s.height=n.height,s.getContext("2d").drawImage(n,0,0),n.close(),await navigator.clipboard.write([new ClipboardItem({"image/png":await new Promise(r=>s.toBlob(r))})]),dc("\u56FE\u7247\u5DF2\u590D\u5236\uFF0C\u53EF\u4EE5\u7C98\u8D34\u5206\u4EAB");return}}catch(e){if(e.name==="AbortError")return}Ha(i),dc("\u957F\u6309\u7167\u7247\u4FDD\u5B58\uFF0C\u518D\u4ECE\u76F8\u518C\u5206\u4EAB")}function dc(i){mt.open&&j("feedback")?j("feedback").textContent=i:ri(i)}function tf(i){return i.quiet?"\u4ECA\u591C\u306F\u3001\u3082\u3046\u5C11\u3057\u3060\u3051\u3053\u3053\u306B\u3044\u3088\u3046\u3002":i.parts?["\u6784\u56FE","\u65F6\u673A","\u5B8C\u6574\u5EA6"].map((e,t)=>e+" "+i.parts[t]+"/"+[35,40,25][t]).join("\u3000"):"\u7B49\u5F85\u82B1\u706B\u5C55\u5F00\uFF0C\u8BA9\u6574\u6735\u82B1\u8FDB\u5165\u753B\u9762"}var Ba;function Fs(){clearTimeout(Ba),j("result").classList.remove("revealed")}function nf(){clearTimeout(Ba),Ba=setTimeout(Fs,6800)}function Ql(i,e){j("thumb").src=i.url,j("title").textContent=i.name,j("badge").textContent=e,j("grade").textContent=i.score?i.score+" \u5206":"",j("parts").textContent=tf(i),j("inspect").onclick=j("thumbBtn").onclick=()=>Ha(i),j("download").onclick=()=>Qu(i),j("share").onclick=()=>ef(i),j("result").classList.toggle("new",e==="\u65B0\u6536\u5F55"||e==="\u4E03\u6B3E\u96C6\u9F50"),j("result").classList.add("revealed"),nf()}j("result").onmouseenter=()=>clearTimeout(Ba);j("result").onmouseleave=nf;j("dismiss").onclick=Fs;function sf(){if(jl||mt.open)return;jl=!0,setTimeout(()=>jl=!1,460);let i;for(let t of pn){let n=t.age.value;if(n<.32||n>(t.k===0?2.94:2.04))continue;let s=t.points.position.clone().project(Ae),r=px(t,n),o=Math.max(Math.abs(s.x)+r/Ae.aspect,Math.abs(s.y)+r);if(s.z>1||o>1.23||Math.abs(s.x)>.92||Math.abs(s.y)>.92)continue;let a=[Math.round(35*Ke(1-.57*Math.hypot(s.x,s.y),0,1)),Math.round(40*Ke(1-.71*Math.abs(n-(t.k===0?1.54:1.1)),0,1)),Math.round(25*Ke(1-2.1*Math.max(0,o-.92),0,1))],l=a.reduce((u,f)=>u+f,0),c=l+t.lead.value*29+(Rn[t.k]?0:120);(!i||c>i.priority)&&(i={score:l,priority:c,k:t.k,parts:a})}j("flash").animate([{opacity:0},{opacity:.32,offset:.35},{opacity:0}],{duration:165}),Yt&&yx(Ie.currentTime,.105,4100,1210,.058,0);let e;try{e=zx()}catch(t){console.warn("Photo fallback",t),zs(),e=Zi.toDataURL("image/jpeg",.94)}if(St==="night"){Qn={url:e,name:bt[ie][0],score:null,quiet:!0,when:Date.now()},Ql(Qn,"\u590F\u591C\u7559\u5F71");return}if(i){let{score:t,k:n,parts:s}=i,r=!Rn[n],o=r||Rn[n].score<t;if(Qn={url:e,score:t,parts:s,name:si[n][0],k:n,when:Date.now(),venue:bt[ie][0]},o){Rn[n]=Qn,ju();try{fc?.transaction("shots","readwrite").objectStore("shots").put(Qn,n)}catch{}}Ql(Qn,r?Object.keys(Rn).length===si.length?"\u4E03\u6B3E\u96C6\u9F50":"\u65B0\u6536\u5F55":o?"\u5237\u65B0\u6700\u4F73":"\u5DF2\u62CD\u6444")}else Qn={url:e,name:bt[ie][0],score:null},Ql(Qn,"\u672A\u6536\u5F55")}function Ha(i){zn(i.name+(i.score?"\u3000"+i.score+" \u5206":""),'<img id="large" alt="\u82B1\u706B\u7167\u7247"><div id="feedback"></div><div class="pair"><button id="back">\u56FE\u9274</button><button id="send">\u5206\u4EAB</button><button id="save">\u4FDD\u5B58\u7167\u7247</button></div>'),j("large").src=i.url,j("feedback").textContent=tf(i);let e=i.k??si.findIndex(t=>t[0]===i.name);if(e>=0&&du[e]){let[t,n,s]=du[e];j("feedback").textContent+=`
`+t+" \xB7 "+n+"\u3000"+s}i.when&&(j("feedback").textContent+=`
`+(i.venue||"")+"\u3000"+new Date(i.when).toLocaleString("zh-CN")),i.quiet&&(j("back").hidden=!0),j("back").onclick=Sc,j("save").onclick=()=>Qu(i),j("send").onclick=()=>ef(i)}function zn(i,e){Fs(),It.clear(),Nx.innerHTML="<h2>"+i+"</h2>"+e,mt.open||mt.showModal(),mt.scrollTop=0}function rf(){zn("\u82B1\u706B\u6444\u5F71","<p>\u5C06\u6574\u6735\u82B1\u706B\u7559\u5728\u753B\u9762\u91CC\uFF0C\u7B49\u5B83\u76DB\u5F00\u65F6\u62CD\u7167\u3002\u6BCF\u79CD\u82B1\u706B\u4FDD\u7559\u6700\u9AD8\u5206\uFF0C\u96C6\u9F50\u4E03\u79CD\u5B8C\u6210\u6311\u6218\u3002</p>"+[["\u5355\u6307\u62D6\u52A8","\u73AF\u987E\u56DB\u5468"],["\u53CC\u6307\u634F\u5408\u6216\u5E73\u79FB","\u53D8\u7126\u6216\u79FB\u52A8\u89C6\u70B9"],["\u8F7B\u70B9\u591C\u7A7A","\u9690\u85CF\u6216\u663E\u793A\u754C\u9762"],["\u8F7B\u70B9\u673A\u4F4D\u540D\u79F0","\u5207\u6362\u89C2\u666F\u70B9"],["\u70B9\u6309\u53F3\u4E0A\u89D2\u56DE\u8F6C\u56FE\u6807","\u6062\u590D\u6784\u56FE"]].map(([i,e])=>'<div class="row"><span>'+i+"</span><span>"+e+"</span></div>").join("")+'<p>\u6784\u56FE 35 \u5206\uFF0C\u65F6\u673A 40 \u5206\uFF0C\u5B8C\u6574\u5EA6 25 \u5206\u3002\u7167\u7247\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u8BBE\u5907\u7684\u6D4F\u89C8\u5668\u91CC\uFF0C\u91CD\u8981\u7167\u7247\u8BF7\u53E6\u5B58\u5230\u76F8\u518C\u3002</p><button id="how" class="wide">\u79BB\u7EBF\u6E38\u73A9\u4E0E\u5B89\u88C5</button>'),j("how").onclick=lf}function Sc(){let i=Object.values(Rn).reduce((t,n)=>t+n.score,0);zn("\u82B1\u706B\u56FE\u9274",`<small>HANABI\u3000\uFF0F\u3000${i} PTS</small><p>${Object.keys(Rn).length===si.length?"\u4E03\u6B3E\u82B1\u706B\u5DF2\u96C6\u9F50\u3002\u53EF\u4EE5\u7EE7\u7EED\u6311\u6218\u66F4\u9AD8\u5206\u3002":"\u5728\u76DB\u653E\u65F6\u62CD\u4E0B\u4E03\u6B3E\u82B1\u706B\u3002\u6BCF\u6B3E\u4FDD\u7559\u6700\u9AD8\u5206\uFF0C\u70B9\u51FB\u7167\u7247\u5373\u53EF\u4FDD\u5B58\u3002"}</p><div id="gallery"></div><p style="font-size:12px;margin:0">\u6700\u8FD1\u4E00\u5F20\u7167\u7247\u4F1A\u5728\u4E0B\u6B21\u62CD\u6444\u65F6\u66FF\u6362\u3002\u8BF7\u53CA\u65F6\u4E0B\u8F7D\u559C\u6B22\u7684\u7167\u7247\u3002</p>`);let e=[...si.map(([t],n)=>[t,Rn[n]]),["\u6700\u8FD1\u62CD\u6444",Qn]];for(let[t,n]of e){let s=document.createElement("button");s.className="card",s.innerHTML=(n?'<img alt="\u82B1\u706B\u7167\u7247">':'<div class="empty">\u2727</div>')+"<div>"+t+(n?.score?"\u3000"+n.score+" \u5206":"")+"</div>",n?(s.firstChild.src=n.url,s.onclick=()=>Ha(n)):s.disabled=!0,j("gallery").append(s)}}j("close").onclick=()=>mt.close();mt.onclick=i=>{i.target===mt&&!mt.matches(":hover")&&mt.close()};j("sound").onclick=gr;j("full").onclick=Ku;j("spots").onclick=of;j("album").onclick=Sc;j("help").onclick=bc;j("shutter").onclick=sf;window.addEventListener("keydown",i=>{if(mt.open){(i.code==="KeyG"||i.code==="Slash")&&mt.close();return}if(i.ctrlKey||i.metaKey||i.altKey||((i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault(),i.repeat))return;It.add(i.code);let e=+i.key;e>=1&&e<=7&&dn(e-1),{KeyH:Ju,KeyQ:()=>dn(ie-1),KeyE:()=>dn(ie+1),KeyR:()=>dn(ie),KeyG:()=>{St!=="night"&&Sc()},KeyM:gr,KeyF:Ku,Space:sf,Slash:rf,Escape:()=>document.body.classList.remove("hidden")}[i.code]?.()});j("reset").onclick=()=>dn(ie);var pc=!1;window.addEventListener("pointerdown",()=>{pc=document.body.classList.contains("idle")},!0);var La,af=!1,dr=j("state");document.fullscreenEnabled||(j("full").hidden=!0);function of(){zn("\u9009\u62E9\u89C2\u666F\u70B9",'<div class="spots">'+bt.map(([i],e)=>'<button class="spot '+(e===ie?"chosen":"")+'"><span>'+i+"</span><small>"+["\u5824\u5CB8\u706F\u7B3C","\u968F\u6CE2\u8F7B\u6643","\u77F3\u67F1\u4E0E\u62F1\u6865","\u843D\u5730\u7A97\u4E0E\u591C\u666F","\u5C4B\u9876\u665A\u98CE","\u866B\u9E23\u4E0E\u590F\u8349","\u672B\u73ED\u7535\u8F66"][e]+"</small></button>").join("")+"</div>"),document.querySelectorAll(".spot").forEach((i,e)=>i.onclick=()=>{mt.close(),dn(e)})}function lf(){let i=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;zn("\u79BB\u7EBF\u6E38\u73A9","<p>"+(af?"\u6E38\u620F\u5DF2\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002\u53EF\u4EE5\u65AD\u7F51\u540E\u91CD\u65B0\u6253\u5F00\u3002":ec?"\u8BF7\u4FDD\u6301\u8054\u7F51\uFF0C\u7B49\u5F85\u300C\u79BB\u7EBF\u5C31\u7EEA\u300D\u3002\u5982\u679C\u4E00\u76F4\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u4E2D\u91CD\u65B0\u6253\u5F00\u3002":"\u8FD9\u662F\u5355\u6587\u4EF6\u7248\u3002\u4FDD\u7559\u672C\u6587\u4EF6\u5373\u53EF\u518D\u6B21\u6253\u5F00\u3002")+"</p>"+(ec?'<div class="row">iPhone</div><p>\u7528 Safari \u6253\u5F00\uFF0C\u70B9\u5206\u4EAB\uFF0C\u9009\u62E9\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u3002</p><div class="row">\u5B89\u5353</div><p>\u7528 Chrome \u6253\u5F00\uFF0C\u5728\u83DC\u5355\u4E2D\u9009\u62E9\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u6216\u300C\u5B89\u88C5\u5E94\u7528\u300D\u3002</p><p>\u4ECE\u4E3B\u5C4F\u5E55\u9996\u6B21\u542F\u52A8\u65F6\u8BF7\u8054\u7F51\uFF0C\u7B49\u753B\u9762\u663E\u793A\u300C\u79BB\u7EBF\u5C31\u7EEA\u300D\u518D\u65AD\u7F51\u3002\u6E05\u9664\u7F51\u7AD9\u6570\u636E\u4F1A\u6E05\u7A7A\u79BB\u7EBF\u5185\u5BB9\u548C\u56FE\u9274\u3002</p>':"")+(La?'<button class="wide" id="installNow">\u5B89\u88C5\u5230\u672C\u673A</button>':"")),j("installNow")&&(j("installNow").onclick=async()=>{let t=La;La=null,mt.close(),t&&await t.prompt()})}window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),La=i});j("offline").onclick=lf;async function Bx(){if(!ec){dr.textContent="\u5355\u6587\u4EF6\u7248";return}if(!("serviceWorker"in navigator)){dr.textContent="\u5728\u7EBF\u6E38\u73A9";return}dr.textContent="\u6B63\u5728\u7F13\u5B58";try{await navigator.serviceWorker.register("./sw.js",{scope:"./"}),await navigator.serviceWorker.ready,af=!0,dr.textContent="\u79BB\u7EBF\u5C31\u7EEA",j("offline").classList.add("ready"),j("offline").querySelector("path").setAttribute("d","M5 12l4 4L19 6")}catch{dr.textContent="\u5728\u7EBF\u6E38\u73A9"}}var Iu;function Bs(){document.body.classList.remove("idle"),clearTimeout(Iu),mt.open||(Iu=setTimeout(()=>document.body.classList.add("idle"),St==="night"?3150:8200))}for(let i of["pointermove","pointerdown","keydown","wheel"])window.addEventListener(i,Bs,{passive:!0});mt.addEventListener("close",Bs);Bs();window.onblur=()=>It.clear();document.addEventListener("pointerdown",()=>{Yt&&Ie?.state==="suspended"&&Ie.resume()});document.onvisibilitychange=()=>{Da=0,Ie&&(document.hidden?Ie.suspend():Yt&&Ie.resume())};var Da=0,pr=0,Ca=0;function cf(i){requestAnimationFrame(cf);let e=Da?(i-Da)*.001:0;if(Da=i,document.hidden||mt.open&&!oe)return;let t=Math.min(.095,e);Gu(t),vc(Math.min(e,.55)),zs(),Ca+=e,pr++,pr>70&&(Xi==="auto"&&(pr/Ca<57?(mr>0?mr--:bi=Math.max(.66,bi*.87),_r()):pr/Ca>79&&(bi<.97?bi=Math.min(1,bi*1.08):mr<(Os?2:3)&&mr++,_r())),pr=0,Ca=0)}async function kx(){await Promise.all([qv(),Fx()]),ju(),Bx(),dn(0,!0),vc(0,!0),zs(),window.done=!0,Bs(),Ix(),j("loading").remove(),requestAnimationFrame(cf)}kx().catch(i=>{console.error(i),j("loading").textContent="\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u8054\u7F51\u540E\u7528 Safari \u6216 Chrome \u5237\u65B0\u9875\u9762\u3002"});})();
