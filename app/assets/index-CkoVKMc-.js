(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lc="170",fp=0,Au=1,pp=2,xd=1,mp=2,Vn=3,gi=0,Ze=1,vn=2,Wn=0,Ps=1,ke=2,Cu=3,Ru=4,gp=5,Fi=100,vp=101,_p=102,xp=103,Mp=104,yp=200,Sp=201,wp=202,bp=203,Ml=204,yl=205,Ep=206,Tp=207,Ap=208,Cp=209,Rp=210,Lp=211,Pp=212,Dp=213,Ip=214,Sl=0,wl=1,bl=2,Bs=3,El=4,Tl=5,Al=6,Cl=7,Md=0,Up=1,Fp=2,Xn=0,yd=1,Sd=2,wd=3,bd=4,Np=5,Ed=6,Td=7,Ad=300,zs=301,Hs=302,Rl=303,Ll=304,go=306,Pl=1e3,zi=1001,Dl=1002,Je=1003,Op=1004,oa=1005,An=1006,Fo=1007,di=1008,Zn=1009,Cd=1010,Rd=1011,kr=1012,Pc=1013,Hi=1014,xn=1015,$n=1016,Dc=1017,Ic=1018,Vs=1020,Ld=35902,Pd=1021,Dd=1022,un=1023,Id=1024,Ud=1025,Ds=1026,Gs=1027,Uc=1028,Fc=1029,Fd=1030,Nc=1031,Oc=1033,Va=33776,Ga=33777,Wa=33778,Xa=33779,Il=35840,Ul=35841,Fl=35842,Nl=35843,Ol=36196,kl=37492,Bl=37496,zl=37808,Hl=37809,Vl=37810,Gl=37811,Wl=37812,Xl=37813,$l=37814,ql=37815,Yl=37816,jl=37817,Kl=37818,Zl=37819,Jl=37820,Ql=37821,$a=36492,tc=36494,ec=36495,Nd=36283,nc=36284,ic=36285,sc=36286,kp=3200,Bp=3201,zp=0,Hp=1,hi="",sn="srgb",Qs="srgb-linear",vo="linear",ee="srgb",Ji=7680,Lu=519,Vp=512,Gp=513,Wp=514,Od=515,Xp=516,$p=517,qp=518,Yp=519,rc=35044,Pu=35048,Du="300 es",Gn=2e3,to=2001;class tr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Iu=1234567;const Lr=Math.PI/180,Br=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function kc(i,t){return(i%t+t)%t}function jp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kp(i,t,e){return i!==t?(e-i)/(t-i):0}function Pr(i,t,e){return(1-e)*i+e*t}function Zp(i,t,e,n){return Pr(i,t,1-Math.exp(-e*n))}function Jp(i,t=1){return t-Math.abs(kc(i,t*2)-t)}function Qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function em(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nm(i,t){return i+Math.random()*(t-i)}function im(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(Iu=i);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rm(i){return i*Lr}function am(i){return i*Br}function om(i){return(i&i-1)===0&&i!==0}function lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function um(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const be={DEG2RAD:Lr,RAD2DEG:Br,generateUUID:qn,clamp:We,euclideanModulo:kc,mapLinear:jp,inverseLerp:Kp,lerp:Pr,damp:Zp,pingpong:Jp,smoothstep:Qp,smootherstep:tm,randInt:em,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:rm,radToDeg:am,isPowerOfTwo:om,ceilPowerOfTwo:lm,floorPowerOfTwo:cm,setQuaternionFromProperEuler:um,normalize:ne,denormalize:_n};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,r,a,o,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],v=n[8],g=s[0],p=s[3],u=s[6],E=s[1],_=s[4],S=s[7],I=s[2],R=s[5],A=s[8];return r[0]=a*g+o*E+l*I,r[3]=a*p+o*_+l*R,r[6]=a*u+o*S+l*A,r[1]=c*g+h*E+f*I,r[4]=c*p+h*_+f*R,r[7]=c*u+h*S+f*A,r[2]=d*g+m*E+v*I,r[5]=d*p+m*_+v*R,r[8]=d*u+m*S+v*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,m=c*r-a*l,v=e*f+n*d+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const No=new Ht;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hm(){const i=eo("canvas");return i.style.display="block",i}const Uu={};function Tr(i){i in Uu||(Uu[i]=!0,console.warn(i))}function dm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function fm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pm(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Fu=[.64,.33,.3,.6,.15,.06],Nu=[.2126,.7152,.0722],Ou=[.3127,.329],ku=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Qs]:{primaries:Fu,whitePoint:Ou,transfer:vo,toXYZ:ku,fromXYZ:Bu,luminanceCoefficients:Nu,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:Fu,whitePoint:Ou,transfer:ee,toXYZ:ku,fromXYZ:Bu,luminanceCoefficients:Nu,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});let Qi;class mm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=eo("canvas")),Qi.width=t.width,Qi.height=t.height;const n=Qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=eo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gm=0;class Bd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vm=0;class Be extends tr{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=zi,s=zi,r=An,a=di,o=un,l=Zn,c=Be.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=qn(),this.name="",this.source=new Bd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pl:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pl:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Ad;Be.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],v=l[9],g=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,S=(m+1)/2,I=(u+1)/2,R=(h+d)/4,A=(f+g)/4,L=(v+p)/4;return _>S&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=A/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=L/r),this.set(n,s,r,e),this}let E=Math.sqrt((p-v)*(p-v)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(p-v)/E,this.y=(f-g)/E,this.z=(d-h)/E,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _m extends tr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Bd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends _m{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zd extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xm extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const d=r[a+0],m=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=v,t[e+3]=g;return}if(f!==g||l!==d||c!==m||h!==v){let p=1-o;const u=l*d+c*m+h*v+f*g,E=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const I=Math.sqrt(_),R=Math.atan2(I,u*E);p=Math.sin(p*R)/I,o=Math.sin(o*R)/I}const S=o*E;if(l=l*p+d*S,c=c*p+m*S,h=h*p+v*S,f=f*p+g*S,p===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+h*f+l*m-c*d,t[e+1]=l*v+h*d+c*f-o*m,t[e+2]=c*v+h*m+o*d-l*f,t[e+3]=h*v-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*m*v,this._y=c*m*f-d*h*v,this._z=c*h*v+d*m*f,this._w=c*h*f-d*m*v;break;case"YXZ":this._x=d*h*f+c*m*v,this._y=c*m*f-d*h*v,this._z=c*h*v-d*m*f,this._w=c*h*f+d*m*v;break;case"ZXY":this._x=d*h*f-c*m*v,this._y=c*m*f+d*h*v,this._z=c*h*v+d*m*f,this._w=c*h*f-d*m*v;break;case"ZYX":this._x=d*h*f-c*m*v,this._y=c*m*f+d*h*v,this._z=c*h*v-d*m*f,this._w=c*h*f+d*m*v;break;case"YZX":this._x=d*h*f+c*m*v,this._y=c*m*f+d*h*v,this._z=c*h*v-d*m*f,this._w=c*h*f-d*m*v;break;case"XZY":this._x=d*h*f-c*m*v,this._y=c*m*f-d*h*v,this._z=c*h*v+d*m*f,this._w=c*h*f+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new N,zu=new Zr;class $i{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),ca.subVectors(this.max,hr),ts.subVectors(t.a,hr),es.subVectors(t.b,hr),ns.subVectors(t.c,hr),ii.subVectors(es,ts),si.subVectors(ns,es),yi.subVectors(ts,ns);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-yi.z,yi.y,ii.z,0,-ii.x,si.z,0,-si.x,yi.z,0,-yi.x,-ii.y,ii.x,0,-si.y,si.x,0,-yi.y,yi.x,0];return!Bo(e,ts,es,ns,ca)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,ts,es,ns,ca))?!1:(ua.crossVectors(ii,si),e=[ua.x,ua.y,ua.z],Bo(e,ts,es,ns,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new N,new N,new N,new N,new N,new N,new N,new N],fn=new N,la=new $i,ts=new N,es=new N,ns=new N,ii=new N,si=new N,yi=new N,hr=new N,ca=new N,ua=new N,Si=new N;function Bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Mm=new $i,dr=new N,zo=new N;class qi{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);const e=dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(zo)),this.expandByPoint(dr.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new N,Ho=new N,ha=new N,ri=new N,Vo=new N,da=new N,Go=new N;class Bc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ho.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(Ho);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=ri.dot(this.direction),l=-ri.dot(ha),c=ri.lengthSq(),h=Math.abs(1-a*a);let f,d,m,v;if(h>0)if(f=a*l-o,d=a*o-l,v=r*h,f>=0)if(d>=-v)if(d<=v){const g=1/h;f*=g,d*=g,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ho).addScaledVector(ha,d),m}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Vo.subVectors(e,t),da.subVectors(n,t),Go.crossVectors(Vo,da);let a=this.direction.dot(Go),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,t);const l=o*this.direction.dot(da.crossVectors(ri,da));if(l<0)return null;const c=o*this.direction.dot(Vo.cross(ri));if(c<0||l+c>a)return null;const h=-o*ri.dot(Go);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,c,h,f,d,m,v,g,p){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,m,v,g,p)}set(t,e,n,s,r,a,o,l,c,h,f,d,m,v,g,p){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=v,u[11]=g,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*h,m=a*f,v=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,m=l*f,v=c*h,g=c*f;e[0]=d+g*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-v,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,m=l*f,v=c*h,g=c*f;e[0]=d-g*o,e[4]=-a*f,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,m=a*f,v=o*h,g=o*f;e[0]=l*h,e[4]=v*c-m,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-d*f,e[8]=v*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+v,e[10]=d-g*f}else if(t.order==="XZY"){const d=a*l,m=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+g,e[5]=a*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=o*h,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,Sm)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(n,en),ai.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(n,en)),ai.normalize(),fa.crossVectors(en,ai),s[0]=ai.x,s[4]=fa.x,s[8]=en.x,s[1]=ai.y,s[5]=fa.y,s[9]=en.y,s[2]=ai.z,s[6]=fa.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],v=n[2],g=n[6],p=n[10],u=n[14],E=n[3],_=n[7],S=n[11],I=n[15],R=s[0],A=s[4],L=s[8],y=s[12],M=s[1],P=s[5],W=s[9],B=s[13],V=s[2],z=s[6],G=s[10],j=s[14],D=s[3],Z=s[7],ct=s[11],ft=s[15];return r[0]=a*R+o*M+l*V+c*D,r[4]=a*A+o*P+l*z+c*Z,r[8]=a*L+o*W+l*G+c*ct,r[12]=a*y+o*B+l*j+c*ft,r[1]=h*R+f*M+d*V+m*D,r[5]=h*A+f*P+d*z+m*Z,r[9]=h*L+f*W+d*G+m*ct,r[13]=h*y+f*B+d*j+m*ft,r[2]=v*R+g*M+p*V+u*D,r[6]=v*A+g*P+p*z+u*Z,r[10]=v*L+g*W+p*G+u*ct,r[14]=v*y+g*B+p*j+u*ft,r[3]=E*R+_*M+S*V+I*D,r[7]=E*A+_*P+S*z+I*Z,r[11]=E*L+_*W+S*G+I*ct,r[15]=E*y+_*B+S*j+I*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],m=t[14],v=t[3],g=t[7],p=t[11],u=t[15];return v*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*m-n*l*m)+g*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+e*c*f-e*o*m-r*a*f+n*a*m+r*o*h-n*c*h)+u*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],m=t[11],v=t[12],g=t[13],p=t[14],u=t[15],E=f*p*c-g*d*c+g*l*m-o*p*m-f*l*u+o*d*u,_=v*d*c-h*p*c-v*l*m+a*p*m+h*l*u-a*d*u,S=h*g*c-v*f*c+v*o*m-a*g*m-h*o*u+a*f*u,I=v*f*l-h*g*l-v*o*d+a*g*d+h*o*p-a*f*p,R=e*E+n*_+s*S+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=E*A,t[1]=(g*d*r-f*p*r-g*s*m+n*p*m+f*s*u-n*d*u)*A,t[2]=(o*p*r-g*l*r+g*s*c-n*p*c-o*s*u+n*l*u)*A,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*m-n*l*m)*A,t[4]=_*A,t[5]=(h*p*r-v*d*r+v*s*m-e*p*m-h*s*u+e*d*u)*A,t[6]=(v*l*r-a*p*r-v*s*c+e*p*c+a*s*u-e*l*u)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*A,t[8]=S*A,t[9]=(v*f*r-h*g*r-v*n*m+e*g*m+h*n*u-e*f*u)*A,t[10]=(a*g*r-v*o*r+v*n*c-e*g*c-a*n*u+e*o*u)*A,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*m-e*o*m)*A,t[12]=I*A,t[13]=(h*g*s-v*f*s+v*n*d-e*g*d-h*n*p+e*f*p)*A,t[14]=(v*o*s-a*g*s-v*n*l+e*g*l+a*n*p-e*o*p)*A,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,m=r*h,v=r*f,g=a*h,p=a*f,u=o*f,E=l*c,_=l*h,S=l*f,I=n.x,R=n.y,A=n.z;return s[0]=(1-(g+u))*I,s[1]=(m+S)*I,s[2]=(v-_)*I,s[3]=0,s[4]=(m-S)*R,s[5]=(1-(d+u))*R,s[6]=(p+E)*R,s[7]=0,s[8]=(v+_)*A,s[9]=(p-E)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=is.set(s[0],s[1],s[2]).length();const a=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const c=1/r,h=1/a,f=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Gn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(o===Gn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===to)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*c,m=(n+s)*h;let v,g;if(o===Gn)v=(a+r)*f,g=-2*f;else if(o===to)v=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new N,pn=new le,ym=new N(0,0,0),Sm=new N(1,1,1),ai=new N,fa=new N,en=new N,Hu=new le,Vu=new Zr;class Jn{constructor(t=0,e=0,n=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wm=0;const Gu=new N,ss=new Zr,On=new le,pa=new N,fr=new N,bm=new N,Em=new Zr,Wu=new N(1,0,0),Xu=new N(0,1,0),$u=new N(0,0,1),qu={type:"added"},Tm={type:"removed"},rs={type:"childadded",child:null},Wo={type:"childremoved",child:null};class Xe extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new N,e=new Jn,n=new Zr,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Ht}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(fr,pa,this.up):On.lookAt(pa,fr,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(On),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),rs.child=t,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new N(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new N,kn=new N,Xo=new N,Bn=new N,as=new N,os=new N,Yu=new N,$o=new N,qo=new N,Yo=new N,jo=new ge,Ko=new ge,Zo=new ge;class ln{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),kn.subVectors(n,e),Xo.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(kn),l=mn.dot(Xo),c=kn.dot(kn),h=kn.dot(Xo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return jo.setScalar(0),Ko.setScalar(0),Zo.setScalar(0),jo.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,n),Zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(Ko,r.y),a.addScaledVector(Zo,r.z),a}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),kn.subVectors(t,e),mn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),mn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;as.subVectors(s,n),os.subVectors(r,n),$o.subVectors(t,n);const l=as.dot($o),c=os.dot($o);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);const h=as.dot(qo),f=os.dot(qo);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(as,a);Yo.subVectors(t,r);const m=as.dot(Yo),v=os.dot(Yo);if(v>=0&&m<=v)return e.copy(r);const g=m*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(os,o);const p=h*v-m*f;if(p<=0&&f-h>=0&&m-v>=0)return Yu.subVectors(r,s),o=(f-h)/(f-h+(m-v)),e.copy(s).addScaledVector(Yu,o);const u=1/(p+g+d);return a=g*u,o=d*u,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=kc(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jo(a,r,t+1/3),this.g=Jo(a,r,t),this.b=Jo(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Kt.fromWorkingColorSpace(Fe.copy(this),t),Math.round(We(Fe.r*255,0,255))*65536+Math.round(We(Fe.g*255,0,255))*256+Math.round(We(Fe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=sn){Kt.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(ma);const n=Pr(oi.h,ma.h,e),s=Pr(oi.s,ma.s,e),r=Pr(oi.l,ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Ot;Ot.NAMES=Hd;let Am=0;class er extends tr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=qn(),this.name="",this.blending=Ps,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=yl,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Hc extends er{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new N,ga=new Ct;class $t{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class Vd extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gd extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jn extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cm=0;const on=new le,Qo=new Xe,ls=new N,nn=new $i,pr=new $i,Ce=new N;class Ee extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?Gd:Vd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jn(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(nn.min,pr.min),nn.expandByPoint(Ce),Ce.addVectors(nn.max,pr.max),nn.expandByPoint(Ce)):(nn.expandByPoint(pr.min),nn.expandByPoint(pr.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),Ce.add(ls)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;const c=new N,h=new N,f=new N,d=new Ct,m=new Ct,v=new Ct,g=new N,p=new N;function u(L,y,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,y),v.fromBufferAttribute(r,M),h.sub(c),f.sub(c),m.sub(d),v.sub(d);const P=1/(m.x*v.y-v.x*m.y);isFinite(P)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(P),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(P),o[L].add(g),o[y].add(g),o[M].add(g),l[L].add(p),l[y].add(p),l[M].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,y=E.length;L<y;++L){const M=E[L],P=M.start,W=M.count;for(let B=P,V=P+W;B<V;B+=3)u(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const _=new N,S=new N,I=new N,R=new N;function A(L){I.fromBufferAttribute(s,L),R.copy(I);const y=o[L];_.copy(y),_.sub(I.multiplyScalar(I.dot(y))).normalize(),S.crossVectors(R,y);const P=S.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,y=E.length;L<y;++L){const M=E[L],P=M.start,W=M.count;for(let B=P,V=P+W;B<V;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){const v=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let m=0,v=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*h;for(let u=0;u<h;u++)d[v++]=c[m++]}return new $t(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ju=new le,wi=new Bc,va=new qi,Ku=new N,_a=new N,xa=new N,Ma=new N,tl=new N,ya=new N,Zu=new N,Sa=new N;class Oe extends Xe{constructor(t=new Ee,e=new Hc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(tl.fromBufferAttribute(f,t),a?ya.addScaledVector(tl,h):ya.addScaledVector(tl.sub(e),h))}e.add(ya)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(va.containsPoint(wi.origin)===!1&&(wi.intersectSphere(va,Ku)===null||wi.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&(ju.copy(r).invert(),wi.copy(t.ray).applyMatrix4(ju),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){const p=d[v],u=a[p.materialIndex],E=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=E,I=_;S<I;S+=3){const R=o.getX(S),A=o.getX(S+1),L=o.getX(S+2);s=wa(this,u,t,n,c,h,f,R,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=v,u=g;p<u;p+=3){const E=o.getX(p),_=o.getX(p+1),S=o.getX(p+2);s=wa(this,a,t,n,c,h,f,E,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){const p=d[v],u=a[p.materialIndex],E=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=E,I=_;S<I;S+=3){const R=S,A=S+1,L=S+2;s=wa(this,u,t,n,c,h,f,R,A,L),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=v,u=g;p<u;p+=3){const E=p,_=p+1,S=p+2;s=wa(this,a,t,n,c,h,f,E,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Rm(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function wa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,_a),i.getVertexPosition(l,xa),i.getVertexPosition(c,Ma);const h=Rm(i,t,e,n,_a,xa,Ma,Zu);if(h){const f=new N;ln.getBarycoord(Zu,_a,xa,Ma,f),s&&(h.uv=ln.getInterpolatedAttribute(s,o,l,c,f,new Ct)),r&&(h.uv1=ln.getInterpolatedAttribute(r,o,l,c,f,new Ct)),a&&(h.normal=ln.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};ln.getNormal(_a,xa,Ma,d.normal),h.face=d,h.barycoord=f}return h}class Jr extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jn(c,3)),this.setAttribute("normal",new jn(h,3)),this.setAttribute("uv",new jn(f,2));function v(g,p,u,E,_,S,I,R,A,L,y){const M=S/A,P=I/L,W=S/2,B=I/2,V=R/2,z=A+1,G=L+1;let j=0,D=0;const Z=new N;for(let ct=0;ct<G;ct++){const ft=ct*P-B;for(let Rt=0;Rt<z;Rt++){const Ut=Rt*M-W;Z[g]=Ut*E,Z[p]=ft*_,Z[u]=V,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[p]=0,Z[u]=R>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(Rt/A),f.push(1-ct/L),j+=1}}for(let ct=0;ct<L;ct++)for(let ft=0;ft<A;ft++){const Rt=d+ft+z*ct,Ut=d+ft+z*(ct+1),Y=d+(ft+1)+z*(ct+1),J=d+(ft+1)+z*ct;l.push(Rt,Ut,J),l.push(Ut,Y,J),D+=6}o.addGroup(m,D,y),m+=D,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ws(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=Ws(i[e]);for(const s in n)t[s]=n[s]}return t}function Lm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const zr={clone:Ws,merge:Ve};var Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oe extends er{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xd extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new N,Ju=new Ct,Qu=new Ct;class je extends Xd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,Qu),e.subVectors(Qu,Ju)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cs=-90,us=1;class Im extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(cs,us,t,e);s.layers=this.layers,this.add(s);const r=new je(cs,us,t,e);r.layers=this.layers,this.add(r);const a=new je(cs,us,t,e);a.layers=this.layers,this.add(a);const o=new je(cs,us,t,e);o.layers=this.layers,this.add(o);const l=new je(cs,us,t,e);l.layers=this.layers,this.add(l);const c=new je(cs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class $d extends Be{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Um extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $d(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jr(5,5,5),r=new oe({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Wn});r.uniforms.tEquirect.value=e;const a=new Oe(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=An),new Im(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const el=new N,Fm=new N,Nm=new Ht;class Pi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=el.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nm.getNormalMatrix(t),s=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new qi,ba=new N;class qd{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],u=s[12],E=s[13],_=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,p-m,S-u).normalize(),n[1].setComponents(l+r,d+c,p+m,S+u).normalize(),n[2].setComponents(l+a,d+h,p+v,S+E).normalize(),n[3].setComponents(l-a,d-h,p-v,S-E).normalize(),n[4].setComponents(l-o,d-f,p-g,S-_).normalize(),e===Gn)n[5].setComponents(l+o,d+f,p+g,S+_).normalize();else if(e===to)n[5].setComponents(o,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Om(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<f.length;m++){const v=f[d],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){const g=f[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class nr extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,m=[],v=[],g=[],p=[];for(let u=0;u<h;u++){const E=u*d-a;for(let _=0;_<c;_++){const S=_*f-r;v.push(S,-E,0),g.push(0,0,1),p.push(_/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){const _=E+c*u,S=E+c*(u+1),I=E+1+c*(u+1),R=E+1+c*u;m.push(_,S,R),m.push(S,I,R)}this.setIndex(m),this.setAttribute("position",new jn(v,3)),this.setAttribute("normal",new jn(g,3)),this.setAttribute("uv",new jn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.width,t.height,t.widthSegments,t.heightSegments)}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Ng=`struct PhysicalMaterial {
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
}`,Og=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define MATCAP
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
}`,nv=`#define MATCAP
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
}`,iv=`#define NORMAL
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
}`,sv=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,av=`#define PHONG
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
}`,ov=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,cv=`#define TOON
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
}`,uv=`#define TOON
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
}`,hv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,pv=`uniform vec3 color;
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
}`,mv=`uniform float rotation;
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
}`,gv=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:km,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:Hm,alphatest_fragment:Vm,alphatest_pars_fragment:Gm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:$m,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:jm,bsdfs:Km,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:eg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,cube_uv_reflection_fragment:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:ug,displacementmap_vertex:hg,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:vg,envmap_pars_fragment:_g,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Lg,envmap_vertex:Mg,fog_vertex:yg,fog_pars_vertex:Sg,fog_fragment:wg,fog_pars_fragment:bg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Cg,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Og,lights_fragment_maps:kg,lights_fragment_end:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Gg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:$g,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Kg,morphcolor_vertex:Zg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:t0,normal_fragment_begin:e0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:u0,opaque_fragment:h0,packing:d0,premultiplied_alpha_fragment:f0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:M0,shadowmap_vertex:y0,shadowmask_pars_fragment:S0,skinbase_vertex:w0,skinning_pars_vertex:b0,skinning_vertex:E0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:C0,tonemapping_fragment:R0,tonemapping_pars_fragment:L0,transmission_fragment:P0,transmission_pars_fragment:D0,uv_pars_fragment:I0,uv_pars_vertex:U0,uv_vertex:F0,worldpos_vertex:N0,background_vert:O0,background_frag:k0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:H0,cube_frag:V0,depth_vert:G0,depth_frag:W0,distanceRGBA_vert:X0,distanceRGBA_frag:$0,equirect_vert:q0,equirect_frag:Y0,linedashed_vert:j0,linedashed_frag:K0,meshbasic_vert:Z0,meshbasic_frag:J0,meshlambert_vert:Q0,meshlambert_frag:tv,meshmatcap_vert:ev,meshmatcap_frag:nv,meshnormal_vert:iv,meshnormal_frag:sv,meshphong_vert:rv,meshphong_frag:av,meshphysical_vert:ov,meshphysical_frag:lv,meshtoon_vert:cv,meshtoon_frag:uv,points_vert:hv,points_frag:dv,shadow_vert:fv,shadow_frag:pv,sprite_vert:mv,sprite_frag:gv},dt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Tn={basic:{uniforms:Ve([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ve([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ve([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ve([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ve([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ve([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ve([dt.points,dt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ve([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ve([dt.common,dt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ve([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ve([dt.sprite,dt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ve([dt.common,dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ve([dt.lights,dt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Tn.physical={uniforms:Ve([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Ea={r:0,b:0,g:0},Ei=new Jn,vv=new le;function _v(i,t,e,n,s,r,a){const o=new Ot(0);let l=r===!0?0:1,c,h,f=null,d=0,m=null;function v(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?e:t).get(_)),_}function g(E){let _=!1;const S=v(E);S===null?u(o,l):S&&S.isColor&&(u(S,1),_=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,_){const S=v(_);S&&(S.isCubeTexture||S.mapping===go)?(h===void 0&&(h=new Oe(new Jr(1,1,1),new oe({name:"BackgroundCubeMaterial",uniforms:Ws(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(_.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(Ei)),h.material.toneMapped=Kt.getTransfer(S.colorSpace)!==ee,(f!==S||d!==S.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,d=S.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Oe(new nr(2,2),new oe({name:"BackgroundMaterial",uniforms:Ws(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(S.colorSpace)!==ee,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,_){E.getRGB(Ea,Wd(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(E,_=1){o.set(E),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(o,l)},render:g,addToRenderList:p}}function xv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,P,W,B,V){let z=!1;const G=f(B,W,P);r!==G&&(r=G,c(r.object)),z=m(M,B,W,V),z&&v(M,B,W,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(M,P,W,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,W){const B=W.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let z=V[P.id];z===void 0&&(z={},V[P.id]=z);let G=z[B];return G===void 0&&(G=d(l()),z[B]=G),G}function d(M){const P=[],W=[],B=[];for(let V=0;V<e;V++)P[V]=0,W[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:W,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,P,W,B){const V=r.attributes,z=P.attributes;let G=0;const j=W.getAttributes();for(const D in j)if(j[D].location>=0){const ct=V[D];let ft=z[D];if(ft===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),ct===void 0||ct.attribute!==ft||ft&&ct.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function v(M,P,W,B){const V={},z=P.attributes;let G=0;const j=W.getAttributes();for(const D in j)if(j[D].location>=0){let ct=z[D];ct===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));const ft={};ft.attribute=ct,ct&&ct.data&&(ft.data=ct.data),V[D]=ft,G++}r.attributes=V,r.attributesNum=G,r.index=B}function g(){const M=r.newAttributes;for(let P=0,W=M.length;P<W;P++)M[P]=0}function p(M){u(M,0)}function u(M,P){const W=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;W[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),V[M]!==P&&(i.vertexAttribDivisor(M,P),V[M]=P)}function E(){const M=r.newAttributes,P=r.enabledAttributes;for(let W=0,B=P.length;W<B;W++)P[W]!==M[W]&&(i.disableVertexAttribArray(W),P[W]=0)}function _(M,P,W,B,V,z,G){G===!0?i.vertexAttribIPointer(M,P,W,V,z):i.vertexAttribPointer(M,P,W,B,V,z)}function S(M,P,W,B){g();const V=B.attributes,z=W.getAttributes(),G=P.defaultAttributeValues;for(const j in z){const D=z[j];if(D.location>=0){let Z=V[j];if(Z===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const ct=Z.normalized,ft=Z.itemSize,Rt=t.get(Z);if(Rt===void 0)continue;const Ut=Rt.buffer,Y=Rt.type,J=Rt.bytesPerElement,xt=Y===i.INT||Y===i.UNSIGNED_INT||Z.gpuType===Pc;if(Z.isInterleavedBufferAttribute){const ut=Z.data,At=ut.stride,Tt=Z.offset;if(ut.isInstancedInterleavedBuffer){for(let Ft=0;Ft<D.locationSize;Ft++)u(D.location+Ft,ut.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ft=0;Ft<D.locationSize;Ft++)p(D.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let Ft=0;Ft<D.locationSize;Ft++)_(D.location+Ft,ft/D.locationSize,Y,ct,At*J,(Tt+ft/D.locationSize*Ft)*J,xt)}else{if(Z.isInstancedBufferAttribute){for(let ut=0;ut<D.locationSize;ut++)u(D.location+ut,Z.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ut=0;ut<D.locationSize;ut++)p(D.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let ut=0;ut<D.locationSize;ut++)_(D.location+ut,ft/D.locationSize,Y,ct,ft*J,ft/D.locationSize*ut*J,xt)}}else if(G!==void 0){const ct=G[j];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(D.location,ct);break;case 3:i.vertexAttrib3fv(D.location,ct);break;case 4:i.vertexAttrib4fv(D.location,ct);break;default:i.vertexAttrib1fv(D.location,ct)}}}}E()}function I(){L();for(const M in n){const P=n[M];for(const W in P){const B=P[W];for(const V in B)h(B[V].object),delete B[V];delete P[W]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const W in P){const B=P[W];for(const V in B)h(B[V].object),delete B[V];delete P[W]}delete n[M.id]}function A(M){for(const P in n){const W=n[P];if(W[M.id]===void 0)continue;const B=W[M.id];for(const V in B)h(B[V].object),delete B[V];delete W[M.id]}}function L(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:p,disableUnusedAttributes:E}}function Mv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];e.update(m,n,1)}function l(c,h,f,d){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],h[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*d[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function yv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:I,maxSamples:R}}function Sv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Pi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){const v=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,u=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{const E=r?0:n,_=E*4;let S=u.clippingState||null;l.value=S,S=h(v,d,_,m);for(let I=0;I!==_;++I)S[I]=e[I];u.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,v){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=l.value,v!==!0||p===null){const u=m+g*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<u)&&(p=new Float32Array(u));for(let _=0,S=m;_!==g;++_,S+=4)a.copy(f[_]).applyMatrix4(E,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function wv(i){let t=new WeakMap;function e(a,o){return o===Rl?a.mapping=zs:o===Ll&&(a.mapping=Hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Rl||o===Ll)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Um(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class jd extends Xd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Es=4,th=[.125,.215,.35,.446,.526,.582],Ni=20,nl=new jd,eh=new Ot;let il=null,sl=0,rl=0,al=!1;const Di=(1+Math.sqrt(5))/2,hs=1/Di,nh=[new N(-Di,hs,0),new N(Di,hs,0),new N(-hs,0,Di),new N(hs,0,Di),new N(0,Di,-hs),new N(0,Di,hs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class ih{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=al,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:$n,format:un,colorSpace:Qs,depthBuffer:!1},s=sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(r)),this._blurMaterial=Ev(r,t,e)}return s}_compileMaterial(t){const e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,nl)}_sceneToCubeUV(t,e,n,s){const o=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(eh),h.toneMapping=Xn,h.autoClear=!1;const m=new Hc({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),v=new Oe(new Jr,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(eh),g=!0);for(let u=0;u<6;u++){const E=u%3;E===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):E===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const _=this._cubeSize;Ta(s,E*_,u>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,nl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nh[(s-r-1)%nh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Oe(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ni-1),g=r/v,p=isFinite(r)?1+Math.floor(h*g):Ni;p>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ni}`);const u=[];let E=0;for(let A=0;A<Ni;++A){const L=A/g,y=Math.exp(-L*L/2);u.push(y),A===0?E+=y:A<p&&(E+=2*y)}for(let A=0;A<u.length;A++)u[A]=u[A]/E;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-n;const S=this._sizeLods[s],I=3*S*(s>_-Es?s-_+Es:0),R=4*(this._cubeSize-S);Ta(e,I,R,3*S,2*S),l.setRenderTarget(e),l.render(f,nl)}}function bv(i){const t=[],e=[],n=[];let s=i;const r=i-Es+1+th.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Es?l=th[a-i+Es-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,g=3,p=2,u=1,E=new Float32Array(g*v*m),_=new Float32Array(p*v*m),S=new Float32Array(u*v*m);for(let R=0;R<m;R++){const A=R%3*2/3-1,L=R>2?0:-1,y=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];E.set(y,g*v*R),_.set(d,p*v*R);const M=[R,R,R,R,R,R];S.set(M,u*v*R)}const I=new Ee;I.setAttribute("position",new $t(E,g)),I.setAttribute("uv",new $t(_,p)),I.setAttribute("faceIndex",new $t(S,u)),t.push(I),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sh(i,t,e){const n=new yn(i,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ev(i,t,e){const n=new Float32Array(Ni),s=new N(0,1,0);return new oe({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function rh(){return new oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ah(){return new oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function Tv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Rl||l===Ll,h=l===zs||l===Hs;if(c||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ih(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ih(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Av(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,t,e,n){const s={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let p=0,u=g.length;p<u;p++)t.remove(g[p])}d.removeEventListener("dispose",a),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const v in d)t.update(d[v],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const v in m){const g=m[v];for(let p=0,u=g.length;p<u;p++)t.update(g[p],i.ARRAY_BUFFER)}}function c(f){const d=[],m=f.index,v=f.attributes.position;let g=0;if(m!==null){const E=m.array;g=m.version;for(let _=0,S=E.length;_<S;_+=3){const I=E[_+0],R=E[_+1],A=E[_+2];d.push(I,R,R,A,A,I)}}else if(v!==void 0){const E=v.array;g=v.version;for(let _=0,S=E.length/3-1;_<S;_+=3){const I=_+0,R=_+1,A=_+2;d.push(I,R,R,A,A,I)}}else return;const p=new(kd(d)?Gd:Vd)(d,1);p.version=g;const u=r.get(f);u&&t.remove(u),r.set(f,p)}function h(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Rv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function c(d,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,d*a,v),e.update(m,n,v))}function h(d,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,v);let p=0;for(let u=0;u<v;u++)p+=m[u];e.update(p,n,1)}function f(d,m,v,g){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)c(d[u]/a,m[u],g[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,g,0,v);let u=0;for(let E=0;E<v;E++)u+=m[E]*g[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Lv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pv(i,t,e){const n=new WeakMap,s=new ge;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let S=o.attributes.position.count*_,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const R=new Float32Array(S*I*4*f),A=new zd(R,S,I,f);A.type=xn,A.needsUpdate=!0;const L=_*4;for(let M=0;M<f;M++){const P=p[M],W=u[M],B=E[M],V=S*I*4*M;for(let z=0;z<P.count;z++){const G=z*L;m===!0&&(s.fromBufferAttribute(P,z),R[V+G+0]=s.x,R[V+G+1]=s.y,R[V+G+2]=s.z,R[V+G+3]=0),v===!0&&(s.fromBufferAttribute(W,z),R[V+G+4]=s.x,R[V+G+5]=s.y,R[V+G+6]=s.z,R[V+G+7]=0),g===!0&&(s.fromBufferAttribute(B,z),R[V+G+8]=s.x,R[V+G+9]=s.y,R[V+G+10]=s.z,R[V+G+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:A,size:new Ct(S,I)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Dv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Kd extends Be{constructor(t,e,n,s,r,a,o,l,c,h=Ds){if(h!==Ds&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ds&&(n=Hi),n===void 0&&h===Gs&&(n=Vs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Zd=new Be,oh=new Kd(1,1),Jd=new zd,Qd=new xm,tf=new $d,lh=[],ch=[],uh=new Float32Array(16),hh=new Float32Array(9),dh=new Float32Array(4);function ir(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=lh[s];if(r===void 0&&(r=new Float32Array(s),lh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=ch[t];e===void 0&&(e=new Int32Array(t),ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Iv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Ov(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;dh.set(n),i.uniformMatrix2fv(this.addr,!1,dh),Ae(e,n)}}function kv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),Ae(e,n)}}function Bv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;uh.set(n),i.uniformMatrix4fv(this.addr,!1,uh),Ae(e,n)}}function zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Wv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Yv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(oh.compareFunction=Od,r=oh):r=Zd,e.setTexture2D(t||r,s)}function jv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}function Kv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tf,s)}function Zv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function Jv(i){switch(i){case 5126:return Iv;case 35664:return Uv;case 35665:return Fv;case 35666:return Nv;case 35674:return Ov;case 35675:return kv;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return Hv;case 35668:case 35672:return Vv;case 35669:case 35673:return Gv;case 5125:return Wv;case 36294:return Xv;case 36295:return $v;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Qv(i,t){i.uniform1fv(this.addr,t)}function t_(i,t){const e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function e_(i,t){const e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function n_(i,t){const e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function i_(i,t){const e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s_(i,t){const e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r_(i,t){const e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a_(i,t){i.uniform1iv(this.addr,t)}function o_(i,t){i.uniform2iv(this.addr,t)}function l_(i,t){i.uniform3iv(this.addr,t)}function c_(i,t){i.uniform4iv(this.addr,t)}function u_(i,t){i.uniform1uiv(this.addr,t)}function h_(i,t){i.uniform2uiv(this.addr,t)}function d_(i,t){i.uniform3uiv(this.addr,t)}function f_(i,t){i.uniform4uiv(this.addr,t)}function p_(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Zd,r[a])}function m_(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qd,r[a])}function g_(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tf,r[a])}function v_(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jd,r[a])}function __(i){switch(i){case 5126:return Qv;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return u_;case 36294:return h_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return v_}}class x_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jv(e.type)}}class M_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}}class y_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function fh(i,t){i.seq.push(t),i.map[t.id]=t}function S_(i,t,e){const n=i.name,s=n.length;for(ol.lastIndex=0;;){const r=ol.exec(n),a=ol.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fh(e,c===void 0?new x_(o,i,t):new M_(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new y_(o),fh(e,f)),e=f}}}class qa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);S_(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ph(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const w_=37297;let b_=0;function E_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const mh=new Ht;function T_(i){Kt._getMatrix(mh,Kt.workingColorSpace,i);const t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+E_(i.getShaderSource(t),a)}else return s}function A_(i,t){const e=T_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C_(i,t){let e;switch(t){case yd:e="Linear";break;case Sd:e="Reinhard";break;case wd:e="Cineon";break;case bd:e="ACESFilmic";break;case Ed:e="AgX";break;case Td:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Aa=new N;function R_(){Kt.getLuminanceCoefficients(Aa);const i=Aa.x.toFixed(4),t=Aa.y.toFixed(4),e=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function P_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ar(i){return i!==""}function vh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(I_,F_)}const U_=new Map;function F_(i,t){let e=Wt[t];if(e===void 0){const n=U_.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}const N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(N_,O_)}function O_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function k_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function B_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Hs:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hs:t="ENVMAP_MODE_REFRACTION";break}return t}function H_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Md:t="ENVMAP_BLENDING_MULTIPLY";break;case Up:t="ENVMAP_BLENDING_MIX";break;case Fp:t="ENVMAP_BLENDING_ADD";break}return t}function V_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=k_(e),c=B_(e),h=z_(e),f=H_(e),d=V_(e),m=L_(e),v=P_(r),g=s.createProgram();let p,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ar).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ar).join(`
`),u.length>0&&(u+=`
`)):(p=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),u=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,A_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=ac(a),a=vh(a,e),a=_h(a,e),o=ac(o),o=vh(o,e),o=_h(o,e),a=xh(a),o=xh(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=E+p+a,S=E+u+o,I=ph(s,s.VERTEX_SHADER,_),R=ph(s,s.FRAGMENT_SHADER,S);s.attachShader(g,I),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(g).trim(),B=s.getShaderInfoLog(I).trim(),V=s.getShaderInfoLog(R).trim();let z=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,I,R);else{const j=gh(s,I,"vertex"),D=gh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+j+`
`+D)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||V==="")&&(G=!1);G&&(P.diagnostics={runnable:z,programLog:W,vertexShader:{log:B,prefix:p},fragmentShader:{log:V,prefix:u}})}s.deleteShader(I),s.deleteShader(R),L=new qa(s,g),y=D_(s,g)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,w_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=R,this}let W_=0;class X_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $_(t),e.set(t,n)),n}}class $_{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}}function q_(i,t,e,n,s,r,a){const o=new zc,l=new X_,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,P,W,B){const V=W.fog,z=B.geometry,G=y.isMeshStandardMaterial?W.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),D=j&&j.mapping===go?j.image.height:null,Z=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ct=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ft=ct!==void 0?ct.length:0;let Rt=0;z.morphAttributes.position!==void 0&&(Rt=1),z.morphAttributes.normal!==void 0&&(Rt=2),z.morphAttributes.color!==void 0&&(Rt=3);let Ut,Y,J,xt;if(Z){const te=Tn[Z];Ut=te.vertexShader,Y=te.fragmentShader}else Ut=y.vertexShader,Y=y.fragmentShader,l.update(y),J=l.getVertexShaderID(y),xt=l.getFragmentShaderID(y);const ut=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,Ft=B.isBatchedMesh===!0,se=!!y.map,Xt=!!y.matcap,ce=!!j,U=!!y.aoMap,xe=!!y.lightMap,st=!!y.bumpMap,ot=!!y.normalMap,at=!!y.displacementMap,yt=!!y.emissiveMap,pt=!!y.metalnessMap,T=!!y.roughnessMap,x=y.anisotropy>0,H=y.clearcoat>0,Q=y.dispersion>0,nt=y.iridescence>0,C=y.sheen>0,$=y.transmission>0,tt=x&&!!y.anisotropyMap,et=H&&!!y.clearcoatMap,Dt=H&&!!y.clearcoatNormalMap,rt=H&&!!y.clearcoatRoughnessMap,lt=nt&&!!y.iridescenceMap,Lt=nt&&!!y.iridescenceThicknessMap,Pt=C&&!!y.sheenColorMap,Mt=C&&!!y.sheenRoughnessMap,jt=!!y.specularMap,Gt=!!y.specularColorMap,re=!!y.specularIntensityMap,F=$&&!!y.transmissionMap,mt=$&&!!y.thicknessMap,K=!!y.gradientMap,it=!!y.alphaMap,_t=y.alphaTest>0,gt=!!y.alphaHash,Bt=!!y.extensions;let ve=Xn;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ve=i.toneMapping);const Ie={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:Y,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ft,batchingColor:Ft&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Qs,alphaToCoverage:!!y.alphaToCoverage,map:se,matcap:Xt,envMap:ce,envMapMode:ce&&j.mapping,envMapCubeUVHeight:D,aoMap:U,lightMap:xe,bumpMap:st,normalMap:ot,displacementMap:d&&at,emissiveMap:yt,normalMapObjectSpace:ot&&y.normalMapType===Hp,normalMapTangentSpace:ot&&y.normalMapType===zp,metalnessMap:pt,roughnessMap:T,anisotropy:x,anisotropyMap:tt,clearcoat:H,clearcoatMap:et,clearcoatNormalMap:Dt,clearcoatRoughnessMap:rt,dispersion:Q,iridescence:nt,iridescenceMap:lt,iridescenceThicknessMap:Lt,sheen:C,sheenColorMap:Pt,sheenRoughnessMap:Mt,specularMap:jt,specularColorMap:Gt,specularIntensityMap:re,transmission:$,transmissionMap:F,thicknessMap:mt,gradientMap:K,opaque:y.transparent===!1&&y.blending===Ps&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:_t,alphaHash:gt,combine:y.combine,mapUv:se&&g(y.map.channel),aoMapUv:U&&g(y.aoMap.channel),lightMapUv:xe&&g(y.lightMap.channel),bumpMapUv:st&&g(y.bumpMap.channel),normalMapUv:ot&&g(y.normalMap.channel),displacementMapUv:at&&g(y.displacementMap.channel),emissiveMapUv:yt&&g(y.emissiveMap.channel),metalnessMapUv:pt&&g(y.metalnessMap.channel),roughnessMapUv:T&&g(y.roughnessMap.channel),anisotropyMapUv:tt&&g(y.anisotropyMap.channel),clearcoatMapUv:et&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(y.sheenRoughnessMap.channel),specularMapUv:jt&&g(y.specularMap.channel),specularColorMapUv:Gt&&g(y.specularColorMap.channel),specularIntensityMapUv:re&&g(y.specularIntensityMap.channel),transmissionMapUv:F&&g(y.transmissionMap.channel),thicknessMapUv:mt&&g(y.thicknessMap.channel),alphaMapUv:it&&g(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ot||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(se||it),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:se&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===ee,decodeVideoTextureEmissive:yt&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Bt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&y.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function u(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(E(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function E(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const M=v[y.type];let P;if(M){const W=Tn[M];P=zr.clone(W.uniforms)}else P=y.uniforms;return P}function I(y,M){let P;for(let W=0,B=h.length;W<B;W++){const V=h[W];if(V.cacheKey===M){P=V,++P.usedTimes;break}}return P===void 0&&(P=new G_(i,M,y,r),h.push(P)),P}function R(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:S,acquireProgram:I,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:L}}function Y_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,m,v,g,p){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=g,u.group=p),t++,u}function o(f,d,m,v,g,p){const u=a(f,d,m,v,g,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(f,d,m,v,g,p){const u=a(f,d,m,v,g,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||j_),n.length>1&&n.sort(d||yh),s.length>1&&s.sort(d||yh)}function h(){for(let f=t,d=i.length;f<d;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function K_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Sh,i.set(n,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ot};break;case"SpotLight":e={position:new N,direction:new N,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function J_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Q_=0;function tx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ex(i){const t=new Z_,e=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new le,a=new le;function o(c){let h=0,f=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,v=0,g=0,p=0,u=0,E=0,_=0,S=0,I=0,R=0,A=0;c.sort(tx);for(let y=0,M=c.length;y<M;y++){const P=c[y],W=P.color,B=P.intensity,V=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=W.r*B,f+=W.g*B,d+=W.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);A++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,D=e.get(P);D.shadowIntensity=j.intensity,D.shadowBias=j.bias,D.shadowNormalBias=j.normalBias,D.shadowRadius=j.radius,D.shadowMapSize=j.mapSize,n.directionalShadow[m]=D,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=G,m++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(W).multiplyScalar(B),G.distance=V,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[g]=G;const j=P.shadow;if(P.map&&(n.spotLightMap[I]=P.map,I++,j.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[g]=j.matrix,P.castShadow){const D=e.get(P);D.shadowIntensity=j.intensity,D.shadowBias=j.bias,D.shadowNormalBias=j.normalBias,D.shadowRadius=j.radius,D.shadowMapSize=j.mapSize,n.spotShadow[g]=D,n.spotShadowMap[g]=z,S++}g++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(W).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=G,p++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const j=P.shadow,D=e.get(P);D.shadowIntensity=j.intensity,D.shadowBias=j.bias,D.shadowNormalBias=j.normalBias,D.shadowRadius=j.radius,D.shadowMapSize=j.mapSize,D.shadowCameraNear=j.camera.near,D.shadowCameraFar=j.camera.far,n.pointShadow[v]=D,n.pointShadowMap[v]=z,n.pointShadowMatrix[v]=P.shadow.matrix,_++}n.point[v]=G,v++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[u]=G,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==m||L.pointLength!==v||L.spotLength!==g||L.rectAreaLength!==p||L.hemiLength!==u||L.numDirectionalShadows!==E||L.numPointShadows!==_||L.numSpotShadows!==S||L.numSpotMaps!==I||L.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.directionalLength=m,L.pointLength=v,L.spotLength=g,L.rectAreaLength=p,L.hemiLength=u,L.numDirectionalShadows=E,L.numPointShadows=_,L.numSpotShadows=S,L.numSpotMaps=I,L.numLightProbes=A,n.version=Q_++)}function l(c,h){let f=0,d=0,m=0,v=0,g=0;const p=h.matrixWorldInverse;for(let u=0,E=c.length;u<E;u++){const _=c[u];if(_.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(_.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(_.isRectAreaLight){const S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function wh(i){const t=new ex(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function nx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new wh(i),t.set(s,[o])):r>=a.length?(o=new wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class ix extends er{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sx extends er{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`;function ox(i,t,e){let n=new qd;const s=new Ct,r=new Ct,a=new ge,o=new ix({depthPacking:Bp}),l=new sx,c={},h=e.maxTextureSize,f={[gi]:Ze,[Ze]:gi,[vn]:vn},d=new oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const v=new Ee;v.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Oe(v,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let u=this.type;this.render=function(R,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Wn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const B=u!==Vn&&this.type===Vn,V=u===Vn&&this.type!==Vn;for(let z=0,G=R.length;z<G;z++){const j=R[z],D=j.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const Z=D.getFrameExtents();if(s.multiply(Z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,D.mapSize.y=r.y)),D.map===null||B===!0||V===!0){const ft=this.type!==Vn?{minFilter:Je,magFilter:Je}:{};D.map!==null&&D.map.dispose(),D.map=new yn(s.x,s.y,ft),D.map.texture.name=j.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const ct=D.getViewportCount();for(let ft=0;ft<ct;ft++){const Rt=D.getViewport(ft);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),W.viewport(a),D.updateMatrices(j,ft),n=D.getFrustum(),S(A,L,D.camera,j,this.type)}D.isPointLightShadow!==!0&&this.type===Vn&&E(D,L),D.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(y,M,P)};function E(R,A){const L=t.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new yn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,L,d,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,L,m,g,null)}function _(R,A,L,y){let M=null;const P=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const W=M.uuid,B=A.uuid;let V=c[W];V===void 0&&(V={},c[W]=V);let z=V[B];z===void 0&&(z=M.clone(),V[B]=z,A.addEventListener("dispose",I)),M=z}if(M.visible=A.visible,M.wireframe=A.wireframe,y===Vn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const W=i.properties.get(M);W.light=L}return M}function S(R,A,L,y,M){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Vn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const B=t.update(R),V=R.material;if(Array.isArray(V)){const z=B.groups;for(let G=0,j=z.length;G<j;G++){const D=z[G],Z=V[D.materialIndex];if(Z&&Z.visible){const ct=_(R,Z,y,M);R.onBeforeShadow(i,R,A,L,B,ct,D),i.renderBufferDirect(L,null,B,ct,R,D),R.onAfterShadow(i,R,A,L,B,ct,D)}}}else if(V.visible){const z=_(R,V,y,M);R.onBeforeShadow(i,R,A,L,B,z,null),i.renderBufferDirect(L,null,B,z,R,null),R.onAfterShadow(i,R,A,L,B,z,null)}}const W=R.children;for(let B=0,V=W.length;B<V;B++)S(W[B],A,L,y,M)}function I(R){R.target.removeEventListener("dispose",I);for(const L in c){const y=c[L],M=R.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const lx={[Sl]:wl,[bl]:Al,[El]:Cl,[Bs]:Tl,[wl]:Sl,[Al]:bl,[Cl]:El,[Tl]:Bs};function cx(i,t){function e(){let F=!1;const mt=new ge;let K=null;const it=new ge(0,0,0,0);return{setMask:function(_t){K!==_t&&!F&&(i.colorMask(_t,_t,_t,_t),K=_t)},setLocked:function(_t){F=_t},setClear:function(_t,gt,Bt,ve,Ie){Ie===!0&&(_t*=ve,gt*=ve,Bt*=ve),mt.set(_t,gt,Bt,ve),it.equals(mt)===!1&&(i.clearColor(_t,gt,Bt,ve),it.copy(mt))},reset:function(){F=!1,K=null,it.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,K=null,it=null,_t=null;return{setReversed:function(gt){if(mt!==gt){const Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ve=_t;_t=null,this.setClear(ve)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?ut(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!F&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(mt&&(gt=lx[gt]),it!==gt){switch(gt){case Sl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=gt}},setLocked:function(gt){F=gt},setClear:function(gt){_t!==gt&&(mt&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){F=!1,K=null,it=null,_t=null,mt=!1}}}function s(){let F=!1,mt=null,K=null,it=null,_t=null,gt=null,Bt=null,ve=null,Ie=null;return{setTest:function(te){F||(te?ut(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(te){mt!==te&&!F&&(i.stencilMask(te),mt=te)},setFunc:function(te,hn,In){(K!==te||it!==hn||_t!==In)&&(i.stencilFunc(te,hn,In),K=te,it=hn,_t=In)},setOp:function(te,hn,In){(gt!==te||Bt!==hn||ve!==In)&&(i.stencilOp(te,hn,In),gt=te,Bt=hn,ve=In)},setLocked:function(te){F=te},setClear:function(te){Ie!==te&&(i.clearStencil(te),Ie=te)},reset:function(){F=!1,mt=null,K=null,it=null,_t=null,gt=null,Bt=null,ve=null,Ie=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,m=[],v=null,g=!1,p=null,u=null,E=null,_=null,S=null,I=null,R=null,A=new Ot(0,0,0),L=0,y=!1,M=null,P=null,W=null,B=null,V=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=j>=1):D.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=j>=2);let Z=null,ct={};const ft=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Ut=new ge().fromArray(ft),Y=new ge().fromArray(Rt);function J(F,mt,K,it){const _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(F,gt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<K;Bt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(mt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}const xt={};xt[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(Bs),st(!1),ot(Au),ut(i.CULL_FACE),U(Wn);function ut(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Tt(F,mt){return f[F]!==mt?(i.bindFramebuffer(F,mt),f[F]=mt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ft(F,mt){let K=m,it=!1;if(F){K=d.get(mt),K===void 0&&(K=[],d.set(mt,K));const _t=F.textures;if(K.length!==_t.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Bt=_t.length;gt<Bt;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=_t.length,it=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,it=!0);it&&i.drawBuffers(K)}function se(F){return v!==F?(i.useProgram(F),v=F,!0):!1}const Xt={[Fi]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};Xt[xp]=i.MIN,Xt[Mp]=i.MAX;const ce={[yp]:i.ZERO,[Sp]:i.ONE,[wp]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[Ep]:i.DST_ALPHA,[bp]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[Cp]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Pp]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Ip]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,mt,K,it,_t,gt,Bt,ve,Ie,te){if(F===Wn){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),F!==gp){if(F!==p||te!==y){if((u!==Fi||S!==Fi)&&(i.blendEquation(i.FUNC_ADD),u=Fi,S=Fi),te)switch(F){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ke:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ke:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,_=null,I=null,R=null,A.set(0,0,0),L=0,p=F,y=te}return}_t=_t||mt,gt=gt||K,Bt=Bt||it,(mt!==u||_t!==S)&&(i.blendEquationSeparate(Xt[mt],Xt[_t]),u=mt,S=_t),(K!==E||it!==_||gt!==I||Bt!==R)&&(i.blendFuncSeparate(ce[K],ce[it],ce[gt],ce[Bt]),E=K,_=it,I=gt,R=Bt),(ve.equals(A)===!1||Ie!==L)&&(i.blendColor(ve.r,ve.g,ve.b,Ie),A.copy(ve),L=Ie),p=F,y=!1}function xe(F,mt){F.side===vn?At(i.CULL_FACE):ut(i.CULL_FACE);let K=F.side===Ze;mt&&(K=!K),st(K),F.blending===Ps&&F.transparent===!1?U(Wn):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const it=F.stencilWrite;o.setTest(it),it&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function ot(F){F!==fp?(ut(i.CULL_FACE),F!==P&&(F===Au?i.cullFace(i.BACK):F===pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),P=F}function at(F){F!==W&&(G&&i.lineWidth(F),W=F)}function yt(F,mt,K){F?(ut(i.POLYGON_OFFSET_FILL),(B!==mt||V!==K)&&(i.polygonOffset(mt,K),B=mt,V=K)):At(i.POLYGON_OFFSET_FILL)}function pt(F){F?ut(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+z-1),Z!==F&&(i.activeTexture(F),Z=F)}function x(F,mt,K){K===void 0&&(Z===null?K=i.TEXTURE0+z-1:K=Z);let it=ct[K];it===void 0&&(it={type:void 0,texture:void 0},ct[K]=it),(it.type!==F||it.texture!==mt)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(F,mt||xt[F]),it.type=F,it.texture=mt)}function H(){const F=ct[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function C(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(F){Ut.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ut.copy(F))}function Mt(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function jt(F,mt){let K=c.get(mt);K===void 0&&(K=new WeakMap,c.set(mt,K));let it=K.get(F);it===void 0&&(it=i.getUniformBlockIndex(mt,F.name),K.set(F,it))}function Gt(F,mt){const it=c.get(mt).get(F);l.get(mt)!==it&&(i.uniformBlockBinding(mt,it,F.__bindingPointIndex),l.set(mt,it))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,ct={},f={},d=new WeakMap,m=[],v=null,g=!1,p=null,u=null,E=null,_=null,S=null,I=null,R=null,A=new Ot(0,0,0),L=0,y=!1,M=null,P=null,W=null,B=null,V=null,Ut.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:At,bindFramebuffer:Tt,drawBuffers:Ft,useProgram:se,setBlending:U,setMaterial:xe,setFlipSided:st,setCullFace:ot,setLineWidth:at,setPolygonOffset:yt,setScissorTest:pt,activeTexture:T,bindTexture:x,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:lt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:Gt,texStorage2D:Dt,texStorage3D:rt,texSubImage2D:C,texSubImage3D:$,compressedTexSubImage2D:tt,compressedTexSubImage3D:et,scissor:Pt,viewport:Mt,reset:re}}function bh(i,t,e,n){const s=ux(n);switch(e){case Pd:return i*t;case Id:return i*t;case Ud:return i*t*2;case Uc:return i*t/s.components*s.byteLength;case Fc:return i*t/s.components*s.byteLength;case Fd:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case Dd:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Fl:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nd:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(i){switch(i){case Zn:case Cd:return{byteLength:1,components:1};case kr:case Rd:case $n:return{byteLength:2,components:1};case Dc:case Ic:return{byteLength:2,components:4};case Hi:case Pc:case xn:return{byteLength:4,components:1};case Ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,x){return m?new OffscreenCanvas(T,x):eo("canvas")}function g(T,x,H){let Q=1;const nt=pt(T);if((nt.width>H||nt.height>H)&&(Q=H/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const C=Math.floor(Q*nt.width),$=Math.floor(Q*nt.height);f===void 0&&(f=v(C,$));const tt=x?v(C,$):f;return tt.width=C,tt.height=$,tt.getContext("2d").drawImage(T,0,0,C,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+C+"x"+$+")."),tt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function p(T){return T.generateMipmaps}function u(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,x,H,Q,nt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let C=x;if(x===i.RED&&(H===i.FLOAT&&(C=i.R32F),H===i.HALF_FLOAT&&(C=i.R16F),H===i.UNSIGNED_BYTE&&(C=i.R8)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(C=i.R8UI),H===i.UNSIGNED_SHORT&&(C=i.R16UI),H===i.UNSIGNED_INT&&(C=i.R32UI),H===i.BYTE&&(C=i.R8I),H===i.SHORT&&(C=i.R16I),H===i.INT&&(C=i.R32I)),x===i.RG&&(H===i.FLOAT&&(C=i.RG32F),H===i.HALF_FLOAT&&(C=i.RG16F),H===i.UNSIGNED_BYTE&&(C=i.RG8)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(C=i.RG8UI),H===i.UNSIGNED_SHORT&&(C=i.RG16UI),H===i.UNSIGNED_INT&&(C=i.RG32UI),H===i.BYTE&&(C=i.RG8I),H===i.SHORT&&(C=i.RG16I),H===i.INT&&(C=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(C=i.RGB8UI),H===i.UNSIGNED_SHORT&&(C=i.RGB16UI),H===i.UNSIGNED_INT&&(C=i.RGB32UI),H===i.BYTE&&(C=i.RGB8I),H===i.SHORT&&(C=i.RGB16I),H===i.INT&&(C=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(C=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(C=i.RGBA16UI),H===i.UNSIGNED_INT&&(C=i.RGBA32UI),H===i.BYTE&&(C=i.RGBA8I),H===i.SHORT&&(C=i.RGBA16I),H===i.INT&&(C=i.RGBA32I)),x===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(C=i.RGB9_E5),x===i.RGBA){const $=nt?vo:Kt.getTransfer(Q);H===i.FLOAT&&(C=i.RGBA32F),H===i.HALF_FLOAT&&(C=i.RGBA16F),H===i.UNSIGNED_BYTE&&(C=$===ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(C=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(C=i.RGB5_A1)}return(C===i.R16F||C===i.R32F||C===i.RG16F||C===i.RG32F||C===i.RGBA16F||C===i.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function S(T,x){let H;return T?x===null||x===Hi||x===Vs?H=i.DEPTH24_STENCIL8:x===xn?H=i.DEPTH32F_STENCIL8:x===kr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Hi||x===Vs?H=i.DEPTH_COMPONENT24:x===xn?H=i.DEPTH_COMPONENT32F:x===kr&&(H=i.DEPTH_COMPONENT16),H}function I(T,x){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Je&&T.minFilter!==An?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function R(T){const x=T.target;x.removeEventListener("dispose",R),L(x),x.isVideoTexture&&h.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),M(x)}function L(T){const x=n.get(T);if(x.__webglInit===void 0)return;const H=T.source,Q=d.get(H);if(Q){const nt=Q[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(T),Object.keys(Q).length===0&&d.delete(H)}n.remove(T)}function y(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const H=T.source,Q=d.get(H);delete Q[x.__cacheKey],a.memory.textures--}function M(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let nt=0;nt<x.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const H=T.textures;for(let Q=0,nt=H.length;Q<nt;Q++){const C=n.get(H[Q]);C.__webglTexture&&(i.deleteTexture(C.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(T)}let P=0;function W(){P=0}function B(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function V(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function z(T,x){const H=n.get(T);if(T.isVideoTexture&&at(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){const Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,T,x);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function G(T,x){const H=n.get(T);if(T.version>0&&H.__version!==T.version){Y(H,T,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function j(T,x){const H=n.get(T);if(T.version>0&&H.__version!==T.version){Y(H,T,x);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function D(T,x){const H=n.get(T);if(T.version>0&&H.__version!==T.version){J(H,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}const Z={[Pl]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Dl]:i.MIRRORED_REPEAT},ct={[Je]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},ft={[Vp]:i.NEVER,[Yp]:i.ALWAYS,[Gp]:i.LESS,[Od]:i.LEQUAL,[Wp]:i.EQUAL,[qp]:i.GEQUAL,[Xp]:i.GREATER,[$p]:i.NOTEQUAL};function Rt(T,x){if(x.type===xn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===An||x.magFilter===Fo||x.magFilter===oa||x.magFilter===di||x.minFilter===An||x.minFilter===Fo||x.minFilter===oa||x.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Z[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Z[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Z[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ct[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Je||x.minFilter!==oa&&x.minFilter!==di||x.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ut(T,x){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",R));const Q=x.source;let nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));const C=V(x);if(C!==T.__cacheKey){nt[C]===void 0&&(nt[C]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[C].usedTimes++;const $=nt[T.__cacheKey];$!==void 0&&(nt[T.__cacheKey].usedTimes--,$.usedTimes===0&&y(x)),T.__cacheKey=C,T.__webglTexture=nt[C].texture}return H}function Y(T,x,H){let Q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=i.TEXTURE_3D);const nt=Ut(T,x),C=x.source;e.bindTexture(Q,T.__webglTexture,i.TEXTURE0+H);const $=n.get(C);if(C.version!==$.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);const tt=Kt.getPrimaries(Kt.workingColorSpace),et=x.colorSpace===hi?null:Kt.getPrimaries(x.colorSpace),Dt=x.colorSpace===hi||tt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let rt=g(x.image,!1,s.maxTextureSize);rt=yt(x,rt);const lt=r.convert(x.format,x.colorSpace),Lt=r.convert(x.type);let Pt=_(x.internalFormat,lt,Lt,x.colorSpace,x.isVideoTexture);Rt(Q,x);let Mt;const jt=x.mipmaps,Gt=x.isVideoTexture!==!0,re=$.__version===void 0||nt===!0,F=C.dataReady,mt=I(x,rt);if(x.isDepthTexture)Pt=S(x.format===Gs,x.type),re&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Pt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,rt.width,rt.height,0,lt,Lt,null));else if(x.isDataTexture)if(jt.length>0){Gt&&re&&e.texStorage2D(i.TEXTURE_2D,mt,Pt,jt[0].width,jt[0].height);for(let K=0,it=jt.length;K<it;K++)Mt=jt[K],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,lt,Lt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,Pt,Mt.width,Mt.height,0,lt,Lt,Mt.data);x.generateMipmaps=!1}else Gt?(re&&e.texStorage2D(i.TEXTURE_2D,mt,Pt,rt.width,rt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,lt,Lt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,rt.width,rt.height,0,lt,Lt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Gt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Pt,jt[0].width,jt[0].height,rt.depth);for(let K=0,it=jt.length;K<it;K++)if(Mt=jt[K],x.format!==un)if(lt!==null)if(Gt){if(F)if(x.layerUpdates.size>0){const _t=bh(Mt.width,Mt.height,x.format,x.type);for(const gt of x.layerUpdates){const Bt=Mt.data.subarray(gt*_t/Mt.data.BYTES_PER_ELEMENT,(gt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,gt,Mt.width,Mt.height,1,lt,Bt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,rt.depth,lt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Pt,Mt.width,Mt.height,rt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,rt.depth,lt,Lt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Pt,Mt.width,Mt.height,rt.depth,0,lt,Lt,Mt.data)}else{Gt&&re&&e.texStorage2D(i.TEXTURE_2D,mt,Pt,jt[0].width,jt[0].height);for(let K=0,it=jt.length;K<it;K++)Mt=jt[K],x.format!==un?lt!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,lt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Pt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,lt,Lt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,Pt,Mt.width,Mt.height,0,lt,Lt,Mt.data)}else if(x.isDataArrayTexture)if(Gt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Pt,rt.width,rt.height,rt.depth),F)if(x.layerUpdates.size>0){const K=bh(rt.width,rt.height,x.format,x.type);for(const it of x.layerUpdates){const _t=rt.data.subarray(it*K/rt.data.BYTES_PER_ELEMENT,(it+1)*K/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,rt.width,rt.height,1,lt,Lt,_t)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,lt,Lt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,rt.width,rt.height,rt.depth,0,lt,Lt,rt.data);else if(x.isData3DTexture)Gt?(re&&e.texStorage3D(i.TEXTURE_3D,mt,Pt,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,lt,Lt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,rt.width,rt.height,rt.depth,0,lt,Lt,rt.data);else if(x.isFramebufferTexture){if(re)if(Gt)e.texStorage2D(i.TEXTURE_2D,mt,Pt,rt.width,rt.height);else{let K=rt.width,it=rt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Pt,K,it,0,lt,Lt,null),K>>=1,it>>=1}}else if(jt.length>0){if(Gt&&re){const K=pt(jt[0]);e.texStorage2D(i.TEXTURE_2D,mt,Pt,K.width,K.height)}for(let K=0,it=jt.length;K<it;K++)Mt=jt[K],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,lt,Lt,Mt):e.texImage2D(i.TEXTURE_2D,K,Pt,lt,Lt,Mt);x.generateMipmaps=!1}else if(Gt){if(re){const K=pt(rt);e.texStorage2D(i.TEXTURE_2D,mt,Pt,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Lt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Pt,lt,Lt,rt);p(x)&&u(Q),$.__version=C.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function J(T,x,H){if(x.image.length!==6)return;const Q=Ut(T,x),nt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);const C=n.get(nt);if(nt.version!==C.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);const $=Kt.getPrimaries(Kt.workingColorSpace),tt=x.colorSpace===hi?null:Kt.getPrimaries(x.colorSpace),et=x.colorSpace===hi||$===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const Dt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let it=0;it<6;it++)!Dt&&!rt?lt[it]=g(x.image[it],!0,s.maxCubemapSize):lt[it]=rt?x.image[it].image:x.image[it],lt[it]=yt(x,lt[it]);const Lt=lt[0],Pt=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),jt=_(x.internalFormat,Pt,Mt,x.colorSpace),Gt=x.isVideoTexture!==!0,re=C.__version===void 0||Q===!0,F=nt.dataReady;let mt=I(x,Lt);Rt(i.TEXTURE_CUBE_MAP,x);let K;if(Dt){Gt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,jt,Lt.width,Lt.height);for(let it=0;it<6;it++){K=lt[it].mipmaps;for(let _t=0;_t<K.length;_t++){const gt=K[_t];x.format!==un?Pt!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,gt.width,gt.height,Pt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,jt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,gt.width,gt.height,Pt,Mt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,jt,gt.width,gt.height,0,Pt,Mt,gt.data)}}}else{if(K=x.mipmaps,Gt&&re){K.length>0&&mt++;const it=pt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,jt,it.width,it.height)}for(let it=0;it<6;it++)if(rt){Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt[it].width,lt[it].height,Pt,Mt,lt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,jt,lt[it].width,lt[it].height,0,Pt,Mt,lt[it].data);for(let _t=0;_t<K.length;_t++){const Bt=K[_t].image[it].image;Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Bt.width,Bt.height,Pt,Mt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,jt,Bt.width,Bt.height,0,Pt,Mt,Bt.data)}}else{Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Pt,Mt,lt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,jt,Pt,Mt,lt[it]);for(let _t=0;_t<K.length;_t++){const gt=K[_t];Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Pt,Mt,gt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,jt,Pt,Mt,gt.image[it])}}}p(x)&&u(i.TEXTURE_CUBE_MAP),C.__version=nt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function xt(T,x,H,Q,nt,C){const $=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),et=_(H.internalFormat,$,tt,H.colorSpace),Dt=n.get(x),rt=n.get(H);if(rt.__renderTarget=x,!Dt.__hasExternalTextures){const lt=Math.max(1,x.width>>C),Lt=Math.max(1,x.height>>C);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,C,et,lt,Lt,x.depth,0,$,tt,null):e.texImage2D(nt,C,et,lt,Lt,0,$,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ot(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,nt,rt.__webglTexture,0,st(x)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,nt,rt.__webglTexture,C),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const Q=x.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,C=S(x.stencilBuffer,nt),$=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=st(x);ot(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,C,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,C,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,C,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,T)}else{const Q=x.textures;for(let nt=0;nt<Q.length;nt++){const C=Q[nt],$=r.convert(C.format,C.colorSpace),tt=r.convert(C.type),et=_(C.internalFormat,$,tt,C.colorSpace),Dt=st(x);H&&ot(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,et,x.width,x.height):ot(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(x.depthTexture);Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);const nt=Q.__webglTexture,C=st(x);if(x.depthTexture.format===Ds)ot(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(x.depthTexture.format===Gs)ot(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Tt(T){const x=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){const nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=Q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");At(x.__webglFramebuffer,T)}else if(H){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=i.createRenderbuffer(),ut(x.__webglDepthbuffer[Q],T,!1);else{const nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=x.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,C)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ut(x.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(T,x,H){const Q=n.get(T);x!==void 0&&xt(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Tt(T)}function se(T){const x=T.texture,H=n.get(T),Q=n.get(x);T.addEventListener("dispose",A);const nt=T.textures,C=T.isWebGLCubeRenderTarget===!0,$=nt.length>1;if($||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=x.version,a.memory.textures++),C){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let et=0;et<x.mipmaps.length;et++)H.__webglFramebuffer[tt][et]=i.createFramebuffer()}else H.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<x.mipmaps.length;tt++)H.__webglFramebuffer[tt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if($)for(let tt=0,et=nt.length;tt<et;tt++){const Dt=n.get(nt[tt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ot(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){const et=nt[tt];H.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);const Dt=r.convert(et.format,et.colorSpace),rt=r.convert(et.type),lt=_(et.internalFormat,Dt,rt,et.colorSpace,T.isXRRenderTarget===!0),Lt=st(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(C){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,x);for(let tt=0;tt<6;tt++)if(x.mipmaps&&x.mipmaps.length>0)for(let et=0;et<x.mipmaps.length;et++)xt(H.__webglFramebuffer[tt][et],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else xt(H.__webglFramebuffer[tt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);p(x)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($){for(let tt=0,et=nt.length;tt<et;tt++){const Dt=nt[tt],rt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Rt(i.TEXTURE_2D,Dt),xt(H.__webglFramebuffer,T,Dt,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,0),p(Dt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,Q.__webglTexture),Rt(tt,x),x.mipmaps&&x.mipmaps.length>0)for(let et=0;et<x.mipmaps.length;et++)xt(H.__webglFramebuffer[et],T,x,i.COLOR_ATTACHMENT0,tt,et);else xt(H.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,tt,0);p(x)&&u(tt),e.unbindTexture()}T.depthBuffer&&Tt(T)}function Xt(T){const x=T.textures;for(let H=0,Q=x.length;H<Q;H++){const nt=x[H];if(p(nt)){const C=E(T),$=n.get(nt).__webglTexture;e.bindTexture(C,$),u(C),e.unbindTexture()}}}const ce=[],U=[];function xe(T){if(T.samples>0){if(ot(T)===!1){const x=T.textures,H=T.width,Q=T.height;let nt=i.COLOR_BUFFER_BIT;const C=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=n.get(T),tt=x.length>1;if(tt)for(let et=0;et<x.length;et++)e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let et=0;et<x.length;et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$.__webglColorRenderbuffer[et]);const Dt=n.get(x[et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,nt,i.NEAREST),l===!0&&(ce.length=0,U.length=0,ce.push(i.COLOR_ATTACHMENT0+et),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ce.push(C),U.push(C),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let et=0;et<x.length;et++){e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,$.__webglColorRenderbuffer[et]);const Dt=n.get(x[et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function st(T){return Math.min(s.maxSamples,T.samples)}function ot(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function at(T){const x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function yt(T,x){const H=T.colorSpace,Q=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Qs&&H!==hi&&(Kt.getTransfer(H)===ee?(Q!==un||nt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),x}function pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=W,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=D,this.rebindTextures=Ft,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ot}function dx(i,t){function e(n,s=hi){let r;const a=Kt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cd)return i.BYTE;if(n===Rd)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Pd)return i.ALPHA;if(n===Dd)return i.RGB;if(n===un)return i.RGBA;if(n===Id)return i.LUMINANCE;if(n===Ud)return i.LUMINANCE_ALPHA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===Fd)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Va||n===Ga||n===Wa||n===Xa)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ul||n===Fl||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===kl||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===kl)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===$l||n===ql||n===Yl||n===jl||n===Kl||n===Zl||n===Jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nd||n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class fx extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Mn extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const px={type:"move"};class ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),u=this._getHandJoint(c,g);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(px)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`;class vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new oe({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _x extends tr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,v=null;const g=new vx,p=e.getContextAttributes();let u=null,E=null;const _=[],S=[],I=new Ct;let R=null;const A=new je;A.viewport=new ge;const L=new je;L.viewport=new ge;const y=[A,L],M=new fx;let P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=_[Y];return J===void 0&&(J=new ll,_[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=_[Y];return J===void 0&&(J=new ll,_[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=_[Y];return J===void 0&&(J=new ll,_[Y]=J),J.getHandSpace()};function B(Y){const J=S.indexOf(Y.inputSource);if(J===-1)return;const xt=_[J];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,c||a),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<_.length;Y++){const J=S[Y];J!==null&&(S[Y]=null,_[Y].disconnect(J))}P=null,W=null,g.reset(),t.setRenderTarget(u),m=null,d=null,f=null,s=null,E=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new yn(m.framebufferWidth,m.framebufferHeight,{format:un,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,xt=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?Gs:Ds,xt=p.stencil?Vs:Hi);const At={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new yn(d.textureWidth,d.textureHeight,{format:un,type:Zn,depthTexture:new Kd(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let J=0;J<Y.removed.length;J++){const xt=Y.removed[J],ut=S.indexOf(xt);ut>=0&&(S[ut]=null,_[ut].disconnect(xt))}for(let J=0;J<Y.added.length;J++){const xt=Y.added[J];let ut=S.indexOf(xt);if(ut===-1){for(let Tt=0;Tt<_.length;Tt++)if(Tt>=S.length){S.push(xt),ut=Tt;break}else if(S[Tt]===null){S[Tt]=xt,ut=Tt;break}if(ut===-1)break}const At=_[ut];At&&At.connect(xt)}}const G=new N,j=new N;function D(Y,J,xt){G.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(xt.matrixWorld);const ut=G.distanceTo(j),At=J.projectionMatrix.elements,Tt=xt.projectionMatrix.elements,Ft=At[14]/(At[10]-1),se=At[14]/(At[10]+1),Xt=(At[9]+1)/At[5],ce=(At[9]-1)/At[5],U=(At[8]-1)/At[0],xe=(Tt[8]+1)/Tt[0],st=Ft*U,ot=Ft*xe,at=ut/(-U+xe),yt=at*-U;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(yt),Y.translateZ(at),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const pt=Ft+at,T=se+at,x=st-yt,H=ot+(ut-yt),Q=Xt*se/T*pt,nt=ce*se/T*pt;Y.projectionMatrix.makePerspective(x,H,Q,nt,pt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,xt=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),M.near=L.near=A.near=J,M.far=L.far=A.far=xt,(P!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,W=M.far),A.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const ut=Y.parent,At=M.cameras;Z(M,ut);for(let Tt=0;Tt<At.length;Tt++)Z(At[Tt],ut);At.length===2?D(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),ct(Y,M,ut)};function ct(Y,J,xt){xt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Br*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let ft=null;function Rt(Y,J){if(h=J.getViewerPose(c||a),v=J,h!==null){const xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let ut=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Tt=0;Tt<xt.length;Tt++){const Ft=xt[Tt];let se=null;if(m!==null)se=m.getViewport(Ft);else{const ce=f.getViewSubImage(d,Ft);se=ce.viewport,Tt===0&&(t.setRenderTargetTextures(E,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(E))}let Xt=y[Tt];Xt===void 0&&(Xt=new je,Xt.layers.enable(Tt),Xt.viewport=new ge,y[Tt]=Xt),Xt.matrix.fromArray(Ft.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Ft.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(se.x,se.y,se.width,se.height),Tt===0&&(M.matrix.copy(Xt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(Xt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const Tt=f.getDepthInformation(xt[0]);Tt&&Tt.isValid&&Tt.texture&&g.init(t,Tt,s.renderState)}}for(let xt=0;xt<_.length;xt++){const ut=S[xt],At=_[xt];ut!==null&&At!==void 0&&At.update(ut,J,c||a)}ft&&ft(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),v=null}const Ut=new Yd;Ut.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){ft=Y},this.dispose=function(){}}}const Ti=new Jn,xx=new le;function Mx(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Wd(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,E,_,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,S)):u.isMeshMatcapMaterial?(r(p,u),v(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),g(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,E,_):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ze&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ze&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const E=t.get(u),_=E.envMap,S=E.envMapRotation;_&&(p.envMap.value=_,Ti.copy(S),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),p.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(Ti)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,E,_){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*E,p.scale.value=_*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,E){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ze&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,u){u.matcap&&(p.matcap.value=u.matcap)}function g(p,u){const E=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,_){const S=_.program;n.uniformBlockBinding(E,S)}function c(E,_){let S=s[E.id];S===void 0&&(v(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",p));const I=_.program;n.updateUBOMapping(E,I);const R=t.render.frame;r[E.id]!==R&&(d(E),r[E.id]=R)}function h(E){const _=f();E.__bindingPointIndex=_;const S=i.createBuffer(),I=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const _=s[E.id],S=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,A=S.length;R<A;R++){const L=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,M=L.length;y<M;y++){const P=L[y];if(m(P,R,y,I)===!0){const W=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let V=0;for(let z=0;z<B.length;z++){const G=B[z],j=g(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,W+V,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,_,S,I){const R=E.value,A=_+"_"+S;if(I[A]===void 0)return typeof R=="number"||typeof R=="boolean"?I[A]=R:I[A]=R.clone(),!0;{const L=I[A];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return I[A]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function v(E){const _=E.uniforms;let S=0;const I=16;for(let A=0,L=_.length;A<L;A++){const y=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,P=y.length;M<P;M++){const W=y[M],B=Array.isArray(W.value)?W.value:[W.value];for(let V=0,z=B.length;V<z;V++){const G=B[V],j=g(G),D=S%I,Z=D%j.boundary,ct=D+Z;S+=Z,ct!==0&&I-ct<j.storage&&(S+=I-ct),W.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=j.storage}}}const R=S%I;return R>0&&(S+=I-R),E.__size=S,E.__cache={},this}function g(E){const _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function p(E){const _=E.target;_.removeEventListener("dispose",p);const S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(const E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class Sx{constructor(t={}){const{canvas:e=hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=new Uint32Array(4),g=new Int32Array(4);let p=null,u=null;const E=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Xn,this.toneMappingExposure=1;const S=this;let I=!1,R=0,A=0,L=null,y=-1,M=null;const P=new ge,W=new ge;let B=null;const V=new Ot(0);let z=0,G=e.width,j=e.height,D=1,Z=null,ct=null;const ft=new ge(0,0,G,j),Rt=new ge(0,0,G,j);let Ut=!1;const Y=new qd;let J=!1,xt=!1;const ut=new le,At=new le,Tt=new N,Ft=new ge,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function ce(){return L===null?D:1}let U=n;function xe(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){const O="webgl2";if(U=xe(O,b),U===null)throw xe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let st,ot,at,yt,pt,T,x,H,Q,nt,C,$,tt,et,Dt,rt,lt,Lt,Pt,Mt,jt,Gt,re,F;function mt(){st=new Av(U),st.init(),Gt=new dx(U,st),ot=new yv(U,st,t,Gt),at=new cx(U,st),ot.reverseDepthBuffer&&d&&at.buffers.depth.setReversed(!0),yt=new Lv(U),pt=new Y_,T=new hx(U,st,at,pt,ot,Gt,yt),x=new wv(S),H=new Tv(S),Q=new Om(U),re=new xv(U,Q),nt=new Cv(U,Q,yt,re),C=new Dv(U,nt,Q,yt),Pt=new Pv(U,ot,T),rt=new Sv(pt),$=new q_(S,x,H,st,ot,re,rt),tt=new Mx(S,pt),et=new K_,Dt=new nx(st),Lt=new _v(S,x,H,at,C,m,l),lt=new ox(S,C,ot),F=new yx(U,yt,ot,at),Mt=new Mv(U,st,yt),jt=new Rv(U,st,yt),yt.programs=$.programs,S.capabilities=ot,S.extensions=st,S.properties=pt,S.renderLists=et,S.shadowMap=lt,S.state=at,S.info=yt}mt();const K=new _x(S,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=st.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=st.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(b){b!==void 0&&(D=b,this.setSize(G,j,!1))},this.getSize=function(b){return b.set(G,j)},this.setSize=function(b,O,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,j=O,e.width=Math.floor(b*D),e.height=Math.floor(O*D),X===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(G*D,j*D).floor()},this.setDrawingBufferSize=function(b,O,X){G=b,j=O,D=X,e.width=Math.floor(b*X),e.height=Math.floor(O*X),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ft)},this.setViewport=function(b,O,X,q){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,O,X,q),at.viewport(P.copy(ft).multiplyScalar(D).round())},this.getScissor=function(b){return b.copy(Rt)},this.setScissor=function(b,O,X,q){b.isVector4?Rt.set(b.x,b.y,b.z,b.w):Rt.set(b,O,X,q),at.scissor(W.copy(Rt).multiplyScalar(D).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(b){at.setScissorTest(Ut=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){ct=b},this.getClearColor=function(b){return b.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(b=!0,O=!0,X=!0){let q=0;if(b){let k=!1;if(L!==null){const ht=L.texture.format;k=ht===Oc||ht===Nc||ht===Fc}if(k){const ht=L.texture.type,vt=ht===Zn||ht===Hi||ht===kr||ht===Vs||ht===Dc||ht===Ic,St=Lt.getClearColor(),wt=Lt.getClearAlpha(),Nt=St.r,zt=St.g,bt=St.b;vt?(v[0]=Nt,v[1]=zt,v[2]=bt,v[3]=wt,U.clearBufferuiv(U.COLOR,0,v)):(g[0]=Nt,g[1]=zt,g[2]=bt,g[3]=wt,U.clearBufferiv(U.COLOR,0,g))}else q|=U.COLOR_BUFFER_BIT}O&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),et.dispose(),Dt.dispose(),pt.dispose(),x.dispose(),H.dispose(),C.dispose(),re.dispose(),F.dispose(),$.dispose(),K.dispose(),K.removeEventListener("sessionstart",xu),K.removeEventListener("sessionend",Mu),Mi.stop()};function it(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const b=yt.autoReset,O=lt.enabled,X=lt.autoUpdate,q=lt.needsUpdate,k=lt.type;mt(),yt.autoReset=b,lt.enabled=O,lt.autoUpdate=X,lt.needsUpdate=q,lt.type=k}function gt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Bt(b){const O=b.target;O.removeEventListener("dispose",Bt),ve(O)}function ve(b){Ie(b),pt.remove(b)}function Ie(b){const O=pt.get(b).programs;O!==void 0&&(O.forEach(function(X){$.releaseProgram(X)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,X,q,k,ht){O===null&&(O=se);const vt=k.isMesh&&k.matrixWorld.determinant()<0,St=up(b,O,X,q,k);at.setMaterial(q,vt);let wt=X.index,Nt=1;if(q.wireframe===!0){if(wt=nt.getWireframeAttribute(X),wt===void 0)return;Nt=2}const zt=X.drawRange,bt=X.attributes.position;let Zt=zt.start*Nt,ae=(zt.start+zt.count)*Nt;ht!==null&&(Zt=Math.max(Zt,ht.start*Nt),ae=Math.min(ae,(ht.start+ht.count)*Nt)),wt!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,wt.count)):bt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,bt.count));const ue=ae-Zt;if(ue<0||ue===1/0)return;re.setup(k,q,St,X,wt);let $e,Jt=Mt;if(wt!==null&&($e=Q.get(wt),Jt=jt,Jt.setIndex($e)),k.isMesh)q.wireframe===!0?(at.setLineWidth(q.wireframeLinewidth*ce()),Jt.setMode(U.LINES)):Jt.setMode(U.TRIANGLES);else if(k.isLine){let Et=q.linewidth;Et===void 0&&(Et=1),at.setLineWidth(Et*ce()),k.isLineSegments?Jt.setMode(U.LINES):k.isLineLoop?Jt.setMode(U.LINE_LOOP):Jt.setMode(U.LINE_STRIP)}else k.isPoints?Jt.setMode(U.POINTS):k.isSprite&&Jt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Jt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Et=k._multiDrawStarts,Un=k._multiDrawCounts,Qt=k._multiDrawCount,dn=wt?Q.get(wt).bytesPerElement:1,Zi=pt.get(q).currentProgram.getUniforms();for(let tn=0;tn<Qt;tn++)Zi.setValue(U,"_gl_DrawID",tn),Jt.render(Et[tn]/dn,Un[tn])}else if(k.isInstancedMesh)Jt.renderInstances(Zt,ue,k.count);else if(X.isInstancedBufferGeometry){const Et=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Un=Math.min(X.instanceCount,Et);Jt.renderInstances(Zt,ue,Un)}else Jt.render(Zt,ue)};function te(b,O,X){b.transparent===!0&&b.side===vn&&b.forceSinglePass===!1?(b.side=Ze,b.needsUpdate=!0,aa(b,O,X),b.side=gi,b.needsUpdate=!0,aa(b,O,X),b.side=vn):aa(b,O,X)}this.compile=function(b,O,X=null){X===null&&(X=b),u=Dt.get(X),u.init(O),_.push(u),X.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),b!==X&&b.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();const q=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let vt=0;vt<ht.length;vt++){const St=ht[vt];te(St,X,k),q.add(St)}else te(ht,X,k),q.add(ht)}),_.pop(),u=null,q},this.compileAsync=function(b,O,X=null){const q=this.compile(b,O,X);return new Promise(k=>{function ht(){if(q.forEach(function(vt){pt.get(vt).currentProgram.isReady()&&q.delete(vt)}),q.size===0){k(b);return}setTimeout(ht,10)}st.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let hn=null;function In(b){hn&&hn(b)}function xu(){Mi.stop()}function Mu(){Mi.start()}const Mi=new Yd;Mi.setAnimationLoop(In),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(b){hn=b,K.setAnimationLoop(b),b===null?Mi.stop():Mi.start()},K.addEventListener("sessionstart",xu),K.addEventListener("sessionend",Mu),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,O,L),u=Dt.get(b,_.length),u.init(O),_.push(u),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(At),xt=this.localClippingEnabled,J=rt.init(this.clippingPlanes,xt),p=et.get(b,E.length),p.init(),E.push(p),K.enabled===!0&&K.isPresenting===!0){const ht=S.xr.getDepthSensingMesh();ht!==null&&Uo(ht,O,-1/0,S.sortObjects)}Uo(b,O,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(Z,ct),Xt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Xt&&Lt.addToRenderList(p,b),this.info.render.frame++,J===!0&&rt.beginShadows();const X=u.state.shadowsArray;lt.render(X,b,O),J===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,k=p.transmissive;if(u.setupLights(),O.isArrayCamera){const ht=O.cameras;if(k.length>0)for(let vt=0,St=ht.length;vt<St;vt++){const wt=ht[vt];Su(q,k,b,wt)}Xt&&Lt.render(b);for(let vt=0,St=ht.length;vt<St;vt++){const wt=ht[vt];yu(p,b,wt,wt.viewport)}}else k.length>0&&Su(q,k,b,O),Xt&&Lt.render(b),yu(p,b,O);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(S,b,O),re.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0?(u=_[_.length-1],J===!0&&rt.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function Uo(b,O,X,q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){q&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);const vt=C.update(b),St=b.material;St.visible&&p.push(b,vt,St,X,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const vt=C.update(b),St=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(St)){const wt=vt.groups;for(let Nt=0,zt=wt.length;Nt<zt;Nt++){const bt=wt[Nt],Zt=St[bt.materialIndex];Zt&&Zt.visible&&p.push(b,vt,Zt,X,Ft.z,bt)}}else St.visible&&p.push(b,vt,St,X,Ft.z,null)}}const ht=b.children;for(let vt=0,St=ht.length;vt<St;vt++)Uo(ht[vt],O,X,q)}function yu(b,O,X,q){const k=b.opaque,ht=b.transmissive,vt=b.transparent;u.setupLightsView(X),J===!0&&rt.setGlobalState(S.clippingPlanes,X),q&&at.viewport(P.copy(q)),k.length>0&&ra(k,O,X),ht.length>0&&ra(ht,O,X),vt.length>0&&ra(vt,O,X),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Su(b,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[q.id]===void 0&&(u.state.transmissionRenderTarget[q.id]=new yn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?$n:Zn,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const ht=u.state.transmissionRenderTarget[q.id],vt=q.viewport||P;ht.setSize(vt.z,vt.w);const St=S.getRenderTarget();S.setRenderTarget(ht),S.getClearColor(V),z=S.getClearAlpha(),z<1&&S.setClearColor(16777215,.5),S.clear(),Xt&&Lt.render(X);const wt=S.toneMapping;S.toneMapping=Xn;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),J===!0&&rt.setGlobalState(S.clippingPlanes,q),ra(b,X,q),T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht),st.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let bt=0,Zt=O.length;bt<Zt;bt++){const ae=O[bt],ue=ae.object,$e=ae.geometry,Jt=ae.material,Et=ae.group;if(Jt.side===vn&&ue.layers.test(q.layers)){const Un=Jt.side;Jt.side=Ze,Jt.needsUpdate=!0,wu(ue,X,q,$e,Jt,Et),Jt.side=Un,Jt.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht))}S.setRenderTarget(St),S.setClearColor(V,z),Nt!==void 0&&(q.viewport=Nt),S.toneMapping=wt}function ra(b,O,X){const q=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ht=b.length;k<ht;k++){const vt=b[k],St=vt.object,wt=vt.geometry,Nt=q===null?vt.material:q,zt=vt.group;St.layers.test(X.layers)&&wu(St,O,X,wt,Nt,zt)}}function wu(b,O,X,q,k,ht){b.onBeforeRender(S,O,X,q,k,ht),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(S,O,X,q,b,ht),k.transparent===!0&&k.side===vn&&k.forceSinglePass===!1?(k.side=Ze,k.needsUpdate=!0,S.renderBufferDirect(X,O,q,k,b,ht),k.side=gi,k.needsUpdate=!0,S.renderBufferDirect(X,O,q,k,b,ht),k.side=vn):S.renderBufferDirect(X,O,q,k,b,ht),b.onAfterRender(S,O,X,q,k,ht)}function aa(b,O,X){O.isScene!==!0&&(O=se);const q=pt.get(b),k=u.state.lights,ht=u.state.shadowsArray,vt=k.state.version,St=$.getParameters(b,k.state,ht,O,X),wt=$.getProgramCacheKey(St);let Nt=q.programs;q.environment=b.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(b.isMeshStandardMaterial?H:x).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",Bt),Nt=new Map,q.programs=Nt);let zt=Nt.get(wt);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===vt)return Eu(b,St),zt}else St.uniforms=$.getUniforms(b),b.onBeforeCompile(St,S),zt=$.acquireProgram(St,wt),Nt.set(wt,zt),q.uniforms=St.uniforms;const bt=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=rt.uniform),Eu(b,St),q.needsLights=dp(b),q.lightsStateVersion=vt,q.needsLights&&(bt.ambientLightColor.value=k.state.ambient,bt.lightProbe.value=k.state.probe,bt.directionalLights.value=k.state.directional,bt.directionalLightShadows.value=k.state.directionalShadow,bt.spotLights.value=k.state.spot,bt.spotLightShadows.value=k.state.spotShadow,bt.rectAreaLights.value=k.state.rectArea,bt.ltc_1.value=k.state.rectAreaLTC1,bt.ltc_2.value=k.state.rectAreaLTC2,bt.pointLights.value=k.state.point,bt.pointLightShadows.value=k.state.pointShadow,bt.hemisphereLights.value=k.state.hemi,bt.directionalShadowMap.value=k.state.directionalShadowMap,bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,bt.spotShadowMap.value=k.state.spotShadowMap,bt.spotLightMatrix.value=k.state.spotLightMatrix,bt.spotLightMap.value=k.state.spotLightMap,bt.pointShadowMap.value=k.state.pointShadowMap,bt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function bu(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=qa.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Eu(b,O){const X=pt.get(b);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function up(b,O,X,q,k){O.isScene!==!0&&(O=se),T.resetTextureUnits();const ht=O.fog,vt=q.isMeshStandardMaterial?O.environment:null,St=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qs,wt=(q.isMeshStandardMaterial?H:x).get(q.envMap||vt),Nt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,zt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),bt=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,ae=!!X.morphAttributes.color;let ue=Xn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ue=S.toneMapping);const $e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Jt=$e!==void 0?$e.length:0,Et=pt.get(q),Un=u.state.lights;if(J===!0&&(xt===!0||b!==M)){const an=b===M&&q.id===y;rt.setState(q,b,an)}let Qt=!1;q.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Un.state.version||Et.outputColorSpace!==St||k.isBatchedMesh&&Et.batching===!1||!k.isBatchedMesh&&Et.batching===!0||k.isBatchedMesh&&Et.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Et.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Et.instancing===!1||!k.isInstancedMesh&&Et.instancing===!0||k.isSkinnedMesh&&Et.skinning===!1||!k.isSkinnedMesh&&Et.skinning===!0||k.isInstancedMesh&&Et.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Et.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Et.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Et.instancingMorph===!1&&k.morphTexture!==null||Et.envMap!==wt||q.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==rt.numPlanes||Et.numIntersection!==rt.numIntersection)||Et.vertexAlphas!==Nt||Et.vertexTangents!==zt||Et.morphTargets!==bt||Et.morphNormals!==Zt||Et.morphColors!==ae||Et.toneMapping!==ue||Et.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Et.__version=q.version);let dn=Et.currentProgram;Qt===!0&&(dn=aa(q,O,k));let Zi=!1,tn=!1,cr=!1;const he=dn.getUniforms(),wn=Et.uniforms;if(at.useProgram(dn.program)&&(Zi=!0,tn=!0,cr=!0),q.id!==y&&(y=q.id,tn=!0),Zi||M!==b){at.buffers.depth.getReversed()?(ut.copy(b.projectionMatrix),fm(ut),pm(ut),he.setValue(U,"projectionMatrix",ut)):he.setValue(U,"projectionMatrix",b.projectionMatrix),he.setValue(U,"viewMatrix",b.matrixWorldInverse);const ei=he.map.cameraPosition;ei!==void 0&&ei.setValue(U,Tt.setFromMatrixPosition(b.matrixWorld)),ot.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&he.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,tn=!0,cr=!0)}if(k.isSkinnedMesh){he.setOptional(U,k,"bindMatrix"),he.setOptional(U,k,"bindMatrixInverse");const an=k.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),he.setValue(U,"boneTexture",an.boneTexture,T))}k.isBatchedMesh&&(he.setOptional(U,k,"batchingTexture"),he.setValue(U,"batchingTexture",k._matricesTexture,T),he.setOptional(U,k,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",k._indirectTexture,T),he.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",k._colorsTexture,T));const ur=X.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&Pt.update(k,X,dn),(tn||Et.receiveShadow!==k.receiveShadow)&&(Et.receiveShadow=k.receiveShadow,he.setValue(U,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(wn.envMap.value=wt,wn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),tn&&(he.setValue(U,"toneMappingExposure",S.toneMappingExposure),Et.needsLights&&hp(wn,cr),ht&&q.fog===!0&&tt.refreshFogUniforms(wn,ht),tt.refreshMaterialUniforms(wn,q,D,j,u.state.transmissionRenderTarget[b.id]),qa.upload(U,bu(Et),wn,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(qa.upload(U,bu(Et),wn,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&he.setValue(U,"center",k.center),he.setValue(U,"modelViewMatrix",k.modelViewMatrix),he.setValue(U,"normalMatrix",k.normalMatrix),he.setValue(U,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const an=q.uniformsGroups;for(let ei=0,ni=an.length;ei<ni;ei++){const Tu=an[ei];F.update(Tu,dn),F.bind(Tu,dn)}}return dn}function hp(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function dp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,O,X){pt.get(b.texture).__webglTexture=O,pt.get(b.depthTexture).__webglTexture=X;const q=pt.get(b);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){const X=pt.get(b);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,X=0){L=b,R=O,A=X;let q=!0,k=null,ht=!1,vt=!1;if(b){const wt=pt.get(b);if(wt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(wt.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(wt.__hasExternalTextures)T.rebindTextures(b,pt.get(b.texture).__webglTexture,pt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const bt=b.depthTexture;if(wt.__boundDepthTexture!==bt){if(bt!==null&&pt.has(bt)&&(b.width!==bt.image.width||b.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Nt=b.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(vt=!0);const zt=pt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?k=zt[O][X]:k=zt[O],ht=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?k=pt.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[X]:k=zt,P.copy(b.viewport),W.copy(b.scissor),B=b.scissorTest}else P.copy(ft).multiplyScalar(D).floor(),W.copy(Rt).multiplyScalar(D).floor(),B=Ut;if(at.bindFramebuffer(U.FRAMEBUFFER,k)&&q&&at.drawBuffers(b,k),at.viewport(P),at.scissor(W),at.setScissorTest(B),ht){const wt=pt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,X)}else if(vt){const wt=pt.get(b.texture),Nt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,X||0,Nt)}y=-1},this.readRenderTargetPixels=function(b,O,X,q,k,ht,vt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){at.bindFramebuffer(U.FRAMEBUFFER,St);try{const wt=b.texture,Nt=wt.format,zt=wt.type;if(!ot.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-q&&X>=0&&X<=b.height-k&&U.readPixels(O,X,q,k,Gt.convert(Nt),Gt.convert(zt),ht)}finally{const wt=L!==null?pt.get(L).__webglFramebuffer:null;at.bindFramebuffer(U.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(b,O,X,q,k,ht,vt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){const wt=b.texture,Nt=wt.format,zt=wt.type;if(!ot.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-q&&X>=0&&X<=b.height-k){at.bindFramebuffer(U.FRAMEBUFFER,St);const bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(O,X,q,k,Gt.convert(Nt),Gt.convert(zt),0);const Zt=L!==null?pt.get(L).__webglFramebuffer:null;at.bindFramebuffer(U.FRAMEBUFFER,Zt);const ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await dm(U,ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(bt),U.deleteSync(ae),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,X=0){b.isTexture!==!0&&(Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);const q=Math.pow(2,-X),k=Math.floor(b.image.width*q),ht=Math.floor(b.image.height*q),vt=O!==null?O.x:0,St=O!==null?O.y:0;T.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,vt,St,k,ht),at.unbindTexture()},this.copyTextureToTexture=function(b,O,X=null,q=null,k=0){b.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1],O=arguments[2],k=arguments[3]||0,X=null);let ht,vt,St,wt,Nt,zt,bt,Zt,ae;const ue=b.isCompressedTexture?b.mipmaps[k]:b.image;X!==null?(ht=X.max.x-X.min.x,vt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,Nt=X.min.y,zt=X.isBox3?X.min.z:0):(ht=ue.width,vt=ue.height,St=ue.depth||1,wt=0,Nt=0,zt=0),q!==null?(bt=q.x,Zt=q.y,ae=q.z):(bt=0,Zt=0,ae=0);const $e=Gt.convert(O.format),Jt=Gt.convert(O.type);let Et;O.isData3DTexture?(T.setTexture3D(O,0),Et=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Et=U.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Et=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const Un=U.getParameter(U.UNPACK_ROW_LENGTH),Qt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),dn=U.getParameter(U.UNPACK_SKIP_PIXELS),Zi=U.getParameter(U.UNPACK_SKIP_ROWS),tn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,zt);const cr=b.isDataArrayTexture||b.isData3DTexture,he=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const wn=pt.get(b),ur=pt.get(O),an=pt.get(wn.__renderTarget),ei=pt.get(ur.__renderTarget);at.bindFramebuffer(U.READ_FRAMEBUFFER,an.__webglFramebuffer),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ni=0;ni<St;ni++)cr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.get(b).__webglTexture,k,zt+ni),b.isDepthTexture?(he&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.get(O).__webglTexture,k,ae+ni),U.blitFramebuffer(wt,Nt,ht,vt,bt,Zt,ht,vt,U.DEPTH_BUFFER_BIT,U.NEAREST)):he?U.copyTexSubImage3D(Et,k,bt,Zt,ae+ni,wt,Nt,ht,vt):U.copyTexSubImage2D(Et,k,bt,Zt,ae+ni,wt,Nt,ht,vt);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else he?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Et,k,bt,Zt,ae,ht,vt,St,$e,Jt,ue.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,k,bt,Zt,ae,ht,vt,St,$e,ue.data):U.texSubImage3D(Et,k,bt,Zt,ae,ht,vt,St,$e,Jt,ue):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,k,bt,Zt,ht,vt,$e,Jt,ue.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,k,bt,Zt,ue.width,ue.height,$e,ue.data):U.texSubImage2D(U.TEXTURE_2D,k,bt,Zt,ht,vt,$e,Jt,ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,Un),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,tn),k===0&&O.generateMipmaps&&U.generateMipmap(Et),at.unbindTexture()},this.copyTextureToTexture3D=function(b,O,X=null,q=null,k=0){return b.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,b=arguments[2],O=arguments[3],k=arguments[4]||0),Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,X,q,k)},this.initRenderTarget=function(b){pt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),at.unbindTexture()},this.resetState=function(){R=0,A=0,L=null,at.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class xo extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new N;class no{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $t(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new no(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gc extends er{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ds;const mr=new N,fs=new N,ps=new N,ms=new Ct,gr=new Ct,ef=new le,Ca=new N,vr=new N,Ra=new N,Eh=new Ct,cl=new Ct,Th=new Ct;class nf extends Xe{constructor(t=new Gc){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wx(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new no(n,3,0,!1)),ds.setAttribute("uv",new no(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;La(Ca.set(-.5,-.5,0),ps,a,fs,s,r),La(vr.set(.5,-.5,0),ps,a,fs,s,r),La(Ra.set(.5,.5,0),ps,a,fs,s,r),Eh.set(0,0),cl.set(1,0),Th.set(1,1);let o=t.ray.intersectTriangle(Ca,vr,Ra,!1,mr);if(o===null&&(La(vr.set(-.5,.5,0),ps,a,fs,s,r),cl.set(0,1),o=t.ray.intersectTriangle(Ca,Ra,vr,!1,mr),o===null))return;const l=t.ray.origin.distanceTo(mr);l<t.near||l>t.far||e.push({distance:l,point:mr.clone(),uv:ln.getInterpolation(mr,Ca,vr,Ra,Eh,cl,Th,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function La(i,t,e,n,s,r){ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gr.x=r*ms.x-s*ms.y,gr.y=s*ms.x+r*ms.y):gr.copy(ms),i.copy(t),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(ef)}class sf extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Je,h=Je,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class io extends $t{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new le,Ah=new le,Pa=[],Ch=new $i,bx=new le,_r=new Oe,xr=new qi;class Ex extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Ch.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ch)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),xr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Ah.multiplyMatrices(n,gs),_r.matrixWorld=Ah,_r.raycast(t,Pa);for(let a=0,o=Pa.length;a<o;a++){const l=Pa[a];l.instanceId=r,l.object=this,e.push(l)}Pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sf(new Float32Array(s*this.count),s,this.count,Uc,xn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Tx extends er{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rh=new le,oc=new Bc,Da=new qi,Ia=new N;class sr extends Xe{constructor(t=new Ee,e=new Tx){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;Rh.copy(s).invert(),oc.copy(t.ray).applyMatrix4(Rh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=d,g=m;v<g;v++){const p=c.getX(v);Ia.fromBufferAttribute(f,p),Lh(Ia,p,l,s,t,e,this)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m;v<g;v++)Ia.fromBufferAttribute(f,v),Lh(Ia,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lh(i,t,e,n,s,r,a){const o=oc.distanceSqToPoint(i);if(o<e){const l=new N;oc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class rf extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ax extends oe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class af{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ph(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ph();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ph(){return performance.now()}const Dh=new le;class of{constructor(t,e,n=0,s=1/0){this.ray=new Bc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(t,e=!0,n=[]){return lc(t,this,n,e),n.sort(Ih),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lc(t[s],this,n,e);return n.sort(Ih),n}}function Ih(i,t){return i.distance-t.distance}function lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);const lf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class rr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Cx=new jd(-1,1,1,-1,0,1);class Rx extends Ee{constructor(){super(),this.setAttribute("position",new jn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jn([0,2,0,0,2,0],2))}}const Lx=new Rx;class Wc{constructor(t){this._mesh=new Oe(Lx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class cf extends rr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zr.clone(t.uniforms),this.material=new oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Wc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Uh extends rr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Px extends rr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Dx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cf(lf),this.copyPass.material.blending=Wn,this.clock=new af}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Uh!==void 0&&(a instanceof Uh?n=!0:a instanceof Px&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mo extends rr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ot}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Ix={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ot(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Xs extends rr{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new Ot(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,a,{type:$n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new yn(r,a,{type:$n});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const m=new yn(r,a,{type:$n});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=Ix;this.highPassUniforms=zr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new oe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=lf;this.copyUniforms=zr.clone(h.uniforms),this.blendMaterial=new oe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ke,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ot,this.oldClearAlpha=1,this.basic=new Hc,this.fsQuad=new Wc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Xs.BlurDirectionX=new Ct(1,0);Xs.BlurDirectionY=new Ct(0,1);const Ux={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Fx extends rr{constructor(){super();const t=Ux;this.uniforms=zr.clone(t.uniforms),this.material=new Ax({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Wc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ed?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Td&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Vi=-5.2,vi=12.5,Nx=.16,Ox=.45,kx=4.6,Bx=3,zx=0,Gi=.118,uf=1.72,cc=uf*1.05,hf=.6,df=.42,Qn={value:8},yo=`
  const float RISE = ${Nx.toFixed(4)};
  const float OMEGA = ${Ox.toFixed(4)};
  const float TWIST = ${kx.toFixed(4)};
  const float KK = ${Bx.toFixed(4)};
  const float ZQ = ${hf.toFixed(4)};
  const float T_BALL = ${Gi.toFixed(4)};
  const float BALL_R = ${uf.toFixed(4)};
  const float BASE_R = ${cc.toFixed(4)};
  const float RING_TILT = -0.24;       // the ring leans toward the viewer
  uniform float uMouth;
  float funnelF(float t) { float a = 1.0 - t; return t + KK * (1.0 - a * a * a * a) / 4.0; }
  float funnelRadius(float t) {
    float k = max(t - T_BALL, 0.0) / (1.0 - T_BALL);
    return BASE_R + (uMouth + 0.34 - BASE_R) * (0.16 * k + 0.84 * pow(k, 1.75));
  }
  float funnelZ(float t) { return mix(1.0, ZQ, smoothstep(T_BALL, 0.55, t)); }      // round at the ball, squashed at the mouth
  // orbit speed for idea comets (faster near the tip)
  float funnelOmega(float t) { float a = 1.0 - t; return 0.7 + 2.2 * a * a; }
  vec3 funnelCenter(float t, float time) {
    // a curved horn: the upper body bends and flares out to the right, swaying slowly
    float m = uMouth / 8.0;
    float sway = (sin(time * 0.32 + t * 2.2) * 0.45 * t * m + sin(time * 0.85 + t * 5.0) * 0.1 * (1.0 - t));
    return vec3(
      ${df.toFixed(3)} * uMouth * pow(t, 2.2) + sway,
      0.0,
      (0.6 * t * t + cos(time * 0.27 + t * 2.0) * 0.3 * t) * m
    );
  }
  // living colours: one hue (degrees) per height stop, moved every frame by colors.js
  uniform float uHue[5];
  vec3 hueColor(float h) {
    vec3 c = clamp(abs(mod(h / 60.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
    c = c * c * (3.0 - 2.0 * c);
    return mix(c, vec3(1.0), 0.04 + 0.16 * c.b * (1.0 - c.g));       // pure blue looks too dark on black
  }
  float hueAt(float t) {
    float h = mix(uHue[0], uHue[1], smoothstep(0.05, 0.19, t));
    h = mix(h, uHue[2], smoothstep(0.17, 0.40, t));
    h = mix(h, uHue[3], smoothstep(0.38, 0.68, t));
    return mix(h, uHue[4], smoothstep(0.66, 1.0, t));
  }
  vec3 palette(float t) { return hueColor(hueAt(t)); }

  vec3 ballCenter(float time) { return funnelCenter(T_BALL, time) + vec3(0.0, ${(Vi+vi*Gi).toFixed(4)}, 0.0); }
  // dims what passes in front of the ball, so its round black face stays readable
  float overBall(vec3 v, vec3 ball) {
    vec3 d = normalize(v);
    float off = length(ball - d * dot(ball, d));
    return mix(0.2, 1.0, smoothstep(BALL_R * 0.62, BALL_R * 0.98, off));
  }
  // 1 = visible, 0 = behind the black ball (both points in view space)
  float pastBall(vec3 v, vec3 ball) {
    vec3 d = normalize(v);
    float s = dot(ball, d);
    float off = length(ball - d * s);
    return 1.0 - smoothstep(0.0, 0.35, length(v) - s) * (1.0 - smoothstep(BALL_R * 0.93, BALL_R, off));
  }
`;function Hx(i){const t=Math.max(i-Gi,0)/(1-Gi);return cc+(Qn.value+.34-cc)*(.16*t+.84*Math.pow(t,1.75))}function Vx(i){return 1+(hf-1)*bn(Gi,.55,i)}function Gx(i){const t=1-i;return .7+2.2*t*t}function Xc(i,t,e){const n=Qn.value/8,s=Math.sin(t*.32+i*2.2)*.45*i*n+Math.sin(t*.85+i*5)*.1*(1-i);return e.x=df*Qn.value*Math.pow(i,2.2)+s,e.y=0,e.z=(.6*i*i+Math.cos(t*.27+i*2)*.3*i)*n,e}const bn=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},zn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Wx(i){let t=[1,1,1];return t=zn(t,[1,.2,.55],bn(0,.035,i)),t=zn(t,[1,.06,.05],bn(.035,.08,i)),t=zn(t,[1,.42,0],bn(.08,.14,i)),t=zn(t,[1,.9,0],bn(.14,.24,i)),t=zn(t,[.55,1,0],bn(.24,.36,i)),t=zn(t,[.05,1,.12],bn(.36,.48,i)),t=zn(t,[0,1,.6],bn(.62,.74,i)),t=zn(t,[0,.85,1],bn(.74,.86,i)),t=zn(t,[.1,.3,1],bn(.86,1,i)),t}function so(i,t=1){const[e,n,s]=Wx(i),r=a=>Math.round(Math.min(255,(.2+.8*a)*255));return`rgba(${r(e)}, ${r(n)}, ${r(s)}, ${t})`}const Xx=[.06,.19,.4,.68,1],uc=[[25,52,112,165,212],[58,128,172,200,250],[168,198,232,272,302],[212,262,298,326,350],[288,324,350,374,398],[334,360,380,404,470]],$x=8,qx=.45,Kn={value:new Float32Array(uc[0])};function Yx(i,t){const e=uc.length,n=Math.floor(t),s=t-n,r=o=>uc[(o%e+e)%e][i]+360*Math.floor(o/e),a=s*.5+.5*s*s*(3-2*s);return r(n)+(r(n+1)-r(n))*a}function ff(i){for(let e=0;e<5;e++){const n=Yx(e,i-qx*(1-Xx[e]));Kn.value[e]=n}const t=360*Math.floor(Kn.value[0]/360);if(t)for(let e=0;e<5;e++)Kn.value[e]-=t}function jx(i){ff(i/$x)}const pf=i=>Math.min(1,Math.max(0,i)),Ua=(i,t,e)=>{const n=pf((e-i)/(t-i));return n*n*(3-2*n)};function mf(i,t=[0,0,0]){for(let n=0;n<3;n++){const s=((i/60+[0,4,2][n])%6+6)%6,r=pf(Math.abs(s-3)-1);t[n]=r*r*(3-2*r)}const e=.04+.16*t[2]*(1-t[1]);for(let n=0;n<3;n++)t[n]+=(1-t[n])*e;return t}function Kx(i,t=[0,0,0]){const e=Kn.value;let n=e[0]+(e[1]-e[0])*Ua(.05,.19,i);return n+=(e[2]-n)*Ua(.17,.4,i),n+=(e[3]-n)*Ua(.38,.68,i),n+=(e[4]-n)*Ua(.66,1,i),mf(n,t)}const Oi=12,ul=24,Zx=`
  uniform float uPhase;
  uniform float uTime;
  uniform float uTrailLen;
  uniform vec2  uRes;
  uniform float uGrow;
  uniform float uPulse;
  uniform float uDensity;
  uniform float uSparkA;
  uniform float uRimA;
  uniform float uLinePx;
  uniform float uFade;       // whole-tornado fade (cross-fades)
  uniform float uCount;      // brightness compensation when fewer particles are drawn
  uniform vec3  uCamVel;     // camera velocity (world units / s) for motion blur
  uniform float uBlur;       // motion blur exposure (s)
  uniform float uGain;       // extra brightness while the camera is inside the funnel
  // interaction (CSS px, origin at screen centre, y up)
  uniform float uInteract;
  uniform float uPx;         // device px per CSS px
  uniform vec2  uPointer;
  uniform float uPush;       // repulsion strength (spring driven: overshoots a little)
  uniform vec4  uWake[4];    // recent pointer path: xy position, zw velocity (decaying)
  uniform vec4  uShock[2];   // xy centre, z age (s), w strength

  attribute vec4 aData;      // x: angle, y: start height / spark phase, z: radius jitter, w: speed jitter
  attribute vec2 aRib;       // x: segment 0..SEG (0 = head), y: side -1 / +1
  attribute float aKind;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;

  ${yo}

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  float gShockGlow;

  // Screen-space displacement of a streak sample by the pointer:
  // repulsion around the cursor, a swirling wake behind fast moves, shockwaves.
  vec2 disturb(vec2 sp, float seed) {
    vec2 off = vec2(0.0);
    const float R = 120.0;
    vec2 d = sp - uPointer;
    float r2 = dot(d, d);
    off += d * inversesqrt(r2 + 1.0) * (0.5 * R) * exp(-r2 / (R * R)) * uPush;

    for (int i = 0; i < 4; i++) {
      vec4 w = uWake[i];
      vec2 dw = sp - w.xy;
      float fw = exp(-dot(dw, dw) / (170.0 * 170.0));
      float v = length(w.zw);
      off += w.zw * 0.05 * fw;                                   // dragged along
      float side = sign(w.z * dw.y - w.w * dw.x);                // counter-rotating pair
      off += vec2(-dw.y, dw.x) * side * min(v * 0.00018, 0.6) * fw;
    }

    for (int i = 0; i < 2; i++) {
      vec4 sh = uShock[i];
      if (sh.w <= 0.0) continue;
      vec2 ds = sp - sh.xy;
      float dist = length(ds) + 1e-3;
      const float SPEED = 1100.0;
      float ring = exp(-pow((dist - sh.z * SPEED) / 46.0, 2.0));
      float after = sh.z - dist / SPEED;                          // time since the ring passed
      float scatter = after > 0.0 ? (1.0 - exp(-after * 22.0)) * exp(-after * 3.2) : 0.0;
      float reach = exp(-dist / 700.0);
      float a = (hash(seed) - 0.5) * 1.4;
      vec2 dir = ds / dist;
      dir = vec2(dir.x * cos(a) - dir.y * sin(a), dir.x * sin(a) + dir.y * cos(a));
      off += dir * sh.w * reach * (ring * 26.0 + scatter * 90.0 * (0.4 + 0.6 * hash(seed * 1.7)));
      gShockGlow += ring * sh.w * reach * exp(-sh.z * 1.2);
    }
    float m = length(off);
    return m > 170.0 ? off * (170.0 / m) : off;
  }

  vec3 path(float back, out float tOut, out float vis) {
    float a0 = aData.x;
    float rj = aData.z;
    float sj = aData.w;
    float time = uTime - back;
    float grow = 1.0 + 0.1 * uGrow;
    vis = 1.0;

    if (aKind > 1.5 && aKind < 2.5) {
      // skirt: short streaks caught in the spin around the ball, thinning out sideways
      float P = uPhase - back;
      float out1 = 1.16 + 1.9 * rj * rj;
      float ang = a0 + P * 2.1 * sj / (out1 * out1 * 0.6 + 0.4);
      float r = BALL_R * out1 * (1.0 + 0.05 * sin(time * 0.9 + a0 * 4.0));
      vec3 c = ballCenter(time);
      tOut = clamp((out1 - 1.16) / 1.9, 0.0, 1.0);
      float lift = (hash(a0 * 5.3) - 0.5) * (0.10 + 0.9 * tOut * tOut) - 0.12;
      vis = 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * (1.5 + 4.0 * hash(a0 * 9.1)) + a0 * 40.0), 3.0);
      return c + vec3(cos(ang) * r, lift + RING_TILT * sin(ang) * r, sin(ang) * r);
    }

    float P = uPhase - back;

    if (aKind > 2.5) {
      // rim: fast swirl around the mouth opening
      float t = 0.99 + 0.02 * rj;
      float ang = a0 + 0.75 * P * sj;
      float r = funnelRadius(t) * grow * (1.0 + 0.1 * rj + 0.03 * sin(ang * 3.0 + time));
      vec3 c = funnelCenter(t, time);
      float y = ${Vi.toFixed(3)} + ${vi.toFixed(3)} * t + 0.4 * sin(ang * 2.0 + a0 * 7.0 + time * 0.7) + 0.3 * rj;
      tOut = 1.0;
      return c + vec3(cos(ang) * r, y, sin(ang) * r * funnelZ(t));
    }

    // body: stream down the horn on a steep helix. u runs uniformly; t = u^0.55
    // spends longer near the wide mouth (so it stays dense) and rushes down the tip.
    float u = fract(aData.y - RISE * 0.7 * P * (0.8 + 0.4 * hash(a0 * 13.1 + rj)));
    float t = u > 0.07 ? T_BALL + (1.0 - T_BALL) * pow((u - 0.07) / 0.93, 0.62) : T_BALL * u / 0.07;
    if (t < T_BALL) {
      // the base: most streaks spin out onto the ring, the rest hug the ball's underside
      float q = 1.0 - t / T_BALL;
      float ang = a0 + OMEGA * P * sj + TWIST * funnelF(t) + 0.9 * q;
      tOut = t;
      if (hash(a0 * 2.3 + rj * 5.1) < 0.78) {
        float R = BASE_R * (1.0 + 0.06 * rj + 1.55 * pow(q, 1.35));
        vis = 1.25 * pow(1.0 - q, 0.9);
        float z = sin(ang) * R;
        return ballCenter(time) + vec3(cos(ang) * R, RING_TILT * z * smoothstep(0.0, 0.35, q) + 0.10 * rj * q, z);
      }
      float ph = mix(2.9, 1.5708, 1.0 - q);
      float R = BASE_R * (1.0 + 0.05 * rj * rj);
      vis = 0.42 * smoothstep(1.0, 0.5, q);
      return ballCenter(time) + vec3(cos(ang) * R * sin(ph), R * cos(ph), sin(ang) * R * sin(ph));
    }
    float ang = a0 + OMEGA * P * sj + TWIST * funnelF(t);
    float r = funnelRadius(t) * grow * (1.0 + 0.12 * rj);
    vec3 c = funnelCenter(t, time);
    float y = ${Vi.toFixed(3)} + ${vi.toFixed(3)} * t;
    vis = smoothstep(0.0, 0.02, u) * (1.0 - smoothstep(0.93, 1.0, u));
    tOut = t;
    return c + vec3(cos(ang) * r, y, sin(ang) * r * funnelZ(t));
  }

  void main() {
    float k = aRib.x / ${Oi.toFixed(1)};             // 0 head .. 1 tail
    float h1 = hash(aData.x * 7.31 + aData.z);
    float len = uTrailLen * (0.6 + 0.8 * h1);
    if (aKind > 1.5 && aKind < 2.5) len = 0.16 + 0.34 * h1;
    if (aKind > 2.5) len = uTrailLen * (0.5 + 0.9 * h1);
    float back = k * len;
    float eps = len / ${Oi.toFixed(1)} * 0.5;

    float t, vis, t2, vis2;
    vec3 p0 = path(back, t, vis);
    vec3 p1 = path(back + eps, t2, vis2);
    // camera motion blur: a trail sample from 'back' ago is drawn where it was
    // relative to the moving camera, so fast flight stretches streaks into speed lines
    float kb = back / max(len, 1e-4);
    p0 += uCamVel * (uBlur * kb);
    p1 += uCamVel * (uBlur * (kb + eps / max(len, 1e-4)));

    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(p0, 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(p1, 1.0);
    vSide = aRib.y;
    vec3 vp = (modelViewMatrix * vec4(p0, 1.0)).xyz, vb = (modelViewMatrix * vec4(ballCenter(uTime), 1.0)).xyz;
    float seen = pastBall(vp, vb);
    if (aKind < 1.5) seen *= overBall(vp, vb);
    // at / behind the camera (during the dive): emit the true clip position with
    // no screen-space offset so the GPU clips the ribbon correctly, and fade out
    if (c0.w < 0.05 || c1.w < 0.05) {
      gl_Position = c0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    float nearFade = smoothstep(0.15, 1.2, c0.w);
    vec2 s0 = c0.xy / c0.w * uRes * 0.5;
    vec2 s1 = c1.xy / c1.w * uRes * 0.5;

    // pointer / touch field, evaluated in CSS pixels on screen
    gShockGlow = 0.0;
    if (uInteract > 0.001) {
      float seed = aData.x * 13.7 + aData.z * 5.3 + aData.y;
      vec2 o0 = disturb(s0 / uPx, seed);
      float g0 = gShockGlow;
      vec2 o1 = disturb(s1 / uPx, seed);
      gShockGlow = g0 * uInteract;
      s0 += o0 * uPx * uInteract;
      s1 += o1 * uPx * uInteract;
      c0.xy = s0 / (uRes * 0.5) * c0.w;
    }

    vec2 dir = s0 - s1;
    // hide a segment that would bridge the wrap from the tip back to the mouth
    float jump = aKind < 1.5 ? step(0.4, abs(t - t2)) : 0.0;
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);

    float halfPx, thin;
    {
      // hair-thin fibres: 1-2 px wide, tapering to the tail
      halfPx = uLinePx * (0.45 + 0.55 * hash(aData.x * 3.7)) * (0.35 + 0.65 * pow(1.0 - k, 0.7));
      if (aKind > 2.5) halfPx *= 1.4;
      // under about a pixel a line breaks into dots: draw it a pixel wide and dimmer instead
      thin = min(1.0, halfPx / 0.62);
      halfPx = max(halfPx, 0.62);
    }
    c0.xy += nrm * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;

    vec3 col;
    float intensity;
    float head = pow(1.0 - k, 6.0);
    if (aKind > 1.5 && aKind < 2.5) {
      float s = t;
      col = mix(hueColor(mix(uHue[0], uHue[1], hash(aData.x * 5.1))), vec3(1.0), 0.35 * step(0.7, hash(aData.z * 3.3)));
      intensity = 2.6 * (1.0 - 0.8 * s);
    } else if (aKind > 2.5) {
      col = hueColor(mix(uHue[3], uHue[4], 0.35 + 0.75 * hash(aData.x * 5.1)));
      col = mix(col, vec3(1.0), 0.18 * step(0.8, hash(aData.z * 3.3)));
      intensity = 3.2;
    } else {
      col = palette(t);
      // the outer right edge of the flaring mouth runs ahead to the rim's colour
      vec3 pr = p0 - funnelCenter(t, uTime);
      float right = smoothstep(0.2, 1.0, pr.x / max(funnelRadius(t), 0.01));
      col = mix(col, hueColor(uHue[4] + 14.0), right * smoothstep(0.62, 0.92, t));
      intensity = 1.9 + 0.7 * (1.0 - smoothstep(T_BALL * 0.6, T_BALL * 2.2, t));
      if (aKind > 0.5) intensity *= 0.8;
      // a few bright fibres among many dim ones gives the hair-like texture
      intensity *= 0.45 + 1.1 * pow(hash(aData.x * 17.3 + aData.z * 3.1), 2.0);
    }
    float glint = step(0.965, hash(aData.x * 91.7 + aData.y * 13.0));
    intensity *= 1.0 + head * (0.4 + 1.6 * glint);
    col = mix(col, vec3(1.0), head * (0.08 + 0.4 * glint));
    vColor = col * intensity * (1.0 + 0.45 * uGrow) * (1.0 + uPulse) * (1.0 + 3.5 * min(gShockGlow, 1.2));

    // thin rope near the tip collects far more streaks per pixel than the wide mouth
    float a;
    if (aKind > 2.5) a = uRimA;
    else if (aKind > 1.5) a = uSparkA;
    else a = uDensity * (0.25 + 0.75 * smoothstep(0.0, 0.3 * uMouth, funnelRadius(t)));
    float tail = pow(1.0 - k, 1.2);
    vAlpha = a * uCount * tail * thin * vis * vis2 * seen * (1.0 - jump) * nearFade * uFade * uGain;
  }
`,Jx=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  void main() {
    float edge = 1.0 - vSide * vSide;
    gl_FragColor = vec4(clamp(vColor * vAlpha * edge, 0.0, 32.0), 1.0);
  }
`;function Mr(){const i=1-Math.random(),t=Math.random();return Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*t)}const hl=i=>Math.max(-2.2,Math.min(2.2,i))/2.2;class Qx{constructor({count:t=16e3}={}){this.count=t,this.phase=0,this.spin=1,this.targetSpin=1,this.pulse=0;const e=Math.min(1600,Math.round(t*.067)),n=Math.round(t*.1),s=Math.round(t*.35),r=t-e-n-s,a=Array.from({length:ul},(_,S)=>({a:S/ul*Math.PI*2+(Math.random()-.5)*.3,rj:hl(Mr())*.5,sj:.95+Math.random()*.1})),o=(Oi+1)*2,l=t*o,c=new Float32Array(l*4),h=new Float32Array(l*2),f=new Float32Array(l),d=new Uint32Array(t*Oi*6),m=new Uint8Array(t);m.fill(1);let v=0;for(let _=0;_<s;_++)m[v++]=0;v+=r;for(let _=0;_<n;_++)m[v++]=3;for(let _=0;_<e;_++)m[v++]=2;for(let _=t-1;_>0;_--){const S=Math.floor(Math.random()*(_+1)),I=m[_];m[_]=m[S],m[S]=I}let g=0,p=0,u=0;for(let _=0;_<t;_++){let S=m[_],I,R,A,L;if(S===0){const M=a[u++%ul];I=M.a+Mr()*.12,A=M.rj+Mr()*.08,L=M.sj,R=Math.random()}else S===1?(I=Math.random()*Math.PI*2,A=hl(Mr()),L=.9+Math.random()*.2,R=Math.random()):S===3?(I=Math.random()*Math.PI*2,A=hl(Mr()),L=.8+Math.random()*.4,R=Math.random()):(I=Math.random()*Math.PI*2,A=Math.random(),L=.7+Math.random()*.6,R=Math.random());const y=g;for(let M=0;M<=Oi;M++)for(const P of[-1,1])c[g*4]=I,c[g*4+1]=R,c[g*4+2]=A,c[g*4+3]=L,h[g*2]=M,h[g*2+1]=P,f[g]=S,g++;for(let M=0;M<Oi;M++){const P=y+M*2,W=P+1,B=P+2,V=P+3;d.set([P,W,B,W,V,B],p),p+=6}}const E=new Ee;E.setAttribute("position",new $t(new Float32Array(l*3),3)),E.setAttribute("aData",new $t(c,4)),E.setAttribute("aRib",new $t(h,2)),E.setAttribute("aKind",new $t(f,1)),E.setIndex(new $t(d,1)),E.boundingSphere=new qi(new N,16),this.uniforms={uPhase:{value:0},uTime:{value:0},uTrailLen:{value:.8},uRes:{value:new Ct(1,1)},uGrow:{value:0},uPulse:{value:0},uDensity:{value:.06*Math.pow(24e3/t,.8)},uSparkA:{value:.3*Math.pow(1600/e,.6)},uRimA:{value:.022*Math.pow(2400/n,.8)},uLinePx:{value:.75},uFade:{value:1},uCount:{value:1},uCamVel:{value:new N},uBlur:{value:0},uGain:{value:1},uInteract:{value:0},uPx:{value:1},uPointer:{value:new Ct(1e5,1e5)},uPush:{value:0},uWake:{value:[0,1,2,3].map(()=>new ge(1e5,1e5,0,0))},uShock:{value:[0,1].map(()=>new ge(0,0,0,0))},uMouth:Qn,uHue:Kn},this.material=new oe({uniforms:this.uniforms,vertexShader:Zx,fragmentShader:Jx,transparent:!0,depthWrite:!1,depthTest:!1,blending:ke}),this.geo=E,this.mesh=new Oe(E,this.material),this.mesh.frustumCulled=!1,this.hover=0,this.group=new Mn,this.group.rotation.x=zx,this.group.add(this.mesh)}setViewport(t,e,n=1){this.uniforms.uLinePx.value=.75*Math.max(1,n),this.uniforms.uPx.value=n,this.uniforms.uRes.value.set(t,e)}setActiveFraction(t){t=Math.min(1,Math.max(.1,t)),this.activeFraction=t;const e=Math.round(this.count*t);this.geo.setDrawRange(0,e*Oi*6),this.uniforms.uCount.value=Math.pow(1/t,.8)}get activeCount(){return Math.round(this.count*(this.activeFraction??1))}set fade(t){this.uniforms.uFade.value=t}get fade(){return this.uniforms.uFade.value}setGrow(t){this.uniforms.uGrow.value=t}get grow(){return this.uniforms.uGrow.value}flash(t=.6){this.pulse=Math.min(1.2,this.pulse+t)}update(t,e){this.spin+=(this.targetSpin-this.spin)*Math.min(1,t*2.5),this.phase+=t*this.spin,this.uniforms.uPhase.value=this.phase,this.uniforms.uTime.value=e,this.uniforms.uTrailLen.value=1.3/Math.max(1,Math.sqrt(this.spin)),this.pulse*=Math.exp(-t*3),this.uniforms.uPulse.value=this.pulse}}let vs=null;function ar(){if(vs)return vs;const i=64,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.85)"),n.addColorStop(.45,"rgba(255,255,255,0.28)"),n.addColorStop(.75,"rgba(255,255,255,0.06)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i),vs=new rf(t),vs.minFilter=di,vs.generateMipmaps=!0,vs}const Qr=`
  uniform sampler2D uSprite;
  float spriteMask() { return texture2D(uSprite, gl_PointCoord).a; }
  vec3 safeColor(vec3 c) { return clamp(c, 0.0, 32.0); }
`,_s=30,tM=.7,gf=.62,vf=.6,eM=`
  uniform float uPhase;
  uniform float uTime;
  uniform float uGrow;
  uniform float uScale;
  uniform float uSize;
  uniform float uTrailLen;

  attribute vec4 aIdea;    // x: angle, y: height t, z: birth time (uTime units), w: unused
  attribute float aTrail;

  varying vec3 vColor;
  varying float vAlpha;

  ${yo}

  void main() {
    float a0 = aIdea.x;
    float t = aIdea.y;
    float birth = min(aIdea.z, 1.0e8);

    float back = aTrail * uTrailLen;
    float sampleTime = uTime - back;
    float tb = t + 0.015 * sin(sampleTime * 0.6 + a0 * 5.0);      // gentle bob
    float w = funnelOmega(t) * ${vf.toFixed(3)};
    float angle = a0 + (uPhase - back) * w;

    float grow = 1.0 + 0.14 * uGrow;
    float r = funnelRadius(tb) * grow * ${gf.toFixed(3)};
    vec3 pos = funnelCenter(tb, sampleTime) + vec3(cos(angle) * r, ${Vi.toFixed(3)} + ${vi.toFixed(3)} * tb * grow, sin(angle) * r * funnelZ(tb));

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float head = pow(1.0 - aTrail, 5.0);
    gl_PointSize = uSize * (0.35 + 0.65 * (1.0 - aTrail) + 0.8 * head) * uScale / -mv.z;

    vec3 col = palette(t);
    vColor = mix(col, vec3(1.0), 0.1 + 0.35 * head) * (2.2 + 1.2 * head);

    // appear smoothly, and let the tail grow out from the head after birth
    float born = smoothstep(birth, birth + 0.3, uTime) * smoothstep(birth, birth + 0.25, sampleTime);
    vAlpha = born * pow(1.0 - aTrail, 1.3) * pastBall(mv.xyz, (modelViewMatrix * vec4(ballCenter(uTime), 1.0)).xyz);
  }
`,nM=`
  ${Qr}
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(safeColor(vColor * spriteMask() * vAlpha * uFade), 1.0);
  }
`;class iM{constructor(){this.ideas=[],this.geo=new Ee,this.uniforms={uPhase:{value:0},uTime:{value:0},uGrow:{value:0},uScale:{value:500},uSize:{value:.1},uMouth:Qn,uHue:Kn,uFade:{value:1},uTrailLen:{value:tM},uSprite:{value:ar()}},this.material=new oe({uniforms:this.uniforms,vertexShader:eM,fragmentShader:nM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ke}),this.points=new sr(this.geo,this.material),this.points.frustumCulled=!1,this.points.renderOrder=2,this._center=new N,this.setIdeas([])}setIdeas(t,e=new Map){this.ideas=t.slice(-600);const n=this.ideas.length,s=Math.max(1,n*_s),r=new Float32Array(s*4),a=new Float32Array(s);let o=0;this.index=new Map,this.ideas.forEach((l,c)=>{this.index.set(l.id,c);const h=e.has(l.id)?e.get(l.id):-1e6,f=Number.isFinite(h)?h:1e8;for(let d=0;d<_s;d++,o++)r[o*4]=l.orbitA,r[o*4+1]=l.orbitT,r[o*4+2]=f,a[o]=d/_s}),this.geo.setAttribute("position",new $t(new Float32Array(s*3),3)),this.geo.setAttribute("aIdea",new $t(r,4)),this.geo.setAttribute("aTrail",new $t(a,1)),this.geo.setDrawRange(0,n*_s)}setBirth(t,e){const n=this.index.get(t);if(n===void 0)return;const s=this.geo.getAttribute("aIdea");for(let r=0;r<_s;r++)s.array[(n*_s+r)*4+2]=e;s.needsUpdate=!0}positionAt(t,e,n,s,r){const a=t.orbitT+.015*Math.sin(n*.6+t.orbitA*5),o=Gx(t.orbitT)*vf,l=t.orbitA+e*o,c=1+.14*s,h=Hx(a)*c*gf;return Xc(a,n,this._center),r.set(this._center.x+Math.cos(l)*h,Vi+vi*a*c,this._center.z+Math.sin(l)*h*Vx(a))}update(t,e,n,s){this.uniforms.uPhase.value=t,this.uniforms.uTime.value=e,this.uniforms.uGrow.value=n,this.uniforms.uScale.value=s}}const sM=1.45,xs=70;function rM(i,t){const e=i.length>48?i.slice(0,47)+"…":i,n='600 56px ui-sans-serif, -apple-system, "Segoe UI", Roboto, sans-serif',s=document.createElement("canvas"),r=s.getContext("2d");r.font=n;const a=Math.ceil(r.measureText(e).width)+80;s.width=Math.min(2048,a),s.height=120,r.font=n,r.textAlign="center",r.textBaseline="middle";const o=`rgb(${t.map(c=>Math.round(80+c*175)).join(",")})`;r.shadowColor=o,r.shadowBlur=24,r.fillStyle=o,r.fillText(e,s.width/2,60),r.shadowBlur=0,r.fillStyle="#fff",r.fillText(e,s.width/2,60);const l=new rf(s);return l.colorSpace=sn,{tex:l,aspect:s.width/s.height}}const aM=`
  attribute float aAge;
  uniform float uScale;
  uniform float uSize;
  varying float vAge;
  void main() {
    vAge = aAge;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (1.0 - 0.8 * aAge) * uScale / -mv.z;
  }
`,oM=`
  ${Qr}
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAge;
  void main() {
    float a = spriteMask() * pow(1.0 - vAge, 1.5) * uOpacity;
    vec3 c = mix(uColor, vec3(1.0), 0.5 * (1.0 - vAge));
    gl_FragColor = vec4(safeColor(c * a * 1.6), 1.0);
  }
`;class lM{constructor({idea:t,start:e,onLand:n}){this.idea=t,this.start=e.clone(),this.onLand=n,this.age=0,this.done=!1,this.side=Math.random()<.5?-1:1;const s=Kx(t.orbitT);this.color=new Ot(s[0],s[1],s[2]);const{tex:r,aspect:a}=rM(t.title,s);this.aspect=a,this.sprite=new nf(new Gc({map:r,color:new Ot(.55,.55,.55),transparent:!0,depthTest:!1,depthWrite:!1,blending:ke})),this.sprite.renderOrder=3,this.history=new Float32Array(xs*3);for(let c=0;c<xs;c++)this.history.set([e.x,e.y,e.z],c*3);const o=new Float32Array(xs);for(let c=0;c<xs;c++)o[c]=c/(xs-1);const l=new Ee;l.setAttribute("position",new $t(this.history,3)),l.setAttribute("aAge",new $t(o,1)),this.trail=new sr(l,new oe({uniforms:{uScale:{value:500},uSize:{value:.12},uColor:{value:this.color},uOpacity:{value:0},uSprite:{value:ar()}},vertexShader:aM,fragmentShader:oM,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke})),this.trail.frustumCulled=!1,this.trail.renderOrder=3,this.group=new Mn,this.group.add(this.trail,this.sprite),this.pos=new N,this.ctrl=new N}update(t,e,n){if(this.done)return;this.age+=t;const s=Math.min(1,this.age/sM),r=s<.12?0:(()=>{const d=(s-.12)/.88;return d*d*(3-2*d)*.35+d*d*.65})();this.ctrl.set((this.start.x+e.x)/2+this.side*3.2,Math.max(this.start.y,e.y)+1.5,(this.start.z+e.z)/2+1.5);const a=(1-r)*(1-r),o=2*(1-r)*r,l=r*r;this.pos.set(a*this.start.x+o*this.ctrl.x+l*e.x,a*this.start.y+o*this.ctrl.y+l*e.y,a*this.start.z+o*this.ctrl.z+l*e.z);const c=Math.min(1,this.age/.18),h=(.22-.17*r)*(.7+.3*c);this.sprite.position.copy(this.pos),this.sprite.scale.set(h*this.aspect,h,1),this.sprite.material.opacity=c*(1-be.smoothstep(s,.35,.8)),this.history.copyWithin(3,0,(xs-1)*3),this.history[0]=this.pos.x,this.history[1]=this.pos.y,this.history[2]=this.pos.z,this.trail.geometry.attributes.position.needsUpdate=!0;const f=this.trail.material.uniforms;f.uScale.value=n,f.uOpacity.value=be.smoothstep(s,.1,.3)*(1-be.smoothstep(s,.9,1)),s>=1&&this.finish()}finish(){this.done||(this.done=!0,this.onLand?.(this.idea))}dispose(){this.group.removeFromParent(),this.sprite.material.map.dispose(),this.sprite.material.dispose(),this.trail.geometry.dispose(),this.trail.material.dispose()}}const hc=-8,or=[{key:"ideas",label:"Ideas",side:-1,hueA:new Ot(0,.85,1),hueB:new Ot(.15,.3,1)},{key:"words",label:"Vocabulary Vault",side:0,hueA:new Ot(.05,1,.22),hueB:new Ot(0,.6,.35)},{key:"vault",label:"Learning Vault",side:1,hueA:new Ot(1,.75,.1),hueB:new Ot(1,.3,.05)}],ki=9,cM=64,uM=`
  uniform float uTime;
  uniform float uTravel;
  uniform float uSpeed;      // units / s
  uniform float uFade;
  uniform float uFork;
  uniform float uOpen;
  uniform float uRange;      // how far out along the palette the edges reach
  uniform float uTan;        // tan(half the vertical field of view)
  uniform float uLinePx;
  uniform float uCount;
  uniform vec2  uRes;
  attribute vec4 aData;      // x: angle, y: start, z: distance from the axis, w: how far away it is born
  attribute vec2 aRib;       // x: segment 0..SEG (0 = head), y: side
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  ${yo}
  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  vec3 place(float depth, float r) {
    float ang = aData.x - 1.15 * log(max(depth, 0.0) + 0.6) + uTime * 0.32;
    r *= 1.0 + 0.07 * sin(ang * 3.0 + depth * 0.25 - uTime * 0.7);     // the walls breathe a little
    return vec3(cos(ang) * r, sin(ang) * r, -depth);
  }

  void main() {
    float h = hash(aData.x * 7.31 + aData.y * 3.7);
    float h2 = hash(aData.x * 17.3 + aData.z * 3.1);
    float k = aRib.x / ${ki.toFixed(1)};
    float run = aData.w + 1.5;
    float life = fract(aData.y + uTravel * (0.75 + 0.5 * h) / run);
    float head = aData.w - life * run;                                 // depth of the head
    // length grows with depth, so far streaks stay visible, and with speed (motion blur)
    float len = (0.10 + 0.16 * h2) * (max(head, 0.0) + 1.2) + uSpeed * 0.022 * (0.5 + h);
    float d0 = head + k * len, d1 = d0 + len * ${(.5/ki).toFixed(5)};
    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(place(d0, aData.z), 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(place(d1, aData.z), 1.0);
    vSide = aRib.y;
    if (c0.w < 0.05 || c1.w < 0.05) { gl_Position = c0; vColor = vec3(0.0); vAlpha = 0.0; return; }

    vec2 dir = c0.xy / c0.w * uRes - c1.xy / c1.w * uRes;
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    float halfPx = uLinePx * (0.45 + 0.6 * h) * (0.35 + 0.65 * pow(1.0 - k, 0.7)) * (1.0 + 0.8 * smoothstep(3.0, 0.4, c0.w));
    float thin = min(1.0, halfPx / 0.62);                             // see tornado.js
    halfPx = max(halfPx, 0.62);
    c0.xy += vec2(-dir.y, dir.x) * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;

    float rho = aData.z / max(d0, 0.05) / uTan;                        // 0 at the light .. 1 at the top edge of the screen
    float t = uRange * pow(clamp(rho * 0.8, 0.0, 1.0), 0.55) + 0.05 * (h - 0.5);
    float hd = pow(1.0 - k, 6.0);
    float glint = step(0.955, hash(aData.x * 91.7 + aData.y * 13.0));
    vec3 col = mix(palette(clamp(t, 0.0, 1.0)), vec3(1.0), hd * (0.10 + 0.45 * glint));
    vColor = col * (1.5 + 2.4 * h2 * h2) * (1.0 + hd * (0.4 + 1.6 * glint));

    float a = 0.42 * uCount * pow(1.0 - k, 1.2);
    a *= smoothstep(0.0, 0.10, life) * smoothstep(0.15, 1.3, c0.w);
    a *= mix(0.3, 1.0, smoothstep(0.02, 0.4, rho)) * (1.0 + 1.5 * smoothstep(0.5, 1.6, rho));   // many streaks meet near the centre, few at the edges
    // opening: the light appears first, then the storm rushes outward
    float front = 2.4 / (0.05 + 1.25 * uOpen) - 1.0;
    a *= smoothstep(front, front + 6.0, d0);
    // the fork: the storm thins out and leaves a quiet clearing around the portals
    a *= 1.0 - uFork * (1.0 - 0.42 * smoothstep(0.55, 1.35, rho));
    vAlpha = a * thin * uFade;
  }
`,hM=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  void main() { gl_FragColor = vec4(clamp(vColor * vAlpha * (1.0 - vSide * vSide), 0.0, 32.0), 1.0); }
`,dM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fM=`
  uniform float uTime;
  uniform float uAlpha;
  uniform float uHover;
  uniform vec3 uColA;
  uniform vec3 uColB;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    // glowing ring
    float ring = exp(-pow((r - 0.78) * 16.0, 2.0)) * (1.0 + 0.6 * uHover);
    // swirling arms inside
    float swirl = 0.5 + 0.5 * sin(a * 4.0 + r * 11.0 - uTime * 5.0);
    float inner = pow(swirl, 4.0) * smoothstep(0.8, 0.1, r) * 0.35;
    float core = exp(-r * r * 22.0) * (0.45 + 0.35 * uHover);
    float halo = exp(-pow((r - 0.78) * 4.0, 2.0)) * 0.12;
    vec3 c = mix(uColB, uColA, smoothstep(0.0, 0.8, r)) * (ring + inner + halo) + vec3(1.0) * core;
    float mask = 1.0 - smoothstep(0.95, 1.0, r);
    gl_FragColor = vec4(c * mask * uAlpha, 1.0);
  }
`;class pM{constructor({count:t=11e3}={}){this.group=new Mn,this.count=t,this.travel=0,this.speed=0,this.targetSpeed=0,this.uniforms={uTime:{value:0},uTravel:{value:0},uSpeed:{value:0},uFade:{value:0},uFork:{value:0},uOpen:{value:1},uRange:{value:1},uTan:{value:.8},uLinePx:{value:.75},uCount:{value:Math.pow(11e3/t,.8)},uRes:{value:new Ct(1,1)},uMouth:Qn,uHue:Kn},this.baseCount=this.uniforms.uCount.value;const e=(ki+1)*2,n=new Float32Array(t*e*4),s=new Float32Array(t*e*2),r=new Uint32Array(t*ki*6);for(let o=0,l=0,c=0;o<t;o++){const h=Math.random()*Math.PI*2,f=Math.random(),m=Math.random()<.75?2.1+.9*Math.random():.45+1.6*Math.sqrt(Math.random()),v=1.7*Math.pow(cM/1.7,Math.pow(Math.random(),1.2)),g=l;for(let p=0;p<=ki;p++)for(const u of[-1,1])n.set([h,f,m,v],l*4),s.set([p,u],l*2),l++;for(let p=0;p<ki;p++){const u=g+p*2;r.set([u,u+1,u+2,u+1,u+3,u+2],c),c+=6}}this.geo=new Ee,this.geo.setAttribute("position",new $t(new Float32Array(t*e*3),3)),this.geo.setAttribute("aData",new $t(n,4)),this.geo.setAttribute("aRib",new $t(s,2)),this.geo.setIndex(new $t(r,1)),this.streaks=new Oe(this.geo,new oe({uniforms:this.uniforms,vertexShader:uM,fragmentShader:hM,side:vn,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke})),this.streaks.frustumCulled=!1,this.group.add(this.streaks);const a=o=>{const l=new nf(new Gc({map:ar(),transparent:!0,depthTest:!1,depthWrite:!1,blending:ke}));return l.position.z=-40,l.scale.setScalar(o),this.group.add(l),l};this.halo=a(30),this.core=a(13),this._rgb=[0,0,0],this.portals=or.map(o=>{const l={uTime:this.uniforms.uTime,uAlpha:{value:0},uHover:{value:0},uColA:{value:o.hueA},uColB:{value:o.hueB}},c=new Oe(new nr(2.4,2.4),new oe({uniforms:l,vertexShader:dM,fragmentShader:fM,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke}));return c.position.set(0,0,hc),c.renderOrder=2,this.group.add(c),{...o,mesh:c,uniforms:l,hover:0,targetHover:0,baseScale:1,alpha:1}}),this.meshes=this.portals.map(o=>o.mesh),this.raycaster=new of,this.hits=[]}set open(t){this.uniforms.uOpen.value=t}get open(){return this.uniforms.uOpen.value}set fade(t){this.uniforms.uFade.value=t}get fade(){return this.uniforms.uFade.value}set fork(t){this.uniforms.uFork.value=t}get fork(){return this.uniforms.uFork.value}layout(t){const e=-hc,s=Math.tan(be.degToRad(62)/2)*e*t.aspect,r=s>4.1,a=r?2.75:Math.min(1.45,s*.5),o=r?1:Math.min(1,(a*2-.25)/2.4);for(const l of this.portals)l.mesh.position.x=l.side*a,l.mesh.position.y=r?0:l.side?1.55:-1.3,l.baseScale=o}setViewport(t,e,n){this.uniforms.uRes.value.set(t,e),this.uniforms.uLinePx.value=.75*Math.max(1,n)}setActiveFraction(t){this.geo.setDrawRange(0,Math.round(this.count*t)*ki*6),this.uniforms.uCount.value=this.baseCount*Math.pow(1/t,.8)}set range(t){this.uniforms.uRange.value=t}get range(){return this.uniforms.uRange.value}update(t,e,n){this.speed+=(this.targetSpeed-this.speed)*Math.min(1,t*3),this.travel+=this.speed*t;const s=this.uniforms;s.uTime.value=e,s.uTravel.value=this.travel,s.uSpeed.value=Math.abs(this.speed),s.uTan.value=Math.tan(be.degToRad(n.fov)/2);const r=this.fade*Math.max(0,1-this.fork*2.2)*Math.min(1,this.open*2);mf(Kn.value[0],this._rgb),this.halo.material.color.setRGB(.6*this._rgb[0]+.12,.6*this._rgb[1]+.12,.6*this._rgb[2]+.12),this.core.material.color.setRGB(1.25,1.2,1.12),this.halo.material.opacity=r,this.core.material.opacity=r;for(let a=0;a<this.portals.length;a++){const o=this.portals[a];o.hover+=(o.targetHover-o.hover)*Math.min(1,t*8),o.uniforms.uHover.value=o.hover,o.uniforms.uAlpha.value=this.fork*this.fade*o.alpha,o.mesh.quaternion.copy(n.quaternion);const l=1+.03*Math.sin(e*3+o.side);o.mesh.scale.setScalar((o.baseScale||1)*l*(1+.12*o.hover))}}pick(t,e){if(this.raycaster.setFromCamera(t,e),this.hits.length=0,this.raycaster.intersectObjects(this.meshes,!1,this.hits),!this.hits.length)return null;const n=this.hits[0].object;for(let s=0;s<this.portals.length;s++)if(this.portals[s].mesh===n)return this.portals[s].key;return null}}const mM=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aStar;     // xyz direction*radius, w: seed
  varying vec3 vCol;
  varying float vA;
  vec3 rainbow(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
  void main() {
    vec3 p = aStar.xyz;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.65 + 0.35 * sin(uTime * (0.6 + aStar.w * 2.0) + aStar.w * 40.0);
    gl_PointSize = max(1.5, (0.04 + 0.1 * pow(fract(aStar.w * 13.0), 3.0)) * uScale / -mv.z);
    vCol = mix(vec3(1.0), rainbow(aStar.w), 0.45);
    vA = tw;
  }
`,gM=`
  ${Qr}
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * uFade * 0.9), 1.0);
  }
`;class vM{constructor({count:t=2500}={}){const e=new Float32Array(t*4);for(let s=0;s<t;s++){const r=new N().randomDirection().multiplyScalar(15+Math.random()*45);e.set([r.x,r.y,r.z,Math.random()],s*4)}const n=new Ee;n.setAttribute("position",new $t(new Float32Array(t*3),3)),n.setAttribute("aStar",new $t(e,4)),this.uniforms={uTime:{value:0},uScale:{value:500},uFade:{value:0},uSprite:{value:ar()}},this.points=new sr(n,new oe({uniforms:this.uniforms,vertexShader:mM,fragmentShader:gM,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke})),this.points.frustumCulled=!1,this.group=new Mn,this.group.add(this.points)}set fade(t){this.uniforms.uFade.value=t}get fade(){return this.uniforms.uFade.value}update(t,e,n){this.uniforms.uTime.value=e,this.uniforms.uScale.value=n,this.group.rotation.y+=t*.01,this.group.rotation.x=Math.sin(e*.05)*.05}}const _M=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aDust;     // xyz base position, w seed
  varying vec3 vCol;
  varying float vA;
  void main() {
    float s = aDust.w;
    vec3 p = aDust.xyz;
    // slow swirl around the vortex axis plus a gentle drift upward
    float ang = uTime * (0.03 + 0.05 * fract(s * 7.0)) * (p.y > 0.0 ? 1.0 : 1.3);
    p.xz = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * p.xz;
    p.y += mod(uTime * (0.05 + 0.12 * fract(s * 3.0)) + s * 20.0, 16.0) - 8.0;
    p.x += sin(uTime * 0.4 + s * 30.0) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((0.012 + 0.016 * pow(fract(s * 13.0), 4.0)) * uScale / -mv.z, 1.0, 2.6);
    vCol = fract(s * 5.0) < 0.65 ? vec3(0.35, 1.0, 0.3) : vec3(0.8, 0.9, 0.85);
    float tw = 0.55 + 0.45 * sin(uTime * (1.0 + 2.0 * fract(s * 11.0)) + s * 50.0);
    vA = tw * smoothstep(0.5, 2.0, -mv.z) * (0.35 + 0.65 * fract(s * 17.0));
  }
`,xM=`
  ${Qr}
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * uFade * 0.8), 1.0);
  }
`;class MM{constructor({count:t=900}={}){const e=new Float32Array(t*4);for(let s=0;s<t;s++){const r=Math.random()<.12,a=r?3+Math.random()*6:2+Math.random()*12,o=Math.random()*Math.PI*2;e.set([Math.cos(o)*a+1,(Math.random()-.5)*18,Math.sin(o)*a+(r?5:0),Math.random()],s*4)}const n=new Ee;n.setAttribute("position",new $t(new Float32Array(t*3),3)),n.setAttribute("aDust",new $t(e,4)),this.uniforms={uTime:{value:0},uScale:{value:800},uFade:{value:1},uSprite:{value:ar()}},this.points=new sr(n,new oe({uniforms:this.uniforms,vertexShader:_M,fragmentShader:xM,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke})),this.points.frustumCulled=!1}update(t,e){this.uniforms.uTime.value=t,this.uniforms.uScale.value=e}}const yM=`
  uniform float uTime;
  uniform float uPhase;
  uniform float uScale;
  uniform float uPx;
  uniform float uHover;
  attribute vec4 aSpark;     // x: angle, y: phase, z: size, w: speed
  varying vec3 vCol;
  varying float vA;
  varying float vStar;
  ${yo}
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  void main() {
    float s = fract(aSpark.y + uTime * 0.11 * aSpark.w);
    float turn = floor(aSpark.y + uTime * 0.11 * aSpark.w);
    float h = hash(aSpark.x * 3.1 + turn * 1.7), h2 = hash(aSpark.x * 7.7 + turn);
    float r = BALL_R * (1.10 + (0.9 + 2.9 * h) * (1.0 - pow(1.0 - s, 1.8)));
    float ang = aSpark.x + turn * 2.4 + uPhase * 0.5 + 1.5 * (1.0 - exp(-s * 2.5));
    float y = (h2 - 0.5) * (0.7 + 2.0 * s) + 0.35 * s - 0.1;
    vec3 ball = ballCenter(uTime);
    vec4 mv = modelViewMatrix * vec4(ball + vec3(cos(ang) * r, y + RING_TILT * sin(ang) * r, sin(ang) * r), 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = pow(0.5 + 0.5 * sin(uTime * (3.0 + 6.0 * h) + aSpark.x * 60.0), 4.0);
    vStar = step(0.55, aSpark.z);
    float size = mix(0.07 + 0.09 * aSpark.z, 0.34 + 0.42 * (aSpark.z - 0.55) / 0.45, vStar) * (0.7 + 0.5 * tw);
    gl_PointSize = clamp(size * uScale / -mv.z, 2.0 * uPx, 46.0 * uPx);
    vCol = mix(hueColor(mix(uHue[0], uHue[1], h)), vec3(1.0), 0.3 + 0.4 * tw);
    vA = smoothstep(0.0, 0.08, s) * pow(1.0 - s, 1.4) * (0.18 + 1.1 * tw) * (1.0 + 0.8 * uHover);
    vA *= pastBall(mv.xyz, (modelViewMatrix * vec4(ball, 1.0)).xyz) * smoothstep(0.5, 2.5, -mv.z);
  }
`,SM=`
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  varying float vStar;
  void main() {
    vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
    float d = length(p);
    float soft = exp(-d * d * 7.0);
    float star = exp(-d * d * 60.0) * 1.4 + (exp(-p.y * 26.0) * exp(-p.x * 3.6) + exp(-p.x * 26.0) * exp(-p.y * 3.6)) * 0.85;
    float m = mix(soft, star, vStar) * (1.0 - smoothstep(0.8, 1.0, max(p.x, p.y)));
    gl_FragColor = vec4(min(vCol * m * vA * uFade * 1.5, 4.0), 1.0);
  }
`;class wM{constructor({count:t=320}={}){const e=new Float32Array(t*4);for(let s=0;s<t;s++)e.set([Math.random()*Math.PI*2,Math.random(),Math.random(),.7+.8*Math.random()],s*4);const n=new Ee;n.setAttribute("position",new $t(new Float32Array(t*3),3)),n.setAttribute("aSpark",new $t(e,4)),this.uniforms={uTime:{value:0},uPhase:{value:0},uScale:{value:800},uPx:{value:1},uFade:{value:1},uHover:{value:0},uMouth:Qn,uHue:Kn},this.points=new sr(n,new oe({uniforms:this.uniforms,vertexShader:yM,fragmentShader:SM,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke})),this.points.frustumCulled=!1}update(t,e,n,s,r){const a=this.uniforms;a.uTime.value=t,a.uPhase.value=e,a.uScale.value=n,a.uPx.value=s,a.uHover.value=r}}const Fh=4,Nh=2,bM=2.6;class EM{constructor(t){this.u=t,this.present=!1,this.touching=!1,this.enabled=!1,this.x=1e5,this.y=1e5,this.sx=1e5,this.sy=1e5,this.px=0,this.py=0,this.vx=0,this.vy=0,this.fresh=!0,this.push=0,this.pushVel=0,this.level=0,this.wakeClock=0,this.calm=0}move(t,e){this.x=t-innerWidth/2,this.y=innerHeight/2-e,this.fresh&&(this.sx=this.px=this.x,this.sy=this.py=this.y,this.vx=this.vy=0,this.fresh=!1)}enter(){this.present=!0}leave(){this.present=!1,this.fresh=!0}shock(t,e){const n=this.u.uShock.value;let s=0;for(let r=1;r<Nh&&((n[r].w<=0||n[r].z>n[s].z)&&(s=r),!(n[s].w<=0));r++);n[s].set(t-innerWidth/2,innerHeight/2-e,0,1)}update(t){const e=this.u;this.level+=((this.enabled?1:0)-this.level)*Math.min(1,t*3);const n=Math.min(1,t*30);if(this.sx+=(this.x-this.sx)*n,this.sy+=(this.y-this.sy)*n,t>0){const v=(this.sx-this.px)/t,g=(this.sy-this.py)/t,p=Math.min(1,t*14);this.vx+=(v-this.vx)*p,this.vy+=(g-this.vy)*p}this.px=this.sx,this.py=this.sy,this.present||(this.vx*=Math.exp(-t*10),this.vy*=Math.exp(-t*10)),e.uPointer.value.set(this.sx,this.sy);const s=this.present&&this.enabled?1:0,r=70,a=2*Math.sqrt(r)*.42;this.pushVel+=(r*(s-this.push)-a*this.pushVel)*Math.min(t,1/30),this.push+=this.pushVel*Math.min(t,1/30),e.uPush.value=this.push*(1-this.calm);const o=e.uWake.value,l=Math.exp(-t*3.5);let c=0;for(let v=0;v<Fh;v++)o[v].z*=l,o[v].w*=l,c=Math.max(c,Math.abs(o[v].z)+Math.abs(o[v].w));this.wakeClock+=t;const h=Math.hypot(this.vx,this.vy);if(this.present&&this.wakeClock>1/30&&h>120){this.wakeClock=0;for(let g=Fh-1;g>0;g--)o[g].copy(o[g-1]);const v=Math.min(1,2600/h);o[0].set(this.sx,this.sy,this.vx*v,this.vy*v),c=Math.max(c,h)}const f=e.uShock.value;let d=!1;for(let v=0;v<Nh;v++)f[v].w<=0||(f[v].z+=t,f[v].z>bM?f[v].w=0:d=!0);const m=Math.abs(this.push)>.002||c>4||d;e.uInteract.value=m?this.level:0}}const TM="idea-vortex",AM=3,CM="vortex-words";let Fa=null,Oh=null,Ln=!1;const Yi={ideas:new Map,vault:new Map,vaultMeta:new Map,links:new Map,vaultLinks:new Map,words:new Map};function RM(){return Oh||(Oh=new Promise((i,t)=>{const e=indexedDB.open(CM,1);e.onupgradeneeded=()=>e.result.createObjectStore("words",{keyPath:"id"}),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}).catch(i=>(console.warn("Words will not persist",i),Ln=!0,null))),Oh}function ji(i){return i==="words"?RM():Fa||(Fa=new Promise((t,e)=>{let n;try{n=indexedDB.open(TM,AM)}catch(s){e(s);return}n.onupgradeneeded=()=>{const s=n.result;s.objectStoreNames.contains("ideas")||s.createObjectStore("ideas",{keyPath:"id"}),s.objectStoreNames.contains("vault")||s.createObjectStore("vault",{keyPath:"id"}),s.objectStoreNames.contains("vaultMeta")||s.createObjectStore("vaultMeta",{keyPath:"id"}),s.objectStoreNames.contains("links")||s.createObjectStore("links",{keyPath:"id"}),s.objectStoreNames.contains("vaultLinks")||s.createObjectStore("vaultLinks",{keyPath:"id"})},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error),n.onblocked=()=>e(new Error("IndexedDB blocked"))}).catch(t=>(console.warn("IndexedDB unavailable, data will not persist",t),Ln=!0,null)),Fa)}function Ki(i,t,e,n){return new Promise((s,r)=>{const a=i.transaction(t,e),o=n(a.objectStore(t));a.oncomplete=()=>s(o?o.result:void 0),a.onerror=()=>r(a.error),a.onabort=()=>r(a.error)})}let kh=!1;function _f(){if(!kh){kh=!0;try{navigator.storage?.persist?.().catch(()=>{})}catch{}}}async function Wi(i){const t=await ji(i);return Ln?[...Yi[i].values()].map(e=>structuredClone(e)):await Ki(t,i,"readonly",e=>e.getAll())||[]}async function So(i,t){const e=await ji(i);return Ln?structuredClone(Yi[i].get(t)):Ki(e,i,"readonly",n=>n.get(t))}async function _i(i,t){const e=await ji(i);if(Ln){Yi[i].set(t.id,structuredClone(t));return}await Ki(e,i,"readwrite",n=>n.put(t)),_f()}async function ro(i,t){const e=await ji(i);if(Ln){t.forEach(n=>Yi[i].set(n.id,structuredClone(n)));return}await Ki(e,i,"readwrite",n=>(t.forEach(s=>n.put(s)),null)),_f()}async function $c(i,t){if(!t.length)return;const e=await ji(i);if(Ln){t.forEach(n=>Yi[i].delete(n));return}await Ki(e,i,"readwrite",n=>(t.forEach(s=>n.delete(s)),null))}async function wo(i,t){const e=await ji(i);if(Ln){Yi[i].delete(t);return}await Ki(e,i,"readwrite",n=>n.delete(t))}async function Dr(i){const t=await ji(i);if(Ln){Yi[i].clear();return}await Ki(t,i,"readwrite",e=>e.clear())}function LM(){return!Ln}function bo(){return crypto.randomUUID?crypto.randomUUID():[...crypto.getRandomValues(new Uint8Array(16))].map(t=>t.toString(16).padStart(2,"0")).join("")}const PM=()=>Wi("ideas"),xf=i=>_i("ideas",i),DM=i=>wo("ideas",i);function IM(i){const t=Date.now();return{id:bo(),title:i.trim().slice(0,200),notes:"",pinned:!1,createdAt:t,updatedAt:t,orbitT:.12+Math.random()*.8,orbitA:Math.random()*Math.PI*2}}let Cn=[];const dc=new Set,Eo=()=>dc.forEach(i=>i(Cn)),To=i=>(dc.add(i),()=>dc.delete(i)),Xi=()=>Cn;async function UM(){return Cn=(await PM()).sort((i,t)=>i.createdAt-t.createdAt),Eo(),Cn}async function FM(i){const t=IM(i);return Cn=[...Cn,t],await xf(t),Eo(),t}async function Bh(i,t){Object.assign(i,t,{updatedAt:Date.now()}),Cn=[...Cn],await xf(i),Eo()}async function NM(i){Cn=Cn.filter(t=>t.id!==i),await DM(i),Eo()}function w(i,t={},...e){const n=document.createElement(i);for(const[s,r]of Object.entries(t||{}))if(!(r==null||r===!1))if(s==="class")n.className=r;else if(s==="text")n.textContent=r;else if(s==="html")n.innerHTML=r;else if(s==="style"&&typeof r=="object")for(const[a,o]of Object.entries(r))a.startsWith("--")?n.style.setProperty(a,o):n.style[a]=o;else s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2),r):s==="dataset"?Object.assign(n.dataset,r):n.setAttribute(s,r===!0?"":r);for(const s of e.flat())s==null||s===!1||n.append(s instanceof Node?s:document.createTextNode(String(s)));return n}const OM=(i,t=document)=>t.querySelector(i);function kt(i){const t={back:"M15 5l-7 7 7 7",search:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4.35-4.35",pin:"M9 4h6l-1 6 3 3H7l3-3-1-6zM12 13v7",trash:"M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",lock:"M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z",plus:"M12 5v14M5 12h14",close:"M6 6l12 12M18 6 6 18",more:"M5 12h.01M12 12h.01M19 12h.01",list:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",timeline:"M6 3v18M6 7h3M6 12h3M6 17h3M12 7h8M12 12h6M12 17h7",link:"M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1",sound:"M5 9v6h4l5 4V5L9 9H5zM17 9a4 4 0 0 1 0 6",mute:"M5 9v6h4l5 4V5L9 9H5zM17 9l4 6M21 9l-4 6",arrow:"M5 12h14M13 6l6 6-6 6",download:"M12 4v11M7 10l5 5 5-5M5 20h14",upload:"M12 20V9M7 14l5-5 5 5M5 4h14",key:"M14 10a4 4 0 1 0-4 4l1 0 2 2h2v2h2v2h3v-3l-6-6z",graph:"M4 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 7h8M7 8.8l4 7.4M17 8.8l-4 7.4",cards:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",check:"M5 12.5l4.5 4.5L19 7.5",pen:"M4 20l1-4L16.5 4.5l3 3L8 19l-4 1zM14 7l3 3"},e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","ico"),i==="more"&&(n.style.strokeWidth="3.4");const s=document.createElementNS(e,"path");return s.setAttribute("d",t[i]||""),n.append(s),n}let zh;function ye(i,t=""){let e=OM("#toast");e||(e=w("div",{id:"toast",role:"status","aria-live":"polite"}),document.body.append(e)),e.textContent=i,e.className=`toast show ${t}`,clearTimeout(zh),zh=setTimeout(()=>{e.className="toast"},2600)}function Ya({title:i,message:t,fields:e=[],confirm:n="OK",danger:s=!1,validate:r}){return new Promise(a=>{const o=document.activeElement,l=e.map(u=>w("input",{class:"field",name:u.name,type:u.type||"text",placeholder:u.placeholder||"",autocomplete:u.autocomplete||"off","aria-label":u.label||u.placeholder,maxlength:u.maxlength,value:u.value})),c=e.map((u,E)=>u.suggestions?w("div",{class:"dialog-chips"},u.suggestions.map(_=>w("button",{class:"chip",type:"button",text:_,onclick:()=>{l[E].value=_,l[E].focus()}}))):null),h=w("p",{class:"dialog-error",role:"alert"}),f=w("button",{class:`btn ${s?"danger":"primary"}`,type:"submit",text:n}),d=w("button",{class:"btn ghost",type:"button",text:"Cancel"}),m=w("form",{class:"dialog",role:"dialog","aria-modal":"true","aria-label":i},w("h2",{text:i}),t?w("p",{class:"dialog-msg",text:t}):null,...e.map((u,E)=>w("label",{class:"dialog-field"},u.label?w("span",{text:u.label}):null,l[E],c[E])),h,w("div",{class:"dialog-actions"},d,f)),v=w("div",{class:"dialog-wrap"},m),g=u=>{v.classList.remove("show"),setTimeout(()=>v.remove(),200),document.removeEventListener("keydown",p,!0),o?.focus?.(),a(u)},p=u=>{u.key==="Escape"&&(u.stopPropagation(),g(null))};d.addEventListener("click",()=>g(null)),v.addEventListener("pointerdown",u=>{u.target===v&&g(null)}),m.addEventListener("submit",async u=>{u.preventDefault();const E=Object.fromEntries(l.map(_=>[_.name,_.value]));if(r){const _=await r(E);if(_){h.textContent=_;return}}g(E)}),document.addEventListener("keydown",p,!0),document.body.append(v),requestAnimationFrame(()=>{v.classList.add("show");const u=l[0]||f;u.focus(),u.select?.()})})}function pi(i,t={month:"short",day:"numeric",year:"numeric"}){return new Date(i).toLocaleDateString(void 0,t)}function dl(i){const[t,e,n]=(i||"").split("-").map(Number);return t?new Date(t,(e||1)-1,n||1):new Date}function qc(i,t){let e;const n=(...s)=>{clearTimeout(e),e=setTimeout(()=>i(...s),t)};return n.flush=(...s)=>{clearTimeout(e),i(...s)},n.cancel=()=>clearTimeout(e),n}let Ai=null,Ir=null,Ts=!1;try{Ts=localStorage.getItem("iv-sound")==="1"}catch{}function Yc(){if(!Ts)return null;if(!Ai){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Ai=new i,Ir=Ai.createGain(),Ir.gain.value=.5,Ir.connect(Ai.destination)}return Ai.state==="suspended"&&Ai.resume().catch(()=>{}),Ai}function kM(i,t){const e=i.createBuffer(1,Math.ceil(i.sampleRate*t),i.sampleRate),n=e.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;const s=i.createBufferSource();return s.buffer=e,s}function fl({dur:i=1,from:t=300,to:e=3e3,q:n=4,gain:s=.3,attack:r=.1}){const a=Yc();if(!a)return;const o=a.currentTime,l=kM(a,i),c=a.createBiquadFilter();c.type="bandpass",c.Q.value=n,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(e,o+i);const h=a.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(s,o+r),h.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(c).connect(h).connect(Ir),l.start(o),l.stop(o+i)}function Ci({freq:i=440,to:t,dur:e=.3,type:n="sine",gain:s=.15,delay:r=0}){const a=Yc();if(!a)return;const o=a.currentTime+r,l=a.createOscillator();l.type=n,l.frequency.setValueAtTime(i,o),t&&l.frequency.exponentialRampToValueAtTime(t,o+e);const c=a.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c).connect(Ir),l.start(o),l.stop(o+e+.05)}const ie={get enabled(){return Ts},set enabled(i){Ts=!!i;try{localStorage.setItem("iv-sound",Ts?"1":"0")}catch{}Ts&&Yc()},tap(){Ci({freq:880,to:660,dur:.08,gain:.05,type:"triangle"})},whoosh(){fl({dur:1.3,from:400,to:2400,q:2.5,gain:.25,attack:.25})},land(){Ci({freq:1046,dur:.6,gain:.07}),Ci({freq:1568,dur:.8,gain:.04,delay:.06})},dive(){fl({dur:2.2,from:150,to:4e3,q:1.5,gain:.35,attack:.9}),Ci({freq:55,to:220,dur:1.6,type:"sawtooth",gain:.05})},portal(){fl({dur:1.1,from:2500,to:200,q:3,gain:.25,attack:.1}),Ci({freq:392,to:784,dur:.6,gain:.05})},unlock(){[523,659,784].forEach((i,t)=>Ci({freq:i,dur:.5,gain:.06,delay:t*.07}))},error(){Ci({freq:196,to:150,dur:.25,type:"square",gain:.04})}},Hr=6e5,ao=new TextEncoder,BM=new TextDecoder;function oo(i){const t=i instanceof Uint8Array?i:new Uint8Array(i);let e="";for(let n=0;n<t.length;n+=32768)e+=String.fromCharCode(...t.subarray(n,n+32768));return btoa(e)}function fc(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function jc(i){return crypto.getRandomValues(new Uint8Array(i))}function zM(){return!!(globalThis.crypto&&crypto.subtle)}async function Kc(i,t,e=Hr){const n=await crypto.subtle.importKey("raw",ao.encode(i.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:t,iterations:e,hash:"SHA-256"},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function mi(i,t,e){const n=jc(12),s=await crypto.subtle.encrypt({name:"AES-GCM",iv:n,additionalData:ao.encode(e)},i,ao.encode(JSON.stringify(t)));return{iv:oo(n),ct:oo(s)}}async function Vr(i,{iv:t,ct:e},n){const s=await crypto.subtle.decrypt({name:"AES-GCM",iv:fc(t),additionalData:ao.encode(n)},i,fc(e));return JSON.parse(BM.decode(s))}const Zc="idea-vortex:verifier",Jc="idea-vortex-vault",Mf="idea-vortex-vault",Gr=i=>`link:${i}`;let Le=null,rn=new Map,Qe=new Map,As=0,Qc=0;const pc=new Set,Pn=()=>pc.forEach(i=>i()),tu=i=>(pc.add(i),()=>pc.delete(i)),De=()=>!!Le,ja=()=>[...rn.values()],eu=i=>rn.get(i),nu=()=>[...Qe.values()];async function Wr(){return!!await So("vaultMeta","meta")}function HM(){return Math.max(0,Qc-Date.now())}async function VM(i){const t=jc(16),e=await Kc(i,t,Hr),n=await mi(e,{check:Jc,createdAt:Date.now()},Zc);await _i("vaultMeta",{id:"meta",version:1,kdf:{name:"PBKDF2",hash:"SHA-256",iterations:Hr,salt:oo(t)},verifier:n}),Le=e,rn=new Map,Qe=new Map,As=0,Pn()}async function iu(i,t){const e=await Kc(t,fc(i.kdf.salt),i.kdf.iterations);try{if((await Vr(e,i.verifier,Zc)).check!==Jc)throw new Error}catch{const n=new Error("Wrong passcode");throw n.code="WRONG_PASSCODE",n}return e}async function GM(i){const t=HM();if(t>0){const o=new Error(`Too many attempts. Try again in ${Math.ceil(t/1e3)}s.`);throw o.code="THROTTLED",o}const e=await So("vaultMeta","meta");if(!e)throw new Error("No vault");let n;try{n=await iu(e,i)}catch(o){throw As++,As>=3&&(Qc=Date.now()+Math.min(6e4,2e3*2**(As-3))),o}As=0;const s=await Wi("vault"),r=new Map;for(const o of s)try{r.set(o.id,await Vr(n,o,o.id))}catch{console.warn("Skipping unreadable vault record",o.id)}const a=new Map;for(const o of await Wi("vaultLinks"))try{const l=await Vr(n,o,Gr(o.id));l&&l.id===o.id&&a.set(o.id,l)}catch{console.warn("Skipping unreadable vault link",o.id)}Le=n,rn=r,Qe=a,Pn()}function WM(){Le=null,rn=new Map,Qe=new Map,Pn()}function XM(){const i=Date.now(),t=new Date,e=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;return{id:bo(),title:"",notes:"",tags:[],links:[],date:e,createdAt:i,updatedAt:i}}async function Hh(i){if(!Le)throw new Error("Vault is locked");const t=Le,e=rn;i.updatedAt=Date.now();const n=await mi(t,i,i.id);await _i("vault",{id:i.id,...n}),rn===e&&Le===t&&(rn.set(i.id,i),Pn())}async function $M(i){if(!Le)throw new Error("Vault is locked");await wo("vault",i),rn.delete(i);const t=`v:${i}`,e=[...Qe.values()].filter(n=>n.a===t||n.b===t).map(n=>n.id);await $c("vaultLinks",e),e.forEach(n=>Qe.delete(n)),Pn()}async function qM(i){if(!Le)throw new Error("Vault is locked");const t=Le,e=Qe,n=await mi(t,i,Gr(i.id));await _i("vaultLinks",{id:i.id,...n}),Qe===e&&Le===t&&(Qe.set(i.id,i),Pn())}async function su(i){if(!Le)throw new Error("Vault is locked");await $c("vaultLinks",i),i.forEach(t=>Qe.delete(t)),Pn()}async function YM(i,t){if(!Le)throw new Error("Vault is locked");const e=await So("vaultMeta","meta");await iu(e,i);const n=jc(16),s=await Kc(t,n,Hr),r=await mi(s,{check:Jc,createdAt:Date.now()},Zc),a=[];for(const l of rn.values())a.push({id:l.id,...await mi(s,l,l.id)});const o=[];for(const l of Qe.values())o.push({id:l.id,...await mi(s,l,Gr(l.id))});await Dr("vault"),await ro("vault",a),await Dr("vaultLinks"),await ro("vaultLinks",o),await _i("vaultMeta",{id:"meta",version:1,kdf:{name:"PBKDF2",hash:"SHA-256",iterations:Hr,salt:oo(n)},verifier:r}),Le=s,Pn()}async function jM(){const i=await So("vaultMeta","meta"),t=await Wi("vault"),e=await Wi("vaultLinks");return{format:Mf,version:2,exportedAt:new Date().toISOString(),kdf:i.kdf,verifier:i.verifier,entries:t.map(({id:n,iv:s,ct:r})=>({id:n,iv:s,ct:r})),links:e.map(({id:n,iv:s,ct:r})=>({id:n,iv:s,ct:r}))}}function KM(i){let t;try{t=JSON.parse(i)}catch{throw new Error("This is not a valid .vault file.")}if(t?.format!==Mf||!t.kdf?.salt||!t.verifier||!Array.isArray(t.entries))throw new Error("This is not a valid .vault file.");if(t.links!==void 0&&!Array.isArray(t.links))throw new Error("This is not a valid .vault file.");if(t.kdf.name!=="PBKDF2"||t.kdf.hash!=="SHA-256"||!(t.kdf.iterations>=1e5))throw new Error("Unsupported backup encryption settings.");return t}async function ZM(i,t){if(!Le)throw new Error("Vault is locked");const e=await iu(i,t);let n=0,s=0,r=0;const a=[];for(const l of i.entries){let c;try{c=await Vr(e,l,l.id)}catch{r++;continue}if(!c||c.id!==l.id){r++;continue}const h=rn.get(c.id);if(h&&h.updatedAt>=c.updatedAt){r++;continue}h?s++:n++,rn.set(c.id,c),a.push({id:c.id,...await mi(Le,c,c.id)})}await ro("vault",a);const o=[];for(const l of i.links||[]){let c;try{c=await Vr(e,l,Gr(l.id))}catch{continue}if(!c||c.id!==l.id)continue;const h=Qe.get(c.id);h&&(h.updatedAt||0)>=(c.updatedAt||0)||(Qe.set(c.id,c),o.push({id:c.id,...await mi(Le,c,Gr(c.id))}))}return await ro("vaultLinks",o),Pn(),{added:n,updated:s,skipped:r,links:o.length}}async function JM(){await Dr("vault"),await Dr("vaultLinks"),await Dr("vaultMeta"),Le=null,rn=new Map,Qe=new Map,As=0,Qc=0,Pn()}const Xr=i=>`i:${i}`,Ur=i=>`v:${i}`,$s=i=>i.charCodeAt(0)===118,mc=i=>i.slice(2),yf=["related","inspired by","uses","builds on","part of"];let qs=new Map,Sf=!1;const gc=new Set,ta=()=>{Fr=null,gc.forEach(i=>i())},ea=i=>(gc.add(i),()=>gc.delete(i));let Vh=null,Gh=new Map;function wf(i){const t=Xi();return t!==Vh&&(Vh=t,Gh=new Map(t.map(e=>[e.id,e]))),Gh.get(i)}function fi(i){if(!i||i.length<3)return null;const t=mc(i);if($s(i)){const n=De()?eu(t):null;return n?{key:i,kind:"learning",id:t,title:n.title||"Untitled",item:n}:null}const e=wf(t);return e?{key:i,kind:"idea",id:t,title:e.title||"Untitled",item:e}:null}function ru(){const i=Xi().map(t=>({key:Xr(t.id),kind:"idea",id:t.id,title:t.title||"Untitled",item:t}));if(De())for(const t of ja())i.push({key:Ur(t.id),kind:"learning",id:t.id,title:t.title||"Untitled",item:t});return i}let Fr=null,Wh=null;function Ao(){if(Fr&&Wh===Xi())return Fr;const i=[];for(const t of qs.values())fi(t.a)&&fi(t.b)&&i.push(t);if(De())for(const t of nu())fi(t.a)&&fi(t.b)&&i.push(t);return Wh=Xi(),Fr=i,i}function bf(i){const t=[];for(const e of Ao()){if(e.a!==i&&e.b!==i)continue;const n=e.a===i?e.b:e.a;t.push({link:e,other:n,entry:fi(n),outgoing:e.a===i})}return t.sort((e,n)=>n.link.createdAt-e.link.createdAt)}function Ef(i){let t=0;for(const e of Ao())(e.a===i||e.b===i)&&t++;return t}function Tf(i,t){for(const e of Ao())if(e.a===i&&e.b===t||e.a===t&&e.b===i)return e;return null}const vc=i=>String(i||"").trim().replace(/\s+/g," ").slice(0,40);async function Af(i){$s(i.a)||$s(i.b)?await qM(i):(qs.set(i.id,i),await _i("links",i),ta())}async function Cf(i,t,e=""){if(!i||!t||i===t)return null;if(!fi(i)||!fi(t))throw new Error("That entry is not available");const n=Tf(i,t);if(n)return e&&vc(e)!==n.label&&await Rf(n,e),n;const s=Date.now(),r={id:bo(),a:i,b:t,label:vc(e),createdAt:s,updatedAt:s};return await Af(r),r}async function Rf(i,t){const e={...i,label:vc(t),updatedAt:Date.now()};return await Af(e),e}async function Lf(i){$s(i.a)||$s(i.b)?await su([i.id]):(qs.delete(i.id),await wo("links",i.id),ta())}async function QM(i){const t=Xr(i),e=[...qs.values()].filter(n=>n.a===t||n.b===t).map(n=>n.id);if(e.forEach(n=>qs.delete(n)),await $c("links",e),De()){const n=nu().filter(s=>s.a===t||s.b===t).map(s=>s.id);n.length&&await su(n)}ta()}async function ty(){qs=new Map((await Wi("links")).map(i=>[i.id,i])),ta()}async function ey(){if(!Sf||!De())return;const i=nu().filter(t=>[t.a,t.b].some(e=>$s(e)?!eu(mc(e)):!wf(mc(e)))).map(t=>t.id);i.length&&await su(i)}let Xh=!1;tu(()=>{const i=De();i&&!Xh&&ey().catch(t=>console.warn(t)),Xh=i,ta()});To(()=>{Sf=!0,Fr=null});const Pf=new Map,au=[];function Co(i,t,e){Pf.set(i,e),au.push(t)}const _c=()=>au.some(i=>i.isOpen);function Ro(){let i=!1;for(const t of au)t.isOpen&&(t.close(),i=!0);return i}function ou(i){const t=Pf.get(i[0]);if(!t)return!1;if(Ro())setTimeout(()=>t(i.slice(2)),160);else return t(i.slice(2));return!0}const lo={idea:"Idea",learning:"Learning"},Na=i=>(i||"").toLowerCase();function Df(i,{learnings:t=!0}={}){return ru().filter(e=>e.key!==i&&(t||e.kind==="idea")).sort((e,n)=>(n.item.updatedAt||0)-(e.item.updatedAt||0))}function If(i,t,e){const n=Na(t.trim());if(!n)return i.slice(0,e);const s=[],r=[];for(const a of i){const o=Na(a.title);if(o.startsWith(n)?s.push(a):(o.includes(n)||(a.kind==="idea"?Na(a.item.notes):Na(a.item.notes)+" "+(a.item.tags||[]).join(" ")).includes(n))&&r.push(a),s.length>=e)break}return s.concat(r).slice(0,e)}async function ny(i){const t=await Ya({title:"Connection label",message:"Optional. Describes how these two relate.",fields:[{name:"label",placeholder:"e.g. inspired by",value:i.label||"",maxlength:40,suggestions:yf}],confirm:"Save"});t&&await Rf(i,t.label)}function Uf({getKey:i,ensureSaved:t,kind:e}){const n=w("span",{class:"conn-n"}),s=w("button",{class:"btn ghost small",type:"button"},kt("plus"),w("span",{text:"Connect"})),r=w("ul",{class:"conn-list"}),a=w("p",{class:"conn-note",text:"No connections yet. Use Connect, or type [[ in the notes."}),o=w("p",{class:"conn-note",hidden:!0},kt("lock"),w("span",{text:" Connections to learnings are hidden while the vault is locked."})),l=w("section",{class:"conn","aria-label":"Connections"},w("div",{class:"conn-head"},w("span",{class:"conn-title",text:"Connected to"}),n,w("span",{class:"spacer"}),s),r,a,o);let c=!1,h=!1;s.addEventListener("click",async()=>{await t?.(),iy(i())});function f({link:m,other:v,entry:g,outgoing:p}){const u=w("button",{class:"conn-go",type:"button",title:`Open “${g.title}”`},w("span",{class:`conn-dot ${g.kind}`}),w("span",{class:"conn-name",text:g.title}),w("span",{class:"conn-kind",text:lo[g.kind]}));u.addEventListener("click",()=>{ie.tap(),ou(v)});const E=w("button",{class:`conn-label${m.label?"":" blank"}`,type:"button",title:m.label?"Edit label":"Add a label",text:m.label?`${p?"":"← "}${m.label}`:"+ label"});E.addEventListener("click",()=>ny(m));const _=w("button",{class:"icon-btn small conn-rm",type:"button","aria-label":`Remove connection to ${g.title}`,title:"Remove connection"},kt("close"));return _.addEventListener("click",async()=>{await Lf(m),ye("Connection removed")}),w("li",{class:"conn-row"},u,E,_)}function d(){if(!c)return;const m=i(),v=m?bf(m).filter(g=>g.entry):[];n.textContent=v.length?String(v.length):"",r.replaceChildren(...v.map(f)),a.hidden=v.length>0,o.hidden=!(e==="idea"&&h&&!De())}return ea(d),{el:l,async show(){c=!0,d(),h=await Wr().catch(()=>!1),d()},hide(){c=!1,r.replaceChildren()}}}let Cs=null;const $h=()=>!!Cs;function Ff(){Cs?.()}function iy(i){if(Cs)return;const t=fi(i);if(!t)return;let e="";const n=w("input",{class:"search-input",type:"search",placeholder:"Search ideas and learnings","aria-label":"Search entries to connect",autocomplete:"off",enterkeyhint:"search"}),s=w("input",{class:"label-input",type:"text",placeholder:"custom","aria-label":"Custom label",maxlength:40,autocomplete:"off"}),r=[w("button",{class:"chip active",type:"button",text:"none",dataset:{v:""}}),...yf.map(E=>w("button",{class:"chip",type:"button",text:E,dataset:{v:E}}))],a=w("ul",{class:"pick-list",role:"listbox","aria-label":"Entries"}),o=w("p",{class:"conn-note",hidden:!0},kt("lock"),w("span",{text:" Unlock the Learning Vault to connect learnings too."})),l=w("button",{class:"btn primary",type:"button",text:"Done"}),c=w("button",{class:"icon-btn",type:"button","aria-label":"Close"},kt("close")),h=w("div",{class:"picker",role:"dialog","aria-modal":"true","aria-label":"Connect"},w("div",{class:"picker-head"},w("div",{},w("h2",{text:"Connect"}),w("p",{class:"ed-meta",text:`Link “${t.title}” to other entries. Links work both ways.`})),c),w("label",{class:"search"},kt("search"),n),w("div",{class:"pick-labels",role:"group","aria-label":"Label for new connections"},w("span",{class:"ed-label",text:"Label"}),...r,s),a,o,w("div",{class:"sheet-actions"},w("span",{class:"spacer"}),l)),f=w("div",{class:"picker-wrap"},h),d=(E,_=!1)=>{e=E,r.forEach(S=>S.classList.toggle("active",!_&&S.dataset.v===E)),_||(s.value="")};r.forEach(E=>E.addEventListener("click",()=>d(E.dataset.v))),s.addEventListener("input",()=>d(s.value.trim(),!0));function m(){const E=Df(i,{learnings:!0}),_=If(E,n.value,80);a.replaceChildren(..._.map(S=>{const I=Tf(i,S.key),R=w("button",{class:`pick${I?" on":""}`,type:"button",role:"option","aria-selected":String(!!I)},w("span",{class:`conn-dot ${S.kind}`}),w("span",{class:"pick-text"},w("span",{class:"conn-name",text:S.title}),w("span",{class:"conn-kind",text:I?.label?`${lo[S.kind]} · ${I.label}`:lo[S.kind]})),w("span",{class:"pick-check"},kt("check")));return R.addEventListener("click",async()=>{try{I?await Lf(I):(await Cf(i,S.key,e),ie.tap())}catch(A){ye(A.message,"error")}}),w("li",{},R)})),_.length||a.append(w("li",{class:"pick-empty",text:E.length?"Nothing matches.":"Nothing to connect yet."})),o.hidden=De(),o.hidden||Wr().then(S=>{o.hidden=!S||De()})}const v=ea(m);n.addEventListener("input",m);const g=document.activeElement,p=()=>{Cs&&(Cs=null,v(),document.removeEventListener("keydown",u,!0),f.classList.remove("show"),setTimeout(()=>f.remove(),220),g?.focus?.({preventScroll:!0}))},u=E=>{E.key==="Escape"&&(E.stopPropagation(),E.preventDefault(),p())};l.addEventListener("click",p),c.addEventListener("click",p),f.addEventListener("pointerdown",E=>{E.target===f&&p()}),document.addEventListener("keydown",u,!0),Cs=p,m(),document.body.append(f),requestAnimationFrame(()=>{f.classList.add("show"),matchMedia("(pointer: coarse)").matches||n.focus()})}let Ri=null;function sy(i,t){const e=getComputedStyle(i);Ri||(Ri=w("div",{"aria-hidden":"true"}),Object.assign(Ri.style,{position:"fixed",top:"0",left:"-9999px",visibility:"hidden",whiteSpace:"pre-wrap",overflowWrap:"break-word",wordWrap:"break-word"}),document.body.append(Ri));for(const l of["boxSizing","width","paddingTop","paddingRight","paddingBottom","paddingLeft","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderStyle","fontFamily","fontSize","fontWeight","fontStyle","lineHeight","letterSpacing","wordSpacing","textTransform","textIndent","tabSize"])Ri.style[l]=e[l];Ri.textContent=i.value.slice(0,t);const n=w("span",{text:"​"});Ri.append(n);const s=i.getBoundingClientRect(),r=parseFloat(e.lineHeight)||parseFloat(e.fontSize)*1.4,a=s.left+n.offsetLeft-i.scrollLeft,o=s.top+n.offsetTop-i.scrollTop;return{x:a,top:o,bottom:o+r,inside:o+r>s.top&&o<s.bottom}}function Nf(i,{getKey:t,ensureSaved:e,allowLearnings:n}){const s=w("ul",{class:"mention-list",role:"listbox","aria-label":"Link an entry"}),r=w("p",{class:"mention-hint"}),a=w("div",{class:"mention",hidden:!0},s,r);document.body.append(a);let o=[],l=0,c=-1;const h=()=>{a.hidden||(a.hidden=!0,c=-1,i.setAttribute("aria-expanded","false"))};i.setAttribute("aria-autocomplete","list"),i.setAttribute("aria-expanded","false");function f(){const g=i.selectionStart;if(g!==i.selectionEnd)return null;const p=i.value.slice(Math.max(0,g-80),g).match(/\[\[([^[\]\n]{0,60})$/);return p?{q:p[1],from:g-p[0].length,caret:g}:null}function d(){const g=f();if(!g){h();return}const p=n();o=If(Df(t(),{learnings:p}),g.q,7),c=g.from,l=Math.min(l,Math.max(0,o.length-1)),s.replaceChildren(...o.map((u,E)=>{const _=w("li",{class:`mention-item${E===l?" sel":""}`,role:"option","aria-selected":String(E===l)},w("span",{class:`conn-dot ${u.kind}`}),w("span",{class:"conn-name",text:u.title}),w("span",{class:"conn-kind",text:lo[u.kind]}));return _.addEventListener("pointerdown",S=>{S.preventDefault(),v(E)}),_})),o.length||s.append(w("li",{class:"mention-empty",text:g.q?`No entry matches “${g.q}”`:"Nothing to link yet"})),r.textContent=p?"↑↓ to choose · Enter to link":"Ideas only here: link learnings with Connect, which keeps them encrypted.",a.hidden=!1,i.setAttribute("aria-expanded","true"),m(g.from)}function m(g){const p=sy(i,g);if(!p.inside){h();return}const u=window.visualViewport?.height||innerHeight,E=Math.min(340,innerWidth-16);a.style.width=`${E}px`;const _=Math.max(8,Math.min(innerWidth-E-8,p.x-12)),S=a.offsetHeight,I=p.bottom+6+S>u-8?Math.max(8,p.top-S-6):p.bottom+6;a.style.transform=`translate(${Math.round(_)}px, ${Math.round(I)}px)`}async function v(g){const p=o[g];if(!p||c<0)return;const u=i.selectionStart,E=p.title.replace(/\]\]/g,"] ]").replace(/\n/g," "),_=i.value.slice(u),S=`[[${E}]]${_.startsWith(" ")?"":" "}`;i.value=i.value.slice(0,c)+S+_;const I=c+S.length;i.setSelectionRange(I,I),h(),i.dispatchEvent(new Event("input",{bubbles:!0}));try{await e?.(),await Cf(t(),p.key,""),ie.tap()}catch(R){ye(R.message,"error")}}return i.addEventListener("input",d),i.addEventListener("click",d),i.addEventListener("keyup",g=>{(g.key==="ArrowLeft"||g.key==="ArrowRight"||g.key==="Home"||g.key==="End")&&d()}),i.addEventListener("blur",()=>setTimeout(h,120)),i.addEventListener("scroll",()=>{!a.hidden&&c>=0&&m(c)}),i.addEventListener("keydown",g=>{if(!a.hidden)if(g.key==="ArrowDown"||g.key==="ArrowUp"){if(g.preventDefault(),!o.length)return;l=(l+(g.key==="ArrowDown"?1:o.length-1))%o.length,s.querySelectorAll(".mention-item").forEach((p,u)=>{p.classList.toggle("sel",u===l),p.setAttribute("aria-selected",String(u===l))})}else(g.key==="Enter"||g.key==="Tab")&&o.length?(g.preventDefault(),v(l)):g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),h())}),{hide:h}}function ry({onBack:i,onMap:t}){const e=w("input",{class:"search-input",type:"search",placeholder:"Search ideas","aria-label":"Search ideas",autocomplete:"off",enterkeyhint:"search"}),n=w("span",{class:"count"}),s=w("button",{class:"icon-btn",type:"button","aria-label":"Brain map",title:"Brain map (M)"},kt("graph")),r=w("button",{class:"icon-btn","aria-label":"Back to the vortex",title:"Back (Esc)"},kt("back")),a=w("div",{class:"cards"}),o=w("main",{class:"space-scroll"},a),l=w("section",{id:"ideas",class:"screen ideas-screen",hidden:!0,"aria-label":"Idea space"},w("header",{class:"topbar"},r,w("label",{class:"search"},kt("search"),e),n,s),o);s.addEventListener("click",()=>t()),r.addEventListener("click",()=>i()),e.addEventListener("input",()=>f());const c=ay();document.body.append(c.el);function h(d,m){const v=so(d.orbitT),g=Ef(Xr(d.id)),p=w("button",{class:`card${d.pinned?" pinned":""}`,style:{"--c":v,"--glow":so(d.orbitT,.28),"--d":`${m%24*35}ms`,"--fd":`${5+m*1.7%4}s`,"--fo":`${-(m*.73)%5}s`},"aria-label":`${d.title}${d.pinned?", pinned":""}`},w("span",{class:"card-head"},w("span",{class:"dot"}),w("span",{class:"card-date",text:pi(d.createdAt,{month:"short",day:"numeric"})}),g?w("span",{class:"card-conns",title:`${g} connection${g===1?"":"s"}`},kt("graph"),w("span",{text:String(g)})):null,d.pinned?w("span",{class:"pin-flag",title:"Pinned"},kt("pin")):null),w("span",{class:"card-title",text:d.title||"Untitled"}),d.notes?w("span",{class:"card-notes",text:d.notes}):null);return p.addEventListener("click",()=>{ie.tap(),c.open(d)}),p}function f(){const d=e.value.trim().toLowerCase(),m=Xi(),v=m.filter(E=>!d||E.title.toLowerCase().includes(d)||E.notes.toLowerCase().includes(d)).sort((E,_)=>_.createdAt-E.createdAt),g=v.filter(E=>E.pinned),p=v.filter(E=>!E.pinned);n.textContent=d?`${v.length} of ${m.length}`:`${m.length} idea${m.length===1?"":"s"}`,a.replaceChildren();let u=0;if(!m.length){a.append(w("div",{class:"empty"},w("p",{class:"empty-title",text:"No ideas yet"}),w("p",{text:"Go back and drop one into the vortex."})));return}if(!v.length){a.append(w("div",{class:"empty"},w("p",{class:"empty-title",text:"Nothing matches"}),w("p",{text:`No idea contains “${e.value.trim()}”.`})));return}g.length&&(a.append(w("h2",{class:"section-label",text:"Pinned"})),a.append(w("div",{class:"card-grid"},g.map(E=>h(E,u++))))),p.length&&(g.length&&a.append(w("h2",{class:"section-label",text:"All ideas"})),a.append(w("div",{class:"card-grid"},p.map(E=>h(E,u++)))))}return To(()=>{l.hidden||f()}),ea(()=>{!l.hidden&&!l.classList.contains("leaving")&&f()}),{el:l,show(){f(),l.hidden=!1,o.scrollTop=0,l.classList.remove("leaving"),requestAnimationFrame(()=>l.classList.add("show"))},hide(){c.close(),l.classList.add("leaving"),l.classList.remove("show"),setTimeout(()=>{l.hidden=!0,l.classList.remove("leaving")},450)},get editing(){return c.isOpen},closeEditor(){c.close()}}}function ay(){let i=null;const t=w("textarea",{class:"ed-title",rows:1,placeholder:"Idea title","aria-label":"Title",maxlength:200}),e=w("textarea",{class:"ed-notes",placeholder:"Add notes…","aria-label":"Notes"}),n=w("p",{class:"ed-meta"}),s=Uf({getKey:()=>i?Xr(i.id):null,kind:"idea"}),r=w("button",{class:"btn ghost toggle",type:"button","aria-pressed":"false"},kt("pin"),w("span",{text:"Pin"})),a=w("button",{class:"btn ghost danger-text",type:"button"},kt("trash"),w("span",{text:"Delete"})),o=w("button",{class:"btn primary",type:"button",text:"Done"}),l=w("button",{class:"icon-btn",type:"button","aria-label":"Close"},kt("close")),c=w("div",{class:"sheet",role:"dialog","aria-modal":"true","aria-label":"Edit idea"},w("div",{class:"sheet-head"},n,l),t,e,s.el,w("div",{class:"sheet-actions"},r,a,w("span",{class:"spacer"}),o)),h=w("div",{class:"sheet-wrap",hidden:!0},c),f=qc(async()=>{i&&await Bh(i,{title:t.value.trim()||"Untitled",notes:e.value})},350),d=()=>{t.style.height="auto",t.style.height=`${t.scrollHeight}px`};t.addEventListener("input",()=>{d(),f()}),t.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),e.focus())}),e.addEventListener("input",f),Nf(e,{getKey:()=>i?Xr(i.id):null,allowLearnings:()=>!1}),r.addEventListener("click",async()=>{await Bh(i,{pinned:!i.pinned}),r.setAttribute("aria-pressed",String(i.pinned)),r.querySelector("span").textContent=i.pinned?"Pinned":"Pin",ie.tap()});let m;a.addEventListener("click",async()=>{if(!a.classList.contains("confirm")){a.classList.add("confirm"),a.querySelector("span").textContent="Tap again to delete",m=setTimeout(v,3e3);return}const p=i.id;f.cancel?.(),i=null,g.close(),await NM(p),await QM(p),ye("Idea deleted")});const v=()=>{clearTimeout(m),a.classList.remove("confirm"),a.querySelector("span").textContent="Delete"};o.addEventListener("click",()=>g.close()),l.addEventListener("click",()=>g.close()),h.addEventListener("pointerdown",p=>{p.target===h&&g.close()}),h.addEventListener("keydown",p=>{p.key==="Escape"&&(p.stopPropagation(),g.close())});const g={el:h,isOpen:!1,open(p){i=p,v(),t.value=p.title,e.value=p.notes||"",n.textContent=`Created ${pi(p.createdAt)}${p.updatedAt-p.createdAt>6e4?` · edited ${pi(p.updatedAt)}`:""}`,r.setAttribute("aria-pressed",String(!!p.pinned)),r.querySelector("span").textContent=p.pinned?"Pinned":"Pin",c.style.setProperty("--c",so(p.orbitT)),c.style.setProperty("--glow",so(p.orbitT,.25)),h.hidden=!1,g.isOpen=!0,s.show(),requestAnimationFrame(()=>{h.classList.add("show"),d()}),matchMedia("(pointer: coarse)").matches||setTimeout(()=>t.focus({preventScroll:!0}),60)},close(){g.isOpen&&(i&&f.flush(),s.hide(),g.isOpen=!1,h.classList.remove("show"),setTimeout(()=>{g.isOpen||(h.hidden=!0)},250))}};return Co("i",g,p=>{const u=Xi().find(E=>E.id===p);return u?(g.open(u),!0):!1}),g}function Of(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function oy(i){const t=i.trim();return/^(https?:\/\/|mailto:)/i.test(t)?t:null}function Ms(i){const t=[];let e=i.replace(/`([^`]+)`/g,(s,r)=>(t.push(r),`\0${t.length-1}\0`));const n=[];return e=e.replace(/\[\[([^[\]\n\u0000]{1,200})\]\]/g,(s,r)=>(n.push(r),`${n.length-1}`)),e=e.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(s,r,a)=>{const o=oy(a.replace(/&amp;/g,"&"));return o?`<a href="${Of(o)}" target="_blank" rel="noopener noreferrer">${r}</a>`:s}),e=e.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g,(s,r,a)=>`${r}<a href="${a}" target="_blank" rel="noopener noreferrer">${a}</a>`),e=e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),e=e.replace(/(^|[^*])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),e=e.replace(/(^|[^\w])_([^_\s][^_]*)_(?=[^\w]|$)/g,"$1<em>$2</em>"),e=e.replace(/~~([^~]+)~~/g,"<del>$1</del>"),e=e.replace(/\u0000(\d+)\u0000/g,(s,r)=>`<code>${t[+r]}</code>`),e=e.replace(/\u0001(\d+)\u0001/g,(s,r)=>`<a class="wikilink" role="link" tabindex="0" data-title="${n[+r]}">${n[+r]}</a>`),e}function ly(i){const t=Of(i||"").replace(/\r\n?/g,`
`).split(`
`),e=[];let n=0;for(;n<t.length;){const s=t[n];if(/^```/.test(s)){const o=[];for(n++;n<t.length&&!/^```/.test(t[n]);)o.push(t[n++]);n++,e.push(`<pre><code>${o.join(`
`)}</code></pre>`);continue}if(/^\s*$/.test(s)){n++;continue}let r;if(r=s.match(/^(#{1,4})\s+(.*)$/)){const o=Math.min(4,r[1].length+1);e.push(`<h${o}>${Ms(r[2])}</h${o}>`),n++;continue}if(/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(s)){e.push("<hr>"),n++;continue}if(/^&gt;\s?/.test(s)){const o=[];for(;n<t.length&&/^&gt;\s?/.test(t[n]);)o.push(t[n++].replace(/^&gt;\s?/,""));e.push(`<blockquote>${Ms(o.join(" "))}</blockquote>`);continue}if(/^\s*[-*+]\s+/.test(s)){const o=[];for(;n<t.length&&/^\s*[-*+]\s+/.test(t[n]);){const l=t[n++].replace(/^\s*[-*+]\s+/,""),c=l.match(/^\[( |x)\]\s+(.*)$/i);o.push(c?`<li class="task${c[1]!==" "?" done":""}">${Ms(c[2])}</li>`:`<li>${Ms(l)}</li>`)}e.push(`<ul>${o.join("")}</ul>`);continue}if(/^\s*\d+[.)]\s+/.test(s)){const o=[];for(;n<t.length&&/^\s*\d+[.)]\s+/.test(t[n]);)o.push(`<li>${Ms(t[n++].replace(/^\s*\d+[.)]\s+/,""))}</li>`);e.push(`<ol>${o.join("")}</ol>`);continue}const a=[];for(;n<t.length&&t[n].trim()&&!/^(#{1,4}\s|```|&gt;|\s*[-*+]\s|\s*\d+[.)]\s)/.test(t[n]);)a.push(t[n++]);a.length||a.push(t[n++]),e.push(`<p>${Ms(a.join("<br>"))}</p>`)}return e.join("")}function cy(i,t=160){const e=(i||"").replace(/```[\s\S]*?```/g," ").replace(/\[\[([^\]\n]+)\]\]/g,"$1").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[#>*_`~-]+/g," ").replace(/\s+/g," ").trim();return e.length>t?e.slice(0,t-1)+"…":e}const uy=300*1e3,yr=6;function hy({onBack:i,onMap:t}){let e="list";try{e=localStorage.getItem("iv-vault-view")||"list"}catch{}let n=null,s=Date.now();const r=dy(),a=w("h1",{class:"lock-title"}),o=w("p",{class:"lock-msg"}),l=w("input",{class:"field pass",type:"password","aria-label":"Passcode",placeholder:"Passcode",autocomplete:"current-password",enterkeyhint:"go"}),c=w("input",{class:"field pass",type:"password","aria-label":"Confirm passcode",placeholder:"Confirm passcode",autocomplete:"new-password",enterkeyhint:"go",hidden:!0}),h=w("p",{class:"lock-err",role:"alert"}),f=w("button",{class:"btn primary wide",type:"submit"}),d=w("button",{class:"link-btn",type:"button",text:"Forgot passcode?"}),m=w("form",{class:"lock-form",autocomplete:"on"},a,o,l,c,h,f,d),v=w("button",{class:"icon-btn lock-back",type:"button","aria-label":"Back to the vortex"},kt("back")),g=w("div",{class:"lock"},v,w("div",{class:"lock-inner"},r,m));let p=!1;v.addEventListener("click",()=>i());async function u(){if(h.textContent="",r.classList.remove("error","working","open"),!zM()){a.textContent="Secure context required",o.textContent="The Learning Vault needs Web Crypto, which browsers only allow over HTTPS or on localhost.",l.hidden=c.hidden=f.hidden=d.hidden=!0;return}p=!await Wr(),l.value=c.value="",l.hidden=f.hidden=!1,c.hidden=!p,d.hidden=p,l.autocomplete=p?"new-password":"current-password",a.textContent=p?"Create your vault":"Learning Vault",o.textContent=p?`Choose a passcode (at least ${yr} characters). It encrypts everything on this device and can't be recovered.`:"Enter your passcode to unlock.",LM()||(o.textContent+=" Storage is unavailable here, so entries last only until you close this page."),f.textContent=p?"Create vault":"Unlock"}m.addEventListener("submit",async st=>{if(st.preventDefault(),r.classList.contains("working"))return;h.textContent="";const ot=l.value;if(p){if(ot.length<yr)return E(`Use at least ${yr} characters.`);if(ot!==c.value)return E("Passcodes don’t match.")}else if(!ot)return E("Enter your passcode.");r.classList.add("working"),f.disabled=!0;try{p?await VM(ot):await GM(ot),l.value=c.value="",ie.unlock(),r.classList.remove("working"),r.classList.add("open"),s=Date.now(),setTimeout(()=>At(),650)}catch(at){r.classList.remove("working"),E(at.code==="WRONG_PASSCODE"?"Wrong passcode.":at.message),l.select()}finally{f.disabled=!1}});function E(st){h.textContent=st,ie.error(),r.classList.remove("error"),r.offsetWidth,r.classList.add("error")}d.addEventListener("click",async()=>{await Ya({title:"Erase vault?",message:"Your passcode can’t be recovered: it is never stored. Erasing deletes every vault entry on this device permanently, so you can start over. Type ERASE to confirm.",fields:[{name:"confirm",placeholder:"ERASE"}],confirm:"Erase vault",danger:!0,validate:ot=>ot.confirm.trim()==="ERASE"?"":"Type ERASE to confirm."})&&(await JM(),ye("Vault erased"),u())});const _=w("input",{class:"search-input",type:"search",placeholder:"Search the vault","aria-label":"Search vault",autocomplete:"off",enterkeyhint:"search"}),S=w("button",{class:"icon-btn",type:"button","aria-label":"Back to the vortex",title:"Back"},kt("back")),I=w("button",{class:"icon-btn",type:"button","aria-label":"Brain map",title:"Brain map (M)"},kt("graph")),R=w("button",{class:"icon-btn",type:"button","aria-label":"Lock vault",title:"Lock"},kt("lock")),A=w("button",{class:"icon-btn",type:"button","aria-label":"More","aria-haspopup":"menu","aria-expanded":"false"},kt("more")),L=w("input",{type:"file",accept:".vault,application/json",hidden:!0}),y=w("div",{class:"menu",role:"menu",hidden:!0},Z("download","Export encrypted backup",ce),Z("upload","Import backup…",()=>L.click()),Z("key","Change passcode…",xe),Z("lock","Lock now",()=>Ft())),M=w("button",{class:"seg",type:"button","aria-pressed":"true"},kt("list"),w("span",{text:"List"})),P=w("button",{class:"seg",type:"button","aria-pressed":"false"},kt("timeline"),w("span",{text:"Timeline"})),W=w("button",{class:"btn primary",type:"button"},kt("plus"),w("span",{text:"New entry"})),B=w("div",{class:"tag-row",role:"toolbar","aria-label":"Filter by tag"}),V=w("div",{class:"vault-body"}),z=w("main",{class:"space-scroll vault-scroll"},w("div",{class:"vault-wrap"},w("div",{class:"vault-tools"},w("div",{class:"segmented",role:"group","aria-label":"View"},M,P),w("span",{class:"spacer"}),W),B,V)),G=w("div",{class:"vault-content",hidden:!0},w("header",{class:"topbar"},S,w("label",{class:"search"},kt("search"),_),I,R,w("div",{class:"menu-anchor"},A,y)),z,L),j=fy();document.body.append(j.el);const D=w("section",{id:"vault",class:"screen vault-screen",hidden:!0,"aria-label":"Learning Vault"},g,G);function Z(st,ot,at){const yt=w("button",{class:"menu-item",role:"menuitem",type:"button"},kt(st),w("span",{text:ot}));return yt.addEventListener("click",()=>{ct(),at()}),yt}const ct=()=>{y.hidden=!0,A.setAttribute("aria-expanded","false")};A.addEventListener("click",st=>{st.stopPropagation(),y.hidden=!y.hidden,A.setAttribute("aria-expanded",String(!y.hidden))}),document.addEventListener("pointerdown",st=>{!y.hidden&&!y.contains(st.target)&&st.target!==A&&ct()}),S.addEventListener("click",()=>i()),I.addEventListener("click",()=>t()),R.addEventListener("click",()=>Ft()),_.addEventListener("input",()=>ut()),M.addEventListener("click",()=>ft("list")),P.addEventListener("click",()=>ft("timeline")),W.addEventListener("click",()=>j.open(XM(),!0)),L.addEventListener("change",U);function ft(st){e=st;try{localStorage.setItem("iv-vault-view",st)}catch{}ut()}function Rt(){const st=_.value.trim().toLowerCase();return ja().filter(ot=>n&&!ot.tags.includes(n)?!1:st?[ot.title,ot.notes,ot.tags.join(" "),ot.links.join(" ")].some(at=>(at||"").toLowerCase().includes(st)):!0).sort((ot,at)=>(at.date||"").localeCompare(ot.date||"")||at.updatedAt-ot.updatedAt)}function Ut(){const st=new Map;if(ja().forEach(at=>at.tags.forEach(yt=>st.set(yt,(st.get(yt)||0)+1))),n&&!st.has(n)&&(n=null),B.replaceChildren(),!st.size){B.hidden=!0;return}B.hidden=!1;const ot=(at,yt,pt)=>{const T=n===yt,x=w("button",{class:`chip${T?" active":""}`,type:"button","aria-pressed":String(T)},w("span",{text:at}),pt!==void 0?w("span",{class:"chip-n",text:String(pt)}):null);return x.addEventListener("click",()=>{n=T?null:yt,ut()}),x};B.append(ot("All",null)),[...st.entries()].sort((at,yt)=>yt[1]-at[1]||at[0].localeCompare(yt[0])).forEach(([at,yt])=>B.append(ot(`#${at}`,at,yt)))}function Y(st){const ot=Ef(Ur(st.id)),at=w("button",{class:"entry",type:"button"},w("span",{class:"entry-top"},w("span",{class:"entry-title",text:st.title||"Untitled"}),w("span",{class:"entry-date",text:pi(dl(st.date))})),st.notes?w("span",{class:"entry-notes",text:cy(st.notes)}):null,st.tags.length||st.links.length||ot?w("span",{class:"entry-meta"},...st.tags.map(yt=>w("span",{class:"tag",text:`#${yt}`})),st.links.length?w("span",{class:"entry-links",title:"Web links"},kt("link"),w("span",{text:String(st.links.length)})):null,ot?w("span",{class:"entry-links",title:"Connections"},kt("graph"),w("span",{text:String(ot)})):null):null);return at.addEventListener("click",()=>j.open(st,!1)),at}function J(st){const ot=new Date(st.getFullYear(),st.getMonth(),st.getDate()),at=(ot.getDay()+6)%7;return ot.setDate(ot.getDate()-at),ot}function xt(st){const ot=new Date(st);ot.setDate(ot.getDate()+6);const at=J(new Date),yt=Math.round((at-st)/(7*864e5));return{range:`${pi(st,{month:"short",day:"numeric"})} – ${pi(ot,{month:st.getMonth()===ot.getMonth()?void 0:"short",day:"numeric"})}${st.getFullYear()!==new Date().getFullYear()?`, ${st.getFullYear()}`:""}`,rel:yt===0?"This week":yt===1?"Last week":""}}function ut(){M.setAttribute("aria-pressed",String(e==="list")),P.setAttribute("aria-pressed",String(e==="timeline")),Ut();const st=Rt();if(V.replaceChildren(),!ja().length){V.append(w("div",{class:"empty"},w("p",{class:"empty-title",text:"Your vault is empty"}),w("p",{text:"Capture what you learn: notes in Markdown, tags and links, all encrypted on this device."})));return}if(!st.length){V.append(w("div",{class:"empty"},w("p",{class:"empty-title",text:"No matching entries"})));return}if(e==="list"){V.append(w("div",{class:"entry-list"},st.map(Y)));return}const ot=new Map;for(const yt of st){const pt=J(dl(yt.date)),T=pt.getTime();ot.has(T)||ot.set(T,{start:pt,items:[]}),ot.get(T).items.push(yt)}const at=w("div",{class:"timeline"});[...ot.values()].sort((yt,pt)=>pt.start-yt.start).forEach(yt=>{const{range:pt,rel:T}=xt(yt.start);at.append(w("section",{class:"week"},w("h2",{class:"week-head"},w("span",{class:"week-range",text:pt}),T?w("span",{class:"week-rel",text:T}):null,w("span",{class:"week-n",text:`${yt.items.length} ${yt.items.length===1?"entry":"entries"}`})),w("ol",{class:"week-items"},yt.items.map(x=>{const H=dl(x.date);return w("li",{class:"tl-item"},w("span",{class:"tl-day"},w("span",{class:"tl-dow",text:H.toLocaleDateString(void 0,{weekday:"short"})}),w("span",{class:"tl-num",text:String(H.getDate())})),w("span",{class:"tl-dot","aria-hidden":"true"}),Y(x))}))))}),V.append(at)}tu(()=>{De()&&!G.hidden&&ut()}),ea(()=>{De()&&!G.hidden&&!D.hidden&&ut()});function At(){g.classList.add("gone"),G.hidden=!1,ut(),requestAnimationFrame(()=>G.classList.add("show"))}function Tt(){j.close(!0),ct(),G.classList.remove("show"),G.hidden=!0,g.classList.remove("gone"),V.replaceChildren(),B.replaceChildren(),_.value="",n=null,u()}function Ft(st){j.flush(),WM(),Tt(),st&&ye(st)}const se=()=>{s=Date.now()};["pointerdown","keydown","input","wheel","touchstart","scroll"].forEach(st=>document.addEventListener(st,se,{passive:!0,capture:!0}));const Xt=()=>{De()&&Date.now()-s>uy&&Ft("Vault locked after 5 minutes of inactivity")};setInterval(Xt,5e3),document.addEventListener("visibilitychange",()=>{document.hidden||Xt()});async function ce(){try{const st=await jM(),ot=new Blob([JSON.stringify(st)],{type:"application/json"}),at=new Date,yt=`learning-vault-${at.getFullYear()}-${String(at.getMonth()+1).padStart(2,"0")}-${String(at.getDate()).padStart(2,"0")}.vault`,pt=w("a",{href:URL.createObjectURL(ot),download:yt});document.body.append(pt),pt.click(),setTimeout(()=>{URL.revokeObjectURL(pt.href),pt.remove()},1e3),ye(`Exported ${st.entries.length} encrypted ${st.entries.length===1?"entry":"entries"}`)}catch(st){console.error(st),ye("Export failed","error")}}async function U(){const st=L.files[0];if(L.value="",!st)return;let ot;try{ot=KM(await st.text())}catch(pt){ye(pt.message,"error");return}let at;await Ya({title:"Import backup",message:`“${st.name}” holds ${ot.entries.length} encrypted ${ot.entries.length===1?"entry":"entries"}. Enter the passcode that was used when it was exported.`,fields:[{name:"pass",type:"password",placeholder:"Backup passcode",autocomplete:"off"}],confirm:"Decrypt & import",validate:async pt=>{try{return at=await ZM(ot,pt.pass),""}catch(T){return T.code==="WRONG_PASSCODE"?"Wrong passcode for this backup.":T.message}}})&&at&&ye(`Imported ${at.added} new, ${at.updated} updated${at.skipped?`, ${at.skipped} unchanged`:""}${at.links?`, ${at.links} connections`:""}`)}async function xe(){await Ya({title:"Change passcode",message:"Every entry is re-encrypted with a key from the new passcode. Backups exported earlier keep their old passcode.",fields:[{name:"current",type:"password",placeholder:"Current passcode",autocomplete:"current-password"},{name:"next",type:"password",placeholder:"New passcode",autocomplete:"new-password"},{name:"confirm",type:"password",placeholder:"Confirm new passcode",autocomplete:"new-password"}],confirm:"Change passcode",validate:async ot=>{if(ot.next.length<yr)return`Use at least ${yr} characters.`;if(ot.next!==ot.confirm)return"New passcodes don’t match.";try{return await YM(ot.current,ot.next),""}catch(at){return at.code==="WRONG_PASSCODE"?"Current passcode is wrong.":at.message}}})&&ye("Passcode changed")}return{el:D,show(){D.hidden=!1,s=Date.now(),De()?(g.classList.add("gone"),At()):Tt(),requestAnimationFrame(()=>D.classList.add("show")),setTimeout(()=>{!De()&&!l.hidden&&l.focus({preventScroll:!0})},500)},hide(){j.close(),ct(),D.classList.remove("show"),D.classList.add("leaving"),setTimeout(()=>{D.hidden=!0,D.classList.remove("leaving")},450)},get editing(){return j.isOpen||!y.hidden},closeEditor(){y.hidden?j.close():ct()}}}function dy(){const t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 200 200"),t.setAttribute("class","rings"),t.setAttribute("aria-hidden","true"),t.innerHTML=`
    <defs>
      <linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6a1a"/></linearGradient>
      <linearGradient id="rg2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ff3d2e"/></linearGradient>
      <filter id="rglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g filter="url(#rglow)" fill="none" stroke-linecap="round">
      <circle class="ring r1" cx="100" cy="100" r="88" stroke="url(#rg1)" stroke-width="2.5" stroke-dasharray="120 18 40 18 160 20"/>
      <circle class="ring r2" cx="100" cy="100" r="70" stroke="url(#rg2)" stroke-width="3" stroke-dasharray="70 14 30 14 90 12 50 14"/>
      <circle class="ring r3" cx="100" cy="100" r="52" stroke="url(#rg1)" stroke-width="2" stroke-dasharray="40 10 80 10 30 10 60 12"/>
      <g class="keyhole"><circle cx="100" cy="94" r="9" fill="url(#rg1)" stroke="none"/><path d="M94 100 L106 100 L103 116 L97 116 Z" fill="url(#rg1)" stroke="none"/></g>
    </g>`,t}function fy(){let i=null,t=!1,e=!1;const n=w("textarea",{class:"ed-title",rows:1,placeholder:"Title","aria-label":"Title",maxlength:300}),s=w("input",{class:"field date",type:"date","aria-label":"Date"}),r=w("span",{class:"tag-edit-list"}),a=w("input",{class:"tag-input",type:"text",placeholder:"Add tag","aria-label":"Add tag",autocomplete:"off",enterkeyhint:"done"}),o=w("div",{class:"tag-edit"},r,a),l=w("ul",{class:"link-list"}),c=w("input",{class:"field",type:"url",placeholder:"https://…","aria-label":"Add link",inputmode:"url",autocomplete:"off",enterkeyhint:"done"}),h=w("button",{class:"btn ghost",type:"button",text:"Add"}),f=w("button",{class:"seg",type:"button","aria-pressed":"true",text:"Write"}),d=w("button",{class:"seg",type:"button","aria-pressed":"false",text:"Preview"}),m=w("textarea",{class:"ed-notes md",placeholder:"Notes in Markdown: **bold**, _italic_, - lists, `code`, [links](https://…)","aria-label":"Notes (Markdown)"}),v=w("div",{class:"md-preview",hidden:!0}),g=w("button",{class:"btn ghost danger-text",type:"button"},kt("trash"),w("span",{text:"Delete"})),p=w("button",{class:"btn primary",type:"button",text:"Done"}),u=w("button",{class:"icon-btn",type:"button","aria-label":"Close"},kt("close")),E=w("span",{class:"ed-meta"}),_=Uf({getKey:()=>i?Ur(i.id):null,ensureSaved:L,kind:"learning"}),S=w("div",{class:"sheet vault-sheet",role:"dialog","aria-modal":"true","aria-label":"Vault entry"},w("div",{class:"sheet-head"},E,u),n,w("div",{class:"ed-row"},w("label",{class:"ed-label",text:"Date"}),s),w("div",{class:"ed-row"},w("label",{class:"ed-label",text:"Tags"}),o),w("div",{class:"ed-row top"},w("label",{class:"ed-label",text:"Links"}),w("div",{class:"links"},l,w("div",{class:"link-add"},c,h))),w("div",{class:"ed-notes-head"},w("div",{class:"segmented small",role:"group","aria-label":"Notes mode"},f,d)),m,v,_.el,w("div",{class:"sheet-actions"},g,w("span",{class:"spacer"}),p)),I=w("div",{class:"sheet-wrap",hidden:!0},S),R=qc(async()=>{if(!(!i||!e)){e=!1;try{await Hh(i),t&&(t=!1,g.querySelector("span").textContent="Delete"),E.textContent="Saved · encrypted"}catch(D){E.textContent="Not saved",console.error(D)}}},500),A=()=>{e=!0,E.textContent="Saving…",R()};async function L(){!i||!t&&!e||(R.cancel(),e=!1,await Hh(i),t&&(t=!1,g.querySelector("span").textContent="Delete"),E.textContent="Saved · encrypted")}const y=()=>{n.style.height="auto",n.style.height=`${n.scrollHeight}px`};n.addEventListener("input",()=>{i.title=n.value.trim(),y(),A()}),n.addEventListener("keydown",D=>{D.key==="Enter"&&(D.preventDefault(),m.focus())}),s.addEventListener("change",()=>{s.value&&(i.date=s.value,A())}),m.addEventListener("input",()=>{i.notes=m.value,A()}),Nf(m,{getKey:()=>i?Ur(i.id):null,ensureSaved:L,allowLearnings:()=>!0}),v.addEventListener("click",D=>{const Z=D.target.closest(".wikilink");if(!Z||!i)return;const ct=(Z.dataset.title||"").trim().toLowerCase(),ft=bf(Ur(i.id)).find(Ut=>Ut.entry&&Ut.entry.title.toLowerCase()===ct),Rt=ft?null:ru().find(Ut=>Ut.title.toLowerCase()===ct);ft||Rt?ou(ft?ft.other:Rt.key):ye(`No entry called “${Z.dataset.title}”`)});function M(){r.replaceChildren(...i.tags.map(D=>{const Z=w("button",{class:"tag removable",type:"button","aria-label":`Remove tag ${D}`},w("span",{text:`#${D}`}),kt("close"));return Z.addEventListener("click",()=>{i.tags=i.tags.filter(ct=>ct!==D),M(),A()}),Z}))}function P(D){const Z=D.trim().replace(/^#/,"").replace(/\s+/g,"-").toLowerCase().slice(0,40);Z&&!i.tags.includes(Z)&&(i.tags=[...i.tags,Z],M(),A())}a.addEventListener("keydown",D=>{D.key==="Enter"||D.key===","?(D.preventDefault(),P(a.value),a.value=""):D.key==="Backspace"&&!a.value&&i.tags.length&&(i.tags=i.tags.slice(0,-1),M(),A())}),a.addEventListener("input",()=>{a.value.includes(",")&&(a.value.split(",").slice(0,-1).forEach(P),a.value=a.value.split(",").pop())}),a.addEventListener("blur",()=>{a.value.trim()&&(P(a.value),a.value="")}),o.addEventListener("click",D=>{D.target===o&&a.focus()});function W(){l.replaceChildren(...i.links.map(D=>{const Z=w("button",{class:"icon-btn small",type:"button","aria-label":`Remove link ${D}`},kt("close"));Z.addEventListener("click",()=>{i.links=i.links.filter(ft=>ft!==D),W(),A()});let ct=D;try{const ft=new URL(D);ct=ft.hostname.replace(/^www\./,"")+(ft.pathname.length>1?ft.pathname:"")}catch{}return w("li",{},kt("link"),w("a",{href:D,target:"_blank",rel:"noopener noreferrer",text:ct,title:D}),Z)}))}function B(){let D=c.value.trim();if(D){/^https?:\/\//i.test(D)||(D=`https://${D}`);try{const Z=new URL(D);if(!/^https?:$/.test(Z.protocol))throw 0}catch{ye("That doesn’t look like a web link","error");return}i.links.includes(D)||(i.links=[...i.links,D],W(),A()),c.value=""}}h.addEventListener("click",B),c.addEventListener("keydown",D=>{D.key==="Enter"&&(D.preventDefault(),B())});function V(D){f.setAttribute("aria-pressed",String(!D)),d.setAttribute("aria-pressed",String(D)),m.hidden=D,v.hidden=!D,D&&(v.innerHTML=ly(m.value)||'<p class="muted">Nothing to preview yet.</p>')}f.addEventListener("click",()=>V(!1)),d.addEventListener("click",()=>V(!0));let z;const G=()=>{clearTimeout(z),g.classList.remove("confirm"),g.querySelector("span").textContent="Delete"};g.addEventListener("click",async()=>{if(t){i=null,j.close(!0);return}if(!g.classList.contains("confirm")){g.classList.add("confirm"),g.querySelector("span").textContent="Tap again to delete",z=setTimeout(G,3e3);return}const D=i.id;i=null,j.close(!0),await $M(D),ye("Entry deleted")}),p.addEventListener("click",()=>j.close()),u.addEventListener("click",()=>j.close()),I.addEventListener("pointerdown",D=>{D.target===I&&j.close()}),I.addEventListener("keydown",D=>{D.key==="Escape"&&(D.stopPropagation(),j.close())});const j={el:I,isOpen:!1,open(D,Z){i=structuredClone(D),t=Z,e=!1,G(),n.value=i.title,s.value=i.date,m.value=i.notes,a.value=c.value="",M(),W(),V(!Z&&!!i.notes),E.textContent=Z?"New entry":`Edited ${pi(i.updatedAt)}`,g.querySelector("span").textContent=Z?"Discard":"Delete",I.hidden=!1,j.isOpen=!0,_.show(),requestAnimationFrame(()=>{I.classList.add("show"),y()}),Z&&setTimeout(()=>n.focus({preventScroll:!0}),60)},flush(){i&&e&&R.flush()},close(D=!1){if(j.isOpen){if(!D&&i){a.value.trim()&&(P(a.value),a.value="");const Z=!i.title&&!i.notes&&!i.tags.length&&!i.links.length;!(t&&Z)&&e&&R.flush()}i=null,_.hide(),j.isOpen=!1,I.classList.remove("show"),setTimeout(()=>{j.isOpen||(I.hidden=!0)},250)}}};return Co("v",j,D=>{const Z=De()&&eu(D);return Z?(j.open(Z,!1),!0):!1}),j}const Us={en:"English",ru:"Russian"},Fs=[1,3,7,14,30],py=10;let Rn=[];const xc=new Set,Lo=()=>xc.forEach(i=>i(Rn)),lu=i=>(xc.add(i),()=>xc.delete(i)),kf=()=>Rn;function na(){const i=new Date;return Math.floor((i.getTime()-i.getTimezoneOffset()*6e4)/864e5)}async function my(){Rn=(await Wi("words")).sort((i,t)=>t.createdAt-i.createdAt),Lo()}const gy=(i,t)=>i.trim().toLowerCase()===t.trim().toLowerCase(),qh=(i,t,e)=>Rn.find(n=>n.lang===t&&n.id!==e&&gy(n.word,i));async function vy(i){const t=Date.now(),e={id:bo(),...i,createdAt:t,updatedAt:t,step:0,due:na(),last:0};return await _i("words",e),Rn=[e,...Rn],Lo(),e}async function Bf(i,t){const e={...i,...t,updatedAt:Date.now()};await _i("words",e),Object.assign(i,e),Lo()}async function _y(i){await wo("words",i),Rn=Rn.filter(t=>t.id!==i),Lo()}const zf=i=>i.step>=Fs.length,Mc=()=>Rn.filter(i=>i.due<=na()).sort((i,t)=>i.due-t.due||i.createdAt-t.createdAt);function yc(){const i=Rn.filter(t=>t.last===na()).length;return Mc().slice(0,Math.max(0,py-i))}function xy(i,t){const e=na();return Bf(i,t?{step:Math.min(i.step+1,Fs.length),due:e+Fs[Math.min(i.step,Fs.length-1)],last:e}:{step:0,due:e+1,last:e})}const My="https://freedictionaryapi.com/api/v1/entries",yy=/^\W*(c\. ?)?\d{4}\b/,Sy=/^(synonym|antonym|hypernym|hyponym|holonym|meronym|coordinate term|near-synonym|related|see also|usage)[a-z ]*:/i;function wy(i,t){return(i.examples||[]).concat((i.quotes||[]).map(e=>e.text||"")).flatMap(e=>e.split(`
`)).map(e=>e.trim()).find(e=>e&&e.length<=t&&!Sy.test(e)&&!yy.test(e))||""}function by(i,t){if(t==="ru"){const e=n=>(i.forms||[]).find(s=>s.tags?.includes(n))?.word;return[e("canonical"),e("romanization")].filter(Boolean).join(" · ")}return(i.pronunciations||[]).find(e=>e.type==="ipa")?.text||""}async function Ey(i,t,e){for(const n of new Set([i,i.toLowerCase()])){const s=await fetch(`${My}/${t}/${encodeURIComponent(n)}`,{signal:e});if(s.status===404)continue;if(!s.ok)throw new Error(`Dictionary answered ${s.status}`);const r=await s.json(),a=[];for(const o of r.entries||[])for(const l of o.senses||[]){const c=(l.definition||"").trim();c&&a.push({pos:o.partOfSpeech||"",meaning:c,example:wy(l,160)})}if(a.length)return{word:n,say:by(r.entries[0],t),source:r.source?.url||"",senses:a.slice(0,5)}}return null}const co=(i,t)=>`${i} ${t}${i===1?"":"s"}`,pl=i=>/[\u0400-\u04ff]/.test(i),cu="speechSynthesis"in window,Yh={en:"en-US",ru:"ru-RU"};cu&&speechSynthesis.getVoices();function Ty(i){if(!cu){ye("This browser can’t speak words");return}const t=speechSynthesis.getVoices(),e=t.find(s=>s.lang.replace("_","-")===Yh[i.lang])||t.find(s=>s.lang.slice(0,2)===i.lang);if(t.length&&!e){ye(`This device has no ${Us[i.lang]} voice`);return}const n=new SpeechSynthesisUtterance(i.word);n.lang=Yh[i.lang],e&&(n.voice=e),n.rate=.85,speechSynthesis.cancel(),speechSynthesis.speak(n)}const Ay=i=>w("span",{class:"steps",role:"img","aria-label":zf(i)?"Learned":`Step ${i.step} of ${Fs.length}`},Fs.map((t,e)=>w("i",{class:e<i.step?"on":""})));function Cy({onBack:i}){const t=w("input",{class:"search-input",type:"search",placeholder:"Search words","aria-label":"Search words",autocomplete:"off",autocapitalize:"none",enterkeyhint:"search"}),e=w("span",{class:"count"}),n=w("button",{class:"icon-btn",type:"button","aria-label":"Back to the vortex",title:"Back (Esc)"},kt("back")),s=w("button",{class:"btn primary",type:"button"},kt("plus"),w("span",{text:"Add word"})),r=w("button",{class:"btn ghost",type:"button"}),a=w("p",{class:"words-note"}),o=w("div",{class:"tag-row",role:"group","aria-label":"Show"}),l=w("div"),c=w("main",{class:"space-scroll"},w("div",{class:"words-head"},w("div",{class:"words-actions"},s,r,a),o),l),h=w("section",{id:"words",class:"screen words-screen",hidden:!0,"aria-label":"Vocabulary Vault"},w("header",{class:"topbar"},n,w("label",{class:"search"},kt("search"),t),e),c),f=Py(),d=Ly({onEdit:u=>f.open(u)});document.body.append(d.el,f.el);const m=[["all","All",()=>!0],["en",Us.en,u=>u.lang==="en"],["ru",Us.ru,u=>u.lang==="ru"],["learning","Still learning",u=>!zf(u)]];let v="all";n.addEventListener("click",()=>i()),t.addEventListener("input",()=>p()),s.addEventListener("click",()=>f.open()),r.addEventListener("click",()=>{ie.tap(),d.practise(yc())});function g(u,E){const _=w("button",{class:"card word-card",type:"button",lang:u.lang,style:{"--d":`${E%24*35}ms`,"--fd":`${5+E*1.7%4}s`,"--fo":`${-(E*.73)%5}s`}},w("span",{class:"card-head",lang:"en"},w("span",{class:"dot"}),w("span",{text:[Us[u.lang],u.pos].filter(Boolean).join(" · ")}),Ay(u)),w("span",{class:"card-title",text:u.word}),u.meaning?w("span",{class:"card-notes",lang:"en",text:u.meaning}):null);return _.addEventListener("click",()=>{ie.tap(),d.view(u)}),_}function p(){const u=kf(),E=t.value.trim().toLowerCase(),_=m.find(R=>R[0]===v)[2],S=u.filter(R=>_(R)&&(!E||[R.word,R.say,R.meaning,R.example,R.mine].some(A=>(A||"").toLowerCase().includes(E))));e.textContent=S.length===u.length?co(u.length,"word"):`${S.length} of ${u.length}`;const I=yc().length;r.hidden=!u.length,r.disabled=!I,r.textContent=I?`Practise ${co(I,"word")}`:"Done for today",a.textContent=u.length&&!I?Ry():"",a.hidden=!a.textContent,o.hidden=!u.length,o.replaceChildren(...m.map(([R,A,L])=>w("button",{class:`chip${v===R?" active":""}`,type:"button","aria-pressed":String(v===R),onclick:()=>{v=R,p()}},A,w("span",{class:"chip-n",text:String(u.filter(L).length)})))),u.length?S.length?l.replaceChildren(w("div",{class:"card-grid"},S.map(g))):l.replaceChildren(w("div",{class:"empty"},w("p",{class:"empty-title",text:"Nothing matches"}),w("p",{text:E?`No word here contains “${t.value.trim()}”.`:"No words in this group yet."}))):l.replaceChildren(w("div",{class:"empty"},w("p",{class:"empty-title",text:"No words yet"}),w("p",{text:"Add an English or Russian word. Its meaning fills in when you’re online."})))}return lu(()=>{!h.hidden&&!h.classList.contains("leaving")&&p()}),{el:h,show(){p(),h.hidden=!1,c.scrollTop=0,h.classList.remove("leaving"),requestAnimationFrame(()=>h.classList.add("show"))},hide(){f.close(),d.close(),h.classList.add("leaving"),h.classList.remove("show"),setTimeout(()=>{h.hidden=!0,h.classList.remove("leaving")},450)}}}function Ry(){if(Mc().length)return`${co(Mc().length,"more word")} tomorrow.`;const i=Math.min(...kf().map(t=>t.due))-na();return i<=1?"Next practice is tomorrow.":`Next practice is in ${i} days.`}function Ly({onEdit:i}){let t=[],e=null,n=!1,s=0,r=0,a=new Set,o=!1;const l=w("p",{class:"ed-meta","aria-live":"polite"}),c=w("button",{class:"icon-btn",type:"button","aria-label":"Close"},kt("close")),h=w("div",{class:"face front"}),f=w("div",{class:"face reverse"}),d=w("div",{class:"flip",role:"button",tabindex:0},w("div",{class:"flip-in"},h,f)),m=w("div",{class:"stage-actions"}),v=w("div",{class:"stage",role:"dialog","aria-modal":"true","aria-label":"Word card"},w("div",{class:"sheet-head"},l,c),d,m),g=w("div",{class:"sheet-wrap words-wrap stage-wrap",hidden:!0},v),p=()=>d.classList.contains("on"),u=(y,M,P="ghost",W)=>w("button",{class:`btn ${P}`,type:"button",onclick:M},W?kt(W):null,w("span",{text:y}));function E(y=!p()){d.classList.toggle("on",y),h.inert=y,f.inert=!y,d.setAttribute("aria-label",y?`${e.word}: ${e.meaning||"no meaning yet"}. Turn back`:`${e.word}. Show the meaning`),_()}function _(){const y=u("Listen",()=>Ty(e),"ghost","sound");n?p()?m.replaceChildren(y,w("span",{class:"spacer"}),u("Forgot",()=>I(!1)),u("Knew it",()=>I(!0),"primary")):m.replaceChildren(y,w("span",{class:"spacer"}),u("Show meaning",()=>E(),"primary")):m.replaceChildren(y,u("Edit",()=>i(e),"ghost","pen"),w("span",{class:"spacer"}),u(p()?"Show word":"Show meaning",()=>E(),"primary"))}function S(y){e=y;const M=()=>{h.replaceChildren(w("p",{class:"face-kind",text:[Us[y.lang],y.pos].filter(Boolean).join(" · ")}),w("p",{class:"face-word",lang:y.lang,text:y.word}),y.say?w("p",{class:"face-say",text:y.say}):null);const P=(W,B,V)=>B?w("div",{},w("p",{class:"face-label",text:W}),w("p",{lang:V,text:B})):null;f.replaceChildren(w("p",{class:"face-meaning",text:y.meaning||"No meaning yet. Tap Edit to add one."}),...[P("Example",y.example,y.lang),P("My sentence",y.mine,y.lang)].filter(Boolean)),f.scrollTop=0,l.textContent=n?a.has(y.id)?"Once more":`${s-t.filter(W=>!a.has(W.id)).length+1} of ${s}`:`Added ${pi(y.createdAt)}`};d.classList.add("swap"),M(),E(!1),d.offsetWidth,d.classList.remove("swap"),L.isOpen&&d.focus({preventScroll:!0})}async function I(y){if(o)return;o=!0;const M=e;try{a.has(M.id)||(await xy(M,y),y&&r++),y?ie.land():ie.tap(),t.shift(),y||(a.add(M.id),t.push(M)),t.length?S(t[0]):R()}catch(P){console.error(P),ye("Could not save that answer","error")}finally{o=!1}}function R(){e=null,l.textContent="",d.hidden=!0;const y=s-r;m.replaceChildren(w("div",{class:"stage-end"},w("p",{class:"empty-title",text:"Done for today"}),w("p",{class:"muted",text:`You knew ${r} of ${s}.${y?` ${co(y,"word")} will come back tomorrow.`:""}`}),u("Finish",()=>L.close(),"primary")))}function A(){d.hidden=!1,g.hidden=!1,L.isOpen=!0,requestAnimationFrame(()=>{g.classList.add("show"),d.focus({preventScroll:!0})})}d.addEventListener("click",()=>{ie.tap(),E()}),c.addEventListener("click",()=>L.close()),g.addEventListener("pointerdown",y=>{y.target===g&&!n&&L.close()}),g.addEventListener("keydown",y=>{if(y.key==="Escape"){y.stopPropagation(),L.close();return}!e||y.target.closest("button")||((y.key===" "||y.key==="Enter")&&(y.preventDefault(),E()),n&&p()&&y.key==="ArrowLeft"&&I(!1),n&&p()&&y.key==="ArrowRight"&&I(!0))}),lu(y=>{!L.isOpen||n||!e||(y.includes(e)?S(e):L.close())});const L={el:g,isOpen:!1,view(y){n=!1,t=[],S(y),A()},practise(y){y.length&&(n=!0,t=[...y],s=y.length,r=0,a=new Set,S(t[0]),A())},close(){L.isOpen&&(L.isOpen=!1,cu&&speechSynthesis.cancel(),g.classList.remove("show"),setTimeout(()=>{L.isOpen||(g.hidden=!0)},250))}};return Co("w",L,()=>!1),L}function Py(){let i=null,t="en",e="",n=null,s="",r=new Set;const a=w("input",{class:"field word-in",type:"text",placeholder:"Word","aria-label":"Word",maxlength:80,autocomplete:"off",autocapitalize:"none",spellcheck:"false",enterkeyhint:"done"}),o=Object.entries(Us).map(([z,G])=>w("button",{class:"seg",type:"button","data-lang":z,text:G,onclick:()=>{R(z),M()}})),l=w("p",{class:"word-status",role:"status"}),c=w("div",{class:"sense-list"}),h=(z,G,j)=>{const D=w("textarea",{class:"field area",rows:j,maxlength:600,"aria-label":G});return D.addEventListener("input",()=>{D.value.trim()?r.add(z):r.delete(z)}),{input:D,row:w("label",{class:"dialog-field"},w("span",{text:G}),D)}},f=h("meaning","Meaning",2),d=h("example","Example",2),m=h("mine","My own sentence",2),v=h("say","How to say it",1),g=w("p",{class:"ed-meta"}),p=w("button",{class:"icon-btn",type:"button","aria-label":"Close"},kt("close")),u=w("button",{class:"btn ghost danger-text",type:"button"},kt("trash"),w("span",{text:"Delete"})),E=w("button",{class:"btn primary",type:"submit",text:"Save"}),_=w("form",{class:"sheet",role:"dialog","aria-modal":"true","aria-label":"Word",novalidate:!0},w("div",{class:"sheet-head"},g,p),w("div",{class:"word-row"},a,w("div",{class:"segmented",role:"group","aria-label":"Language"},o)),l,c,f.row,d.row,m.row,v.row,w("div",{class:"sheet-actions"},u,w("span",{class:"spacer"}),E)),S=w("div",{class:"sheet-wrap words-wrap",hidden:!0},_);let I="";function R(z){t=z;for(const G of o)G.setAttribute("aria-pressed",String(G.dataset.lang===z));for(const G of[a,d.input,m.input])G.lang=z}function A(z){I=z.pos,r.has("meaning")||(f.input.value=z.meaning),r.has("example")||(d.input.value=z.example)}function L(z,G){l.replaceChildren(z,...G?[" ",w("a",{href:G,target:"_blank",rel:"noopener noreferrer",text:"Wiktionary"})," via ",w("a",{href:"https://freedictionaryapi.com",target:"_blank",rel:"noopener noreferrer",text:"FreeDictionaryAPI.com"})]:[])}function y(){n?.abort(),n=null,e="",I="",c.replaceChildren(),L(""),r.has("meaning")||(f.input.value=""),r.has("example")||(d.input.value=""),r.has("say")||(v.input.value="")}async function M(){P.cancel();const z=a.value.trim(),G=`${t}:${z}`;if(!V.isOpen||G===s||(s=G,y(),!z))return;if(qh(z,t,i?.id)){L("This word is already in your vault.");return}if(t==="ru"&&!pl(z)){L("Type it in Russian letters, like книга, to get its meaning.");return}if(t==="en"&&pl(z))return;const j=n=new AbortController,D=setTimeout(()=>j.abort("slow"),1e4);L("Looking it up…");try{const Z=await Ey(z,t,j.signal);if(n!==j)return;if(!Z){L("Not in the dictionary. Check the spelling, or write the meaning yourself.");return}e=Z.source,r.has("say")||(v.input.value=Z.say),A(Z.senses[0]),L("Meaning from",e||"https://en.wiktionary.org"),Z.senses.length>1&&c.replaceChildren(...Z.senses.map((ct,ft)=>w("button",{class:"sense",type:"button","aria-pressed":String(ft===0),onclick:Rt=>{r.delete("meaning"),r.delete("example"),A(ct);for(const Ut of c.children)Ut.setAttribute("aria-pressed",String(Ut===Rt.currentTarget))}},ct.pos?w("i",{text:ct.pos}):null,w("span",{text:ct.meaning}))))}catch{if(n!==j)return;s="",L(navigator.onLine===!1?"You’re offline. Write the meaning yourself, or add it later.":"The dictionary can’t be reached. Write the meaning yourself.")}finally{clearTimeout(D)}}const P=qc(M,600);a.addEventListener("input",()=>{pl(a.value)&&t!=="ru"&&R("ru"),P()}),a.addEventListener("keydown",z=>{z.key==="Enter"&&(z.preventDefault(),M())}),_.addEventListener("submit",async z=>{z.preventDefault();const G=a.value.trim();if(!G){a.focus();return}if(qh(G,t,i?.id)){L("This word is already in your vault.");return}const j={word:G,lang:t,pos:I,source:e,meaning:f.input.value.trim(),example:d.input.value.trim(),mine:m.input.value.trim(),say:v.input.value.trim()};E.disabled=!0;try{i?await Bf(i,j):(await vy(j),ie.land()),V.close()}catch(D){console.error(D),ye("Could not save that word","error")}finally{E.disabled=!1}});let W;const B=()=>{clearTimeout(W),u.classList.remove("confirm"),u.querySelector("span").textContent="Delete"};u.addEventListener("click",async()=>{if(!u.classList.contains("confirm")){u.classList.add("confirm"),u.querySelector("span").textContent="Tap again to delete",W=setTimeout(B,3e3);return}const z=i.id;V.close(),await _y(z),ye("Word deleted")}),p.addEventListener("click",()=>V.close()),S.addEventListener("keydown",z=>{z.key==="Escape"&&(z.stopPropagation(),V.close())});const V={el:S,isOpen:!1,open(z=null){i=z,r=new Set,B(),y(),R(z?.lang||t),a.value=z?.word||"";for(const[G,j]of Object.entries({meaning:f,example:d,mine:m,say:v}))j.input.value=z?.[G]||"",j.input.value&&r.add(G);I=z?.pos||"",e=z?.source||"",s=z?`${t}:${z.word}`:"",e&&L("Meaning from",e),g.textContent=z?"Edit word":"New word",u.hidden=!z,S.hidden=!1,V.isOpen=!0,_.scrollTop=0,requestAnimationFrame(()=>S.classList.add("show")),z||a.focus({preventScroll:!0})},close(){V.isOpen&&(V.isOpen=!1,P.cancel(),n?.abort(),n=null,document.activeElement?.blur?.(),S.classList.remove("show"),setTimeout(()=>{V.isOpen||(S.hidden=!0)},250))}};return Co("x",V,()=>!1),V}const Dy=.81,Iy=-36,Uy=26,Fy=.035,Ny=.42,Hf=.002,Oy=1-Math.pow(Hf,1/320),ky=24;class By{constructor(){this.n=0,this.m=0,this.cap=0,this.alpha=0,this.ensure(64),this.edges=new Int32Array(0),this.ebias=new Float32Array(0),this.estr=new Float32Array(0),this.deg=new Int32Array(64)}ensure(t){if(t<=this.cap)return;const e=Math.max(64,1<<Math.ceil(Math.log2(t))),n=(r,a,o=Float32Array)=>{const l=new o(a);return r&&l.set(r.subarray(0,Math.min(r.length,a))),l};this.pos=n(this.pos,e*3),this.vel=n(this.vel,e*3),this.deg=n(this.deg,e,Int32Array);const s=e*6+64;this.cellCap=s,this.cx=new Float32Array(s),this.cy=new Float32Array(s),this.cz=new Float32Array(s),this.hs=new Float32Array(s),this.sx=new Float32Array(s),this.sy=new Float32Array(s),this.sz=new Float32Array(s),this.mass=new Float32Array(s),this.point=new Int32Array(s),this.child=new Int32Array(s*8),this.stack=new Int32Array(s),this.cap=e}setGraph(t,e){this.ensure(t),this.n=t,this.m=e.length/2,this.edges=e;const n=this.deg;n.fill(0,0,t);for(let s=0;s<e.length;s++)n[e[s]]++;this.ebias=new Float32Array(this.m),this.estr=new Float32Array(this.m);for(let s=0;s<this.m;s++){const r=e[s*2],a=e[s*2+1];this.ebias[s]=n[r]/(n[r]+n[a]),this.estr[s]=1/Math.min(n[r],n[a])}}reheat(t=.6){this.alpha=Math.max(this.alpha,t)}get active(){return this.alpha>Hf}run(t){if(!this.active||this.n===0)return this.alpha=0,0;const e=performance.now();let n=0;do this.tick(),n++;while(this.active&&performance.now()-e<t);return n}tick(){const{n:t,pos:e,vel:n}=this,s=this.alpha+=(0-this.alpha)*Oy;this.links(s),this.charge(s);const r=Fy*s,a=1-Ny;for(let o=0,l=0;o<t;o++,l+=3)n[l]-=e[l]*r,n[l+1]-=e[l+1]*r,n[l+2]-=e[l+2]*r,n[l]*=a,n[l+1]*=a,n[l+2]*=a,e[l]+=n[l],e[l+1]+=n[l+1],e[l+2]+=n[l+2]}links(t){const{edges:e,ebias:n,estr:s,pos:r,vel:a,m:o}=this;for(let l=0;l<o;l++){const c=e[l*2]*3,h=e[l*2+1]*3;let f=r[h]+a[h]-r[c]-a[c],d=r[h+1]+a[h+1]-r[c+1]-a[c+1],m=r[h+2]+a[h+2]-r[c+2]-a[c+2],v=Math.sqrt(f*f+d*d+m*m)||.001;v=(v-Uy)/v*t*s[l],f*=v,d*=v,m*=v;const g=n[l];a[h]-=f*g,a[h+1]-=d*g,a[h+2]-=m*g,a[c]+=f*(1-g),a[c+1]+=d*(1-g),a[c+2]+=m*(1-g)}}build(){const{n:t,pos:e}=this;let n=1/0,s=1/0,r=1/0,a=-1/0,o=-1/0,l=-1/0;for(let c=0;c<t*3;c+=3){const h=e[c],f=e[c+1],d=e[c+2];h<n&&(n=h),h>a&&(a=h),f<s&&(s=f),f>o&&(o=f),d<r&&(r=d),d>l&&(l=d)}this.ncell=0,this.newCell((n+a)/2,(s+o)/2,(r+l)/2,Math.max(a-n,o-s,l-r)/2+.001);for(let c=0;c<t;c++)this.insert(c)}newCell(t,e,n,s){const r=this.ncell++;return this.cx[r]=t,this.cy[r]=e,this.cz[r]=n,this.hs[r]=s,this.sx[r]=0,this.sy[r]=0,this.sz[r]=0,this.mass[r]=0,this.point[r]=-1,this.child.fill(-1,r*8,r*8+8),r}childOf(t,e,n,s){const r=(e>=this.cx[t]?1:0)|(n>=this.cy[t]?2:0)|(s>=this.cz[t]?4:0);let a=this.child[t*8+r];if(a<0){const o=this.hs[t]/2;a=this.newCell(this.cx[t]+(r&1?o:-o),this.cy[t]+(r&2?o:-o),this.cz[t]+(r&4?o:-o),o),this.child[t*8+r]=a}return a}insert(t){const{pos:e}=this,n=e[t*3],s=e[t*3+1],r=e[t*3+2];let a=0;for(let o=0;;o++){this.mass[a]+=1,this.sx[a]+=n,this.sy[a]+=s,this.sz[a]+=r;const l=this.point[a];if(l===-2){a=this.childOf(a,n,s,r);continue}if(l===-1){this.point[a]=t;return}if(o>=ky||this.ncell+16>this.cellCap)return;this.point[a]=-2;const c=l*3,h=this.childOf(a,e[c],e[c+1],e[c+2]);this.mass[h]=1,this.sx[h]=e[c],this.sy[h]=e[c+1],this.sz[h]=e[c+2],this.point[h]=l,a=this.childOf(a,n,s,r)}}charge(t){const{n:e,pos:n,vel:s,stack:r,mass:a,point:o,child:l,hs:c,sx:h,sy:f,sz:d}=this;if(e<2)return;this.build();const m=Iy*t;for(let v=0;v<e;v++){const g=v*3,p=n[g],u=n[g+1],E=n[g+2];let _=0,S=0,I=0,R=0;for(r[R++]=0;R>0;){const A=r[--R],L=a[A];if(L===0)continue;const y=o[A];if(y===v&&L===1)continue;let M=h[A]/L-p,P=f[A]/L-u,W=d[A]/L-E,B=M*M+P*P+W*W;const V=c[A]*2;if(y===-2&&V*V/Dy>=B){const G=A*8;for(let j=0;j<8;j++){const D=l[G+j];D>=0&&(r[R++]=D)}continue}if(y===v)continue;B<1e-6&&(M=(Math.random()-.5)*.01,P=(Math.random()-.5)*.01,W=(Math.random()-.5)*.01,B=M*M+P*P+W*W),B<1&&(B=Math.sqrt(B));const z=m*L/B;_+=M*z,S+=P*z,I+=W*z}s[g]+=_,s[g+1]+=S,s[g+2]+=I}}radius(){const{n:t,pos:e}=this;if(!t)return 1;let n=0;for(let s=0;s<t*3;s+=3)n+=e[s]*e[s]+e[s+1]*e[s+1]+e[s+2]*e[s+2];return Math.sqrt(n/t)*1.45+1}}const ys=6,Nr=64,ml=new Ot("#4fd8ff"),gl=new Ot("#ffb347"),uu=`
  uniform sampler2D uPos;
  uniform float uTime;
  uniform float uFocus;
  uniform float uDim;
  uniform float uReveal;
  uniform float uFade;
  uniform vec3 uIdea;
  uniform vec3 uLearn;
  uniform vec2 uView;         // viewport, CSS px
  uniform vec2 uGain;         // brightness for big graphs (x: nodes, y: threads): additive glow piles up
  uniform float uPxRatio;
  // the curve every thread follows (and every pulse rides on)
  vec3 threadPoint(vec3 pa, vec3 pb, float t, float seed) {
    vec3 d = pb - pa;
    float len = length(d);
    vec3 dir = d / max(len, 1e-4);
    vec3 side = normalize(cross(dir, abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 side2 = cross(dir, side);
    float ang = seed * 6.2831;
    return mix(pa, pb, t) + (side * cos(ang) + side2 * sin(ang)) * sin(3.14159 * t) * len * 0.12;
  }
  // pulse position along a thread at time t (same in the ribbon and the sprite)
  float pulseSpeed(float seed, float hi) { return (0.16 + 0.2 * fract(seed * 7.31)) * (1.0 + 1.2 * hi); }
  float pulseT(float seed, float hi) {
    float ph = fract(uTime * pulseSpeed(seed, hi) + seed * 9.7);
    return seed > 0.5 ? ph : 1.0 - ph;
  }
  float growAt() { return clamp((uReveal - 0.35) / 0.55, 0.0, 1.0); }
  vec4 nodeData(float i) {
    return texelFetch(uPos, ivec2(int(mod(i, ${Nr}.0)), int(floor(i / ${Nr}.0))), 0);
  }
  // gentle floating, in world units (the same formula runs in JS for picking)
  vec3 drift(float seed, float t) {
    return 0.07 * vec3(sin(t * 0.41 + seed * 6.283), sin(t * 0.33 + seed * 12.17), sin(t * 0.37 + seed * 4.71));
  }
  vec3 worldPos(float i, out float kind, out float seed) {
    vec4 d = nodeData(i);
    kind = floor(d.w);
    seed = fract(d.w);
    return (modelMatrix * vec4(d.xyz, 1.0)).xyz + drift(seed, uTime);
  }
`,zy=`
  ${uu}
  uniform float uPx;          // pixels per world unit at distance 1
  attribute vec4 aNode;       // index, size, reveal order (0 centre .. 1 edge), degree
  attribute float aHi;        // 1 = neighbour of the focused node
  varying vec2 vUv;
  varying vec3 vCol;
  varying float vA;
  varying float vHot;
  void main() {
    float kind, seed;
    vec3 wp = worldPos(aNode.x, kind, seed);
    float isFocus = abs(aNode.x - uFocus) < 0.5 ? 1.0 : 0.0;
    float rv = smoothstep(aNode.z * 0.75, aNode.z * 0.75 + 0.25, uReveal);
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    float size = aNode.y * (1.0 + 0.45 * isFocus) * (0.35 + 0.65 * rv);
    size = max(size, 7.0 * -mv.z / uPx) * 2.2;               // core never under ~7 px; quad holds the glow
    mv.xy += position.xy * size;
    gl_Position = projectionMatrix * mv;
    vUv = position.xy * 2.0;
    vCol = kind > 0.5 ? uLearn : uIdea;
    float lit = max(aHi, isFocus);
    vA = rv * uFade * mix(1.0, mix(0.16, 1.0, lit), uDim) * mix(uGain.x, 1.0, lit * uDim);
    vHot = isFocus * uDim + 0.25 * min(aNode.w, 6.0) / 6.0;
  }
`,Hy=`
  varying vec2 vUv;
  varying vec3 vCol;
  varying float vA;
  varying float vHot;
  void main() {
    float d = length(vUv);
    if (d > 1.0) discard;
    float r = d * 2.2;                                       // 1.0 = the node's own radius
    float core = smoothstep(0.42, 0.16, r);
    float body = smoothstep(1.0, 0.55, r) * 0.55;
    float ring = smoothstep(0.08, 0.0, abs(r - 0.72)) * 0.3;
    float halo = exp(-r * r * 1.1) * 0.42 * (1.0 + vHot) * (1.0 - d);
    vec3 c = vCol * (body + ring + halo) + mix(vCol, vec3(1.0), 0.6) * core * (0.9 + 0.7 * vHot);
    gl_FragColor = vec4(min(c * vA, vec3(1.6)), 1.0);
  }
`,Vy=`
  ${uu}
  attribute vec2 aEnds;       // node indices
  attribute vec2 aSeg;        // t at the other end of this segment, side (-1 / +1)
  // position.x: t along the thread (0..1), position.y: per-link seed
  varying float vT;
  varying float vSeed;
  varying float vSide;
  varying vec3 vCol;
  varying float vA;
  varying float vHi;
  void main() {
    float ka, sa, kb, sb;
    vec3 pa = worldPos(aEnds.x, ka, sa);
    vec3 pb = worldPos(aEnds.y, kb, sb);
    float t = position.x;
    float seed = position.y;
    float hi = (abs(aEnds.x - uFocus) < 0.5 || abs(aEnds.y - uFocus) < 0.5) ? 1.0 : 0.0;
    mat4 vp = projectionMatrix * viewMatrix;
    vec4 c0 = vp * vec4(threadPoint(pa, pb, t, seed), 1.0);
    vec4 c1 = vp * vec4(threadPoint(pa, pb, aSeg.x, seed), 1.0);
    // expand into a ribbon in screen space (perpendicular to the segment)
    vec2 s0 = c0.xy / max(c0.w, 1e-3) * uView;
    vec2 s1 = c1.xy / max(c1.w, 1e-3) * uView;
    vec2 dir = (s1 - s0) * sign(aSeg.x - t);
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    float width = 1.6 + 1.4 * hi * uDim;              // half-width, CSS px
    c0.xy += vec2(-dir.y, dir.x) * aSeg.y * width / uView * c0.w;
    gl_Position = c0;
    if (c0.w < 0.05 || c1.w < 0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);   // behind the camera
    vT = t;
    vSeed = seed;
    vSide = aSeg.y;
    vCol = mix(ka > 0.5 ? uLearn : uIdea, kb > 0.5 ? uLearn : uIdea, t);
    vHi = hi * uDim;
    vA = uFade * mix(1.0, mix(0.045, 1.0, hi), uDim) * mix(uGain.y, 1.0, hi * uDim);
  }
`,Gy=`
  uniform float uTime;
  uniform float uReveal;
  varying float vT;
  varying float vSeed;
  varying float vSide;
  varying vec3 vCol;
  varying float vA;
  varying float vHi;
  float pulseSpeed(float seed, float hi) { return (0.16 + 0.2 * fract(seed * 7.31)) * (1.0 + 1.2 * hi); }
  void main() {
    // threads grow from one end to the other during the fly-in
    if (vT > clamp((uReveal - 0.35) / 0.55, 0.0, 1.0)) discard;
    // a light pulse travels along every thread (direction alternates by seed)
    float ph = fract(uTime * pulseSpeed(vSeed, vHi) + vSeed * 9.7);
    float t = vSeed > 0.5 ? vT : 1.0 - vT;
    float x = (t - ph) * 9.0;
    float pulse = exp(-x * x);
    float edge = 1.0 - vSide * vSide;                // soft glow across the ribbon
    float base = 0.2 + 0.4 * vHi;
    vec3 c = vCol * (base + pulse * (0.7 + 0.9 * vHi));
    gl_FragColor = vec4(c * vA * edge, 1.0);
  }
`,Wy=`
  ${uu}
  attribute vec2 aEnds;
  // position.x: per-link seed
  varying vec3 vCol;
  varying float vA;
  void main() {
    float ka, sa, kb, sb;
    vec3 pa = worldPos(aEnds.x, ka, sa);
    vec3 pb = worldPos(aEnds.y, kb, sb);
    float seed = position.x;
    float hi = (abs(aEnds.x - uFocus) < 0.5 || abs(aEnds.y - uFocus) < 0.5) ? 1.0 : 0.0;
    float t = pulseT(seed, hi * uDim);
    vec4 mv = viewMatrix * vec4(threadPoint(pa, pb, t, seed), 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (9.0 + 7.0 * hi * uDim) * uPxRatio;
    vCol = mix(mix(ka > 0.5 ? uLearn : uIdea, kb > 0.5 ? uLearn : uIdea, t), vec3(1.0), 0.35);
    float ends = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.88, t);   // fade out at the nodes
    vA = uFade * ends * step(t, growAt()) * mix(1.0, mix(0.05, 1.0, hi), uDim) * mix(uGain.y, 1.0, hi * uDim) * (mv.z < -0.05 ? 1.0 : 0.0);
  }
`,Xy=`
  ${Qr}
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * 0.9), 1.0);
  }
`;function Sr(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0)%1e5/1e5}class $y{constructor(){this.group=new Mn,this.graph=new Mn,this.group.add(this.graph),this.layout=new By,this.keys=[],this.index=new Map,this.nodes=[],this.adj=[],this.n=0,this.focus=-1,this.dimTarget=0,this.scale=1,this.targetRadius=4,this.spin=0,this.time=0,this.gen=0,this.simActive=!1,this.posDirty=!1,this.worker=null;try{this.worker=new Worker(new URL(""+new URL("layout.worker-C1aJZByD.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=t=>this.onWorker(t.data),this.worker.onerror=t=>{console.warn("Layout worker failed, using the main thread",t.message),this.worker=null,this.simActive=!0,this.layout.reheat(.5)}}catch{this.worker=null}this.uniforms={uPos:{value:null},uTime:{value:0},uFocus:{value:-1},uDim:{value:0},uReveal:{value:0},uFade:{value:0},uPx:{value:800},uView:{value:new Ct(800,600)},uPxRatio:{value:1},uGain:{value:new Ct(1,1)},uSprite:{value:ar()},uIdea:{value:new N(ml.r,ml.g,ml.b)},uLearn:{value:new N(gl.r,gl.g,gl.b)}},this.texCap=0,this.nodeMat=new oe({uniforms:this.uniforms,vertexShader:zy,fragmentShader:Hy,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke}),this.lineMat=new oe({uniforms:this.uniforms,vertexShader:Vy,fragmentShader:Gy,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke,side:vn}),this.pulseMat=new oe({uniforms:this.uniforms,vertexShader:Wy,fragmentShader:Xy,transparent:!0,depthTest:!1,depthWrite:!1,blending:ke}),this.pulses=null,this.nodeMesh=null,this.lines=null,this.ensureCapacity(256),this.v=new N,this.w=new N}ensureCapacity(t){if(t<=this.texCap)return;const e=Math.max(256,1<<Math.ceil(Math.log2(t))),n=Math.ceil(e/Nr),s=new Float32Array(Nr*n*4);this.texData&&s.set(this.texData.subarray(0,Math.min(this.texData.length,s.length))),this.texData=s,this.tex?.dispose(),this.tex=new sf(s,Nr,n,un,xn),this.tex.minFilter=this.tex.magFilter=Je,this.tex.generateMipmaps=!1,this.tex.needsUpdate=!0,this.uniforms.uPos.value=this.tex,this.nodeMesh&&(this.graph.remove(this.nodeMesh),this.nodeMesh.geometry.dispose(),this.nodeMesh.dispose());const r=new nr(1,1);this.aNode=new io(new Float32Array(e*4),4),this.aHi=new io(new Float32Array(e),1),this.aNode.setUsage(Pu),this.aHi.setUsage(Pu),r.setAttribute("aNode",this.aNode),r.setAttribute("aHi",this.aHi),this.nodeMesh=new Ex(r,this.nodeMat,e),this.nodeMesh.count=0,this.nodeMesh.frustumCulled=!1,this.nodeMesh.renderOrder=2,this.graph.add(this.nodeMesh),this.texCap=e}buildLines(t,e){const n=t.length/2,s=n*ys*4;this.lines&&(this.graph.remove(this.lines),this.lines.geometry.dispose()),this.pulses&&(this.graph.remove(this.pulses),this.pulses.geometry.dispose());const r=new Float32Array(Math.max(1,s)*3),a=new Float32Array(Math.max(1,s)*2),o=new Float32Array(Math.max(1,s)*2),l=new Uint32Array(Math.max(1,n*ys*6)),c=new Float32Array(Math.max(1,n)*3),h=new Float32Array(Math.max(1,n)*2);let f=0,d=0;for(let g=0;g<n;g++){const p=t[g*2],u=t[g*2+1],E=Sr(`${e[p]}|${e[u]}`);c[g*3]=E,h[g*2]=p,h[g*2+1]=u;for(let _=0;_<ys;_++){const S=_/ys,I=(_+1)/ys,R=f;for(let A=0;A<4;A++){const L=A>>1;r[f*3]=L?I:S,r[f*3+1]=E,a[f*2]=p,a[f*2+1]=u,o[f*2]=L?S:I,o[f*2+1]=A&1?1:-1,f++}l[d++]=R,l[d++]=R+2,l[d++]=R+1,l[d++]=R+1,l[d++]=R+2,l[d++]=R+3}}const m=new Ee;m.setAttribute("position",new $t(r,3)),m.setAttribute("aEnds",new $t(a,2)),m.setAttribute("aSeg",new $t(o,2)),m.setIndex(new $t(l,1)),m.setDrawRange(0,n*ys*6),this.lines=new Oe(m,this.lineMat),this.lines.frustumCulled=!1,this.lines.renderOrder=1,this.graph.add(this.lines);const v=new Ee;v.setAttribute("position",new $t(c,3)),v.setAttribute("aEnds",new $t(h,2)),v.setDrawRange(0,n),this.pulses=new sr(v,this.pulseMat),this.pulses.frustumCulled=!1,this.pulses.renderOrder=3,this.graph.add(this.pulses)}setData(t,e){const n=this.layout,s=this.index,r=n.pos.slice(0,this.n*3),a=t.length,o=new Map;t.forEach((_,S)=>o.set(_.key,S));const l=[],c=t.map(()=>[]);for(const _ of e){const S=o.get(_.a),I=o.get(_.b);S===void 0||I===void 0||S===I||(l.push(S,I),c[S].push(I),c[I].push(S))}const h=new Int32Array(l);n.setGraph(a,h),this.ensureCapacity(a);const f=n.pos,d=n.vel,m=12*Math.cbrt(Math.max(1,a)),v=new Uint8Array(a);let g=0;for(let _=0;_<a;_++){const S=s.get(t[_].key);S!==void 0&&(f[_*3]=r[S*3],f[_*3+1]=r[S*3+1],f[_*3+2]=r[S*3+2],v[_]=1),d[_*3]=d[_*3+1]=d[_*3+2]=0}for(let _=0;_<a;_++){if(v[_])continue;g++;const S=c[_].find(L=>v[L]),I=Sr(t[_].key),R=Sr(t[_].key+"#"),A=Sr("#"+t[_].key);if(S!==void 0)f[_*3]=f[S*3]+(I-.5)*20,f[_*3+1]=f[S*3+1]+(R-.5)*20,f[_*3+2]=f[S*3+2]+(A-.5)*20;else{const L=m*Math.cbrt(I*.9+.1),y=R*Math.PI*2,M=Math.acos(2*A-1);f[_*3]=L*Math.sin(M)*Math.cos(y),f[_*3+1]=L*Math.cos(M),f[_*3+2]=L*Math.sin(M)*Math.sin(y)}v[_]=1}this.n=a,this.keys=t.map(_=>_.key),this.nodes=t,this.index=o,this.adj=c,this.edgeCount=h.length/2;const p=this.aNode.array;this.targetRadius=Math.min(7,Math.max(2.6,1.55*Math.cbrt(a)));const u=Math.min(1,Math.max(.5,this.targetRadius/Math.cbrt(Math.max(1,a))/1.1));this.uniforms.uGain.value.set(Math.min(1,Math.max(.35,Math.sqrt(150/Math.max(1,a)))),Math.min(1,Math.max(.25,Math.sqrt(160/Math.max(1,h.length/2)))));for(let _=0;_<a;_++){const S=c[_].length;p[_*4]=_,p[_*4+1]=u*.16*Math.min(3.4,1+.55*Math.sqrt(S)),p[_*4+2]=0,p[_*4+3]=S;const I=t[_].kind==="learning"?1:0;this.texData[_*4+3]=I+Math.min(.999,Sr(t[_].key+"s"))}this.aNode.needsUpdate=!0,this.nodeMesh.count=a,this.buildLines(h,t.map(_=>_.key)),this.order(),this.writePositions(),this.focus>=a&&(this.focus=-1),this.setFocus(this.focus);const E=g>0||!s.size?1:.35;this.gen++,this.simActive=a>0,this.worker?(this.layout.alpha=0,this.worker.postMessage({type:"graph",gen:this.gen,n:a,edges:h.slice(),pos:n.pos.slice(0,a*3),alpha:E})):n.reheat(E),s.size||(this.scale=this.targetRadius/n.radius())}onWorker(t){t.type==="pos"&&(t.gen===this.gen&&t.buf.length>=this.n*3&&(this.layout.pos.set(t.buf.subarray(0,this.n*3)),this.posDirty=!0,this.simActive=t.active),this.worker?.postMessage({type:"return",gen:t.gen,buf:t.buf},[t.buf.buffer]))}order(){const{n:t}=this,e=this.layout.pos;let n=1e-6;for(let r=0;r<t;r++)n=Math.max(n,Math.hypot(e[r*3],e[r*3+1],e[r*3+2]));const s=this.aNode.array;for(let r=0;r<t;r++)s[r*4+2]=Math.hypot(e[r*3],e[r*3+1],e[r*3+2])/n;this.aNode.needsUpdate=!0}writePositions(){const{n:t}=this,e=this.layout.pos,n=this.texData;for(let s=0;s<t;s++)n[s*4]=e[s*3],n[s*4+1]=e[s*3+1],n[s*4+2]=e[s*3+2];this.tex.needsUpdate=!0}setFocus(t){this.focus=t,this.uniforms.uFocus.value=t;const e=this.aHi.array;if(e.fill(0,0,this.n),t>=0){e[t]=1;for(const n of this.adj[t])e[n]=1}this.aHi.needsUpdate=!0,this.dimTarget=t>=0?1:0}set reveal(t){this.uniforms.uReveal.value=t}get reveal(){return this.uniforms.uReveal.value}set fade(t){this.uniforms.uFade.value=t}get fade(){return this.uniforms.uFade.value}update(t,e,n,s,r,a,o){this.time=e;const l=this.uniforms;l.uTime.value=e,l.uPx.value=n,l.uView.value.set(r/2,a/2),l.uPxRatio.value=o,l.uDim.value+=(this.dimTarget-l.uDim.value)*Math.min(1,t*6),!this.worker&&this.layout.active&&(this.layout.run(s),this.posDirty=!0,this.simActive=this.layout.active),this.posDirty&&(this.posDirty=!1,this.writePositions());const c=this.targetRadius/this.layout.radius();this.scale+=(c-this.scale)*Math.min(1,t*2.5),this.graph.scale.setScalar(this.scale),this.graph.rotation.y+=this.spin*t,this.group.updateMatrixWorld()}nodeWorld(t,e){const n=this.layout.pos;e.set(n[t*3],n[t*3+1],n[t*3+2]).applyMatrix4(this.graph.matrixWorld);const s=this.texData[t*4+3]%1,r=this.time;return e.x+=.07*Math.sin(r*.41+s*6.283),e.y+=.07*Math.sin(r*.33+s*12.17),e.z+=.07*Math.sin(r*.37+s*4.71),e}nodeSize(t){return this.aNode.array[t*4+1]}pick(t,e,n,s,r,a=10){let o=-1,l=1/0;const c=this.v,h=1/Math.tan(be.degToRad(n.fov)/2);for(let f=0;f<this.n;f++){this.nodeWorld(f,c),c.applyMatrix4(n.matrixWorldInverse);const d=-c.z;if(d<=.05)continue;const m=c.x/d*h*(r/2)+s/2,v=-(c.y/d)*h*(r/2)+r/2,g=Math.max(7,this.nodeSize(f)*h*(r/2)/d)*.5+a,p=Math.hypot(m-t,v-e);p<g&&p-g*.25<l&&(l=p-g*.25,o=f)}return o}screenOf(t,e,n,s,r){return this.nodeWorld(t,r).project(e),r.x=(r.x+1)/2*n,r.y=(1-r.y)/2*s,r}}const wr=9,jh=matchMedia("(pointer: coarse)").matches,qy=be.smoothstep,Yy=i=>1-(1-Math.min(1,Math.max(0,i)))**3,Kh=i=>i<=0?0:i>=1?1:i*i*(3-2*i),jy=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ka=50;function Ky({canvas:i,camera:t,onBack:e}){const n=new $y;n.group.visible=!1;const s=w("button",{class:"icon-btn",type:"button","aria-label":"Back to cards",title:"Back to cards (Esc)"},kt("back")),r=w("input",{class:"search-input",type:"search",placeholder:"Find in map","aria-label":"Find a node",autocomplete:"off",enterkeyhint:"go"}),a=w("ul",{class:"map-results",role:"listbox",hidden:!0}),o=w("div",{class:"map-search"},w("label",{class:"search"},kt("search"),r),a),l=w("span",{class:"count"}),c=w("span",{class:"legend-lock",hidden:!0},kt("lock"),w("span",{text:"Learnings hidden: vault locked"})),h=w("div",{class:"map-legend"},w("span",{class:"legend-item"},w("span",{class:"conn-dot idea"}),"Ideas"),w("span",{class:"legend-item"},w("span",{class:"conn-dot learning"}),"Learnings"),c),f=w("p",{class:"map-hint",text:jh?"Drag to rotate · pinch to zoom · tap a node to open it":"Drag to rotate · scroll to zoom · click a node to open it"}),d=w("div",{class:"map-empty",hidden:!0},w("p",{class:"empty-title",text:"Nothing to map yet"}),w("p",{text:"Every idea and learning becomes a node here. Connect them from a card, or type [[ in its notes."})),m=w("div",{class:"map-labels","aria-hidden":"true"}),v=[];for(let C=0;C<wr;C++){const $=w("span",{class:`map-label${C===0?" main":""}`});$._x=NaN,$._y=NaN,$._node=-1,$._on=!1,m.append($),v.push($)}const g=w("section",{id:"map",class:"map-ui",hidden:!0,"aria-label":"Brain map"},w("header",{class:"topbar"},s,o,l),m,d,w("footer",{class:"map-foot"},h,f));s.addEventListener("click",()=>e());let p=!0,u=0,E=!1;const _=()=>{u||(p=!0)};ea(_),To(_);function S(C){let $=12345;const tt=()=>($=$*1103515245+12345&2147483647)/2147483647,et=[];for(let lt=0;lt<C;lt++)et.push({key:`${tt()<.7?"i":"v"}:demo${lt}`,title:`Demo node ${lt+1}`});et.forEach(lt=>{lt.kind=lt.key[0]==="v"?"learning":"idea"});const Dt=[],rt=Math.max(1,Math.round(C/40));for(let lt=1;lt<C;lt++){const Lt=lt%rt,Pt=Math.floor(tt()*lt);Dt.push({a:et[lt].key,b:et[(Pt-Pt%rt+Lt)%lt].key}),tt()<.5&&Dt.push({a:et[lt].key,b:et[Math.floor(tt()*lt)].key})}return{nodes:et,links:Dt}}function I(){p=!1;let C,$;u?{nodes:C,links:$}=S(u):(C=ru().map(et=>({key:et.key,kind:et.kind,title:et.title})),$=Ao()),n.setData(C,$),R=C.map(et=>et.title);const tt=C.filter(et=>et.kind==="idea").length;l.textContent=`${tt} idea${tt===1?"":"s"} · ${C.length-tt} learning${C.length-tt===1?"":"s"} · ${n.edgeCount} connection${n.edgeCount===1?"":"s"}`,d.hidden=C.length>0,c.hidden=u||!(E&&!De()),Z=ct?n.index.get(ct)??-1:-1,Z<0&&(ct=null),D=-1,Rt(!0);for(const et of v)et._node=-2}let R=[];const A={yaw:0,pitch:.2,dist:20,tx:0,ty:0,tz:0},L={yaw:0,pitch:.2,dist:20,tx:0,ty:0,tz:0};let y=0,M=0,P=0,W=-1,B=20;const V=new N,z=new N;function G(){const C=be.degToRad(Ka)/2,$=Math.atan(Math.tan(C)*t.aspect);return n.targetRadius/Math.sin(Math.min(C,$))*1.08+1.5}function j(){const C=Math.cos(A.pitch);t.position.set(A.tx+A.dist*C*Math.sin(A.yaw),A.ty+A.dist*Math.sin(A.pitch),A.tz+A.dist*C*Math.cos(A.yaw)),t.up.set(0,1,0),t.lookAt(A.tx,A.ty,A.tz),t.updateMatrixWorld()}let D=-1,Z=-1,ct=null,ft=-2;function Rt(C=!1){const $=D>=0?D:Z;$===ft&&!C||(ft=$,n.setFocus($),i.style.cursor=D>=0?"pointer":"")}function Ut(C,$){Z=C,ct=C>=0?n.keys[C]:null,Rt(),$&&C>=0?(W=C,L.dist=Math.max(4,Math.min(B*.45,A.dist))):C>=0?W=-1:(W=-1,L.tx=L.ty=L.tz=0,L.dist=Math.max(L.dist,B*.8))}const Y=new Map;let J=null,xt=0,ut=!1;i.addEventListener("pointerdown",C=>{ut&&(i.setPointerCapture?.(C.pointerId),Y.set(C.pointerId,{x:C.clientX,y:C.clientY}),P=performance.now(),f.classList.add("gone"),Y.size===1?J={x:C.clientX,y:C.clientY,sx:C.clientX,sy:C.clientY,moved:!1,t:performance.now()}:(J=null,xt=Ft()),y=M=0)}),i.addEventListener("pointermove",C=>{if(!ut)return;if(!Y.has(C.pointerId)){C.pointerType==="mouse"&&(Tt.x=C.clientX,Tt.y=C.clientY,Tt.on=!0);return}if(Y.get(C.pointerId).x=C.clientX,Y.get(C.pointerId).y=C.clientY,P=performance.now(),Y.size>=2){const et=Ft();xt>0&&et>0&&(L.dist=se(L.dist*(xt/et))),xt=et;return}if(!J)return;const $=C.clientX-J.x,tt=C.clientY-J.y;if(!J.moved&&Math.hypot(C.clientX-J.sx,C.clientY-J.sy)>(C.pointerType==="touch"?8:4)&&(J.moved=!0),J.moved){const et=3.2/Math.max(320,Math.min(innerWidth,innerHeight));L.yaw-=$*et,L.pitch=Xt(L.pitch+tt*et),A.yaw=L.yaw,A.pitch=L.pitch;const Dt=performance.now(),rt=Math.max(8,Dt-J.t)/1e3;y=-$*et/rt,M=tt*et/rt,J.t=Dt,D=-1,Rt()}J.x=C.clientX,J.y=C.clientY,C.pointerType==="mouse"&&(Tt.x=C.clientX,Tt.y=C.clientY)});const At=C=>{if(Y.has(C.pointerId)){if(Y.delete(C.pointerId),Y.size===1){const[$]=Y.values();J={x:$.x,y:$.y,sx:$.x,sy:$.y,moved:!0,t:performance.now()},xt=0;return}Y.size===0&&J&&!J.moved&&C.type==="pointerup"&&ce(C.clientX,C.clientY),J?.moved&&performance.now()-J.t>80&&(y=M=0),J=null,xt=0}};i.addEventListener("pointerup",At),i.addEventListener("pointercancel",At),i.addEventListener("pointerleave",C=>{C.pointerType==="mouse"&&(Tt.on=!1,D=-1,Rt())}),i.addEventListener("wheel",C=>{if(!ut)return;C.preventDefault(),P=performance.now(),f.classList.add("gone");const $=C.deltaMode===1?C.deltaY*16:C.deltaY;L.dist=se(L.dist*Math.exp($*.0014))},{passive:!1});const Tt={x:0,y:0,on:!1},Ft=()=>{const[C,$]=Y.values();return C&&$?Math.hypot(C.x-$.x,C.y-$.y):0},se=C=>Math.min(B*2.6,Math.max(1.6,C)),Xt=C=>Math.min(1.35,Math.max(-1.35,C));function ce(C,$){const tt=n.pick(C,$,t,innerWidth,innerHeight,jh?14:8);if(tt<0){Ut(-1);return}Ut(tt,!1),ie.tap(),u||ou(n.keys[tt])}let U=[],xe=0;function st(){const C=r.value.trim().toLowerCase();if(!C){a.hidden=!0,U=[];return}U=[];for(let $=0;$<R.length&&U.length<8;$++)R[$].toLowerCase().includes(C)&&U.push($);U.sort(($,tt)=>(R[$].toLowerCase().startsWith(C)?0:1)-(R[tt].toLowerCase().startsWith(C)?0:1)),xe=0,a.replaceChildren(...U.map(($,tt)=>{const et=w("li",{class:`map-result${tt===xe?" sel":""}`,role:"option"},w("span",{class:`conn-dot ${n.nodes[$].kind}`}),w("span",{class:"conn-name",text:R[$]}),w("span",{class:"conn-kind",text:`${n.adj[$].length} link${n.adj[$].length===1?"":"s"}`}));return et.addEventListener("pointerdown",Dt=>{Dt.preventDefault(),ot($)}),et})),U.length||a.append(w("li",{class:"mention-empty",text:"No node matches"})),a.hidden=!1}function ot(C){Ut(C,!0),a.hidden=!0,r.blur(),ie.tap()}r.addEventListener("input",st),r.addEventListener("focus",st),r.addEventListener("blur",()=>setTimeout(()=>{a.hidden=!0},120)),r.addEventListener("keydown",C=>{if(C.key==="ArrowDown"||C.key==="ArrowUp"){if(C.preventDefault(),!U.length)return;xe=(xe+(C.key==="ArrowDown"?1:U.length-1))%U.length,a.querySelectorAll(".map-result").forEach(($,tt)=>$.classList.toggle("sel",tt===xe))}else C.key==="Enter"?(C.preventDefault(),U.length&&ot(U[xe])):C.key==="Escape"&&(C.stopPropagation(),r.value?(r.value="",st(),Ut(-1)):r.blur())});function at(C,$,tt,et,Dt){if($<0){C._on&&(C._on=!1,C.classList.remove("on"));return}C._node!==$&&(C._node=$,C.textContent=R[$]||"",C.classList.toggle("learning",n.nodes[$].kind==="learning")),C._on||(C._on=!0,C.classList.add("on"));const rt=Math.round(tt),lt=Math.round(et+(Dt?14:10));(rt!==C._x||lt!==C._y)&&(C._x=rt,C._y=lt,C.style.transform=`translate(-50%, 0) translate(${rt}px, ${lt}px)`)}const yt=new Float32Array(wr),pt=new Float32Array(wr);function T(C,$,tt){for(let et=0;et<tt;et++)if(Math.abs(yt[et]-C)<120&&Math.abs(pt[et]-$)<26)return!1;return!0}function x(){const C=ft;let $=0;if(C>=0&&n.fade>.5){n.screenOf(C,t,innerWidth,innerHeight,V),V.z<1&&(yt[$]=V.x,pt[$]=V.y+4,at(v[$++],C,V.x,V.y,!0));const tt=n.adj[C];for(let et=0;et<tt.length&&$<wr;et++)n.screenOf(tt[et],t,innerWidth,innerHeight,z),!(z.z>=1||!T(z.x,z.y,$))&&(yt[$]=z.x,pt[$]=z.y,at(v[$++],tt[et],z.x,z.y,!1))}for(let tt=$;tt<wr;tt++)at(v[tt],-1)}let H=0;const Q={map:n,el:g,get group(){return n.group},get active(){return ut},get demo(){return u},setDemo(C){u=C|0,p=!0},async enter(){E=await Wr().catch(()=>!1),(p||!n.n)&&I(),c.hidden=u||!(E&&!De()),B=G(),Ut(-1),W=-1,H=B*3.4,Object.assign(A,{yaw:0,pitch:0,dist:H,tx:0,ty:0,tz:0}),Object.assign(L,{yaw:.55,pitch:.22,dist:B,tx:0,ty:0,tz:0}),y=M=0,n.group.visible=!0,n.reveal=0,n.fade=1,r.value="",a.hidden=!0,f.classList.remove("gone"),g.hidden=!1,g.classList.remove("show"),j()},showUI(){ut=!0,P=performance.now(),requestAnimationFrame(()=>g.classList.add("show")),setTimeout(()=>f.classList.add("gone"),6e3)},flyIn(C){const $=Yy(C);A.dist=be.lerp(H,L.dist,$),A.yaw=L.yaw*$,A.pitch=L.pitch*$,n.reveal=Math.min(1,Kh(C*1.3+.04)),j()},beginExit(){ut=!1,g.classList.remove("show"),Ut(-1),D=-1,Rt();for(const C of v)at(C,-1);i.style.cursor="",nt={...A,yaw:jy(A.yaw)}},flyOut(C){const $=Kh(C);A.dist=be.lerp(nt.dist,B*3.4,$*$),A.yaw=nt.yaw*(1-$),A.pitch=nt.pitch*(1-$),A.tx=nt.tx*(1-$),A.ty=nt.ty*(1-$),A.tz=nt.tz*(1-$),n.fade=1-qy(C,.1,.85),j()},finishExit(){n.group.visible=!1,g.hidden=!0,Y.clear(),J=null},update(C,$,tt,et,Dt=1){if(p&&I(),ut){if(!J&&Y.size===0){L.yaw+=y*C,L.pitch=Xt(L.pitch+M*C);const lt=Math.exp(-C*4);y*=lt,M*=lt,performance.now()-P>3500&&ft<0&&(L.yaw+=C*.06)}W>=0&&W<n.n&&(n.nodeWorld(W,V),L.tx=V.x,L.ty=V.y,L.tz=V.z);const rt=1-Math.exp(-C*5);if(A.yaw+=(L.yaw-A.yaw)*Math.min(1,rt*2.4),A.pitch+=(L.pitch-A.pitch)*Math.min(1,rt*2.4),A.dist+=(L.dist-A.dist)*rt,A.tx+=(L.tx-A.tx)*rt,A.ty+=(L.ty-A.ty)*rt,A.tz+=(L.tz-A.tz)*rt,j(),Tt.on&&!J&&Y.size===0&&!_c()){const lt=n.pick(Tt.x,Tt.y,t,innerWidth,innerHeight,6);lt!==D&&(D=lt,Rt())}}n.update(C,$,tt,et,innerWidth,innerHeight,Dt),ut&&x()}};let nt=A;return tu(()=>{_(),Wr().then(C=>{E=C})}),Q}function Zy(){window.addEventListener("load",()=>{try{"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(c=>{c.active&&c.update().catch(()=>{})}).catch(c=>console.warn("SW registration failed",c))}catch(c){console.warn("Service worker unavailable",c)}});const i=document.getElementById("install"),t=document.getElementById("ios-hint");if(matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0){document.documentElement.classList.add("standalone");return}const n=()=>{i.hidden=!1,requestAnimationFrame(()=>i.classList.add("show"))},s=()=>{i.classList.remove("show"),setTimeout(()=>{i.hidden=!0,i.disabled=!1},300)},r=navigator.userAgent;if((/iPhone|iPad|iPod/.test(r)||r.includes("Macintosh")&&navigator.maxTouchPoints>1)&&/Safari/.test(r)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(r)){n(),i.addEventListener("click",()=>{t.hidden=!t.hidden}),document.getElementById("ios-hint-close").addEventListener("click",()=>{t.hidden=!0});return}let l=null;window.addEventListener("beforeinstallprompt",c=>{c.preventDefault(),l=c,n()}),i.addEventListener("click",async()=>{l&&(i.disabled=!0,l.prompt(),await l.userChoice,l=null,s())}),window.addEventListener("appinstalled",s)}const ti=new URLSearchParams(location.search),xi=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<700,Jy=matchMedia("(prefers-reduced-motion: reduce)").matches,Dn=i=>document.querySelector(i),Rs=i=>i<=0?0:i>=1?1:i*i*(3-2*i),vl=i=>Math.min(1,Math.max(0,i))**2.2,Zh=i=>1-(1-Math.min(1,Math.max(0,i)))**3,_l=i=>i<0?0:i>1?1:i,me=be.smoothstep,Ye=be.lerp,Ys=Dn("#scene"),js=new Sx({canvas:Ys,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});js.setClearColor(0,1);js.toneMapping=Xn;const Qy=xi?1.5:2,Vf=Math.min(window.devicePixelRatio||1,Qy);let Pe=Number(ti.get("dpr"))||Vf;const tS=ti.has("dpr"),pe=new je(50,1,.05,200),qt=new je(78,1,.05,200),Sc=new je(62,1,.05,200),Gf=new xo,Wf=new xo,Yt=new Qx({count:Number(ti.get("n"))||(xi?12e3:24e3)}),Ks=new iM;Gf.add(Yt.group);const hu=new xo,Zs=new Mn,du=new wM({count:xi?190:320});Zs.add(Ks.points,du.points);hu.add(Zs);const fu=new MM({count:xi?350:600});hu.add(fu.points);const It=new pM({count:xi?6e3:11e3}),we=new vM({count:xi?1500:2500});Wf.add(we.group,It.group);const Sn=new Dx(js),Xf=new Mo(Gf,pe),$r=new Mo(Wf,qt);$r.clear=!1;$r.enabled=!1;Sn.addPass(Xf);Sn.addPass($r);const Ne=new Xs(new Ct(256,256),1.1,0,.35);Ne.compositeMaterial.uniforms.bloomFactors.value=[1,.5,.2,.06,0];let wc=.5;const eS=Ne.setSize.bind(Ne);Ne.setSize=(i,t)=>eS(Math.max(4,Math.round(i*wc*2)),Math.max(4,Math.round(t*wc*2)));[7,9,11,13,15].forEach((i,t)=>{const e=Ne.getSeperableBlurMaterial(i),n=i/2.6;e.uniforms.gaussianCoefficients.value=Array.from({length:i},(s,r)=>Math.exp(-.5*(r/n)**2)),Ne.separableBlurMaterials[t].dispose(),Ne.separableBlurMaterials[t]=e});const Ss=1.1;ti.has("nobloom")||Sn.addPass(Ne);const pu=new Mo(hu,pe);pu.clear=!1;Sn.addPass(pu);const $f=new xo,Po=new Mo($f,qt);Po.clear=!1;Po.enabled=!1;Sn.addPass(Po);Sn.addPass(new cf({uniforms:{tDiffuse:{value:null},uFloor:{value:.03}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float uFloor; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(max(c.rgb - uFloor, 0.0) / (1.0 - uFloor), 1.0); }"}));Sn.addPass(new Fx);const bc=or.map(()=>NaN),Jh=or.map(()=>NaN);let qf=14,Cr=800;const ia=36;let uo=ia,ho=500;function mu(i){if(Math.abs(i-pe.fov)<1e-4&&uo===i)return;uo=i,pe.fov=i,pe.updateProjectionMatrix();const t=window.innerHeight*Pe;Cr=t/(2*Math.tan(be.degToRad(i)/2)),Yt.setViewport(window.innerWidth*Pe,t,Pe)}function gn(i){Math.abs(i-qt.fov)<1e-4||(qt.fov=i,qt.updateProjectionMatrix(),ho=window.innerHeight*Pe/(2*Math.tan(be.degToRad(i)/2)))}function gu(){const i=window.innerWidth,t=window.innerHeight;js.setPixelRatio(Pe),js.setSize(i,t,!1),Sn.setPixelRatio(Pe),Sn.setSize(i,t),Ne.resolution.set(Math.round(i*Pe*.5),Math.round(t*Pe*.5)),pe.aspect=i/t,qt.aspect=i/t,qt.updateProjectionMatrix(),Sc.aspect=i/t,Sc.updateProjectionMatrix(),bc.fill(NaN),ho=t*Pe/(2*Math.tan(be.degToRad(qt.fov)/2));const e=be.degToRad(ia),n=19;qf=n/2/Math.tan(e/2);const s=n*pe.aspect,r=be.smoothstep(pe.aspect,.6,1.3),a=be.clamp(s*be.lerp(.62,.38,r),3.6,10);Qn.value=a-.34;const o=uo;uo=-1,mu(o),It.layout(qt),It.setViewport(i*Pe,t*Pe,Pe)}window.addEventListener("resize",gu);gu();const Re={x:0,y:0,tx:0,ty:0,ndc:new Ct},Se=new EM(Yt.uniforms);window.addEventListener("pointermove",i=>{Re.tx=i.clientX/window.innerWidth*2-1,Re.ty=i.clientY/window.innerHeight*2-1,Re.ndc.set(Re.tx,-Re.ty),(i.pointerType!=="touch"||Se.touching)&&(Se.move(i.clientX,i.clientY),Se.enter())},{passive:!0});window.addEventListener("pointerdown",i=>{i.pointerType==="touch"&&(Se.touching=!0,Se.leave()),Se.move(i.clientX,i.clientY),Se.enter(),i.target===Ys&&Vt==="home"&&(Se.shock(i.clientX,i.clientY),Yt.flash(.25),ie.tap())},{passive:!0});const Yf=i=>{i.pointerType==="touch"&&(Se.touching=!1,Se.leave())};window.addEventListener("pointerup",Yf,{passive:!0});window.addEventListener("pointercancel",Yf,{passive:!0});document.documentElement.addEventListener("pointerleave",i=>{i.pointerType!=="touch"&&Se.leave()});window.addEventListener("blur",()=>{Se.touching=!1,Se.leave()});Dn("#home");const nS=Dn("#drop"),Ls=Dn("#drop-input"),iS=Dn("#enter"),Qh=Dn("#enter-count"),jf=Dn("#fork"),Ii=or.map(i=>{const t=document.createElement("button");return t.className=`fork-btn ${i.key}`,t.type="button",t.textContent=i.label,t.addEventListener("click",()=>Os(i.key)),t.addEventListener("pointerenter",()=>{Ac=i.key}),t.addEventListener("pointerleave",()=>{Ac=null}),jf.append(t),t}),qr=ry({onBack:()=>lr(),onMap:()=>Do()}),Yr=hy({onBack:()=>lr(),onMap:()=>Do()}),Ke=Ky({canvas:Ys,camera:qt,onBack:()=>Kr()}),Kf=Cy({onBack:()=>lr()}),jr={ideas:qr,vault:Yr,words:Kf};$f.add(Ke.group);document.body.append(qr.el,Yr.el,Kf.el,Ke.el);const fo=document.createElement("span");fo.className="badge";Ii[or.findIndex(i=>i.key==="words")].append(fo);function sS(){const i=yc().length;fo.textContent=i?String(i):"",fo.hidden=!i}lu(sS);ti.has("graph")&&Ke.setDemo(Math.min(2e4,Number(ti.get("graph"))||1200));const Za=Dn("#sound");function Zf(){Za.replaceChildren(kt(ie.enabled?"sound":"mute")),Za.setAttribute("aria-pressed",String(ie.enabled)),Za.setAttribute("aria-label",ie.enabled?"Sound on":"Sound off")}Za.addEventListener("click",()=>{ie.enabled=!ie.enabled,Zf(),ie.tap()});Zf();if(window.visualViewport){const i=window.visualViewport,t=()=>{const e=Math.max(0,window.innerHeight-i.height-i.offsetTop);document.documentElement.style.setProperty("--kb",`${e}px`)};i.addEventListener("resize",t),i.addEventListener("scroll",t)}const Ec=new Map;let td="";const Ns=[];let _e=0;function vu(i=!1){const t=Xi(),e=t.map(s=>s.id).join(",");(e!==td||i)&&(td=e,Ks.setIdeas(t,Ec));const n=t.length;Yt.setGrow(Math.min(1,Math.log1p(n)/Math.log1p(60))),Qh.textContent=n?String(n):"",Qh.hidden=!n}To(()=>vu());const Ja=new N,Tc=new N,ed=new of;nS.addEventListener("submit",async i=>{i.preventDefault();const t=Ls.value.trim();if(!t||Vt!=="home")return;Ls.value="";let e;try{e=await FM(t)}catch(o){console.error(o),ye("Could not save that idea","error");return}Ec.set(e.id,1e8),vu(!0);const n=Ls.getBoundingClientRect(),s=new Ct((n.left+n.width/2)/innerWidth*2-1,-((n.top-110)/innerHeight*2-1));ed.setFromCamera(s,pe);const r=ed.ray.at(6.5,Ja.clone());Zs.worldToLocal(r);const a=new lM({idea:e,start:r,onLand:o=>{Ec.delete(o.id),Ks.setBirth(o.id,_e),Yt.flash(.45),ie.land()}});Zs.add(a.group),Ns.push(a),ie.whoosh(),Ls.focus({preventScroll:!0})});function rS(){for(const i of Ns)i.finish(),i.dispose();Ns.length=0}let Vt="home",de=0,Ui=null,Ac=null;const Cc=new N,aS=1.3,oS=1.1,lS=.9,cS=2.3,uS=1.6,hS=1;let Jf="ideas",Or=!1;const ui=new N,po=new N(.45,-2.6,0),nd=new N,Bi=new N,id=new N,ci=new N,br=new N,sd=new N,rd=new N,Oa=new N,xl=new N,dS=new Set(["home","tunnel","fork","ideas","vault","words","map"]);let sa=1,ws=0,ad=0;function cn(i){Vt=i,de=0,sa=.8,document.body.dataset.mode=i}function Qf(i){return Xc(Gi,_e,i),i.y=Vi+vi*Gi,Yt.group.localToWorld(i)}function tp(){const i=Math.sin(_e*.3)*.15,t=-.6;po.set(.08*Qn.value,t,0),ui.set(po.x+Re.x*1.2,t+1.4+i-Re.y*.8,qf)}const En=2.5,od=.12,Hn=1.05,ka=1.22,ld=.33,cd=.12,fe={fov:ia,shake:0,roll:0,blur:0,gain:1};function Ba(i,t){return Xc(Math.max(0,i),_e,t),t.y=Vi+vi*i,Yt.group.localToWorld(t)}function ud(i){tp(),Ba(ka,ci);const t=Hn-od,e=En-Hn;if(i<Hn){const n=_l((i-od)/t),s=n*n*(3-2*n)+cd*(n*n*n-n*n);br.set(Ye(ui.x,ci.x,.5),ci.y+3.5,Ye(ui.z,ci.z,.7));const r=(1-s)*(1-s),a=2*(1-s)*s,o=s*s;pe.position.set(r*ui.x+a*br.x+o*ci.x,r*ui.y+a*br.y+o*ci.y,r*ui.z+a*br.z+o*ci.z),Ba(ka-.3,Bi),Bi.lerpVectors(po,Bi,Rs(n)),fe.fov=Ye(ia,52,Rs(n)),fe.shake=.0015*Math.sin(Math.PI*n),fe.roll=0,fe.blur=0}else{const n=_l((i-Hn)/e),s=ui.distanceTo(ci)*1.15,r=(ka-ld)*vi*1.08,a=_l(cd*s/t*(e/r)),o=a*n+(1-a)*n*n*(.6+.4*n),l=Ye(ka,ld,o);Ba(l,pe.position),Ba(l-.28,Bi),Bi.lerp(Qf(br),me(n,.05,.5)),fe.fov=Ye(52,88,n*n),fe.shake=.0015+.009*n*n,fe.roll=1.1*n**2.5,fe.blur=.1*me(n,.1,.6),fe.gain=1+2.2*me(i,Hn-.2,Hn+.5)*me(l,.12,.55)}i<Hn&&(fe.gain=1+2.2*me(i,Hn-.2,Hn+.5))}function hd(){id.subVectors(Bi,pe.position).normalize();const i=me(-id.y,.35,.97);pe.up.set(0,1-i,-i).normalize(),pe.lookAt(Bi),fe.roll&&pe.rotateZ(fe.roll),fe.shake&&(pe.rotateX(fe.shake*(Math.sin(_e*37.1)*.6+Math.sin(_e*23.7+1.3)*.4)),pe.rotateY(fe.shake*(Math.sin(_e*31.3+2.1)*.6+Math.sin(_e*19.9)*.4))),mu(fe.fov)}function fS(){It.group.visible||(It.group.visible=!0,It.fork=0,It.speed=It.targetSpeed=48,we.fade=0,qt.position.set(0,0,0))}iS.addEventListener("click",()=>ep());function ep(){Vt==="home"&&(rS(),Ls.blur(),cn("dive"),ie.dive())}function Os(i){Vt!=="fork"&&Vt!=="tunnel"||(Ui=It.portals.find(t=>t.key===i),Cc.copy(qt.position),cn("steer"),ie.portal())}function lr(){if(jr[Vt])jr[Vt].hide();else if(Vt!=="fork"&&Vt!=="tunnel")return;cn("back"),ie.dive(),history.state?.iv&&history.back()}async function Do(){Vt!=="ideas"&&Vt!=="vault"||Or||(Or=!0,Jf=Vt,Ff(),Ro(),Vt==="ideas"?qr.hide():Yr.hide(),history.pushState({iv:"map"},""),ie.portal(),cn("mapIn"),await Ke.enter(),Or=!1,de=0)}function Kr(i=!1){Vt!=="map"&&Vt!=="mapIn"||(Ff(),Ro(),Ke.beginExit(),cn("mapOut"),ie.dive(),!i&&history.state?.iv==="map"&&history.back())}window.addEventListener("popstate",()=>{Vt==="map"||Vt==="mapIn"?Kr(!0):jr[Vt]&&lr()});window.addEventListener("keydown",i=>{const t=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)||document.activeElement?.isContentEditable;if(i.key==="Escape"){if($h())return;if(_c()){Ro();return}if(Vt==="map"||Vt==="mapIn"){t?document.activeElement.blur():Kr();return}Vt==="ideas"&&qr.editing?qr.closeEditor():Vt==="vault"&&Yr.editing?Yr.closeEditor():jr[Vt]||Vt==="fork"||Vt==="tunnel"?lr():Vt==="home"&&t&&Ls.blur();return}if(!t&&(i.key==="f"||i.key==="F")&&!i.ctrlKey&&!i.metaKey&&!i.altKey){sp();return}if(!t&&(i.key==="m"||i.key==="M")&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&!_c()&&!$h()&&!document.querySelector(".dialog-wrap")){Vt==="ideas"||Vt==="vault"?Do():Vt==="map"&&Kr();return}(Vt==="fork"||Vt==="tunnel")&&((i.key==="ArrowLeft"||i.key==="1")&&Os("ideas"),(i.key==="ArrowRight"||i.key==="2")&&Os("vault"),(i.key==="ArrowDown"||i.key==="ArrowUp"||i.key==="3")&&Os("words"))});const dd=new Ct;Ys.addEventListener("click",i=>{if(Vt!=="fork")return;dd.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1);const t=It.pick(dd,qt);t&&Os(t)});function pS(i){history.pushState({iv:i},""),np(i)}function np(i){cn(i),jr[i].show()}let He=!0,qe=!1;const fd=or.map(()=>0);let pd=!1;function mS(i){de+=i,sa-=i,Re.x+=(Re.tx-Re.x)*Math.min(1,i*2),Re.y+=(Re.ty-Re.y)*Math.min(1,i*2),Se.enabled=Vt==="home";let t=0;switch(Vt){case"home":{tp(),pe.up.set(0,1,0),pe.position.copy(ui),pe.lookAt(po),mu(ia),fe.blur=0,fe.gain=1,Yt.fade=1,Ne.strength=Ss,He=!0,qe=!1,Qf(nd),xl.copy(nd).project(pe);const n=Math.hypot(Se.sx-xl.x*innerWidth/2,Se.sy-xl.y*innerHeight/2);t=Se.present?1-me(n,60,220):0,Yt.targetSpin=1+.6*ws;break}case"dive":{Yt.targetSpin=1+5*me(de,0,1.3),ud(de),hd(),He=!0,de>En-.8&&(fS(),qe=!0),Yt.fade=1-me(de,En-.32,En),It.fade=me(de,En-.62,En-.12),It.open=.9*me(de,En-.62,En),It.range=.34,qt.position.set(0,0,0),qt.rotation.set(0,0,fe.roll),gn(fe.fov),Ne.strength=Ss*(1-.3*me(de,1.4,2.3)),de>=En&&(ad=fe.roll,Yt.fade=0,He=!1,cn("tunnel"));break}case"tunnel":{const n=de/aS,s=Rs(n);He=!1,qe=!0,It.fade=1,It.open=Math.min(1,It.open+i*1.3),It.range=Ye(.34,1,me(de,0,.9)),de>.5&&(It.targetSpeed=5),It.fork=me(n,.45,1),Ne.strength=Ss*(.7+.3*s);const r=.009*(1-s);qt.position.set(Math.sin(_e*1.3)*.05,Math.cos(_e*1.1)*.05,0),qt.rotation.set(r*Math.sin(_e*37.1),r*Math.sin(_e*31.3+2.1),ad*(1-s)+Math.sin(de*.8)*.08*s),gn(Ye(88,62,s)),n>=1&&cn("fork");break}case"fork":{He=!1,qe=!0,Ne.strength=Ss,qt.position.set(Re.x*.25,-Re.y*.18,0),qt.rotation.set(0,0,0),gn(62);const n=Ac||(xi?null:It.pick(Re.ndc,qt));Ys.style.cursor=n?"pointer":"";for(let s=0;s<It.portals.length;s++){const r=It.portals[s];r.targetHover=r.key===n?1:0}break}case"steer":{const n=de/oS,s=Rs(Math.min(1,n*1.3));qt.position.set(Ye(Cc.x,Ui.mesh.position.x,s),Ye(Cc.y,Ui.mesh.position.y,s),Ye(0,hc+.6,vl(n))),qt.rotation.set(0,0,0),we.group.position.copy(qt.position),gn(62+18*Math.sin(Math.PI*Math.min(1,n))),It.targetSpeed=30;for(let r=0;r<It.portals.length;r++){const a=It.portals[r];a.targetHover=a===Ui?1:0,a.alpha=a===Ui?1-me(n,.72,1):1-me(n,0,.45)}if(It.fade=1-me(n,.45,1),we.fade=me(n,.35,1)*(Ui.key==="ideas"?1:.55),n>=1){It.group.visible=!1,It.fade=0;for(let r=0;r<It.portals.length;r++)It.portals[r].alpha=1;qt.position.set(0,0,0),we.group.position.set(0,0,0),gn(62),Ys.style.cursor="",pS(Ui.key)}break}case"ideas":case"words":case"vault":{He=!1,qe=!0;{const n=Vt==="ideas"?1:.55;we.fade+=Math.sign(n-we.fade)*Math.min(Math.abs(n-we.fade),i*1.2)}qt.position.set(0,0,0),qt.rotation.set(-Re.y*.04,-Re.x*.06,0);break}case"mapIn":{const n=Or?0:Math.min(1,de/uS);He=!1,qe=!0,Or||(gn(Ye(62,Ka,Zh(n))+9*Math.sin(Math.PI*n)),Ke.flyIn(n)),we.group.position.copy(qt.position),we.fade+=(.75-we.fade)*Math.min(1,i*3),n>=1&&(cn("map"),Ke.showUI());break}case"map":{He=!1,qe=!0,gn(Ka),we.group.position.copy(qt.position),we.fade+=(.75-we.fade)*Math.min(1,i*3);break}case"mapOut":{const n=Math.min(1,de/hS);He=!1,qe=!0,Ke.flyOut(n),gn(Ye(Ka,62,Rs(n))+6*Math.sin(Math.PI*n)),we.group.position.copy(qt.position),n>=1&&(Ke.finishExit(),qt.position.set(0,0,0),qt.rotation.set(0,0,0),we.group.position.set(0,0,0),gn(62),np(Jf));break}case"back":{const n=de/lS;He=!1,qe=!0,It.group.visible=!0,It.fork=0,It.fade=Rs(Math.min(1,n*3)),It.open=Zh(n),It.range=Ye(1,.34,me(n,.3,1)),It.targetSpeed=50,we.fade=Math.max(0,we.fade-i*2.5),qt.position.set(0,0,0),qt.rotation.set(0,0,1.1*vl(n)),gn(Ye(62,88,vl(n))),Ne.strength=Ss*.7,n>=1&&(Yt.spin=6,Yt.targetSpin=1,cn("emerge"));break}case"emerge":{const n=Math.min(1,de/cS);Yt.targetSpin=1,ud(En*(1-n)),hd(),He=!0,Yt.fade=me(de,0,.5),It.fade=1-me(de,0,.5),It.open=1-me(de,0,.5),qt.rotation.set(0,0,fe.roll),gn(fe.fov),qe=It.fade>.001,qe||(It.group.visible=!1),Ne.strength=Ss*(.7+.3*me(de,.3,1)),n>=1&&cn("home");break}}ws+=(t-ws)*Math.min(1,i*4),Se.calm=.95*ws,Se.update(i),Yt.hover=ws,i>0&&(Oa.subVectors(pe.position,sd).divideScalar(i),Oa.lengthSq()>14400&&Oa.set(0,0,0),rd.lerp(Oa,Math.min(1,i*15))),sd.copy(pe.position),Yt.uniforms.uCamVel.value.copy(rd),Yt.uniforms.uBlur.value=fe.blur,Yt.uniforms.uGain.value=fe.gain,fu.uniforms.uFade.value=Yt.fade,Ks.uniforms.uFade.value=Yt.fade,du.uniforms.uFade.value=Yt.fade,Xf.enabled=He,pu.enabled=He,$r.enabled=qe,$r.clear=!He,Po.enabled=qe&&Ke.group.visible;const e=Vt==="fork"||Vt==="tunnel"&&It.fork>.6;if(e!==pd&&(pd=e,jf.classList.toggle("show",e),e))for(let n=0;n<Ii.length;n++)fd[n]=Ii[n].offsetWidth/2+10;if(e){const n=Vt==="fork"?qt:Sc;n.updateMatrixWorld();for(let s=0;s<It.portals.length;s++){const r=It.portals[s];Ja.copy(r.mesh.position).add(Tc.set(0,-1.3*r.baseScale,0)).project(n);const a=fd[s],o=Math.round(Math.min(innerWidth-a,Math.max(a,(Ja.x+1)/2*innerWidth))),l=Math.round((1-Ja.y)/2*innerHeight);(o!==bc[s]||l!==Jh[s])&&(bc[s]=o,Jh[s]=l,Ii[s].style.transform=`translate(-50%, 0) translate(${o}px, ${l}px)`);const c=r.targetHover>0;c!==Ii[s]._hov&&(Ii[s]._hov=c,Ii[s].classList.toggle("hover",c))}}}const Io=[{n:.35,dpr:.55,bloom:.25},{n:.45,dpr:.65,bloom:.3},{n:.6,dpr:.75,bloom:.35},{n:.75,dpr:.85,bloom:.4},{n:1,dpr:.92,bloom:.5},{n:1,dpr:1,bloom:.5}],Js=Io.length-1,ip=ti.has("q");let Ge=ip?Math.max(0,Math.min(Js,Number(ti.get("q"))|0)):Js;const md=new Float64Array(Io.length),gd=new Float64Array(Io.length).fill(10);let Er=-1,vd=0,_d=0,Qa=0,Rr=0,za=0,Li=0,bs=60,_u=0;const Ha=[60,75,90,100,120,144,165,240];function mo(i){Ge=i;const t=Io[i];Yt.setActiveFraction(t.n),It.setActiveFraction(t.n),wc=t.bloom,tS||(Pe=Math.max(.6,Vf*t.dpr)),gu(),sa=.6}const ks=Dn("#fps");ks.hidden=!ti.has("fps");function sp(){ks.hidden=!ks.hidden,ks.hidden||rp()}function rp(){ks.textContent=`${_u.toFixed(0)} fps · ${bs} Hz · Q${Ge}/${Js} · ${(Yt.activeCount/1e3).toFixed(1)}k · dpr ${Pe.toFixed(2)}`}{const i=Dn(".brand");let t=0,e=0;i?.addEventListener("pointerdown",()=>{const n=performance.now();t=n-e<450?t+1:1,e=n,t>=3&&(t=0,sp())})}function gS(i){if(Qa++,Rr+=i,Rr<.5)return;const t=Qa/Rr;Qa=0,Rr=0,_u=t;for(let r=Ha.length-1;r>=0;r--)if(t>Ha[r]*.94){Ha[r]>bs&&(bs=Ha[r]);break}if(ks.hidden||rp(),ip||sa>0||!dS.has(Vt)||document.hidden){za=Li=0;return}const e=performance.now()/1e3,n=Math.min(60,bs)*.95;if(t<n){Li=0,++za>=2&&Ge>0&&(Er===Ge&&(gd[Ge]*=2,md[Ge]=e+gd[Ge]),Er=-1,za=0,_d=e+3,mo(Math.max(0,Ge-(t<40?2:1))));return}if(za=0,Er>=0&&e-vd>4&&(Er=-1),Ge>=Js||e<_d||e<md[Ge+1]){Li=0;return}Li++,(bs>70&&t>Math.max(72,bs*.8)&&Li>=2||Li>=12)&&(Li=0,Er=Ge+1,vd=e,mo(Ge+1))}const ap=new af;let Rc=null,op=!1;function lp(i){if(_e+=i,Rc===null?jx(_e):ff(Rc),mS(i),He){Zs.position.copy(Yt.group.position),Zs.quaternion.copy(Yt.group.quaternion),Yt.update(i,_e),fu.update(_e,Cr),du.update(_e,Yt.phase,Cr,Pe,ws),Ks.update(Yt.phase,_e,Yt.grow,Cr);for(let t=Ns.length-1;t>=0;t--){const e=Ns[t];Ks.positionAt(e.idea,Yt.phase,_e,Yt.grow,Tc),e.update(i,Tc,Cr),e.done&&(e.dispose(),Ns.splice(t,1))}}qe&&(It.update(i,_e,qt),we.update(i,_e,ho),Ke.group.visible&&Ke.update(i,_e,ho/Pe,xi?2.5:4,Pe))}function cp(){requestAnimationFrame(cp);const i=ap.getDelta();op||(lp(Math.min(i,1/20)),Sn.render(),gS(i))}document.addEventListener("visibilitychange",()=>{document.hidden||(ap.getDelta(),Qa=0,Rr=0)});cn("home");sa=1.5;Ge!==Js&&mo(Ge);UM().then(()=>vu(!0)).catch(i=>console.error(i));ty().catch(i=>console.error(i));my().catch(i=>console.error(i));requestAnimationFrame(cp);Zy();Jy&&document.documentElement.classList.add("reduce-motion");window.__vortex={tornado:Yt,bloom:Ne,renderer:js,wormhole:It,interaction:Se,camera:pe,vcam:qt,get mode(){return Vt},get mt(){return de},get quality(){return Ge},get fps(){return _u},setQuality:i=>mo(Math.max(0,Math.min(Js,i))),pause(i=!0){op=i},step(i,t=60){const e=Math.max(1,Math.round(i*t));for(let n=0;n<e;n++)lp(1/t);Sn.render()},colors(i=null){Rc=i},startDive:ep,choose:Os,goHome:lr,enterMap:Do,exitMap:Kr,mapView:Ke,mapDemo(i){Ke.setDemo(i)}};
