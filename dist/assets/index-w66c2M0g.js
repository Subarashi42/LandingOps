(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yc="160",cp=0,Wh=1,hp=2,dd=1,pd=2,Bi=3,ps=0,_n=1,Ke=2,Zi=0,Is=1,ks=2,Hh=3,Vh=4,up=5,Ls=100,fp=101,dp=102,Xh=103,jh=104,pp=200,mp=201,gp=202,xp=203,vc=204,yc=205,Mp=206,vp=207,yp=208,Sp=209,_p=210,bp=211,Tp=212,wp=213,Ep=214,Lp=0,Ap=1,Cp=2,Na=3,Rp=4,Pp=5,Ip=6,Np=7,md=0,Dp=1,Up=2,hs=0,gd=1,xd=2,Md=3,Zc=4,Op=5,vd=6,yd=300,Ur=301,Or=302,Sc=303,_c=304,Ja=306,yo=1e3,hi=1001,bc=1002,wn=1003,Yh=1004,bl=1005,Jn=1006,Fp=1007,So=1008,us=1009,zp=1010,kp=1011,Kc=1012,Sd=1013,as=1014,ls=1015,fi=1016,_d=1017,bd=1018,Ns=1020,Gp=1021,ui=1023,Bp=1024,Wp=1025,Ds=1026,Fr=1027,Hp=1028,Td=1029,Vp=1030,wd=1031,Ed=1033,Tl=33776,wl=33777,El=33778,Ll=33779,Zh=35840,Kh=35841,qh=35842,Qh=35843,Ld=36196,Jh=37492,$h=37496,tu=37808,eu=37809,nu=37810,iu=37811,su=37812,ru=37813,ou=37814,au=37815,lu=37816,cu=37817,hu=37818,uu=37819,fu=37820,du=37821,Al=36492,pu=36494,mu=36495,Xp=36283,gu=36284,xu=36285,Mu=36286,Ad=3e3,Us=3001,jp=3200,Yp=3201,Cd=0,Zp=1,Hn="",Qe="srgb",qi="srgb-linear",qc="display-p3",$a="display-p3-linear",Da="linear",Ye="srgb",Ua="rec709",Oa="p3",Ks=7680,vu=519,Kp=512,qp=513,Qp=514,Rd=515,Jp=516,$p=517,tm=518,em=519,Tc=35044,yu="300 es",wc=1035,ji=2e3,Fa=2001;class Vr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Su=1234567;const co=Math.PI/180,zr=180/Math.PI;function Pi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function mn(n,t,e){return Math.max(t,Math.min(e,n))}function Qc(n,t){return(n%t+t)%t}function nm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function im(n,t,e){return n!==t?(e-n)/(t-n):0}function ho(n,t,e){return(1-e)*n+e*t}function sm(n,t,e,i){return ho(n,t,1-Math.exp(-e*i))}function rm(n,t=1){return t-Math.abs(Qc(n,t*2)-t)}function om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function am(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function cm(n,t){return n+Math.random()*(t-n)}function hm(n){return n*(.5-Math.random())}function um(n){n!==void 0&&(Su=n);let t=Su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(n){return n*co}function dm(n){return n*zr}function Ec(n){return(n&n-1)===0&&n!==0}function pm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function za(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mm(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function We(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Wn={DEG2RAD:co,RAD2DEG:zr,generateUUID:Pi,clamp:mn,euclideanModulo:Qc,mapLinear:nm,inverseLerp:im,lerp:ho,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:lm,randFloat:cm,randFloatSpread:hm,seededRandom:um,degToRad:fm,radToDeg:dm,isPowerOfTwo:Ec,ceilPowerOfTwo:pm,floorPowerOfTwo:za,setQuaternionFromProperEuler:mm,normalize:We,denormalize:Ci};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Te{constructor(t,e,i,s,r,o,a,l,c){Te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],y=s[7],S=s[2],_=s[5],T=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*m+a*M+l*_,r[6]=o*p+a*y+l*T,r[1]=c*x+h*v+f*S,r[4]=c*m+h*M+f*_,r[7]=c*p+h*y+f*T,r[2]=u*x+d*v+g*S,r[5]=u*m+d*M+g*_,r[8]=u*p+d*y+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cl=new Te;function Pd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gm(){const n=ka("canvas");return n.style.display="block",n}const _u={};function uo(n){n in _u||(_u[n]=!0,console.warn(n))}const bu=new Te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Tu=new Te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Bo={[qi]:{transfer:Da,primaries:Ua,toReference:n=>n,fromReference:n=>n},[Qe]:{transfer:Ye,primaries:Ua,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[$a]:{transfer:Da,primaries:Oa,toReference:n=>n.applyMatrix3(Tu),fromReference:n=>n.applyMatrix3(bu)},[qc]:{transfer:Ye,primaries:Oa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Tu),fromReference:n=>n.applyMatrix3(bu).convertLinearToSRGB()}},xm=new Set([qi,$a]),Ue={enabled:!0,_workingColorSpace:qi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!xm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=Bo[t].toReference,s=Bo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Bo[n].primaries},getTransfer:function(n){return n===Hn?Da:Bo[n].transfer}};function Lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qs;class Id{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qs===void 0&&(qs=ka("canvas")),qs.width=t.width,qs.height=t.height;const i=qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ka("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Lr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Lr(e[i]/255)*255):e[i]=Lr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mm=0;class Nd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Pi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pl(s[o].image)):r.push(Pl(s[o]))}else r=Pl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Id.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vm=0;class Gn extends Vr{constructor(t=Gn.DEFAULT_IMAGE,e=Gn.DEFAULT_MAPPING,i=hi,s=hi,r=Jn,o=So,a=ui,l=us,c=Gn.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Pi(),this.name="",this.source=new Nd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(uo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Us?Qe:Hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yo:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yo:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return uo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qe?Us:Ad}set encoding(t){uo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Us?Qe:Hn}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=yd;Gn.DEFAULT_ANISOTROPY=1;class Ze{constructor(t=0,e=0,i=0,s=1){Ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(d+1)/2,S=(p+1)/2,_=(h+u)/4,T=(f+x)/4,A=(g+m)/4;return M>y&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=_/i,r=T/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=_/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=A/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ym extends Vr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(uo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Us?Qe:Hn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends ym{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Dd extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sm extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class an{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3];const u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a;const p=l*u+c*d+h*g+f*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const S=Math.sqrt(M),_=Math.atan2(S,p*v);m=Math.sin(m*_)/S,a=Math.sin(a*_)/S}const y=a*v;if(l=l*m+u*y,c=c*m+d*y,h=h*m+g*y,f=f*m+x*y,m===1-a){const S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Il=new N,wu=new an;class Xs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wo.copy(i.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),Ho.subVectors(this.max,Kr),Qs.subVectors(t.a,Kr),Js.subVectors(t.b,Kr),$s.subVectors(t.c,Kr),Ji.subVectors(Js,Qs),$i.subVectors($s,Js),Ss.subVectors(Qs,$s);let e=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-Ss.z,Ss.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,Ss.z,0,-Ss.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-Ss.y,Ss.x,0];return!Nl(e,Qs,Js,$s,Ho)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,Qs,Js,$s,Ho))?!1:(Vo.crossVectors(Ji,$i),e=[Vo.x,Vo.y,Vo.z],Nl(e,Qs,Js,$s,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new N,new N,new N,new N,new N,new N,new N,new N],di=new N,Wo=new Xs,Qs=new N,Js=new N,$s=new N,Ji=new N,$i=new N,Ss=new N,Kr=new N,Ho=new N,Vo=new N,_s=new N;function Nl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_s.fromArray(n,r);const a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const _m=new Xs,qr=new N,Dl=new N;class js{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):_m.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);const e=qr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(Dl)),this.expandByPoint(qr.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new N,Ul=new N,Xo=new N,ts=new N,Ol=new N,jo=new N,Fl=new N;class Jc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ul.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(Ul);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Xo),a=ts.dot(this.direction),l=-ts.dot(Xo),c=ts.lengthSq(),h=Math.abs(1-o*o);let f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(Xo,u),d}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);const i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,s,r){Ol.subVectors(e,t),jo.subVectors(i,t),Fl.crossVectors(Ol,jo);let o=this.direction.dot(Fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);const l=a*this.direction.dot(jo.crossVectors(ts,jo));if(l<0)return null;const c=a*this.direction.dot(Ol.cross(ts));if(c<0||l+c>o)return null;const h=-a*ts.dot(Fl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){const u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bm,t,Tm)}lookAt(t,e,i){const s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),es.crossVectors(i,Kn),es.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),es.crossVectors(i,Kn)),es.normalize(),Yo.crossVectors(Kn,es),s[0]=es.x,s[4]=Yo.x,s[8]=Kn.x,s[1]=es.y,s[5]=Yo.y,s[9]=Kn.y,s[2]=es.z,s[6]=Yo.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],M=i[7],y=i[11],S=i[15],_=s[0],T=s[4],A=s[8],b=s[12],E=s[1],I=s[5],F=s[9],j=s[13],P=s[2],G=s[6],B=s[10],Y=s[14],q=s[3],J=s[7],tt=s[11],mt=s[15];return r[0]=o*_+a*E+l*P+c*q,r[4]=o*T+a*I+l*G+c*J,r[8]=o*A+a*F+l*B+c*tt,r[12]=o*b+a*j+l*Y+c*mt,r[1]=h*_+f*E+u*P+d*q,r[5]=h*T+f*I+u*G+d*J,r[9]=h*A+f*F+u*B+d*tt,r[13]=h*b+f*j+u*Y+d*mt,r[2]=g*_+x*E+m*P+p*q,r[6]=g*T+x*I+m*G+p*J,r[10]=g*A+x*F+m*B+p*tt,r[14]=g*b+x*j+m*Y+p*mt,r[3]=v*_+M*E+y*P+S*q,r[7]=v*T+M*I+y*G+S*J,r[11]=v*A+M*F+y*B+S*tt,r[15]=v*b+M*j+y*Y+S*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,M=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,y=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,S=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,_=e*v+i*M+s*y+r*S;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/_;return t[0]=v*T,t[1]=(x*u*r-f*m*r-x*s*d+i*m*d+f*s*p-i*u*p)*T,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*T,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*T,t[4]=M*T,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*T,t[8]=y*T,t[9]=(g*f*r-h*x*r-g*i*d+e*x*d+h*i*p-e*f*p)*T,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*T,t[12]=S*T,t[13]=(h*x*s-g*f*s+g*i*u-e*x*u-h*i*m+e*f*m)*T,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,v=l*c,M=l*h,y=l*f,S=i.x,_=i.y,T=i.z;return s[0]=(1-(x+p))*S,s[1]=(d+y)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(d-y)*_,s[5]=(1-(u+p))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(g+M)*T,s[9]=(m-v)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=tr.set(s[0],s[1],s[2]).length();const o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);const c=1/r,h=1/o,f=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ji){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s);let d,g;if(a===ji)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ji){const l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*c,d=(i+s)*h;let g,x;if(a===ji)g=(o+r)*f,x=-2*f;else if(a===Fa)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const tr=new N,pi=new _e,bm=new N(0,0,0),Tm=new N(1,1,1),es=new N,Yo=new N,Kn=new N,Eu=new _e,Lu=new an;class En{constructor(t=0,e=0,i=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Ud{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wm=0;const Au=new N,er=new an,Fi=new _e,Zo=new N,Qr=new N,Em=new N,Lm=new an,Cu=new N(1,0,0),Ru=new N(0,1,0),Pu=new N(0,0,1),Am={type:"added"},Cm={type:"removed"};class ke extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new N,e=new En,i=new an,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Te}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ud,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zo.copy(t):Zo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Qr,Zo,this.up):Fi.lookAt(Zo,Qr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Fi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Am)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cm)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,Em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ke.DEFAULT_UP=new N(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new N,zi=new N,zl=new N,ki=new N,nr=new N,ir=new N,Iu=new N,kl=new N,Gl=new N,Bl=new N;let Ko=!1;class ci{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){mi.subVectors(s,e),zi.subVectors(i,e),zl.subVectors(t,e);const o=mi.dot(mi),a=mi.dot(zi),l=mi.dot(zl),c=zi.dot(zi),h=zi.dot(zl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getUV(t,e,i,s,r,o,a,l){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),zi.subVectors(t,e),mi.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),mi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;nr.subVectors(s,i),ir.subVectors(r,i),kl.subVectors(t,i);const l=nr.dot(kl),c=ir.dot(kl);if(l<=0&&c<=0)return e.copy(i);Gl.subVectors(t,s);const h=nr.dot(Gl),f=ir.dot(Gl);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(nr,o);Bl.subVectors(t,r);const d=nr.dot(Bl),g=ir.dot(Bl);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ir,a);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Iu.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Iu,a);const p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class te{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ue.workingColorSpace){if(t=Qc(t,1),e=mn(e,0,1),i=mn(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wl(o,r,t+1/3),this.g=Wl(o,r,t),this.b=Wl(o,r,t-1/3)}return Ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const i=Od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}copyLinearToSRGB(t){return this.r=Rl(t.r),this.g=Rl(t.g),this.b=Rl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ue.fromWorkingColorSpace(Cn.copy(this),t),Math.round(mn(Cn.r*255,0,255))*65536+Math.round(mn(Cn.g*255,0,255))*256+Math.round(mn(Cn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Cn.copy(this),e);const i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Qe){Ue.fromWorkingColorSpace(Cn.copy(this),t);const e=Cn.r,i=Cn.g,s=Cn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(qo);const i=ho(ns.h,qo.h,e),s=ho(ns.s,qo.s,e),r=ho(ns.l,qo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new te;te.NAMES=Od;let Rm=0;class xs extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Is,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==yc&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ve extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cn=new N,Qo=new Tt;class Pe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ls,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=We(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tc&&(t.usage=this.usage),t}}class Fd extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zd extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class $t extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Pm=0;const ri=new _e,Hl=new ke,sr=new N,qn=new Xs,Jr=new Xs,vn=new N;class ye extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?zd:Fd)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(qn.min,Jr.min),qn.expandByPoint(vn),vn.addVectors(qn.max,Jr.max),qn.expandByPoint(vn)):(qn.expandByPoint(Jr.min),qn.expandByPoint(Jr.max))}qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),vn.add(sr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new N,h[E]=new N;const f=new N,u=new N,d=new N,g=new Tt,x=new Tt,m=new Tt,p=new N,v=new N;function M(E,I,F){f.fromArray(s,E*3),u.fromArray(s,I*3),d.fromArray(s,F*3),g.fromArray(o,E*2),x.fromArray(o,I*2),m.fromArray(o,F*2),u.sub(f),d.sub(f),x.sub(g),m.sub(g);const j=1/(x.x*m.y-m.x*x.y);isFinite(j)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(j),v.copy(d).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(j),c[E].add(p),c[I].add(p),c[F].add(p),h[E].add(v),h[I].add(v),h[F].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:i.length}]);for(let E=0,I=y.length;E<I;++E){const F=y[E],j=F.start,P=F.count;for(let G=j,B=j+P;G<B;G+=3)M(i[G+0],i[G+1],i[G+2])}const S=new N,_=new N,T=new N,A=new N;function b(E){T.fromArray(r,E*3),A.copy(T);const I=c[E];S.copy(I),S.sub(T.multiplyScalar(T.dot(I))).normalize(),_.crossVectors(A,I);const j=_.dot(h[E])<0?-1:1;l[E*4]=S.x,l[E*4+1]=S.y,l[E*4+2]=S.z,l[E*4+3]=j}for(let E=0,I=y.length;E<I;++E){const F=y[E],j=F.start,P=F.count;for(let G=j,B=j+P;G<B;G+=3)b(i[G+0]),b(i[G+1]),b(i[G+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Pe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nu=new _e,bs=new Jc,Jo=new js,Du=new N,rr=new N,or=new N,ar=new N,Vl=new N,$o=new N,ta=new Tt,ea=new Tt,na=new Tt,Uu=new N,Ou=new N,Fu=new N,ia=new N,sa=new N;class Ht extends ke{constructor(t=new ye,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Vl.fromBufferAttribute(f,t),o?$o.addScaledVector(Vl,h):$o.addScaledVector(Vl.sub(e),h))}e.add($o)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Jo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Jo,Du)===null||bs.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Nu),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=M;y<S;y+=3){const _=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=ra(this,p,t,i,c,h,f,_,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=ra(this,o,t,i,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=M;y<S;y+=3){const _=y,T=y+1,A=y+2;s=ra(this,p,t,i,c,h,f,_,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=m,M=m+1,y=m+2;s=ra(this,o,t,i,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Im(n,t,e,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ps,a),l===null)return null;sa.copy(a),sa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:n}}function ra(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,rr),n.getVertexPosition(l,or),n.getVertexPosition(c,ar);const h=Im(n,t,e,i,rr,or,ar,ia);if(h){s&&(ta.fromBufferAttribute(s,a),ea.fromBufferAttribute(s,l),na.fromBufferAttribute(s,c),h.uv=ci.getInterpolation(ia,rr,or,ar,ta,ea,na,new Tt)),r&&(ta.fromBufferAttribute(r,a),ea.fromBufferAttribute(r,l),na.fromBufferAttribute(r,c),h.uv1=ci.getInterpolation(ia,rr,or,ar,ta,ea,na,new Tt),h.uv2=h.uv1),o&&(Uu.fromBufferAttribute(o,a),Ou.fromBufferAttribute(o,l),Fu.fromBufferAttribute(o,c),h.normal=ci.getInterpolation(ia,rr,or,ar,Uu,Ou,Fu,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new N,materialIndex:0};ci.getNormal(rr,or,ar,f.normal),h.face=f}return h}class oe extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function g(x,m,p,v,M,y,S,_,T,A,b){const E=y/T,I=S/A,F=y/2,j=S/2,P=_/2,G=T+1,B=A+1;let Y=0,q=0;const J=new N;for(let tt=0;tt<B;tt++){const mt=tt*I-j;for(let ft=0;ft<G;ft++){const nt=ft*E-F;J[x]=nt*v,J[m]=mt*M,J[p]=P,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=_>0?1:-1,h.push(J.x,J.y,J.z),f.push(ft/T),f.push(1-tt/A),Y+=1}}for(let tt=0;tt<A;tt++)for(let mt=0;mt<T;mt++){const ft=u+mt+G*tt,nt=u+mt+G*(tt+1),ot=u+(mt+1)+G*(tt+1),Mt=u+(mt+1)+G*tt;l.push(ft,nt,Mt),l.push(nt,ot,Mt),q+=6}a.addGroup(d,q,b),d+=q,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function kr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Un(n){const t={};for(let e=0;e<n.length;e++){const i=kr(n[e]);for(const s in i)t[s]=i[s]}return t}function Nm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kd(n){return n.getRenderTarget()===null?n.outputColorSpace:Ue.workingColorSpace}const Gs={clone:kr,merge:Un};var Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Gd extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Pn extends Gd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const lr=-90,cr=1;class Om extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(lr,cr,t,e);s.layers=this.layers,this.add(s);const r=new Pn(lr,cr,t,e);r.layers=this.layers,this.add(r);const o=new Pn(lr,cr,t,e);o.layers=this.layers,this.add(o);const a=new Pn(lr,cr,t,e);a.layers=this.layers,this.add(a);const l=new Pn(lr,cr,t,e);l.layers=this.layers,this.add(l);const c=new Pn(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bd extends Gn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ur,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fm extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(uo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Us?Qe:Hn),this.texture=new Bd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Zi});r.uniforms.tEquirect.value=e;const o=new Ht(s,r),a=e.minFilter;return e.minFilter===So&&(e.minFilter=Jn),new Om(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Xl=new N,zm=new N,km=new Te;class rs{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Xl.subVectors(i,e).cross(zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Xl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||km.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new js,oa=new N;class $c{constructor(t=new rs,e=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],M=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,m-d,y-p).normalize(),i[1].setComponents(l+r,u+c,m+d,y+p).normalize(),i[2].setComponents(l+o,u+h,m+g,y+v).normalize(),i[3].setComponents(l-o,u-h,m-g,y-v).normalize(),i[4].setComponents(l-a,u-f,m-x,y-M).normalize(),e===ji)i[5].setComponents(l+a,u+f,m+x,y+M).normalize();else if(e===Fa)i[5].setComponents(a,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gm(n,t){const e=t.isWebGL2,i=new WeakMap;function s(c,h){const f=c.array,u=c.usage,d=f.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,f,u),c.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,f){const u=h.array,d=h._updateRange,g=h.updateRanges;if(n.bindBuffer(f,c),d.count===-1&&g.length===0&&n.bufferSubData(f,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){const p=g[x];e?n.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?n.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):n.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const f=i.get(c);if(f===void 0)i.set(c,s(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}class ze extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*u-o;for(let M=0;M<c;M++){const y=M*f-r;g.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const M=v+c*p,y=v+c*(p+1),S=v+1+c*(p+1),_=v+1+c*p;d.push(M,y,_),d.push(y,S,_)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hg=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,vg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Dg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Bg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,n1=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,E1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Z1=`#define DISTANCE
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
}`,K1=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lx=`#define PHONG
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
}`,cx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fx=`#define TOON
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
}`,dx=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,gx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,xx=`uniform vec3 color;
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
}`,Mx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,vx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Se={alphahash_fragment:Bm,alphahash_pars_fragment:Wm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Xm,alphatest_pars_fragment:jm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:Km,batching_vertex:qm,begin_vertex:Qm,beginnormal_vertex:Jm,bsdfs:$m,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:hg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:Mg,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Sg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Dg,envmap_vertex:bg,fog_vertex:Tg,fog_pars_vertex:wg,fog_fragment:Eg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Ag,lightmap_fragment:Cg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Ng,lights_toon_fragment:Ug,lights_toon_pars_fragment:Og,lights_phong_fragment:Fg,lights_phong_pars_fragment:zg,lights_physical_fragment:kg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Bg,lights_fragment_maps:Wg,lights_fragment_end:Hg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Kg,map_particle_fragment:qg,map_particle_pars_fragment:Qg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:$g,morphcolor_vertex:t1,morphnormal_vertex:e1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:o1,normal_pars_vertex:a1,normal_vertex:l1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:d1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:M1,dithering_pars_fragment:v1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:b1,shadowmap_vertex:T1,shadowmask_pars_fragment:w1,skinbase_vertex:E1,skinning_pars_vertex:L1,skinning_vertex:A1,skinnormal_vertex:C1,specularmap_fragment:R1,specularmap_pars_fragment:P1,tonemapping_fragment:I1,tonemapping_pars_fragment:N1,transmission_fragment:D1,transmission_pars_fragment:U1,uv_pars_fragment:O1,uv_pars_vertex:F1,uv_vertex:z1,worldpos_vertex:k1,background_vert:G1,background_frag:B1,backgroundCube_vert:W1,backgroundCube_frag:H1,cube_vert:V1,cube_frag:X1,depth_vert:j1,depth_frag:Y1,distanceRGBA_vert:Z1,distanceRGBA_frag:K1,equirect_vert:q1,equirect_frag:Q1,linedashed_vert:J1,linedashed_frag:$1,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:lx,meshphong_frag:cx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:fx,meshtoon_frag:dx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:Mx,sprite_frag:vx},kt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},Ei={basic:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new te(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Un([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Un([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new te(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Un([kt.points,kt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Un([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Un([kt.common,kt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Un([kt.sprite,kt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Un([kt.common,kt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Un([kt.lights,kt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Ei.physical={uniforms:Un([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const aa={r:0,b:0,g:0};function yx(n,t,e,i,s,r,o){const a=new te(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(m,p){let v=!1,M=p.isScene===!0?p.background:null;M&&M.isTexture&&(M=(p.backgroundBlurriness>0?e:t).get(M)),M===null?x(a,l):M&&M.isColor&&(x(M,1),v=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Ja)?(h===void 0&&(h=new Ht(new oe(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:kr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,_,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Ue.getTransfer(M.colorSpace)!==Ye,(f!==M||u!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new ze(2,2),new pn({name:"BackgroundMaterial",uniforms:kr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ue.getTransfer(M.colorSpace)!==Ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(aa,kd(n)),i.buffers.color.setClear(aa.r,aa.g,aa.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function Sx(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null);let c=l,h=!1;function f(P,G,B,Y,q){let J=!1;if(o){const tt=x(Y,B,G);c!==tt&&(c=tt,d(c.object)),J=p(P,Y,B,q),J&&v(P,Y,B,q)}else{const tt=G.wireframe===!0;(c.geometry!==Y.id||c.program!==B.id||c.wireframe!==tt)&&(c.geometry=Y.id,c.program=B.id,c.wireframe=tt,J=!0)}q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,A(P,G,B,Y),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,G,B){const Y=B.wireframe===!0;let q=a[P.id];q===void 0&&(q={},a[P.id]=q);let J=q[G.id];J===void 0&&(J={},q[G.id]=J);let tt=J[Y];return tt===void 0&&(tt=m(u()),J[Y]=tt),tt}function m(P){const G=[],B=[],Y=[];for(let q=0;q<s;q++)G[q]=0,B[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:Y,object:P,attributes:{},index:null}}function p(P,G,B,Y){const q=c.attributes,J=G.attributes;let tt=0;const mt=B.getAttributes();for(const ft in mt)if(mt[ft].location>=0){const ot=q[ft];let Mt=J[ft];if(Mt===void 0&&(ft==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),ft==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),ot===void 0||ot.attribute!==Mt||Mt&&ot.data!==Mt.data)return!0;tt++}return c.attributesNum!==tt||c.index!==Y}function v(P,G,B,Y){const q={},J=G.attributes;let tt=0;const mt=B.getAttributes();for(const ft in mt)if(mt[ft].location>=0){let ot=J[ft];ot===void 0&&(ft==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),ft==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor));const Mt={};Mt.attribute=ot,ot&&ot.data&&(Mt.data=ot.data),q[ft]=Mt,tt++}c.attributes=q,c.attributesNum=tt,c.index=Y}function M(){const P=c.newAttributes;for(let G=0,B=P.length;G<B;G++)P[G]=0}function y(P){S(P,0)}function S(P,G){const B=c.newAttributes,Y=c.enabledAttributes,q=c.attributeDivisors;B[P]=1,Y[P]===0&&(n.enableVertexAttribArray(P),Y[P]=1),q[P]!==G&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,G),q[P]=G)}function _(){const P=c.newAttributes,G=c.enabledAttributes;for(let B=0,Y=G.length;B<Y;B++)G[B]!==P[B]&&(n.disableVertexAttribArray(B),G[B]=0)}function T(P,G,B,Y,q,J,tt){tt===!0?n.vertexAttribIPointer(P,G,B,q,J):n.vertexAttribPointer(P,G,B,Y,q,J)}function A(P,G,B,Y){if(i.isWebGL2===!1&&(P.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const q=Y.attributes,J=B.getAttributes(),tt=G.defaultAttributeValues;for(const mt in J){const ft=J[mt];if(ft.location>=0){let nt=q[mt];if(nt===void 0&&(mt==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),mt==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),nt!==void 0){const ot=nt.normalized,Mt=nt.itemSize,vt=e.get(nt);if(vt===void 0)continue;const It=vt.buffer,Ot=vt.type,Pt=vt.bytesPerElement,Nt=i.isWebGL2===!0&&(Ot===n.INT||Ot===n.UNSIGNED_INT||nt.gpuType===Sd);if(nt.isInterleavedBufferAttribute){const Ft=nt.data,k=Ft.stride,bt=nt.offset;if(Ft.isInstancedInterleavedBuffer){for(let st=0;st<ft.locationSize;st++)S(ft.location+st,Ft.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let st=0;st<ft.locationSize;st++)y(ft.location+st);n.bindBuffer(n.ARRAY_BUFFER,It);for(let st=0;st<ft.locationSize;st++)T(ft.location+st,Mt/ft.locationSize,Ot,ot,k*Pt,(bt+Mt/ft.locationSize*st)*Pt,Nt)}else{if(nt.isInstancedBufferAttribute){for(let Ft=0;Ft<ft.locationSize;Ft++)S(ft.location+Ft,nt.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ft=0;Ft<ft.locationSize;Ft++)y(ft.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Ft=0;Ft<ft.locationSize;Ft++)T(ft.location+Ft,Mt/ft.locationSize,Ot,ot,Mt*Pt,Mt/ft.locationSize*Ft*Pt,Nt)}}else if(tt!==void 0){const ot=tt[mt];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(ft.location,ot);break;case 3:n.vertexAttrib3fv(ft.location,ot);break;case 4:n.vertexAttrib4fv(ft.location,ot);break;default:n.vertexAttrib1fv(ft.location,ot)}}}}_()}function b(){F();for(const P in a){const G=a[P];for(const B in G){const Y=G[B];for(const q in Y)g(Y[q].object),delete Y[q];delete G[B]}delete a[P]}}function E(P){if(a[P.id]===void 0)return;const G=a[P.id];for(const B in G){const Y=G[B];for(const q in Y)g(Y[q].object),delete Y[q];delete G[B]}delete a[P.id]}function I(P){for(const G in a){const B=a[G];if(B[P.id]===void 0)continue;const Y=B[P.id];for(const q in Y)g(Y[q].object),delete Y[q];delete B[P.id]}}function F(){j(),h=!0,c!==l&&(c=l,d(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:F,resetDefaultState:j,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:y,disableUnusedAttributes:_}}function _x(n,t,e,i){const s=i.isWebGL2;let r;function o(h){r=h}function a(h,f){n.drawArrays(r,h,f),e.update(f,r,1)}function l(h,f,u){if(u===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,f,u),e.update(f,r,u)}function c(h,f,u){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<u;g++)this.render(h[g],f[g]);else{d.multiDrawArraysWEBGL(r,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=f[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function bx(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=u>0,y=o||t.has("OES_texture_float"),S=M&&y,_=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:M,floatFragmentTextures:y,floatVertexTextures:S,maxSamples:_}}function Tx(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new rs,a=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:i,M=v*4;let y=p.clippingState||null;l.value=y,y=h(g,u,M,d);for(let S=0;S!==M;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function wx(n){let t=new WeakMap;function e(o,a){return a===Sc?o.mapping=Ur:a===_c&&(o.mapping=Or),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sc||a===_c)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Fm(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class th extends Gd{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const br=4,zu=[.125,.215,.35,.446,.526,.582],As=20,jl=new th,ku=new te;let Yl=null,Zl=0,Kl=0;const ws=(1+Math.sqrt(5))/2,hr=1/ws,Gu=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,ws,hr),new N(0,ws,-hr),new N(hr,0,ws),new N(-hr,0,ws),new N(ws,hr,0),new N(-ws,hr,0)];class Lc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yl,Zl,Kl),t.scissorTest=!1,la(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:fi,format:ui,colorSpace:qi,depthBuffer:!1},s=Bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ex(r)),this._blurMaterial=Lx(r,t,e)}return s}_compileMaterial(t){const e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,jl)}_sceneToCubeUV(t,e,i,s){const a=new Pn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(ku),h.toneMapping=hs,h.autoClear=!1;const d=new Ve({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Ht(new oe,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(ku),x=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;la(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ur||t.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;la(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,jl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gu[(s-1)%Gu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ht(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);const p=[];let v=0;for(let T=0;T<As;++T){const A=T/x,b=Math.exp(-A*A/2);p.push(b),T===0?v+=b:T<m&&(v+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const y=this._sizeLods[s],S=3*y*(s>M-br?s-M+br:0),_=4*(this._cubeSize-y);la(e,S,_,3*y,2*y),l.setRenderTarget(e),l.render(f,jl)}}function Ex(n){const t=[],e=[],i=[];let s=n;const r=n-br+1+zu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-br?l=zu[o-n+br-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let _=0;_<d;_++){const T=_%3*2/3-1,A=_>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(b,x*g*_),M.set(u,m*g*_);const E=[_,_,_,_,_,_];y.set(E,p*g*_)}const S=new ye;S.setAttribute("position",new Pe(v,x)),S.setAttribute("uv",new Pe(M,m)),S.setAttribute("faceIndex",new Pe(y,p)),t.push(S),s>br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bu(n,t,e){const i=new Xn(n,t,e);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function la(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Lx(n,t,e){const i=new Float32Array(As),s=new N(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Wu(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Hu(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function Ax(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sc||l===_c,h=l===Ur||l===Or;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Lc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{const f=a.image;if(c&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new Lc(n));const u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Cx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rx(n,t,e,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(f){const u=[],d=f.index,g=f.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let M=0,y=v.length;M<y;M+=3){const S=v[M+0],_=v[M+1],T=v[M+2];u.push(S,_,_,T,T,S)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,y=v.length/3-1;M<y;M+=3){const S=M+0,_=M+1,T=M+2;u.push(S,_,_,T,T,S)}}else return;const m=new(Pd(u)?zd:Fd)(u,1);m.version=x;const p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Px(n,t,e,i){const s=i.isWebGL2;let r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){n.drawElements(r,g,a,d*l),e.update(g,r,1)}function f(d,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*l,x),e.update(g,r,x)}function u(d,g,x){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function Ix(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Nx(n,t){return n[0]-t[0]}function Dx(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Ux(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,o=new Ze,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){const u=c.morphTargetInfluences;if(t.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0;let m=r.get(h);if(m===void 0||m.count!==x){let G=function(){j.dispose(),r.delete(h),h.removeEventListener("dispose",G)};var d=G;m!==void 0&&m.texture.dispose();const M=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],A=h.morphAttributes.color||[];let b=0;M===!0&&(b=1),y===!0&&(b=2),S===!0&&(b=3);let E=h.attributes.position.count*b,I=1;E>t.maxTextureSize&&(I=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const F=new Float32Array(E*I*4*x),j=new Dd(F,E,I,x);j.type=ls,j.needsUpdate=!0;const P=b*4;for(let B=0;B<x;B++){const Y=_[B],q=T[B],J=A[B],tt=E*I*4*B;for(let mt=0;mt<Y.count;mt++){const ft=mt*P;M===!0&&(o.fromBufferAttribute(Y,mt),F[tt+ft+0]=o.x,F[tt+ft+1]=o.y,F[tt+ft+2]=o.z,F[tt+ft+3]=0),y===!0&&(o.fromBufferAttribute(q,mt),F[tt+ft+4]=o.x,F[tt+ft+5]=o.y,F[tt+ft+6]=o.z,F[tt+ft+7]=0),S===!0&&(o.fromBufferAttribute(J,mt),F[tt+ft+8]=o.x,F[tt+ft+9]=o.y,F[tt+ft+10]=o.z,F[tt+ft+11]=J.itemSize===4?o.w:1)}}m={count:x,texture:j,size:new Tt(E,I)},r.set(h,m),h.addEventListener("dispose",G)}let p=0;for(let M=0;M<u.length;M++)p+=u[M];const v=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",v),f.getUniforms().setValue(n,"morphTargetInfluences",u),f.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const g=u===void 0?0:u.length;let x=i[h.id];if(x===void 0||x.length!==g){x=[];for(let y=0;y<g;y++)x[y]=[y,0];i[h.id]=x}for(let y=0;y<g;y++){const S=x[y];S[0]=y,S[1]=u[y]}x.sort(Dx);for(let y=0;y<8;y++)y<g&&x[y][1]?(a[y][0]=x[y][0],a[y][1]=x[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Nx);const m=h.morphAttributes.position,p=h.morphAttributes.normal;let v=0;for(let y=0;y<8;y++){const S=a[y],_=S[0],T=S[1];_!==Number.MAX_SAFE_INTEGER&&T?(m&&h.getAttribute("morphTarget"+y)!==m[_]&&h.setAttribute("morphTarget"+y,m[_]),p&&h.getAttribute("morphNormal"+y)!==p[_]&&h.setAttribute("morphNormal"+y,p[_]),s[y]=T,v+=T):(m&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}const M=h.morphTargetsRelative?1:1-v;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Ox(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Hd extends Gn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ds,h!==Ds&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ds&&(i=as),i===void 0&&h===Fr&&(i=Ns),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Vd=new Gn,Xd=new Hd(1,1);Xd.compareFunction=Rd;const jd=new Dd,Yd=new Sm,Zd=new Bd,Vu=[],Xu=[],ju=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function Xr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tl(n,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function Bx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Zu.set(i),n.uniformMatrix2fv(this.addr,!1,Zu),xn(e,i)}}function Wx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Yu.set(i),n.uniformMatrix3fv(this.addr,!1,Yu),xn(e,i)}}function Hx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;ju.set(i),n.uniformMatrix4fv(this.addr,!1,ju),xn(e,i)}}function Vx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function Zx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function Qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function Jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Xd:Vd;e.setTexture2D(t||r,s)}function $x(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yd,s)}function tM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zd,s)}function eM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jd,s)}function nM(n){switch(n){case 5126:return Fx;case 35664:return zx;case 35665:return kx;case 35666:return Gx;case 35674:return Bx;case 35675:return Wx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Xx;case 35668:case 35672:return jx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Kx;case 36295:return qx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}function iM(n,t){n.uniform1fv(this.addr,t)}function sM(n,t){const e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function rM(n,t){const e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function oM(n,t){const e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function aM(n,t){const e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lM(n,t){const e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cM(n,t){const e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hM(n,t){n.uniform1iv(this.addr,t)}function uM(n,t){n.uniform2iv(this.addr,t)}function fM(n,t){n.uniform3iv(this.addr,t)}function dM(n,t){n.uniform4iv(this.addr,t)}function pM(n,t){n.uniform1uiv(this.addr,t)}function mM(n,t){n.uniform2uiv(this.addr,t)}function gM(n,t){n.uniform3uiv(this.addr,t)}function xM(n,t){n.uniform4uiv(this.addr,t)}function MM(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vd,r[o])}function vM(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yd,r[o])}function yM(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zd,r[o])}function SM(n,t,e){const i=this.cache,s=t.length,r=tl(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jd,r[o])}function _M(n){switch(n){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return oM;case 35674:return aM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return hM;case 35667:case 35671:return uM;case 35668:case 35672:return fM;case 35669:case 35673:return dM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return SM}}class bM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=nM(e.type)}}class TM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_M(e.type)}}class wM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ql=/(\w+)(\])?(\[|\.)?/g;function Ku(n,t){n.seq.push(t),n.map[t.id]=t}function EM(n,t,e){const i=n.name,s=i.length;for(ql.lastIndex=0;;){const r=ql.exec(i),o=ql.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ku(e,c===void 0?new bM(a,n,t):new TM(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new wM(a),Ku(e,f)),e=f}}}class Ea{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);EM(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function qu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const LM=37297;let AM=0;function CM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function RM(n){const t=Ue.getPrimaries(Ue.workingColorSpace),e=Ue.getPrimaries(n);let i;switch(t===e?i="":t===Oa&&e===Ua?i="LinearDisplayP3ToLinearSRGB":t===Ua&&e===Oa&&(i="LinearSRGBToLinearDisplayP3"),n){case qi:case $a:return[i,"LinearTransferOETF"];case Qe:case qc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Qu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+CM(n.getShaderSource(t),o)}else return s}function PM(n,t){const e=RM(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function IM(n,t){let e;switch(t){case gd:e="Linear";break;case xd:e="Reinhard";break;case Md:e="OptimizedCineon";break;case Zc:e="ACESFilmic";break;case vd:e="AgX";break;case Op:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function NM(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Tr).join(`
`)}function DM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Tr).join(`
`)}function UM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function OM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Tr(n){return n!==""}function Ju(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $u(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const FM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(n){return n.replace(FM,kM)}const zM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kM(n,t){let e=Se[t];if(e===void 0){const i=zM.get(t);if(i!==void 0)e=Se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ac(e)}const GM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(n){return n.replace(GM,BM)}function BM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function WM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function HM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ur:case Or:t="ENVMAP_TYPE_CUBE";break;case Ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function VM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Or:t="ENVMAP_MODE_REFRACTION";break}return t}function XM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case md:t="ENVMAP_BLENDING_MULTIPLY";break;case Dp:t="ENVMAP_BLENDING_MIX";break;case Up:t="ENVMAP_BLENDING_ADD";break}return t}function jM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function YM(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=WM(e),c=HM(e),h=VM(e),f=XM(e),u=jM(e),d=e.isWebGL2?"":NM(e),g=DM(e),x=UM(r),m=s.createProgram();let p,v,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Tr).join(`
`),p.length>0&&(p+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Tr).join(`
`),v.length>0&&(v+=`
`)):(p=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),v=[d,ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Se.tonemapping_pars_fragment:"",e.toneMapping!==hs?IM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,PM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=Ac(o),o=Ju(o,e),o=$u(o,e),a=Ac(a),a=Ju(a,e),a=$u(a,e),o=tf(o),a=tf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const y=M+p+o,S=M+v+a,_=qu(s,s.VERTEX_SHADER,y),T=qu(s,s.FRAGMENT_SHADER,S);s.attachShader(m,_),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(F){if(n.debug.checkShaderErrors){const j=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(_).trim(),G=s.getShaderInfoLog(T).trim();let B=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,T);else{const q=Qu(s,_,"vertex"),J=Qu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+q+`
`+J)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(P===""||G==="")&&(Y=!1);Y&&(F.diagnostics={runnable:B,programLog:j,vertexShader:{log:P,prefix:p},fragmentShader:{log:G,prefix:v}})}s.deleteShader(_),s.deleteShader(T),b=new Ea(s,m),E=OM(s,m)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,LM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=T,this}let ZM=0;class KM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new qM(t),e.set(t,i)),i}}class qM{constructor(t){this.id=ZM++,this.code=t,this.usedTimes=0}}function QM(n,t,e,i,s,r,o){const a=new Ud,l=new KM,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,E,I,F,j){const P=F.fog,G=j.geometry,B=b.isMeshStandardMaterial?F.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),q=Y&&Y.mapping===Ja?Y.image.height:null,J=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,mt=tt!==void 0?tt.length:0;let ft=0;G.morphAttributes.position!==void 0&&(ft=1),G.morphAttributes.normal!==void 0&&(ft=2),G.morphAttributes.color!==void 0&&(ft=3);let nt,ot,Mt,vt;if(J){const ee=Ei[J];nt=ee.vertexShader,ot=ee.fragmentShader}else nt=b.vertexShader,ot=b.fragmentShader,l.update(b),Mt=l.getVertexShaderID(b),vt=l.getFragmentShaderID(b);const It=n.getRenderTarget(),Ot=j.isInstancedMesh===!0,Pt=j.isBatchedMesh===!0,Nt=!!b.map,Ft=!!b.matcap,k=!!Y,bt=!!b.aoMap,st=!!b.lightMap,gt=!!b.bumpMap,D=!!b.normalMap,ut=!!b.displacementMap,ct=!!b.emissiveMap,L=!!b.metalnessMap,w=!!b.roughnessMap,H=b.anisotropy>0,ht=b.clearcoat>0,yt=b.iridescence>0,rt=b.sheen>0,pt=b.transmission>0,St=H&&!!b.anisotropyMap,Ct=ht&&!!b.clearcoatMap,W=ht&&!!b.clearcoatNormalMap,$=ht&&!!b.clearcoatRoughnessMap,V=yt&&!!b.iridescenceMap,dt=yt&&!!b.iridescenceThicknessMap,Dt=rt&&!!b.sheenColorMap,Ut=rt&&!!b.sheenRoughnessMap,At=!!b.specularMap,Et=!!b.specularColorMap,Wt=!!b.specularIntensityMap,Vt=pt&&!!b.transmissionMap,O=pt&&!!b.thicknessMap,U=!!b.gradientMap,z=!!b.alphaMap,R=b.alphaTest>0,K=!!b.alphaHash,Z=!!b.extensions,_t=!!G.attributes.uv1,Rt=!!G.attributes.uv2,Yt=!!G.attributes.uv3;let Qt=hs;return b.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Qt=n.toneMapping),{isWebGL2:h,shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:ot,defines:b.defines,customVertexShaderID:Mt,customFragmentShaderID:vt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Pt,instancing:Ot,instancingColor:Ot&&j.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:qi,map:Nt,matcap:Ft,envMap:k,envMapMode:k&&Y.mapping,envMapCubeUVHeight:q,aoMap:bt,lightMap:st,bumpMap:gt,normalMap:D,displacementMap:u&&ut,emissiveMap:ct,normalMapObjectSpace:D&&b.normalMapType===Zp,normalMapTangentSpace:D&&b.normalMapType===Cd,metalnessMap:L,roughnessMap:w,anisotropy:H,anisotropyMap:St,clearcoat:ht,clearcoatMap:Ct,clearcoatNormalMap:W,clearcoatRoughnessMap:$,iridescence:yt,iridescenceMap:V,iridescenceThicknessMap:dt,sheen:rt,sheenColorMap:Dt,sheenRoughnessMap:Ut,specularMap:At,specularColorMap:Et,specularIntensityMap:Wt,transmission:pt,transmissionMap:Vt,thicknessMap:O,gradientMap:U,opaque:b.transparent===!1&&b.blending===Is,alphaMap:z,alphaTest:R,alphaHash:K,combine:b.combine,mapUv:Nt&&x(b.map.channel),aoMapUv:bt&&x(b.aoMap.channel),lightMapUv:st&&x(b.lightMap.channel),bumpMapUv:gt&&x(b.bumpMap.channel),normalMapUv:D&&x(b.normalMap.channel),displacementMapUv:ut&&x(b.displacementMap.channel),emissiveMapUv:ct&&x(b.emissiveMap.channel),metalnessMapUv:L&&x(b.metalnessMap.channel),roughnessMapUv:w&&x(b.roughnessMap.channel),anisotropyMapUv:St&&x(b.anisotropyMap.channel),clearcoatMapUv:Ct&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:W&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(b.sheenRoughnessMap.channel),specularMapUv:At&&x(b.specularMap.channel),specularColorMapUv:Et&&x(b.specularColorMap.channel),specularIntensityMapUv:Wt&&x(b.specularIntensityMap.channel),transmissionMapUv:Vt&&x(b.transmissionMap.channel),thicknessMapUv:O&&x(b.thicknessMap.channel),alphaMapUv:z&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(D||H),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:_t,vertexUv2s:Rt,vertexUv3s:Yt,pointsUvs:j.isPoints===!0&&!!G.attributes.uv&&(Nt||z),fog:!!P,useFog:b.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:j.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:ft,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Nt&&b.map.isVideoTexture===!0&&Ue.getTransfer(b.map.colorSpace)===Ye,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Z&&b.extensions.derivatives===!0,extensionFragDepth:Z&&b.extensions.fragDepth===!0,extensionDrawBuffers:Z&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Z&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Z&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)E.push(I),E.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(E,b),M(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function v(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function M(b,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function y(b){const E=g[b.type];let I;if(E){const F=Ei[E];I=Gs.clone(F.uniforms)}else I=b.uniforms;return I}function S(b,E){let I;for(let F=0,j=c.length;F<j;F++){const P=c[F];if(P.cacheKey===E){I=P,++I.usedTimes;break}}return I===void 0&&(I=new YM(n,E,b,r),c.push(I)),I}function _(b){if(--b.usedTimes===0){const E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function T(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:A}}function JM(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function $M(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){const p=o(f,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,x,m){const p=o(f,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||$M),i.length>1&&i.sort(u||nf),s.length>1&&s.sort(u||nf)}function h(){for(let f=t,u=n.length;f<u;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function t2(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new sf,n.set(i,[o])):s>=r.length?(o=new sf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function e2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new te};break;case"SpotLight":e={position:new N,direction:new N,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function n2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let i2=0;function s2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function r2(n,t){const e=new e2,i=n2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);const r=new N,o=new _e,a=new _e;function l(h,f){let u=0,d=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let x=0,m=0,p=0,v=0,M=0,y=0,S=0,_=0,T=0,A=0,b=0;h.sort(s2);const E=f===!0?Math.PI:1;for(let F=0,j=h.length;F<j;F++){const P=h[F],G=P.color,B=P.intensity,Y=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=G.r*B*E,d+=G.g*B*E,g+=G.b*B*E;else if(P.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(P.sh.coefficients[J],B);b++}else if(P.isDirectionalLight){const J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){const tt=P.shadow,mt=i.get(P);mt.shadowBias=tt.bias,mt.shadowNormalBias=tt.normalBias,mt.shadowRadius=tt.radius,mt.shadowMapSize=tt.mapSize,s.directionalShadow[x]=mt,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=P.shadow.matrix,y++}s.directional[x]=J,x++}else if(P.isSpotLight){const J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(G).multiplyScalar(B*E),J.distance=Y,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,s.spot[p]=J;const tt=P.shadow;if(P.map&&(s.spotLightMap[T]=P.map,T++,tt.updateMatrices(P),P.castShadow&&A++),s.spotLightMatrix[p]=tt.matrix,P.castShadow){const mt=i.get(P);mt.shadowBias=tt.bias,mt.shadowNormalBias=tt.normalBias,mt.shadowRadius=tt.radius,mt.shadowMapSize=tt.mapSize,s.spotShadow[p]=mt,s.spotShadowMap[p]=q,_++}p++}else if(P.isRectAreaLight){const J=e.get(P);J.color.copy(G).multiplyScalar(B),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),s.rectArea[v]=J,v++}else if(P.isPointLight){const J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity*E),J.distance=P.distance,J.decay=P.decay,P.castShadow){const tt=P.shadow,mt=i.get(P);mt.shadowBias=tt.bias,mt.shadowNormalBias=tt.normalBias,mt.shadowRadius=tt.radius,mt.shadowMapSize=tt.mapSize,mt.shadowCameraNear=tt.camera.near,mt.shadowCameraFar=tt.camera.far,s.pointShadow[m]=mt,s.pointShadowMap[m]=q,s.pointShadowMatrix[m]=P.shadow.matrix,S++}s.point[m]=J,m++}else if(P.isHemisphereLight){const J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(B*E),J.groundColor.copy(P.groundColor).multiplyScalar(B*E),s.hemi[M]=J,M++}}v>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_FLOAT_1,s.rectAreaLTC2=kt.LTC_FLOAT_2):(s.rectAreaLTC1=kt.LTC_HALF_1,s.rectAreaLTC2=kt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_FLOAT_1,s.rectAreaLTC2=kt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=kt.LTC_HALF_1,s.rectAreaLTC2=kt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=d,s.ambient[2]=g;const I=s.hash;(I.directionalLength!==x||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==v||I.hemiLength!==M||I.numDirectionalShadows!==y||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=M,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=_,s.spotShadowMap.length=_,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=_+T-A,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=b,I.directionalLength=x,I.pointLength=m,I.spotLength=p,I.rectAreaLength=v,I.hemiLength=M,I.numDirectionalShadows=y,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=b,s.version=i2++)}function c(h,f){let u=0,d=0,g=0,x=0,m=0;const p=f.matrixWorldInverse;for(let v=0,M=h.length;v<M;v++){const y=h[v];if(y.isDirectionalLight){const S=s.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),u++}else if(y.isSpotLight){const S=s.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const S=s.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const S=s.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const S=s.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function rf(n,t){const e=new r2(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function o2(n,t){let e=new WeakMap;function i(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new rf(n,t),e.set(r,[l])):o>=a.length?(l=new rf(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}class a2 extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l2 extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h2=`uniform sampler2D shadow_pass;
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
}`;function u2(n,t,e){let i=new $c;const s=new Tt,r=new Tt,o=new Ze,a=new a2({depthPacking:Yp}),l=new l2,c={},h=e.maxTextureSize,f={[ps]:_n,[_n]:ps,[Ke]:Ke},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:c2,fragmentShader:h2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ht(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dd;let p=this.type;this.render=function(_,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Zi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const j=p!==Bi&&this.type===Bi,P=p===Bi&&this.type!==Bi;for(let G=0,B=_.length;G<B;G++){const Y=_[G],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const J=q.getFrameExtents();if(s.multiply(J),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,q.mapSize.y=r.y)),q.map===null||j===!0||P===!0){const mt=this.type!==Bi?{minFilter:wn,magFilter:wn}:{};q.map!==null&&q.map.dispose(),q.map=new Xn(s.x,s.y,mt),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();const tt=q.getViewportCount();for(let mt=0;mt<tt;mt++){const ft=q.getViewport(mt);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),F.viewport(o),q.updateMatrices(Y,mt),i=q.getFrustum(),y(T,A,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===Bi&&v(q,A),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,E,I)};function v(_,T){const A=t.update(x);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Xn(s.x,s.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(T,null,A,u,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(T,null,A,d,x,null)}function M(_,T,A,b){let E=null;const I=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)E=I;else if(E=A.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=E.uuid,j=T.uuid;let P=c[F];P===void 0&&(P={},c[F]=P);let G=P[j];G===void 0&&(G=E.clone(),P[j]=G,T.addEventListener("dispose",S)),E=G}if(E.visible=T.visible,E.wireframe=T.wireframe,b===Bi?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:f[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=n.properties.get(E);F.light=A}return E}function y(_,T,A,b,E){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===Bi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);const j=t.update(_),P=_.material;if(Array.isArray(P)){const G=j.groups;for(let B=0,Y=G.length;B<Y;B++){const q=G[B],J=P[q.materialIndex];if(J&&J.visible){const tt=M(_,J,b,E);_.onBeforeShadow(n,_,T,A,j,tt,q),n.renderBufferDirect(A,null,j,tt,_,q),_.onAfterShadow(n,_,T,A,j,tt,q)}}}else if(P.visible){const G=M(_,P,b,E);_.onBeforeShadow(n,_,T,A,j,G,null),n.renderBufferDirect(A,null,j,G,_,null),_.onAfterShadow(n,_,T,A,j,G,null)}}const F=_.children;for(let j=0,P=F.length;j<P;j++)y(F[j],T,A,b,E)}function S(_){_.target.removeEventListener("dispose",S);for(const A in c){const b=c[A],E=_.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function f2(n,t,e){const i=e.isWebGL2;function s(){let R=!1;const K=new Ze;let Z=null;const _t=new Ze(0,0,0,0);return{setMask:function(Rt){Z!==Rt&&!R&&(n.colorMask(Rt,Rt,Rt,Rt),Z=Rt)},setLocked:function(Rt){R=Rt},setClear:function(Rt,Yt,Qt,de,ee){ee===!0&&(Rt*=de,Yt*=de,Qt*=de),K.set(Rt,Yt,Qt,de),_t.equals(K)===!1&&(n.clearColor(Rt,Yt,Qt,de),_t.copy(K))},reset:function(){R=!1,Z=null,_t.set(-1,0,0,0)}}}function r(){let R=!1,K=null,Z=null,_t=null;return{setTest:function(Rt){Rt?Pt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(Rt){K!==Rt&&!R&&(n.depthMask(Rt),K=Rt)},setFunc:function(Rt){if(Z!==Rt){switch(Rt){case Lp:n.depthFunc(n.NEVER);break;case Ap:n.depthFunc(n.ALWAYS);break;case Cp:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case Rp:n.depthFunc(n.EQUAL);break;case Pp:n.depthFunc(n.GEQUAL);break;case Ip:n.depthFunc(n.GREATER);break;case Np:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=Rt}},setLocked:function(Rt){R=Rt},setClear:function(Rt){_t!==Rt&&(n.clearDepth(Rt),_t=Rt)},reset:function(){R=!1,K=null,Z=null,_t=null}}}function o(){let R=!1,K=null,Z=null,_t=null,Rt=null,Yt=null,Qt=null,de=null,ee=null;return{setTest:function(ne){R||(ne?Pt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(ne){K!==ne&&!R&&(n.stencilMask(ne),K=ne)},setFunc:function(ne,Ae,Lt){(Z!==ne||_t!==Ae||Rt!==Lt)&&(n.stencilFunc(ne,Ae,Lt),Z=ne,_t=Ae,Rt=Lt)},setOp:function(ne,Ae,Lt){(Yt!==ne||Qt!==Ae||de!==Lt)&&(n.stencilOp(ne,Ae,Lt),Yt=ne,Qt=Ae,de=Lt)},setLocked:function(ne){R=ne},setClear:function(ne){ee!==ne&&(n.clearStencil(ne),ee=ne)},reset:function(){R=!1,K=null,Z=null,_t=null,Rt=null,Yt=null,Qt=null,de=null,ee=null}}}const a=new s,l=new r,c=new o,h=new WeakMap,f=new WeakMap;let u={},d={},g=new WeakMap,x=[],m=null,p=!1,v=null,M=null,y=null,S=null,_=null,T=null,A=null,b=new te(0,0,0),E=0,I=!1,F=null,j=null,P=null,G=null,B=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=J>=1):tt.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=J>=2);let mt=null,ft={};const nt=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),Mt=new Ze().fromArray(nt),vt=new Ze().fromArray(ot);function It(R,K,Z,_t){const Rt=new Uint8Array(4),Yt=n.createTexture();n.bindTexture(R,Yt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<Z;Qt++)i&&(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)?n.texImage3D(K,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(K+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Yt}const Ot={};Ot[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ot[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Pt(n.DEPTH_TEST),l.setFunc(Na),ct(!1),L(Wh),Pt(n.CULL_FACE),D(Zi);function Pt(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function Nt(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Ft(R,K){return d[R]!==K?(n.bindFramebuffer(R,K),d[R]=K,i&&(R===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=K),R===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=K)),!0):!1}function k(R,K){let Z=x,_t=!1;if(R)if(Z=g.get(K),Z===void 0&&(Z=[],g.set(K,Z)),R.isWebGLMultipleRenderTargets){const Rt=R.texture;if(Z.length!==Rt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Yt=0,Qt=Rt.length;Yt<Qt;Yt++)Z[Yt]=n.COLOR_ATTACHMENT0+Yt;Z.length=Rt.length,_t=!0}}else Z[0]!==n.COLOR_ATTACHMENT0&&(Z[0]=n.COLOR_ATTACHMENT0,_t=!0);else Z[0]!==n.BACK&&(Z[0]=n.BACK,_t=!0);_t&&(e.isWebGL2?n.drawBuffers(Z):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z))}function bt(R){return m!==R?(n.useProgram(R),m=R,!0):!1}const st={[Ls]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};if(i)st[Xh]=n.MIN,st[jh]=n.MAX;else{const R=t.get("EXT_blend_minmax");R!==null&&(st[Xh]=R.MIN_EXT,st[jh]=R.MAX_EXT)}const gt={[pp]:n.ZERO,[mp]:n.ONE,[gp]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[yp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[yc]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[vp]:n.ONE_MINUS_DST_ALPHA,[bp]:n.CONSTANT_COLOR,[Tp]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[Ep]:n.ONE_MINUS_CONSTANT_ALPHA};function D(R,K,Z,_t,Rt,Yt,Qt,de,ee,ne){if(R===Zi){p===!0&&(Nt(n.BLEND),p=!1);return}if(p===!1&&(Pt(n.BLEND),p=!0),R!==up){if(R!==v||ne!==I){if((M!==Ls||_!==Ls)&&(n.blendEquation(n.FUNC_ADD),M=Ls,_=Ls),ne)switch(R){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ks:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ks:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}y=null,S=null,T=null,A=null,b.set(0,0,0),E=0,v=R,I=ne}return}Rt=Rt||K,Yt=Yt||Z,Qt=Qt||_t,(K!==M||Rt!==_)&&(n.blendEquationSeparate(st[K],st[Rt]),M=K,_=Rt),(Z!==y||_t!==S||Yt!==T||Qt!==A)&&(n.blendFuncSeparate(gt[Z],gt[_t],gt[Yt],gt[Qt]),y=Z,S=_t,T=Yt,A=Qt),(de.equals(b)===!1||ee!==E)&&(n.blendColor(de.r,de.g,de.b,ee),b.copy(de),E=ee),v=R,I=!1}function ut(R,K){R.side===Ke?Nt(n.CULL_FACE):Pt(n.CULL_FACE);let Z=R.side===_n;K&&(Z=!Z),ct(Z),R.blending===Is&&R.transparent===!1?D(Zi):D(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),l.setFunc(R.depthFunc),l.setTest(R.depthTest),l.setMask(R.depthWrite),a.setMask(R.colorWrite);const _t=R.stencilWrite;c.setTest(_t),_t&&(c.setMask(R.stencilWriteMask),c.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),c.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),H(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Pt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(R){F!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),F=R)}function L(R){R!==cp?(Pt(n.CULL_FACE),R!==j&&(R===Wh?n.cullFace(n.BACK):R===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),j=R}function w(R){R!==P&&(q&&n.lineWidth(R),P=R)}function H(R,K,Z){R?(Pt(n.POLYGON_OFFSET_FILL),(G!==K||B!==Z)&&(n.polygonOffset(K,Z),G=K,B=Z)):Nt(n.POLYGON_OFFSET_FILL)}function ht(R){R?Pt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function yt(R){R===void 0&&(R=n.TEXTURE0+Y-1),mt!==R&&(n.activeTexture(R),mt=R)}function rt(R,K,Z){Z===void 0&&(mt===null?Z=n.TEXTURE0+Y-1:Z=mt);let _t=ft[Z];_t===void 0&&(_t={type:void 0,texture:void 0},ft[Z]=_t),(_t.type!==R||_t.texture!==K)&&(mt!==Z&&(n.activeTexture(Z),mt=Z),n.bindTexture(R,K||Ot[R]),_t.type=R,_t.texture=K)}function pt(){const R=ft[mt];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function St(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function V(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Dt(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ut(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Wt(R){Mt.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Mt.copy(R))}function Vt(R){vt.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),vt.copy(R))}function O(R,K){let Z=f.get(K);Z===void 0&&(Z=new WeakMap,f.set(K,Z));let _t=Z.get(R);_t===void 0&&(_t=n.getUniformBlockIndex(K,R.name),Z.set(R,_t))}function U(R,K){const _t=f.get(K).get(R);h.get(K)!==_t&&(n.uniformBlockBinding(K,_t,R.__bindingPointIndex),h.set(K,_t))}function z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},mt=null,ft={},d={},g=new WeakMap,x=[],m=null,p=!1,v=null,M=null,y=null,S=null,_=null,T=null,A=null,b=new te(0,0,0),E=0,I=!1,F=null,j=null,P=null,G=null,B=null,Mt.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Pt,disable:Nt,bindFramebuffer:Ft,drawBuffers:k,useProgram:bt,setBlending:D,setMaterial:ut,setFlipSided:ct,setCullFace:L,setLineWidth:w,setPolygonOffset:H,setScissorTest:ht,activeTexture:yt,bindTexture:rt,unbindTexture:pt,compressedTexImage2D:St,compressedTexImage3D:Ct,texImage2D:At,texImage3D:Et,updateUBOMapping:O,uniformBlockBinding:U,texStorage2D:Dt,texStorage3D:Ut,texSubImage2D:W,texSubImage3D:$,compressedTexSubImage2D:V,compressedTexSubImage3D:dt,scissor:Wt,viewport:Vt,reset:z}}function d2(n,t,e,i,s,r,o){const a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return d?new OffscreenCanvas(L,w):ka("canvas")}function x(L,w,H,ht){let yt=1;if((L.width>ht||L.height>ht)&&(yt=ht/Math.max(L.width,L.height)),yt<1||w===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const rt=w?za:Math.floor,pt=rt(yt*L.width),St=rt(yt*L.height);f===void 0&&(f=g(pt,St));const Ct=H?g(pt,St):f;return Ct.width=pt,Ct.height=St,Ct.getContext("2d").drawImage(L,0,0,pt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+pt+"x"+St+")."),Ct}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function m(L){return Ec(L.width)&&Ec(L.height)}function p(L){return a?!1:L.wrapS!==hi||L.wrapT!==hi||L.minFilter!==wn&&L.minFilter!==Jn}function v(L,w){return L.generateMipmaps&&w&&L.minFilter!==wn&&L.minFilter!==Jn}function M(L){n.generateMipmap(L)}function y(L,w,H,ht,yt=!1){if(a===!1)return w;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let rt=w;if(w===n.RED&&(H===n.FLOAT&&(rt=n.R32F),H===n.HALF_FLOAT&&(rt=n.R16F),H===n.UNSIGNED_BYTE&&(rt=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(rt=n.R8UI),H===n.UNSIGNED_SHORT&&(rt=n.R16UI),H===n.UNSIGNED_INT&&(rt=n.R32UI),H===n.BYTE&&(rt=n.R8I),H===n.SHORT&&(rt=n.R16I),H===n.INT&&(rt=n.R32I)),w===n.RG&&(H===n.FLOAT&&(rt=n.RG32F),H===n.HALF_FLOAT&&(rt=n.RG16F),H===n.UNSIGNED_BYTE&&(rt=n.RG8)),w===n.RGBA){const pt=yt?Da:Ue.getTransfer(ht);H===n.FLOAT&&(rt=n.RGBA32F),H===n.HALF_FLOAT&&(rt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(rt=pt===Ye?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function S(L,w,H){return v(L,H)===!0||L.isFramebufferTexture&&L.minFilter!==wn&&L.minFilter!==Jn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function _(L){return L===wn||L===Yh||L===bl?n.NEAREST:n.LINEAR}function T(L){const w=L.target;w.removeEventListener("dispose",T),b(w),w.isVideoTexture&&h.delete(w)}function A(L){const w=L.target;w.removeEventListener("dispose",A),I(w)}function b(L){const w=i.get(L);if(w.__webglInit===void 0)return;const H=L.source,ht=u.get(H);if(ht){const yt=ht[w.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&E(L),Object.keys(ht).length===0&&u.delete(H)}i.remove(L)}function E(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const H=L.source,ht=u.get(H);delete ht[w.__cacheKey],o.memory.textures--}function I(L){const w=L.texture,H=i.get(L),ht=i.get(w);if(ht.__webglTexture!==void 0&&(n.deleteTexture(ht.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(H.__webglFramebuffer[yt]))for(let rt=0;rt<H.__webglFramebuffer[yt].length;rt++)n.deleteFramebuffer(H.__webglFramebuffer[yt][rt]);else n.deleteFramebuffer(H.__webglFramebuffer[yt]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[yt])}else{if(Array.isArray(H.__webglFramebuffer))for(let yt=0;yt<H.__webglFramebuffer.length;yt++)n.deleteFramebuffer(H.__webglFramebuffer[yt]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let yt=0;yt<H.__webglColorRenderbuffer.length;yt++)H.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[yt]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let yt=0,rt=w.length;yt<rt;yt++){const pt=i.get(w[yt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(w[yt])}i.remove(w),i.remove(L)}let F=0;function j(){F=0}function P(){const L=F;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function G(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function B(L,w){const H=i.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(H,L,w);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function Y(L,w){const H=i.get(L);if(L.version>0&&H.__version!==L.version){Mt(H,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function q(L,w){const H=i.get(L);if(L.version>0&&H.__version!==L.version){Mt(H,L,w);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function J(L,w){const H=i.get(L);if(L.version>0&&H.__version!==L.version){vt(H,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}const tt={[yo]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},mt={[wn]:n.NEAREST,[Yh]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Fp]:n.LINEAR_MIPMAP_NEAREST,[So]:n.LINEAR_MIPMAP_LINEAR},ft={[Kp]:n.NEVER,[em]:n.ALWAYS,[qp]:n.LESS,[Rd]:n.LEQUAL,[Qp]:n.EQUAL,[tm]:n.GEQUAL,[Jp]:n.GREATER,[$p]:n.NOTEQUAL};function nt(L,w,H){if(H?(n.texParameteri(L,n.TEXTURE_WRAP_S,tt[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,tt[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,tt[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,mt[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,mt[w.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==hi||w.wrapT!==hi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,_(w.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,_(w.minFilter)),w.minFilter!==wn&&w.minFilter!==Jn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ht=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===wn||w.minFilter!==bl&&w.minFilter!==So||w.type===ls&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===fi&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(L,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function ot(L,w){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));const ht=w.source;let yt=u.get(ht);yt===void 0&&(yt={},u.set(ht,yt));const rt=G(w);if(rt!==L.__cacheKey){yt[rt]===void 0&&(yt[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),yt[rt].usedTimes++;const pt=yt[L.__cacheKey];pt!==void 0&&(yt[L.__cacheKey].usedTimes--,pt.usedTimes===0&&E(w)),L.__cacheKey=rt,L.__webglTexture=yt[rt].texture}return H}function Mt(L,w,H){let ht=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=n.TEXTURE_3D);const yt=ot(L,w),rt=w.source;e.bindTexture(ht,L.__webglTexture,n.TEXTURE0+H);const pt=i.get(rt);if(rt.version!==pt.__version||yt===!0){e.activeTexture(n.TEXTURE0+H);const St=Ue.getPrimaries(Ue.workingColorSpace),Ct=w.colorSpace===Hn?null:Ue.getPrimaries(w.colorSpace),W=w.colorSpace===Hn||St===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);const $=p(w)&&m(w.image)===!1;let V=x(w.image,$,!1,s.maxTextureSize);V=ct(w,V);const dt=m(V)||a,Dt=r.convert(w.format,w.colorSpace);let Ut=r.convert(w.type),At=y(w.internalFormat,Dt,Ut,w.colorSpace,w.isVideoTexture);nt(ht,w,dt);let Et;const Wt=w.mipmaps,Vt=a&&w.isVideoTexture!==!0&&At!==Ld,O=pt.__version===void 0||yt===!0,U=S(w,V,dt);if(w.isDepthTexture)At=n.DEPTH_COMPONENT,a?w.type===ls?At=n.DEPTH_COMPONENT32F:w.type===as?At=n.DEPTH_COMPONENT24:w.type===Ns?At=n.DEPTH24_STENCIL8:At=n.DEPTH_COMPONENT16:w.type===ls&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Ds&&At===n.DEPTH_COMPONENT&&w.type!==Kc&&w.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=as,Ut=r.convert(w.type)),w.format===Fr&&At===n.DEPTH_COMPONENT&&(At=n.DEPTH_STENCIL,w.type!==Ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Ns,Ut=r.convert(w.type))),O&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,At,V.width,V.height):e.texImage2D(n.TEXTURE_2D,0,At,V.width,V.height,0,Dt,Ut,null));else if(w.isDataTexture)if(Wt.length>0&&dt){Vt&&O&&e.texStorage2D(n.TEXTURE_2D,U,At,Wt[0].width,Wt[0].height);for(let z=0,R=Wt.length;z<R;z++)Et=Wt[z],Vt?e.texSubImage2D(n.TEXTURE_2D,z,0,0,Et.width,Et.height,Dt,Ut,Et.data):e.texImage2D(n.TEXTURE_2D,z,At,Et.width,Et.height,0,Dt,Ut,Et.data);w.generateMipmaps=!1}else Vt?(O&&e.texStorage2D(n.TEXTURE_2D,U,At,V.width,V.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,Dt,Ut,V.data)):e.texImage2D(n.TEXTURE_2D,0,At,V.width,V.height,0,Dt,Ut,V.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Vt&&O&&e.texStorage3D(n.TEXTURE_2D_ARRAY,U,At,Wt[0].width,Wt[0].height,V.depth);for(let z=0,R=Wt.length;z<R;z++)Et=Wt[z],w.format!==ui?Dt!==null?Vt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,Et.width,Et.height,V.depth,Dt,Et.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,At,Et.width,Et.height,V.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,Et.width,Et.height,V.depth,Dt,Ut,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,z,At,Et.width,Et.height,V.depth,0,Dt,Ut,Et.data)}else{Vt&&O&&e.texStorage2D(n.TEXTURE_2D,U,At,Wt[0].width,Wt[0].height);for(let z=0,R=Wt.length;z<R;z++)Et=Wt[z],w.format!==ui?Dt!==null?Vt?e.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,Et.width,Et.height,Dt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,z,At,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage2D(n.TEXTURE_2D,z,0,0,Et.width,Et.height,Dt,Ut,Et.data):e.texImage2D(n.TEXTURE_2D,z,At,Et.width,Et.height,0,Dt,Ut,Et.data)}else if(w.isDataArrayTexture)Vt?(O&&e.texStorage3D(n.TEXTURE_2D_ARRAY,U,At,V.width,V.height,V.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,Dt,Ut,V.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,V.width,V.height,V.depth,0,Dt,Ut,V.data);else if(w.isData3DTexture)Vt?(O&&e.texStorage3D(n.TEXTURE_3D,U,At,V.width,V.height,V.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,Dt,Ut,V.data)):e.texImage3D(n.TEXTURE_3D,0,At,V.width,V.height,V.depth,0,Dt,Ut,V.data);else if(w.isFramebufferTexture){if(O)if(Vt)e.texStorage2D(n.TEXTURE_2D,U,At,V.width,V.height);else{let z=V.width,R=V.height;for(let K=0;K<U;K++)e.texImage2D(n.TEXTURE_2D,K,At,z,R,0,Dt,Ut,null),z>>=1,R>>=1}}else if(Wt.length>0&&dt){Vt&&O&&e.texStorage2D(n.TEXTURE_2D,U,At,Wt[0].width,Wt[0].height);for(let z=0,R=Wt.length;z<R;z++)Et=Wt[z],Vt?e.texSubImage2D(n.TEXTURE_2D,z,0,0,Dt,Ut,Et):e.texImage2D(n.TEXTURE_2D,z,At,Dt,Ut,Et);w.generateMipmaps=!1}else Vt?(O&&e.texStorage2D(n.TEXTURE_2D,U,At,V.width,V.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,Ut,V)):e.texImage2D(n.TEXTURE_2D,0,At,Dt,Ut,V);v(w,dt)&&M(ht),pt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function vt(L,w,H){if(w.image.length!==6)return;const ht=ot(L,w),yt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);const rt=i.get(yt);if(yt.version!==rt.__version||ht===!0){e.activeTexture(n.TEXTURE0+H);const pt=Ue.getPrimaries(Ue.workingColorSpace),St=w.colorSpace===Hn?null:Ue.getPrimaries(w.colorSpace),Ct=w.colorSpace===Hn||pt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const W=w.isCompressedTexture||w.image[0].isCompressedTexture,$=w.image[0]&&w.image[0].isDataTexture,V=[];for(let z=0;z<6;z++)!W&&!$?V[z]=x(w.image[z],!1,!0,s.maxCubemapSize):V[z]=$?w.image[z].image:w.image[z],V[z]=ct(w,V[z]);const dt=V[0],Dt=m(dt)||a,Ut=r.convert(w.format,w.colorSpace),At=r.convert(w.type),Et=y(w.internalFormat,Ut,At,w.colorSpace),Wt=a&&w.isVideoTexture!==!0,Vt=rt.__version===void 0||ht===!0;let O=S(w,dt,Dt);nt(n.TEXTURE_CUBE_MAP,w,Dt);let U;if(W){Wt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,O,Et,dt.width,dt.height);for(let z=0;z<6;z++){U=V[z].mipmaps;for(let R=0;R<U.length;R++){const K=U[R];w.format!==ui?Ut!==null?Wt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R,0,0,K.width,K.height,Ut,K.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R,Et,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R,0,0,K.width,K.height,Ut,At,K.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R,Et,K.width,K.height,0,Ut,At,K.data)}}}else{U=w.mipmaps,Wt&&Vt&&(U.length>0&&O++,e.texStorage2D(n.TEXTURE_CUBE_MAP,O,Et,V[0].width,V[0].height));for(let z=0;z<6;z++)if($){Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,V[z].width,V[z].height,Ut,At,V[z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Et,V[z].width,V[z].height,0,Ut,At,V[z].data);for(let R=0;R<U.length;R++){const Z=U[R].image[z].image;Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R+1,0,0,Z.width,Z.height,Ut,At,Z.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R+1,Et,Z.width,Z.height,0,Ut,At,Z.data)}}else{Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Ut,At,V[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Et,Ut,At,V[z]);for(let R=0;R<U.length;R++){const K=U[R];Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R+1,0,0,Ut,At,K.image[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,R+1,Et,Ut,At,K.image[z])}}}v(w,Dt)&&M(n.TEXTURE_CUBE_MAP),rt.__version=yt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function It(L,w,H,ht,yt,rt){const pt=r.convert(H.format,H.colorSpace),St=r.convert(H.type),Ct=y(H.internalFormat,pt,St,H.colorSpace);if(!i.get(w).__hasExternalTextures){const $=Math.max(1,w.width>>rt),V=Math.max(1,w.height>>rt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,rt,Ct,$,V,w.depth,0,pt,St,null):e.texImage2D(yt,rt,Ct,$,V,0,pt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),D(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,yt,i.get(H).__webglTexture,0,gt(w)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,yt,i.get(H).__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(L,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer&&!w.stencilBuffer){let ht=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||D(w)){const yt=w.depthTexture;yt&&yt.isDepthTexture&&(yt.type===ls?ht=n.DEPTH_COMPONENT32F:yt.type===as&&(ht=n.DEPTH_COMPONENT24));const rt=gt(w);D(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,ht,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,ht,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,ht,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(w.depthBuffer&&w.stencilBuffer){const ht=gt(w);H&&D(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,n.DEPTH24_STENCIL8,w.width,w.height):D(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{const ht=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let yt=0;yt<ht.length;yt++){const rt=ht[yt],pt=r.convert(rt.format,rt.colorSpace),St=r.convert(rt.type),Ct=y(rt.internalFormat,pt,St,rt.colorSpace),W=gt(w);H&&D(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,Ct,w.width,w.height):D(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,Ct,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const ht=i.get(w.depthTexture).__webglTexture,yt=gt(w);if(w.depthTexture.format===Ds)D(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(w.depthTexture.format===Fr)D(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Nt(L){const w=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Pt(w.__webglFramebuffer,L)}else if(H){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]=n.createRenderbuffer(),Ot(w.__webglDepthbuffer[ht],L,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),Ot(w.__webglDepthbuffer,L,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(L,w,H){const ht=i.get(L);w!==void 0&&It(ht.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Nt(L)}function k(L){const w=L.texture,H=i.get(L),ht=i.get(w);L.addEventListener("dispose",A),L.isWebGLMultipleRenderTargets!==!0&&(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=w.version,o.memory.textures++);const yt=L.isWebGLCubeRenderTarget===!0,rt=L.isWebGLMultipleRenderTargets===!0,pt=m(L)||a;if(yt){H.__webglFramebuffer=[];for(let St=0;St<6;St++)if(a&&w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[St]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)H.__webglFramebuffer[St][Ct]=n.createFramebuffer()}else H.__webglFramebuffer[St]=n.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let St=0;St<w.mipmaps.length;St++)H.__webglFramebuffer[St]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(rt)if(s.drawBuffers){const St=L.texture;for(let Ct=0,W=St.length;Ct<W;Ct++){const $=i.get(St[Ct]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&D(L)===!1){const St=rt?w:[w];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ct=0;Ct<St.length;Ct++){const W=St[Ct];H.__webglColorRenderbuffer[Ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Ct]);const $=r.convert(W.format,W.colorSpace),V=r.convert(W.type),dt=y(W.internalFormat,$,V,W.colorSpace,L.isXRRenderTarget===!0),Dt=gt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,dt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,H.__webglColorRenderbuffer[Ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),nt(n.TEXTURE_CUBE_MAP,w,pt);for(let St=0;St<6;St++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)It(H.__webglFramebuffer[St][Ct],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ct);else It(H.__webglFramebuffer[St],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);v(w,pt)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){const St=L.texture;for(let Ct=0,W=St.length;Ct<W;Ct++){const $=St[Ct],V=i.get($);e.bindTexture(n.TEXTURE_2D,V.__webglTexture),nt(n.TEXTURE_2D,$,pt),It(H.__webglFramebuffer,L,$,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,0),v($,pt)&&M(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?St=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,ht.__webglTexture),nt(St,w,pt),a&&w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)It(H.__webglFramebuffer[Ct],L,w,n.COLOR_ATTACHMENT0,St,Ct);else It(H.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,St,0);v(w,pt)&&M(St),e.unbindTexture()}L.depthBuffer&&Nt(L)}function bt(L){const w=m(L)||a,H=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ht=0,yt=H.length;ht<yt;ht++){const rt=H[ht];if(v(rt,w)){const pt=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,St=i.get(rt).__webglTexture;e.bindTexture(pt,St),M(pt),e.unbindTexture()}}}function st(L){if(a&&L.samples>0&&D(L)===!1){const w=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],H=L.width,ht=L.height;let yt=n.COLOR_BUFFER_BIT;const rt=[],pt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(L),Ct=L.isWebGLMultipleRenderTargets===!0;if(Ct)for(let W=0;W<w.length;W++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let W=0;W<w.length;W++){rt.push(n.COLOR_ATTACHMENT0+W),L.depthBuffer&&rt.push(pt);const $=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if($===!1&&(L.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),Ct&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[W]),$===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[pt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[pt])),Ct){const V=i.get(w[W]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,H,ht,0,0,H,ht,yt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct)for(let W=0;W<w.length;W++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,St.__webglColorRenderbuffer[W]);const $=i.get(w[W]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,$,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}}function gt(L){return Math.min(s.maxSamples,L.samples)}function D(L){const w=i.get(L);return a&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function ct(L,w){const H=L.colorSpace,ht=L.format,yt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===wc||H!==qi&&H!==Hn&&(Ue.getTransfer(H)===Ye?a===!1?t.has("EXT_sRGB")===!0&&ht===ui?(L.format=wc,L.minFilter=Jn,L.generateMipmaps=!1):w=Id.sRGBToLinear(w):(ht!==ui||yt!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}this.allocateTextureUnit=P,this.resetTextureUnits=j,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=J,this.rebindTextures=Ft,this.setupRenderTarget=k,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=D}function p2(n,t,e){const i=e.isWebGL2;function s(r,o=Hn){let a;const l=Ue.getTransfer(o);if(r===us)return n.UNSIGNED_BYTE;if(r===_d)return n.UNSIGNED_SHORT_4_4_4_4;if(r===bd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===zp)return n.BYTE;if(r===kp)return n.SHORT;if(r===Kc)return n.UNSIGNED_SHORT;if(r===Sd)return n.INT;if(r===as)return n.UNSIGNED_INT;if(r===ls)return n.FLOAT;if(r===fi)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Gp)return n.ALPHA;if(r===ui)return n.RGBA;if(r===Bp)return n.LUMINANCE;if(r===Wp)return n.LUMINANCE_ALPHA;if(r===Ds)return n.DEPTH_COMPONENT;if(r===Fr)return n.DEPTH_STENCIL;if(r===wc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Hp)return n.RED;if(r===Td)return n.RED_INTEGER;if(r===Vp)return n.RG;if(r===wd)return n.RG_INTEGER;if(r===Ed)return n.RGBA_INTEGER;if(r===Tl||r===wl||r===El||r===Ll)if(l===Ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Tl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===El)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ll)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Tl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===El)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ll)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Zh||r===Kh||r===qh||r===Qh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Zh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Kh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===qh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ld)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Jh||r===$h)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Jh)return l===Ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===$h)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===tu||r===eu||r===nu||r===iu||r===su||r===ru||r===ou||r===au||r===lu||r===cu||r===hu||r===uu||r===fu||r===du)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===tu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===eu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===nu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===iu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===su)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ru)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ou)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===au)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===lu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===cu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===uu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fu)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===du)return l===Ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Al||r===pu||r===mu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Al)return l===Ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===pu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===mu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xp||r===gu||r===xu||r===Mu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Al)return a.COMPRESSED_RED_RGTC1_EXT;if(r===gu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===xu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ns?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class m2 extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ce extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g2={type:"move"};class Ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class x2 extends Vr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const x=e.getContextAttributes();let m=null,p=null;const v=[],M=[],y=new Tt;let S=null;const _=new Pn;_.layers.enable(1),_.viewport=new Ze;const T=new Pn;T.layers.enable(2),T.viewport=new Ze;const A=[_,T],b=new m2;b.layers.enable(1),b.layers.enable(2);let E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ot=v[nt];return ot===void 0&&(ot=new Ql,v[nt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(nt){let ot=v[nt];return ot===void 0&&(ot=new Ql,v[nt]=ot),ot.getGripSpace()},this.getHand=function(nt){let ot=v[nt];return ot===void 0&&(ot=new Ql,v[nt]=ot),ot.getHandSpace()};function F(nt){const ot=M.indexOf(nt.inputSource);if(ot===-1)return;const Mt=v[ot];Mt!==void 0&&(Mt.update(nt.inputSource,nt.frame,c||o),Mt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function j(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",P);for(let nt=0;nt<v.length;nt++){const ot=M[nt];ot!==null&&(M[nt]=null,v[nt].disconnect(ot))}E=null,I=null,t.setRenderTarget(m),d=null,u=null,f=null,s=null,p=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",j),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const ot={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Xn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:us,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ot=null,Mt=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?Fr:Ds,Mt=x.stencil?Ns:as);const It={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new Xn(u.textureWidth,u.textureHeight,{format:ui,type:us,depthTexture:new Hd(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});const Ot=t.properties.get(p);Ot.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(nt){for(let ot=0;ot<nt.removed.length;ot++){const Mt=nt.removed[ot],vt=M.indexOf(Mt);vt>=0&&(M[vt]=null,v[vt].disconnect(Mt))}for(let ot=0;ot<nt.added.length;ot++){const Mt=nt.added[ot];let vt=M.indexOf(Mt);if(vt===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=M.length){M.push(Mt),vt=Ot;break}else if(M[Ot]===null){M[Ot]=Mt,vt=Ot;break}if(vt===-1)break}const It=v[vt];It&&It.connect(Mt)}}const G=new N,B=new N;function Y(nt,ot,Mt){G.setFromMatrixPosition(ot.matrixWorld),B.setFromMatrixPosition(Mt.matrixWorld);const vt=G.distanceTo(B),It=ot.projectionMatrix.elements,Ot=Mt.projectionMatrix.elements,Pt=It[14]/(It[10]-1),Nt=It[14]/(It[10]+1),Ft=(It[9]+1)/It[5],k=(It[9]-1)/It[5],bt=(It[8]-1)/It[0],st=(Ot[8]+1)/Ot[0],gt=Pt*bt,D=Pt*st,ut=vt/(-bt+st),ct=ut*-bt;ot.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ct),nt.translateZ(ut),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert();const L=Pt+ut,w=Nt+ut,H=gt-ct,ht=D+(vt-ct),yt=Ft*Nt/w*L,rt=k*Nt/w*L;nt.projectionMatrix.makePerspective(H,ht,yt,rt,L,w),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}function q(nt,ot){ot===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ot.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;b.near=T.near=_.near=nt.near,b.far=T.far=_.far=nt.far,(E!==b.near||I!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,I=b.far);const ot=nt.parent,Mt=b.cameras;q(b,ot);for(let vt=0;vt<Mt.length;vt++)q(Mt[vt],ot);Mt.length===2?Y(b,_,T):b.projectionMatrix.copy(_.projectionMatrix),J(nt,b,ot)};function J(nt,ot,Mt){Mt===null?nt.matrix.copy(ot.matrixWorld):(nt.matrix.copy(Mt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ot.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ot.projectionMatrix),nt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=zr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)};let tt=null;function mt(nt,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){const Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let vt=!1;Mt.length!==b.cameras.length&&(b.cameras.length=0,vt=!0);for(let It=0;It<Mt.length;It++){const Ot=Mt[It];let Pt=null;if(d!==null)Pt=d.getViewport(Ot);else{const Ft=f.getViewSubImage(u,Ot);Pt=Ft.viewport,It===0&&(t.setRenderTargetTextures(p,Ft.colorTexture,u.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(p))}let Nt=A[It];Nt===void 0&&(Nt=new Pn,Nt.layers.enable(It),Nt.viewport=new Ze,A[It]=Nt),Nt.matrix.fromArray(Ot.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Ot.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),It===0&&(b.matrix.copy(Nt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),vt===!0&&b.cameras.push(Nt)}}for(let Mt=0;Mt<v.length;Mt++){const vt=M[Mt],It=v[Mt];vt!==null&&It!==void 0&&It.update(vt,ot,c||o)}tt&&tt(nt,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}const ft=new Wd;ft.setAnimationLoop(mt),this.setAnimationLoop=function(nt){tt=nt},this.dispose=function(){}}}function M2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,kd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const M=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*M,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function v2(n,t,e,i){let s={},r={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,M){const y=M.program;i.uniformBlockBinding(v,y)}function c(v,M){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));const S=M.program;i.updateUBOMapping(v,S);const _=t.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function h(v){const M=f();v.__bindingPointIndex=M;const y=n.createBuffer(),S=v.__size,_=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const M=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,T=y.length;_<T;_++){const A=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,E=A.length;b<E;b++){const I=A[b];if(d(I,_,b,S)===!0){const F=I.__offset,j=Array.isArray(I.value)?I.value:[I.value];let P=0;for(let G=0;G<j.length;G++){const B=j[G],Y=x(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,F+P,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,M,y,S){const _=v.value,T=M+"_"+y;if(S[T]===void 0)return typeof _=="number"||typeof _=="boolean"?S[T]=_:S[T]=_.clone(),!0;{const A=S[T];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[T]=_,!0}else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function g(v){const M=v.uniforms;let y=0;const S=16;for(let T=0,A=M.length;T<A;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let E=0,I=b.length;E<I;E++){const F=b[E],j=Array.isArray(F.value)?F.value:[F.value];for(let P=0,G=j.length;P<G;P++){const B=j[P],Y=x(B),q=y%S;q!==0&&S-q<Y.boundary&&(y+=S-q),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=Y.storage}}}const _=y%S;return _>0&&(y+=S-_),v.__size=y,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Kd{constructor(t={}){const{canvas:e=gm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;const d=new Uint32Array(4),g=new Int32Array(4);let x=null,m=null;const p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this._useLegacyLights=!1,this.toneMapping=hs,this.toneMappingExposure=1;const M=this;let y=!1,S=0,_=0,T=null,A=-1,b=null;const E=new Ze,I=new Ze;let F=null;const j=new te(0);let P=0,G=e.width,B=e.height,Y=1,q=null,J=null;const tt=new Ze(0,0,G,B),mt=new Ze(0,0,G,B);let ft=!1;const nt=new $c;let ot=!1,Mt=!1,vt=null;const It=new _e,Ot=new Tt,Pt=new N,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ft(){return T===null?Y:1}let k=i;function bt(C,Q){for(let et=0;et<C.length;et++){const lt=C[et],it=e.getContext(lt,Q);if(it!==null)return it}return null}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yc}`),e.addEventListener("webglcontextlost",z,!1),e.addEventListener("webglcontextrestored",R,!1),e.addEventListener("webglcontextcreationerror",K,!1),k===null){const Q=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&Q.shift(),k=bt(Q,C),k===null)throw bt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let st,gt,D,ut,ct,L,w,H,ht,yt,rt,pt,St,Ct,W,$,V,dt,Dt,Ut,At,Et,Wt,Vt;function O(){st=new Cx(k),gt=new bx(k,st,t),st.init(gt),Et=new p2(k,st,gt),D=new f2(k,st,gt),ut=new Ix(k),ct=new JM,L=new d2(k,st,D,ct,gt,Et,ut),w=new wx(M),H=new Ax(M),ht=new Gm(k,gt),Wt=new Sx(k,st,ht,gt),yt=new Rx(k,ht,ut,Wt),rt=new Ox(k,yt,ht,ut),Dt=new Ux(k,gt,L),$=new Tx(ct),pt=new QM(M,w,H,st,gt,Wt,$),St=new M2(M,ct),Ct=new t2,W=new o2(st,gt),dt=new yx(M,w,H,D,rt,u,l),V=new u2(M,rt,gt),Vt=new v2(k,ut,gt,D),Ut=new _x(k,st,ut,gt),At=new Px(k,st,ut,gt),ut.programs=pt.programs,M.capabilities=gt,M.extensions=st,M.properties=ct,M.renderLists=Ct,M.shadowMap=V,M.state=D,M.info=ut}O();const U=new x2(M,k);this.xr=U,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(G,B,!1))},this.getSize=function(C){return C.set(G,B)},this.setSize=function(C,Q,et=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,B=Q,e.width=Math.floor(C*Y),e.height=Math.floor(Q*Y),et===!0&&(e.style.width=C+"px",e.style.height=Q+"px"),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(G*Y,B*Y).floor()},this.setDrawingBufferSize=function(C,Q,et){G=C,B=Q,Y=et,e.width=Math.floor(C*et),e.height=Math.floor(Q*et),this.setViewport(0,0,C,Q)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(tt)},this.setViewport=function(C,Q,et,lt){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,Q,et,lt),D.viewport(E.copy(tt).multiplyScalar(Y).floor())},this.getScissor=function(C){return C.copy(mt)},this.setScissor=function(C,Q,et,lt){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,Q,et,lt),D.scissor(I.copy(mt).multiplyScalar(Y).floor())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){D.setScissorTest(ft=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(C=!0,Q=!0,et=!0){let lt=0;if(C){let it=!1;if(T!==null){const Xt=T.texture.format;it=Xt===Ed||Xt===wd||Xt===Td}if(it){const Xt=T.texture.type,qt=Xt===us||Xt===as||Xt===Kc||Xt===Ns||Xt===_d||Xt===bd,ae=dt.getClearColor(),le=dt.getClearAlpha(),be=ae.r,xe=ae.g,Me=ae.b;qt?(d[0]=be,d[1]=xe,d[2]=Me,d[3]=le,k.clearBufferuiv(k.COLOR,0,d)):(g[0]=be,g[1]=xe,g[2]=Me,g[3]=le,k.clearBufferiv(k.COLOR,0,g))}else lt|=k.COLOR_BUFFER_BIT}Q&&(lt|=k.DEPTH_BUFFER_BIT),et&&(lt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",R,!1),e.removeEventListener("webglcontextcreationerror",K,!1),Ct.dispose(),W.dispose(),ct.dispose(),w.dispose(),H.dispose(),rt.dispose(),Wt.dispose(),Vt.dispose(),pt.dispose(),U.dispose(),U.removeEventListener("sessionstart",ee),U.removeEventListener("sessionend",ne),vt&&(vt.dispose(),vt=null),Ae.stop()};function z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const C=ut.autoReset,Q=V.enabled,et=V.autoUpdate,lt=V.needsUpdate,it=V.type;O(),ut.autoReset=C,V.enabled=Q,V.autoUpdate=et,V.needsUpdate=lt,V.type=it}function K(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Z(C){const Q=C.target;Q.removeEventListener("dispose",Z),_t(Q)}function _t(C){Rt(C),ct.remove(C)}function Rt(C){const Q=ct.get(C).programs;Q!==void 0&&(Q.forEach(function(et){pt.releaseProgram(et)}),C.isShaderMaterial&&pt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,et,lt,it,Xt){Q===null&&(Q=Nt);const qt=it.isMesh&&it.matrixWorld.determinant()<0,ae=Kt(C,Q,et,lt,it);D.setMaterial(lt,qt);let le=et.index,be=1;if(lt.wireframe===!0){if(le=yt.getWireframeAttribute(et),le===void 0)return;be=2}const xe=et.drawRange,Me=et.attributes.position;let ln=xe.start*be,Zn=(xe.start+xe.count)*be;Xt!==null&&(ln=Math.max(ln,Xt.start*be),Zn=Math.min(Zn,(Xt.start+Xt.count)*be)),le!==null?(ln=Math.max(ln,0),Zn=Math.min(Zn,le.count)):Me!=null&&(ln=Math.max(ln,0),Zn=Math.min(Zn,Me.count));const Mn=Zn-ln;if(Mn<0||Mn===1/0)return;Wt.setup(it,lt,ae,et,le);let Di,tn=Ut;if(le!==null&&(Di=ht.get(le),tn=At,tn.setIndex(Di)),it.isMesh)lt.wireframe===!0?(D.setLineWidth(lt.wireframeLinewidth*Ft()),tn.setMode(k.LINES)):tn.setMode(k.TRIANGLES);else if(it.isLine){let we=lt.linewidth;we===void 0&&(we=1),D.setLineWidth(we*Ft()),it.isLineSegments?tn.setMode(k.LINES):it.isLineLoop?tn.setMode(k.LINE_LOOP):tn.setMode(k.LINE_STRIP)}else it.isPoints?tn.setMode(k.POINTS):it.isSprite&&tn.setMode(k.TRIANGLES);if(it.isBatchedMesh)tn.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else if(it.isInstancedMesh)tn.renderInstances(ln,Mn,it.count);else if(et.isInstancedBufferGeometry){const we=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,vl=Math.min(et.instanceCount,we);tn.renderInstances(ln,Mn,vl)}else tn.render(ln,Mn)};function Yt(C,Q,et){C.transparent===!0&&C.side===Ke&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,wt(C,Q,et),C.side=ps,C.needsUpdate=!0,wt(C,Q,et),C.side=Ke):wt(C,Q,et)}this.compile=function(C,Q,et=null){et===null&&(et=C),m=W.get(et),m.init(),v.push(m),et.traverseVisible(function(it){it.isLight&&it.layers.test(Q.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),C!==et&&C.traverseVisible(function(it){it.isLight&&it.layers.test(Q.layers)&&(m.pushLight(it),it.castShadow&&m.pushShadow(it))}),m.setupLights(M._useLegacyLights);const lt=new Set;return C.traverse(function(it){const Xt=it.material;if(Xt)if(Array.isArray(Xt))for(let qt=0;qt<Xt.length;qt++){const ae=Xt[qt];Yt(ae,et,it),lt.add(ae)}else Yt(Xt,et,it),lt.add(Xt)}),v.pop(),m=null,lt},this.compileAsync=function(C,Q,et=null){const lt=this.compile(C,Q,et);return new Promise(it=>{function Xt(){if(lt.forEach(function(qt){ct.get(qt).currentProgram.isReady()&&lt.delete(qt)}),lt.size===0){it(C);return}setTimeout(Xt,10)}st.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let Qt=null;function de(C){Qt&&Qt(C)}function ee(){Ae.stop()}function ne(){Ae.start()}const Ae=new Wd;Ae.setAnimationLoop(de),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(C){Qt=C,U.setAnimationLoop(C),C===null?Ae.stop():Ae.start()},U.addEventListener("sessionstart",ee),U.addEventListener("sessionend",ne),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(Q),Q=U.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,Q,T),m=W.get(C,v.length),m.init(),v.push(m),It.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nt.setFromProjectionMatrix(It),Mt=this.localClippingEnabled,ot=$.init(this.clippingPlanes,Mt),x=Ct.get(C,p.length),x.init(),p.push(x),Lt(C,Q,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(q,J),this.info.render.frame++,ot===!0&&$.beginShadows();const et=m.state.shadowsArray;if(V.render(et,C,Q),ot===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset(),dt.render(x,C),m.setupLights(M._useLegacyLights),Q.isArrayCamera){const lt=Q.cameras;for(let it=0,Xt=lt.length;it<Xt;it++){const qt=lt[it];Bt(x,C,qt,qt.viewport)}}else Bt(x,C,Q);T!==null&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(M,C,Q),Wt.resetDefaultState(),A=-1,b=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Lt(C,Q,et,lt){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||nt.intersectsSprite(C)){lt&&Pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);const qt=rt.update(C),ae=C.material;ae.visible&&x.push(C,qt,ae,et,Pt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||nt.intersectsObject(C))){const qt=rt.update(C),ae=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pt.copy(C.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),Pt.copy(qt.boundingSphere.center)),Pt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(ae)){const le=qt.groups;for(let be=0,xe=le.length;be<xe;be++){const Me=le[be],ln=ae[Me.materialIndex];ln&&ln.visible&&x.push(C,qt,ln,et,Pt.z,Me)}}else ae.visible&&x.push(C,qt,ae,et,Pt.z,null)}}const Xt=C.children;for(let qt=0,ae=Xt.length;qt<ae;qt++)Lt(Xt[qt],Q,et,lt)}function Bt(C,Q,et,lt){const it=C.opaque,Xt=C.transmissive,qt=C.transparent;m.setupLightsView(et),ot===!0&&$.setGlobalState(M.clippingPlanes,et),Xt.length>0&&at(it,Xt,Q,et),lt&&D.viewport(E.copy(lt)),it.length>0&&X(it,Q,et),Xt.length>0&&X(Xt,Q,et),qt.length>0&&X(qt,Q,et),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function at(C,Q,et,lt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;const Xt=gt.isWebGL2;vt===null&&(vt=new Xn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")?fi:us,minFilter:So,samples:Xt?4:0})),M.getDrawingBufferSize(Ot),Xt?vt.setSize(Ot.x,Ot.y):vt.setSize(za(Ot.x),za(Ot.y));const qt=M.getRenderTarget();M.setRenderTarget(vt),M.getClearColor(j),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear();const ae=M.toneMapping;M.toneMapping=hs,X(C,et,lt),L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt);let le=!1;for(let be=0,xe=Q.length;be<xe;be++){const Me=Q[be],ln=Me.object,Zn=Me.geometry,Mn=Me.material,Di=Me.group;if(Mn.side===Ke&&ln.layers.test(lt.layers)){const tn=Mn.side;Mn.side=_n,Mn.needsUpdate=!0,xt(ln,et,lt,Zn,Mn,Di),Mn.side=tn,Mn.needsUpdate=!0,le=!0}}le===!0&&(L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt)),M.setRenderTarget(qt),M.setClearColor(j,P),M.toneMapping=ae}function X(C,Q,et){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let it=0,Xt=C.length;it<Xt;it++){const qt=C[it],ae=qt.object,le=qt.geometry,be=lt===null?qt.material:lt,xe=qt.group;ae.layers.test(et.layers)&&xt(ae,Q,et,le,be,xe)}}function xt(C,Q,et,lt,it,Xt){C.onBeforeRender(M,Q,et,lt,it,Xt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),it.onBeforeRender(M,Q,et,lt,C,Xt),it.transparent===!0&&it.side===Ke&&it.forceSinglePass===!1?(it.side=_n,it.needsUpdate=!0,M.renderBufferDirect(et,Q,lt,it,C,Xt),it.side=ps,it.needsUpdate=!0,M.renderBufferDirect(et,Q,lt,it,C,Xt),it.side=Ke):M.renderBufferDirect(et,Q,lt,it,C,Xt),C.onAfterRender(M,Q,et,lt,it,Xt)}function wt(C,Q,et){Q.isScene!==!0&&(Q=Nt);const lt=ct.get(C),it=m.state.lights,Xt=m.state.shadowsArray,qt=it.state.version,ae=pt.getParameters(C,it.state,Xt,Q,et),le=pt.getProgramCacheKey(ae);let be=lt.programs;lt.environment=C.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(C.isMeshStandardMaterial?H:w).get(C.envMap||lt.environment),be===void 0&&(C.addEventListener("dispose",Z),be=new Map,lt.programs=be);let xe=be.get(le);if(xe!==void 0){if(lt.currentProgram===xe&&lt.lightsStateVersion===qt)return ie(C,ae),xe}else ae.uniforms=pt.getUniforms(C),C.onBuild(et,ae,M),C.onBeforeCompile(ae,M),xe=pt.acquireProgram(ae,le),be.set(le,xe),lt.uniforms=ae.uniforms;const Me=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Me.clippingPlanes=$.uniform),ie(C,ae),lt.needsLights=he(C),lt.lightsStateVersion=qt,lt.needsLights&&(Me.ambientLightColor.value=it.state.ambient,Me.lightProbe.value=it.state.probe,Me.directionalLights.value=it.state.directional,Me.directionalLightShadows.value=it.state.directionalShadow,Me.spotLights.value=it.state.spot,Me.spotLightShadows.value=it.state.spotShadow,Me.rectAreaLights.value=it.state.rectArea,Me.ltc_1.value=it.state.rectAreaLTC1,Me.ltc_2.value=it.state.rectAreaLTC2,Me.pointLights.value=it.state.point,Me.pointLightShadows.value=it.state.pointShadow,Me.hemisphereLights.value=it.state.hemi,Me.directionalShadowMap.value=it.state.directionalShadowMap,Me.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Me.spotShadowMap.value=it.state.spotShadowMap,Me.spotLightMatrix.value=it.state.spotLightMatrix,Me.spotLightMap.value=it.state.spotLightMap,Me.pointShadowMap.value=it.state.pointShadowMap,Me.pointShadowMatrix.value=it.state.pointShadowMatrix),lt.currentProgram=xe,lt.uniformsList=null,xe}function Zt(C){if(C.uniformsList===null){const Q=C.currentProgram.getUniforms();C.uniformsList=Ea.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function ie(C,Q){const et=ct.get(C);et.outputColorSpace=Q.outputColorSpace,et.batching=Q.batching,et.instancing=Q.instancing,et.instancingColor=Q.instancingColor,et.skinning=Q.skinning,et.morphTargets=Q.morphTargets,et.morphNormals=Q.morphNormals,et.morphColors=Q.morphColors,et.morphTargetsCount=Q.morphTargetsCount,et.numClippingPlanes=Q.numClippingPlanes,et.numIntersection=Q.numClipIntersection,et.vertexAlphas=Q.vertexAlphas,et.vertexTangents=Q.vertexTangents,et.toneMapping=Q.toneMapping}function Kt(C,Q,et,lt,it){Q.isScene!==!0&&(Q=Nt),L.resetTextureUnits();const Xt=Q.fog,qt=lt.isMeshStandardMaterial?Q.environment:null,ae=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:qi,le=(lt.isMeshStandardMaterial?H:w).get(lt.envMap||qt),be=lt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Me=!!et.morphAttributes.position,ln=!!et.morphAttributes.normal,Zn=!!et.morphAttributes.color;let Mn=hs;lt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Mn=M.toneMapping);const Di=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,tn=Di!==void 0?Di.length:0,we=ct.get(lt),vl=m.state.lights;if(ot===!0&&(Mt===!0||C!==b)){const si=C===b&&lt.id===A;$.setState(lt,C,si)}let nn=!1;lt.version===we.__version?(we.needsLights&&we.lightsStateVersion!==vl.state.version||we.outputColorSpace!==ae||it.isBatchedMesh&&we.batching===!1||!it.isBatchedMesh&&we.batching===!0||it.isInstancedMesh&&we.instancing===!1||!it.isInstancedMesh&&we.instancing===!0||it.isSkinnedMesh&&we.skinning===!1||!it.isSkinnedMesh&&we.skinning===!0||it.isInstancedMesh&&we.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&we.instancingColor===!1&&it.instanceColor!==null||we.envMap!==le||lt.fog===!0&&we.fog!==Xt||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==$.numPlanes||we.numIntersection!==$.numIntersection)||we.vertexAlphas!==be||we.vertexTangents!==xe||we.morphTargets!==Me||we.morphNormals!==ln||we.morphColors!==Zn||we.toneMapping!==Mn||gt.isWebGL2===!0&&we.morphTargetsCount!==tn)&&(nn=!0):(nn=!0,we.__version=lt.version);let vs=we.currentProgram;nn===!0&&(vs=wt(lt,Q,it));let Gh=!1,Zr=!1,yl=!1;const Ln=vs.getUniforms(),ys=we.uniforms;if(D.useProgram(vs.program)&&(Gh=!0,Zr=!0,yl=!0),lt.id!==A&&(A=lt.id,Zr=!0),Gh||b!==C){Ln.setValue(k,"projectionMatrix",C.projectionMatrix),Ln.setValue(k,"viewMatrix",C.matrixWorldInverse);const si=Ln.map.cameraPosition;si!==void 0&&si.setValue(k,Pt.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&Ln.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ln.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Zr=!0,yl=!0)}if(it.isSkinnedMesh){Ln.setOptional(k,it,"bindMatrix"),Ln.setOptional(k,it,"bindMatrixInverse");const si=it.skeleton;si&&(gt.floatVertexTextures?(si.boneTexture===null&&si.computeBoneTexture(),Ln.setValue(k,"boneTexture",si.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}it.isBatchedMesh&&(Ln.setOptional(k,it,"batchingTexture"),Ln.setValue(k,"batchingTexture",it._matricesTexture,L));const Sl=et.morphAttributes;if((Sl.position!==void 0||Sl.normal!==void 0||Sl.color!==void 0&&gt.isWebGL2===!0)&&Dt.update(it,et,vs),(Zr||we.receiveShadow!==it.receiveShadow)&&(we.receiveShadow=it.receiveShadow,Ln.setValue(k,"receiveShadow",it.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(ys.envMap.value=le,ys.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),Zr&&(Ln.setValue(k,"toneMappingExposure",M.toneMappingExposure),we.needsLights&&ge(ys,yl),Xt&&lt.fog===!0&&St.refreshFogUniforms(ys,Xt),St.refreshMaterialUniforms(ys,lt,Y,B,vt),Ea.upload(k,Zt(we),ys,L)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ea.upload(k,Zt(we),ys,L),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ln.setValue(k,"center",it.center),Ln.setValue(k,"modelViewMatrix",it.modelViewMatrix),Ln.setValue(k,"normalMatrix",it.normalMatrix),Ln.setValue(k,"modelMatrix",it.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const si=lt.uniformsGroups;for(let _l=0,lp=si.length;_l<lp;_l++)if(gt.isWebGL2){const Bh=si[_l];Vt.update(Bh,vs),Vt.bind(Bh,vs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return vs}function ge(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function he(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,Q,et){ct.get(C.texture).__webglTexture=Q,ct.get(C.depthTexture).__webglTexture=et;const lt=ct.get(C);lt.__hasExternalTextures=!0,lt.__hasExternalTextures&&(lt.__autoAllocateDepthBuffer=et===void 0,lt.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Q){const et=ct.get(C);et.__webglFramebuffer=Q,et.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(C,Q=0,et=0){T=C,S=Q,_=et;let lt=!0,it=null,Xt=!1,qt=!1;if(C){const le=ct.get(C);le.__useDefaultFramebuffer!==void 0?(D.bindFramebuffer(k.FRAMEBUFFER,null),lt=!1):le.__webglFramebuffer===void 0?L.setupRenderTarget(C):le.__hasExternalTextures&&L.rebindTextures(C,ct.get(C.texture).__webglTexture,ct.get(C.depthTexture).__webglTexture);const be=C.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(qt=!0);const xe=ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(xe[Q])?it=xe[Q][et]:it=xe[Q],Xt=!0):gt.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?it=ct.get(C).__webglMultisampledFramebuffer:Array.isArray(xe)?it=xe[et]:it=xe,E.copy(C.viewport),I.copy(C.scissor),F=C.scissorTest}else E.copy(tt).multiplyScalar(Y).floor(),I.copy(mt).multiplyScalar(Y).floor(),F=ft;if(D.bindFramebuffer(k.FRAMEBUFFER,it)&&gt.drawBuffers&&lt&&D.drawBuffers(C,it),D.viewport(E),D.scissor(I),D.setScissorTest(F),Xt){const le=ct.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le.__webglTexture,et)}else if(qt){const le=ct.get(C.texture),be=Q||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.__webglTexture,et||0,be)}A=-1},this.readRenderTargetPixels=function(C,Q,et,lt,it,Xt,qt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qt!==void 0&&(ae=ae[qt]),ae){D.bindFramebuffer(k.FRAMEBUFFER,ae);try{const le=C.texture,be=le.format,xe=le.type;if(be!==ui&&Et.convert(be)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Me=xe===fi&&(st.has("EXT_color_buffer_half_float")||gt.isWebGL2&&st.has("EXT_color_buffer_float"));if(xe!==us&&Et.convert(xe)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(xe===ls&&(gt.isWebGL2||st.has("OES_texture_float")||st.has("WEBGL_color_buffer_float")))&&!Me){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-lt&&et>=0&&et<=C.height-it&&k.readPixels(Q,et,lt,it,Et.convert(be),Et.convert(xe),Xt)}finally{const le=T!==null?ct.get(T).__webglFramebuffer:null;D.bindFramebuffer(k.FRAMEBUFFER,le)}}},this.copyFramebufferToTexture=function(C,Q,et=0){const lt=Math.pow(2,-et),it=Math.floor(Q.image.width*lt),Xt=Math.floor(Q.image.height*lt);L.setTexture2D(Q,0),k.copyTexSubImage2D(k.TEXTURE_2D,et,0,0,C.x,C.y,it,Xt),D.unbindTexture()},this.copyTextureToTexture=function(C,Q,et,lt=0){const it=Q.image.width,Xt=Q.image.height,qt=Et.convert(et.format),ae=Et.convert(et.type);L.setTexture2D(et,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,et.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,et.unpackAlignment),Q.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,lt,C.x,C.y,it,Xt,qt,ae,Q.image.data):Q.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,lt,C.x,C.y,Q.mipmaps[0].width,Q.mipmaps[0].height,qt,Q.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,lt,C.x,C.y,qt,ae,Q.image),lt===0&&et.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),D.unbindTexture()},this.copyTextureToTexture3D=function(C,Q,et,lt,it=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Xt=C.max.x-C.min.x+1,qt=C.max.y-C.min.y+1,ae=C.max.z-C.min.z+1,le=Et.convert(lt.format),be=Et.convert(lt.type);let xe;if(lt.isData3DTexture)L.setTexture3D(lt,0),xe=k.TEXTURE_3D;else if(lt.isDataArrayTexture||lt.isCompressedArrayTexture)L.setTexture2DArray(lt,0),xe=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,lt.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,lt.unpackAlignment);const Me=k.getParameter(k.UNPACK_ROW_LENGTH),ln=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Zn=k.getParameter(k.UNPACK_SKIP_PIXELS),Mn=k.getParameter(k.UNPACK_SKIP_ROWS),Di=k.getParameter(k.UNPACK_SKIP_IMAGES),tn=et.isCompressedTexture?et.mipmaps[it]:et.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,tn.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tn.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,C.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,C.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,C.min.z),et.isDataTexture||et.isData3DTexture?k.texSubImage3D(xe,it,Q.x,Q.y,Q.z,Xt,qt,ae,le,be,tn.data):et.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(xe,it,Q.x,Q.y,Q.z,Xt,qt,ae,le,tn.data)):k.texSubImage3D(xe,it,Q.x,Q.y,Q.z,Xt,qt,ae,le,be,tn),k.pixelStorei(k.UNPACK_ROW_LENGTH,Me),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ln),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Zn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Mn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Di),it===0&&lt.generateMipmaps&&k.generateMipmap(xe),D.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),D.unbindTexture()},this.resetState=function(){S=0,_=0,T=null,D.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===qc?"display-p3":"srgb",e.unpackColorSpace=Ue.workingColorSpace===$a?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qe?Us:Ad}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Us?Qe:qi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class y2 extends Kd{}y2.prototype.isWebGL1Renderer=!0;class nh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new nh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ih{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=i}clone(){return new ih(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sh extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class S2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dn=new N;class Ga{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ci(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),i=We(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array),r=We(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qd extends xs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ur;const $r=new N,fr=new N,dr=new N,pr=new Tt,to=new Tt,Qd=new _e,ca=new N,eo=new N,ha=new N,of=new Tt,Jl=new Tt,af=new Tt;class _2 extends ke{constructor(t=new qd){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new S2(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Ga(i,3,0,!1)),ur.setAttribute("uv",new Ga(i,2,3,!1))}this.geometry=ur,this.material=t,this.center=new Tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-dr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ua(ca.set(-.5,-.5,0),dr,o,fr,s,r),ua(eo.set(.5,-.5,0),dr,o,fr,s,r),ua(ha.set(.5,.5,0),dr,o,fr,s,r),of.set(0,0),Jl.set(1,0),af.set(1,1);let a=t.ray.intersectTriangle(ca,eo,ha,!1,$r);if(a===null&&(ua(eo.set(-.5,.5,0),dr,o,fr,s,r),Jl.set(0,1),a=t.ray.intersectTriangle(ca,ha,eo,!1,$r),a===null))return;const l=t.ray.origin.distanceTo($r);l<t.near||l>t.far||e.push({distance:l,point:$r.clone(),uv:ci.getInterpolation($r,ca,eo,ha,of,Jl,af,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ua(n,t,e,i,s,r){pr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(to.x=r*pr.x-s*pr.y,to.y=s*pr.x+r*pr.y):to.copy(pr),n.copy(t),n.x+=to.x,n.y+=to.y,n.applyMatrix4(Qd)}class b2 extends Gn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=wn,h=wn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lf extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const mr=new _e,cf=new _e,fa=[],hf=new Xs,T2=new _e,no=new Ht,io=new js;class os extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lf(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,T2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),hf.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(hf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new js),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),io.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),cf.multiplyMatrices(i,mr),no.matrixWorld=cf,no.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){const l=fa[o];l.instanceId=r,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lf(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class ms extends xs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const uf=new N,ff=new N,df=new _e,$l=new Jc,da=new js;class rh extends ke{constructor(t=new ye,e=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)uf.fromBufferAttribute(e,s-1),ff.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=uf.distanceTo(ff);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;df.copy(s).invert(),$l.copy(t.ray).applyMatrix4(df);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new N,h=new N,f=new N,u=new N,d=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let M=p,y=v-1;M<y;M+=d){const S=g.getX(M),_=g.getX(M+1);if(c.fromBufferAttribute(m,S),h.fromBufferAttribute(m,_),$l.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(u);A<t.near||A>t.far||e.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let M=p,y=v-1;M<y;M+=d){if(c.fromBufferAttribute(m,M),h.fromBufferAttribute(m,M+1),$l.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const _=t.ray.origin.distanceTo(u);_<t.near||_>t.far||e.push({distance:_,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const pf=new N,mf=new N;class _o extends rh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)pf.fromBufferAttribute(e,s),mf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+pf.distanceTo(mf);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oh extends xs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gf=new _e,Cc=new Jc,pa=new js,ma=new N;class ah extends ke{constructor(t=new ye,e=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;gf.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(gf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,x=d;g<x;g++){const m=c.getX(g);ma.fromBufferAttribute(f,m),xf(ma,m,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)ma.fromBufferAttribute(f,g),xf(ma,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xf(n,t,e,i,s,r,o){const a=Cc.distanceSqToPoint(n);if(a<e){const l=new N;Cc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class ni extends Gn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ni{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new N,s=[],r=[],o=[],a=new N,l=new _e;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(mn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(mn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lh extends Ni{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){const i=e||new Tt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class w2 extends lh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ch(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ga=new N,tc=new ch,ec=new ch,nc=new ch;class No extends Ni{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),c=ga);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),tc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),ec.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),nc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ec.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),nc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(tc.calc(l),ec.calc(l),nc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Mf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function E2(n,t){const e=1-n;return e*e*t}function L2(n,t){return 2*(1-n)*n*t}function A2(n,t){return n*n*t}function fo(n,t,e,i){return E2(n,t)+L2(n,e)+A2(n,i)}function C2(n,t){const e=1-n;return e*e*e*t}function R2(n,t){const e=1-n;return 3*e*e*n*t}function P2(n,t){return 3*(1-n)*n*n*t}function I2(n,t){return n*n*n*t}function po(n,t,e,i,s){return C2(n,t)+R2(n,e)+P2(n,i)+I2(n,s)}class Jd extends Ni{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class N2 extends Ni{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $d extends Ni{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D2 extends Ni{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class t0 extends Ni{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class e0 extends Ni{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y),fo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ba extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Mf(a,l.x,c.x,h.x,f.x),Mf(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}}var Wa=Object.freeze({__proto__:null,ArcCurve:w2,CatmullRomCurve3:No,CubicBezierCurve:Jd,CubicBezierCurve3:N2,EllipseCurve:lh,LineCurve:$d,LineCurve3:D2,QuadraticBezierCurve:t0,QuadraticBezierCurve3:e0,SplineCurve:Ba});class U2 extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Wa[s.type]().fromJSON(s))}return this}}class Rc extends U2{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new $d(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new t0(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Jd(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Ba(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new lh(t,e,i,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ar extends ye{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=mn(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,f=new N,u=new Tt,d=new N,g=new N,x=new N;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){const M=i+v*h*s,y=Math.sin(M),S=Math.cos(M);for(let _=0;_<=t.length-1;_++){f.x=t[_].x*y,f.y=t[_].y,f.z=t[_].x*S,o.push(f.x,f.y,f.z),u.x=v/e,u.y=_/(t.length-1),a.push(u.x,u.y);const T=l[3*_+0]*y,A=l[3*_+1],b=l[3*_+0]*S;c.push(T,A,b)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const y=M+v*t.length,S=y,_=y+t.length,T=y+t.length+1,A=y+1;r.push(S,_,A),r.push(T,A,_)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.points,t.segments,t.phiStart,t.phiLength)}}class hh extends Ar{constructor(t=1,e=1,i=4,s=8){const r=new Rc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new hh(t.radius,t.length,t.capSegments,t.radialSegments)}}class Mi extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new N,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fe extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const x=[],m=i/2;let p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function v(){const y=new N,S=new N;let _=0;const T=(e-t)/i;for(let A=0;A<=r;A++){const b=[],E=A/r,I=E*(e-t)+t;for(let F=0;F<=s;F++){const j=F/s,P=j*l+a,G=Math.sin(P),B=Math.cos(P);S.x=I*G,S.y=-E*i+m,S.z=I*B,f.push(S.x,S.y,S.z),y.set(G,T,B).normalize(),u.push(y.x,y.y,y.z),d.push(j,1-E),b.push(g++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){const E=x[b][A],I=x[b+1][A],F=x[b+1][A+1],j=x[b][A+1];h.push(E,I,j),h.push(I,F,j),_+=6}c.addGroup(p,_,0),p+=_}function M(y){const S=g,_=new Tt,T=new N;let A=0;const b=y===!0?t:e,E=y===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),g++;const I=g;for(let F=0;F<=s;F++){const P=F/s*l+a,G=Math.cos(P),B=Math.sin(P);T.x=b*B,T.y=m*E,T.z=b*G,f.push(T.x,T.y,T.z),u.push(0,E,0),_.x=G*.5+.5,_.y=B*.5*E+.5,d.push(_.x,_.y),g++}for(let F=0;F<s;F++){const j=S+F,P=I+F;y===!0?h.push(P,P+1,j):h.push(P+1,P,j),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bs extends fe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Bs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class uh extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new N,y=new N,S=new N;for(let _=0;_<e.length;_+=3)d(e[_+0],M),d(e[_+1],y),d(e[_+2],S),l(M,y,S,v)}function l(v,M,y,S){const _=S+1,T=[];for(let A=0;A<=_;A++){T[A]=[];const b=v.clone().lerp(y,A/_),E=M.clone().lerp(y,A/_),I=_-A;for(let F=0;F<=I;F++)F===0&&A===_?T[A][F]=b:T[A][F]=b.clone().lerp(E,F/I)}for(let A=0;A<_;A++)for(let b=0;b<2*(_-A)-1;b++){const E=Math.floor(b/2);b%2===0?(u(T[A][E+1]),u(T[A+1][E]),u(T[A][E])):(u(T[A][E+1]),u(T[A+1][E+1]),u(T[A+1][E]))}}function c(v){const M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const v=new N;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const y=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(y,1-S)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){const M=o[v+0],y=o[v+2],S=o[v+4],_=Math.max(M,y,S),T=Math.min(M,y,S);_>.9&&T<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){const y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){const v=new N,M=new N,y=new N,S=new N,_=new Tt,T=new Tt,A=new Tt;for(let b=0,E=0;b<r.length;b+=9,E+=6){v.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),_.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),S.copy(v).add(M).add(y).divideScalar(3);const I=m(S);x(_,E+0,v,I),x(T,E+2,M,I),x(A,E+4,y,I)}}function x(v,M,y,S){S<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uh(t.vertices,t.indices,t.radius,t.details)}}class Ws extends Rc{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Rc().fromJSON(s))}return this}}const O2={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=n0(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(i&&(r=B2(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)f=n[g],u=n[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return bo(r,o,e,a,l,d,0),o}};function n0(n,t,e,i,s){let r,o;if(s===J2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=vf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=vf(r,n[r],n[r+1],o);return o&&el(o,o.next)&&(wo(o),o=o.next),o}function Hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(el(e,e.next)||en(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function bo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&j2(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?z2(n,i,s,r):F2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),wo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=k2(Hs(n),t,e),bo(n,t,e,i,s,r,2)):o===2&&G2(n,t,e,i,s,r):bo(Hs(n),t,e,i,s,r,1);break}}}function F2(n){const t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&wr(s,a,r,l,o,c,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function z2(n,t,e,i){const s=n.prev,r=n,o=n.next;if(en(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=Pc(d,g,t,e,i),v=Pc(x,m,t,e,i);let M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&wr(a,h,l,f,c,u,M.x,M.y)&&en(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&wr(a,h,l,f,c,u,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&wr(a,h,l,f,c,u,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&wr(a,h,l,f,c,u,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function k2(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!el(s,r)&&i0(s,i,i.next,r)&&To(s,r)&&To(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),wo(i),wo(i.next),i=n=r),i=i.next}while(i!==n);return Hs(i)}function G2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K2(o,a)){let l=s0(o,a);o=Hs(o,o.next),l=Hs(l,l.next),bo(o,t,e,i,s,r,0),bo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function B2(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=n0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Z2(c));for(s.sort(W2),r=0;r<s.length;r++)e=H2(s[r],e);return e}function W2(n,t){return n.x-t.x}function H2(n,t){const e=V2(n,t);if(!e)return t;const i=s0(e,n);return Hs(i,i.next),Hs(e,e.next)}function V2(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&wr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),To(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&X2(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function X2(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function j2(n,t,e,i){let s=n;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y2(s)}function Y2(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Pc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Z2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function wr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function K2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!q2(n,t)&&(To(n,t)&&To(t,n)&&Q2(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||el(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function el(n,t){return n.x===t.x&&n.y===t.y}function i0(n,t,e,i){const s=Ma(en(n,t,e)),r=Ma(en(n,t,i)),o=Ma(en(e,i,n)),a=Ma(en(e,i,t));return!!(s!==r&&o!==a||s===0&&xa(n,e,t)||r===0&&xa(n,i,t)||o===0&&xa(e,n,i)||a===0&&xa(e,t,i))}function xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ma(n){return n>0?1:n<0?-1:0}function q2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&i0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function To(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function Q2(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function s0(n,t){const e=new Ic(n.i,n.x,n.y),i=new Ic(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function vf(n,t,e,i){const s=new Ic(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ic(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class fs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return fs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];yf(t),Sf(i,t);let o=t.length;e.forEach(yf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sf(i,e[l]);const a=O2.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function yf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Sf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class nl extends ye{constructor(t=new Ws([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:$2;let M,y=!1,S,_,T,A;p&&(M=p.getSpacedPoints(h),y=!0,u=!1,S=p.computeFrenetFrames(h,!1),_=new N,T=new N,A=new N),u||(m=0,d=0,g=0,x=0);const b=a.extractPoints(c);let E=b.shape;const I=b.holes;if(!fs.isClockWise(E)){E=E.reverse();for(let k=0,bt=I.length;k<bt;k++){const st=I[k];fs.isClockWise(st)&&(I[k]=st.reverse())}}const j=fs.triangulateShape(E,I),P=E;for(let k=0,bt=I.length;k<bt;k++){const st=I[k];E=E.concat(st)}function G(k,bt,st){return bt||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(bt,st)}const B=E.length,Y=j.length;function q(k,bt,st){let gt,D,ut;const ct=k.x-bt.x,L=k.y-bt.y,w=st.x-k.x,H=st.y-k.y,ht=ct*ct+L*L,yt=ct*H-L*w;if(Math.abs(yt)>Number.EPSILON){const rt=Math.sqrt(ht),pt=Math.sqrt(w*w+H*H),St=bt.x-L/rt,Ct=bt.y+ct/rt,W=st.x-H/pt,$=st.y+w/pt,V=((W-St)*H-($-Ct)*w)/(ct*H-L*w);gt=St+ct*V-k.x,D=Ct+L*V-k.y;const dt=gt*gt+D*D;if(dt<=2)return new Tt(gt,D);ut=Math.sqrt(dt/2)}else{let rt=!1;ct>Number.EPSILON?w>Number.EPSILON&&(rt=!0):ct<-Number.EPSILON?w<-Number.EPSILON&&(rt=!0):Math.sign(L)===Math.sign(H)&&(rt=!0),rt?(gt=-L,D=ct,ut=Math.sqrt(ht)):(gt=ct,D=L,ut=Math.sqrt(ht/2))}return new Tt(gt/ut,D/ut)}const J=[];for(let k=0,bt=P.length,st=bt-1,gt=k+1;k<bt;k++,st++,gt++)st===bt&&(st=0),gt===bt&&(gt=0),J[k]=q(P[k],P[st],P[gt]);const tt=[];let mt,ft=J.concat();for(let k=0,bt=I.length;k<bt;k++){const st=I[k];mt=[];for(let gt=0,D=st.length,ut=D-1,ct=gt+1;gt<D;gt++,ut++,ct++)ut===D&&(ut=0),ct===D&&(ct=0),mt[gt]=q(st[gt],st[ut],st[ct]);tt.push(mt),ft=ft.concat(mt)}for(let k=0;k<m;k++){const bt=k/m,st=d*Math.cos(bt*Math.PI/2),gt=g*Math.sin(bt*Math.PI/2)+x;for(let D=0,ut=P.length;D<ut;D++){const ct=G(P[D],J[D],gt);It(ct.x,ct.y,-st)}for(let D=0,ut=I.length;D<ut;D++){const ct=I[D];mt=tt[D];for(let L=0,w=ct.length;L<w;L++){const H=G(ct[L],mt[L],gt);It(H.x,H.y,-st)}}}const nt=g+x;for(let k=0;k<B;k++){const bt=u?G(E[k],ft[k],nt):E[k];y?(T.copy(S.normals[0]).multiplyScalar(bt.x),_.copy(S.binormals[0]).multiplyScalar(bt.y),A.copy(M[0]).add(T).add(_),It(A.x,A.y,A.z)):It(bt.x,bt.y,0)}for(let k=1;k<=h;k++)for(let bt=0;bt<B;bt++){const st=u?G(E[bt],ft[bt],nt):E[bt];y?(T.copy(S.normals[k]).multiplyScalar(st.x),_.copy(S.binormals[k]).multiplyScalar(st.y),A.copy(M[k]).add(T).add(_),It(A.x,A.y,A.z)):It(st.x,st.y,f/h*k)}for(let k=m-1;k>=0;k--){const bt=k/m,st=d*Math.cos(bt*Math.PI/2),gt=g*Math.sin(bt*Math.PI/2)+x;for(let D=0,ut=P.length;D<ut;D++){const ct=G(P[D],J[D],gt);It(ct.x,ct.y,f+st)}for(let D=0,ut=I.length;D<ut;D++){const ct=I[D];mt=tt[D];for(let L=0,w=ct.length;L<w;L++){const H=G(ct[L],mt[L],gt);y?It(H.x,H.y+M[h-1].y,M[h-1].x+st):It(H.x,H.y,f+st)}}}ot(),Mt();function ot(){const k=s.length/3;if(u){let bt=0,st=B*bt;for(let gt=0;gt<Y;gt++){const D=j[gt];Ot(D[2]+st,D[1]+st,D[0]+st)}bt=h+m*2,st=B*bt;for(let gt=0;gt<Y;gt++){const D=j[gt];Ot(D[0]+st,D[1]+st,D[2]+st)}}else{for(let bt=0;bt<Y;bt++){const st=j[bt];Ot(st[2],st[1],st[0])}for(let bt=0;bt<Y;bt++){const st=j[bt];Ot(st[0]+B*h,st[1]+B*h,st[2]+B*h)}}i.addGroup(k,s.length/3-k,0)}function Mt(){const k=s.length/3;let bt=0;vt(P,bt),bt+=P.length;for(let st=0,gt=I.length;st<gt;st++){const D=I[st];vt(D,bt),bt+=D.length}i.addGroup(k,s.length/3-k,1)}function vt(k,bt){let st=k.length;for(;--st>=0;){const gt=st;let D=st-1;D<0&&(D=k.length-1);for(let ut=0,ct=h+m*2;ut<ct;ut++){const L=B*ut,w=B*(ut+1),H=bt+gt+L,ht=bt+D+L,yt=bt+D+w,rt=bt+gt+w;Pt(H,ht,yt,rt)}}}function It(k,bt,st){l.push(k),l.push(bt),l.push(st)}function Ot(k,bt,st){Nt(k),Nt(bt),Nt(st);const gt=s.length/3,D=v.generateTopUV(i,s,gt-3,gt-2,gt-1);Ft(D[0]),Ft(D[1]),Ft(D[2])}function Pt(k,bt,st,gt){Nt(k),Nt(bt),Nt(gt),Nt(bt),Nt(st),Nt(gt);const D=s.length/3,ut=v.generateSideWallUV(i,s,D-6,D-3,D-2,D-1);Ft(ut[0]),Ft(ut[1]),Ft(ut[3]),Ft(ut[1]),Ft(ut[2]),Ft(ut[3])}function Nt(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function Ft(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return tv(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wa[s.type]().fromJSON(s)),new nl(i,t.options)}}const $2={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-f),new Tt(u,1-g),new Tt(x,1-p)]:[new Tt(a,1-l),new Tt(h,1-f),new Tt(d,1-g),new Tt(m,1-p)]}};function tv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fh extends uh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fh(t.radius,t.detail)}}class dh extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=t;const u=(e-t)/s,d=new N,g=new Tt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const v=p+m,M=v,y=v+i+1,S=v+i+2,_=v+1;a.push(M,y,_),a.push(y,S,_)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class jr extends ye{constructor(t=new Ws([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(h){const f=s.length/3,u=h.extractPoints(e);let d=u.shape;const g=u.holes;fs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];fs.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=fs.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){const v=x[m],M=v[0]+f,y=v[1]+f,S=v[2]+f;i.push(M,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ev(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new jr(i,t.curveSegments)}}function ev(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class zn extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new N,u=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const v=[],M=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){const _=S/e;f.x=-t*Math.cos(s+_*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+_*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(_+y,1-M),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const M=h[p][v+1],y=h[p][v],S=h[p+1][v],_=h[p+1][v+1];(p!==0||o>0)&&d.push(M,y,_),(p!==i-1||l<Math.PI)&&d.push(y,S,_)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ds extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new N,f=new N,u=new N;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yr extends ye{constructor(t=new e0(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,c=new Tt;let h=new N;const f=[],u=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),p()}function m(M){h=t.getPointAt(M/e,h);const y=o.normals[M],S=o.binormals[M];for(let _=0;_<=s;_++){const T=_/s*Math.PI*2,A=Math.sin(T),b=-Math.cos(T);l.x=b*y.x+A*S.x,l.y=b*y.y+A*S.y,l.z=b*y.z+A*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const S=(s+1)*(M-1)+(y-1),_=(s+1)*M+(y-1),T=(s+1)*M+y,A=(s+1)*(M-1)+y;g.push(S,_,A),g.push(_,T,A)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Yr(new Wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class nv extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cd,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cr extends He{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class r0 extends ms{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class il extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class iv extends il{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ic=new _e,_f=new N,bf=new N;class ph{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $c,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;_f.setFromMatrixPosition(t.matrixWorld),e.position.copy(_f),bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bf),e.updateMatrixWorld(),ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sv extends ph{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=zr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class rv extends il{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Tf=new _e,so=new N,sc=new N;class ov extends ph{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),so.setFromMatrixPosition(t.matrixWorld),i.position.copy(so),sc.copy(i.position),sc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sc),i.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Tf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf)}}class o0 extends il{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ov}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class av extends ph{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mh extends il{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new av}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wf(){return(typeof performance>"u"?Date:performance).now()}class cv extends _o{constructor(t=10,e=10,i=4473924,s=8947848){i=new te(i),s=new te(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,d=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const x=u===r?i:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}const h=new ye;h.setAttribute("position",new $t(l,3)),h.setAttribute("color",new $t(c,3));const f=new ms({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);class hv extends sh{constructor(t=null){super();const e=new oe;e.deleteAttribute("uv");const i=new He({side:_n}),s=new He;let r=5;t!==null&&t._useLegacyLights===!1&&(r=900);const o=new o0(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);const a=new Ht(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const l=new Ht(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);const c=new Ht(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);const h=new Ht(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);const f=new Ht(e,s);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);const u=new Ht(e,s);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const d=new Ht(e,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const g=new Ht(e,gr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);const x=new Ht(e,gr(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);const m=new Ht(e,gr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const p=new Ht(e,gr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const v=new Ht(e,gr(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const M=new Ht(e,gr(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function gr(n){const t=new Ve;return t.color.setScalar(n),t}class Do extends Ht{constructor(){const t=Do.SkyShader,e=new pn({name:t.name,uniforms:Gs.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:_n,depthWrite:!1});super(new oe(1,1,1),e),this.isSky=!0}}Do.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new N},up:{value:new N(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const a0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uv=new th(-1,1,1,-1,0,1);class fv extends ye{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const dv=new fv;class gh{constructor(t){this._mesh=new Ht(dv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class l0 extends Ys{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof pn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new pn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new gh(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ef extends Ys{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class pv extends Ys{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Tt);this._width=i.width,this._height=i.height,e=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new l0(a0),this.copyPass.material.blending=Zi,this.clock=new lv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ef!==void 0&&(o instanceof Ef?i=!0:o instanceof pv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gv extends Ys{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new te}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const xv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Gr extends Ys{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Tt(t.x,t.y):new Tt(256,256),this.clearColor=new te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(r,o,{type:fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new Xn(r,o,{type:fi});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Xn(r,o,{type:fi});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=xv;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=a0;this.copyUniforms=Gs.clone(h.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ks,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new te,this.oldClearAlpha=1,this.basic=new Ve,this.fsQuad=new gh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Tt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Gr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Gr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new pn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Tt(.5,.5)},direction:{value:new Tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new pn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Gr.BlurDirectionX=new Tt(1,0);Gr.BlurDirectionY=new Tt(0,1);const Mv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class c0 extends Ys{constructor(){super();const t=Mv;this.uniforms=Gs.clone(t.uniforms),this.material=new nv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new gh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===Ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Md?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vd&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const yn=.5144,vv={id:"f15",hangar:{L:340,W:29,H:12},name:"F-15C Eagle",short:"F-15C",role:"Air-superiority fighter",group:"Fighters",spec:{length:19.43,span:13.05,height:5.63,empty:12700,mtow:30845,engines:"2 × F100-PW-220",thrust:"2 × 106 kN (AB)"},mass:{min:12700,max:2e4,def:13500,step:100},fuelMax:6100,aero:{S:56.5,CLapp:1.04,CDg:.2,mu:.3,stall:30},engine:{count:2,dry:65,ab:106},approach:{glide:3,aoa:12,flare:!0,aerobrake:!0,xwind:30},handling:{wob:.7,freq:.8},gearH:1.75,gearLimit:3.6,hook:!0,model:{fus:{st:[[-9.83,1.2,.5,0,2.4],[-9,1.35,.55,0,2.5],[-7.5,1.55,.62,0,3],[-5,1.6,.78,0,3.4],[0,1.5,.85,0,3.4],[2,1.4,.85,.05,3.2],[4.5,.8,.85,.3,2.6],[5.5,.76,.8,.35,2.5],[7,.6,.6,.33,2.2],[8.6,.33,.33,.22,2],[9.6,0,0,.16,2]]},wing:{pts:[[1.4,1.5],[6.52,-3.6],[6.52,-5.1],[1.4,-6.6]],y:.3,th:.42,dih:-1},stab:{pts:[[1.4,-6.6],[4.3,-8.9],[4.3,-9.8],[1.4,-9.95]],y:.05,th:.2,dih:0},fins:[-1,1].map(n=>({x:n*1.45,y:.85,cant:2,th:.2,pts:[[0,-5.6],[3.05,-8.5],[3.05,-9.55],[0,-9.5]]})),intakes:[-1,1].map(n=>({x:n*1.42,y:-.05,z:4.7,w:1,h:1.35,len:4.6,kind:"box",rake:.55})),nozzles:[-1,1].map(n=>({x:n*.65,y:0,z:-9.83,r:.56,len:1.3,kind:"round"})),gear:[[0,3.55],[1.38,-1.87]],canopy:{y:.93,z:6,r:.5,h:.6,lf:1.5,la:2.1,pf:1.75,pa:1.7},cockpit:{x:0,y:1.27,z:6,layout:"f15",hud:"#5dff8f"},livery:{base:"#8a939a",patches:["#7d8994","#97a0a7"],text:"EAGLE",tag:"AF 86-0156"}}},yv={id:"f16",hangar:{L:400,W:25,H:11},name:"F-16C Fighting Falcon",short:"F-16C",role:"Multirole fighter",group:"Fighters",spec:{length:15.06,span:9.96,height:4.88,empty:8570,mtow:19187,engines:"1 × F110-GE-129",thrust:"131 kN (AB)"},mass:{min:8570,max:14e3,def:9e3,step:50},fuelMax:3200,aero:{S:27.87,CLapp:1.1,CDg:.13,mu:.3,stall:26},engine:{count:1,dry:76,ab:131},approach:{glide:3,aoa:13,flare:!0,aerobrake:!0,xwind:25},handling:{wob:.5,freq:1.1},gearH:1.8,gearLimit:3,hook:!0,model:{fus:{st:[[-7.76,.45,.45,0,2],[-6.9,.52,.5,0,2],[-5.5,.64,.66,0,2.3],[-3,.76,.8,0,2.6],[0,.76,.85,0,2.6],[2,.7,.85,.1,2.6],[3.8,.64,.75,.2,2.3],[5.2,.55,.55,.2,2],[6.6,.3,.3,.1,2],[7.3,0,0,.04,2]]},wing:{pts:[[.75,.2],[4.73,-3],[4.73,-4.1],[.75,-4.6]],y:-.05,th:.3,dih:0},lex:{pts:[[.5,4.1],[.98,.6],[.98,.2],[.5,.2]],y:.02,th:.1},stab:{pts:[[.55,-5.4],[2.79,-7.2],[2.79,-7.85],[.55,-7.65]],y:-.1,th:.16,dih:-10},fins:[{x:0,y:.6,cant:0,th:.22,pts:[[0,-3.6],[2.5,-5.8],[2.5,-6.9],[0,-7.2]]},...[-1,1].map(n=>({x:n*.42,y:-.45,cant:165,th:.1,pts:[[0,-5.1],[.65,-5.9],[.65,-6.5],[0,-6.6]]}))],intakes:[{x:0,y:-.98,z:2.75,w:1,h:.74,len:3.6,kind:"chin",rake:.35}],nozzles:[{x:0,y:0,z:-7.76,r:.5,len:1.1,kind:"round"}],tipRails:.25,gear:[[0,1.95],[1.18,-2.05]],canopy:{y:.7,z:4.2,r:.47,h:.62,lf:1.6,la:1.9,pf:1.8,pa:1.75},cockpit:{x:0,y:1.06,z:4.25,layout:"f16",hud:"#5dff8f"},livery:{base:"#7e8a92",patches:["#6f7b84","#8d98a0"],text:"VIPER",tag:"AF 90-0700"}}},Sv={id:"f18",hangar:{L:390,W:29,H:11},name:"F/A-18E Super Hornet",short:"F/A-18E",role:"Carrier strike fighter",group:"Fighters",spec:{length:18.31,span:13.62,height:4.88,empty:14552,mtow:29937,engines:"2 × F414-GE-400",thrust:"2 × 98 kN (AB)"},mass:{min:14552,max:21e3,def:15500,step:100},fuelMax:6560,aero:{S:46.45,CLapp:1.43,CDg:.14,mu:.3,stall:40},engine:{count:2,dry:62,ab:98},approach:{glide:3,aoa:8.1,flare:!1,aerobrake:!1,xwind:30},handling:{wob:.45,freq:1},gearH:1.6,gearLimit:7.6,hook:!0,navyHook:!0,model:{fus:{st:[[-9.31,.95,.5,0,2.5],[-7.5,1,.6,0,2.8],[-4,1.2,.8,0,3.2],[0,1.25,.85,0,3.2],[2.5,1.05,.85,.1,3],[4.8,.72,.85,.3,2.4],[6.4,.6,.65,.27,2.2],[8,.35,.35,.15,2],[9,0,0,.1,2]]},wing:{pts:[[1.6,.6],[6.81,-1.2],[6.81,-2.75],[1.6,-4.4]],y:.15,th:.4,dih:-3},lex:{pts:[[.62,5.6],[1.75,1.4],[1.75,.6],[.62,.6]],y:.24,th:.12},stab:{pts:[[1,-6],[3.6,-7.9],[3.6,-8.7],[1,-9.05]],y:0,th:.2,dih:-2},fins:[-1,1].map(n=>({x:n*1,y:.45,cant:20,th:.2,pts:[[0,-3.7],[3,-6.4],[3,-7.5],[0,-7.9]]})),intakes:[-1,1].map(n=>({x:n*1.08,y:-.42,z:2.7,w:.72,h:.92,len:3.2,kind:"caret",rake:.45})),nozzles:[-1,1].map(n=>({x:n*.56,y:0,z:-9.31,r:.5,len:1.2,kind:"round"})),gear:[[0,4.55],[1.6,-1.4]],canopy:{y:.92,z:5.15,r:.49,h:.59,lf:1.5,la:1.8,pf:1.75,pa:1.75},cockpit:{x:0,y:1.25,z:5.2,layout:"f18",hud:"#5dff8f"},livery:{base:"#8d969d",patches:["#848e95","#959ea4"],text:"NAVY",tag:"NK 202"}}},_v={id:"f22",hangar:{L:360,W:29,H:11},name:"F-22A Raptor",short:"F-22A",role:"Stealth air-dominance fighter",group:"Fighters",spec:{length:18.92,span:13.56,height:5.08,empty:19700,mtow:38e3,engines:"2 × F119-PW-100",thrust:"2 × 156 kN (AB)"},mass:{min:19700,max:27e3,def:20500,step:100},fuelMax:8200,aero:{S:78.04,CLapp:1.04,CDg:.16,mu:.3,stall:45},engine:{count:2,dry:116,ab:156},approach:{glide:3,aoa:12,flare:!0,aerobrake:!0,xwind:30},handling:{wob:.35,freq:1.2},gearH:1.6,gearLimit:3.6,hook:!0,model:{fus:{st:[[-9.62,1.3,.4,0,2],[-9,1.4,.45,0,2],[-7.5,1.8,.55,0,2.2],[-4,2.15,.7,0,2.3],[0,2.15,.76,0,2.3],[3,1.85,.8,.05,2.1],[5,1.05,.76,.25,1.75],[6.5,.85,.56,.2,1.65],[8.2,.45,.3,.1,1.6],[9.3,0,0,.04,1.6]]},wing:{pts:[[2,1.2],[6.78,-3.1],[6.78,-4.3],[2,-6.4]],y:.1,th:.36,dih:-3.25},stab:{pts:[[1.9,-6.1],[4.4,-8.1],[4.4,-8.9],[1.9,-9.45]],y:.05,th:.18,dih:0},fins:[-1,1].map(n=>({x:n*1.75,y:.7,cant:28,th:.2,pts:[[0,-4.8],[3.15,-7.3],[3.15,-8.5],[0,-8]]})),intakes:[-1,1].map(n=>({x:n*1.95,y:-.1,z:3.7,w:.9,h:1.1,len:3.6,kind:"caret",rake:.7})),nozzles:[-1,1].map(n=>({x:n*.78,y:0,z:-9.62,r:.5,h:.32,len:1.3,kind:"2d"})),gear:[[0,4.3],[1.62,-1.75]],canopy:{y:.75,z:5.65,r:.52,h:.62,lf:1.65,la:2.2,pf:1.75,pa:1.65,tint:12159546},cockpit:{x:0,y:1.1,z:5.7,layout:"f22",hud:"#62ff9a"},livery:{base:"#7f878c",patches:["#767e84","#888f94"],text:"RAPTOR",tag:"AF 05-4100"}}},bv={id:"f35",hangar:{L:430,W:26,H:10},name:"F-35A Lightning II",short:"F-35A",role:"Stealth multirole fighter",group:"Fighters",spec:{length:15.7,span:10.7,height:4.38,empty:13290,mtow:31800,engines:"1 × F135-PW-100",thrust:"191 kN (AB)"},mass:{min:13290,max:2e4,def:14e3,step:100},fuelMax:8280,aero:{S:42.7,CLapp:1.2,CDg:.14,mu:.3,stall:50},engine:{count:1,dry:125,ab:191},approach:{glide:3,aoa:12,flare:!0,aerobrake:!1,xwind:25},handling:{wob:.3,freq:1.3},gearH:1.45,gearLimit:3.3,hook:!0,model:{fus:{st:[[-8.1,.62,.55,0,2],[-7.4,.75,.6,0,2],[-6,1.15,.75,0,2.1],[-3.5,1.55,.95,0,2.3],[0,1.6,1,0,2.3],[2,1.45,.95,.1,2.1],[3.8,.95,.85,.25,1.9],[5.2,.78,.62,.25,1.8],[6.6,.42,.32,.12,1.7],[7.6,0,0,.04,1.7]]},wing:{pts:[[1.55,.6],[5.35,-1.9],[5.35,-3.2],[1.55,-4.9]],y:.05,th:.42,dih:0},stab:{pts:[[1.3,-5.2],[3.4,-6.7],[3.4,-7.5],[1.3,-8]],y:.05,th:.18,dih:0},fins:[-1,1].map(n=>({x:n*1.15,y:.75,cant:25,th:.18,pts:[[0,-3.6],[2.4,-5.6],[2.4,-6.6],[0,-6.4]]})),intakes:[-1,1].map(n=>({x:n*1.28,y:-.05,z:3.5,w:.75,h:.95,len:3,kind:"caret",rake:.55})),nozzles:[{x:0,y:0,z:-8.1,r:.62,len:1.25,kind:"round"}],gear:[[0,3.1],[1.6,-1.55]],canopy:{y:.83,z:4.35,r:.51,h:.6,lf:1.5,la:1.5,pf:1.75,pa:1.6,tint:12159546},cockpit:{x:0,y:1.16,z:4.4,layout:"f35",hud:"#7dffb0"},livery:{base:"#6f777c",patches:["#666e73","#788085"],text:"LIGHTNING",tag:"AF 12-5050"}}},xh=(n,t)=>n.map(([e,i])=>[i,e,e*t,0,2]),Tv={id:"falcon",hangar:{L:350,W:27,H:10},name:"FALCON F-1",short:"F-1",role:"Concept strike jet",group:"Concepts",spec:{length:14.2,span:11.2,height:4.3,empty:8e3,mtow:21e3,engines:"2 × TF-12 (podded)",thrust:"2 × 60 kN"},mass:{min:8e3,max:18e3,def:12e3,step:100},fuelMax:3e3,aero:{S:38,CLapp:1.32,CDg:.14,mu:.3,stall:22},engine:{count:2,dry:60,ab:0},approach:{glide:3,aoa:8,flare:!0,aerobrake:!1,xwind:28},handling:{wob:.6,freq:.9},gearH:1.5,gearLimit:3.3,hook:!1,model:{fus:{st:xh([[0,-7],[.3,-7],[.55,-6],[.8,-4.5],[1.05,-2],[1.1,0],[1.05,2.5],[.85,4.5],[.5,6],[.2,6.8],[0,7.2]],.9)},wing:{pts:[[.5,1.5],[5.6,-2.2],[5.6,-4],[.5,-2.2]],y:-.1,th:.22,dih:0},stab:{pts:[[.5,-5.6],[2.8,-7],[2.8,-7.7],[.4,-7.1]],y:.3,th:.12,dih:0},fins:[{x:0,y:.5,cant:0,th:.14,pts:[[0,-3.5],[2.3,-6.3],[2.3,-7],[0,-7]]}],engines:[{x:1.5,y:-.15,z:-4.3,r:.5,len:4.6}],gear:[[0,3.5],[1.8,-1]],canopy:{y:.7,z:3.85,r:.49,h:.6,lf:1.5,la:1.8,pf:1.75,pa:1.7},cockpit:{x:0,y:1.04,z:3.9,layout:"falcon",hud:"#5dff8f"},livery:{base:"#8e979c",patches:["#7a858b","#9fa8ad"],text:"FALCON",tag:"F-1"}}},wv={id:"atlas",hangar:{L:330,W:56,H:21},name:"ATLAS C-4",short:"C-4",role:"Heavy transport",group:"Concepts",spec:{length:34.5,span:38,height:14.6,empty:34e3,mtow:79e3,engines:"4 × TP-400 turboprop",thrust:"4 × 8 MW"},mass:{min:3e4,max:6e4,def:45e3,step:500},fuelMax:14e3,aero:{S:120,CLapp:1.6,CDg:.1,mu:.3,stall:16,reverse:1.6},engine:{count:4,dry:70,ab:0},approach:{glide:3,aoa:5,flare:!0,aerobrake:!1,xwind:30},handling:{wob:1,freq:.5},gearH:3.6,gearLimit:3,hook:!1,model:{fus:{st:xh([[0,-17],[.8,-17],[1.8,-15],[3,-10],[3.4,-3],[3.4,8],[2.9,12.5],[1.8,15.5],[0,17.5]],.92)},wing:{pts:[[2.5,4],[19,-.5],[19,-4],[2.5,-6.5]],y:2.1,th:.7,dih:0},stab:{pts:[[1,-12],[8,-15.5],[8,-17.5],[1,-16.5]],y:10.3,th:.3,dih:0},fins:[{x:0,y:2.2,cant:0,th:.3,pts:[[0,-9],[8.8,-15],[8.8,-17.5],[0,-17.5]]}],engines:[{x:7.5,y:.8,z:0,r:1.1,len:4.6},{x:13.5,y:.8,z:0,r:1.1,len:4.6}],gear:[[0,12],[3.2,-2],[3.2,-6]],sponson:{x:3.2,y:-2,z:-4,w:1.5,h:1.7,len:10},canopy:null,cockpit:{x:.55,y:1,z:14.7,layout:"atlas",hud:"#7dffb0"},livery:{base:"#7b8466",patches:["#6a7457","#8a9271"],text:"ATLAS",tag:"C-4"}}},Ev={id:"wasp",hangar:{L:90,W:27,H:9},name:"WASP V-2",short:"V-2",role:"Tilt-rotor VTOL",group:"Concepts",spec:{length:10.1,span:11.4,height:3.75,empty:3500,mtow:8e3,engines:"2 × T-9 turboshaft",thrust:"2 × 1.4 MW"},mass:{min:3500,max:7500,def:5200,step:50},fuelMax:1200,aero:{S:16,CLapp:4.5,CDg:.1,mu:.3,stall:18},engine:{count:2,dry:30,ab:0},approach:{glide:6,aoa:4,flare:!0,aerobrake:!1,xwind:20},handling:{wob:.8,freq:.7},gearH:1.35,gearLimit:3.5,hook:!1,vtol:{hoverMax:6200,vapp:40},model:{fus:{st:xh([[0,-5],[.3,-5],[.7,-3.5],[1,-1],[1,1.5],[.75,3.5],[.3,4.7],[0,5.1]],1)},wing:{pts:[[.6,1],[4,.4],[4,-1.4],[.6,-1.8]],y:.1,th:.15,dih:0},stab:{pts:[[.4,-3.6],[1.8,-4.5],[1.8,-5],[.3,-4.8]],y:.3,th:.1,dih:0},fins:[{x:0,y:.6,cant:0,th:.1,pts:[[0,-3],[1.8,-4.6],[1.8,-5],[0,-5]]}],engines:[{x:4,y:.35,z:-.4,r:.5,len:1.5}],rotors:[{x:4,y:1.3,z:-.4,r:1.7}],gear:[[0,2.7],[1.4,-1.35]],canopy:{y:.5,z:2.75,r:.62,h:.75,lf:1.45,la:1.5,pf:1.85,pa:1.8},cockpit:{x:0,y:.98,z:2.8,layout:"wasp",hud:"#7dffb0"},livery:{base:"#a39a82",patches:["#938a73","#b2a990"],text:"WASP",tag:"V-2"}}};function qe(n,t){const e=n.fus.st;if(t<=e[0][0]||t>=e[e.length-1][0])return{hw:0,hh:0,yc:0,n:2};for(let i=1;i<e.length;i++)if(t<=e[i][0]){const s=e[i-1],r=e[i],o=(t-s[0])/(r[0]-s[0]||1),a=o*o*(3-2*o),l=(c,h)=>s[c]+(r[c]-s[c])*h;return{hw:l(1,o),hh:l(2,o),yc:l(3,a),n:l(4,o)}}return{hw:0,hh:0,yc:0,n:2}}function Nc(n,t){const e=Math.cos(t),i=Math.sin(t),s=2/n.n;return[n.hw*Math.sign(i)*Math.abs(i)**s,n.yc+n.hh*Math.sign(e)*Math.abs(e)**s]}function Dc(n,t,e){return n.hw<=0||n.hh<=0?9:(Math.abs(t/n.hw)**n.n+Math.abs((e-n.yc)/n.hh)**n.n)**(1/n.n)}const Lv=n=>n.y+Math.max(...n.pts.map(t=>t[0]))*Math.cos(n.cant*Math.PI/180);function h0(n,t){const e=n.canopy;if(!e)return null;const i=t>e.z,s=Math.abs(t-e.z)/(i?e.lf:e.la);if(s>=1)return null;const r=i?e.pf:e.pa,o=(1-s**r)**(1/r);return{w:e.r*o,h:e.h*o,y:e.y}}function Lf(n,t){const e=1-Math.abs(t/n.hw)**n.n;return e<=0?null:n.yc+n.hh*e**(1/n.n)}function Br(n,t){const e=h0(n,t);if(!e)return null;const i=qe(n,t),s=Lf(i,e.w);if(s!==null&&s<=e.y)return{x:e.w,y:e.y,skirt:e.y-s,c:e};let r=0,o=Math.PI/2;const a=l=>{const c=e.w*Math.sin(l),h=Lf(i,c);return h===null||e.y+e.h*Math.cos(l)>h};if(s===null||!a(0))return s===null?{x:e.w,y:e.y,skirt:e.y-i.yc,c:e}:null;for(let l=0;l<24;l++){const c=(r+o)/2;a(c)?r=c:o=c}return{x:e.w*Math.sin(r),y:e.y+e.h*Math.cos(r),skirt:0,c:e}}function Av(n){const t=n.model,e=t.fus.st.map(s=>s[0]);n.z0=Math.min(...e),n.z1=Math.max(...e),n.length=n.z1-n.z0;const i=Math.max(...t.wing.pts.map(s=>s[0]))+(t.tipRails||0);return n.span=2*Math.max(i,...t.stab.pts.map(s=>s[0]),...(t.rotors||[]).map(s=>s.x+s.r)),n.tailH=n.gearH+Math.max(...t.fins.map(Lv)),n.gearTrack=2*Math.max(0,...t.gear.map(s=>s[0])),n.vtolCapable=!!n.vtol,n}const u0=[vv,yv,Sv,_v,bv,Tv,wv,Ev].map(Av),Uo=Object.fromEntries(u0.map(n=>[n.id,n])),f0=n=>({mass:n.mass.def,fuelPct:55,dL:0,dR:0,dT:0,dE:0,gear:100}),Af=new WeakMap;function Mh(n){let t=Af.get(n);return t||Af.set(n,t=Cv(n)),t}function Cv(n){const t=n.model,e=[];t.fus.st;const i=40,s=[],r=[];for(let l=0;l<=i;l++){const c=n.z0+(n.z1-n.z0)*l/i,h=qe(t,c);s.push([h.hw,c]),r.push([-h.hw,c])}e.push([...s,...r.reverse()]);const o=(l,c)=>l.map(([h,f])=>[c*h,f]);for(const l of[1,-1])if(e.push(o(t.wing.pts,l),o(t.stab.pts,l)),t.lex&&e.push(o(t.lex.pts,l)),t.tipRails){const c=t.wing.pts[1][0],h=t.wing.pts[1][1];e.push(o([[c,h+.4],[c+t.tipRails,h+.4],[c+t.tipRails,h-1.6],[c,h-1.6]],l))}for(const l of t.fins){const c=l.cant*Math.PI/180,h=Math.max(...l.pts.map(d=>d[0])),f=Math.sin(c)*h*Math.sign(l.x||1),u=l.pts.map(d=>d[1]);e.push([[l.x-.12,Math.max(...u)],[l.x+f+.12,Math.max(...u)-.3],[l.x+f+.12,Math.min(...u)],[l.x-.12,Math.min(...u)]])}for(const l of t.intakes||[])e.push([[l.x-l.w/2,l.z],[l.x+l.w/2,l.z],[l.x+l.w/2,l.z-l.len],[l.x-l.w/2,l.z-l.len]]);for(const l of t.engines||[])for(const c of l.x?[1,-1]:[1])e.push([[c*l.x-l.r,l.z+l.len/2],[c*l.x+l.r,l.z+l.len/2],[c*l.x+l.r,l.z-l.len/2],[c*l.x-l.r,l.z-l.len/2]]);const a=(t.rotors||[]).flatMap(l=>[[l.x,l.z,l.r],[-l.x,l.z,l.r]]);return{polys:e,circles:a}}const mo=9.81,d0=1.225,xr=n=>Math.max(0,Math.min(1,n)),Cf=Math.PI/180,Oe={aim:305,tdz:[150,914],cableFromEnd:457,overrun:300,cableRunout:290},p0=n=>n&&n.kind?n:{kind:"hangar",...n};function m0(n,t){const e=n.engine.count,i=t.dE;return e===1&&i>=70?{label:"FLAMEOUT",thrust:0,asym:0}:e>=2&&i>=50?{label:e===2?"SINGLE ENGINE":"ENGINES DEGRADED",thrust:(e-1)/e*(1-i/200),asym:e===2?1:.4}:{label:"NORMAL",thrust:1-i/250,asym:0}}function Rv(n,t,e,i=m0(n,e)){const s=Math.sqrt(2*t*mo/(d0*n.aero.S*n.aero.CLapp))/yn,r=Math.max(e.dL,e.dR)/100;return s*(1+.12*r+.04*e.dT/100)*(i.label==="FLAMEOUT"?1.15:i.label==="NORMAL"?1:1.05)}function Pv(n,t,e,i,s,r=0){const o=t.gear<25,a=.05,l=[{d:0,v:i,t:0}],c=o?.32*mo:n.aero.mu*mo*(.35+.65*t.gear/100),h=e.kind==="hangar"?.45*mo:0,f=(n.aero.reverse||0)*(t.dE>50?.5:1),u=e.kind==="runway"&&e.cable&&n.hook?[Oe.cableFromEnd,e.L-Oe.cableFromEnd]:[];let d=0,g=i,x=0,m=null,p=0;for(;g>0&&x<120;){const v=n.approach.aerobrake&&!o&&g>.6*i?2:1;let M=c+h+.5*d0*g*g*n.aero.S*n.aero.CDg*v/s+(g>10?f:0);if(!m)for(const S of u)r+d<S&&r+d+g*a>=S&&g>2&&(m={at:S,v:g},p=g*g/(2*Oe.cableRunout*(n.navyHook?.8:1)));m&&(M=Math.max(M,p));const y=Math.max(0,g-M*a);d+=(g+y)/2*a,g=y,x+=a,l.push({d,v:g,t:x,a:M})}return{dist:d,time:x,samples:l,cable:m}}function Iv(n,t,e){const i=p0(e),s=i.kind==="runway",r=t.mass+t.fuelPct/100*n.fuelMax,o=Math.max(t.dL,t.dR)/100,a=t.dE/100,l=m0(n,t),c=Rv(n,r,t,l),h=s&&i.head||0,f=s&&i.cross||0,u=!!n.vtol&&r<=n.vtol.hoverMax*(1-.5*a)&&t.dE<70,d=t.gear<25,g=u?"VERTICAL":d?"BELLY":"ROLLING",x=l.label==="FLAMEOUT"?6:n.approach.glide+(l.label==="NORMAL"?0:.5),m=g!=="VERTICAL"&&n.approach.flare,p=(m?.95:1)*c*yn,v=Math.max(5,p-h*yn),M=g==="VERTICAL"?0:Math.asin(Math.max(-.9,Math.min(.9,f/c)))/Cf,y=g==="VERTICAL"?1.2:(c*yn-h*yn)*Math.tan(x*Cf)*(m?.22:1),S=n.gearLimit*Math.max(.3,t.gear/100)*(d?.6:1);let _,T,A;s&&(T=Oe.tdz[0],A=Oe.tdz[1],_=g==="VERTICAL"?Oe.aim:Oe.aim+(m?v*1.4:0));const b=g==="VERTICAL"?{dist:3,time:2,samples:[{d:0,v:1.2,t:0},{d:3,v:0,t:2}],cable:null}:Pv(n,t,i,v,r,_||0);if(!s){T=n.length/2+4,A=i.L-b.dist-12-n.length/2;const Ft=A-T;_=Ft<0?T:T+Math.min(Ft*.25,30)}const E=b.dist,I=A-T,F=s?g==="VERTICAL"?_:Oe.aim:_-(m?Math.min(v*.8,Math.max(0,_-T+20)):0),j=(t.dR-t.dL)/100,P=j>=0?1:-1,G=f/n.approach.xwind,B=P*(Math.abs(j)*.12+(1-t.gear/100)*.04+t.dT/100*.05)*E+.015*E*Math.sign(f)*Math.min(2,Math.abs(G))-.015*E*l.asym,Y=2+n.span*.04,q=-B/2;let J,tt,mt,ft;s?(J=Math.max(0,i.W/2-n.gearTrack/2-3),tt=i.W/2-(n.gearTrack/2+Math.abs(B)/2+1),mt=1/0,ft=i.L-(_+E)):(J=Math.max(0,i.W/2-(n.span/2+Y)),tt=i.W/2-(n.span/2+Math.abs(B)/2+Y),mt=i.H-n.tailH-1.5,ft=A-_);const nt=1-.5*Math.max(t.dL,t.dR,t.dT,t.dE)/100-.3*(1-t.gear/100);let ot;if(s){ot=100*(.25*xr(ft/300)+.2*xr(tt/6)+.15*xr((S-y)/(S*.5))+.1*(_>=T&&_<=A?1:0)+.3*nt),ft<0&&(ot=Math.min(ot,ft<-300?20:40)),tt<0&&(ot=Math.min(ot,35)),y>S&&!d&&(ot=Math.min(ot,45)),Math.abs(f)>n.approach.xwind&&(ot=Math.min(ot,60));const Ft=Math.abs(f)/n.approach.xwind;ot-=30*Math.max(0,Math.min(1,Ft)-.55)/.45+1.5*Math.max(0,-h-3)}else ot=100*(.3*xr(ft/40)+.25*xr(tt/4)+.15*xr(mt/3)+.3*nt),(ft<0||tt<0||mt<0)&&(ot=Math.min(ot,35));ot=Math.max(0,ot),d&&(ot=Math.min(ot,55)),l.label==="FLAMEOUT"&&(ot=Math.min(ot,65));const Mt=[],vt=Ft=>Mt.push({level:"warn",text:Ft}),It=Ft=>Mt.push({level:"info",text:Ft});s?(ft<-300?vt(`BARRIER ENGAGEMENT: STOPS ${(-ft).toFixed(0)} M PAST RUNWAY END`):ft<0?vt(`OVERRUN: STOPS ${(-ft).toFixed(0)} M INTO OVERRUN AREA`):ft<300&&vt(`RUNWAY REMAINING THIN: ${ft.toFixed(0)} M`),tt<0&&vt(`RUNWAY EXCURSION RISK: ${(-tt).toFixed(1)} M OFF THE EDGE`),_>A&&vt("LONG LANDING: TOUCHDOWN PAST THE TOUCHDOWN ZONE"),y>S&&!d&&vt(`HARD LANDING: SINK ${y.toFixed(1)} M/S EXCEEDS ${S.toFixed(1)} M/S`),Math.abs(f)>n.approach.xwind?vt(`CROSSWIND ${Math.abs(f).toFixed(0)} KT EXCEEDS ${n.approach.xwind} KT LIMIT`):Math.abs(f)>.7*n.approach.xwind&&vt(`CROSSWIND ${Math.abs(f).toFixed(0)} KT: ${Math.round(100*Math.abs(f)/n.approach.xwind)}% OF ${n.approach.xwind} KT LIMIT`),h<-5&&vt(`TAILWIND ${(-h).toFixed(0)} KT: LONGER GROUND ROLL`),b.cable?It(`HOOK ENGAGES BAK-12 CABLE AT ${b.cable.at.toFixed(0)} M (${(b.cable.v/yn).toFixed(0)} KT)`):i.cable&&!n.hook&&It("NO TAILHOOK: ARRESTING CABLE UNAVAILABLE")):(ft<0?vt(`ROLLOUT EXCEEDS BAY BY ${(-ft).toFixed(0)} M`):ft<25&&vt(`REAR BUFFER THIN: ${ft.toFixed(0)} M`),tt<0?vt(`WINGTIP STRIKE RISK: ${(-tt).toFixed(1)} M SHORT`):tt<2&&vt(`LATERAL MARGIN THIN: ${tt.toFixed(1)} M`),mt<0?vt("TAIL CLEARANCE LOST"):mt<1.5&&vt("TAIL CLEARANCE THIN")),d?vt("GEAR COLLAPSE - BELLY LANDING"):t.gear<50&&vt("BRAKING DEGRADED"),o>.6&&vt("WING STRUCTURE NEAR LIMIT"),Math.abs(B)>.15*n.span&&vt(`ASYMMETRIC DRIFT ${Math.abs(B).toFixed(1)} M`),r>n.mass.max+.35*n.fuelMax&&vt("OVERWEIGHT LANDING"),l.label==="FLAMEOUT"?vt("ENGINE FLAMEOUT: STEEP GLIDE, NO GO-AROUND"):l.label!=="NORMAL"&&vt(`${l.label} APPROACH: REDUCED GO-AROUND THRUST`),n.vtol&&!u&&vt("HOVER LIMIT EXCEEDED - ROLLING LANDING"),Mt.some(Ft=>Ft.level==="warn")||Mt.unshift({level:"ok",text:"NO ACTIVE HAZARDS"});const Ot=n.engine.dry*n.engine.count*l.thrust*1e3/(r*mo),Pt=s?[{l:"Runway remaining",v:ft,good:300,d:0,u:"m"},{l:"Gear to runway edge",v:tt,good:6,d:1,u:"m"},{l:"Sink-rate margin",v:S-y,good:S*.5,d:1,u:"m/s"}]:[{l:"Length",v:ft,good:40,d:0,u:"m"},{l:"Width",v:tt,good:4,d:1,u:"m"},{l:"Height",v:mt,good:3,d:1,u:"m"}],Nt=ot>=70?"CLEAR":ot>=40?"MARGINAL":"ABORT";return{site:i.kind,mass:r,vref:c,vapp:g==="VERTICAL"?n.vtol.vapp:c,vtd:v,decel:E>0?v*v/(2*E):0,rollout:E,roll:b,drift:B,aim:q,aimS:F,margin:Y,cw:J,widM:tt,hgtM:mt,lenM:ft,tdMin:T,tdMax:A,win:I,td:_,score:ot,verdict:Nt,hazards:Mt,mode:g,belly:d,glide:x,flare:m,sink:y,sinkLim:S,crab:M,head:h,cross:f,gs:v,tw:Ot,power:l.label,margins:Pt,cable:b.cable}}const Os=Math.PI/180,vh=n=>n<25;function yh(n){const t=Math.max(1,n.gearH/1.5),e=n.span>20,i=n.gearH>3,s=Math.min(.65,(e?.3:.34)*t),r=.24*t;return{sc:t,dual:i,r:s,w:r,rNose:s*.78,stroke:.2*t,half:i?r*1.15:r/2}}const Rf=new WeakMap;function Uc(n){let t=Rf.get(n);if(t)return t;const e=yh(n);t=[];for(const[i,s]of n.model.gear)for(const r of i===0?[1]:[1,-1])t.push({x:r*i,z:s,r:i===0?e.rNose:e.r,half:e.half,nose:i===0});return Rf.set(n,t),t}const Pf=new WeakMap;function sl(n){let t=Pf.get(n);if(t)return t;const e=n.model;t=[];for(let i=0;i<=60;i++){const s=n.z0+.02+(n.length-.04)*i/60,r=qe(e,s);if(r.hh>0){t.push([0,r.yc-r.hh,s]);for(const o of[1,-1])t.push([o*r.hw*.7,r.yc-r.hh*.75,s])}}for(const i of e.nozzles||[])for(const s of[1,0,-1])t.push([i.x+s*i.r*.7,i.y-(i.h||i.r)*(s?.75:1),i.z]);for(const i of e.intakes||[])for(const s of[1,-1])for(const r of[i.z,i.z-i.len])t.push([i.x+s*i.w/2,i.y-i.h/2,r]);for(const i of[1,-1]){for(const s of e.engines||[])for(const r of[s.z+s.len/2,s.z-s.len/2])t.push([i*s.x,s.y-s.r,r]);for(const s of["wing","stab"]){const r=e[s];for(const[o,a]of r.pts)t.push([i*o,r.y+o*Math.tan((r.dih||0)*Os)-r.th*.25,a])}}for(const i of e.fins)if(i.cant>90)for(const[s,r]of i.pts)t.push([i.x+Math.sign(i.x||1)*Math.sin(i.cant*Os)*s,i.y+Math.cos(i.cant*Os)*s,r]);return Pf.set(n,t),t}const Oc=(n,t,e,i,s,r,o)=>(n*o+t*r)*i+e*s,g0=n=>Math.max(...sl(n).filter(t=>Math.abs(t[0])<3.5).map(t=>-t[1])),Nv=(n,t)=>vh(t)?g0(n):n.gearH;function Dv(n,t){let e=0;for(const i of sl(n))Math.abs(i[2]-t.z)<.6&&Math.abs(i[0])<3.5&&(e=Math.max(e,-i[1]));return Math.min(g0(n)-.04,e+t.r*.4)}function Sh(n,t,{alt:e=0,pitch:i=0,bank:s=0,sag:r=1}){const o=i*Os,a=s*Os,l=Math.cos(o),c=Math.sin(o),h=Math.cos(a),f=Math.sin(a);if(vh(t)){let S=1/0;for(const _ of sl(n))S=Math.min(S,Oc(..._,l,c,h,f));return{y:e-S,ext:Uc(n).map(()=>0)}}const u=n.gearH,{stroke:d}=yh(n),g=Math.abs(f*l),x=Math.sqrt(1-g*g),m=Uc(n),p=(S,_)=>Oc(S.x,-u+S.r-_,S.z,l,c,h,f)-S.r*x-S.half*g,v=d*(1-r);let M=-1/0;for(const S of m)S.nose||(M=Math.max(M,-p(S,v)));for(const S of m)S.nose&&(M=Math.max(M,-p(S,r<.001?d:-.15*d)));M+=e;const y=m.map(S=>{const _=M+p(S,0);return Math.max(-.15*d,Math.min(d,_/(h*l)))});return{y:M,ext:y}}function Uv(n,t,e){const{y:i}=Sh(n,t,e),s=(e.pitch||0)*Os,r=(e.bank||0)*Os;let o=1/0;for(const a of sl(n))o=Math.min(o,Oc(...a,Math.cos(s),Math.sin(s),Math.cos(r),Math.sin(r)));return i+o}const rc=new Map;function If(n,t=1){const e=`${n.id}|${t}`;if(rc.has(e))return rc.get(e);let i=0,s=30;for(let r=0;r<30;r++){const o=(i+s)/2;Uv(n,100,{pitch:o,sag:t})>0?i=o:s=o}return rc.set(e,i),i}const x0=n=>n<=0?0:1-Math.exp(-5*n)*(Math.cos(6*n)+.5*Math.sin(6*n)),Nf=Math.PI/180;function Ov(n,t,e,i){const s=p0(e),r=s.kind==="runway",o=Math.max(t.dL,t.dR,t.dT,t.dE)/100,a=(t.dR-t.dL)/100,l=i.mode==="VERTICAL",c=[],h=n.handling;let f=0;const u=Mt=>c.push({t:f,spark:!1,crab:0,...Mt}),d=(l?6:i.glide)*Nf,g=l?60+2*n.length:r?1500:140+3*n.length,x=6,m=h.wob*(.4+3.5*o)+Math.abs(i.cross||0)*.02,p=a*10,v=h.freq/16,M=Math.max(4,n.span*.6),y=l?0:n.approach.aoa,S=Math.ceil(g/2),_=i.flare?80:25,T=i.td-_,A=i.aimS??i.td,b=Math.tan(d),E=Math.max(0,i.td-A),I=i.flare?M:0,F=A-I/b,j=i.td-F,P=i.flare?1+E*b/Math.max(.1,I):1,G=Mt=>{const vt=Math.max(0,Math.min(1,1-(i.td-Mt)/Math.max(60,Math.min(j,260))));return vt*vt*(3-2*vt)},B=Mt=>l?x+b*(i.td-Mt):i.flare?Mt<F?b*(A-Mt):I*Math.pow(Math.max(0,1-(Mt-F)/j),P):Math.max(0,b*(i.td-Mt)),Y=y-i.glide,q=i.flare?Math.min(y+2,i.belly?5:If(n,0)-1.8):Y;for(let Mt=0;Mt<=S;Mt++){const vt=g*Mt/S,It=vt/g,Ot=i.td-g+vt,Pt=l?i.vapp*yn*(1-It)+.5:i.vref*yn-(i.flare?(1-Math.min(1,(i.td-Ot)/Math.max(30,j)))*.05*i.vref*yn:0),Nt=B(Ot),Ft=i.flare&&Ot>=F,k=l?Pt:Math.max(5,Pt-i.head*yn);Mt&&(f+=(Ot-c[c.length-1].s)/((k+c[c.length-1].gs)/2));const bt=Math.max(0,1-It*.8),st=Ft?Math.min(1,(Ot-F)/j):0;u({s:Ot,x:i.aim+m*Math.sin(vt*v)*bt*(1-.8*G(Ot)),alt:Nt,gs:k,pitch:l?8*(1-It):Y+(q-Y)*Math.sin(Math.PI/2*st),bank:(p+m*2*Math.cos(vt*v)*bt)*(1-(l?.7:.85)*G(Ot)),v:Pt,heading:0,phase:"APPROACH",spread:.4+m,crab:Ot<T?i.crab:i.crab*Math.max(0,1-(Ot-T)/_)})}let J=!1,tt,mt=-1;const ft=r?s.L+Oe.overrun:s.L;if(l){for(let Mt=x;Mt>0;Mt-=1.2*.25)f+=.25,u({s:i.td,x:i.aim,alt:Mt,gs:0,pitch:0,bank:p*.3*Math.min(1,Mt/3),v:0,heading:0,phase:"DESCENT",spread:.4+m*.3});f+=.25,tt=c.length,u({s:i.td,x:i.aim,alt:0,gs:0,pitch:0,bank:0,v:0,heading:0,phase:"STOPPED",spread:.4})}else{tt=c.length-1;const Mt=i.roll.samples,vt=Math.max(1,Math.round(.1/.05)),It=Mt[0].v,Ot=n.approach.aerobrake&&!i.belly,Pt=Ot?Math.min(y-2,If(n,1)-1.5):0,Nt=c[tt],Ft=Nt.x-i.aim,k=Ot?.5:.6,bt=i.head*yn/Math.max(1,It);for(let st=vt;st<Mt.length;st+=vt){const gt=Mt[st],D=Math.min(1,gt.d/Math.max(1,i.rollout)),ut=i.td+gt.d,ct=Math.exp(-gt.t/k),L=gt.v>.6*It?1:Math.max(0,(gt.v/It-.35)/.25),w=(Pt+(Nt.pitch-Pt)*ct)*(Ot?L*L*(3-2*L):1),H=Nt.bank*Math.exp(-gt.t/.35),ht=i.aim+i.drift*Math.pow(D,1.3)+Ft*Math.exp(-gt.t/1.2),yt=gt.v*(1+bt);if((r?ut+n.length/2>=ft-.5:ut+n.length/2>=s.L-.5)&&gt.v>1){J=!0,f=c[tt].t+gt.t,u({s:Math.min(ut,ft-n.length/2-.5),x:ht,alt:0,gs:0,pitch:w,bank:H,v:0,heading:0,phase:"IMPACT",spread:.6});break}f=c[tt].t+gt.t;const pt=i.cable&&ut>=i.cable.at?"ARRESTED":r&&ut>s.L?"OVERRUN":"ROLLOUT";pt==="ARRESTED"&&mt<0&&(mt=c.length),u({s:ut,x:ht,alt:0,gs:gt.v,pitch:Math.max(0,w),bank:H,v:yt,heading:0,phase:pt,spark:i.belly,spread:.4+o*1.5+Math.abs(i.drift)*.12*D+n.span*.02})}J||u({...c[c.length-1],v:0,gs:0,pitch:0,bank:0,phase:"STOPPED",spread:.6})}const nt=c.length-1,ot=c[nt];for(const Mt of[.7,1.4,2.5])c.push({...ot,t:ot.t+Mt,phase:J?"IMPACT":"STOPPED"});for(let Mt=0;Mt<c.length;Mt++){const vt=c[Mt+1],It=vt?vt.s-c[Mt].s:0,Ot=It>1e-6?Math.atan2(vt.x-c[Mt].x,It)/Nf:c[Mt-1]?c[Mt-1].heading-(c[Mt-1].crab||0):0;c[Mt].heading=Ot+(c[Mt].crab||0)}return{samples:c,duration:c[c.length-1].t,events:{td:tt,stop:nt,impact:J,cable:mt}}}const Fv=["s","x","alt","heading","pitch","bank","v","spread","gs","crab"];function Ha(n,t){const e=n.samples,i=Math.max(0,Math.min(t,n.duration));let s=0,r=e.length-1;for(;r-s>1;){const f=s+r>>1;e[f].t<=i?s=f:r=f}const o=e[s],a=e[r],l=a.t-o.t,c=l>1e-6?Math.min(1,Math.max(0,(i-o.t)/l)):0,h={phase:o.phase,spark:o.spark,t:i,vs:l>1e-6?(a.alt-o.alt)/l:0,sag:x0(i-e[n.events.td].t)};for(const f of Fv)h[f]=o[f]+(a[f]-o[f])*c;return h}const ii=n=>()=>(n=n*16807%2147483647)/2147483647,bn=(n,t)=>{const e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]},Nn=n=>{const t=new ni(n);return t.wrapS=t.wrapT=yo,t.anisotropy=8,t.colorSpace=Qe,t},Df={},$e=(n,t)=>Df[n]||(Df[n]=t()),oc=new Map,li=(n,t,e)=>{const i=`${n.uuid}|${t.toFixed(4)}|${e.toFixed(4)}`;if(!oc.has(i)){const s=n.clone();s.repeat.set(t,e),s.needsUpdate=!0,oc.set(i,s)}return oc.get(i)},va=n=>$e("panel"+n,()=>{const[t,e]=bn(512,512),i=ii(11);e.fillStyle="#e9eef0",e.fillRect(0,0,512,512);for(let s=0;s<70;s++)e.fillStyle=`rgba(0,0,0,${(i()*.07).toFixed(3)})`,e.fillRect((i()*8|0)*64,(i()*8|0)*64,64*(1+(i()*2|0)),64);e.strokeStyle="rgba(0,0,0,.5)",e.lineWidth=1.5;for(let s=0;s<=8;s++)e.beginPath(),e.moveTo(s*64,0),e.lineTo(s*64,512),e.stroke(),e.beginPath(),e.moveTo(0,s*64),e.lineTo(512,s*64),e.stroke();e.fillStyle="rgba(0,0,0,.4)";for(let s=0;s<=8;s++)for(let r=4;r<512;r+=16)e.fillRect(s*64+4,r,2,2),e.fillRect(r,s*64+4,2,2);e.lineWidth=1;for(let s=0;s<9;s++)e.strokeRect((i()*7|0)*64+10,(i()*7|0)*64+10,44,28);if(n){for(let s=0;s<16;s++){const r=i()*512,o=i()*512,a=40+i()*110,l=e.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(20,12,6,.8)"),l.addColorStop(1,"rgba(20,12,6,0)"),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2)}e.strokeStyle="rgba(255,255,255,.4)";for(let s=0;s<40;s++){const r=i()*512,o=i()*512;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(i()-.5)*90,o+(i()-.5)*90),e.stroke()}}return Nn(t)}),zv=()=>$e("floor",()=>{const[n,t]=bn(1024,1024),e=ii(5);t.fillStyle="#2c3538",t.fillRect(0,0,1024,1024);for(let i=0;i<9e3;i++){const s=e()*60|0;t.fillStyle=`rgba(${s+40},${s+50},${s+52},${(e()*.3).toFixed(2)})`,t.fillRect(e()*1024,e()*1024,1+e()*3,1+e()*3)}for(let i=0;i<22;i++){const s=e()*1024,r=e()*1024,o=20+e()*70,a=t.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(0,0,0,.35)"),a.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=a,t.fillRect(s-o,r-o,o*2,o*2)}t.strokeStyle="rgba(0,0,0,.65)",t.lineWidth=3;for(let i=0;i<=4;i++)t.beginPath(),t.moveTo(i*256,0),t.lineTo(i*256,1024),t.stroke(),t.beginPath(),t.moveTo(0,i*256),t.lineTo(1024,i*256),t.stroke();return Nn(n)}),kv=()=>$e("corr",()=>{const[n,t]=bn(128,128),e=ii(3);for(let i=0;i<128;i++){const s=128+70*Math.sin(i/128*Math.PI*8)|0;t.fillStyle=`rgb(${s},${s},${s})`,t.fillRect(i,0,1,128)}for(let i=0;i<500;i++)t.fillStyle=`rgba(0,0,0,${(e()*.12).toFixed(2)})`,t.fillRect(e()*128,e()*128,1,6+e()*20);return Nn(n)}),Gv=()=>$e("asph",()=>{const[n,t]=bn(512,512),e=ii(9);t.fillStyle="#1b2224",t.fillRect(0,0,512,512);for(let i=0;i<9e3;i++){const s=20+e()*40|0;t.fillStyle=`rgba(${s},${s+4},${s+6},.5)`,t.fillRect(e()*512,e()*512,1+e()*2,1+e()*2)}return Nn(n)}),Bv=()=>$e("fan",()=>{const[n,t]=bn(256,256);t.fillStyle="#0a0d0e",t.fillRect(0,0,256,256);for(let e=0;e<20;e++){const i=e/20*Math.PI*2;t.fillStyle=e%2?"#8b979a":"#5d696c",t.beginPath(),t.moveTo(128,128),t.arc(128,128,124,i,i+.24),t.closePath(),t.fill()}return t.fillStyle="#c3cdd0",t.beginPath(),t.arc(128,128,22,0,7),t.fill(),Nn(n)}),_h=(n="#ff9a3c",t="#161009")=>$e("stripe"+n,()=>{const[e,i]=bn(64,64);i.fillStyle=t,i.fillRect(0,0,64,64),i.fillStyle=n;for(let s=-64;s<128;s+=32)i.beginPath(),i.moveTo(s,64),i.lineTo(s+16,64),i.lineTo(s+80,0),i.lineTo(s+64,0),i.fill();return Nn(e)}),Wv=(n,t)=>$e("sign"+n,()=>{const[e,i]=bn(1024,256);return i.fillStyle="#041a1d",i.fillRect(0,0,1024,256),i.strokeStyle="#5ff3ff",i.lineWidth=6,i.strokeRect(10,10,1004,236),i.fillStyle="#5ff3ff",i.textAlign="center",i.font='bold 130px "IBM Plex Mono", monospace',i.fillText(n,512,150),i.font='36px "IBM Plex Mono", monospace',i.fillStyle="#ff9a3c",i.fillText(t,512,215),Nn(e)}),Hv=()=>$e("stain",()=>{const[n,t]=bn(128,128),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(0,0,0,.55)"),e.addColorStop(.6,"rgba(0,0,0,.2)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Nn(n)}),Vv=()=>$e("cone",()=>{const[n,t]=bn(4,128),e=t.createLinearGradient(0,0,0,128);return e.addColorStop(0,"#fff"),e.addColorStop(1,"#000"),t.fillStyle=e,t.fillRect(0,0,4,128),new ni(n)}),Uf=(n,t)=>$e("lv"+n.text+t,()=>{const[e,i]=bn(1024,512),s=ii(n.text.length*7+3);i.fillStyle=n.base,i.fillRect(0,0,1024,512),i.filter="blur(10px)";for(let r=0;r<26;r++)i.fillStyle=n.patches[r%2],i.globalAlpha=.7,i.beginPath(),i.ellipse(s()*1024,s()*512,60+s()*140,20+s()*50,s()*3,0,7),i.fill();i.filter="none",i.globalAlpha=1;for(let r=0;r<70;r++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,255,255"},${(s()*.02).toFixed(3)})`,i.fillRect(s()*1024,s()*512,2+s()*3,10+s()*30);if(t==="fuselage")for(const[r,o]of[[256,-Math.PI/2],[768,Math.PI/2]])i.save(),i.translate(r,330),i.rotate(o),i.textAlign="center",i.fillStyle="rgba(40,46,50,.55)",i.font='600 44px "IBM Plex Mono", monospace',i.fillText(n.text,0,0),i.font='26px "IBM Plex Mono", monospace',i.fillText(n.tag,0,32),i.strokeStyle="rgba(40,46,50,.5)",i.lineWidth=4,i.beginPath(),i.arc(0,-180,20,0,7),i.stroke(),i.fillStyle="rgba(40,46,50,.5)",i.beginPath(),i.arc(0,-180,6,0,7),i.fill(),i.fillStyle="rgba(40,46,50,.35)",i.font='12px "IBM Plex Mono", monospace',i.fillText("NO STEP",0,100),i.fillText("RESCUE",0,140),i.restore();else{i.fillStyle="rgba(40,46,50,.35)",i.font='12px "IBM Plex Mono", monospace';for(let r=0;r<6;r++)i.fillText("NO STEP",80+r%3*300,120+(r/3|0)*260);i.strokeStyle="rgba(40,46,50,.25)",i.lineWidth=2;for(let r=0;r<3;r++)i.beginPath(),i.moveTo(0,150+r*120),i.lineTo(1024,150+r*120),i.stroke()}return Nn(e)}),M0=()=>$e("dot",()=>{const[n,t]=bn(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ni(n)}),Xv=n=>$e("num"+n,()=>{const[t,e]=bn(512,512);e.clearRect(0,0,512,512),e.fillStyle="#eef0ec",e.font='700 300px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.save(),e.translate(256,256),e.scale(.75,1.45),e.fillText(n,0,0),e.restore();const i=new ni(t);return i.colorSpace=Qe,i.anisotropy=8,i});function bi(n,t,e,i){const s=ii(i),r=t,o=Array.from({length:e},(l,c)=>{const h=r<<c;return{n:h,v:Float32Array.from({length:h*h},s)}}),a=new Float32Array(n*n);for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=0,f=1,u=0;for(const{n:d,v:g}of o){const x=c/n*d,m=l/n*d,p=Math.floor(x),v=Math.floor(m),M=x-p,y=m-v,S=M*M*(3-2*M),_=y*y*(3-2*y),T=(A,b)=>g[(b%d+d)%d*d+(A%d+d)%d];h+=f*((T(p,v)*(1-S)+T(p+1,v)*S)*(1-_)+(T(p,v+1)*(1-S)+T(p+1,v+1)*S)*_),u+=f,f*=.5}a[l*n+c]=h/u}return a}const Zs=(n,t)=>{const[e,i]=bn(n,n),s=i.createImageData(n,n);for(let r=0;r<n*n;r++){const[o,a,l,c=255]=t(r);s.data.set([o,a,l,c],r*4)}return i.putImageData(s,0,0),[e,i]},v0=()=>$e("macro",()=>{const n=bi(256,4,5,77),[t]=Zs(256,i=>{const s=n[i]*255|0;return[s,s,s]}),e=Nn(t);return e.colorSpace=Hn,e}),jv=()=>$e("grass2",()=>{const t=bi(512,8,5,3),e=bi(512,32,3,9),i=ii(5),[s,r]=Zs(512,o=>{const a=t[o],l=e[o];return[104+40*a+18*l|0,108+34*a+14*l|0,72+20*a|0]});for(let o=0;o<16e3;o++){const a=70+i()*70|0;r.strokeStyle=`rgba(${a*.86|0},${a},${a*.6|0},${(.25+i()*.35).toFixed(2)})`,r.lineWidth=1;const l=i()*512,c=i()*512,h=-Math.PI/2+(i()-.5)*.9,f=3+i()*7;r.beginPath(),r.moveTo(l,c),r.lineTo(l+Math.cos(h)*f,c+Math.sin(h)*f),r.stroke()}for(let o=0;o<260;o++)r.fillStyle=`rgba(${i()<.5?"160,150,95":"70,64,40"},${(i()*.25).toFixed(2)})`,r.beginPath(),r.arc(i()*512,i()*512,1+i()*4,0,7),r.fill();return Nn(s)}),Yv=()=>$e("gravel",()=>{const t=ii(31),e=bi(512,8,4,12),[i,s]=Zs(512,r=>{const o=120+50*e[r]|0;return[o,o-4,o-10]});for(let r=0;r<22e3;r++){const o=80+t()*120|0;s.fillStyle=`rgb(${o},${o-3},${o-9})`;const a=1+t()*3.2;s.beginPath(),s.ellipse(t()*512,t()*512,a,a*(.6+t()*.4),t()*3,0,7),s.fill()}return Nn(i)}),Mr=()=>$e("asph2",()=>{const t=ii(19),e=bi(1024,8,6,4),i=bi(1024,64,2,8),[s,r]=Zs(1024,o=>{const a=66+26*e[o]+22*(i[o]-.5)|0;return[a,a+1,a+1]});for(let o=0;o<45e3;o++){const a=40+t()*110|0;r.fillStyle=`rgba(${a},${a},${a-2},${(.3+t()*.5).toFixed(2)})`,r.fillRect(t()*1024,t()*1024,1+t()*1.6,1+t()*1.6)}r.strokeStyle="rgba(20,20,20,.45)",r.lineWidth=2;for(const o of[0,512])r.beginPath(),r.moveTo(o,0),r.lineTo(o,1024),r.stroke();r.strokeStyle="rgba(16,16,16,.55)",r.lineWidth=2.5;for(let o=0;o<7;o++){let a=t()*1024,l=t()*1024;r.beginPath(),r.moveTo(a,l);for(let c=0;c<12;c++)a+=(t()-.5)*60,l+=t()*40,r.lineTo(a,l);r.stroke()}for(let o=0;o<3;o++)r.fillStyle=`rgba(30,30,30,${(.18+t()*.15).toFixed(2)})`,r.fillRect(t()*1024*.8,t()*1024*.8,60+t()*140,40+t()*120);return Nn(s)}),ac=()=>$e("conc3",()=>{const t=ii(23),e=bi(1024,8,6,6),i=bi(1024,2,3,2),s=Array.from({length:16},()=>(t()-.5)*9),[r,o]=Zs(1024,a=>{const l=a%1024,c=a/1024|0,h=150+26*e[a]+14*(i[a]-.5)+s[(l>>8)+(c>>8)*4]|0;return[h,h,h-4]});for(let a=0;a<4e4;a++){const l=115+t()*80|0;o.fillStyle=`rgba(${l},${l},${l-4},${(t()*.3).toFixed(2)})`,o.fillRect(t()*1024,t()*1024,1+t()*1.5,1+t()*1.5)}for(const a of[0,256,512,768])for(const[l,c]of[[2.2,.32],[5,.06]])o.strokeStyle=`rgba(46,45,42,${c})`,o.lineWidth=l,o.beginPath(),o.moveTo(a,0),o.lineTo(a,1024),o.moveTo(0,a),o.lineTo(1024,a),o.stroke();o.strokeStyle="rgba(40,40,38,.22)",o.lineWidth=1;for(let a=0;a<22;a++){let l=t()*1024,c=t()*1024;o.beginPath(),o.moveTo(l,c);for(let h=0;h<6;h++)l+=(t()-.5)*40,c+=(t()-.5)*40,o.lineTo(l,c);o.stroke()}for(let a=0;a<16;a++){const l=t()*1024,c=t()*1024,h=25+t()*80,f=o.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,`rgba(${t()<.5?"60,55,45":"35,33,30"},.14)`),f.addColorStop(1,"rgba(60,55,45,0)"),o.fillStyle=f,o.fillRect(l-h,c-h,h*2,h*2)}return Nn(r)}),Of=()=>$e("worn",()=>{const t=bi(256,8,5,41),e=bi(256,32,3,43),[i]=Zs(256,r=>{const o=Math.max(0,Math.min(255,(t[r]*.7+e[r]*.5-.28)*600))|0;return[o,o,o]}),s=Nn(i);return s.colorSpace=Hn,s}),Zv=()=>$e("tyre",()=>{const[n,t]=bn(128,1024),e=ii(51);t.clearRect(0,0,128,1024);for(let s=0;s<18;s++){const r=8+e()*112,o=2+e()*7,a=e()*300,l=500+e()*520,c=t.createLinearGradient(0,a,0,l);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.15,`rgba(0,0,0,${(.4+e()*.5).toFixed(2)})`),c.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(r,a,o,l-a)}const i=new ni(n);return i.wrapS=i.wrapT=hi,i}),Ff=()=>$e("ao",()=>{const[t,e]=bn(128,128),i=e.createImageData(128,128);for(let s=0;s<128;s++)for(let r=0;r<128;r++){const o=Math.min(r,s,127-r,127-s)/64,a=Math.max(0,Math.min(1,o*3.2))**1.5;i.data.set([0,0,0,a*200],(s*128+r)*4)}return e.putImageData(i,0,0),new ni(t)}),Kv=n=>$e("fac"+n,()=>{const e=ii(n.length*17+3),i=bi(512,4,5,n.length+60),s={office:[178,172,160],clad:[196,199,196],concrete:[168,164,154],door:[126,134,136],rollup:[190,192,188],roof:[150,154,154],shaft:[176,172,164],has:[150,147,138]}[n],[r,o]=Zs(512,l=>{const c=.86+.2*i[l];return s.map(h=>Math.min(255,h*c)|0)});if(n==="clad"||n==="roof"||n==="door"){const l=n==="roof"?21:11;for(let c=0;c<512;c+=l)o.fillStyle="rgba(0,0,0,.16)",o.fillRect(c,0,2,512),o.fillStyle="rgba(255,255,255,.12)",o.fillRect(c+3,0,2,512)}if(n==="door"){o.strokeStyle="rgba(30,35,36,.6)",o.lineWidth=4;for(const l of[0,256])o.beginPath(),o.moveTo(l,0),o.lineTo(l,512),o.stroke();for(const l of[128,256,384])o.fillStyle="rgba(0,0,0,.08)",o.fillRect(0,l,512,3)}if(n==="rollup")for(let l=0;l<512;l+=12)o.fillStyle="rgba(0,0,0,.18)",o.fillRect(0,l,512,2);if(n==="office"||n==="shaft"){const l=n==="office"?6:1,c=n==="office"?3:8;for(let h=0;h<c;h++)for(let f=0;f<l;f++){const u=n==="office"?58:60,d=n==="office"?70:34,g=(f+.5)*512/l-u/2,x=(h+.5)*512/c-d/2,m=o.createLinearGradient(g,x,g+u,x+d);m.addColorStop(0,"#2d3a42"),m.addColorStop(.6,"#53656e"),m.addColorStop(1,"#2a343a"),o.fillStyle="#5b5f60",o.fillRect(g-3,x-3,u+6,d+6),o.fillStyle=m,o.fillRect(g,x,u,d),o.fillStyle="rgba(0,0,0,.25)",o.fillRect(g+u/2-1,x,2,d),e()<.3&&(o.fillStyle="rgba(230,220,190,.18)",o.fillRect(g+4,x+4,u-8,d*.4))}}if(n==="concrete"||n==="has"){o.strokeStyle="rgba(0,0,0,.12)",o.lineWidth=1;for(let l=0;l<512;l+=64)o.beginPath(),o.moveTo(0,l),o.lineTo(512,l),o.stroke()}for(let l=0;l<40;l++){const c=e()*512,h=2+e()*10,f=30+e()*220,u=o.createLinearGradient(0,0,0,f);u.addColorStop(0,"rgba(40,36,30,.22)"),u.addColorStop(1,"rgba(40,36,30,0)"),o.fillStyle=u,o.fillRect(c,0,h,f)}const a=o.createLinearGradient(0,512*.82,0,512);return a.addColorStop(0,"rgba(30,28,22,0)"),a.addColorStop(1,"rgba(30,28,22,.35)"),o.fillStyle=a,o.fillRect(0,512*.82,512,512*.18),Nn(r)}),qv=()=>$e("chain",()=>{const[n,t]=bn(64,64);t.clearRect(0,0,64,64),t.strokeStyle="rgba(150,155,155,1)",t.lineWidth=2,t.beginPath(),t.moveTo(0,32),t.lineTo(32,0),t.lineTo(64,32),t.lineTo(32,64),t.closePath(),t.stroke();const e=new ni(n);return e.wrapS=e.wrapT=yo,e.anisotropy=4,e}),Qv=n=>$e("cloud"+n,()=>{const[i,s]=bn(512,256),r=ii(n*97+1);s.clearRect(0,0,512,256);const o=256*.78;for(let c=0;c<160;c++){const h=.12+.76*r(),f=Math.sin(h*Math.PI)**.8,u=512*h,d=10+r()*34*(.5+f),g=o-d*.6-r()*f*256*.42,x=s.createRadialGradient(u-d*.2,g-d*.35,d*.05,u,g,d),m=228-(g>o-40?22:0)|0;x.addColorStop(0,"rgba(255,255,255,.34)"),x.addColorStop(.55,`rgba(${m},${m+3},${m+8},.22)`),x.addColorStop(1,"rgba(220,226,234,0)"),s.fillStyle=x,s.beginPath(),s.arc(u,g,d,0,7),s.fill()}s.globalCompositeOperation="destination-out";const a=s.createLinearGradient(0,o-14,0,o+6);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),s.fillStyle=a,s.fillRect(0,o-14,512,256);const l=new ni(i);return l.colorSpace=Qe,l}),zf=(n,t)=>$e("sg"+n+t,()=>{const[e,i]=bn(256,64),s={loc:["#111","#f2d31b"],dir:["#f2d31b","#111"],hold:["#c81d1d","#fff"],white:["#1d2a33","#e8ecee"],dist:["#121212","#f2f2f2"]}[t];i.fillStyle=s[0],i.fillRect(0,0,256,64),i.strokeStyle=s[1],i.lineWidth=3,i.strokeRect(5,5,246,54),i.fillStyle=s[1],i.font="700 40px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,34);const r=new ni(e);return r.colorSpace=Qe,r.anisotropy=4,r});function y0(n,t){const e=Object.keys(n.attributes),i=e.map(u=>n.attributes[u].itemSize),s=e.map(u=>Array.from(n.attributes[u].array)),r=s[e.indexOf("position")],o=n.index.array,a=[],l=(u,d,g)=>{const x=r.length/3;return e.forEach((m,p)=>{const v=i[p],M=s[p];for(let y=0;y<v;y++)M.push(M[u*v+y]+(M[d*v+y]-M[u*v+y])*g)}),x},c=(u,d)=>{const g=u.map(p=>d(r[p*3],r[p*3+1],r[p*3+2])),x=[],m=[];for(let p=0;p<u.length;p++){const v=(p+1)%u.length;if((g[p]<0?x:m).push(u[p]),g[p]<0!=g[v]<0){const M=l(u[p],u[v],g[p]/(g[p]-g[v]));x.push(M),m.push(M)}}return[x,m]};let h=[];for(let u=0;u<o.length;u+=3)h.push([o[u],o[u+1],o[u+2]]);for(const u of t){const d=[];for(const g of h){if(u.some(m=>g.every(p=>m(r[p*3],r[p*3+1],r[p*3+2])>=0))){d.push(g);continue}let x=g;for(const m of u){const[p,v]=c(x,m);if(v.length>2&&d.push(v),x=p,x.length<3)break}}h=d}for(const u of h)for(let d=1;d<u.length-1;d++)a.push(u[0],u[d],u[d+1]);const f=new ye;return e.forEach((u,d)=>f.setAttribute(u,new $t(s[d],i[d]))),f.setIndex(a),f}function Jv(n){return[(e,i,s)=>{const r=h0(n,s);return!r||r.w<.001||i<qe(n,s).yc?1:i>r.y?Math.hypot(e/r.w,(i-r.y)/r.h)-1:Math.abs(e)/r.w-1}]}const Sn=(n,t=!1)=>{const e=n[0].length,i=[],s=[],r=[];n.forEach((a,l)=>a.forEach((c,h)=>{i.push(...c),s.push(h/(e-1),l/(n.length-1))}));for(let a=0;a<n.length-1;a++)for(let l=0;l<e-1;l++){const c=a*e+l,h=c+e;t?r.push(c,c+1,h,c+1,h+1,h):r.push(c,h,c+1,c+1,h,h+1)}const o=new ye;return o.setAttribute("position",new $t(i,3)),o.setAttribute("uv",new $t(s,2)),o.setIndex(r),o.computeVertexNormals(),o},kf=(n,t,e=0)=>{const i=Math.atan2(n.x/n.c.w,(n.y-n.c.y)/n.c.h),s=i*t,r=Math.max(.001,n.c.w-e),o=Math.max(.001,n.c.h-e);return[r*Math.sin(s),n.c.y+o*Math.cos(s)]};function $v(n,t=[]){const e=n.canopy,i=64,s=[];for(let f=0;f<=i;f++){const u=-Math.cos(Math.PI*f/i),d=e.z+(u>0?u*e.lf:u*e.la)*.9985,g=Br(n,d);g&&s.push({...g,z:d})}const r=f=>s.map(u=>Array.from({length:37},(d,g)=>{const[x,m]=kf(u,g/18-1,f);return[x,m,u.z]})),o=Sn(r(0)),a=Sn(r(.008)),l=[1,-1].map(f=>Sn(s.map(u=>[[f*(u.x+.002),u.y+.004,u.z],[f*(u.x+.006),u.y-u.skirt*.5,u.z],[f*(u.x+.004),u.y-u.skirt-.02,u.z]]),f>0)),c=[1,-1].map(f=>new Yr(new No(s.filter((u,d)=>d%2===0||d===s.length-1).map(u=>new N(f*u.x,u.y,u.z))),90,.017,6)),h=t.map(f=>{const u=n.cockpit.z+f.dz,d=[];for(let x=0;x<=40;x++){const m=(y,S)=>{const _=Br(n,u+y);if(!_)return null;const[T,A]=kf(_,x/20-1,S);return[T,A,u+y]},p=f.w/2,v=f.t,M=[m(-p,-.004),m(p,-.004),m(p,v),m(-p,v),m(-p,-.004)];if(M.some(y=>!y))return null;d.push(M)}const g=Sn(d,!0).toNonIndexed();return g.computeVertexNormals(),g}).filter(Boolean);return{glass:o,inner:a,skirt:l,rail:c,bow:h,sills:s}}function S0(n,t){const e=(i,s)=>{const r=i*Math.PI/180,o=Math.cos(r),a=-Math.sin(r);return(l,c,h)=>s*(l*o+(h-n.z)*a)};return[e(t.a1,1),e(t.a0,-1),(i,s)=>s-t.y1,(i,s)=>t.y0-s,(i,s,r)=>{const o=(t.a0+t.a1)/2*Math.PI/180;return-(i*Math.sin(o)+(r-n.z)*Math.cos(o))}]}function ty(n,t,e,i,s=0){const r=e*Math.PI/180;let o=0,a=6;for(let l=0;l<36;l++){const c=(o+a)/2;Dc(qe(n,t.z+c*Math.cos(r)),c*Math.sin(r),i)<1?o=c:a=c}return[(o-s)*Math.sin(r),i,t.z+(o-s)*Math.cos(r)]}function _0(n,t,e=.07){const i=[],s=[];for(const r of t.panes){const o=(c,h,f)=>ty(n,t,r.a0+(r.a1-r.a0)*c,r.y0+(r.y1-r.y0)*h,f);i.push(Sn(Array.from({length:9},(c,h)=>Array.from({length:13},(f,u)=>o(u/12,h/8,.025))),!0));const a=[];for(let c=0;c<12;c++)a.push([c/12,0]);for(let c=0;c<8;c++)a.push([1,c/8]);for(let c=12;c>0;c--)a.push([c/12,1]);for(let c=8;c>=0;c--)a.push([0,c/8]);const l=Sn([-.006,e].map(c=>a.map(([h,f])=>o(h,f,c)))).toNonIndexed();l.computeVertexNormals(),s.push(l)}return{glass:i,frame:s}}function Hi(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<n.length;++u){const d=n[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Gf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);const g=Gf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Gf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}const o=new t(r);let a=0;for(let c=0;c<n.length;++c)o.set(n[c].array,a),a+=n[c].array.length;const l=new Pe(o,e,i);return s!==void 0&&(l.gpuType=s),l}function ey(n,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count;let o=0;const a=Object.keys(n.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){const y=a[v],S=n.attributes[y];l[y]=new Pe(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const _=n.morphAttributes[y];_&&(c[y]=new Pe(new _.array.constructor(_.count*_.itemSize),_.itemSize,_.normalized))}const d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=d*x;for(let v=0;v<r;v++){const M=i?i.getX(v):v;let y="";for(let S=0,_=a.length;S<_;S++){const T=a[S],A=n.getAttribute(T),b=A.itemSize;for(let E=0;E<b;E++)y+=`${~~(A[f[E]](M)*x+m)},`}if(y in e)h.push(e[y]);else{for(let S=0,_=a.length;S<_;S++){const T=a[S],A=n.getAttribute(T),b=n.morphAttributes[T],E=A.itemSize,I=l[T],F=c[T];for(let j=0;j<E;j++){const P=f[j],G=u[j];if(I[G](o,A[P](M)),b)for(let B=0,Y=b.length;B<Y;B++)F[B][G](o,b[B][P](M))}}e[y]=o,h.push(o),o++}}const p=n.clone();for(const v in n.attributes){const M=l[v];if(p.setAttribute(v,new Pe(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),v in c)for(let y=0;y<c[v].length;y++){const S=c[v][y];p.morphAttributes[v][y]=new Pe(S.array.slice(0,o*S.itemSize),S.itemSize,S.normalized)}}return p.setIndex(h),p}const ro=new N;function oi(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ro.copy(t),ro[i]=0,ro.normalize();const c=.5*o/(o+a),h=1-ro.angleTo(n)/l;return Math.sign(ro[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Li extends oe{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new N,l=new N,c=new N(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new N,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),u[p+0]=oi(g,l,"z","y",r,i),u[p+1]=1-oi(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-oi(g,l,"z","y",r,i),u[p+1]=1-oi(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-oi(g,l,"x","z",r,t),u[p+1]=oi(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[p+0]=1-oi(g,l,"x","z",r,t),u[p+1]=1-oi(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[p+0]=1-oi(g,l,"x","y",r,t),u[p+1]=1-oi(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=oi(g,l,"x","y",r,t),u[p+1]=1-oi(g,l,"y","x",r,e);break}}}const lc=new Map,Oo=(n,t)=>(lc.has(n)||lc.set(n,t()),lc.get(n)),jt=(n,t,e,i=.004)=>Oo(`b${n}|${t}|${e}|${i}`,()=>i?new Li(n,t,e,2,Math.min(i,n/2.01,t/2.01,e/2.01)):new oe(n,t,e)),Ne=(n,t,e,i=16)=>Oo(`c${n}|${t}|${e}|${i}`,()=>new fe(n,t,e,i)),go=(n,t=14)=>Oo(`s${n}|${t}`,()=>new zn(n,t,Math.round(t*.7))),Eo=(n,t,e=12)=>Oo(`k${n}|${t}|${e}`,()=>new hh(n,t,5,e)),Va=(n,t,e=28)=>Oo(`t${n}|${t}|${e}`,()=>new ds(n,t,6,e)),Bf=new En,Wf=new an,ny=new N(1,1,1),iy=(n,t,e)=>{const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};class Lo{constructor(t=!0){this.bins=new Map,this.stack=[new _e],this.ao=t}get m(){return this.stack[this.stack.length-1]}at(t,e,i){this.stack.push(new _e().multiplyMatrices(this.m,new _e().compose(new N(...t),Wf.setFromEuler(Bf.set(...e||[0,0,0])).clone(),ny))),i(),this.stack.pop()}add(t,e,i,s=[0,0,0],r=[0,0,0],o=[1,1,1]){const a=e.clone();for(const u of Object.keys(a.attributes))["position","normal","uv"].includes(u)||a.deleteAttribute(u);a.applyMatrix4(new _e().multiplyMatrices(this.m,new _e().compose(new N(...s),Wf.setFromEuler(Bf.set(...r)).clone(),new N(...o))));const l=a.attributes.position.count,c=new te(i),h=new Float32Array(l*3),f=a.attributes.position;for(let u=0;u<l;u++){const d=this.ao?1-.74*iy(.28,1.02,-f.getY(u)):1;h[u*3]=c.r*d,h[u*3+1]=c.g*d,h[u*3+2]=c.b*d}a.setAttribute("color",new Pe(h,3)),a.index||a.setIndex([...Array(l).keys()]),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(a)}rod(t,e,i,s,r,o=10,a=r){const l=new N(...i),c=new N(...s),h=c.clone().sub(l),f=h.length(),u=new En().setFromQuaternion(new an().setFromUnitVectors(new N(0,1,0),h.normalize()));this.add(t,new fe(a,r,f,o),e,l.add(c).multiplyScalar(.5).toArray(),[u.x,u.y,u.z])}tube(t,e,i,s,r=24,o=8){this.add(t,new Yr(new No(i.map(a=>new N(...a))),r,s,o),e)}build(t){const e=[];for(const[i,s]of this.bins){const r=Hi(s,!1),o=new Ht(r,t[i]);o.name="ck-"+i,e.push(o)}return e}}function b0(n,t,e){for(let i=e;i>60;i*=.96){let s=[[0,0,t,t]];const r=new Map;let o=!0;for(const a of[...n].sort((l,c)=>Math.max(c.w,c.h)-Math.max(l.w,l.h))){const l=Math.ceil(a.w*i)+4,c=Math.ceil(a.h*i)+4,h=s.reduce((x,m,p)=>m[2]>=l&&m[3]>=c&&(x<0||Math.min(m[2]-l,m[3]-c)<Math.min(s[x][2]-l,s[x][3]-c))?p:x,-1);if(h<0){o=!1;break}const[f,u,d,g]=s.splice(h,1)[0];r.set(a,{x:f+2,y:u+2,w:l-4,h:c-4}),d-l>g-c?s.push([f+l,u,d-l,g],[f,u+c,l,g-c]):s.push([f+l,u,d-l,c],[f,u+c,d,g-c])}if(o)return{scale:i,at:r}}throw new Error("atlas overflow")}function T0(n,t,e){const i=n.clone(),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t.x+s.getX(r)*t.w)/e,1-(t.y+(1-s.getY(r))*t.h)/e);return i}const Fc=n=>{const t=document.createElement("canvas");return t.width=t.height=n,t},wi=Math.PI/180,me="#39f07a",Ti="#4fe3f2",fn="#eef4f2",ai="#ffd23c",cc="#ff62dc",xi="#ff4a3c",Hf="#5d7a70",sy=(n,t,e=600)=>{n.font=`${e} ${Math.max(5,t).toFixed(1)}px "IBM Plex Mono", ui-monospace, Menlo, monospace`},re=(n,t,e,i,s,r=me,o="center")=>{sy(n,s),n.fillStyle=r,n.textAlign=o,n.textBaseline="middle",n.fillText(t,e,i)},De=(n,t,e,i=1.5)=>{n.strokeStyle=e,n.lineWidth=i,n.beginPath(),t.forEach(([s,r],o)=>o?n.lineTo(s,r):n.moveTo(s,r)),n.stroke()},Tn=(n,t,e,i="#020504")=>{n.fillStyle=i,n.fillRect(0,0,t,e)},oo=n=>String(Math.round((n%360+360)%360)%360).padStart(3,"0"),Cs=(n,t,e)=>Math.max(0,Math.min(1,(n-t)/(e-t)));function Vf(n,t,e,i,s,r=t/2,o=e/2,a="#2f78c4",l="#7b4f2a"){n.save(),n.translate(r,o),n.rotate(-i.roll*wi);const c=i.pitch*s,h=2*(t+e);n.fillStyle=a,n.fillRect(-h,-h,2*h,h+c),n.fillStyle=l,n.fillRect(-h,c,2*h,h),De(n,[[-h,c],[h,c]],"#fff",1.5);for(let f=-30;f<=30;f+=5){if(!f)continue;const u=(i.pitch-f)*s,d=(f%10?.09:.17)*t;Math.abs(u)>e||(De(n,[[-d,u],[d,u]],"#fff",1),f%10===0&&re(n,Math.abs(f),d+t*.05,u,t*.045,"#fff"))}n.restore()}const Xf=(n,t,e,i,s=ai)=>{De(n,[[t-i,e],[t-i*.35,e],[t-i*.35,e+i*.14]],s,2.5),De(n,[[t+i,e],[t+i*.35,e],[t+i*.35,e+i*.14]],s,2.5),n.fillStyle=s,n.fillRect(t-2,e-2,4,4)};function jf(n,t,e,i,s,r,o,a,l,c=fn,h=f=>f){n.save(),n.beginPath(),n.rect(t,e,i,s),n.clip(),n.fillStyle="rgba(0,0,0,.45)",n.fillRect(t,e,i,s);const f=s/a,u=e+s/2;for(let g=Math.floor((r-a/2)/o)*o;g<=r+a/2;g+=o){const x=u-(g-r)*f,m=l?t+i:t;De(n,[[m,x],[m+(l?-1:1)*i*.18,x]],c,1),(g>=0||!l)&&re(n,h(g),l?t+i*.74:t+i*.26,x,i*.25,c,l?"right":"left")}n.restore();const d=i*.42;n.fillStyle="#000",n.strokeStyle=c,n.lineWidth=1.2,n.fillRect(t,u-d/2,i,d),n.strokeRect(t,u-d/2,i,d),re(n,h(Math.round(r)),t+i/2,u,i*.34,c)}function ry(n,t,e,i,s,r){const{polys:o}=Mh(t),a=s/Math.max(t.length,t.span),l=(t.z0+t.z1)/2,c=d=>d>60?xi:d>30?ai:d>5?"#b9e35a":me,h=t.model.wing.pts,f=t.model.stab.pts[0][1],u=[[-9e3,9e3,-9e3,9e3,me],[-9e3,-t.model.wing.pts[0][0],f,h[0][1],c(r.dmg.dR)],[t.model.wing.pts[0][0],9e3,f,h[0][1],c(r.dmg.dL)],[-9e3,9e3,-9e3,f,c(Math.max(r.dmg.dT,r.dmg.dE*.6))]];n.save(),n.translate(e,i),n.scale(-a,-a),n.translate(0,-l);for(const[d,g,x,m,p]of u){n.save(),n.beginPath(),n.rect(d,x,g-d,m-x),n.clip(),n.strokeStyle=p,n.fillStyle=p===me?"rgba(57,240,122,.14)":p+"66",n.lineWidth=1.4/a;for(const v of o)n.beginPath(),v.forEach(([M,y],S)=>S?n.lineTo(M,y):n.moveTo(M,y)),n.closePath(),n.fill(),n.stroke();n.restore()}n.restore()}const oy=(n,t,e,i,s)=>{const r=s.gear<25,o=s.gear<50,a=r?xi:o?ai:me;n.strokeStyle=a,n.lineWidth=1.5,n.strokeRect(t,e,i,i*.34),re(n,r?"GEAR UNSAFE":"GEAR DOWN",t+i/2,e+i*.18,i*.125,a)},Xa={pfd(n,t,e,i){Vf(n,t,e,i,e/46);const s=t*.2;jf(n,t*.02,e*.14,s,e*.66,i.ias,10,70,!0),jf(n,t*.98-s,e*.14,s,e*.66,i.alt,100,700,!1),Xf(n,t/2,e/2,t*.2),n.beginPath(),n.strokeStyle=me,n.lineWidth=2;const r=e/2+i.aoa*e/46,o=t/2+i.drift*e/46;n.arc(o,r,t*.022,0,7),n.moveTo(o-t*.022,r),n.lineTo(o-t*.06,r),n.moveTo(o+t*.022,r),n.lineTo(o+t*.06,r),n.stroke(),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,0,t,e*.1),re(n,i.phase==="APPROACH"?i.runway?"ILS 27":"BAY 07":i.phase,t*.04,e*.052,e*.055,me,"left"),re(n,`α ${i.aoa.toFixed(1)}`,t*.96,e*.052,e*.055,Math.abs(i.aoa-i.aoaRef)<1.5?me:ai,"right"),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,e*.88,t,e*.12),re(n,`HDG ${oo(i.hdg)}`,t/2,e*.94,e*.06,fn),re(n,`${Math.round(i.vs/10)*10}`,t*.97,e*.94,e*.052,fn,"right"),re(n,`GS ${Math.round(i.gs)}`,t*.03,e*.94,e*.052,cc,"left")},nd(n,t,e,i){Tn(n,t,e,"#03100e");const s=t/2,r=e*.74,o=i.runway?Math.max(500,Math.min(4e3,Math.abs(i.L*.5-i.s)*1.25+300)):Math.max(120,Math.abs(i.s)+i.L*.7),a=e*.66/o;n.strokeStyle="rgba(80,190,170,.35)",n.lineWidth=1;for(const c of[.5,1])n.beginPath(),n.arc(s,r,e*.66*c,Math.PI,2*Math.PI),n.stroke();n.save(),n.translate(s,r),n.rotate(-(i.trk||0)*wi),n.scale(a,a),n.translate(-i.x,i.s),n.fillStyle=i.runway?"#8b9590":"rgba(240,169,78,.3)";const l=Math.max(i.W,5/a);n.fillRect(-l/2,-i.L,l,i.L),n.setLineDash([60,40]),De(n,[[0,0],[0,6e3]],cc,2/a),n.setLineDash([]),De(n,[[0,-i.L],[0,0]],"#fff",1/a),i.stop&&(n.strokeStyle=Ti,n.lineWidth=2/a,n.beginPath(),n.arc(0,-i.stop,6/a,0,7),n.stroke()),n.restore(),De(n,[[s,r-e*.045],[s-e*.03,r+e*.03],[s,r+e*.012],[s+e*.03,r+e*.03],[s,r-e*.045]],fn,2),re(n,oo(i.hdg),s,e*.05,e*.07,fn),re(n,`${(o/1852).toFixed(1)} NM`,t*.03,e*.94,e*.05,Ti,"left"),re(n,i.runway?"RWY 27":"BAY 07",t*.97,e*.94,e*.05,cc,"right"),re(n,`WIND ${Math.round(i.head)}/${Math.round(i.cross)}`,t*.03,e*.05,e*.045,me,"left"),re(n,`GS ${Math.round(i.gs)}`,t*.97,e*.05,e*.045,me,"right")},eng(n,t,e,i){Tn(n,t,e),re(n,"ENGINE",t/2,e*.06,e*.06,fn);const s=i.eng.length;[["RPM %","rpm",110,103],["EGT °C","egt",1100,980],["FF kg/h","ff",5e3,9e9],["NOZ %","noz",100,9e9]].forEach(([o,a,l,c],h)=>{const f=e*(.16+h*.2);re(n,o,t*.03,f,e*.05,Hf,"left"),i.eng.forEach((u,d)=>{const g=t*(.3+.68*d/s),x=t*.68/s-t*.03,m=u[a],p=m>c||a==="rpm"&&m<55?xi:me;n.fillStyle="#12261b",n.fillRect(g,f+e*.035,x,e*.055),n.fillStyle=p,n.fillRect(g,f+e*.035,x*Cs(m,0,l),e*.055),re(n,Math.round(m),g+x,f-e*.005,e*.058,p,"right")})}),re(n,`FUEL ${Math.round(i.fuel)} kg`,t/2,e*.95,e*.06,i.fuel<i.fuelMax*.12?ai:Ti)},fcs(n,t,e,i,s){Tn(n,t,e),re(n,"STATUS",t/2,e*.06,e*.06,fn),ry(n,s,t/2,e*.5,Math.min(t,e)*.74,i),re(n,`L ${100-i.dmg.dL}%`,t*.04,e*.2,e*.052,me,"left"),re(n,`R ${100-i.dmg.dR}%`,t*.96,e*.2,e*.052,me,"right"),oy(n,t*.29,e*.86,t*.42,i)},radar(n,t,e,i){Tn(n,t,e,"#010602"),n.strokeStyle="rgba(57,240,122,.55)",n.lineWidth=1.2,n.strokeRect(t*.08,e*.1,t*.84,e*.8);for(let l=1;l<4;l++)De(n,[[t*.08,e*(.1+.2*l)],[t*.12,e*(.1+.2*l)]],me,1.2),De(n,[[t*.88,e*(.1+.2*l)],[t*.92,e*(.1+.2*l)]],me,1.2),De(n,[[t*(.08+.21*l),e*.9],[t*(.08+.21*l),e*.87]],me,1.2);const s=Math.max(0,-i.s)/1852,r=e*(.9-.8*Cs(s,0,1)),o=t*(.5+.4*Math.sin(i.t*1.7));De(n,[[o,e*.9],[o,e*.84]],me,2),i.s<0&&(n.fillStyle=me,n.fillRect(t/2-t*.03-i.x*.4,r-3,t*.06,6)),n.save(),n.translate(t/2,e/2),n.rotate(-i.roll*wi);const a=i.pitch*e*.012;De(n,[[-t*.25,a],[-t*.07,a]],me,1.5),De(n,[[t*.07,a],[t*.25,a]],me,1.5),n.restore(),re(n,`${s.toFixed(1)} NM`,t*.9,e*.05,e*.05,me,"right"),re(n,"LDG",t*.1,e*.05,e*.05,me,"left"),re(n,`${Math.round(i.ias)} ${oo(i.hdg)} ${Math.round(i.alt)}`,t/2,e*.95,e*.05,me)},rwr(n,t,e){Tn(n,t,e,"#010501"),n.strokeStyle="rgba(57,240,122,.7)",n.lineWidth=1.3;for(const i of[.16,.3,.43])n.beginPath(),n.arc(t/2,e/2,t*i,0,7),n.stroke();for(let i=0;i<12;i++){const s=Math.cos(i*wi*30),r=Math.sin(i*wi*30);De(n,[[t/2+s*t*.43,e/2+r*t*.43],[t/2+s*t*.47,e/2+r*t*.47]],me,1.3)}De(n,[[t*.46,e/2],[t*.54,e/2]],me,1.3),De(n,[[t/2,e*.46],[t/2,e*.54]],me,1.3)},ded(n,t,e,i){Tn(n,t,e,"#03110a");const s=e*.19;re(n,`${i.runway?"ILS 109.3":"BAY 07"}  ${i.phase==="APPROACH"?"CMD STRG":i.phase}`,t*.04,e*.16,s,me,"left"),re(n,`HDG ${oo(i.hdg)}  GS ${Math.round(i.gs)}`,t*.04,e*.4,s,me,"left"),re(n,`AOA ${i.aoa.toFixed(1)}  REF ${i.aoaRef}`,t*.04,e*.64,s,me,"left"),re(n,`BINGO ${Math.round(i.fuelMax*.12)}`,t*.04,e*.87,s,me,"left")},ufc(n,t,e,i){Tn(n,t,e,"#03110c"),re(n,i.runway?"ILS":"BAY",t*.06,e*.14,e*.12,Ti,"left"),re(n,"109.30",t*.94,e*.14,e*.12,me,"right"),["1","2","3","4","5","6","7","8","9","CLR","0","ENT"].forEach((r,o)=>{const a=t*(.06+.3*(o%3)),l=e*(.28+.175*(o/3|0));n.strokeStyle="rgba(79,227,242,.6)",n.lineWidth=1.2,n.strokeRect(a,l,t*.27,e*.15),re(n,r,a+t*.135,l+e*.08,e*.085,fn)})},efd(n,t,e,i){Tn(n,t,e);const s=e*.15,r=i.eng.length;[["N2","rpm"],["EGT","egt"],["FF","ff"],["NOZ","noz"]].forEach(([o,a],l)=>{const c=e*(.14+l*.19);re(n,o,t/2,c,s*.8,fn),i.eng.forEach((h,f)=>re(n,Math.round(h[a]),r===1?t*.9:t*(f?.94:.06),c,s,a==="rpm"&&h.rpm<55?xi:me,r===1||f?"right":"left"))}),re(n,`FUEL ${Math.round(i.fuel)}`,t/2,e*.91,s,Ti)},caution(n,t,e,i){Tn(n,t,e,"#0a0b0a"),[["ENGINE",i.dmg.dE>30],["HYD",i.dmg.dT>40],["FLT CONT",Math.max(i.dmg.dL,i.dmg.dR)>30],["GEAR",i.gear<50],["FUEL LOW",i.fuel<i.fuelMax*.12],["HOOK",i.cable],["ANTI SKID",i.gear<35],["NWS",i.phase==="ROLLOUT"&&i.gs<60]].forEach(([r,o],a)=>{const l=t*(.03+.49*(a%2)),c=e*(.03+.24*(a/2|0));n.fillStyle=o?"#4a3200":"#141614",n.fillRect(l,c,t*.45,e*.21),re(n,r,l+t*.225,c+e*.11,Math.min(e*.12,t*.075),o?ai:"#33392f")})},aoaix(n,t,e,i){Tn(n,t,e,"#0b0c0b");const s=i.aoa-i.aoaRef,r=[s>1,Math.abs(s)<=2,s<-1],o=t/2,a=t*.28,l=(c,h,f)=>De(n,[[o-a,c-h*a*.6],[o,c+h*a*.6],[o+a,c-h*a*.6]],f,t*.16);l(e*.2,1,r[0]?xi:"#2a1513"),n.strokeStyle=r[1]?me:"#13281b",n.lineWidth=t*.15,n.beginPath(),n.arc(o,e/2,a*.8,0,7),n.stroke(),l(e*.8,-1,r[2]?ai:"#2b2612")},gearlt(n,t,e,i){Tn(n,t,e,"#0b0c0b");const s=i.gear<25?xi:me;for(const[r,o]of[[.5,.27],[.25,.72],[.75,.72]])n.fillStyle=s,n.beginPath(),n.arc(t*r,e*o,t*.13,0,7),n.fill()},pcd(n,t,e,i,s){Tn(n,t,e);const r=e*.09,o=(a,l,c)=>{n.save(),n.translate(l,r),n.beginPath(),n.rect(0,0,c,e-r),n.clip(),Xa[a](n,c,e-r,i,s),n.restore(),De(n,[[l+c,r],[l+c,e]],"#24443c",2)};o("fcs",0,t*.23),o("nd",t*.23,t*.31),o("pfd",t*.54,t*.26),o("eng",t*.8,t*.2),n.fillStyle="#06110f",n.fillRect(0,0,t,r),re(n,`FUEL ${Math.round(i.fuel)}`,t*.01,r/2,r*.6,Ti,"left"),re(n,`ENG ${Math.round(i.eng[0].rpm)}%`,t*.17,r/2,r*.6,me,"left"),re(n,i.gear<25?"GEAR UNSAFE":"GEAR DN",t*.31,r/2,r*.6,i.gear<25?xi:me,"left"),re(n,i.phase,t*.52,r/2,r*.6,fn),re(n,`${Math.round(i.ias)} KT  ${Math.round(i.alt)} FT  ${oo(i.hdg)}°`,t*.99,r/2,r*.6,fn,"right")},eicas(n,t,e,i){Tn(n,t,e);const s=i.eng.length;i.eng.forEach((r,o)=>{[["rpm",110,"%",.22],["egt",1100,"°C",.52]].forEach(([a,l,c,h])=>{const f=t*(o+.5)/s,u=Math.min(t/s*.4,e*.12);-.75*Math.PI*1.1+1.65*Math.PI*Cs(r[a],0,l);const d=a==="rpm"&&r.rpm<55?xi:me;n.strokeStyle="#3a4f48",n.lineWidth=3,n.beginPath(),n.arc(f,e*h,u,Math.PI*.7,Math.PI*2.3),n.stroke(),n.strokeStyle=d,n.beginPath(),n.arc(f,e*h,u,Math.PI*.7,Math.PI*.7+1.6*Math.PI*Cs(r[a],0,l)),n.stroke(),re(n,Math.round(r[a]),f,e*h,u*.6,d),re(n,c,f,e*h+u*.7,u*.4,Hf)}),re(n,o+1,t*(o+.5)/s,e*.06,e*.05,fn)}),re(n,`FUEL ${Math.round(i.fuel)} kg`,t/2,e*.73,e*.055,Ti),re(n,i.phase==="APPROACH"?"FLAPS FULL":"REVERSE",t*.04,e*.83,e*.045,me,"left"),re(n,i.gear<25?"GEAR UNSAFE":"GEAR DOWN ×3",t*.04,e*.91,e*.045,i.gear<25?xi:me,"left")},rotor(n,t,e,i){Tn(n,t,e),re(n,"ROTOR / TORQUE",t/2,e*.07,e*.06,fn),i.eng.forEach((s,r)=>{const o=t*(.2+.4*r);for(const[a,l,c]of[["rpm",0,110],["noz",t*.13,100]]){n.fillStyle="#12261b",n.fillRect(o+l,e*.16,t*.09,e*.6);const h=Cs(s[a],0,c);n.fillStyle=s.rpm<55?xi:me,n.fillRect(o+l,e*(.76-.6*h),t*.09,e*.6*h)}re(n,r?"R":"L",o+t*.11,e*.82,e*.06,fn)}),re(n,`NACELLE ${i.vertical||i.gs<25?90:75}°`,t/2,e*.92,e*.06,Ti)},cdu(n,t,e,i){Tn(n,t,e,"#02090a");const s=e*.085;[["PERF LANDING",fn],[`VREF  ${Math.round(i.vapp)} KT`,me],[`LDW   ${Math.round(i.mass)} KG`,me],[`WIND  ${Math.round(i.head)}H ${Math.round(Math.abs(i.cross))}X`,me],[`DIST  ${Math.round(i.L)} M`,Ti],[`STOP  ${Math.round(i.stop)} M`,Ti]].forEach(([r,o],a)=>re(n,r,t*.05,e*(.1+a*.16),s,o,"left"))},adi(n,t,e,i){n.save(),n.beginPath(),n.arc(t/2,e/2,t*.44,0,7),n.clip(),Vf(n,t,e,i,e/70,t/2,e/2,"#6f93ad","#2a2320"),n.restore(),Xf(n,t/2,e/2,t*.24,"#ffb02e"),De(n,[[t/2-i.loc*t*.08,e*.22],[t/2-i.loc*t*.08,e*.78]],ai,1.6),De(n,[[t*.22,e/2+i.gsDev*e*.12],[t*.78,e/2+i.gsDev*e*.12]],ai,1.6)},hsi(n,t,e,i){Tn(n,t,e,"#060707"),n.save(),n.translate(t/2,e/2),n.rotate(-i.hdg*wi);for(let s=0;s<360;s+=10)n.save(),n.rotate(s*wi),De(n,[[0,-t*.44],[0,-t*(s%30?.4:.37)]],fn,1.2),s%30===0&&(n.translate(0,-t*.31),re(n,s%90?s/10:"NESW"[s/90],0,0,t*.085,fn)),n.restore();n.rotate(i.course*wi),De(n,[[0,-t*.24],[0,-t*.12]],ai,2.5),De(n,[[0,t*.12],[0,t*.24]],ai,2.5),De(n,[[-i.loc*t*.07,-t*.1],[-i.loc*t*.07,t*.1]],ai,2.5),n.restore(),De(n,[[t/2,e*.4],[t/2,e*.6]],"#ffb02e",2),De(n,[[t*.42,e*.48],[t*.58,e*.48]],"#ffb02e",2)}},On=(n,t,e,i,s,r=a=>a,o=null)=>({label:n,get:t,min:e,max:i,major:s,fmt:r,red:o}),Rr={asi:On("KIAS",n=>n.ias,0,400,50,n=>n/10),alt:On("ALT",n=>(n.alt%1e3+1e3)%1e3,0,1e3,100,n=>n/100),vvi:On("VVI",n=>n.vs/1e3,-6,6,2,n=>Math.abs(n)),aoa:On("AOA",n=>n.aoa,0,30,5),g:On("G",()=>1,-2,10,2),clock:On("",n=>n.t/5%12,0,12,1,n=>n||12),hyd:On("HYD",n=>3-n.dmg.dT/50,0,4,1),press:On("CABIN",()=>1,0,5,1),fuel:On("FUEL",n=>n.fuel/1e3,0,10,2),rrpm:On("NR",n=>Math.max(...n.eng.map(t=>t.rpm)),0,120,20,n=>n,105)};for(const n of[0,1,2,3])Object.assign(Rr,{["rpm"+n]:On("RPM",t=>{var e;return((e=t.eng[n])==null?void 0:e.rpm)??0},0,110,20,t=>t,103),["egt"+n]:On("FTIT",t=>{var e;return(((e=t.eng[n])==null?void 0:e.egt)??0)/100},0,12,2,t=>t,10),["ff"+n]:On("FF",t=>{var e;return(((e=t.eng[n])==null?void 0:e.ff)??0)/1e3},0,6,1),["noz"+n]:On("NOZ",t=>{var e;return((e=t.eng[n])==null?void 0:e.noz)??0},0,100,20),["oil"+n]:On("OIL",t=>{var e;return(((e=t.eng[n])==null?void 0:e.rpm)??0)*.5},0,100,20)});function ay(n,t,e,i,s){const r=t/2,o=t*.46,a=u=>(-225+270*u)*wi,l=s===Rr.alt||s===Rr.clock,c=l?u=>(-90+360*u)*wi:a;n.fillStyle="#070808",n.beginPath(),n.arc(r,r,t*.5,0,7),n.fill();const h=Math.round((s.max-s.min)/s.major);for(let u=0;u<=h*5&&!(l&&u===h*5);u++){const d=c(u/(h*5)),g=u%5?.9:.8;De(n,[[r+Math.cos(d)*o,r+Math.sin(d)*o],[r+Math.cos(d)*o*g,r+Math.sin(d)*o*g]],fn,u%5?.8:1.6),u%5===0&&!(l&&u===h*5)&&re(n,s.fmt(Math.round((s.min+u/5*s.major)*10)/10),r+Math.cos(d)*o*.62,r+Math.sin(d)*o*.62,t*.12,fn)}s.red!==null&&(n.strokeStyle=xi,n.lineWidth=t*.035,n.beginPath(),n.arc(r,r,o*.96,c(Cs(s.red,s.min,s.max)),c(1)),n.stroke()),re(n,s.label,r,r+(l?t*.18:t*.27),t*.085,"#b8c2bf"),s===Rr.alt&&re(n,String(Math.max(0,Math.round(i.alt))).padStart(5,"0"),r,r-t*.16,t*.12,fn);const f=c(Cs(s.get(i),s.min,s.max));De(n,[[r-Math.cos(f)*o*.18,r-Math.sin(f)*o*.18],[r+Math.cos(f)*o*.82,r+Math.sin(f)*o*.82]],"#fff",Math.max(1.6,t*.03)),n.fillStyle="#23282a",n.beginPath(),n.arc(r,r,t*.06,0,7),n.fill()}class ly{constructor(t,e,i=1024){this.type=t,this.size=i,this.cv=Fc(i),this.x=this.cv.getContext("2d"),this.items=e,this.at=b0(e,i,2600).at,this.tex=new ni(this.cv),this.tex.colorSpace=Qe,this.tex.anisotropy=8,this.tex.generateMipmaps=!0,this.last=-1e9}draw(t,e,i=80){if(e-this.last<i)return;this.last=e;const s=this.x;for(const r of this.items){const o=this.at.get(r);s.save(),s.beginPath(),s.rect(o.x,o.y,o.w,o.h),s.clip(),s.translate(o.x,o.y),Xa[r.kind]?(r.round&&Tn(s,o.w,o.h,"#070808"),Xa[r.kind](s,o.w,o.h,t,this.type)):ay(s,o.w,o.h,t,Rr[r.kind]),s.restore()}this.tex.needsUpdate=!0}}const cy=n=>!!(Xa[n]||Rr[n]),hy="#6c7376",uy="#1f2224",fy="#34393c",bh={f15:{paint:hy,panelPaint:"#666d70",hood:"#17191a",seat:{kind:"aces",recline:.25,handle:"side",cushion:"#4a4f3c"},bows:[{dz:.6,w:.055,t:.03},{dz:-.72,w:.08,t:.04}],mirrors:"bow",panel:{y:-.225,z:-.73,tilt:.2,half:[[.37,0],[.425,.05],[.43,.3],[.2,.33],[.15,.46],[0,.46]]},hood2:{z0:-.58,w:.4,crown:.085,y:-.19},screens:[["radar",-.245,.115,.115,.115,5],["nd",-.245,.275,.105,.105,5],["rwr",.205,.085,.08,.08,0],["caution",.345,.275,.1,.085,0],["ufc",0,.05,.11,.058,3]],gauges:[["asi",-.105,.12,.08],["adi",0,.155,.105],["alt",.105,.12,.08],["aoa",-.105,.215,.066],["hsi",0,.275,.105],["vvi",.105,.215,.066],["g",-.345,.06,.052],["clock",.105,.293,.052],["press",-.105,.293,.052],["rpm0",.2,.175,.047],["rpm1",.255,.175,.047],["egt0",.2,.23,.047],["egt1",.255,.23,.047],["ff0",.2,.285,.047],["ff1",.255,.285,.047],["noz0",.315,.175,.04],["noz1",.362,.175,.04],["fuel",.345,.11,.066],["hyd",-.06,.39,.048],["oil0",0,.39,.048],["oil1",.06,.39,.048]],gear:[-.375,.2],ctl:[["g",-.34,.15,"JETT"],["t",-.375,.13,"TAXI"],["t",.4,.09,"HOOK"],["b",-.16,.02,"FIRE L"],["b",.16,.02,"FIRE R"],["b",-.12,.02,"AAI"],["b",.12,.02,"AMAD"]],label:[["ARMT",-.345,.022]],hud:{w:.25,h:.21,style:"frame"},throttle:{n:2,style:"f15"},stick:"centre",left:["SENSOR CONTROL|k RADAR,k ELEV,t STBY,r RANGE","INTEGR COMM|k VHF,k UHF,t ANT,k TONE","CAS|t YAW,t ROLL,t PITCH,b BIT","FUEL|t WING,t CTR,g DUMP,t CFT","IFF|r MASTER,k CODE,t M-4","EXT LIGHTS|k FORM,k POS,t ANTI-COLL","GND PWR|t 1,t 2,t 3,t 4","ARMT SAFETY|g OVRD"],right:["ENGINE|g L MASTER,g R MASTER,t L GEN,t R GEN","OXYGEN|t SUPPLY,t DILUTER,k FLOW","ECS|k TEMP,t AUTO,k AIR","ANTI-ICE|t W/SHLD,t PITOT,t ENG","NAV|r MODE,k LAT,k LONG","INT LIGHTS|k INSTR,k CONSOLE,k FLOOD","TEWS|t ICS,t RWR,t EWWS","COMPASS|r MODE,k SYNC"]},f16:{paint:"#70777a",panelPaint:"#6a7174",hood:"#191b1c",seat:{kind:"aces",recline:.5,handle:"centre",cushion:"#3f4a3a"},bows:[{dz:-.62,w:.075,t:.04}],panel:{y:-.225,z:-.72,tilt:.26,half:[[.31,0],[.4,.07],[.42,.22],[.25,.27],[.125,.28],[.125,.5],[0,.5]]},hood2:{z0:-.56,w:.33,crown:.075,y:-.19},screens:[["rwr",-.17,.045,.07,.07,0],["ded",.175,.045,.12,.05,0],["nd",-.195,.165,.112,.112,5],["eng",.195,.165,.112,.112,5],["ufc",0,.05,.105,.075,4],["caution",.345,.2,.09,.075,0]],gauges:[["asi",-.066,.155,.07],["alt",.066,.155,.07],["aoa",-.066,.23,.055],["adi",0,.292,.1],["vvi",.066,.23,.055],["hsi",0,.4,.1],["fuel",-.085,.455,.04],["clock",.085,.455,.04],["oil0",.315,.075,.045],["noz0",.365,.105,.045],["rpm0",.315,.128,.05],["egt0",.37,.158,.05]],gear:[-.36,.17],ctl:[["g",-.315,.09,"EMER JETT"],["t",-.355,.1,"HOOK"],["t",-.3,.15,"PARK BRK"],["t",-.3,.2,"LDG LT"],["b",-.115,.1,"MSTR CAUT"],["b",.115,.1,"ENG FIRE"],["t",-.085,.37,"MARK"],["r",.085,.36,"INSTR"]],label:[["THREAT WARNING",-.17,.005],["DATA ENTRY",.175,.012]],hud:{w:.25,h:.205,style:"wide",index:!0},throttle:{n:1,style:"f16"},stick:"side",left:["MANUAL TRIM|k ROLL,k YAW,k PITCH,t AP DISC","FUEL|g MASTER,t TANK INRT,r ENG FEED","FLT CONTROL|t DIGITAL,g ALT FLAPS,t LE FLAPS","AUX COMM|r CODE,k MODE,t M-4","EXT LIGHTING|k ANTI COLL,k FORM,t WING","EPU|g ON,g OFF","ELEC|t MAIN PWR,b CAUTION","ENG & JET START|t JFS,t CONT,g MAX PWR","AUDIO|k COMM 1,k COMM 2,k MSL"],right:["SNSR PWR|t L HDPT,t R HDPT,t FCR,t RDR ALT","HUD|t SCALES,t FPM,t DED,t DEPR","INT LIGHTING|k PRIMARY,k FLOOD,k DED","AIR COND|k TEMP,r SOURCE","ZEROIZE|g OFP,t VOICE","AVIONICS PWR|t MMC,t MFD,t UFC,r INS","OXYGEN|t SUPPLY,t DILUTER,t EMER"]},f18:{paint:"#747b7e",panelPaint:"#565d60",hood:"#191b1c",seat:{kind:"mb",recline:.3,handle:"loop",cushion:"#3c4330"},bows:[{dz:.58,w:.07,t:.035},{dz:-.75,w:.08,t:.04}],mirrors:"bow3",panel:{y:-.225,z:-.73,tilt:.22,half:[[.36,0],[.425,.06],[.43,.29],[.25,.33],[.16,.36],[.14,.5],[0,.5]]},hood2:{z0:-.58,w:.4,crown:.08,y:-.19},screens:[["fcs",-.215,.125,.13,.13,5],["eng",.215,.125,.13,.13,5],["ufc",0,.085,.125,.105,3],["nd",0,.27,.165,.165,5],["efd",-.2,.265,.09,.075,2],["caution",.37,.12,.08,.075,0]],gauges:[["adi",.165,.262,.064],["asi",.225,.245,.046],["alt",.275,.245,.046],["vvi",.225,.297,.046],["rrpm",.275,.297,.046],["press",-.06,.42,.05],["clock",.06,.42,.05],["hyd",0,.42,.05]],gear:[-.375,.22],ctl:[["g",-.37,.1,"EMER JETT"],["b",-.13,.025,"FIRE L"],["b",.13,.025,"FIRE R"],["b",-.34,.03,"MSTR CAUT"],["b",.34,.03,"APU FIRE"],["t",-.33,.2,"FLAPS"],["t",-.33,.25,"ANTI SKID"],["t",.34,.2,"HOOK"],["t",.37,.255,"WING FOLD"],["r",-.3,.28,"SELECT"]],label:[["HUD",-.1,.16],["ECM",.1,.16]],hud:{w:.26,h:.22,style:"posts",index:!0},throttle:{n:2,style:"f18"},stick:"centre",left:["EXT LIGHTS|k FORM,k POS,t STROBE","FUEL|t PROBE,t EXT TANKS,g DUMP,t INTR WING","FCS|b RESET,k RUD TRIM,g GAIN","APU|t APU,t ENG CRANK","COMM|k VOL 1,k VOL 2,r RELAY","OXYGEN|t OBOGS,k FLOW","MC / HYD ISOL|t MC,t HYD","GND PWR|t 1,t 2,t 3,t 4"],right:["ELEC|t BATT,t L GEN,t R GEN","ECS|k CABIN,r BLEED AIR,t PRESS,t AV COOL","INTR LT|k CONSOLES,k INST,k FLOOD,t MODE","SNSR|t FLIR,t LTD,r INS,t RADAR","KY-58|r MODE,k FILL,k VOL","DEFOG|k HANDLE,t W/SHLD","CB PANEL|b FCS 1,b FCS 2,b HOOK,b LG"]},f22:{paint:fy,panelPaint:"#2b3033",hood:"#141617",seat:{kind:"aces",recline:.3,handle:"centre",cushion:"#3a3f36"},bows:[{dz:-.95,w:.09,t:.05}],panel:{y:-.23,z:-.74,tilt:.24,half:[[.38,0],[.45,.06],[.455,.3],[.27,.34],[.13,.36],[.12,.53],[0,.53]]},hood2:{z0:-.58,w:.43,crown:.09,y:-.19},screens:[["ded",-.12,.05,.085,.062,0],["ded",.12,.05,.085,.062,0],["ufc",0,.055,.1,.075,3],["nd",0,.215,.2,.2,5],["fcs",-.235,.2,.16,.16,5],["eng",.235,.2,.16,.16,5],["pfd",0,.425,.15,.15,5]],gauges:[],gear:[-.39,.2],ctl:[["g",-.385,.09,"EMER JETT"],["t",-.4,.14,"LDG LT"],["b",-.21,.04,"MSTR CAUT"],["b",.21,.04,"FIRE"],["t",.39,.12,"HOOK"],["t",.39,.18,"CABIN"],["r",.39,.25,"BRT"]],label:[],hud:{w:.29,h:.215,style:"wide"},throttle:{n:2,style:"f22"},stick:"side",left:["ENG START|g L ENG,g R ENG,t APU","FUEL|t DUMP,t AR DOOR,t XFER","FLCS|b RESET,k RUD TRIM,t TEST","EXT LIGHTS|k FORM,k POS,t STROBE","COMM|k VOL 1,k VOL 2,k ICS","OXYGEN|t OBOGS,k FLOW","MISSION|t DTU,b LOAD,b ZERO"],right:["ELEC|t BATT,t GEN 1,t GEN 2","ECS|k TEMP,t DEFOG,t COOL","INT LIGHTS|k PANEL,k FLOOD,k DISP","CIP|b 1,b 2,t RESET","INERTIAL|r MODE,t ALIGN","ANTI-ICE|t ENG,t PITOT"]},f35:{paint:"#2c3134",panelPaint:uy,hood:"#121415",seat:{kind:"mb",recline:.36,handle:"loop",cushion:"#2f352d"},bows:[{dz:.42,w:.05,t:.035},{dz:-.7,w:.09,t:.05}],panel:{y:-.235,z:-.74,tilt:.3,half:[[.4,0],[.445,.05],[.445,.25],[.3,.3],[.13,.33],[.11,.48],[0,.48]]},hood2:{z0:-.56,w:.43,crown:.1,y:-.2},screens:[["pcd",0,.135,.56,.21,0],["pfd",0,.33,.085,.085,3]],gauges:[],gear:[-.39,.2],ctl:[["g",-.36,.2,"JETT"],["t",.36,.14,"HOOK"],["g",.4,.14,"FIRE"],["t",.38,.2,"ICE"],["b",-.09,.27,"MSTR"],["b",.09,.27,"CAUT"]],label:[],hud:null,throttle:{n:1,style:"f35"},stick:"side",left:["ENGINE|g IPP,t BATT,t ENG","ELT / COMM|b EMER,k VOL","EXT LIGHTS|t LDG,t STROBE","OXYGEN|t OBOGS,t EMER","DATA|b PMD,t ERASE"],right:["ELEC|t GEN 1,t GEN 2","ECS|k TEMP,t DEFOG","INT LIGHTS|k PANEL,k FLOOD","HMD|b ALIGN,t PWR","SEAT|t UP-DN,g ARM"]},falcon:{paint:"#5f6764",panelPaint:"#3a4244",hood:"#181b1b",seat:{kind:"mb",recline:.32,handle:"loop",cushion:"#5a4a33"},bows:[{dz:.55,w:.06,t:.03},{dz:-.6,w:.07,t:.035}],panel:{y:-.225,z:-.73,tilt:.24,half:[[.36,0],[.42,.05],[.425,.25],[.28,.3],[.16,.3],[.12,.44],[0,.44]]},hood2:{z0:-.58,w:.39,crown:.08,y:-.19},screens:[["nd",-.21,.145,.145,.18,5],["pfd",0,.165,.145,.18,5],["eng",.21,.145,.145,.18,5],["ded",0,.038,.15,.04,0],["caution",.37,.1,.075,.075,0]],gauges:[["adi",-.045,.325,.07],["alt",.045,.325,.07],["asi",0,.4,.06]],gear:[-.375,.17],ctl:[["g",-.36,.06,"JETT"],["b",-.11,.035,"FIRE L"],["b",.11,.035,"FIRE R"],["t",.36,.19,"GEN L"],["t",.395,.19,"GEN R"]],label:[],hud:{w:.24,h:.2,style:"posts"},throttle:{n:2,style:"f18"},stick:"centre",left:["ENGINES|g START L,g START R,t XFEED","FUEL|t WING,t FUS,g DUMP","TRIM|k ROLL,k YAW,k PITCH","COMM|k V/UHF 1,k V/UHF 2","LIGHTS|k FORM,t STROBE,t LDG","STORES|t ARM,r SELECT"],right:["ELEC|t BATT,t GEN 1,t GEN 2","CABIN|k TEMP,t PRESS","INT LIGHTS|k PANEL,k FLOOD","OXYGEN|t SUPPLY,k FLOW","NAV|r MODE,t ALIGN","HYD|t SYS A,t SYS B"]},wasp:{paint:"#6b6857",panelPaint:"#2e3230",hood:"#1a1b19",seat:{kind:"crash",recline:.2,handle:"none",cushion:"#57513e"},bows:[{dz:.62,w:.05,t:.03},{dz:-.3,w:.06,t:.035}],panel:{y:-.3,z:-.76,tilt:.28,half:[[.3,0],[.34,.04],[.34,.22],[.14,.26],[.13,.42],[0,.42]]},hood2:{z0:-.62,w:.34,crown:.05,y:-.27},screens:[["pfd",-.155,.12,.19,.155,4],["nd",.155,.12,.19,.155,4],["rotor",0,.335,.13,.11,3],["caution",0,.03,.09,.032,0]],gauges:[["adi",0,.095,.056],["rrpm",0,.16,.05],["fuel",0,.218,.05]],gear:[-.315,.16],ctl:[["r",-.1,.28,"NACELLE"],["t",.1,.28,"ROTOR BRK"],["b",-.11,.025,"FIRE L"],["b",.11,.025,"FIRE R"]],label:[],hud:{w:.2,h:.17,style:"posts"},throttle:{n:1,style:"lever"},stick:"cyclic",left:["ENGINES|g ENG 1,g ENG 2,t XMSN","NACELLE|r MODE,g MANUAL","FUEL|t MAIN,t AUX,t XFER","LIGHTS|t LDG,t SEARCH,k FORM","COMM|k 1,k 2,r MODE"],right:["ELEC|t BATT,t GEN 1,t GEN 2","HEATER|k TEMP,t FAN","INT LIGHTS|k PANEL,k FLOOD","HOIST|g ARM,t REEL","ICE|t ROTOR,t W/SHLD"]},atlas:{deck:!0,paint:"#6a7271",panelPaint:"#4c5557",hood:"#1b1e1f",cushion:"#4b5560",windows:{z:13.9,panes:[{a0:2.5,a1:30,y0:.55,y1:1.42},{a0:-30,a1:-2.5,y0:.55,y1:1.42},{a0:34,a1:62,y0:.6,y1:1.42},{a0:-62,a1:-34,y0:.6,y1:1.42},{a0:66,a1:96,y0:.66,y1:1.38},{a0:-96,a1:-66,y0:.66,y1:1.38}]}}},Re="#141617",jn="#232729",gs="#3b4144",kn="#9aa3a6",rl="#a3231b",Th="#d9ac1c",ja="#d9ddda",Yf="#8a8468",Fe=Math.PI/2,Fs=(n,t,e)=>n+(t-n)*e,w0=(n,t,e)=>Math.max(t,Math.min(e,n));class E0{constructor(t=2048){this.size=t,this.list=[]}add(t,e,i,s,r=null){const o={w:e,h:i,draw:s,geo:r,m:t.m.clone()};return this.list.push(o),o}finish(t,e){const i=e?1024:this.size,s=Fc(i),r=Fc(i),o=s.getContext("2d"),a=r.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,i,i);const{at:l,scale:c}=b0(this.list,i,2e3);let h=9;const f=()=>(h=h*16807%2147483647)/2147483647;for(const d of this.list){const g=l.get(d),x=g.w/d.w,m=y=>g.x+(y+d.w/2)*x,p=y=>g.y+y*x,v={fill:(y,S=-d.w/2,_=0,T=d.w,A=d.h)=>{o.fillStyle=y,o.fillRect(m(S),p(_),T*x,A*x)},frame:(y,S,_,T,A,b=7e-4)=>{o.strokeStyle=y,o.lineWidth=Math.max(.8,b*x),o.strokeRect(m(S),p(_),T*x,A*x)},text:(y,S,_,T=.0052,A="center",b="#e4e7e2")=>{for(const E of[o,a])E.font=`600 ${Math.max(4,T*x)}px "IBM Plex Mono", ui-monospace, Menlo, monospace`,E.textAlign=A,E.textBaseline="middle",E.fillStyle=E===o?b:"#7dffb4",E.fillText(y,m(S),p(_))},dot:(y,S,_,T)=>{o.fillStyle=y,o.beginPath(),o.arc(m(S),p(_),Math.max(.8,T*x),0,7),o.fill()},arc:(y,S,_,T)=>{o.strokeStyle=y,o.lineWidth=Math.max(.7,6e-4*x),o.beginPath(),o.arc(m(S),p(_),T*x,Math.PI*.75,Math.PI*2.25),o.stroke()},wear:()=>{for(let y=0;y<d.w*d.h*26e3;y++)o.fillStyle=`rgba(${f()<.5?"0,0,0":"255,255,255"},${(f()*.06).toFixed(3)})`,o.fillRect(g.x+f()*g.w,g.y+f()*g.h,1+f()*2,1+f()*2)}};o.save(),o.beginPath(),o.rect(g.x-2,g.y-2,g.w+4,g.h+4),o.clip(),d.draw(v),o.restore();const M=T0(d.geo||new ze(d.w,d.h),g,i);t.stack.push(d.m),t.add("plate",M,"#ffffff"),t.stack.pop()}const u=d=>{const g=new ni(d);return g.colorSpace=Qe,g.anisotropy=8,g};return{map:u(s),legend:u(r)}}}const Ao={k(n,t,e){n.add("gloss",Ne(.0085,.0098,.013,18),Re,[t,e,.0065],[Fe,0,0]),n.add("matte",jt(.0016,.008,.001,0),ja,[t,e+.0038,.0135])},r(n,t,e){n.add("gloss",Ne(.0105,.0105,.004,20),jn,[t,e,.002],[Fe,0,0]),n.add("gloss",jt(.0055,.021,.011,.002),Re,[t,e,.009],[0,0,-.6]),n.add("matte",jt(.0014,.007,.001,0),ja,[t+.004,e+.006,.0149],[0,0,-.6])},t(n,t,e,i=0){n.add("metal",Ne(.0048,.0052,.004,6),kn,[t,e,.002],[Fe,0,0]);const s=i%3?.42:-.42;n.add("metal",Ne(.0026,.0016,.016,10),"#c5cccd",[t,e-Math.sin(-s)*.007,.0105],[Fe-s,0,0])},g(n,t,e){n.add("gloss",jt(.0135,.023,.014,.002),rl,[t,e,.007]),n.add("metal",Ne(.0015,.0015,.015,6),kn,[t,e+.0105,.0125],[0,0,Fe])},b(n,t,e,i=0,s){n.add("gloss",jt(.0165,.0125,.006,.0015),s||["#24292b","#2b3032","#3a2f17"][i%3],[t,e,.003])}},L0={k:.0155,r:.0175,t:.0165,g:.0185,b:.0125};function dy(n,t,e,i,s,r){const o=e.map(f=>{const[u,d]=f.split("|");return{name:u,c:d.split(",").map(g=>[g[0],g.slice(2)])}}),a=Math.max(2,Math.floor(i/.05)),l=o.map(f=>.35+Math.ceil(f.c.length/a)),c=l.reduce((f,u)=>f+u,0);let h=0;return o.forEach((f,u)=>{const d=Math.min(.12,s*l[u]/c),g=h;h+=d,n.at([0,-g-d/2,.001],null,()=>{const x=Math.ceil(f.c.length/a),m=(d-.014)/x,p=f.c.map((v,M)=>{const y=M/a|0,S=Math.min(a,f.c.length-y*a);return[(M%a-(S-1)/2)*(i/a),.0125+m*(y+.58)]});t.add(n,i-.003,d-.003,v=>{v.fill(r),v.wear(),v.frame("rgba(0,0,0,.55)",-i/2+.002,5e-4,i-.007,d-.004),v.text(f.name,0,.0062,.0056);for(const M of[-1,1])for(const y of[.005,d-.008])v.dot("#15181a",M*(i/2-.0065),y,.0026),v.dot("#8b9496",M*(i/2-.0065),y,.0019);f.c.forEach(([M,y],S)=>{if(M==="r")for(let _=0;_<5;_++)v.dot("#dfe3de",p[S][0]+Math.cos(-2.4+_*.42)*.0145,p[S][1]+Math.sin(-2.4+_*.42)*.0145,7e-4);M==="k"&&v.arc("#cfd4cf",p[S][0],p[S][1],.0125),v.text(y,p[S][0],p[S][1]-L0[M]-.001,.0044)})}),f.c.forEach(([v],M)=>Ao[v](n,p[M][0],d/2-p[M][1],M+u))})}),n.add("matte",jt(i,h,.05,.003),jn,[0,-h/2,-.026]),h}function La(n,t,e,i,s,r){const o=r?.015:.008,a=.013;for(const l of[1,-1])n.add("matte",jt(i+2*o,o,a,.003),Re,[t,e+l*(s+o)/2,a/2]);for(const l of[1,-1])n.add("matte",jt(o,s,a,.003),Re,[t+l*(i+o)/2,e,a/2]);for(let l=0;l<r;l++){const c=(l+.5)/r-.5;for(const h of[1,-1])n.add("gloss",jt(.0085,.0055,.003,.001),gs,[t+c*i,e+h*(s+o)/2,a+.001]),n.add("gloss",jt(.0055,.0085,.003,.001),gs,[t+h*(i+o)/2,e+c*s,a+.001])}if(r)for(const l of[1,-1])n.add("gloss",Ne(.004,.0045,.006,12),jn,[t+l*(i+o)/2,e-(s+o)/2,a+.002],[Fe,0,0])}function Zf(n,t=1){n.add("gloss",Eo(.0185*t,.075*t),Re,[0,0,0],[.12,0,0],[1,1,1.28]),n.add("gloss",jt(.047*t,.046*t,.052*t,.012),Re,[0,.058*t,-.008*t],[.25,0,0]),n.add("gloss",Ne(.027*t,.03*t,.012*t,18),jn,[0,-.052*t,.004*t]);for(const[e,i]of[[-.013,.068],[.011,.072],[0,.05]])n.add("metal",Ne(.0055*t,.0065*t,.009*t,12),"#4a5053",[e*t,i*t,.021*t],[Fe-.25,0,0]),n.add("gloss",go(.0048*t,10),Re,[e*t,(i+.001)*t,.026*t]);n.add("gloss",Ne(.0052*t,.0052*t,.006*t,12),rl,[-.015*t,.085*t,.008*t]),n.add("metal",jt(.011*t,.026*t,.011*t,.003),"#31373a",[0,.028*t,-.033*t],[-.25,0,0])}const Kf=(n,t,e,i,s,r)=>{for(let o=0;o<5;o++)n.add("fabric",Va(s*(1-o*.15),r*.13,20),Re,[t,e+r*o*.22,i],[Fe,0,0])};function py(n,t){const[e,i,s]=t.p,r=t.n===2;if(t.style==="lever"){n.rod("metal","#565d5f",[e,i-.06,s+.16],[e,i+.03,s-.02],.011),n.at([e,i+.045,s-.04],[-1,0,0],()=>{n.add("gloss",Eo(.018,.1),Re),n.add("gloss",jt(.05,.035,.04,.008),jn,[0,.07,0]);for(const a of[-.012,.012])n.add("metal",Ne(.005,.006,.008,10),kn,[a,.091,0])});return}n.add("matte",jt(.135,.05,.25,.008),jn,[e,i-.012,s]);for(const a of r?[-1,1]:[0])n.add("matte",jt(.011,.002,.19,0),"#050606",[e+a*.021,i+.0142,s]);const o=s-.015;for(const a of r?[-1,1]:[0]){const l=e+a*.021,c=r?.036:t.style==="f35"?.07:.05;n.add("metal",jt(.008,.05,.02,.002),"#5b6264",[l,i+.03,o]),n.add("gloss",jt(c,.046,t.style==="f35"?.105:.085,.013),Re,[l,i+.07,o],[.18,0,0]),a<=0&&n.add("gloss",Ne(.006,.007,.012,12),gs,[l-c/2-.003,i+.078,o+.012],[0,0,Fe]),n.add("gloss",jt(c*.7,.012,.02,.004),"#2c3234",[l,i+.083,o-.04]),n.add("metal",Ne(.0055,.0065,.009,12),kn,[l,i+.096,o+.01]),n.add("gloss",Ne(.005,.005,.008,10),a>0?rl:gs,[l+.008,i+.092,o+.032])}n.add("matte",jt(.016,.03,.07,.004),Re,[e+.062,i+.028,s+.07]),n.add("gloss",jt(.013,.014,.03,.003),Th,[e+.062,i+.048,s+.06])}function A0(n,t){const e=t.recline,i=.135,s=-.8,r=u=>.2+-u*0-(-.12-u)*Math.tan(e),o=r(s),a=t.cushion,l=.43,c=(i-s)/Math.cos(e),h=[0,(i+s)/2,(r(i)+o)/2];n.at(h,[-e*-1,0,0],()=>{n.add("matte",jt(l,c,.06,.01),jn,[0,0,.04]);for(const d of[1,-1])n.add("metal",jt(.035,c+.05,.07,.006),"#52595b",[d*(l/2+.005),.01,.045]),n.add("matte",jt(.07,c*.62,.05,.014),gs,[d*.16,-.07,.004],[0,d*-.35,0]);n.add("fabric",jt(.3,c*.56,.05,.02),a,[0,-.1,.002]);for(const d of[-.22,-.08,.06])n.add("fabric",jt(.302,.004,.052,0),"#25281f",[0,d,.001]);const u=c/2-.1;if(n.add("matte",jt(t.kind==="mb"?.3:.26,.2,.085,.022),t.kind==="mb"?"#2a2e30":jn,[0,u,.02]),n.add("fabric",jt(.19,.13,.035,.015),"#1e2122",[0,u-.01,-.028]),t.kind==="mb")for(const d of[1,-1])n.add("metal",Ne(.028,.028,.3,14),"#3d4447",[d*.155,u-.03,.06]);else if(t.kind==="aces")for(const d of[1,-1])n.add("metal",Ne(.011,.011,.16,10),kn,[d*.15,u+.02,.01]),n.add("metal",Ne(.016,.016,.03,10),Re,[d*.15,u+.105,.01]);for(const d of[1,-1])n.tube("fabric",Yf,[[d*.075,u-.09,-.012],[d*.095,u-.2,-.042],[d*.1,-.08,-.034],[d*.085,-.3,-.04]],.011,20,5),n.add("metal",jt(.04,.03,.012,.003),kn,[d*.098,-.02,-.045])}),n.at([0,s,o-.22],[.1,0,0],()=>{n.add("matte",jt(l,.1,.46,.015),jn,[0,-.06,0]),n.add("fabric",jt(.37,.055,.43,.025),a,[0,.005,0]);for(const u of[-.12,.04])n.add("fabric",jt(.372,.057,.004,0),"#25281f",[0,.005,u]);for(const u of[1,-1])n.add("matte",jt(.04,.13,.44,.012),gs,[u*.215,-.005,.01]),n.add("fabric",jt(.045,.006,.24,.002),Yf,[u*.1,.036,.06],[0,u*.5,0]);n.add("metal",jt(.05,.014,.045,.004),kn,[0,.04,0])});const f=(u,d,g,x,m)=>{for(let v=0;v<20;v++){const M=new ds(x,.0075,6,3,Math.PI*2/20);M.rotateZ(v/20*Math.PI*2),n.add("gloss",M,v%2?Th:"#101112",[u,d,g],m,[1,1.25,1])}};if((t.handle==="centre"||t.handle==="loop")&&f(0,s+.07,o-.435,t.handle==="loop"?.036:.045,[-.35,0,0]),t.handle==="side")for(const u of[1,-1])f(u*.222,s+.11,o-.28,.042,[0,Fe,0]);n.rod("metal","#5d6466",[-.15,-1.08,o-.05],[-.15,i,r(i)+.14],.016),n.rod("metal","#5d6466",[.15,-1.08,o-.05],[.15,i,r(i)+.14],.016)}function C0(n,t,e,i,s=1){const{w:r,h:o,style:a}=t,l=.5*s,c=new Ws,h=a==="wide"?.04:.016,f=r/2;if(c.moveTo(-f,0),c.lineTo(f,0),c.lineTo(f,o-h),c.quadraticCurveTo(f,o,f-h,o),c.lineTo(-f+h,o),c.quadraticCurveTo(-f,o,-f,o-h),c.closePath(),n.at([0,e,i],[l,0,0],()=>{if(n.add("glass",new jr(c,8),"#ffffff",[0,0,0],[0,0,0],[1,s,1]),a==="wide")n.add("gloss",jt(r+.006,.012,.012,.003),Re,[0,0,0]),n.tube("gloss",Re,[[-f,0,0],[-f,o*.5*s,0],[-f+.002,(o-h)*s,0],[-f+h*.6,(o-h*.18)*s,0],[0,o*s,0],[f-h*.6,(o-h*.18)*s,0],[f-.002,(o-h)*s,0],[f,o*.5*s,0],[f,0,0]],.0022,80,5);else for(const u of[1,-1])n.add("gloss",jt(.007,o,.022,.002),Re,[u*(f+.003),o/2*s,-.004]),a==="frame"&&n.add("gloss",jt(r,.005,.012,.001),Re,[0,(u>0?o:0)*s,0])}),s>0&&(n.add("matte",jt(r*.78,.06,.2,.012),"#1c1f20",[0,e-.028,i-.07]),n.add("gloss",Ne(.052,.056,.012,28),"#0a1216",[0,e+.003,i-.035]),n.add("gloss",Ne(.04,.04,.004,28),"#123a33",[0,e+.0095,i-.035]),a!=="wide"))for(const u of[1,-1])n.rod("gloss",Re,[u*(f+.002),e-.03,i-.13],[u*(f+.002),e+o*.62,i+o*.28],.005,8)}const R0=(n,t,e,i)=>{n.add("matte",jt(.034,.1,.006,.002),jn,[t,e,.003]),n.add("metal",jt(.008,.014,.05,.002),kn,[t,e-.028,.028]),n.add("lamp",Ne(.0165,.0165,.016,20),"#6d1a14",[t,e-.028,.056],[0,0,Fe])},zs=(n,t,e)=>{const i=qe(n,e),s=1-Math.abs((t-i.yc)/i.hh)**i.n;return s<=0?0:i.hw*s**(1/i.n)};function my(n,t,e,i){const s=t.model,r=-1.1,o=[];for(let h=-1.2;h<=.95;h+=.05)o.push(h);const a=[],l=[];for(const h of o){const f=e.z-h,u=Br(s,f);if(!u)continue;const d=u.y-e.y,g=Math.max(r,qe(s,f).yc-qe(s,f).hh+.05-e.y),x=[];for(let m=0;m<=14;m++){const p=m/14,v=Fs(d+.002,g,p),M=Fs(u.x-.014,.47,w0((d-v)/.07,0,1)),y=v+e.y>qe(s,f).yc+.001||m>0?zs(s,v+e.y,f)-.025:1;x.push([Math.max(.1,Math.min(M,m===0?u.x-.012:y)),v,h])}a.push(x),l.push([[u.x-.002,d+.012,h],[u.x-.02,d+.014,h],[u.x-.04,d-.004,h],[u.x-.03,d-.03,h]])}for(const h of[1,-1]){n.add("matte",Sn(a.map(f=>f.map(([u,d,g])=>[h*u,d,g])),h<0),i.paint),n.add("matte",Sn(l.map(f=>f.map(([u,d,g])=>[h*u,d,g])),h<0),"#2a2e30");for(let f=4;f<a.length-3;f+=5){const u=a[f].slice(2,13);n.tube("matte",i.paint,u.map(([d,g,x])=>[h*(d-.004),g,x]),.011,20,5)}}const c=a.map(h=>h[14]);n.add("matte",Sn(c.map(([h,f,u])=>[[-h,f,u],[h,f,u]])),"#2b3032");for(const h of[a[0],a[a.length-1]])n.add("matte",Sn(h.map(([f,u,d])=>[[-f,u,d],[f,u,d]]),h===a[0]),"#1b1e20");return{rows:a}}function gy(n,t,e,i,s){const r=(a,l,c,h,f)=>{const u=[];for(let d=0;d<=26;d++){const g=Fs(a,l,d/26),x=Br(t,e.z-g);x&&u.push(Array.from({length:9},(m,p)=>{const v=p/4-1;return[v*(x.x-.004),x.y-e.y+h+f*(1-v*v),g]}))}u.length>1&&n.add("fabric",Sn(u),c)},o=t.canopy;r(-(o.z+o.lf*.995-e.z),i,"#141617",-.012,.012),r(s,e.z-o.z+o.la*.99,"#24282a",-.014,.02)}function xy(n,t,e,i,s){const r=[];for(let a=0;a<=14;a++){const l=a/14,c=Fs(i.z0,-1.14,l),h=Br(t,e.z-c),f=Math.min(i.w*(1-.12*l),(h?h.x:.1)-.012),u=i.y-.045*l,d=i.crown*(1+.2*l);r.push(Array.from({length:25},(g,x)=>{const m=x/12-1;return[m*f,u-d*Math.abs(m)**2.6,c]}))}n.add("fabric",Sn(r,!0),s);const o=r[0];n.tube("fabric",s,o.map(([a,l,c])=>[a,l-.007,c]),.0095,48,6),n.add("fabric",Sn(r.map(a=>a.map(([l,c,h])=>[l*.995,c-.02,h]))),"#0c0d0e");for(let a=-4;a<=4;a++){const[l,c,h]=o[12+a*2.5|0];n.add("metal",Ne(.0022,.0022,.002,6),"#3a3f41",[l,c+.0025,h-.03])}}function My(n,t){const e=bh[n.model.cockpit.layout];return e.deck?Sy(n,e,t):yy(n,e,t)}const vy="screen";function P0(n,t,e,i,s,r,o){const a=new ly(n,s,1024),l=i.finish(t,r);for(const c of s){const h=a.at.get(c),f=T0(c.round?new Mi(c.w/2,36):new ze(c.w,c.h),h,1024);t.stack.push(c.m),t.add(vy,f,"#ffffff"),t.stack.pop()}return{kit:t,stick:e,inst:a,tex:l,...o}}function yy(n,t,e){const i=n.model,s=i.cockpit,r=new Lo,o=new Lo,a=new E0,l=[],c=t.panel;my(r,n,s,t),gy(r,i,s,-.95,.3),xy(r,i,s,t.hood2,t.hood),A0(r,t.seat);const h=c.half,f=h.slice().reverse().map(([I,F])=>[-I,F]),u=[...h,...f],d=Math.max(...h.map(I=>I[1])),g=2*Math.max(...h.map(I=>I[0])),x=I=>{const F=c.y-I*Math.cos(c.tilt)+s.y,j=c.z+I*Math.sin(c.tilt);return zs(i,F,s.z-j)-.03},m=u.filter(([I,F],j)=>!(I===0&&j>0&&j<u.length-1&&u[j-1][0]===0)).map(([I,F])=>new Tt(Math.sign(I)*Math.min(Math.abs(I),Math.max(.1,x(F))),-F));r.at([0,c.y,c.z],[-c.tilt,0,0],()=>{const I=new Ws(m),F=new jr(I),j=F.attributes.uv,P=F.attributes.position;for(let G=0;G<j.count;G++)j.setXY(G,P.getX(G)/g+.5,1+P.getY(G)/d);r.add("matte",new nl(I,{depth:.02,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1}),t.panelPaint,[0,0,-.0245]),a.add(r,g,d,G=>{G.fill(t.panelPaint),G.wear();for(const[B,Y]of h)for(const q of[1,-1])G.dot("#14171a",q*(B-.012),w0(Y,.01,d-.012),.0028);for(const[,B,Y,q,J]of t.screens)G.frame("rgba(0,0,0,.4)",B-q/2-.02,Y-J/2-.02,q+.04,J+.04);for(const[B,Y,q,J]of t.gauges){G.dot("rgba(0,0,0,.35)",Y,q,J/2+.007);for(let tt=0;tt<4;tt++)G.dot("#8b9496",Y+Math.cos(tt*Fe+Fe/2)*(J/2+.0075),q+Math.sin(tt*Fe+Fe/2)*(J/2+.0075),.0016)}for(const[B,Y,q,J]of t.ctl)G.text(J,Y,q-L0[B]-.002,.0046);for(const[B,Y,q]of t.label)G.text(B,Y,q,.0048);G.text("LDG GEAR",t.gear[0],t.gear[1]-.056,.0046)},F);for(const[G,B,Y,q,J,tt]of t.screens){if(!cy(G))throw new Error("page "+G);La(r,B,-Y,q,J,tt),r.at([B,-Y,.005],null,()=>l.push({kind:G,w:q,h:J,m:r.m.clone()}))}for(const[G,B,Y,q]of t.gauges)r.add("matte",Va(q/2+.0015,.0034),Re,[B,-Y,.003],[0,0,0],[1,1,1.6]),r.at([B,-Y,.0035],null,()=>l.push({kind:G,w:q,h:q,round:!0,m:r.m.clone()})),["asi","alt","adi","hsi"].includes(G)&&r.add("gloss",Ne(.0045,.005,.009,12),Re,[B-q*.42,-Y-q*.46,.006],[Fe,0,0]);t.ctl.forEach(([G,B,Y,q],J)=>Ao[G](r,B,-Y,J,/FIRE/.test(q)?"#6b1d16":/CAUT/.test(q)?"#6b5412":void 0)),R0(r,t.gear[0],-t.gear[1]),r.at([t.gear[0]+.034,-t.gear[1]+.022,.004],null,()=>l.push({kind:"gearlt",w:.028,h:.028,m:r.m.clone()}))});const p=t.stick==="side"?-.5:-.53,v=-.56,M=I=>zs(i,p+s.y,s.z-I)-.03,y=.245,S=Math.min(.46,M(v),M(.2)),_=S-y,T=(S+y)/2,A=.27,b=.6;for(const[I,F]of[[-1,t.left],[1,t.right]])r.add("matte",jt(_,.06,A,.006),t.paint,[I*T,p-.031,v+A/2]),r.add("matte",jt(.012,.55,A+b,.004),t.paint,[I*(y+.004),p-.31,v+(A+b)/2]),r.at([I*T,p,v+A],[-Fe,0,0],()=>dy(r,a,F,_,b,t.paint));if(py(r,{p:[-T,p+.012,v+A/2+.02],...t.throttle}),t.stick==="side")Kf(r,T,p,v+.13,.036,.03),r.add("metal",Ne(.011,.014,.05,14),kn,[T,p+.04,v+.13]),r.at([T,p+.115,v+.125],[.1,0,.08],()=>Zf(r)),r.add("fabric",jt(_*.7,.04,.15,.016),"#1d2021",[T,p+.03,v+.3]);else{const I=t.stick==="cyclic",F=-.34;Kf(r,0,-1.07,F-.02,.06,.07),o.ao=!1,I?o.tube("metal","#3a4042",[[0,0,0],[0,.2,-.06],[0,.38,-.05],[0,.5,0]],.012,24,10):o.rod("metal","#4b5255",[0,0,0],[0,.47,0],.015,14,.012),o.at([0,I?.555:.53,0],[.05,0,0],()=>Zf(o,1.12)),o.origin=[0,-1.06,F],r.add("matte",jt(.2,.1,.13,.01),t.paint,[T,p+.01,v+.12]),Ao.k(r,T,p+.2,0)}for(const I of[1,-1]){const F=I*.12;r.rod("metal","#4e5557",[F,-.72,-1.08],[F,-.95,-.98],.011),r.add("metal",jt(.085,.115,.014,.004),"#565e60",[F,-.965,-.95],[-.5,0,0]);for(const j of[-.03,0,.03])r.add("metal",jt(.075,.006,.006,.001),kn,[F,-.965+j,-.94-j*.5],[-.5,0,0])}const E=(I,F)=>Math.min(.47,zs(i,I+s.y,s.z-F)-.025);r.rod("gloss",Th,[-E(-.42,-.3)+.012,-.42,-.34],[-E(-.42,-.2)+.012,-.42,-.22],.007),r.add("metal",Ne(.014,.014,.02,14),kn,[-E(-.42,-.34)+.01,-.42,-.35],[0,0,Fe]),r.tube("fabric","#2c3432",[[-.34,p+.01,.02],[-.28,-.42,.08],[-.2,-.46,-.02],[-.13,-.42,.06]],.016,40,10);for(let I=0;I<12;I++)r.add("fabric",Va(.0165,.0022,12),"#1b2120",[-.34+I*.0145,p+.02+Math.sin(I/12*Math.PI)*.05,.03+I*.004],[0,Fe,.8]);for(const I of[1,-1]){const F=I*(E(-.4,.12)-.012);r.add("matte",jt(.016,.06,.05,.006),jn,[F,-.4,.12]),r.add("gloss",Ne(.011,.013,.03,14),Re,[F-I*.015,-.375,.12],[.5,0,I*.6])}if(t.hud){const I=t.hood2.z0-.02,F=t.hood2.y+.012;C0(r,t.hud,F,I),t.hud.index&&r.at([-(t.hud.w/2+.035),F+.055,I+.03],null,()=>{r.add("matte",jt(.03,.078,.03,.004),Re,[0,0,-.016]),l.push({kind:"aoaix",w:.022,h:.066,m:r.m.clone()})})}if(t.bows[0].dz>0){const I=-t.bows[0].dz+.02,F=Br(i,s.z-I),j=F.c.y+F.c.h-s.y,P=(B,Y,q)=>{r.add("gloss",jt(.1,.038,.01,.005),Re,[B,Y,I+.03],[.2,B*-1.2,q]),r.add("mirror",jt(.09,.03,.003,.002),"#cfd6d8",[B,Y,I+.036],[.2,B*-1.2,q])},G=B=>[F.c.w*Math.sin(B)*.84,F.c.y+F.c.h*Math.cos(B)*.86-s.y,-B*.8];if(t.mirrors)for(const B of t.mirrors==="bow3"?[-.75,0,.75]:[-.62,.62])P(...G(B));r.add("gloss",go(.02,16),Re,[.06,j-.065-(t.mirrors==="bow3"?.012:0),I+.025]),r.add("lamp",Ne(.0135,.0135,.002,16),"#5f7f70",[.06,j-.065-(t.mirrors==="bow3"?.012:0),I+.045],[Fe,0,0]);for(const B of[1,-1]){const[Y,q]=G(B*1.2);r.add("metal",jt(.018,.06,.025,.004),kn,[Y,q,I+.02],[0,0,-B*.9])}}return P0(n,r,o,a,l,e,{layout:t})}function Sy(n,t,e){const i=n.model,s=i.cockpit,r=new Lo,o=new Lo,a=new E0,l=[],c=s.x,h=-1.15,f=1.35,u=S=>-(S-s.x),d=([S,_,T])=>[u(S),_-s.y,s.z-T];{const S=[];for(let E=0;E<=60;E++){const I=Fs(s.z-f,17,E/60),F=qe(i,I),j={...F,hw:Math.max(.02,F.hw-.07),hh:Math.max(.02,F.hh-.07)};S.push(Array.from({length:97},(P,G)=>{const[B,Y]=Nc(j,G/96*2*Math.PI);return[B,Y,I]}))}const _=y0(Sn(S),t.windows.panes.map(E=>S0(t.windows,E))),T=_.attributes.position;for(let E=0;E<T.count;E++)T.setXYZ(E,...d([T.getX(E),T.getY(E),T.getZ(E)]));r.add("liner",_,"#7d8685");for(const E of _0(i,t.windows).frame){const I=E.attributes.position;for(let F=0;F<I.count;F++)I.setXYZ(F,...d([I.getX(F),I.getY(F),I.getZ(F)]));E.computeVertexNormals(),r.add("liner",E,"#2b2f31")}const A=[];for(let E=0;E<=12;E++){const I=Fs(f,-1.5,E/12),F=zs(i,h+s.y,s.z-I)-.08;A.push([[c-F,h,I],[c+F,h,I]])}r.add("matte",Sn(A),"#31373a");const b=Array.from({length:49},(E,I)=>{const F=qe(i,s.z-f),[j,P]=Nc({...F,hw:F.hw-.06,hh:F.hh-.06},I/48*2*Math.PI);return d([j,P,s.z-f])});r.add("liner",Sn([b,b.map(()=>[c,0,f])]),"#59625f"),r.add("matte",jt(.7,1.75,.03,.01),"#4d5654",[c,h+.9,f-.03]),r.add("metal",Ne(.02,.02,.05,14),kn,[c+.28,h+.85,f-.06],[Fe,0,0])}const g=S=>Math.min(1.5,zs(i,-.3+s.y,s.z-S)-.1),x=[];for(let S=0;S<=10;S++){const _=Fs(-.62,-1.5,S/10),T=g(_);x.push(Array.from({length:25},(A,b)=>{const E=b/12-1;return[c+E*T,-.235-.05*Math.abs(E)**4-.05*S/10,_]}))}r.add("fabric",Sn(x,!0),t.hood),r.add("fabric",Sn(x.map(S=>S.map(([_,T,A])=>[_,T-.03,A]))),"#0c0d0e"),r.tube("fabric",t.hood,x[0].map(([S,_,T])=>[S,_-.014,T]),.016,60,8);const m=(S,_,T,A)=>b=>{b.fill(t.panelPaint),b.wear(),b.frame("rgba(0,0,0,.5)",-T/2+.002,.002,T-.004,A-.004),S.forEach(([,E],I)=>b.text(E,(I%_-(_-1)/2)*(T/_),(I/_|0)*(A/Math.ceil(S.length/_))+.011,.0062))},p=(S,_,T,A,b,E)=>r.at(S,_,()=>{r.add("matte",jt(T+.008,A+.008,.04,.004),jn,[0,-A/2,-.0215]),r.at([0,-A/2,.001],null,()=>a.add(r,T,A,m(E,b,T,A)));const I=A/Math.ceil(E.length/b);E.forEach(([F],j)=>Ao[F](r,(j%b-(b-1)/2)*(T/b),-((j/b|0)*I+I*.62),j))});p([c,-.262,-.6],[-.12,0,0],.62,.085,11,["r CRS 1","t F/D","k SPD","b N1","k HDG","b LNAV","b APP","k ALT","k V/S","t F/D","r CRS 2"].map(S=>[S[0],S.slice(2)]));const v=2*Math.min(1.35,zs(i,-.5+s.y,s.z+.8)-.12),M=.42;r.at([c,-.275,-.8],[-.2,0,0],()=>{r.add("matte",jt(v,M,.03,.006),t.panelPaint,[0,-M/2,-.0165]),r.at([0,-M/2,0],null,()=>a.add(r,v,M,S=>{S.fill(t.panelPaint),S.wear();for(let _=0;_<12;_++)for(const T of[.012,M-.012])S.dot("#14171a",(_-5.5)*v/12,T,.0035);S.text("CAPT",-.55,.012,.007),S.text("F/O",.55,.012,.007),S.text("LDG GEAR",.25,.318,.006)}));for(const S of[-1,1])for(const[_,T]of[["pfd",.66],["nd",.43]]){const A=S*T;La(r,A,-.165,.185,.215,4),r.at([A,-.165,.005],null,()=>l.push({kind:_,w:.185,h:.215,m:r.m.clone()}))}for(const[S,_]of[["eicas",-.11],["fcs",.11]])La(r,_,-.165,.185,.215,4),r.at([_,-.165,.005],null,()=>l.push({kind:S,w:.185,h:.215,m:r.m.clone()}));for(const[S,_]of[["adi",-.27],["alt",-.27+0],["asi",.27]]){const T=S==="alt"?.18:.09;r.add("matte",Va(.034,.0035),Re,[_,-T,.003],[0,0,0],[1,1,1.6]),r.at([_,-T,.0035],null,()=>l.push({kind:S,w:.064,h:.064,round:!0,m:r.m.clone()}))}R0(r,.27,-.2),r.at([.31,-.19,.004],null,()=>l.push({kind:"gearlt",w:.03,h:.03,m:r.m.clone()}));for(const S of[-.8,.8])for(const _ of[.1,.17,.24])Ao.r(r,S,-_)}),r.add("matte",jt(.44,.48,1,.015),t.paint,[c,h+.24,.02]);const y=h+.485;r.at([c,y,-.48],[-Fe+.35,0,0],()=>{r.add("matte",jt(.44,.2,.05,.006),t.paint,[0,-.1,-.02]);for(const S of[-1,1]){La(r,S*.11,-.075,.13,.085,0),r.at([S*.11,-.075,.006],null,()=>l.push({kind:"cdu",w:.13,h:.085,m:r.m.clone()}));for(let _=0;_<24;_++)r.add("gloss",jt(.011,.009,.005,.001),gs,[S*.11+(_%8-3.5)*.0165,-.14-(_/8|0)*.015,.006])}}),r.add("matte",jt(.3,.07,.26,.02),jn,[c,y+.02,-.16]);for(let S=0;S<4;S++){const _=c+(S-1.5)*.045;r.rod("metal",kn,[_,y+.03,-.12],[_,y+.15,-.2],.006),r.add("gloss",Eo(.0135,.02),Re,[_,y+.16,-.206],[0,0,Fe]),r.add("matte",jt(.006,.002,.2,0),"#050606",[_,y+.0555,-.16])}for(const S of[-1,1])r.add("gloss",Ne(.1,.1,.022,36),Re,[c+S*.2,y,-.14],[0,0,Fe]),r.add("matte",jt(.023,.012,.03,.002),ja,[c+S*.2,y+.095,-.14]);r.rod("metal",kn,[c+.165,y,.02],[c+.165,y+.09,-.02],.006),r.add("gloss",jt(.045,.014,.03,.005),ja,[c+.165,y+.1,-.024]),p([c,y+.002,.04],[-Fe,0,0],.4,.44,6,["k VHF 1","k VHF 2","k HF","t SEL","r XPDR","k CODE","t ADF","k NAV 1","k NAV 2","k ICS","t PA","r MODE","b CARGO","g RAMP","g JETT","t LIGHT","k DOME","k PNL","t TEST","b A/P","b TRIM","g PARK","k RUD","k AIL"].map(S=>[S[0],S.slice(2)])),p([c,.78,-.42],[Math.PI*.5+.32,0,0],.74,.62,10,[..."BATT,GEN 1,GEN 2,GEN 3,GEN 4,APU,EXT PWR,BUS TIE,INV 1,INV 2,PUMP 1,PUMP 2,PUMP 3,PUMP 4,XFEED,DUMP,TANK L,TANK R,CTR,QTY,START 1,START 2,START 3,START 4,IGN,FIRE 1,FIRE 2,FIRE 3,FIRE 4,TEST,BLEED L,BLEED R,PACK 1,PACK 2,TEMP,PRESS,WING AI,ENG AI,W/SHLD L,W/SHLD R,LDG L,LDG R,TAXI,STROBE,NAV,BEACON,SEATBELT,DOME,ELT,WIPER".split(",")].map((S,_)=>[/FIRE|DUMP|ELT/.test(S)?"g":/TEMP|QTY|WIPER|DOME|IGN/.test(S)?"r":_%7===6?"b":"t",S])),r.add("matte",jt(.8,.06,.74,.02),t.paint,[c,.835,-.11],[.32,0,0]),o.ao=!1,o.origin=[0,0,0],o.yokes=[0,2*c];for(const S of[0,2*c]){r.at([S,0,0],null,()=>{A0(r,{kind:"crew",recline:.16,handle:"none",cushion:t.cushion});for(const T of[1,-1])r.add("fabric",jt(.055,.04,.32,.014),"#2a2e30",[T*.27,-.6,-.02]);r.add("metal",Ne(.07,.12,.24,20),"#51585a",[0,-1.02,-.08]),r.rod("metal","#4b5255",[0,h,-.6],[0,-.55,-.5],.026);for(const T of[1,-1])r.add("metal",jt(.09,.12,.016,.004),"#565e60",[T*.13,-.98,-.88],[-.5,0,0]),r.rod("metal","#4e5557",[T*.13,-.75,-1],[T*.13,-.97,-.9],.01);r.rod("gloss",Re,[-.13,.3,-.45],[-.13,.145,-.55],.007),r.rod("gloss",Re,[.13,.3,-.45],[.13,.145,-.55],.007),r.add("matte",jt(.3,.07,.2,.02),"#2a2e30",[0,.33,-.4]),C0(r,{w:.25,h:.24,style:"posts"},.14,-.56,-1)});const _=S?1:-1;p([S+_*.5,-.52,-.52],[-Fe,0,_*.1],.2,.4,3,["k OXY","k INTPH","t MASK","k MAP LT","r AUDIO","t STBY","k CDU","t HTR","r TILLER"].map(T=>[T[0],T.slice(2)]))}for(const S of o.yokes)o.at([S,-.5,-.47],[-.35,0,0],()=>{o.add("gloss",jt(.16,.05,.05,.015),Re);for(const _ of[1,-1])o.tube("gloss",Re,[[_*.07,0,0],[_*.15,.005,.01],[_*.175,.05,.02],[_*.165,.12,.02]],.0155,24,10),o.add("gloss",jt(.035,.03,.035,.008),jn,[_*.163,.135,.02]),o.add("gloss",Ne(.005,.005,.008,10),_>0?gs:rl,[_*.163,.145,.04],[Fe,0,0])});return P0(n,r,o,a,l,e,{layout:t})}function _y(n){const t=bh[n.model.cockpit.layout],e=new Lo,i=!!t.deck,s=i?[0,2*n.model.cockpit.x]:[0],r={falcon:"#6b5d43",wasp:"#5d5a45",atlas:"#4a5461"}[n.id]||"#4c553f",o=i?.16:t.seat.recline;for(const a of s)e.at([a,0,0],null,()=>{const l=[0,-.7,.2-.58*Math.tan(o)-.04],c=[0,-.27,.13];if(e.add("gloss",go(.132,24),"#c9cdc9",[0,0,.085],[0,0,0],[.95,1.02,1.08]),!i)e.add("gloss",new zn(.136,22,12,Math.PI*1.17,Math.PI*.66,1.05,.78),"#1c1708",[0,0,.08]),e.add("gloss",Eo(.036,.03),"#232829",[0,-.085,-.045],[.7,0,0]),e.tube("fabric","#2c3432",[[0,-.11,-.05],[.03,-.24,-.06],[.1,-.4,.02]],.014,20,8);else{e.add("matte",go(.1,18),"#a07a62",[0,-.03,.05]);for(const u of[1,-1])e.add("gloss",Ne(.035,.035,.03,16),Re,[u*.13,-.01,.085],[0,0,Fe])}e.rod("fabric",r,l,c,.15,18,.165),e.add("fabric",Eo(.075,.27,16),r,[0,-.25,.14],[0,0,Fe]),e.add("fabric",jt(.27,.26,.1,.03),i?r:"#39402f",[0,-.4,.04],[-o,0,0]);const h=!i&&t.stick==="side"?[.34,-.4,-.4]:i?[.16,-.42,-.42]:[.03,-.5,-.34],f=i?[-.16,-.42,-.42]:[-.34,-.44,-.38];for(const[u,d]of[[1,h],[-1,f]]){const g=[u*.3,-.5,-.02];e.rod("fabric",r,[u*.2,-.26,.13],g,.05,12,.058),e.rod("fabric",r,g,d,.038,12,.048),e.add("matte",go(.042,12),"#2d3230",d)}for(const u of[1,-1]){const d=[u*.13,-.6,-.46];e.rod("fabric",r,[u*.09,-.72,l[2]],d,.065,14,.082),e.rod("fabric",r,d,[u*.12,-.97,-.82],.045,12,.06),e.add("gloss",jt(.085,.1,.2,.03),Re,[u*.12,-.98,-.86],[.5,0,0])}});return e}const Qi={WORLD:0,COCKPIT:1,OUTSIDE:2},vr=(n,t=.35)=>new He({vertexColors:!0,side:Ke,envMapIntensity:t,...n}),hc={},by=()=>hc.m||(hc.m={matte:vr({roughness:.82,metalness:.05}),liner:vr({roughness:.9},.3),fabric:vr({roughness:1},.16),gloss:vr({roughness:.42},.5),metal:vr({roughness:.38,metalness:.85},.7),mirror:vr({roughness:.06,metalness:1},1.2),lamp:new Ve({vertexColors:!0}),glass:new Cr({color:12582880,roughness:.04,metalness:0,transparent:!0,opacity:.1,side:Ke,depthWrite:!1,envMapIntensity:1.4,specularIntensity:1})}),uc=new Map;function Ty(n,t=!1){if(uc.has(n.id))return uc.get(n.id);const e=n.model.cockpit,i=My(n,t),s=new Ce,r=new Ce,o=new Ce,a=new He({color:328965,emissive:16777215,emissiveMap:i.inst.tex,emissiveIntensity:1,roughness:.22,metalness:0,envMapIntensity:.25}),l=new He({map:i.tex.map,emissiveMap:i.tex.legend,emissive:16777215,emissiveIntensity:0,roughness:.8,metalness:.05,envMapIntensity:.3,vertexColors:!0}),c={...by(),screen:a,plate:l};r.add(...i.kit.build(c)),i.stick.bins.size&&(o.add(...i.stick.build(c)),o.position.set(...i.stick.origin||[0,0,0]),r.add(o)),s.add(r),s.position.set(e.x,e.y,e.z),s.rotation.y=Math.PI;const h=new Ce;h.add(..._y(n).build(c)),h.position.copy(s.position),h.rotation.y=Math.PI,s.traverse(g=>{g.isMesh&&(g.castShadow=!g.material.transparent,g.receiveShadow=!0,g.layers.enable(Qi.COCKPIT),g.material.transparent&&(g.renderOrder=5))}),h.traverse(g=>{g.isMesh&&(g.castShadow=g.receiveShadow=!0,g.layers.set(Qi.OUTSIDE))});let f=0,u=0;const d={group:s,pilot:h,layout:i.layout,inst:i.inst,tris:()=>{let g=0;return s.traverse(x=>{x.isMesh&&(g+=x.geometry.index.count/3)}),g},setDay(g){a.emissiveIntensity=g?2.1:.95,l.emissiveIntensity=g?0:.55},draw:(g,x,m)=>i.inst.draw(g,x,m),controls(g,x,m){if(!i.stick.origin||i.stick.yokes)return;const p=1-Math.exp(-g*8);f+=(Wn.clamp(x*.02,-.12,.12)-f)*p,u+=(Wn.clamp(-m*.03,-.14,.14)-u)*p,o.rotation.set(f,0,u)}};return uc.set(n.id,d),d}const wy=16751164,_r=Math.PI/180,Ey=n=>.2969*Math.sqrt(n)-.126*n-.3516*n*n+.2843*n**3-.1036*n**4;function ya(n,t,e,i=0,s=14,r=28,o=0){const[a,l,c,h]=n,f=[],u=[],d=[],g=Math.abs(l[0]-a[0])||1,x=2*r+1,m=Math.tan(o*_r);for(let v=0;v<=s;v++){const M=v/s,y=a[0]+(l[0]-a[0])*M,S=a[1]+(l[1]-a[1])*M,_=h[0]+(c[0]-h[0])*M,T=h[1]+(c[1]-h[1])*M,A=1-.55*M,b=-(i/100)*(i>30?.09:.03)*g*M*M+M*g*.015;for(let E=0;E<=2*r;E++){const I=E<=r,F=I?E/r:(2*r-E)/r,j=y+(_-y)*F;f.push(e*j,(I?1:-1)*t*.5*Ey(F)/.1*A+b+j*m,S+(T-S)*F),u.push(E/(2*r),M)}}for(let v=0;v<s;v++)for(let M=0;M<2*r;M++){const y=v*x+M,S=y+x;d.push(y,S,y+1,y+1,S,S+1)}const p=new ye;return p.setAttribute("position",new $t(f,3)),p.setAttribute("uv",new $t(u,2)),p.setIndex(d),p.computeVertexNormals(),p}function Ly(n,t,e){const s=[],r=[],o=[],a=[],l=n.canopy;for(let f=0;f<=110;f++){const u=f/110,d=u<.12?u*u/.12*.5+u*.5:u;a.push(t+(e-t)*(.5-.5*Math.cos(Math.PI*d)))}if(l)for(let f=l.z-l.la-.05;f<l.z+l.lf+.05;f+=.035)a.push(f);a.sort((f,u)=>f-u);const c=a.length-1;for(let f=0;f<=c;f++){const u=a[f],d=qe(n,Math.min(e-1e-4,Math.max(t+1e-4,u)));for(let g=0;g<=72;g++){const[x,m]=Nc(d,g/72*2*Math.PI);s.push(x,m,u),r.push(g/72,(u-t)/(e-t))}}for(let f=0;f<c;f++)for(let u=0;u<72;u++){const d=f*73+u,g=d+72+1;o.push(d,g,d+1,d+1,g,g+1)}const h=new ye;return h.setAttribute("position",new $t(s,3)),h.setAttribute("uv",new $t(r,2)),h.setIndex(o),h.computeVertexNormals(),h}function Ay(n){const t=new oe(n.w,n.h,n.len,4,4,6),e=t.attributes.position,i=Math.sign(n.x)||0;for(let s=0;s<e.count;s++){const r=e.getX(s),o=e.getY(s),a=e.getZ(s),l=o/n.h+.5,c=r/n.w+.5,h=(a+n.len/2)/n.len;let f=0;n.kind==="box"?f=n.rake*(l-.5):n.kind==="chin"?f=n.rake*(.5-l):f=n.rake*((l-.5)*.6+(i?(i>0?c:1-c)-.5:0)*.8),e.setZ(s,a+f*h)}return t.computeVertexNormals(),t.translate(n.x,n.y,n.z-n.len/2),t}function I0(n,t,e={}){var Ct;const i=n.model,s=[],r=[],o=[],a=[],l=[],c=[],h=Math.max(1,n.gearH/1.5);n.span>20;const f=new Ce,u=new Ce,d=[1,-1],g=bh[i.cockpit.layout],x=(W,$={})=>{const V=new Cr({color:W,roughness:.4,metalness:.55,side:Ke,envMapIntensity:.7,...$});return V.userData.e=V.emissive.getHex(),s.push(V),V},m=(W,$,V,{kind:dt="wing",lt:Dt=1,...Ut}={})=>{const At=W>30,Et=li(va(!1),$,V),Wt=At?li(va(!0),$,V):Dt===1?Uf(i.livery,dt):li(Uf(i.livery,dt),Dt,Dt);return x(At?13214330:16777215,{map:Wt,bumpMap:Et,bumpScale:1.2,metalness:.3,roughness:.5,clearcoat:At?0:.35,clearcoatRoughness:.35,emissive:At?2757120:0,...Ut})},p=(W,$,V=0,dt=0,Dt=0,Ut=f,At=!1)=>{const Et=new Ht(W,$);return Et.position.set(V,dt,Dt),Ut.add(Et),At&&(Et.userData.skin=!0,c.push(Et)),Et},v=n.z0,M=n.z1,y=Ly(i,v,M),S=y.attributes.position,_=y.attributes.normal,T=[],A=n.group==="Fighters";for(let W=0;W<S.count;W++){const $=(S.getZ(W)-v)/(M-v),V=new te(1,1,1);$>(A?.93:.9)?V.set(A?9147031:4870742):$<.04&&V.set(5920080),V.multiplyScalar(1.04-.16*(_.getY(W)*.5+.5)),T.push(V.r,V.g,V.b)}y.setAttribute("color",new $t(T,3));const b=i.canopy?[Jv(i)]:g.windows.panes.map(W=>S0(g.windows,W)),E=m(0,8,Math.max(2,n.length/3),{vertexColors:!0,kind:"fuselage"});p(y0(y,b),E,0,0,0,f,!0),y.dispose();const I=i.cockpit,F=(Ct=i.canopy)==null?void 0:Ct.tint,j=W=>(W.layers.enable(Qi.COCKPIT),W),P=new Cr({color:F||1845806,metalness:F?.75:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:e.parked?.94:F?.42:.26,envMapIntensity:2.2,depthWrite:!!e.parked});e.parked&&P.color.set(F?3813140:726040);const G=new Cr({color:F||14478576,roughness:.05,metalness:0,transparent:!0,opacity:F?.075:.045,side:_n,depthWrite:!1,envMapIntensity:1.6}),B=x(F?3949382:3423296,{metalness:.3,roughness:.55});if(i.canopy){const W=$v(i,g.bows);p(W.glass,P).renderOrder=6;const $=p(W.inner,G);$.renderOrder=7,$.layers.set(Qi.COCKPIT);const V=x(i.livery.base,{metalness:.3,roughness:.55});W.skirt.forEach(dt=>j(p(dt,V))),W.rail.forEach(dt=>j(p(dt,B))),W.bow.forEach(dt=>j(p(dt,B)))}else{P.side=Ke,P.opacity=e.parked?.94:.3;const W=_0(i,g.windows);W.glass.forEach($=>p($,P).renderOrder=6),W.frame.forEach($=>p($,B))}const Y=e.parked?null:Ty(n,e.lite);Y&&f.add(Y.group,Y.pilot);const q=i.wing.pts,J=(q[1][0]+q[2][0])/2,tt=(q[1][1]+q[2][1])/2,mt=i.wing.y+J*Math.tan((i.wing.dih||0)*_r);for(const W of d){const $=W>0?t.dL:t.dR;p(ya(q,i.wing.th,W,$,16,32,i.wing.dih||0),m($,2,4),0,i.wing.y,0,f,!0),i.lex&&p(ya(i.lex.pts,i.lex.th,W,0,6,18),m(0,1,2),0,i.lex.y,0,f,!0),p(ya(i.stab.pts,i.stab.th,W,t.dT,10,20,i.stab.dih||0),m(t.dT,1,2),0,i.stab.y,0,f,!0);const V=new He({color:1118481,emissive:W>0?16719904:2162496,emissiveIntensity:2.5});p(new zn(.07*h,10,8),V,W*(J+(i.tipRails||0)),mt+.05,tt+.4);const dt=new He({color:1118481,emissive:16777215,emissiveIntensity:.3});if(a.push(dt),p(new zn(.06*h,8,6),dt,W*J,mt+.1,tt-.3),i.tipRails){p(new oe(.12,.12,2.6),x(7174013),W*(J+.1),mt,tt-.3,f,!0);const Dt=p(new fe(.065,.065,2.9,14),x(15265006,{metalness:.2}),W*(J+.1),mt-.14,tt-.1);Dt.rotation.x=Math.PI/2;const Ut=p(new Bs(.065,.25,14),x(5988710),W*(J+.1),mt-.14,tt+1.42);Ut.rotation.x=Math.PI/2;for(const At of[.9,-1.2])for(let Et=0;Et<4;Et++){const Wt=p(new oe(.01,.22,.25),x(15265006),W*(J+.1),mt-.14,tt+At);Wt.rotation.z=Et*Math.PI/4}}}for(const W of i.fins){const $=ya(W.pts,W.th,1,t.dT,10,22),V=Math.sign(W.x)||1;if($.rotateZ(Math.PI/2),$.rotateZ(-W.cant*_r*V),$.translate(W.x,W.y,0),p($,m(t.dT,1,1.5),0,0,0,f,!0),W.cant<90){const dt=Math.max(...W.pts.map(Et=>Et[0])),Dt=W.pts[2],Ut=-W.cant*_r*V,At=new He({color:1118481,emissive:16777215,emissiveIntensity:.3});a.push(At),p(new zn(.06*h,8,6),At,W.x-Math.sin(Ut)*dt,W.y+Math.cos(Ut)*dt+.05,Dt[1])}}const ft=t.dE>30,nt=new He({color:329223,roughness:.95});for(const W of i.intakes||[]){p(Ay(W),m(0,1,1),0,0,0,f,!0);const $=p(new ze(W.w*.84,W.h*.84),nt,W.x,W.y,W.z-.2);$.rotation.y=0}const ot=x(ft?8014378:4999236,{metalness:.9,roughness:.38,map:li(va(!0),2,1),emissive:ft?3806208:0});for(const W of i.nozzles||[]){const $=W.len,V=new He({color:0,emissive:ft?16738816:16751189,emissiveIntensity:1});if(l.push({mat:V,bad:ft}),W.kind==="2d"){const dt=W.h,Dt=W.r;p(new oe(2*Dt,2*dt,$,1,1,1),ot,W.x,W.y,W.z+$/2,f,!0);for(const At of[1,-1]){const Et=p(new oe(2*Dt,.05,.55),ot,W.x,W.y+At*(dt-.05),W.z-.2);Et.rotation.x=At*.12}const Ut=p(new ze(2*Dt*.85,2*dt*.7),V,W.x,W.y,W.z+.25);Ut.rotation.y=Math.PI}else{const dt=W.r,Dt=[[dt*.96,$],[dt,$*.55],[dt*.95,$*.2],[dt*.86,0],[dt*.8,.02]].map(([Wt,Vt])=>new Tt(Wt,Vt)),Ut=new Ar(Dt,32),At=p(Ut,ot,W.x,W.y,W.z,f,!0);At.rotation.x=Math.PI/2,p(new Mi(dt*.8,24),nt,W.x,W.y,W.z+$*.7).rotation.y=Math.PI;const Et=p(new Mi(dt*.62,24),V,W.x,W.y,W.z+$*.6);Et.rotation.y=Math.PI;for(let Wt=0;Wt<14;Wt++){const Vt=Wt/14*Math.PI*2,O=p(new oe(.015,.03,$*.55),x(3025705,{metalness:.9}),W.x+Math.cos(Vt)*dt*.9,W.y+Math.sin(Vt)*dt*.9,W.z+$*.25);O.rotation.z=Vt}}}for(const W of i.engines||[])for(const $ of W.x===0?[1]:d){const V=new Ce;V.position.set($*W.x,W.y,W.z),f.add(V);const dt=W.r,Dt=W.len/2,Ut=x(ft?16755034:5923944,{metalness:.9,roughness:.35,map:ft?li(va(!0),1,1):null,emissive:ft?8010240:0}),At=[[dt*.8,Dt],[dt*.96,Dt-.15],[dt,Dt-.5],[dt,0],[dt*.9,-Dt*.7],[dt*.72,-Dt]].map(([z,R])=>new Tt(z,R)),Et=p(new Ar(new Ba(At).getPoints(24),36),Ut,0,0,0,V,!0);Et.rotation.x=Math.PI/2,p(new Mi(dt*.78,32),nt,0,0,Dt-.55,V);const Wt=p(new Mi(dt*.76,32),new He({map:Bv(),metalness:.8,roughness:.4}),0,0,Dt-.45,V);o.push(Wt);const Vt=p(new fe(dt*.62,dt*.74,.6,28,1,!0),x(3817796,{metalness:.9}),0,0,-Dt-.3,V);Vt.rotation.x=Math.PI/2;const O=new He({color:0,emissive:ft?16738816:6288383,emissiveIntensity:1});l.push({mat:O,bad:ft}),p(new Mi(dt*.58,24),O,0,0,-Dt-.15,V).rotation.y=Math.PI;const U=i.wing.y-i.wing.th/2;U>W.y+dt+.15&&p(new oe(.35,U-(W.y+dt)+.1,W.len*.55),x(12173506),0,(U-W.y)/2+dt/2,0,V)}for(const W of i.rotors||[])for(const $ of d){const V=new Ce;V.position.set($*W.x,W.y,W.z),p(new fe(W.r,W.r,.03,36),new Ve({color:10477027,transparent:!0,opacity:.1,depthWrite:!1}),0,0,0,V);for(let dt=0;dt<4;dt++){const Dt=p(new oe(W.r,.035,.2),x(2767420),Math.cos(dt*Math.PI/2)*W.r/2,0,-Math.sin(dt*Math.PI/2)*W.r/2,V);Dt.rotation.y=dt*Math.PI/2}p(new fe(.16,.2,.18,16),x(9082264),0,0,0,V),p(new fe(.09,.09,W.y-.3,10),x(2767420),$*W.x,(W.y+.3)/2,W.z),f.add(V),r.push(V)}const Mt=Nv(n,t.gear),vt=t.gear<50,It=vh(t.gear),Ot=yh(n),{r:Pt,w:Nt,dual:Ft}=Ot,k=Uc(n),bt=[],st=x(vt?wy:12896972,{metalness:.85,roughness:.3,emissive:vt?8010240:0}),gt=new He({color:1382940,roughness:.95,metalness:0}),D=x(9082264,{metalness:.9,roughness:.3}),ut=x(14870762,{metalness:.95,roughness:.15}),ct=x(12173506),L=new Ar(new Ba([[.55*Pt,-Nt/2],[.92*Pt,-Nt/2],[Pt,-Nt*.32],[Pt,Nt*.32],[.92*Pt,Nt/2],[.55*Pt,Nt/2]].map(W=>new Tt(...W))).getPoints(16),40);for(const W of k){const{x:$,z:V,r:dt}=W,Dt=qe(i,V),Ut=i.sponson&&$?i.sponson.y:Math.abs($)>Dt.hw-.05?i.wing.y-.05:0,At=new Ce,Et=new Ce;At.position.set($,Ut,V),u.add(At),At.add(Et),bt.push({leg:Et,wheel:null,r:dt});const Wt=-(It?Dv(n,W):n.gearH)+dt-Ut,Vt=-Wt;if(!It){p(new fe(.085*h,.095*h,Vt*.56,16),st,0,-Vt*.28,0,At),p(new fe(.058*h,.058*h,Vt*.62+Ot.stroke,14),ut,0,-Vt*.69+Ot.stroke/2,0,Et);for(const[z,R,K]of[[-Vt*.5,At,1],[-Vt*.86,Et,-1]]){const Z=p(new oe(.05*h,.26*h,.03*h),st,0,z-K*.06*h,-.12*h,R);Z.rotation.x=K*.55}if($!==0){const z=Math.sign($),R=p(new oe(.03,Vt*.6,.8*h),ct,z*.25*h,-Vt*.3,0,At);R.rotation.z=z*.12;const K=p(new fe(.03*h,.03*h,Vt*.62,8),st,-z*.14*h,-Vt*.26,0,At);K.rotation.z=-z*.42}else{for(const z of d)p(new oe(.02,Vt*.34,.6*h),ct,z*.2*h,-Vt*.2,.1,At);p(new fe(.05*h,.05*h,.08,14),new He({color:1118481,emissive:16777215,emissiveIntensity:3}),0,-Vt*.42,.13*h,At).rotation.x=Math.PI/2}}const O=p(new fe(.05*h,.05*h,Nt*(Ft?2.1:1.15),10),st,0,Wt,0,Et);O.rotation.z=Math.PI/2;const U=new Ce;U.position.set(0,Wt,0),Et.add(U),bt[bt.length-1].wheel=U;for(const z of Ft?[-.65*Nt,.65*Nt]:[0]){const R=p(L,gt,z,0,0,U);R.rotation.z=Math.PI/2,R.scale.set(dt/Pt,1,dt/Pt);const K=p(new fe(.5*dt,.5*dt,Nt*1.02,22),D,z,0,0,U);K.rotation.z=Math.PI/2;for(let Z=0;Z<6;Z++){const _t=Z*Math.PI/3,Rt=p(new fe(.075*dt,.075*dt,Nt*1.05,8),gt,z,Math.cos(_t)*dt*.32,Math.sin(_t)*dt*.32,U);Rt.rotation.z=Math.PI/2}}}if(f.add(u),i.sponson)for(const W of d){const $=i.sponson,V=new zn(1,28,20);p(V,x(i.livery.base,{metalness:.3,roughness:.55}),W*($.x-.25),$.y,$.z).scale.set($.w/2*1.25,$.h/2,$.len/2)}let w=null;if(n.hook){const W=v+2.6,$=qe(i,W),V=n.navyHook?2.5:2;w=new Ce,w.position.set(0,$.yc-$.hh-.03,W),w.userData={hl:V};const dt=p(new fe(.045,.055,V,10),x(2304300),0,0,-V/2,w);dt.rotation.x=Math.PI/2,p(new oe(.16,.09,.2),x(15259722),0,-.01,-V,w),f.add(w)}p(new fe(.012*h,.012*h,1.1*h,6),x(10135208),0,qe(i,M-.2).yc,M+.45*h).rotation.x=Math.PI/2;for(const W of[3,6]){const $=I.z-W*h*.75,V=qe(i,$);V.hh&&p(new oe(.025,.2,.3),x(7173755),0,V.yc+V.hh+.08,$)}const H=new He({color:2241314,emissive:10354608,emissiveIntensity:.35});if(A)for(const W of d){const $=qe(i,I.z+.9);p(new oe(.01,.06,.55),H,W*($.hw+.001),$.yc,I.z+.9)}f.rotation.y=Math.PI;const ht=new Ce;return ht.add(f),ht.rotation.order="YXZ",ht.traverse(W=>{W.isMesh&&(W.castShadow=!W.material.transparent,W.receiveShadow=!W.material.transparent)}),{group:ht,body:f,gearG:u,cockpit:Y,rideH:Mt,mats:s,rotors:r,skins:c,update:(W,$,V={})=>{r.forEach(dt=>dt.rotation.y+=W*(V.fast?40:12)),o.forEach(dt=>dt.rotation.z+=W*(t.dE>=70?0:V.thrust?30:8)),a.forEach(dt=>dt.emissiveIntensity=$%1.3<.1?8:.3),l.forEach(dt=>dt.mat.emissiveIntensity=dt.bad?1.5+Math.random()*2.5:V.thrust?2.2:.9)},setGear:(W,$=0)=>bt.forEach((V,dt)=>{V.leg.position.y=It?0:-W[dt],V.wheel.rotation.x=$/V.r%(2*Math.PI)}),setHook:(W,$,V)=>{if(!w)return;let dt=0;const{hl:Dt}=w.userData,Ut=V*_r,At=w.position;if(W)for(let Et=2;Et<=52;Et+=1){const Wt=Et*_r;if($+(At.y-Math.sin(Wt)*Dt)*Math.cos(Ut)+(At.z-Math.cos(Wt)*Dt)*Math.sin(Ut)<.07)break;dt=Wt}w.rotation.x=-dt},release:()=>{Y&&(Y.group.removeFromParent(),Y.pilot.removeFromParent())}}}function Cy(n,t){const e=n.cockpit;e&&n.release();const i=n.group.clone(!0);e&&n.body.add(e.group,e.pilot);const s=new Ve({color:t,transparent:!0,opacity:.1,depthWrite:!1,blending:ks,toneMapped:!1}),r=[];return i.traverse(o=>{o.isMesh?(o.material=s,o.castShadow=!1):(o.isLine||o.isPoints)&&r.push(o)}),r.forEach(o=>o.removeFromParent()),i}const Co={fov:66,down:-10,near:.15},qf=Math.PI/180,fc=new an,Ry=new En(0,0,0,"YXZ");function N0(n,t,e,i,s,r){const o=n.model.cockpit;t.updateMatrixWorld(!0),i.set(-o.x,o.y,-o.z).applyMatrix4(t.matrixWorld),fc.copy(t.quaternion).multiply(new an().setFromEuler(Ry.set((Co.down+e.pitch)*qf,e.yaw*qf,0))),s.set(0,0,-1).applyQuaternion(fc),r.set(0,1,0).applyQuaternion(fc)}function D0(n,t,e,i){const s=e.layers.mask,r=e.near,o=t.background,a=n.autoClear,l=n.shadowMap.autoUpdate;e.layers.set(Qi.COCKPIT),e.near=.02,e.updateProjectionMatrix(),t.background=null,n.autoClear=!1,n.shadowMap.autoUpdate=!1,n.setRenderTarget(i),n.clearDepth(),n.render(t,e),e.layers.mask=s,e.near=r,e.updateProjectionMatrix(),t.background=o,n.autoClear=a,n.shadowMap.autoUpdate=l}class Py extends Ys{constructor(t,e){super(),this.scene=t,this.cam=e,this.needsSwap=!1,this.enabled=!1}render(t,e,i){D0(t,this.scene,this.cam,this.renderToScreen?null:i)}}class Iy{constructor(t,e){this.r=t,this.scene=e,this.cam=new Pn(Co.fov+4,1.6,Co.near,3e4),this.cam.layers.set(Qi.WORLD),this.out=new c0,this.out.renderToScreen=!0,this.rt=null,this.samples=4,this.skip=!1,this.n=0,this.up=new N,this.dir=new N}configure(t){this.every=t.every,this.samples!==t.samples&&(this.samples=t.samples,this.dispose())}dispose(){var t;(t=this.rt)==null||t.dispose(),this.rt=null}place(t,e,i){N0(t,e,i,this.cam.position,this.dir,this.up),this.cam.up.copy(this.up),this.cam.lookAt(this.dir.add(this.cam.position)),this.cam.updateMatrixWorld(!0)}size(t){const e=Math.min(this.r.getPixelRatio(),2),i=Math.max(2,Math.round(t.w*e)),s=Math.max(2,Math.round(t.h*e));if(!this.rt)this.rt=new Xn(i,s,{type:fi,samples:this.samples});else if(this.rt.width!==i||this.rt.height!==s)this.rt.setSize(i,s);else return;this.cam.aspect=i/s,this.cam.updateProjectionMatrix(),this.n=0}render(t,e,i={}){var o,a;const s=this.r;if(this.size(t),this.n++%this.every===0){const l=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,(o=i.before)==null||o.call(i,this.cam,this.rt.height),s.setRenderTarget(this.rt),s.clear(),s.render(this.scene,this.cam),D0(s,this.scene,this.cam,this.rt),(a=i.after)==null||a.call(i),s.shadowMap.autoUpdate=l}const r=e-t.y-t.h;s.setRenderTarget(null),s.setViewport(t.x,r,t.w,t.h),s.setScissor(t.x,r,t.w,t.h),s.setScissorTest(!0),this.out.render(s,null,this.rt),s.setScissorTest(!1),s.setViewport(0,0,s.domElement.clientWidth,e)}}class ol extends Ht{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Pn;const i=this,s=e.color!==void 0?new te(e.color):new te(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||ol.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new rs,f=new N,u=new N,d=new N,g=new _e,x=new N(0,0,-1),m=new Ze,p=new N,v=new N,M=new Ze,y=new _e,S=this.camera,_=new Xn(r,o,{samples:c,type:fi}),T=new pn({name:l.name!==void 0?l.name:"unspecified",uniforms:Gs.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=_.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(A,b,E){if(u.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(E.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(u,d),p.dot(f)>0)return;p.reflect(f).negate(),p.add(u),g.extractRotation(E.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),v.subVectors(u,x),v.reflect(f).negate(),v.add(u),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(f),S.lookAt(v),S.far=E.far,S.updateMatrixWorld(),S.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(S.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const I=S.projectionMatrix;M.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],M.z=-1,M.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(M)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,i.visible=!1;const F=A.getRenderTarget(),j=A.xr.enabled,P=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(_),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(b,S),A.xr.enabled=j,A.shadowMap.autoUpdate=P,A.setRenderTarget(F);const G=E.viewport;G!==void 0&&A.state.viewport(G),i.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),i.material.dispose()}}}ol.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Er=6288383,Rs=16751164,dc=15269375,Be=n=>-n,pe=(n=0,t=0,e=0)=>new N(n,t,e),pc=n=>new an().setFromEuler(new En(0,n,0)),Aa=(n,t=2)=>new te(n).multiplyScalar(t);function al(n){const t=new Set;for(;n.children.length;){const e=n.children[0];n.remove(e),e.traverse(i=>{i.geometry&&i.geometry.dispose(),i.material&&[].concat(i.material).forEach(s=>t.add(s))})}t.forEach(e=>e.dispose())}let yr=class{constructor(){this.m=new Map}add(t,e,i,s,r){const o=t.index?t.toNonIndexed():t.clone();o.applyMatrix4(new _e().compose(i||pe(),s||new an,r||pe(1,1,1))),this.m.has(e)||this.m.set(e,[]),this.m.get(e).push(o)}build(t,e=!0){for(const[i,s]of this.m){const r=new Ht(Hi(s,!1),i);r.castShadow=e&&!i.transparent,r.receiveShadow=!0,t.add(r)}}};const hn=(n,t={})=>new He({color:n,roughness:.6,metalness:.2,envMapIntensity:.5,...t});function Ny(n,t){al(n);const e=t.W/2,i=t.L,s=t.H,r=s*.72,o=28,a={spots:[],walls:{},rabbit:null};let l=7;const c=()=>(l=l*16807%2147483647)/2147483647,h=Array.from({length:o+1},(X,xt)=>{const wt=Math.PI*xt/o;return pe(e*Math.cos(wt),r+(s-r)*Math.sin(wt),0)}),f=Math.min(1,(s-r)*.5),u=h.map(X=>{const xt=pe(X.x,X.y-r,0).normalize();return pe(X.x-xt.x*f,X.y-xt.y*f,0)}),d=X=>r+(s-r)*Math.sqrt(Math.max(0,1-(X/e)**2)),g=hn(5661802,{metalness:.85,roughness:.45}),x=new yr,m=new fe(.05,.05,1,5),p=new oe(.5,r,.35),v=[];for(let X=0;X<i;X+=24)v.push(X);v.push(i);const M=(X,xt,wt)=>new Yr(new No(X.map(Zt=>pe(Zt.x,Zt.y,xt))),o*2,wt,6),y=(X,xt,wt)=>{const Zt=pe(X.x,X.y,wt),ie=pe(xt.x,xt.y,wt),Kt=ie.clone().sub(Zt),ge=Kt.length();x.add(m,g,Zt.clone().add(ie).multiplyScalar(.5),new an().setFromUnitVectors(pe(0,1,0),Kt.normalize()),pe(1,ge,1))};for(const X of v){const xt=Be(X);x.add(M(h,xt,.16),g),x.add(M(u,xt,.1),g);for(let wt=0;wt<o;wt++)y(h[wt],u[wt],xt),y(u[wt],h[wt+1],xt);for(const wt of[-1,1])x.add(p,g,pe(wt*e,r/2,xt))}for(let X=3;X<o;X+=3)x.add(new oe(.12,.12,i),g,pe(h[X].x,h[X].y+.05,-i/2));x.build(n,!1);const S=kv(),_=(X,xt)=>hn(X,{map:xt,bumpMap:xt,bumpScale:2.5,emissiveMap:xt,emissive:2830901,metalness:.2,roughness:.75,side:Ke});for(const X of[-1,1]){const xt=new Ht(new ze(i,r),_(12897488,li(S,i,1)));xt.rotation.y=Math.PI/2,xt.position.set(X*e,r/2,Be(i/2)),xt.receiveShadow=!0,n.add(xt),a.walls[X<0?"l":"r"]=xt}const T=new Ws;T.moveTo(-e,0),T.lineTo(e,0),h.forEach(X=>T.lineTo(X.x,X.y)),T.closePath();const A=new Ht(new jr(T),_(11910850,S));A.position.z=Be(i),A.receiveShadow=!0,n.add(A),a.walls.back=A;{const X=Math.max(1,Math.round(i/8)),xt=[],wt=[],Zt=[],ie=[0];for(let he=1;he<=o;he++)ie.push(ie[he-1]+h[he].distanceTo(h[he-1]));for(let he=0;he<=X;he++)for(let C=0;C<=o;C++)xt.push(h[C].x,h[C].y+.2,-i*he/X),wt.push(ie[C],i*he/X);for(let he=0;he<X;he++)for(let C=0;C<o;C++){const Q=he*(o+1)+C,et=Q+o+1;Zt.push(Q,et,Q+1,Q+1,et,et+1)}const Kt=new ye;Kt.setAttribute("position",new $t(xt,3)),Kt.setAttribute("uv",new $t(wt,2)),Kt.setIndex(Zt),Kt.computeVertexNormals();const ge=new Ht(Kt,_(10134696,S));n.add(ge),a.walls.roof=ge}const b=new Ht(new ze(t.W*.6,r*.7),hn(4015947,{map:li(S,24,1),metalness:.4,roughness:.6}));b.position.set(0,r*.35,Be(i)+.06),n.add(b);const E=t.W*.4,I=new Ht(new ze(E,E/4),new Ve({map:Wv("BAY 07","LANDING OPS // CLEAR TO LAND"),toneMapped:!1}));I.position.set(0,r*.7+E/8+.4,Be(i)+.08),n.add(I);const F=zv(),j=new ol(new ze(t.W,i),{textureWidth:1024,textureHeight:1024,color:7306370,clipBias:.003});j.rotation.x=-Math.PI/2,j.position.set(0,0,Be(i/2)),n.add(j);const P=new Cr({map:li(F,t.W/8,i/8),bumpMap:li(F,t.W/8,i/8),bumpScale:1,transparent:!0,opacity:.84,roughness:.55,clearcoat:.5,clearcoatRoughness:.35,envMapIntensity:.8}),G=new Ht(new ze(t.W,i),P);G.rotation.x=-Math.PI/2,G.position.set(0,.006,Be(i/2)),G.receiveShadow=!0,n.add(G),a.refl=j,a.setReflect=X=>{j.visible=X,P.transparent=X,P.opacity=X?.84:1,P.needsUpdate=!0};const B=new yr,Y=hn(14267136,{roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),q=hn(15265520,{roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}),J=hn(658960,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2});for(const X of[-1,1])B.add(new oe(.18,.012,i),Y,pe(X*(e-1.2),.02,Be(i/2))),B.add(new oe(.4,.012,i),J,pe(X*(e-.5),.02,Be(i/2)));for(let X=4;X<i;X+=12)B.add(new oe(.2,.012,5.5),q,pe(0,.02,Be(X+2.75)));B.build(n,!1);const tt=new Ve({map:Hv(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),mt=new yr;for(let X=0;X<Math.min(30,i/12);X++){const xt=1.5+c()*3;mt.add(new ze(xt,xt),tt,pe((c()-.5)*(t.W-4),.03,Be(c()*i)),new an().setFromEuler(new En(-Math.PI/2,0,c()*6)))}mt.build(n,!1);const ft=hn(3495002,{metalness:.5,roughness:.5}),nt=hn(1778984),ot=hn(12153386,{metalness:.6,roughness:.45}),Mt=hn(3039114,{metalness:.6,roughness:.45}),vt=hn(14263296),It=hn(10631978),Ot=hn(16742938),Pt=hn(8020544,{roughness:.9}),Nt=hn(1053718,{roughness:.95}),Ft=hn(11542046),k=new Li(1.6,1.2,1.6,2,.06),bt=new oe(.12,1.24,1.64),st=new fe(.32,.32,.95,16),gt=new ds(.325,.02,6,20),D=new Bs(.17,.5,14),ut=new fe(.12,.12,.08,10),ct=new Li(2.2,1.1,1.2,2,.08),L=new Li(1.2,.8,.6,2,.04),w=new oe(1.2,.06,.14),H=new fe(.1,.1,.55,12),ht=new an().setFromEuler(new En(Math.PI/2,0,0)),yt=new an().setFromEuler(new En(0,0,Math.PI/2)),rt=new yr;for(let X=30;X<i-30;X+=36){const xt=-(e-2.2),wt=e-2,Zt=Be(X);rt.add(k,ft,pe(xt,.6,Zt)),rt.add(bt,nt,pe(xt-.4,.6,Zt)),rt.add(bt,nt,pe(xt+.4,.6,Zt)),rt.add(k,ft,pe(xt,1.55,Zt),pc(c()*.5-.25),pe(.75,.75,.75));for(let ie=0;ie<3;ie++){const Kt=xt+1.6+ie*.72,ge=Zt+.9,he=ie%2?Mt:ot;rt.add(st,he,pe(Kt,.475,ge)),rt.add(gt,nt,pe(Kt,.22,ge),ht),rt.add(gt,nt,pe(Kt,.72,ge),ht)}rt.add(ct,vt,pe(wt,.72,Zt+10));for(const[ie,Kt]of[[-.8,-.45],[.8,-.45],[-.8,.45],[.8,.45]])rt.add(ut,Nt,pe(wt+ie,.12,Zt+10+Kt),yt);rt.add(L,It,pe(wt,.52,Zt-6));for(const[ie,Kt]of[[-.5,-.22],[.5,-.22],[-.5,.22],[.5,.22]])rt.add(ut,Nt,pe(wt+ie,.1,Zt-6+Kt),yt,pe(.8,.8,.8));for(let ie=0;ie<3;ie++)rt.add(w,Pt,pe(wt-.2,.03,Zt-20+(ie-1)*.4),pc(Math.PI/2),pe(1,1,1.1));rt.add(k,ft,pe(wt-.2,.86,Zt-20),pc(.2),pe(.7,.7,.7)),rt.add(H,Ft,pe(e-.15,1.3,Zt+5));for(const ie of[-1,1])rt.add(D,Ot,pe(ie*(e-4.4),.25,Zt+3))}rt.build(n);const pt=new He({color:1118481,emissive:14677759,emissiveIntensity:3}),St=new He({color:1118481,emissive:16773596,emissiveIntensity:2.2}),Ct=new yr,W=new oe(3.2,.18,.5),$=new oe(3,.04,.4),V=new oe(.04,.32,.9),dt=new oe(.22,.45,1.05);for(let X=12;X<i;X+=24)for(const xt of[-e/2.2,e/2.2]){const wt=d(xt)-.7;Ct.add(W,g,pe(xt,wt,Be(X))),Ct.add($,pt,pe(xt,wt-.12,Be(X)))}for(let X=12;X<i;X+=24)for(const xt of[-1,1])Ct.add(dt,g,pe(xt*(e-.13),5.2,Be(X))),Ct.add(V,St,pe(xt*(e-.25),5.2,Be(X)));Ct.build(n,!1);const Dt=Math.max(48,i/5),Ut=[];for(let X=Dt/2;X<i;X+=Dt)for(const xt of[-e/2.2,e/2.2])Ut.push([xt,X]);const At=Math.max(1,Math.ceil(Ut.length/3)),Et=new Ve({color:13496063,alphaMap:Vv(),transparent:!0,opacity:.018,depthWrite:!1,blending:ks,side:Ke,toneMapped:!1});Ut.forEach(([X,xt],wt)=>{const Zt=d(X)-.8,ie=new rv(16773340,5*Zt*Zt,0,.85,.95,2);ie.position.set(X,Zt,Be(xt)),ie.target.position.set(X,0,Be(xt)),ie.userData.key=wt%At===0,ie.shadow.bias=-4e-4,ie.shadow.camera.near=1,ie.shadow.camera.far=s*2+10,n.add(ie,ie.target),a.spots.push(ie);const Kt=new Ht(new Bs(Zt*Math.tan(.85)*.9,Zt,28,1,!0),Et);Kt.position.set(X,Zt/2,Be(xt)),n.add(Kt)});const Wt=_h();for(const X of[-1,1]){const xt=li(Wt,1,r/2),wt=new Ht(new oe(1.2,r,1.2),hn(16777215,{map:xt,roughness:.6}));wt.position.set(X*(e+.6),r/2,.6),wt.castShadow=!0,n.add(wt)}const Vt=new Ht(new oe(t.W+4,.04,.3),hn(1712420,{metalness:.8}));Vt.position.set(0,.02,.2),n.add(Vt);const O=new Ht(new ze(2400,2400),hn(1778212,{map:li(Gv(),240,240),roughness:.95,metalness:0}));O.rotation.x=-Math.PI/2,O.position.y=-.04,O.receiveShadow=!0,n.add(O);const U=420,z=new Ht(new ze(t.W+36,U),hn(4871254,{map:li(F,(t.W+36)/10,U/10),roughness:.85,metalness:0}));z.rotation.x=-Math.PI/2,z.position.set(0,-.02,U/2),z.receiveShadow=!0,n.add(z);const R=new yr;for(let X=8;X<U;X+=10)R.add(new oe(.3,.01,4),Y,pe(0,0,X));for(const X of[-1,1])R.add(new oe(.3,.01,U),q,pe(X*(e+14),0,U/2));R.build(n,!1);const K=28,Z=new os(new zn(.28,8,6),new Ve({toneMapped:!1}),K),_t=new ke,Rt=new te;for(let X=0;X<K;X++)_t.position.set(0,.3,12+X*12),_t.updateMatrix(),Z.setMatrixAt(X,_t.matrix),Z.setColorAt(X,Rt.setRGB(.15,.5,.6));n.add(Z);const Yt=Math.floor(U/16),Qt=new os(new zn(.2,8,6),new Ve({color:Aa(7317759,2),toneMapped:!1}),Yt*2);for(let X=0;X<Yt;X++)for(const xt of[-1,1])_t.position.set(xt*(e+14),.2,6+X*16),_t.updateMatrix(),Qt.setMatrixAt(X*2+(xt>0),_t.matrix);n.add(Qt);const de=500,ee=new Float32Array(de*3),ne=new Float32Array(de*3);for(let X=0;X<de;X++)ee[X*3]=(c()-.5)*t.W,ee[X*3+1]=c()*s,ee[X*3+2]=-c()*i,ne[X*3]=(c()-.5)*.15,ne[X*3+1]=(c()-.5)*.08,ne[X*3+2]=(c()-.5)*.15;const Ae=new ye;Ae.setAttribute("position",new Pe(ee,3));const Lt=new ah(Ae,new oh({size:.1,map:M0(),transparent:!0,opacity:.28,depthWrite:!1,blending:ks,color:12570838}));Lt.frustumCulled=!1,n.add(Lt);let Bt=0;const at=X=>{const xt=Math.min(.05,(X-(Bt||X))/1e3);Bt=X;for(let wt=0;wt<de;wt++)ee[wt*3]+=ne[wt*3]*xt,ee[wt*3+1]+=ne[wt*3+1]*xt,ee[wt*3+2]+=ne[wt*3+2]*xt,Math.abs(ee[wt*3])>e&&(ne[wt*3]*=-1),(ee[wt*3+1]<0||ee[wt*3+1]>s)&&(ne[wt*3+1]*=-1),(ee[wt*3+2]>0||ee[wt*3+2]<-i)&&(ne[wt*3+2]*=-1);Ae.attributes.position.needsUpdate=!0};return a.tick=X=>{at(X);const xt=K-1-Math.floor(X/80)%K;for(let wt=0;wt<K;wt++)Z.setColorAt(wt,wt===xt||wt===xt-1?Rt.setRGB(6,6,6):Rt.setRGB(.15,.5,.6));Z.instanceColor.needsUpdate=!0},a.update=X=>{const xt=a.walls,wt=Math.abs(X.x)>e*.98;xt.l.visible=!(X.x<-e*.98),xt.r.visible=!(X.x>e*.98),xt.back.visible=!(X.z<Be(i)-.5),xt.roof.visible=!(X.y>s||wt)},a}function Dy(n,t,e){al(n);const i=t.W/2,s=t.L,r=(c,h,f={})=>new Ve({color:c,transparent:!0,opacity:h,depthWrite:!1,side:Ke,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-6,...f}),o=(c,h,f,u,d,g=.04)=>{const x=new Ht(new ze(f,u),d);x.rotation.x=-Math.PI/2,x.position.set(c,g,Be(h)),n.add(x)},a=_h().clone();a.repeat.set(t.W/6,2),a.needsUpdate=!0;const l=(c,h,f,u)=>{const d=new ye().setFromPoints(c.map(([m,p])=>pe(m,.05,Be(p)))),g=u?new r0({color:h,dashSize:2,gapSize:1.5,transparent:!0,opacity:f,toneMapped:!1}):new ms({color:h,transparent:!0,opacity:f,toneMapped:!1}),x=new rh(d,g);u&&x.computeLineDistances(),n.add(x)};o(0,s-6,t.W,12,r(16777215,.38,{map:a}));for(const c of[-1,1])o(c*(i+e.cw)/2,s/2,i-e.cw,s,r(Rs,.02)),l([[c*e.cw,0],[c*e.cw,s]],Rs,.55,!0);e.win>=0&&e.cw>0&&(o(0,(e.tdMin+e.tdMax)/2,2*e.cw,e.win,r(Er,.025)),l([[-e.cw,e.tdMin],[e.cw,e.tdMin],[e.cw,e.tdMax],[-e.cw,e.tdMax],[-e.cw,e.tdMin]],Er,.8))}function Uy(n,t,e,i,s,r){al(n);const o=t.samples,a=t.events,l=s.rideH,c=o[a.td].t,h=o.map(p=>pe(p.x,Sh(i,r,{...p,sag:x0(p.t-c)}).y,Be(p.s))),f=(p,v,M,y=.85)=>{const S=[];for(let A=p;A<=v;A+=2)(!S.length||S[S.length-1].distanceTo(h[A])>.4)&&S.push(h[A]);if(S.length<2)return;const _=.1*Math.max(.8,Math.min(2.2,i.span/11)),T=new Ht(new Yr(new No(S),S.length*3,_,8),new Ve({color:Aa(M,1.1),transparent:!0,opacity:y,depthWrite:!1,toneMapped:!1}));T.userData.approach=p===0,p===0&&T.layers.set(Qi.OUTSIDE),n.add(T)};f(0,a.td,Er,.45),f(a.td,a.stop,a.impact?Rs:dc,.8);const u=(p,v,M,y)=>{const S=[];for(let A=p;A<=v;A++){const b=o[A];S.push(b.x-b.spread,.07,Be(b.s),b.x+b.spread,.07,Be(b.s))}const _=[];for(let A=0;A<v-p;A++){const b=A*2;_.push(b,b+1,b+2,b+1,b+3,b+2)}const T=new ye;T.setAttribute("position",new $t(S,3)),T.setIndex(_),n.add(new Ht(T,new Ve({color:M,transparent:!0,opacity:y,depthWrite:!1,side:Ke,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-8})))};u(0,a.td,Er,.03),u(a.td,a.stop,a.impact?Rs:dc,.045);const d=[];for(let p=0;p<a.td;p+=6)o[p].alt>1&&d.push(h[p].x,h[p].y,h[p].z,h[p].x,.07,h[p].z);if(d.length){const p=new ye;p.setAttribute("position",new $t(d,3)),n.add(new _o(p,new ms({color:2789272})))}const g=(p,v)=>{const M=new Ht(new dh(i.span*.16,i.span*.18,48),new Ve({color:Aa(v,1.2),side:Ke,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.position.set(o[p].x,.12,Be(o[p].s)),n.add(M)};if(g(a.td,Er),g(a.stop,a.impact?Rs:dc),a.impact){const p=new Ht(new fe(.3,.3,30,8),new Ve({color:Aa(Rs,1.8),transparent:!0,opacity:.6,toneMapped:!1}));p.position.set(o[a.stop].x,15,Be(o[a.stop].s)),n.add(p)}const x=Cy(s,a.impact?Rs:Er),m=o[a.stop];x.position.set(m.x,m.alt+l,Be(m.s)),x.rotation.y=-m.heading*Math.PI/180,n.add(x)}const Gt=n=>-n,Jt=(n=0,t=0,e=0)=>new N(n,t,e),un=45,is=-190,Rn=23,Sa=70,ce={x0:-1050,x1:420,s0:-980,s1:4340},Vi=(n,t,e)=>{const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Wi=n=>({polygonOffset:!0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*4}),Qf=n=>n.index?n.toNonIndexed():n,Yi=(n,t)=>{const e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Oy(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Yi(e,i)*(1-o)+Yi(e+1,i)*o)*(1-a)+(Yi(e,i+1)*(1-o)+Yi(e+1,i+1)*o)*a}const Pr=(n,t,e=4)=>{let i=0,s=.5,r=0;for(let o=0;o<e;o++)i+=s*Oy(n,t),r+=s,n*=2.03,t*=2.03,s*=.5;return i/r},Ps=(n,t)=>Math.hypot(Math.max(ce.x0-n,0,n-ce.x1),Math.max(ce.s0-t,0,t-ce.s1));function ss(n,t){const e=Ps(n,t);if(e<=0)return U0(n);const i=(Pr(n/1300+3,t/1300+1,4)-.42)*34*Vi(0,1500,e),s=Vi(3e3,9500,e)*Pr(n/3300+7,t/3300+2,4)*420;return i+s+2*Vi(0,400,e)*(Pr(n/260,t/260,2)-.5)}const Ya=[-100,100];function U0(n){let t=0;for(const e of Ya){const i=Math.abs(n-e)/5;i<1&&(t-=.9*(1-i*i)**1.5)}return t}const Jf=(n,t)=>{const e=jv(),i=new He({map:e,vertexColors:n,roughness:.97,metalness:0}),s=v0();return i.onBeforeCompile=r=>{r.uniforms.uMacro={value:s},r.uniforms.uMown={value:t?1:0},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform sampler2D uMacro; uniform float uMown;`).replace("#include <map_fragment>",`
        vec4 g1 = texture2D(map, vMapUv), g2 = texture2D(map, vMapUv * .231 + vec2(.37, .11));
        float m1 = texture2D(uMacro, vWP.xz / 420.).r, m2 = texture2D(uMacro, vWP.xz / 2600. + .3).r;
        vec4 sampledDiffuseColor = mix(g1, g2, .45 + .3 * (m1 - .5));
        sampledDiffuseColor.rgb *= .78 + .45 * m1 * (.7 + .6 * m2);
        sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, sampledDiffuseColor.rgb * vec3(1.12, 1.04, .82), smoothstep(.55, .8, m2));
        if (uMown > .5) sampledDiffuseColor.rgb *= 1. + .045 * sign(sin(vWP.x * .3927)) * smoothstep(40., 60., abs(vWP.x));
        diffuseColor *= sampledDiffuseColor;`)},i};function Fy(n){const e=ce.x0-Sa*160,i=ce.s0-Sa*150,s=[],r=[],o=[],a=[],l=[[.5,.5,.35],[.56,.54,.37],[.64,.56,.41],[.42,.44,.31],[.68,.6,.46],[.5,.5,.34],[.6,.53,.37]];for(let y=0;y<=330;y++)for(let S=0;S<=330;S++){const _=e+S*Sa,T=i+y*Sa,A=Ps(_,T),E=_>ce.x0&&_<ce.x1&&T>ce.s0&&T<ce.s1?-3:ss(_,T);s.push(_,E,Gt(T)),o.push(_/9,T/9);const I=Math.floor((_+9e3)/430),F=Math.floor((T+9e3)/370),j=Yi(I,F),P=l[Math.floor(j*l.length)].slice(),G=Pr(_/900+11,T/900+5,3)>.6&&A>500,B=Vi(2500,7e3,A);G&&(P[0]*=.62,P[1]*=.72,P[2]*=.6);for(let Y=0;Y<3;Y++)P[Y]=P[Y]*(1-B*.25)+[.33,.38,.3][Y]*B*.25;if(A<300)for(let Y=0;Y<3;Y++)P[Y]=P[Y]*Vi(0,300,A)+[.5,.5,.37][Y]*(1-Vi(0,300,A));r.push(...P)}for(let y=0;y<330;y++)for(let S=0;S<330;S++){const _=y*331+S,T=_+330+1;a.push(_,_+1,T,_+1,T+1,T)}const c=new ye;c.setAttribute("position",new $t(s,3)),c.setAttribute("color",new $t(r,3)),c.setAttribute("uv",new $t(o,2)),c.setIndex(a),c.computeVertexNormals();const h=new Ht(c,Jf(!0,!1));h.receiveShadow=!0,n.add(h);const f=[];for(let y=ce.x0;y<=ce.x1;y+=20)f.push(y);for(const y of Ya)for(let S=-7;S<=7;S++)f.push(y+S);f.sort((y,S)=>y-S);const u=f.filter((y,S)=>S===0||y-f[S-1]>.2),d=[];for(let y=ce.s0;y<=ce.s1;y+=35)d.push(y);d[d.length-1]!==ce.s1&&d.push(ce.s1);const g=[],x=[],m=[],p=[];for(let y=0;y<d.length;y++)for(let S=0;S<u.length;S++){const _=u[S],T=d[y],A=U0(_),b=Vi(-.3,-.8,A),E=Vi(.62,.75,Pr(_/140,T/140,3));g.push(_,A,Gt(T)),m.push(_/9,T/9),x.push(.5-.1*b+.1*E,.5-.03*b+.04*E,.37-.06*b+.03*E)}for(let y=0;y<d.length-1;y++)for(let S=0;S<u.length-1;S++){const _=y*u.length+S,T=_+u.length;p.push(_,_+1,T,_+1,T+1,T)}const v=new ye;v.setAttribute("position",new $t(g,3)),v.setAttribute("color",new $t(x,3)),v.setAttribute("uv",new $t(m,2)),v.setIndex(p),v.computeVertexNormals();const M=new Ht(v,Jf(!0,!0));M.receiveShadow=!0,n.add(M)}class Bn{constructor(){this.m=new Map}add(t,e,i,s,r){const o=t.index?t.toNonIndexed():t.clone();o.applyMatrix4(new _e().compose(i||Jt(),s||new an,r||Jt(1,1,1)));for(const a of Object.keys(o.attributes))["position","normal","uv"].includes(a)||o.deleteAttribute(a);o.attributes.uv||o.setAttribute("uv",new $t(new Float32Array(o.attributes.position.count*2),2)),this.m.has(e)||this.m.set(e,[]),this.m.get(e).push(o)}build(t,{cast:e=!0,receive:i=!0}={}){for(const[s,r]of this.m){const o=new Ht(Hi(r,!1),s);o.castShadow=e,o.receiveShadow=i,t.add(o)}this.m.clear()}}const Gi=n=>new an().setFromEuler(new En(0,n,0)),gi=(n=0)=>new an().setFromEuler(new En(-Math.PI/2,0,n,"YXZ"));function _a(n,t,e,i=12){const s=new oe(n,t,e),r=s.attributes.uv,o=[[e,t],[e,t],[n,e],[n,e],[n,t],[n,t]];for(let a=0;a<6;a++)for(let l=0;l<4;l++){const c=a*4+l;r.setXY(c,r.getX(c)*o[a][0]/i,r.getY(c)*o[a][1]/i)}return s}function ao(n,t,e){const i=new ze(n,t),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)*n/e,s.getY(r)*t/e);return i}const Ee=(n,t={})=>new He({color:n,roughness:.8,metalness:.05,...t});function zy(n){for(;n.children.length;){const O=n.children[0];n.remove(O),O.traverse(U=>{U.geometry&&U.geometry.dispose()})}const t={},e=new Ce,i=new Ce;n.add(e,i);let s=11;const r=()=>(s=s*16807%2147483647)/2147483647,o=(O,U,z,R,K=e)=>(O.position.set(U,z,Gt(R)),K.add(O),O),a=new Do;a.scale.setScalar(45e3);const l=a.material.uniforms;l.turbidity.value=5.5,l.rayleigh.value=1.25,l.mieCoefficient.value=.0035,l.mieDirectionalG.value=.84;const c=new N().setFromSphericalCoords(1,Wn.degToRad(56),Wn.degToRad(215));l.sunPosition.value.copy(c),n.add(a),t.sunDir=c;const h=new mh(16773340,3);h.castShadow=!0,h.shadow.bias=-3e-4,h.shadow.normalBias=.04,n.add(h,h.target),t.sun=h;const f=new N;t.follow=(O,U)=>{const z=Wn.clamp(U?U.distanceTo(O)*.6:60,45,650),R=h.shadow.camera;Math.abs(R.right-z)>z*.15&&(R.left=R.bottom=-z,R.right=R.top=z,R.near=1,R.far=z*6+600,R.updateProjectionMatrix());const K=2*R.right/h.shadow.mapSize.x;f.set(Math.round(O.x/K)*K,0,Math.round(O.z/K)*K),h.target.position.copy(f),h.position.copy(f).addScaledVector(c,z*3+300)},t.follow(Jt());for(let O=0;O<26;O++){const U=r()*Math.PI*2,z=9e3+r()*11e3,R=1400+r()*2400,K=new _2(new qd({map:Qv(O%6),fog:!1,transparent:!0,opacity:.5+r()*.3,depthWrite:!1,color:new te(1.35,1.35,1.38)}));K.scale.set(R,R*.42,1),K.position.set(-300+Math.cos(U)*z,2300+R*.14+r()*250,Gt(1500)+Math.sin(U)*z),K.renderOrder=-1,e.add(K)}Fy(e);const u=v0(),d=(O,U,z,R,K={})=>{const Z=Ee(z,{map:O,roughness:.9,...Wi(R),...K});return Z.onBeforeCompile=_t=>{_t.uniforms.uMacro={value:u},_t.vertexShader=_t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWXZ;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),_t.fragmentShader=_t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWXZ; uniform sampler2D uMacro;`).replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb *= .86 + .28 * texture2D(uMacro, vWXZ / 300.).r;`)},Z.userData.unit=U,Z},g={asph:d(Mr(),15,16777215,2),shoulder:d(Mr(),15,12105390,1),taxi:d(Mr(),15,14079180,3),conc:d(ac(),30,16777215,3),apron:d(ac(),30,15263454,2),road:d(Mr(),15,13158078,1),gravel:d(Yv(),4,13683904,1),overrun:d(Mr(),15,10394772,1),conn:d(Mr(),15,13684422,4),lane:d(ac(),30,14605524,4)},x=(O,U,z,R,K,Z,_t=0)=>O.add(ao(z,R,U.userData.unit),U,Jt(K,0,Gt(Z)),gi(_t)),m=(O,U=6)=>new He({color:O,roughness:.7,alphaMap:Of(),transparent:!0,depthWrite:!1,...Wi(U)}),p=m(15001312),v=m(14067998);m(11022378);const M=(O,U,z,R,K,Z,_t=0)=>O.add(ao(z,R,6),U,Jt(K,0,Gt(Z)),gi(_t)),y=new Bn,S=new Bn,_={x0:-621,x1:-255,s0:260,s1:900},T=is-Rn/2,A=is+Rn/2,b=-30;x(y,g.apron,_.x1-_.x0,_.s1-_.s0,(_.x0+_.x1)/2,(_.s0+_.s1)/2);for(const O of[380,780])x(y,g.conn,T-_.x1,30,(_.x1+T)/2,O);for(const O of[150,1250])x(y,g.conn,b-A,Rn,(b+A)/2,O),x(y,g.shoulder,b-A,Rn+12,(b+A)/2,O);y.add(ao(Rn,200,15),g.conn,Jt((b+A)/2,0,Gt(760)),gi(-.82)),y.add(ao(Rn+12,200,15),g.shoulder,Jt((b+A)/2,0,Gt(760)),gi(-.82));const E=Array.from({length:5},(O,U)=>1090+U*88);for(const O of E)x(y,g.lane,T+340,24,(T-340)/2,O);const I=7,F=[[ce.x0+25,ce.s0+25],[ce.x1-25,ce.s0+25],[ce.x1-25,ce.s1-25],[ce.x0+25,ce.s1-25]];for(let O=0;O<4;O++){const[U,z]=F[O],[R,K]=F[(O+1)%4],Z=Math.hypot(R-U,K-z);y.add(ao(I,Z,15),g.road,Jt((U+R)/2,0,Gt((z+K)/2)),gi(Math.atan2(R-U,K-z)))}x(y,g.road,I,1500,-738,700),x(y,g.road,430,I,-820,120),x(y,g.road,430,I,-820,1180),x(y,g.road,I,1100,-1010,650);for(const[O,U,z,R]of[[-860,300,80,60],[-860,640,80,60]]){x(y,g.road,z,R,O,U);for(let K=0;K<14;K++)M(S,p,.15,5,O-z/2+4+K*5.4,U-R/2+2.5),M(S,p,.15,5,O-z/2+4+K*5.4,U+R/2-2.5)}for(let O=0;O<6;O++){const U=330+O*100;M(S,v,.25,70,-330,U,Math.PI/2),M(S,v,.25,12,-365,U),M(S,v,6,.35,-365,U-6)}M(S,v,.25,_.s1-_.s0,-290,(_.s0+_.s1)/2);for(const O of[150,1250]){for(let z=0;z<4;z++)M(S,v,.3,Rn-1,-82.5-z*.9,O);M(S,v,.3,b-A,(b+A)/2,O,Math.PI/2)}y.build(e,{cast:!1}),S.build(e,{cast:!1});const j=new Bn,P=Ee(10131600,{roughness:.95}),G=Ee(1842461,{roughness:1});t.culvert=(O,U)=>{const z=U?new Bn:j;for(const R of[-1,1])z.add(_a(.5,1.3,9,4),P,Jt(Ya[0],-.55,Gt(O+R*(Rn/2+6.5))),Gi(Math.PI/2)),z.add(new Mi(.55,12),G,Jt(Ya[0],-.45,Gt(O+R*(Rn/2+6.75))),Gi(R>0?0:Math.PI));U&&z.build(U,{cast:!1})};for(const O of[150,760,1250])t.culvert(O);j.build(e,{cast:!1});const B=new Bn;x(B,g.gravel,4,_.s1-_.s0,_.x1+2,(_.s0+_.s1)/2),B.build(e,{cast:!1});const Y=O=>Ee(16777215,{map:Kv(O),roughness:O==="office"?.55:.75,metalness:O==="clad"||O==="roof"||O==="door"?.35:.02}),q={office:Y("office"),clad:Y("clad"),concrete:Y("concrete"),door:Y("door"),rollup:Y("rollup"),roof:Y("roof"),shaft:Y("shaft"),has:Y("has")},J=Ee(6975859,{metalness:.6,roughness:.45}),tt=Ee(2830129,{roughness:.7}),mt=Ee(14935264,{roughness:.5}),ft=new Cr({color:2042931,roughness:.04,metalness:.25,clearcoat:1,envMapIntensity:1.6}),nt=Ee(10168866,{roughness:.55}),ot=Ee(14211282,{roughness:.45,metalness:.3});Ee(4938300,{roughness:.9});const Mt=new Ve({map:Ff(),color:0,transparent:!0,opacity:.55,depthWrite:!1,...Wi(5)}),vt=new Bn,It=new Bn,Ot=(O,U,z,R,K=0,Z=1.35)=>It.add(new ze(z*Z+4,R*Z+4),Mt,Jt(O,0,Gt(U)),gi(K)),Pt=(O,U,z,R,K,Z,_t,Rt=0,Yt=12)=>vt.add(_a(O,U,z,Yt),R,Jt(K,Z+U/2,Gt(_t)),Gi(Rt)),Nt=(O,U,z,R,K,Z,_t=16)=>vt.add(new fe(O,O,U,_t),z,Jt(R,K+U/2,Gt(Z))),Ft=(O,U,z,R,K,Z=0,_t=q.office)=>{Pt(z,K,R,_t,O,-.4,U,Z),Pt(z+.4,.5,R+.4,q.concrete,O,K-.4,U,Z,6),Pt(z-.8,.25,R-.8,Ee(5987932,{roughness:.95}),O,K-.1,U,Z,8);for(let Rt=0;Rt<3;Rt++)Pt(2.4,1.6,1.6,J,O+(Rt-1)*z*.25,K,U+R*.15,Z,4);Ot(O,U,z,R,Z)},k=(O,U,z)=>{Pt(70,17,92,q.clad,O,-.3,U,0,12);const Rt=new Ws;Rt.moveTo(-70/2,0),Rt.lineTo(0,6),Rt.lineTo(70/2,0),Rt.lineTo(-70/2,0);for(const ee of[-1,1]){const ne=new jr(Rt);ne.rotateY(Math.PI/2*0),vt.add(ne,q.clad,Jt(O,17-.3,Gt(U)+ee*92/2),Gi(ee>0?0:Math.PI))}const Yt=Math.hypot(70/2,6),Qt=Math.atan2(6,70/2);for(const ee of[-1,1]){const ne=_a(Yt+1,.35,93.5,12);ne.rotateZ(-ee*Qt),vt.add(ne,q.roof,Jt(O+ee*70/4,17-.3+6/2,Gt(U)))}for(let ee=0;ee<6;ee++)Pt(.5,1,4,J,O,23-.6,U-92/2+10+ee*14);for(let ee=0;ee<6;ee++)Pt(.5,14,92/6-.4,q.door,O+70/2+.4,-.3,U-92/2+(ee+.5)*92/6,0,6);Pt(1.4,2.2,96,J,O+70/2+.9,17-2.6,U),Pt(.3,.2,98,J,O+70/2+1.5,-.1,U),Pt(14,7,92*.7,q.office,O-70/2-7,-.3,U,0,12),Pt(14.4,.5,92*.7+.4,q.concrete,O-70/2-7,6.5,U,0,6);for(let ee=0;ee<=8;ee++)for(const ne of[-1,1])Nt(.12,17,Ee(9212049,{metalness:.5}),O-70/2+ee*70/8,-.3,U+ne*(92/2+.2),8);const de=new Ht(new ze(14,3.5),new He({map:zf(`HANGAR ${z}`,"white"),roughness:.6}));de.rotation.y=Math.PI/2,o(de,O+70/2+1.7,17+1.2,U),Ot(O,U,84,92)};k(-655,420,3),k(-655,740,4);{const O=new Ws,U=24,z=9.5;O.moveTo(-U/2-1.5,0);for(let Z=0;Z<=28;Z++){const _t=Math.PI-Z/28*Math.PI;O.lineTo(Math.cos(_t)*(U/2+1.5),Math.sin(_t)**.75*(z+1.2))}O.lineTo(U/2+1.5,0);const R=new nl(O,{depth:36,bevelEnabled:!1,curveSegments:6}),K=R.attributes.uv;for(let Z=0;Z<K.count;Z++)K.setXY(Z,K.getX(Z)/12,K.getY(Z)/12);for(const Z of E){vt.add(R,q.has,Jt(-378,0,Gt(Z)),Gi(Math.PI/2)),Pt(2.2,z+2.5,U+6,q.concrete,-360+18.6,-.3,Z,0,6);for(const Rt of[-1,1])Pt(1.1,z-.8,U/2-.2,q.door,-360+19.9,-.3,Z+Rt*(U/4),0,6);Pt(4,3,6,q.concrete,-379,-.3,Z,0,6),Ot(-360,Z,40,30)}}const bt=-470,st=1e3,gt=31;Ft(bt-18,st,22,34,9,0);{const O=new fe(3.4,4,gt,4,1);O.rotateY(Math.PI/4);const U=O.attributes.uv;for(let z=0;z<U.count;z++)U.setXY(z,U.getX(z)*4,U.getY(z)*gt/12);vt.add(O,q.shaft,Jt(bt,gt/2,Gt(st)))}Nt(5.2,3,q.concrete,bt,gt,st,8),Nt(6.4,.5,q.concrete,bt,gt+3,st,8);{const O=new fe(6.4,5.6,4.4,8,1,!0);vt.add(O,ft,Jt(bt,gt+5.7,Gt(st)),Gi(Math.PI/8))}for(let O=0;O<8;O++){const U=O/8*Math.PI*2;vt.add(new oe(.18,4.5,.18),tt,Jt(bt+Math.cos(U)*6,gt+5.7,Gt(st)+Math.sin(U)*6),new an().setFromEuler(new En(Math.sin(U)*-.13,0,Math.cos(U)*.13)))}Nt(7,.6,q.concrete,bt,gt+7.9,st,8);for(let O=0;O<24;O++){const U=O/24*Math.PI*2;vt.add(new fe(.04,.04,1.1,4),J,Jt(bt+Math.cos(U)*7.1,gt+4,Gt(st)+Math.sin(U)*7.1))}vt.add(new ds(7.1,.04,4,48),J,Jt(bt,gt+4.5,Gt(st)),new an().setFromEuler(new En(Math.PI/2,0,0))),Nt(.1,7,J,bt+2,gt+8.5,st,6),Nt(.07,4,J,bt-2,gt+8.5,st+1,6),t.tower=Jt(bt+5,gt+6,Gt(st)),Ft(-305,120,24,46,8.5,0,q.concrete);for(let O=0;O<4;O++)Pt(.3,5.2,8.5,q.rollup,-292.8,-.3,120-16.5+O*11,0,6);Pt(5,16,5,q.concrete,-318,-.3,150,0,6);for(let O=0;O<2;O++)vt.add(new Li(3,3.2,9.5,2,.2),nt,Jt(-280,1.95,Gt(110+O*13))),Pt(2.8,.7,8.8,tt,-280,0,110+O*13);const D=[[-800,250,30,60,10],[-800,420,24,46,7],[-800,560,30,70,10],[-930,330,40,26,7],[-930,520,40,26,7],[-930,760,46,30,10],[-800,850,24,50,8]];for(const[O,U,z,R,K]of D)Ft(O,U,z,R,K);for(const O of[1e3,1130])Pt(36,11,60,q.clad,-620,-.3,O,0,12),Pt(36.6,.5,60.6,q.roof,-620,10.5,O,0,12),Pt(.3,5,8,q.rollup,-601.8,-.3,O-10,0,6),Ot(-620,O,36,60);for(let O=0;O<4;O++){const U=-770+O%2*28,z=1250+(O>>1)*28;Nt(10,12,ot,U,0,z,32),Nt(10.2,.4,Ee(10198684),U,12,z,32),Pt(.8,12,.2,J,U+10,0,z),Ot(U,z,20,20,0,1.2)}for(const[O,U,z,R]of[[72,2,-756,1219],[72,2,-756,1309],[2,92,-794,1264],[2,92,-718,1264]])Pt(O,1.6,U,q.concrete,z,-.2,R,0,6);Pt(40,.4,.6,J,-720,3,1200);for(let O=0;O<5;O++)Pt(.3,3,.3,J,-738+O*9,0,1200);Ft(-700,1200,10,8,4,0,q.concrete),Nt(7,8,ot,-905,32,1050,24),vt.add(new zn(7,20,8,0,Math.PI*2,0,Math.PI/2),ot,Jt(-905,40,Gt(1050)));for(let O=0;O<6;O++){const U=O/6*Math.PI*2;vt.add(new fe(.35,.45,32,8),J,Jt(-905+Math.cos(U)*5,16,Gt(1050)+Math.sin(U)*5))}const ut=(O,U,z,R)=>{for(let K=0;K<3;K++){const Z=K/3*Math.PI*2,_t=Jt(O+Math.cos(Z)*.6,z,Gt(U)+Math.sin(Z)*.6),Rt=Jt(O+Math.cos(Z)*R,0,Gt(U)+Math.sin(Z)*R),Yt=_t.distanceTo(Rt),Qt=new Ht;Qt.position.copy(_t).add(Rt).multiplyScalar(.5),Qt.lookAt(_t);const de=new fe(.12,.16,Yt,5);de.rotateX(Math.PI/2),vt.add(de,mt,Qt.position,Qt.quaternion)}for(let K=4;K<z;K+=4){const Z=.6+(R-.6)*(1-K/z);vt.add(new ds(Z,.05,3,3),mt,Jt(O,K,Gt(U)),new an().setFromEuler(new En(Math.PI/2,0,0)))}};ut(-960,1360,62,5),ut(-560,1420,20,2.4);const ct=new Ce;ct.position.set(-560,21,Gt(1420)),e.add(ct);{const O=new Ht(new fe(6,6,.3,24,1,!0,-.6,1.2),Ee(15263970,{side:Ke}));O.rotation.set(0,0,Math.PI/2),O.position.x=.3,ct.add(O),ct.add(Object.assign(new Ht(new oe(1,1.4,1),J)))}t.radar=ct;const L=new He({color:2236962,emissive:16773846,emissiveIntensity:.25});for(let O=0;O<6;O++){const U=300+O*120;Nt(.25,26,J,-600,0,U,8),Pt(2.6,.5,1,tt,-599,26,U),Pt(2.4,.15,.8,L,-598.6,25.8,U)}for(let O=0;O<5;O++){const U=340+O*120;vt.add(new Li(2.6,1.2,4,2,.15),Ee(10197586,{roughness:.6}),Jt(-280,.75,Gt(U)))}for(let O=0;O<2;O++){const U=560+O*200;Pt(2.5,2.8,3,Ee(13224128),-470,0,U),vt.add(new fe(1.3,1.3,7,16),Ee(14211279,{metalness:.4}),Jt(-470,2.2,Gt(U-5.5)),new an().setFromEuler(new En(Math.PI/2,0,0)))}Nt(.3,15,J,125,0,310,8);for(const O of[5,9,13])Pt(1.6,.3,.6,mt,125,O,310);Pt(3,2.6,2.4,mt,132,0,310),Ot(132,310,3,2.4),Ft(-1075,650,6,5,3.2,0,q.office),Pt(.25,1,14,Ee(13684936),-1052,0,650);{const O=Hi([new Li(1.8,.8,4.4,2,.25).translate(0,.55,0),new Li(1.6,.6,2.4,2,.25).translate(0,1.15,-.2)].map(Qf)),U=[];for(const[_t,Rt]of[[-860,300],[-860,640]])for(let Yt=0;Yt<14;Yt++)for(const Qt of[-1,1])r()<.7&&U.push([_t-36+Yt*5.4,Rt+Qt*27]);const z=new os(O,Ee(16777215,{roughness:.35,metalness:.4}),U.length),R=new ke,K=new te,Z=[2830131,9212310,15000800,5971486,2043722,7040608,12040630];U.forEach(([_t,Rt],Yt)=>{R.position.set(_t,0,Gt(Rt)),R.rotation.y=0,R.updateMatrix(),z.setMatrixAt(Yt,R.matrix),z.setColorAt(Yt,K.set(Z[Math.floor(r()*Z.length)]))}),z.castShadow=!0,z.receiveShadow=!0,e.add(z)}vt.build(e),It.build(e,{cast:!1,receive:!1}),[["f16",-365,330],["f15",-365,430],["f16",-365,530],["f18",-365,630],["f22",-365,730],["f15",-365,830],["f35",-588,400],["f18",-588,760],["f16",-532,640]].forEach(([O,U,z])=>{const R=Uo[O],K=I0(R,f0(R),{parked:!0});K.group.position.set(U,K.rideH,Gt(z)),K.group.rotation.y=-Math.PI/2,K.group.updateMatrixWorld(!0),e.add(ky(K.group)),It.add(new ze(R.length*.9,R.span*.75),Mt,Jt(U,0,Gt(z)),gi(Math.PI/2))}),It.build(e,{cast:!1,receive:!1});{const O=[[ce.x0+8,ce.s0+8],[ce.x1-8,ce.s0+8],[ce.x1-8,ce.s1-8],[ce.x0+8,ce.s1-8]],U=[],z=new Bn,R=new He({map:qv(),alphaTest:.5,side:Ke,color:12107197,metalness:.6,roughness:.5}),K=[];for(let Rt=0;Rt<4;Rt++){const[Yt,Qt]=O[Rt],[de,ee]=O[(Rt+1)%4],ne=Math.hypot(de-Yt,ee-Qt),Ae=Math.atan2(de-Yt,ee-Qt),Lt=new ze(ne,2.4),Bt=Lt.attributes.uv;for(let at=0;at<Bt.count;at++)Bt.setXY(at,Bt.getX(at)*ne/.06,Bt.getY(at)*2.4/.06);z.add(Lt,R,Jt((Yt+de)/2,1.2,Gt((Qt+ee)/2)),Gi(Ae+Math.PI/2));for(let at=0;at<=ne;at+=3)U.push([Yt+(de-Yt)*at/ne,Qt+(ee-Qt)*at/ne]);for(const at of[2.6,2.8,3])K.push(Jt(Yt,at,Gt(Qt)),Jt(de,at,Gt(ee)))}z.build(e,{cast:!1});const Z=new os(new fe(.04,.04,3.1,5),J,U.length),_t=new ke;U.forEach(([Rt,Yt],Qt)=>{_t.position.set(Rt,1.55,Gt(Yt)),_t.updateMatrix(),Z.setMatrixAt(Qt,_t.matrix)}),e.add(Z),e.add(new _o(new ye().setFromPoints(K),new ms({color:5593434})))}{const U=Hi([[0,0,0,1,.82],[.58,.32,.12,.72,.66],[-.5,.4,.3,.7,.62],[.1,.7,-.42,.62,.58],[-.2,-.18,-.5,.66,.5]].map(([Lt,Bt,at,X,xt],wt)=>{const Zt=new fh(1,1);Zt.deleteAttribute("normal"),Zt.deleteAttribute("uv");const ie=ey(Zt),Kt=ie.attributes.position;for(let he=0;he<Kt.count;he++){const C=1+.34*(Yi(Kt.getX(he)*7+wt,Kt.getY(he)*7+Kt.getZ(he)*3)-.5);Kt.setXYZ(he,Kt.getX(he)*C,Kt.getY(he)*C,Kt.getZ(he)*C)}ie.scale(X,xt,X),ie.translate(Lt,Bt,at),ie.computeVertexNormals();const ge=new Float32Array(Kt.count*3);for(let he=0;he<Kt.count;he++){const C=.55+.45*Vi(-.6,1.1,Kt.getY(he));ge.set([C*.96,C,C*1.02],he*3)}return ie.setAttribute("color",new Pe(ge,3)),ie})),z=Hi([0,1,2].map(Lt=>new Bs(1-Lt*.22,1.4,8).translate(0,Lt*.7,0).toNonIndexed())),R=new fe(.08,.13,1,5),K=[],Z=[],_t=[],Rt=(Lt,Bt)=>Ps(Lt,Bt)>30||Lt<-720&&Bt>120&&Bt<960&&r()<.15;for(let Lt=0;Lt<=44;Lt++)for(let Bt=0;Bt<=48;Bt++){if(Yi(Lt+31,Bt)<.45)continue;const at=Lt*430-9e3,X=Bt*370-9e3;for(let xt=0;xt<430;xt+=9+r()*9){const wt=at+xt,Zt=X+(r()-.5)*5;Ps(wt,Zt)>40&&Ps(wt,Zt)<9e3&&(r()<.2?Z:K).push([wt,Zt,.6+r()*.7])}}for(let Lt=0;Lt<9e3&&K.length+Z.length<9500;Lt++){const Bt=-300+(r()-.5)*16e3,at=1500+(r()-.5)*16e3;Ps(Bt,at)<500||Pr(Bt/900+11,at/900+5,3)<.6||(r()<.45?Z:K).push([Bt,at,.7+r()*.8])}for(let Lt=0;Lt<160;Lt++){const Bt=-980+r()*330,at=60+r()*920;Rt(Bt,at)&&Math.abs(Bt+860)>50&&K.push([Bt,at,.5+r()*.5])}for(let Lt=0;Lt<1400;Lt++){const Bt=r()*4|0,at=r(),[X,xt]=Bt===0?[ce.x0-6-r()*8,ce.s0+at*(ce.s1-ce.s0)]:Bt===1?[ce.x1+6+r()*8,ce.s0+at*(ce.s1-ce.s0)]:Bt===2?[ce.x0+at*(ce.x1-ce.x0),ce.s0-6-r()*8]:[ce.x0+at*(ce.x1-ce.x0),ce.s1+6+r()*8];_t.push([X,xt,.5+r()*.8])}const Yt=(Lt,Bt,at,X,xt=!0)=>{const wt=new os(Lt,Bt,at.length),Zt=new ke,ie=new te;return at.forEach((Kt,ge)=>{X(Zt,Kt),Zt.updateMatrix(),wt.setMatrixAt(ge,Zt.matrix);const he=.82+Yi(Kt[0],Kt[1])*.36;wt.setColorAt(ge,ie.setRGB(he,he*(.96+Yi(Kt[1],Kt[0])*.08),he*.92))}),wt.castShadow=xt,wt.receiveShadow=!0,e.add(wt),wt},Qt=Ee(5663034,{roughness:1,vertexColors:!0}),de=Ee(3360556,{roughness:1,flatShading:!0}),ee=Ee(4865326,{roughness:1}),ne=Ee(6057024,{roughness:1,vertexColors:!0}),Ae=(Lt,Bt)=>ss(Lt,Bt);Yt(U,Qt,K,(Lt,[Bt,at,X])=>{Lt.position.set(Bt,Ae(Bt,at)+5.2*X*1.4,Gt(at)),Lt.scale.set(4.2*X,4.4*X,4.2*X),Lt.rotation.set(0,Bt*.37,0)}),Yt(z,de,Z,(Lt,[Bt,at,X])=>{Lt.position.set(Bt,Ae(Bt,at)+2.6*X,Gt(at)),Lt.scale.set(3.1*X,6.2*X,3.1*X),Lt.rotation.set(0,at,0)}),Yt(R,ee,[...K,...Z],(Lt,[Bt,at,X])=>{Lt.position.set(Bt,Ae(Bt,at)+1.6*X,Gt(at)),Lt.scale.set(X*1.4,3.4*X,X*1.4),Lt.rotation.set(0,0,0)},!1),Yt(U,ne,_t,(Lt,[Bt,at,X])=>{Lt.position.set(Bt,Ae(Bt,at)+.35*X,Gt(at)),Lt.scale.set(1.3*X,.8*X,1.2*X),Lt.rotation.set(0,Bt,0)},!1)}{const O=new Bn,U=Ee(8206892,{roughness:.9}),z=Ee(5196615,{roughness:.8}),R=Ee(14275267,{roughness:.9}),K=Ee(12172476,{metalness:.4,roughness:.5}),Z=(Lt,Bt,at,X,xt,wt,Zt,ie)=>{const Kt=ss(Lt,Bt);O.add(new oe(at,xt,X),wt,Jt(Lt,Kt+xt/2-.3,Gt(Bt)),Gi(ie));const ge=new fe(at*.62,at*.62,X+.6,3,1);ge.rotateX(Math.PI/2),ge.rotateZ(Math.PI/2),ge.scale(1,.55,1),O.add(ge,Zt,Jt(Lt,Kt+xt-.3+at*.17,Gt(Bt)),Gi(ie))};for(let Lt=0;Lt<26;Lt++){const Bt=r()*Math.PI*2,at=1700+r()*5e3,X=-300+Math.cos(Bt)*at,xt=1700+Math.sin(Bt)*at*1.2;if(Ps(X,xt)<400||Math.abs(X)<250&&xt<0)continue;const wt=r()*Math.PI;Z(X,xt,14,26,7,U,z,wt),Z(X+Math.cos(wt)*30,xt+22,9,12,6,R,z,wt),O.add(new fe(3,3,16,14),K,Jt(X-18,ss(X-18,xt)+8,Gt(xt-6)))}for(let Lt=0;Lt<46;Lt++){const Bt=2700+(r()-.5)*700,at=2500+(r()-.5)*900;Z(Bt,at,8+r()*4,10+r()*6,5+r()*3,r()<.5?R:Ee(13219226,{roughness:.9}),r()<.5?z:Ee(9060141,{roughness:.8}),(r()<.5?0:Math.PI/2)+(r()-.5)*.2)}Z(2700,2500,10,28,9,R,z,0),O.add(new Bs(2.6,14,4),z,Jt(2700,ss(2700,2500)+16,Gt(2512))),O.build(e);const _t=(Lt,Bt,at)=>{const X=[],xt=[];Lt.forEach(([ie,Kt],ge)=>{const he=Lt[Math.min(ge+1,Lt.length-1)],C=Lt[Math.max(ge-1,0)],Q=he[0]-C[0],et=he[1]-C[1],lt=Math.hypot(Q,et)||1,it=et/lt,Xt=-Q/lt;for(const qt of[-1,1]){const ae=ie+it*Bt/2*qt,le=Kt+Xt*Bt/2*qt;X.push(ae,ss(ae,le)+.25,Gt(le))}if(ge){const qt=ge*2;xt.push(qt-2,qt,qt-1,qt-1,qt,qt+1)}});const wt=new ye;wt.setAttribute("position",new $t(X,3)),wt.setIndex(xt),wt.computeVertexNormals();const Zt=new Ht(wt,at);Zt.receiveShadow=!0,e.add(Zt)},Rt=[];for(let Lt=-6e3;Lt<=9e3;Lt+=40)Rt.push([1150+260*Math.sin(Lt/1800),Lt]);_t(Rt,12,Ee(5593178,{roughness:.95,side:Ke,...Wi(1)}));const Yt=[];for(let Lt=-1052;Lt>=-4e3;Lt-=40)Yt.push([Lt,650+120*Math.sin((Lt+1052)/700)]);_t(Yt,7,Ee(6119522,{roughness:.95,side:Ke,...Wi(1)}));const Qt=[],de=[];for(let Lt=-5600;Lt<=8600;Lt+=320){const Bt=1150+260*Math.sin(Lt/1800)+45;Qt.push([Bt,Lt,ss(Bt,Lt)])}const ee=Hi([new fe(.5,2.6,30,4).translate(0,15,0),new oe(14,.5,.5).translate(0,26,0),new oe(10,.5,.5).translate(0,20,0)].map(Qf)),ne=new os(ee,mt,Qt.length),Ae=new ke;Qt.forEach(([Lt,Bt,at],X)=>{Ae.position.set(Lt,at,Gt(Bt)),Ae.updateMatrix(),ne.setMatrixAt(X,Ae.matrix)}),ne.castShadow=!0,e.add(ne);for(let Lt=0;Lt<Qt.length-1;Lt++)for(const Bt of[-6.5,6.5,-4.5,4.5]){const[at,X,xt]=Qt[Lt],[wt,Zt,ie]=Qt[Lt+1],Kt=Math.abs(Bt)>5?26:20;for(let ge=0;ge<8;ge++){const he=ge/8,C=(ge+1)/8,Q=et=>-9*4*et*(1-et);de.push(Jt(at+(wt-at)*he+Bt,xt+(ie-xt)*he+Kt+Q(he),Gt(X+(Zt-X)*he)),Jt(at+(wt-at)*C+Bt,xt+(ie-xt)*C+Kt+Q(C),Gt(X+(Zt-X)*C)))}}e.add(new _o(new ye().setFromPoints(de),new ms({color:3948866,transparent:!0,opacity:.7})))}const w=(O,U=2)=>new Ve({color:new te(O).multiplyScalar(U),toneMapped:!1}),H=Hi([new fe(.06,.08,.3,6).translate(0,.15,0).toNonIndexed(),new fe(.11,.11,.06,8).translate(0,.3,0).toNonIndexed()]),ht=new zn(.1,8,4,0,Math.PI*2,0,Math.PI/2),yt=(O,U,z,R=e,K)=>{const Z=new os(O,U,z.length),_t=new ke;return z.forEach((Rt,Yt)=>{_t.position.copy(Rt),_t.updateMatrix(),Z.setMatrixAt(Yt,_t.matrix)}),R.add(Z),Z},rt=(O,U,z,R=2)=>{yt(H,tt,O.map(K=>Jt(K.x,0,K.z)),z),yt(ht,w(U,R),O.map(K=>Jt(K.x,.33,K.z)),z)},pt=[],St=[];for(let O=30;O<=900;O+=30){const U=.6+O*.0035;for(let z=-2;z<=2;z++)pt.push(Jt(z*1.05,U,Gt(-O)));if(St.push([O,U]),O===300)for(let z=-15;z<=15;z+=1.5)Math.abs(z)>3&&pt.push(Jt(z,U,Gt(-O)))}yt(ht,w(16773332,2.4),pt);{const O=new Bn;for(const[U,z]of St)O.add(new oe(5,.12,.12),J,Jt(0,z-.12,Gt(-U))),O.add(new fe(.07,.07,z,5),J,Jt(0,z/2,Gt(-U))),U===300&&O.add(new oe(32,.12,.12),J,Jt(0,z-.12,Gt(-U)));O.build(e,{cast:!1})}const Ct=21,W=new os(new zn(.28,8,6),new Ve({toneMapped:!1}),Ct),$=new te,V=new ke;for(let O=0;O<Ct;O++)V.position.set(0,1.9+(330+O*30)*.0035,Gt(-(330+O*30))),V.updateMatrix(),W.setMatrixAt(O,V.matrix),W.setColorAt(O,$.setRGB(.2,.2,.2));e.add(W);const dt=[];for(let O=0;O<4;O++){const U=-(un/2+15+O*9),z=new Ce;z.position.set(U,0,Gt(Oe.aim)),e.add(z);const R=new Ht(new Li(1.4,.7,1,2,.08),Ee(2895923));R.position.y=.75,R.castShadow=!0,z.add(R);for(const Z of[-.6,.6]){const _t=new Ht(new fe(.05,.05,.45,6),J);_t.position.set(Z,.22,0),z.add(_t)}const K=new Ve({color:16777215,toneMapped:!1});for(const Z of[-.32,.32]){const _t=new Ht(new Mi(.2,16),K);_t.position.set(Z,.78,.51),z.add(_t)}dt.push({m:K,x:U,ang:[3.5,3.17,2.83,2.5][O]})}const Dt=new Ce;Dt.position.set(un/2+60,0,Gt(250)),e.add(Dt),Dt.add(Object.assign(new Ht(new fe(.08,.12,6.5,8),J),{}).translateY(3.25));const Ut=new Ce;Ut.position.y=6.3,Dt.add(Ut);const At=new Ht(new ds(.45,.03,6,20),J);At.rotation.y=Math.PI/2,Ut.add(At);const Et=new Ht(new fe(.45,.18,3.6,16,5,!0),Ee(16777215,{map:_h("#e8551c","#efefea"),side:Ke}));Et.rotation.z=Math.PI/2,Et.position.x=1.8,Ut.add(Et),t.sock=Ut;const Wt=new Ve({color:new te(16722458).multiplyScalar(3),toneMapped:!1});for(const O of[Jt(bt+2,gt+12.1,Gt(st)),Jt(-905,47.5,Gt(1050)),Jt(-960,62.4,Gt(1360))]){const U=new Ht(new zn(.3,8,6),Wt);U.position.copy(O),e.add(U)}t.setRunway=O=>{for(;i.children.length;){const at=i.children[0];i.remove(at),at.traverse(X=>{X.geometry&&X.geometry.dispose()})}const U=O.L,z=new Bn,R=new Bn,K=(at,X,xt,wt)=>o(at,X,xt,wt,i);x(z,g.asph,un,U-600,0,U/2);for(const at of[150,U-150])x(z,g.conc,un,300,0,at);for(const at of[-1,1])x(z,g.shoulder,7.5,U+120,at*(un/2+3.75),U/2),x(z,g.gravel,3,U+120,at*(un/2+9),U/2);for(const[at,X]of[[-300/2,1],[U+Oe.overrun/2,-1]])x(z,g.overrun,un+15,Oe.overrun,0,at);x(z,g.taxi,Rn,U+140,is,U/2);for(const at of[-1,1])x(z,g.shoulder,7.5,U+140,is+at*(Rn/2+3.75),U/2),x(z,g.gravel,4,U+140,is+at*(Rn/2+9.5),U/2);t.culvert(U-150,i),x(z,g.conn,b-A,Rn,(b+A)/2,U-150),x(z,g.shoulder,b-A,Rn+12,(b+A)/2,U-150),z.build(i,{cast:!1});const Z=(at,X,xt,wt,Zt,ie)=>M(R,at,X,xt,wt,Zt,ie);for(const[at,X]of[[1,0],[-1,U]]){const xt=Kt=>X+at*Kt,ie=(un-6-21.6)/11;for(let Kt=0;Kt<12/2;Kt++)for(const ge of[-1,1])Z(p,1.8,45,ge*(3+1.8/2+Kt*(1.8+ie*1.05)),xt(6+22.5));Z(p,un-2,1.2,0,xt(.6));for(const[Kt,ge]of[[150,3],[457,2],[610,2],[762,1],[914,1]])for(const he of[-1,1])for(let C=0;C<ge;C++)Z(p,1.8,22.5,he*(5.5+C*3.3),xt(Kt+11.25));for(const Kt of[-1,1])Z(p,9,45,Kt*13,xt(Oe.aim+22.5));for(let Kt=0;Kt<6;Kt++)for(const ge of[-1,1])Z(v,1.2,16,ge*(5+Kt*3),X-at*(20+Kt*26+8),ge*at*.78);Z(v,.9,Oe.overrun-20,0,X-at*(Oe.overrun/2+10))}for(let at=120;at<U-120;at+=60)Z(p,.9,36,0,at+18);for(const at of[-1,1])Z(p,.9,U,at*(un/2-.9),U/2);Z(v,.3,U+140,is,U/2);for(const at of[150,1250,U-150])Z(v,.3,b-A,(b+A)/2,at,Math.PI/2);for(const at of[-1,1])Z(v,.15,U+140,is+at*(Rn/2-.3),U/2);R.build(i,{cast:!1});for(const[at,X,xt]of[["27",84,0],["09",U-84,Math.PI]]){const wt=new Ht(new ze(18,18),new He({map:Xv(at),alphaMap:Of(),transparent:!0,depthWrite:!1,roughness:.7,...Wi(6)}));wt.quaternion.copy(gi(xt)),K(wt,0,0,X)}const _t=new Ve({map:Zv(),color:723723,transparent:!0,opacity:.55,depthWrite:!1,...Wi(5)}),Rt=new Ve({map:Ff(),color:1381653,transparent:!0,opacity:.35,depthWrite:!1,...Wi(4)}),Yt=new Bn;for(const[at,X]of[[1,0],[-1,U]]){for(let xt=0;xt<110;xt++){const wt=180+Math.abs(r()-r())*900,Zt=(r()<.5?-1:1)*(1.6+r()*5.5);Yt.add(new ze(1.5+r(),35+r()*60),_t,Jt(Zt,0,Gt(X+at*wt)),gi((r()-.5)*.02+(at<0?Math.PI:0)))}for(let xt=0;xt<10;xt++)Yt.add(new ze(16,90),Rt,Jt((r()-.5)*6,0,Gt(X+at*(260+xt*60))),gi())}Yt.build(i,{cast:!1});const Qt=[];for(let at=0;at<=U;at+=60)for(const X of[-1,1])Qt.push(Jt(X*(un/2+1.2),0,Gt(at)));rt(Qt,16774108,i,1.6);const de=[],ee=[];for(let at=-un/2-3;at<=un/2+3.01;at+=3)de.push(Jt(at,0,Gt(-1.5))),ee.push(Jt(at,0,Gt(U+1.5)));rt(de,4063082,i,2.4),rt(ee,16722458,i,2.4);const ne=[];for(let at=-60;at<=U+60;at+=60)for(const X of[-1,1])ne.push(Jt(is+X*(Rn/2+1.2),0,Gt(at)));rt(ne,3894271,i,2.4),t.reil=[];for(const at of[-1,1]){const X=new Ve({color:16777215,toneMapped:!1}),xt=new Ht(new oe(.5,.5,.4),X);K(xt,at*(un/2+12),.6,-2),t.reil.push(X)}const Ae=[];for(let at=1;at*305<U-100;at++){const X=U-at*305,xt=String(at),wt=new He({map:zf(xt,"dist"),roughness:.6}),Zt=new Ce,ie=new Ht(new oe(.25,1.1,1.4),tt);ie.position.y=.9,Zt.add(ie);for(const Kt of[-1,1]){const ge=new Ht(new ze(1.3,1),wt);ge.position.set(Kt*.13,.9,0),ge.rotation.y=Kt*Math.PI/2,Zt.add(ge)}Zt.position.set(un/2+15,0,Gt(X)),i.add(Zt),Ae.push(wt)}for(const at of[Oe.cableFromEnd,U-Oe.cableFromEnd]){const X=new Ht(new fe(.035,.035,un+6,6),Ee(2237476,{metalness:.6}));X.rotation.z=Math.PI/2,K(X,0,.08,at);for(const xt of[-1,1]){const wt=new Ht(new Li(3,1.6,2.4,2,.1),q.concrete);wt.castShadow=!0,K(wt,xt*(un/2+55),.8,at);const Zt=new Ht(new Mi(1.5,24),v);Zt.quaternion.copy(gi()),K(Zt,xt*(un/2-4),0,at)}}const Lt=new Bn,Bt=U+Oe.overrun+60;for(let at=0;at<14;at++)Lt.add(new oe(.12,2.4,.12),J,Jt(-19.5+at*3,1.2,Gt(Bt))),Lt.add(new oe(1.6,.14,.3),mt,Jt(-19.5+at*3,2.3,Gt(Bt)));Lt.add(new oe(42,.15,.15),J,Jt(0,.4,Gt(Bt))),Lt.add(_a(3.4,2.6,2.6,6),q.concrete,Jt(0,1.3,Gt(Bt+25)));for(const at of[-1,1])Lt.add(new oe(.4,3.5,.4),Ee(14201377),Jt(at*(un/2+2),1.75,Gt(U+Oe.overrun)));Lt.build(i),t.signM=Ae};let Vt={head:0,cross:0};return t.setWind=(O,U)=>{Vt={head:O,cross:U}},t.tick=(O,U)=>{const z=Ct-1-Math.floor(O/60)%(Ct+8);for(let Z=0;Z<Ct;Z++)W.setColorAt(Z,Z===z?$.setRGB(9,9,9):$.setRGB(.22,.22,.22));if(W.instanceColor.needsUpdate=!0,t.reil){const Z=O%1e3<60;for(const _t of t.reil)_t.color.setScalar(Z?9:.15)}Wt.color.setRGB(O%1500<750?3:.4,.1,.05),t.radar.rotation.y=O/1e3*1.2;const R=Math.hypot(Vt.head,Vt.cross),K=Math.atan2(Vt.cross,-Vt.head);if(t.sock.rotation.y=-K+Math.PI/2+Math.sin(O/300)*.05*Math.min(1,R/5),t.sock.rotation.z=-Math.PI/2*(1-Math.min(1,R/15))*.9,U)for(const Z of dt){const _t=Math.hypot(U.x-Z.x,U.z-Gt(Oe.aim)),Rt=Math.atan2(U.y-.8,_t)*180/Math.PI;Z.m.color.setRGB(...Rt>Z.ang?[3,3,2.8]:[4,.15,.1])}},t.update=()=>{},t.threshold=Jt(un/2+28,2.2,Gt(-40)),t.heightAt=ss,t}function ky(n){const t=new Map,e=new _e().copy(n.matrixWorld).invert(),i=new Ce;n.traverse(s=>{var c,h,f,u;if(!s.isMesh||!s.visible||!((c=s.parent)!=null&&c.visible))return;const r=s.material,o=Object.keys(s.geometry.attributes).sort().join(","),a=[r.type,(h=r.map)==null?void 0:h.uuid,(f=r.color)==null?void 0:f.getHex(),r.transparent,r.opacity,r.vertexColors,(u=r.emissive)==null?void 0:u.getHex(),o].join("|"),l=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();l.applyMatrix4(new _e().multiplyMatrices(e,s.matrixWorld)),t.has(a)||t.set(a,{mat:r,list:[]}),t.get(a).list.push(l)});for(const{mat:s,list:r}of t.values()){const o=Hi(r,!1);if(!o)continue;const a=new Ht(o,s);a.receiveShadow=!0,a.castShadow=!s.transparent,i.add(a)}return i.position.copy(n.position),i.quaternion.copy(n.quaternion),i.scale.copy(n.scale),i}function Gy(n,t,e){for(;n.children.length;){const f=n.children[0];n.remove(f),f.geometry&&f.geometry.dispose()}const i=6288383,s=16751164,r=(f,u)=>new Ve({color:f,transparent:!0,opacity:u,depthWrite:!1,side:Ke,toneMapped:!1,...Wi(8)}),o=(f,u,d,g,x)=>{const m=new Ht(new ze(d,g),x);m.rotation.x=-Math.PI/2,m.position.set(f,.05,Gt(u)),n.add(m)},a=(f,u,d,g)=>{const x=new ye().setFromPoints(f.map(([v,M])=>Jt(v,.08,Gt(M)))),m=g?new r0({color:u,dashSize:4,gapSize:3,transparent:!0,opacity:d,toneMapped:!1}):new ms({color:u,transparent:!0,opacity:d,toneMapped:!1}),p=new rh(x,m);g&&p.computeLineDistances(),n.add(p)},[l,c]=[e.tdMin,e.tdMax],h=Math.max(1,e.cw);o(0,(l+c)/2,2*h,c-l,r(i,.03)),a([[-h,l],[h,l],[h,c],[-h,c],[-h,l]],i,.8);for(const f of[-1,1])a([[f*(t.W/2),0],[f*(t.W/2),t.L]],s,.45,!0);a([[-t.W/2,t.L],[t.W/2,t.L]],s,.9)}const xo=.5,zc=1.35,ba=[[0,[.08,.12,.62]],[.3,[.1,.45,1]],[.55,[.2,.88,.42]],[.72,[1,.9,.2]],[.87,[1,.5,.1]],[1,[.95,.15,.22]]];function ll(n,t){n=Math.max(0,Math.min(1,n));for(let e=1;e<ba.length;e++)if(n<=ba[e][0]){const[i,s]=ba[e-1],[r,o]=ba[e],a=(n-i)/(r-i);return t[0]=s[0]+(o[0]-s[0])*a,t[1]=s[1]+(o[1]-s[1])*a,t[2]=s[2]+(o[2]-s[2])*a,t}return t[0]=.95,t[1]=.15,t[2]=.22,t}const wh=n=>(n-xo)/(zc-xo),O0=n=>(n[0]=n[0]**2.2,n[1]=n[1]**2.2,n[2]=n[2]**2.2,n),By=`attribute vec3 col; attribute float tau; attribute float dev; varying vec3 vC; varying float vT; varying float vD;
void main(){ vC = col; vT = tau; vD = dev; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Wy=`uniform float uTime; uniform float uPeriod; uniform float uOpacity; varying vec3 vC; varying float vT; varying float vD;
void main(){
  float ph = fract((vT - uTime) / uPeriod);
  float p = smoothstep(0.0, 0.05, ph) * (1.0 - smoothstep(0.05, 0.26, ph));
  gl_FragColor = vec4(vC * (0.75 + 0.9 * p), (0.05 + 0.62 * vD + 0.45 * p * (0.12 + 0.88 * vD)) * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Za(n){for(;n.children.length;){const t=n.children[0];n.remove(t),t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}}function Hy(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ni(n)}function F0(n,t,e=1){const{pos:i,spd:s,tau:r,off:o}=t.lines,a=o.length-1,l=new Float32Array(s.length*3),c=new Float32Array(s.length),h=[0,0,0],f=[];for(let x=0;x<s.length;x++)c[x]=Math.min(1,Math.abs(s[x]/t.V-1)*6),O0(ll(wh(s[x]/t.V),h)),l[x*3]=h[0],l[x*3+1]=h[1],l[x*3+2]=h[2];for(let x=0;x<a;x++)for(let m=o[x];m<o[x+1]-1;m++)f.push(m,m+1);const u=new ye;u.setAttribute("position",new Pe(i,3)),u.setAttribute("col",new Pe(l,3)),u.setAttribute("tau",new Pe(r,1)),u.setAttribute("dev",new Pe(c,1)),u.setIndex(new Pe(new Uint32Array(f),1));const d=new pn({uniforms:{uTime:{value:0},uPeriod:{value:1.4*t.k/t.V},uOpacity:{value:e}},vertexShader:By,fragmentShader:Wy,transparent:!0,depthWrite:!1}),g=new _o(u,d);return g.frustumCulled=!1,g.renderOrder=3,n.add(g),d}function Vy(n,t){const e=t.points.length/4;if(!e)return null;const i=new Float32Array(e*3),s=new Float32Array(e*4);for(let a=0;a<e;a++)i[a*3]=t.points[a*4],i[a*3+1]=t.points[a*4+1],i[a*3+2]=t.points[a*4+2],s.set([.9,.95,1,t.points[a*4+3]],a*4);const r=new ye;r.setAttribute("position",new Pe(i,3)),r.setAttribute("color",new Pe(s,4));const o=new ah(r,new oh({size:t.stats.cellSize*2.6,sizeAttenuation:!0,map:Hy(),transparent:!0,depthWrite:!1,vertexColors:!0,opacity:.55}));return o.frustumCulled=!1,o.renderOrder=4,n.add(o),o}function Xy(n,t,e){const{res:i,half:s,cy:r,z:o,data:a}=t,l=new Uint8Array(i*i*4),c=[0,0,0];for(let d=0;d<i*i;d++){if(a[d]<0){l.set([20,24,26,235],d*4);continue}ll(wh(a[d]),c),l.set([c[0]*255,c[1]*255,c[2]*255,40+200*Math.min(1,Math.abs(a[d]-1)*5)],d*4)}const h=new b2(l,i,i,ui);h.colorSpace=Qe,h.magFilter=Jn,h.needsUpdate=!0;const f=new pn({uniforms:{map:{value:h},uHalf:{value:s},ctr:{value:new Tt(0,e-r)}},transparent:!0,depthWrite:!1,side:Ke,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; uniform float uHalf; uniform vec2 ctr; varying vec2 vUv;
      void main(){ vec4 c = texture2D(map, vUv); vec2 p = (vUv - .5) * 2. * uHalf - ctr; float r = length(p), a = atan(p.y, p.x);
        float gr = abs(fract(r / (uHalf * .08) + .5) - .5) * uHalf * .08, ga = abs(fract(a / .19635 + .5) - .5) * .19635 * r;
        float line = 1. - smoothstep(0., uHalf * .006, min(gr, ga));
        vec3 col = mix(c.rgb, vec3(1., .25, .2), line * .55 * smoothstep(uHalf * .1, uHalf * .2, r));
        float edge = smoothstep(1., .85, length(vUv - .5) * 2.);
        gl_FragColor = vec4(col, max(c.a * .8, line * .35) * edge);
        #include <colorspace_fragment>
      }`}),u=new Ht(new ze(2*s,2*s),f);return u.position.set(0,r,o),u.renderOrder=2,n.add(u),u}function jy(n){n.body.updateMatrixWorld(!0);const t=new _e().copy(n.body.matrixWorld).invert(),e=[],i=[],s=[],r=new N,o=new N,a=new Te;for(const l of n.skins){const c=l.geometry,h=c.attributes.position,f=c.attributes.normal,u=new _e().multiplyMatrices(t,l.matrixWorld);a.getNormalMatrix(u),e.push({mesh:l,start:i.length/3,count:h.count});for(let d=0;d<h.count;d++)r.fromBufferAttribute(h,d).applyMatrix4(u),o.fromBufferAttribute(f,d).applyMatrix3(a).normalize(),i.push(r.x,r.y,r.z),s.push(o.x,o.y,o.z)}return{parts:e,pos:new Float32Array(i),nrm:new Float32Array(s)}}function Yy(n,t){const e=[0,0,0],i=[],s=new He({vertexColors:!0,roughness:.55,metalness:.1,side:Ke});for(const{mesh:r,start:o,count:a}of n.parts){const l=new Float32Array(a*3);for(let c=0;c<a;c++)O0(ll(wh(t[o+c]),e)),l.set(e,c*3);i.push([r,r.material,r.geometry.getAttribute("color")]),r.geometry.setAttribute("color",new Pe(l,3)),r.material=s}return()=>{for(const[r,o,a]of i)r.material=o,a?r.geometry.setAttribute("color",a):r.geometry.deleteAttribute("color");s.dispose()}}function z0(n,t,e){const i=devicePixelRatio||1,s=n.clientWidth||300,r=50,o=[0,0,0];n.style.height=r+"px",n.width=s*i,n.height=r*i;const a=n.getContext("2d");a.setTransform(i,0,0,i,0,0),a.clearRect(0,0,s,r);const l=s-24,c=a.createLinearGradient(12,0,12+l,0);for(let f=0;f<=10;f++)ll(f/10,o),c.addColorStop(f/10,`rgb(${o.map(u=>u*255|0)})`);a.fillStyle=c,a.beginPath(),a.roundRect(12,10,l,8,4),a.fill(),a.fillStyle="#7f9aa1",a.font="500 10px Inter, sans-serif",a.textAlign="left",a.fillText(`${(xo*t).toFixed(0)} m/s`,12,32),a.textAlign="right",a.fillText(`${(zc*t).toFixed(0)} m/s`,12+l,32);const h=12+l*(1-xo)/(zc-xo);a.fillStyle="#fff",a.fillRect(h-.5,6,1,16),a.textAlign="center",a.fillText("free stream",h,32),a.fillStyle="#4fe3f2",a.textAlign="left",a.fillText(`Same scale on lines, skin and slice · time slowed ×${e}`,12,47)}const k0="KGZ1bmN0aW9uKCl7InVzZSBzdHJpY3QiO2NvbnN0IEl0PXtpZDoiZjE1IixoYW5nYXI6e0w6MzQwLFc6MjksSDoxMn0sbmFtZToiRi0xNUMgRWFnbGUiLHNob3J0OiJGLTE1QyIscm9sZToiQWlyLXN1cGVyaW9yaXR5IGZpZ2h0ZXIiLGdyb3VwOiJGaWdodGVycyIsc3BlYzp7bGVuZ3RoOjE5LjQzLHNwYW46MTMuMDUsaGVpZ2h0OjUuNjMsZW1wdHk6MTI3MDAsbXRvdzozMDg0NSxlbmdpbmVzOiIyIMOXIEYxMDAtUFctMjIwIix0aHJ1c3Q6IjIgw5cgMTA2IGtOIChBQikifSxtYXNzOnttaW46MTI3MDAsbWF4OjJlNCxkZWY6MTM1MDAsc3RlcDoxMDB9LGZ1ZWxNYXg6NjEwMCxhZXJvOntTOjU2LjUsQ0xhcHA6MS4wNCxDRGc6LjIsbXU6LjMsc3RhbGw6MzB9LGVuZ2luZTp7Y291bnQ6Mixkcnk6NjUsYWI6MTA2fSxhcHByb2FjaDp7Z2xpZGU6Myxhb2E6MTIsZmxhcmU6ITAsYWVyb2JyYWtlOiEwLHh3aW5kOjMwfSxoYW5kbGluZzp7d29iOi43LGZyZXE6Ljh9LGdlYXJIOjEuNzUsZ2VhckxpbWl0OjMuNixob29rOiEwLG1vZGVsOntmdXM6e3N0OltbLTkuODMsMS4yLC41LDAsMi40XSxbLTksMS4zNSwuNTUsMCwyLjVdLFstNy41LDEuNTUsLjYyLDAsM10sWy01LDEuNiwuNzgsMCwzLjRdLFswLDEuNSwuODUsMCwzLjRdLFsyLDEuNCwuODUsLjA1LDMuMl0sWzQuNSwuOCwuODUsLjMsMi42XSxbNS41LC43NiwuOCwuMzUsMi41XSxbNywuNiwuNiwuMzMsMi4yXSxbOC42LC4zMywuMzMsLjIyLDJdLFs5LjYsMCwwLC4xNiwyXV19LHdpbmc6e3B0czpbWzEuNCwxLjVdLFs2LjUyLC0zLjZdLFs2LjUyLC01LjFdLFsxLjQsLTYuNl1dLHk6LjMsdGg6LjQyLGRpaDotMX0sc3RhYjp7cHRzOltbMS40LC02LjZdLFs0LjMsLTguOV0sWzQuMywtOS44XSxbMS40LC05Ljk1XV0seTouMDUsdGg6LjIsZGloOjB9LGZpbnM6Wy0xLDFdLm1hcCh0PT4oe3g6dCoxLjQ1LHk6Ljg1LGNhbnQ6Mix0aDouMixwdHM6W1swLC01LjZdLFszLjA1LC04LjVdLFszLjA1LC05LjU1XSxbMCwtOS41XV19KSksaW50YWtlczpbLTEsMV0ubWFwKHQ9Pih7eDp0KjEuNDIseTotLjA1LHo6NC43LHc6MSxoOjEuMzUsbGVuOjQuNixraW5kOiJib3giLHJha2U6LjU1fSkpLG5venpsZXM6Wy0xLDFdLm1hcCh0PT4oe3g6dCouNjUseTowLHo6LTkuODMscjouNTYsbGVuOjEuMyxraW5kOiJyb3VuZCJ9KSksZ2VhcjpbWzAsMy41NV0sWzEuMzgsLTEuODddXSxjYW5vcHk6e3k6LjkzLHo6NixyOi41LGg6LjYsbGY6MS41LGxhOjIuMSxwZjoxLjc1LHBhOjEuN30sY29ja3BpdDp7eDowLHk6MS4yNyx6OjYsbGF5b3V0OiJmMTUiLGh1ZDoiIzVkZmY4ZiJ9LGxpdmVyeTp7YmFzZToiIzhhOTM5YSIscGF0Y2hlczpbIiM3ZDg5OTQiLCIjOTdhMGE3Il0sdGV4dDoiRUFHTEUiLHRhZzoiQUYgODYtMDE1NiJ9fX0sUnQ9e2lkOiJmMTYiLGhhbmdhcjp7TDo0MDAsVzoyNSxIOjExfSxuYW1lOiJGLTE2QyBGaWdodGluZyBGYWxjb24iLHNob3J0OiJGLTE2QyIscm9sZToiTXVsdGlyb2xlIGZpZ2h0ZXIiLGdyb3VwOiJGaWdodGVycyIsc3BlYzp7bGVuZ3RoOjE1LjA2LHNwYW46OS45NixoZWlnaHQ6NC44OCxlbXB0eTo4NTcwLG10b3c6MTkxODcsZW5naW5lczoiMSDDlyBGMTEwLUdFLTEyOSIsdGhydXN0OiIxMzEga04gKEFCKSJ9LG1hc3M6e21pbjo4NTcwLG1heDoxNGUzLGRlZjo5ZTMsc3RlcDo1MH0sZnVlbE1heDozMjAwLGFlcm86e1M6MjcuODcsQ0xhcHA6MS4xLENEZzouMTMsbXU6LjMsc3RhbGw6MjZ9LGVuZ2luZTp7Y291bnQ6MSxkcnk6NzYsYWI6MTMxfSxhcHByb2FjaDp7Z2xpZGU6Myxhb2E6MTMsZmxhcmU6ITAsYWVyb2JyYWtlOiEwLHh3aW5kOjI1fSxoYW5kbGluZzp7d29iOi41LGZyZXE6MS4xfSxnZWFySDoxLjgsZ2VhckxpbWl0OjMsaG9vazohMCxtb2RlbDp7ZnVzOntzdDpbWy03Ljc2LC40NSwuNDUsMCwyXSxbLTYuOSwuNTIsLjUsMCwyXSxbLTUuNSwuNjQsLjY2LDAsMi4zXSxbLTMsLjc2LC44LDAsMi42XSxbMCwuNzYsLjg1LDAsMi42XSxbMiwuNywuODUsLjEsMi42XSxbMy44LC42NCwuNzUsLjIsMi4zXSxbNS4yLC41NSwuNTUsLjIsMl0sWzYuNiwuMywuMywuMSwyXSxbNy4zLDAsMCwuMDQsMl1dfSx3aW5nOntwdHM6W1suNzUsLjJdLFs0LjczLC0zXSxbNC43MywtNC4xXSxbLjc1LC00LjZdXSx5Oi0uMDUsdGg6LjMsZGloOjB9LGxleDp7cHRzOltbLjUsNC4xXSxbLjk4LC42XSxbLjk4LC4yXSxbLjUsLjJdXSx5Oi4wMix0aDouMX0sc3RhYjp7cHRzOltbLjU1LC01LjRdLFsyLjc5LC03LjJdLFsyLjc5LC03Ljg1XSxbLjU1LC03LjY1XV0seTotLjEsdGg6LjE2LGRpaDotMTB9LGZpbnM6W3t4OjAseTouNixjYW50OjAsdGg6LjIyLHB0czpbWzAsLTMuNl0sWzIuNSwtNS44XSxbMi41LC02LjldLFswLC03LjJdXX0sLi4uWy0xLDFdLm1hcCh0PT4oe3g6dCouNDIseTotLjQ1LGNhbnQ6MTY1LHRoOi4xLHB0czpbWzAsLTUuMV0sWy42NSwtNS45XSxbLjY1LC02LjVdLFswLC02LjZdXX0pKV0saW50YWtlczpbe3g6MCx5Oi0uOTgsejoyLjc1LHc6MSxoOi43NCxsZW46My42LGtpbmQ6ImNoaW4iLHJha2U6LjM1fV0sbm96emxlczpbe3g6MCx5OjAsejotNy43NixyOi41LGxlbjoxLjEsa2luZDoicm91bmQifV0sdGlwUmFpbHM6LjI1LGdlYXI6W1swLDEuOTVdLFsxLjE4LC0yLjA1XV0sY2Fub3B5Ont5Oi43LHo6NC4yLHI6LjQ3LGg6LjYyLGxmOjEuNixsYToxLjkscGY6MS44LHBhOjEuNzV9LGNvY2twaXQ6e3g6MCx5OjEuMDYsejo0LjI1LGxheW91dDoiZjE2IixodWQ6IiM1ZGZmOGYifSxsaXZlcnk6e2Jhc2U6IiM3ZThhOTIiLHBhdGNoZXM6WyIjNmY3Yjg0IiwiIzhkOThhMCJdLHRleHQ6IlZJUEVSIix0YWc6IkFGIDkwLTA3MDAifX19LFd0PXtpZDoiZjE4IixoYW5nYXI6e0w6MzkwLFc6MjksSDoxMX0sbmFtZToiRi9BLTE4RSBTdXBlciBIb3JuZXQiLHNob3J0OiJGL0EtMThFIixyb2xlOiJDYXJyaWVyIHN0cmlrZSBmaWdodGVyIixncm91cDoiRmlnaHRlcnMiLHNwZWM6e2xlbmd0aDoxOC4zMSxzcGFuOjEzLjYyLGhlaWdodDo0Ljg4LGVtcHR5OjE0NTUyLG10b3c6Mjk5MzcsZW5naW5lczoiMiDDlyBGNDE0LUdFLTQwMCIsdGhydXN0OiIyIMOXIDk4IGtOIChBQikifSxtYXNzOnttaW46MTQ1NTIsbWF4OjIxZTMsZGVmOjE1NTAwLHN0ZXA6MTAwfSxmdWVsTWF4OjY1NjAsYWVybzp7Uzo0Ni40NSxDTGFwcDoxLjQzLENEZzouMTQsbXU6LjMsc3RhbGw6NDB9LGVuZ2luZTp7Y291bnQ6Mixkcnk6NjIsYWI6OTh9LGFwcHJvYWNoOntnbGlkZTozLGFvYTo4LjEsZmxhcmU6ITEsYWVyb2JyYWtlOiExLHh3aW5kOjMwfSxoYW5kbGluZzp7d29iOi40NSxmcmVxOjF9LGdlYXJIOjEuNixnZWFyTGltaXQ6Ny42LGhvb2s6ITAsbmF2eUhvb2s6ITAsbW9kZWw6e2Z1czp7c3Q6W1stOS4zMSwuOTUsLjUsMCwyLjVdLFstNy41LDEsLjYsMCwyLjhdLFstNCwxLjIsLjgsMCwzLjJdLFswLDEuMjUsLjg1LDAsMy4yXSxbMi41LDEuMDUsLjg1LC4xLDNdLFs0LjgsLjcyLC44NSwuMywyLjRdLFs2LjQsLjYsLjY1LC4yNywyLjJdLFs4LC4zNSwuMzUsLjE1LDJdLFs5LDAsMCwuMSwyXV19LHdpbmc6e3B0czpbWzEuNiwuNl0sWzYuODEsLTEuMl0sWzYuODEsLTIuNzVdLFsxLjYsLTQuNF1dLHk6LjE1LHRoOi40LGRpaDotM30sbGV4OntwdHM6W1suNjIsNS42XSxbMS43NSwxLjRdLFsxLjc1LC42XSxbLjYyLC42XV0seTouMjQsdGg6LjEyfSxzdGFiOntwdHM6W1sxLC02XSxbMy42LC03LjldLFszLjYsLTguN10sWzEsLTkuMDVdXSx5OjAsdGg6LjIsZGloOi0yfSxmaW5zOlstMSwxXS5tYXAodD0+KHt4OnQqMSx5Oi40NSxjYW50OjIwLHRoOi4yLHB0czpbWzAsLTMuN10sWzMsLTYuNF0sWzMsLTcuNV0sWzAsLTcuOV1dfSkpLGludGFrZXM6Wy0xLDFdLm1hcCh0PT4oe3g6dCoxLjA4LHk6LS40Mix6OjIuNyx3Oi43MixoOi45MixsZW46My4yLGtpbmQ6ImNhcmV0IixyYWtlOi40NX0pKSxub3p6bGVzOlstMSwxXS5tYXAodD0+KHt4OnQqLjU2LHk6MCx6Oi05LjMxLHI6LjUsbGVuOjEuMixraW5kOiJyb3VuZCJ9KSksZ2VhcjpbWzAsNC41NV0sWzEuNiwtMS40XV0sY2Fub3B5Ont5Oi45Mix6OjUuMTUscjouNDksaDouNTksbGY6MS41LGxhOjEuOCxwZjoxLjc1LHBhOjEuNzV9LGNvY2twaXQ6e3g6MCx5OjEuMjUsejo1LjIsbGF5b3V0OiJmMTgiLGh1ZDoiIzVkZmY4ZiJ9LGxpdmVyeTp7YmFzZToiIzhkOTY5ZCIscGF0Y2hlczpbIiM4NDhlOTUiLCIjOTU5ZWE0Il0sdGV4dDoiTkFWWSIsdGFnOiJOSyAyMDIifX19LE50PXtpZDoiZjIyIixoYW5nYXI6e0w6MzYwLFc6MjksSDoxMX0sbmFtZToiRi0yMkEgUmFwdG9yIixzaG9ydDoiRi0yMkEiLHJvbGU6IlN0ZWFsdGggYWlyLWRvbWluYW5jZSBmaWdodGVyIixncm91cDoiRmlnaHRlcnMiLHNwZWM6e2xlbmd0aDoxOC45MixzcGFuOjEzLjU2LGhlaWdodDo1LjA4LGVtcHR5OjE5NzAwLG10b3c6MzhlMyxlbmdpbmVzOiIyIMOXIEYxMTktUFctMTAwIix0aHJ1c3Q6IjIgw5cgMTU2IGtOIChBQikifSxtYXNzOnttaW46MTk3MDAsbWF4OjI3ZTMsZGVmOjIwNTAwLHN0ZXA6MTAwfSxmdWVsTWF4OjgyMDAsYWVybzp7Uzo3OC4wNCxDTGFwcDoxLjA0LENEZzouMTYsbXU6LjMsc3RhbGw6NDV9LGVuZ2luZTp7Y291bnQ6Mixkcnk6MTE2LGFiOjE1Nn0sYXBwcm9hY2g6e2dsaWRlOjMsYW9hOjEyLGZsYXJlOiEwLGFlcm9icmFrZTohMCx4d2luZDozMH0saGFuZGxpbmc6e3dvYjouMzUsZnJlcToxLjJ9LGdlYXJIOjEuNixnZWFyTGltaXQ6My42LGhvb2s6ITAsbW9kZWw6e2Z1czp7c3Q6W1stOS42MiwxLjMsLjQsMCwyXSxbLTksMS40LC40NSwwLDJdLFstNy41LDEuOCwuNTUsMCwyLjJdLFstNCwyLjE1LC43LDAsMi4zXSxbMCwyLjE1LC43NiwwLDIuM10sWzMsMS44NSwuOCwuMDUsMi4xXSxbNSwxLjA1LC43NiwuMjUsMS43NV0sWzYuNSwuODUsLjU2LC4yLDEuNjVdLFs4LjIsLjQ1LC4zLC4xLDEuNl0sWzkuMywwLDAsLjA0LDEuNl1dfSx3aW5nOntwdHM6W1syLDEuMl0sWzYuNzgsLTMuMV0sWzYuNzgsLTQuM10sWzIsLTYuNF1dLHk6LjEsdGg6LjM2LGRpaDotMy4yNX0sc3RhYjp7cHRzOltbMS45LC02LjFdLFs0LjQsLTguMV0sWzQuNCwtOC45XSxbMS45LC05LjQ1XV0seTouMDUsdGg6LjE4LGRpaDowfSxmaW5zOlstMSwxXS5tYXAodD0+KHt4OnQqMS43NSx5Oi43LGNhbnQ6MjgsdGg6LjIscHRzOltbMCwtNC44XSxbMy4xNSwtNy4zXSxbMy4xNSwtOC41XSxbMCwtOF1dfSkpLGludGFrZXM6Wy0xLDFdLm1hcCh0PT4oe3g6dCoxLjk1LHk6LS4xLHo6My43LHc6LjksaDoxLjEsbGVuOjMuNixraW5kOiJjYXJldCIscmFrZTouN30pKSxub3p6bGVzOlstMSwxXS5tYXAodD0+KHt4OnQqLjc4LHk6MCx6Oi05LjYyLHI6LjUsaDouMzIsbGVuOjEuMyxraW5kOiIyZCJ9KSksZ2VhcjpbWzAsNC4zXSxbMS42MiwtMS43NV1dLGNhbm9weTp7eTouNzUsejo1LjY1LHI6LjUyLGg6LjYyLGxmOjEuNjUsbGE6Mi4yLHBmOjEuNzUscGE6MS42NSx0aW50OjEyMTU5NTQ2fSxjb2NrcGl0Ont4OjAseToxLjEsejo1LjcsbGF5b3V0OiJmMjIiLGh1ZDoiIzYyZmY5YSJ9LGxpdmVyeTp7YmFzZToiIzdmODc4YyIscGF0Y2hlczpbIiM3NjdlODQiLCIjODg4Zjk0Il0sdGV4dDoiUkFQVE9SIix0YWc6IkFGIDA1LTQxMDAifX19LEV0PXtpZDoiZjM1IixoYW5nYXI6e0w6NDMwLFc6MjYsSDoxMH0sbmFtZToiRi0zNUEgTGlnaHRuaW5nIElJIixzaG9ydDoiRi0zNUEiLHJvbGU6IlN0ZWFsdGggbXVsdGlyb2xlIGZpZ2h0ZXIiLGdyb3VwOiJGaWdodGVycyIsc3BlYzp7bGVuZ3RoOjE1Ljcsc3BhbjoxMC43LGhlaWdodDo0LjM4LGVtcHR5OjEzMjkwLG10b3c6MzE4MDAsZW5naW5lczoiMSDDlyBGMTM1LVBXLTEwMCIsdGhydXN0OiIxOTEga04gKEFCKSJ9LG1hc3M6e21pbjoxMzI5MCxtYXg6MmU0LGRlZjoxNGUzLHN0ZXA6MTAwfSxmdWVsTWF4OjgyODAsYWVybzp7Uzo0Mi43LENMYXBwOjEuMixDRGc6LjE0LG11Oi4zLHN0YWxsOjUwfSxlbmdpbmU6e2NvdW50OjEsZHJ5OjEyNSxhYjoxOTF9LGFwcHJvYWNoOntnbGlkZTozLGFvYToxMixmbGFyZTohMCxhZXJvYnJha2U6ITEseHdpbmQ6MjV9LGhhbmRsaW5nOnt3b2I6LjMsZnJlcToxLjN9LGdlYXJIOjEuNDUsZ2VhckxpbWl0OjMuMyxob29rOiEwLG1vZGVsOntmdXM6e3N0OltbLTguMSwuNjIsLjU1LDAsMl0sWy03LjQsLjc1LC42LDAsMl0sWy02LDEuMTUsLjc1LDAsMi4xXSxbLTMuNSwxLjU1LC45NSwwLDIuM10sWzAsMS42LDEsMCwyLjNdLFsyLDEuNDUsLjk1LC4xLDIuMV0sWzMuOCwuOTUsLjg1LC4yNSwxLjldLFs1LjIsLjc4LC42MiwuMjUsMS44XSxbNi42LC40MiwuMzIsLjEyLDEuN10sWzcuNiwwLDAsLjA0LDEuN11dfSx3aW5nOntwdHM6W1sxLjU1LC42XSxbNS4zNSwtMS45XSxbNS4zNSwtMy4yXSxbMS41NSwtNC45XV0seTouMDUsdGg6LjQyLGRpaDowfSxzdGFiOntwdHM6W1sxLjMsLTUuMl0sWzMuNCwtNi43XSxbMy40LC03LjVdLFsxLjMsLThdXSx5Oi4wNSx0aDouMTgsZGloOjB9LGZpbnM6Wy0xLDFdLm1hcCh0PT4oe3g6dCoxLjE1LHk6Ljc1LGNhbnQ6MjUsdGg6LjE4LHB0czpbWzAsLTMuNl0sWzIuNCwtNS42XSxbMi40LC02LjZdLFswLC02LjRdXX0pKSxpbnRha2VzOlstMSwxXS5tYXAodD0+KHt4OnQqMS4yOCx5Oi0uMDUsejozLjUsdzouNzUsaDouOTUsbGVuOjMsa2luZDoiY2FyZXQiLHJha2U6LjU1fSkpLG5venpsZXM6W3t4OjAseTowLHo6LTguMSxyOi42MixsZW46MS4yNSxraW5kOiJyb3VuZCJ9XSxnZWFyOltbMCwzLjFdLFsxLjYsLTEuNTVdXSxjYW5vcHk6e3k6LjgzLHo6NC4zNSxyOi41MSxoOi42LGxmOjEuNSxsYToxLjUscGY6MS43NSxwYToxLjYsdGludDoxMjE1OTU0Nn0sY29ja3BpdDp7eDowLHk6MS4xNix6OjQuNCxsYXlvdXQ6ImYzNSIsaHVkOiIjN2RmZmIwIn0sbGl2ZXJ5OntiYXNlOiIjNmY3NzdjIixwYXRjaGVzOlsiIzY2NmU3MyIsIiM3ODgwODUiXSx0ZXh0OiJMSUdIVE5JTkciLHRhZzoiQUYgMTItNTA1MCJ9fX0sZnQ9KHQscyk9PnQubWFwKChbZSxjXSk9PltjLGUsZSpzLDAsMl0pLEd0PXtpZDoiZmFsY29uIixoYW5nYXI6e0w6MzUwLFc6MjcsSDoxMH0sbmFtZToiRkFMQ09OIEYtMSIsc2hvcnQ6IkYtMSIscm9sZToiQ29uY2VwdCBzdHJpa2UgamV0Iixncm91cDoiQ29uY2VwdHMiLHNwZWM6e2xlbmd0aDoxNC4yLHNwYW46MTEuMixoZWlnaHQ6NC4zLGVtcHR5OjhlMyxtdG93OjIxZTMsZW5naW5lczoiMiDDlyBURi0xMiAocG9kZGVkKSIsdGhydXN0OiIyIMOXIDYwIGtOIn0sbWFzczp7bWluOjhlMyxtYXg6MThlMyxkZWY6MTJlMyxzdGVwOjEwMH0sZnVlbE1heDozZTMsYWVybzp7UzozOCxDTGFwcDoxLjMyLENEZzouMTQsbXU6LjMsc3RhbGw6MjJ9LGVuZ2luZTp7Y291bnQ6Mixkcnk6NjAsYWI6MH0sYXBwcm9hY2g6e2dsaWRlOjMsYW9hOjgsZmxhcmU6ITAsYWVyb2JyYWtlOiExLHh3aW5kOjI4fSxoYW5kbGluZzp7d29iOi42LGZyZXE6Ljl9LGdlYXJIOjEuNSxnZWFyTGltaXQ6My4zLGhvb2s6ITEsbW9kZWw6e2Z1czp7c3Q6ZnQoW1swLC03XSxbLjMsLTddLFsuNTUsLTZdLFsuOCwtNC41XSxbMS4wNSwtMl0sWzEuMSwwXSxbMS4wNSwyLjVdLFsuODUsNC41XSxbLjUsNl0sWy4yLDYuOF0sWzAsNy4yXV0sLjkpfSx3aW5nOntwdHM6W1suNSwxLjVdLFs1LjYsLTIuMl0sWzUuNiwtNF0sWy41LC0yLjJdXSx5Oi0uMSx0aDouMjIsZGloOjB9LHN0YWI6e3B0czpbWy41LC01LjZdLFsyLjgsLTddLFsyLjgsLTcuN10sWy40LC03LjFdXSx5Oi4zLHRoOi4xMixkaWg6MH0sZmluczpbe3g6MCx5Oi41LGNhbnQ6MCx0aDouMTQscHRzOltbMCwtMy41XSxbMi4zLC02LjNdLFsyLjMsLTddLFswLC03XV19XSxlbmdpbmVzOlt7eDoxLjUseTotLjE1LHo6LTQuMyxyOi41LGxlbjo0LjZ9XSxnZWFyOltbMCwzLjVdLFsxLjgsLTFdXSxjYW5vcHk6e3k6LjcsejozLjg1LHI6LjQ5LGg6LjYsbGY6MS41LGxhOjEuOCxwZjoxLjc1LHBhOjEuN30sY29ja3BpdDp7eDowLHk6MS4wNCx6OjMuOSxsYXlvdXQ6ImZhbGNvbiIsaHVkOiIjNWRmZjhmIn0sbGl2ZXJ5OntiYXNlOiIjOGU5NzljIixwYXRjaGVzOlsiIzdhODU4YiIsIiM5ZmE4YWQiXSx0ZXh0OiJGQUxDT04iLHRhZzoiRi0xIn19fSxWdD17aWQ6ImF0bGFzIixoYW5nYXI6e0w6MzMwLFc6NTYsSDoyMX0sbmFtZToiQVRMQVMgQy00IixzaG9ydDoiQy00Iixyb2xlOiJIZWF2eSB0cmFuc3BvcnQiLGdyb3VwOiJDb25jZXB0cyIsc3BlYzp7bGVuZ3RoOjM0LjUsc3BhbjozOCxoZWlnaHQ6MTQuNixlbXB0eTozNGUzLG10b3c6NzllMyxlbmdpbmVzOiI0IMOXIFRQLTQwMCB0dXJib3Byb3AiLHRocnVzdDoiNCDDlyA4IE1XIn0sbWFzczp7bWluOjNlNCxtYXg6NmU0LGRlZjo0NWUzLHN0ZXA6NTAwfSxmdWVsTWF4OjE0ZTMsYWVybzp7UzoxMjAsQ0xhcHA6MS42LENEZzouMSxtdTouMyxzdGFsbDoxNixyZXZlcnNlOjEuNn0sZW5naW5lOntjb3VudDo0LGRyeTo3MCxhYjowfSxhcHByb2FjaDp7Z2xpZGU6Myxhb2E6NSxmbGFyZTohMCxhZXJvYnJha2U6ITEseHdpbmQ6MzB9LGhhbmRsaW5nOnt3b2I6MSxmcmVxOi41fSxnZWFySDozLjYsZ2VhckxpbWl0OjMsaG9vazohMSxtb2RlbDp7ZnVzOntzdDpmdChbWzAsLTE3XSxbLjgsLTE3XSxbMS44LC0xNV0sWzMsLTEwXSxbMy40LC0zXSxbMy40LDhdLFsyLjksMTIuNV0sWzEuOCwxNS41XSxbMCwxNy41XV0sLjkyKX0sd2luZzp7cHRzOltbMi41LDRdLFsxOSwtLjVdLFsxOSwtNF0sWzIuNSwtNi41XV0seToyLjEsdGg6LjcsZGloOjB9LHN0YWI6e3B0czpbWzEsLTEyXSxbOCwtMTUuNV0sWzgsLTE3LjVdLFsxLC0xNi41XV0seToxMC4zLHRoOi4zLGRpaDowfSxmaW5zOlt7eDowLHk6Mi4yLGNhbnQ6MCx0aDouMyxwdHM6W1swLC05XSxbOC44LC0xNV0sWzguOCwtMTcuNV0sWzAsLTE3LjVdXX1dLGVuZ2luZXM6W3t4OjcuNSx5Oi44LHo6MCxyOjEuMSxsZW46NC42fSx7eDoxMy41LHk6LjgsejowLHI6MS4xLGxlbjo0LjZ9XSxnZWFyOltbMCwxMl0sWzMuMiwtMl0sWzMuMiwtNl1dLHNwb25zb246e3g6My4yLHk6LTIsejotNCx3OjEuNSxoOjEuNyxsZW46MTB9LGNhbm9weTpudWxsLGNvY2twaXQ6e3g6LjU1LHk6MSx6OjE0LjcsbGF5b3V0OiJhdGxhcyIsaHVkOiIjN2RmZmIwIn0sbGl2ZXJ5OntiYXNlOiIjN2I4NDY2IixwYXRjaGVzOlsiIzZhNzQ1NyIsIiM4YTkyNzEiXSx0ZXh0OiJBVExBUyIsdGFnOiJDLTQifX19LEJ0PXtpZDoid2FzcCIsaGFuZ2FyOntMOjkwLFc6MjcsSDo5fSxuYW1lOiJXQVNQIFYtMiIsc2hvcnQ6IlYtMiIscm9sZToiVGlsdC1yb3RvciBWVE9MIixncm91cDoiQ29uY2VwdHMiLHNwZWM6e2xlbmd0aDoxMC4xLHNwYW46MTEuNCxoZWlnaHQ6My43NSxlbXB0eTozNTAwLG10b3c6OGUzLGVuZ2luZXM6IjIgw5cgVC05IHR1cmJvc2hhZnQiLHRocnVzdDoiMiDDlyAxLjQgTVcifSxtYXNzOnttaW46MzUwMCxtYXg6NzUwMCxkZWY6NTIwMCxzdGVwOjUwfSxmdWVsTWF4OjEyMDAsYWVybzp7UzoxNixDTGFwcDo0LjUsQ0RnOi4xLG11Oi4zLHN0YWxsOjE4fSxlbmdpbmU6e2NvdW50OjIsZHJ5OjMwLGFiOjB9LGFwcHJvYWNoOntnbGlkZTo2LGFvYTo0LGZsYXJlOiEwLGFlcm9icmFrZTohMSx4d2luZDoyMH0saGFuZGxpbmc6e3dvYjouOCxmcmVxOi43fSxnZWFySDoxLjM1LGdlYXJMaW1pdDozLjUsaG9vazohMSx2dG9sOntob3Zlck1heDo2MjAwLHZhcHA6NDB9LG1vZGVsOntmdXM6e3N0OmZ0KFtbMCwtNV0sWy4zLC01XSxbLjcsLTMuNV0sWzEsLTFdLFsxLDEuNV0sWy43NSwzLjVdLFsuMyw0LjddLFswLDUuMV1dLDEpfSx3aW5nOntwdHM6W1suNiwxXSxbNCwuNF0sWzQsLTEuNF0sWy42LC0xLjhdXSx5Oi4xLHRoOi4xNSxkaWg6MH0sc3RhYjp7cHRzOltbLjQsLTMuNl0sWzEuOCwtNC41XSxbMS44LC01XSxbLjMsLTQuOF1dLHk6LjMsdGg6LjEsZGloOjB9LGZpbnM6W3t4OjAseTouNixjYW50OjAsdGg6LjEscHRzOltbMCwtM10sWzEuOCwtNC42XSxbMS44LC01XSxbMCwtNV1dfV0sZW5naW5lczpbe3g6NCx5Oi4zNSx6Oi0uNCxyOi41LGxlbjoxLjV9XSxyb3RvcnM6W3t4OjQseToxLjMsejotLjQscjoxLjd9XSxnZWFyOltbMCwyLjddLFsxLjQsLTEuMzVdXSxjYW5vcHk6e3k6LjUsejoyLjc1LHI6LjYyLGg6Ljc1LGxmOjEuNDUsbGE6MS41LHBmOjEuODUscGE6MS44fSxjb2NrcGl0Ont4OjAseTouOTgsejoyLjgsbGF5b3V0OiJ3YXNwIixodWQ6IiM3ZGZmYjAifSxsaXZlcnk6e2Jhc2U6IiNhMzlhODIiLHBhdGNoZXM6WyIjOTM4YTczIiwiI2IyYTk5MCJdLHRleHQ6IldBU1AiLHRhZzoiVi0yIn19fTtmdW5jdGlvbiBRKHQscyl7Y29uc3QgZT10LmZ1cy5zdDtpZihzPD1lWzBdWzBdfHxzPj1lW2UubGVuZ3RoLTFdWzBdKXJldHVybntodzowLGhoOjAseWM6MCxuOjJ9O2ZvcihsZXQgYz0xO2M8ZS5sZW5ndGg7YysrKWlmKHM8PWVbY11bMF0pe2NvbnN0IG49ZVtjLTFdLE09ZVtjXSx4PShzLW5bMF0pLyhNWzBdLW5bMF18fDEpLHI9eCp4KigzLTIqeCksaz0oRix6KT0+bltGXSsoTVtGXS1uW0ZdKSp6O3JldHVybntodzprKDEseCksaGg6aygyLHgpLHljOmsoMyxyKSxuOmsoNCx4KX19cmV0dXJue2h3OjAsaGg6MCx5YzowLG46Mn19ZnVuY3Rpb24gRnQodCxzLGUpe3JldHVybiB0Lmh3PD0wfHx0LmhoPD0wPzk6KE1hdGguYWJzKHMvdC5odykqKnQubitNYXRoLmFicygoZS10LnljKS90LmhoKSoqdC5uKSoqKDEvdC5uKX1jb25zdCBPdD10PT50LnkrTWF0aC5tYXgoLi4udC5wdHMubWFwKHM9PnNbMF0pKSpNYXRoLmNvcyh0LmNhbnQqTWF0aC5QSS8xODApO2Z1bmN0aW9uIGp0KHQpe2NvbnN0IHM9dC5tb2RlbCxlPXMuZnVzLnN0Lm1hcChuPT5uWzBdKTt0LnowPU1hdGgubWluKC4uLmUpLHQuejE9TWF0aC5tYXgoLi4uZSksdC5sZW5ndGg9dC56MS10LnowO2NvbnN0IGM9TWF0aC5tYXgoLi4ucy53aW5nLnB0cy5tYXAobj0+blswXSkpKyhzLnRpcFJhaWxzfHwwKTtyZXR1cm4gdC5zcGFuPTIqTWF0aC5tYXgoYywuLi5zLnN0YWIucHRzLm1hcChuPT5uWzBdKSwuLi4ocy5yb3RvcnN8fFtdKS5tYXAobj0+bi54K24ucikpLHQudGFpbEg9dC5nZWFySCtNYXRoLm1heCguLi5zLmZpbnMubWFwKE90KSksdC5nZWFyVHJhY2s9MipNYXRoLm1heCgwLC4uLnMuZ2Vhci5tYXAobj0+blswXSkpLHQudnRvbENhcGFibGU9ISF0LnZ0b2wsdH1jb25zdCBEdD1bSXQsUnQsV3QsTnQsRXQsR3QsVnQsQnRdLm1hcChqdCksVXQ9T2JqZWN0LmZyb21FbnRyaWVzKER0Lm1hcCh0PT5bdC5pZCx0XSkpLHV0PTEuNCxDdD0xMDA0LjUsWXQ9Mjg3LjA1LGF0PU1hdGguUEkvMTgwLEx0PXQ9Pi4yOTY5Kk1hdGguc3FydChNYXRoLm1heCgwLHQpKS0uMTI2KnQtLjM1MTYqdCp0Ky4yODQzKnQqKjMtLjEwMzYqdCoqNCx5dD10PT42LjEwOTQqTWF0aC5leHAoMTcuNjI1KnQvKHQrMjQzLjA0KSk7ZnVuY3Rpb24gX3QodCxzKXtjb25zdCBlPXMuVGMrMjczLjE1LGM9ZStzLlYqcy5WLygyKkN0KSxuPU1hdGgubWF4KDE1MCxjLXQqdC8oMipDdCkpLE09TWF0aC5wb3cobi9lLHV0Lyh1dC0xKSkseD1zLlJILzEwMCp5dChzLlRjKSpNLHI9bi0yNzMuMTU7cmV0dXJue1Q6cixwcjpNLHJoOngveXQociksTTp0L01hdGguc3FydCh1dCpZdCpuKX19Y29uc3QgSnQ9dD0+dDw9Mj8yKyhNYXRoLlBJLTIpKk1hdGgubWluKDEsTWF0aC5tYXgoMCx0LTEpKTpNYXRoLlBJKyg0LU1hdGguUEkpKigxLTIvdCksS3Q9KHQscyxlLGMpPT4oY1swXT1NYXRoLnNpbigxLjMqcysyLjEqZSkrLjUqTWF0aC5zaW4oMy43KmUrMS4xKnQpLGNbMV09TWF0aC5zaW4oMS43KmUrMi45KnQpKy41Kk1hdGguc2luKDIuMyp0KzMuMSpzKSxjWzJdPU1hdGguc2luKDIuMyp0KzEuOSpzKSsuNSpNYXRoLnNpbigzLjMqcysxLjcqZSksYyk7ZnVuY3Rpb24gSyh0LHMpe2NvbnN0IGU9KHRbMV1bMF0rdFsyXVswXSkvMixjPXRbMF1bMF07aWYoczxjLS4wNXx8cz5lKXJldHVybiBudWxsO2NvbnN0IG49TWF0aC5tYXgoMCwocy1jKS8oZS1jfHwxKSk7cmV0dXJue3U6bixsZTp0WzBdWzFdKyh0WzFdWzFdLXRbMF1bMV0pKm4sdGU6dFszXVsxXSsodFsyXVsxXS10WzNdWzFdKSpufX1mdW5jdGlvbiBYdCh0LHtWOnMsYWxwaGFEZWc6ZSxiZXRhRGVnOmM9MH0pe2NvbnN0IG49dC5tb2RlbCxNPWUqYXQseD1jKmF0LHI9dC5zcGFuLzExLjIsaz1NYXRoLnNpbih4KSxGPU1hdGguc2luKE0pKk1hdGguY29zKHgpLHo9LU1hdGguY29zKE0pKk1hdGguY29zKHgpLEk9W3MqayxzKkYscyp6XSxDPXQuejAsTD10LnoxLE49NDAsUD1bXSxBPWE9Pntjb25zdCBvPVEobixhKTtyZXR1cm4gby5odypvLmhoKkp0KG8ubil9O2ZvcihsZXQgYT0wO2E8TjthKyspe2NvbnN0IG89TC0oTC1DKSphL04seT1MLShMLUMpKihhKzEpL04sdT0obyt5KS8yLGw9UShuLHUpLG09TWF0aC5tYXgobC5odyxsLmhoKTtQLnB1c2goW2wueWMsdSxzKk1hdGguY29zKE0pKihBKHkpLUEobykpLyg0Kk1hdGguUEkpLCguNSptKy4yNSkqKjJdKX1mb3IoY29uc3QgYSBvZiBuLmVuZ2luZXN8fFtdKWZvcihjb25zdCBvIG9mIGEueD9bMSwtMV06WzFdKXtjb25zdCB5PXMqTWF0aC5QSSphLnIqYS5yKi42Lyg0Kk1hdGguUEkpO1AucHVzaChbYS55LGEueithLmxlbi8yLHksKGEuciouNikqKjIsbyphLnhdLFthLnksYS56LWEubGVuLzIsLXksKGEuciouNikqKjIsbyphLnhdKX1jb25zdCBpPW4ud2luZy5wdHMsZz0oaVsxXVswXStpWzJdWzBdKS8yLGY9aVswXVswXSxwPW4ud2luZy55LHc9MipnLEU9TWF0aC50YW4oKG4ud2luZy5kaWh8fDApKmF0KSx2PWlbMF1bMV0taVszXVsxXSxEPWlbMV1bMV0taVsyXVsxXSxxPXcqdy90LmFlcm8uUyxWPXQuYWVyby5zdGFsbCxodD1WLTgsaj1NYXRoLm1heCgwLE1hdGgubWluKDEsKGUtaHQpLzEyKSksb3Q9MipNYXRoLlBJKnEvKHErMik7bGV0IEI9b3QqKE0rLjAzNSk7ZT5WJiYoQj1vdCooViphdCsuMDM1KSooMS0uNDUqTWF0aC5taW4oMSwoZS1WKS8xNSkpKTtjb25zdCBpdD0yKnMqdC5hZXJvLlMqQi8oTWF0aC5QSSp3KSxaPWE9PnArTWF0aC5hYnMoYSkqRSwkPWE9Pntjb25zdCBvPUsoaSxNYXRoLm1heChmLE1hdGguYWJzKGEpKSl8fEsoaSxmKTtyZXR1cm4gby5sZSsuMjUqKG8udGUtby5sZSl9LFN0PS4xNSooditEKS8yLG50PTIwLGN0PVtdLHJ0PTgqdyxldD1bayxGLHpdLHMxPShhLG8seSx1KT0+Y3QucHVzaChbYSxvLHksYStldFswXSpydCxvK2V0WzFdKnJ0LHkrZXRbMl0qcnQsdSxTdF0pLHB0PUFycmF5LmZyb20oe2xlbmd0aDpudH0sKGEsbyk9Pntjb25zdCB5PS13LzIrdyoobysuNSkvbnQ7cmV0dXJuIGl0Kk1hdGguc3FydChNYXRoLm1heCgwLDEtKDIqeS93KSoqMikpfSk7Zm9yKGxldCBhPTA7YTw9bnQ7YSsrKXtjb25zdCBvPS13LzIrdyphL250LHk9WihvKSx1PSQobyksbD0oYT4wP3B0W2EtMV06MCktKGE8bnQ/cHRbYV06MCk7aWYoYTxudCl7Y29uc3QgbT0tdy8yK3cqKGErMSkvbnQ7Y3QucHVzaChbbyx5LHUsbSxaKG0pLCQobSkscHRbYV0sU3RdKX1zMShvLHksdSxsKX1jb25zdCB2dD1bXTtpZihuLmxleCYmZT4zKXtjb25zdCBhPW4ubGV4LnB0cyxvPWFbMF1bMV0tYVszXVsxXSx5PU1hdGgubWF4KDAsTWF0aC5taW4oMSwoZS0oVi00KSkvOCkpLHU9cypvKi4zNSpNYXRoLnNpbihNKSooMS0uNyp5KTtmb3IoY29uc3QgbCBvZlsxLC0xXSl7Y29uc3QgbT1sKmFbMF1bMF0sVD1uLmxleC55Ky4wNSxPPWFbMF1bMV0sUj1sKihmKy4zNSooZy1mKSksaD1wKy4zNSpyKy4wMiplKnIsYj0kKFIpLS42KnYsSD1sKnU7Y3QucHVzaChbbSxULE8sUixoLGIsSCwuMjUqcl0pLGN0LnB1c2goW1IsaCxiLFIrZXRbMF0qcnQsaCtldFsxXSpydCxiK2V0WzJdKnJ0LEgsLjMqcl0pLHZ0LnB1c2goe2E6W20sVCxPXSxiOltSLGgsYl0sYnVyc3Q6eX0pfX1sZXQgVHQ9MTtjb25zdCBsdD1bMCwwLDBdLGR0PShhLG8seSx1KT0+e2xldCBsPUlbMF0sbT1JWzFdLFQ9SVsyXTtmb3IoY29uc3QgZCBvZiBQKXtjb25zdCBTPWEtKGRbNF18fDApLEc9by1kWzBdLF89eS1kWzFdLEo9UypTK0cqRytfKl8rZFszXSxZPWRbMl0vKEoqTWF0aC5zcXJ0KEopKTtsKz1ZKlMsbSs9WSpHLFQrPVkqX31mb3IoY29uc3QgZCBvZiBjdCl7Y29uc3QgUz1hLWRbMF0sRz1vLWRbMV0sXz15LWRbMl0sSj1hLWRbM10sWT1vLWRbNF0sc3Q9eS1kWzVdLFg9ZFszXS1kWzBdLHR0PWRbNF0tZFsxXSxtdD1kWzVdLWRbMl0sTXQ9RypzdC1fKlksYnQ9XypKLVMqc3Qsd3Q9UypZLUcqSixyMT1YKlgrdHQqdHQrbXQqbXQsaDE9TXQqTXQrYnQqYnQrd3Qqd3QrZFs3XSpkWzddKnIxLGt0PU1hdGguc3FydChTKlMrRypHK18qXykrMWUtOSx6dD1NYXRoLnNxcnQoSipKK1kqWStzdCpzdCkrMWUtOSxpMT1YKihTL2t0LUovenQpK3R0KihHL2t0LVkvenQpK210KihfL2t0LXN0L3p0KSxBdD1UdCpkWzZdLyg0Kk1hdGguUEkpKmkxL2gxO2wrPUF0Kk10LG0rPUF0KmJ0LFQrPUF0Knd0fWNvbnN0IE89TWF0aC5hYnMoYSksUj1LKGksTyk7bGV0IGg9MCxiPTA7aWYoUil7Y29uc3QgZD0oUi5sZS15KS8oUi5sZS1SLnRlKSxTPW8tWihhKTtpZihqPjAmJlM+MCYmUzwxLjgqciooLjUraikmJmQ+MS1qKjEuMDUpe2NvbnN0IEc9KDEtUy8oMS44KnIqKC41K2opKSkqTWF0aC5taW4oMSwoZC0oMS1qKjEuMDUpKSo0KTtiPS42NSpqKkcsaD0uMzUqaipHfWQ+MSYmTWF0aC5hYnMoUyk8MS42KnImJihoPU1hdGgubWF4KGgsKC4wNSsuMypqKSpNYXRoLmV4cCgtKFIudGUteSkvKDYqcikpKigxLU1hdGguYWJzKFMpLygxLjYqcikpKSl9aWYoeTxDKzEuNSYmeT5DLTEwKnIpe2NvbnN0IGQ9UShuLEMrLjAxKSxTPU1hdGguaHlwb3QoYS8oZC5odysuNSksKG8tZC55YykvKGQuaGgrLjUpKTtTPDEuNCYmKGg9TWF0aC5tYXgoaCwuMDgqKDEtUy8xLjQpKk1hdGguZXhwKCh5LUMpLyg1KnIpKSkpfWImJihsKj0xLWIsbSo9MS1iLFQqPTEtYiksaCYmKEt0KGEqMS43L3IsbyoxLjcvcix5KjEuNy9yLGx0KSxsKz1oKnMqbHRbMF0sbSs9aCpzKmx0WzFdLFQrPWgqcypsdFsyXSouNSk7bGV0IEg9TWF0aC5zcXJ0KGwqbCttKm0rVCpUKTtjb25zdCBXPTEuNypzO2lmKEg+Vyl7Y29uc3QgZD1XL0g7bCo9ZCxtKj1kLFQqPWQsSD1XfXJldHVybiB1WzBdPWwsdVsxXT1tLHVbMl09VCxIfSxxdD1be3B0czppLHRoOm4ud2luZy50aCx5MDpwLGRpaDpFfSwuLi5uLmxleD9be3B0czpuLmxleC5wdHMsdGg6bi5sZXgudGgrLjA1LHkwOm4ubGV4LnksZGloOjB9XTpbXSx7cHRzOm4uc3RhYi5wdHMsdGg6bi5zdGFiLnRoLHkwOm4uc3RhYi55LGRpaDpNYXRoLnRhbigobi5zdGFiLmRpaHx8MCkqYXQpfV0sUHQ9bi5maW5zLm1hcChhPT57Y29uc3Qgbz1hLmNhbnQqYXQseT1hLng8MD8tMToxLHU9TWF0aC5zaW4obykqeSxsPU1hdGguY29zKG8pO3JldHVybnsuLi5hLHV4OnUsdXk6bCxueDpsLG55Oi11fX0pLFU9LjA1LGd0PShhLG8seSx1KT0+e2NvbnN0IGw9SyhhLnB0cyxNYXRoLmFicyhvKSk7aWYoIWx8fHU+bC5sZSsuMDJ8fHU8bC50ZS0uMDIpcmV0dXJuIG51bGw7Y29uc3QgbT0obC5sZS11KS8obC5sZS1sLnRlKSxUPWEudGgqLjUqTHQobSkvLjEqKDEtLjU1KmwudSk7cmV0dXJue2R5OnktKGEueTArTWF0aC5hYnMobykqYS5kaWgpLHl0OlR9fSx4dD0oYSxvLHksdSk9Pntjb25zdCBsPW8tYS54LG09eS1hLnksVD1sKmEudXgrbSphLnV5O2lmKFQ8LS4wMilyZXR1cm4gbnVsbDtjb25zdCBPPUsoYS5wdHMsVCk7aWYoIU98fHU+Ty5sZSsuMDJ8fHU8Ty50ZS0uMDIpcmV0dXJuIG51bGw7Y29uc3QgUj0oTy5sZS11KS8oTy5sZS1PLnRlKSxoPWEudGgqLjUqTHQoUikvLjEqKDEtLjQqTy51KTtyZXR1cm57aDpULGRuOmwqYS5ueCttKmEubnkseXQ6aH19LG8xPShhLG8pPT57Zm9yKGxldCB5PTA7eTwzO3krKyl7aWYoYVsyXT5DJiZhWzJdPEwpe2NvbnN0IGg9UShuLGFbMl0pLGI9RnQoey4uLmgsaHc6aC5odytVLGhoOmguaGgrVX0sYVswXSxhWzFdKTtiPDEmJihiPDFlLTY/YVsxXT1oLnljK2guaGgrVTooYVswXS89YixhWzFdPWgueWMrKGFbMV0taC55YykvYikpfWZvcihjb25zdCBoIG9mIHF0KXtjb25zdCBiPWd0KGgsYVswXSxhWzFdLGFbMl0pO2lmKCFiKWNvbnRpbnVlO2NvbnN0IEg9bz9ndChoLG9bMF0sb1sxXSxvWzJdKTpudWxsLFc9SD9NYXRoLnNpZ24oSC5keSl8fDE6TWF0aC5zaWduKGIuZHkpfHwxLGQ9Yi55dCtVOyhNYXRoLmFicyhiLmR5KTxkfHxNYXRoLnNpZ24oYi5keSkhPT1XKSYmKGFbMV09aC55MCtNYXRoLmFicyhhWzBdKSpoLmRpaCtXKmQpfWZvcihjb25zdCBoIG9mIFB0KXtjb25zdCBiPXh0KGgsYVswXSxhWzFdLGFbMl0pO2lmKCFiKWNvbnRpbnVlO2NvbnN0IEg9bz94dChoLG9bMF0sb1sxXSxvWzJdKTpudWxsLFc9SD9NYXRoLnNpZ24oSC5kbil8fDE6TWF0aC5zaWduKGIuZG4pfHwxLGQ9Yi55dCtVO2lmKE1hdGguYWJzKGIuZG4pPGR8fE1hdGguc2lnbihiLmRuKSE9PVcpe2NvbnN0IFM9VypkO2FbMF09aC54K2IuaCpoLnV4K1MqaC5ueCxhWzFdPWgueStiLmgqaC51eStTKmgubnl9fWZvcihjb25zdCBoIG9mIG4uaW50YWtlc3x8W10pe2NvbnN0IGI9YVswXS1oLngsSD1hWzFdLWgueSxXPWgudy8yK1UsZD1oLmgvMitVO2lmKGFbMl08aC56JiZhWzJdPmguei1oLmxlbiYmTWF0aC5hYnMoYik8VyYmTWF0aC5hYnMoSCk8ZCl7Y29uc3QgUz1RKG4sYVsyXSkueWMsRz1oLngsXz1oLnktUyxKPVtbMSwwLFctYl0sWy0xLDAsVytiXSxbMCwxLGQtSF0sWzAsLTEsZCtIXV0uZmlsdGVyKChbWCx0dF0pPT5YKkcrdHQqXz49LTFlLTZ8fE1hdGguYWJzKEcpPC4wNSYmWCE9PTApLFtZLHN0XT1KLnJlZHVjZSgoWCx0dCk9PnR0WzJdPFhbMl0/dHQ6WCk7WT9hWzBdPWgueCtZKlc6YVsxXT1oLnkrc3QqZH19Y29uc3QgdT1uLmNhbm9weSxsPXU/YVsyXT51Lno/dS5sZjp1LmxhOjEsbT11P2FbMF0vKHUucitVKTo5LFQ9dT8oYVsxXS11LnkpLyh1LmgrVSk6OSxPPXU/KGFbMl0tdS56KS8obCtVKTo5LFI9TWF0aC5oeXBvdChtLFQsTyk7dSYmUjwxJiZUPi0uMiYmKGFbMF0vPVIsYVsxXT11LnkrKGFbMV0tdS55KS9SLGFbMl09dS56KyhhWzJdLXUueikvUik7Zm9yKGNvbnN0IGggb2Ygbi5lbmdpbmVzfHxbXSlmb3IoY29uc3QgYiBvZiBoLng9PT0wP1sxXTpbMSwtMV0pe2lmKE1hdGguYWJzKGFbMl0taC56KT5oLmxlbi8yKWNvbnRpbnVlO2NvbnN0IEg9YVswXS1iKmgueCxXPWFbMV0taC55LGQ9TWF0aC5oeXBvdChILFcpLFM9aC5yK1U7ZDxTJiYoZDwxZS02P2FbMV09aC55K1M6KGFbMF09YipoLngrSC9kKlMsYVsxXT1oLnkrVy9kKlMpKX19Zm9yKGxldCB5PTA7eTw0MCYmSHQoYVswXSxhWzFdLGFbMl0pO3krKyl7Y29uc3QgdT1hWzJdPkMmJmFbMl08TD9RKG4sYVsyXSkueWM6MCxsPWFbMF0sbT1hWzFdLXUsVD1NYXRoLmh5cG90KGwsbSl8fDE7YVswXSs9bC9UKi4wNSxhWzFdKz1tL1QqLjA1KyhUPC4wMT8uMDU6MCl9fSxIdD0oYSxvLHkpPT57aWYoeT5DJiZ5PEwmJkZ0KFEobix5KSxhLG8pPDEpcmV0dXJuITA7Zm9yKGNvbnN0IGwgb2YgcXQpe2NvbnN0IG09Z3QobCxhLG8seSk7aWYobSYmTWF0aC5hYnMobS5keSk8bS55dClyZXR1cm4hMH1mb3IoY29uc3QgbCBvZiBQdCl7Y29uc3QgbT14dChsLGEsbyx5KTtpZihtJiZNYXRoLmFicyhtLmRuKTxtLnl0KXJldHVybiEwfWZvcihjb25zdCBsIG9mIG4uaW50YWtlc3x8W10paWYoeTxsLnomJnk+bC56LWwubGVuJiZNYXRoLmFicyhhLWwueCk8bC53LzImJk1hdGguYWJzKG8tbC55KTxsLmgvMilyZXR1cm4hMDtjb25zdCB1PW4uY2Fub3B5O2lmKHUmJm8tdS55Pi0uMioodS5oK1UpJiZNYXRoLmh5cG90KGEvdS5yLChvLXUueSkvdS5oLCh5LXUueikvKHk+dS56P3UubGY6dS5sYSkpPDEpcmV0dXJuITA7Zm9yKGNvbnN0IGwgb2Ygbi5lbmdpbmVzfHxbXSlmb3IoY29uc3QgbSBvZiBsLng9PT0wP1sxXTpbMSwtMV0paWYoTWF0aC5hYnMoeS1sLnopPGwubGVuLzImJk1hdGguaHlwb3QoYS1tKmwueCxvLWwueSk8bC5yKXJldHVybiEwO3JldHVybiExfTt7Y29uc3QgYT1bMCwwLDBdLG89dyouMyx5PSQobyk7ZHQobyxaKG8pKy44KnIseSxhKTxkdChvLFoobyktLjgqcix5LGEpJiYoVHQ9LTEpfXJldHVybnt0eXBlOnQsVjpzLGFsOk0sYmU6eCxrOnIsejA6Qyx6MTpMLHRpcDpnLHl3OnAseUF0OlosenE6JCxDTDpCLEcwOml0LHN0YWxsOmosbGV4Vjp2dCx1ZDpldCx2ZWw6ZHQsc29saWQ6bzEsaXNTb2xpZDpIdH19ZnVuY3Rpb24gUXQodCxzLGUpe2NvbnN0IGM9dC50eXBlLm1vZGVsLG49dC5rLE09W10seD0xLjYqbixyPShpLGcsZixwKT0+TS5wdXNoKFtpLGcsZixwXSksaz10LnoxLEY9Yy5mdXMuc3QucmVkdWNlKChpLGcpPT5nWzFdPmlbMV0/ZzppKSx6PU1hdGgubWF4KEZbMV0sRlsyXSksST1RKGMsay0uMykueWM7Zm9yKGxldCBpPTA7aTwxMjtpKyspZm9yKGxldCBnPTA7ZzwyNjtnKyspe2NvbnN0IGY9eiooLjEyKzEuMTUqKChpK2UoKSkvMTIpKiouOSkscD0oZytlKCkqLjUpLzI2KjIqTWF0aC5QSTtyKGYqTWF0aC5zaW4ocCkqKEZbMV0veikqMS4wNSxJK2YqTWF0aC5jb3MocCkqKEZbMl0veikqMS4wNSxrK3gsMSl9Y29uc3QgQz1jLndpbmcucHRzLEw9KENbMV1bMF0rQ1syXVswXSkvMixOPVstLjUsLS4yMiwtLjA4LC4wOCwuMjIsLjUsLjldO2Zvcihjb25zdCBpIG9mWzEsLTFdKWZvcihsZXQgZz0wO2c8MjQ7ZysrKXtjb25zdCBmPUNbMF1bMF0rKEwtQ1swXVswXSkqKChnKy41KyhlKCktLjUpKi42KS8yNCkscD1LKEMsZiksdz10LnlBdChmKTtmb3IoY29uc3QgRSBvZiBOKXIoaSpmLHcrRSpuLHAubGUreCouNywyKX1pZihjLmxleClmb3IoY29uc3QgaSBvZlsxLC0xXSlmb3IobGV0IGc9MDtnPDI0O2crKyl7Y29uc3QgZj1jLmxleC5wdHMscD1mWzBdWzFdLShmWzBdWzFdLWZbM11bMV0pKihnKy41KS8yNCx3PU1hdGgubWluKDEsKGZbMF1bMV0tcCkvKGZbMF1bMV0tZlsxXVsxXSkpLEU9ZlswXVswXSsoZlsxXVswXS1mWzBdWzBdKSp3Ky4xMjtyKGkqRSxjLmxleC55Ky4xK2clMyouMTUqbixwKy4zLDMpfWZvcihjb25zdCBpIG9mWzEsLTFdKXtjb25zdCBnPUsoQyxMKi45OCk7Zm9yKGxldCBmPTA7Zjw1MDtmKyspe2NvbnN0IHA9Zi81MCoyKk1hdGguUEksdz0oLjEyKy41KmUoKSkqbjtyKGkqKEwqLjk3K3cqTWF0aC5jb3MocCkpLHQueUF0KEwpK3cqTWF0aC5zaW4ocCksZy5sZSt4Ki41LDQpfX1mb3IoY29uc3QgaSBvZiBjLmZpbnMpe2NvbnN0IGc9aS5jYW50KmF0LGY9aS54PDA/LTE6MSxwPU1hdGgubWF4KC4uLmkucHRzLm1hcCh3PT53WzBdKSk7Zm9yKGxldCB3PTA7dzw5O3crKylmb3IoY29uc3QgRSBvZlstLjQ1LC0uMTUsLjE1LC40NV0pe2NvbnN0IHY9cCoodysuNSkvOSxEPUsoaS5wdHMsdik7cihpLngrdipNYXRoLnNpbihnKSpmK0UqbipNYXRoLmNvcyhnKSxpLnkrdipNYXRoLmNvcyhnKS1FKm4qTWF0aC5zaW4oZykqZixELmxlK3gqLjUsNSl9fWNvbnN0IFA9Yy5zdGFiLnB0cyxBPShQWzFdWzBdK1BbMl1bMF0pLzI7Zm9yKGNvbnN0IGkgb2ZbMSwtMV0pZm9yKGxldCBnPTA7ZzwxMDtnKyspe2NvbnN0IGY9UFswXVswXSsoQS1QWzBdWzBdKSooZysuNSkvMTAscD1LKFAsZik7Zm9yKGNvbnN0IHcgb2ZbLS4zLC0uMSwuMSwuM10pcihpKmYsYy5zdGFiLnkrdypuLHAubGUreCouNSw2KX1mb3IoY29uc3QgaSBvZiBjLmVuZ2luZXN8fFtdKWZvcihjb25zdCBnIG9mIGkueD9bMSwtMV06WzFdKWZvcihsZXQgZj0wO2Y8MTg7ZisrKXtjb25zdCBwPWYvMTgqMipNYXRoLlBJLHc9aS5yKjEuMjU7cihnKmkueCt3Kk1hdGguY29zKHApLGkueSt3Kk1hdGguc2luKHApLGkueitpLmxlbi8yK3gqLjUsNyl9aWYoTS5sZW5ndGg+PXMpe2NvbnN0IGk9TS5sZW5ndGgvcztyZXR1cm4gQXJyYXkuZnJvbSh7bGVuZ3RoOnN9LChnLGYpPT5NW01hdGguZmxvb3IoZippKV0pfWZvcig7TS5sZW5ndGg8czspe2NvbnN0IGk9TVtNYXRoLmZsb29yKGUoKSpNLmxlbmd0aCldO00ucHVzaChbaVswXSsoZSgpLS41KSouMypuLGlbMV0rKGUoKS0uNSkqLjMqbixpWzJdLGlbM11dKX1yZXR1cm4gTX1mdW5jdGlvbiBadCh0LHtuOnM9MTIwMCxzZWVkOmU9M309e30pe2xldCBjPWU7Y29uc3Qgbj0oKT0+KGM9YyoxNjgwNyUyMTQ3NDgzNjQ3KS8yMTQ3NDgzNjQ3LHtrOk0sVjp4fT10LHI9LjIqTSxrPTM0MCxGPVtdLHo9WzAsMCwwXSxJPVswLDAsMF0sQz1bMCwwLDBdO2xldCBMPTAsTj0xZTk7Zm9yKGNvbnN0IFAgb2YgUXQodCxzLG4pKXtjb25zdCBBPVtQWzBdLFBbMV0sUFsyXV07dC5zb2xpZChBLG51bGwpO2NvbnN0IGk9bmV3IEZsb2F0MzJBcnJheShrKjMpLGc9bmV3IEZsb2F0MzJBcnJheShrKSxmPW5ldyBGbG9hdDMyQXJyYXkoayk7bGV0IHA9MCx3PW4oKSouMDE7Y29uc3QgRT1xPT57aVtwKjNdPUFbMF0saVtwKjMrMV09QVsxXSxpW3AqMysyXT1BWzJdLGdbcF09cSxmW3BdPXcscCsrfTtsZXQgdj10LnZlbChBWzBdLEFbMV0sQVsyXSx6KTtFKHYpO2NvbnN0IEQ9dC56MC0oUFszXT09PTN8fFBbM109PT00PzEyOjQpKk07Zm9yKDtwPGsmJkFbMl0+RCYmdj4uMDAxOyl7Q1swXT1BWzBdLENbMV09QVsxXSxDWzJdPUFbMl07Y29uc3QgcT1bQVswXSt6WzBdL3Yqci8yLEFbMV0relsxXS92KnIvMixBWzJdK3pbMl0vdipyLzJdO3Quc29saWQocSxDKTtjb25zdCBWPXQudmVsKHFbMF0scVsxXSxxWzJdLEkpO0FbMF0rPUlbMF0vVipyLEFbMV0rPUlbMV0vVipyLEFbMl0rPUlbMl0vVipyLHQuc29saWQoQSxDKSx3Kz1yL01hdGgubWF4KFYsLjA1KngpLHY9dC52ZWwoQVswXSxBWzFdLEFbMl0seiksRSh2KSx2PkwmJihMPXYpLHY8TiYmKE49dil9Ri5wdXNoKHtuOnAscDppLnN1YmFycmF5KDAscCozKSxzOmcuc3ViYXJyYXkoMCxwKSx0YXU6Zi5zdWJhcnJheSgwLHApLGc6UFszXX0pfXJldHVybntsaW5lczpGLHZtYXg6TCx2bWluOk4sVjp4fX1mdW5jdGlvbiAkdCh0LHMse254OmU9NTYsbnk6Yz0yOCxuejpuPTgwLG1heFB0czpNPTRlNCxzZWVkOng9NX09e30pe2xldCByPXg7Y29uc3Qgaz0oKT0+KHI9cioxNjgwNyUyMTQ3NDgzNjQ3KS8yMTQ3NDgzNjQ3LHtrOkZ9PXQsej10LnRpcCouNzUsST10Lnl3LTIqRixDPXQueXcrNCpGLEw9dC56MC0zKkYsTj10LnoxKzIqRixQPTIqei9lLEE9KEMtSSkvYyxpPShOLUwpL24sZz1bMCwwLDBdLGY9W10scD17dm1heDowLHBtaW46MSxUbWluOjFlOSxyaG1heDowLE1tYXg6MCxjZWxsczowLGNsb3VkOjAsY2VsbFNpemU6TWF0aC5tYXgoUCxBLGkpLGRldzowfTtmb3IobGV0IHY9MDt2PGU7disrKWZvcihsZXQgRD0wO0Q8YztEKyspZm9yKGxldCBxPTA7cTxuO3ErKyl7Y29uc3QgVj0teisodisuNSkqUCxodD1JKyhEKy41KSpBLGo9TCsocSsuNSkqaTtpZih0LmlzU29saWQoVixodCxqKSljb250aW51ZTtjb25zdCBvdD10LnZlbChWLGh0LGosZyksQj1fdChvdCxzKTtpZihwLmNlbGxzKyssb3Q+cC52bWF4JiYocC52bWF4PW90KSxCLnByPHAucG1pbiYmKHAucG1pbj1CLnByKSxCLlQ8cC5UbWluJiYocC5UbWluPUIuVCksQi5yaD5wLnJobWF4JiYocC5yaG1heD1CLnJoKSxCLk0+cC5NbWF4JiYocC5NbWF4PUIuTSksQi5yaD4xKXtwLmNsb3VkKys7Y29uc3QgaXQ9TWF0aC5taW4oMSwoQi5yaC0xKSoxLjIpLFo9TWF0aC5jZWlsKGl0KjMpO2ZvcihsZXQgJD0wOyQ8WjskKyspZi5wdXNoKFYrKGsoKS0uNSkqUCxodCsoaygpLS41KSpBLGorKGsoKS0uNSkqaSxpdCouOSl9fWlmKGYubGVuZ3RoPk0qNCl7Y29uc3Qgdj1NKjQvZi5sZW5ndGgsRD1bXTtmb3IobGV0IHE9MDtxPGYubGVuZ3RoO3ErPTQpaygpPHYmJkQucHVzaChmW3FdLGZbcSsxXSxmW3ErMl0sZltxKzNdKTtmLmxlbmd0aD0wO2Zvcihjb25zdCBxIG9mIEQpZi5wdXNoKHEpfWNvbnN0IHc9cy5SSC8xMDAqeXQocy5UYyksRT1NYXRoLmxvZyh3LzYuMTA5NCk7cmV0dXJuIHAuZGV3PTI0My4wNCpFLygxNy42MjUtRSkse3BvaW50czpuZXcgRmxvYXQzMkFycmF5KGYpLHN0YXRzOnB9fWZ1bmN0aW9uIHQxKHQscyxlKXtjb25zdCBjPXMubGVuZ3RoLzMsbj1uZXcgRmxvYXQzMkFycmF5KGMpLE09WzAsMCwwXSx4PS4xMip0Lms7Zm9yKGxldCByPTA7cjxjO3IrKyl7bGV0IGs9c1tyKjNdK2VbciozXSp4LEY9c1tyKjMrMV0rZVtyKjMrMV0qeCx6PXNbciozKzJdK2VbciozKzJdKng7dC5pc1NvbGlkKGssRix6KSYmKGsrPWVbciozXSp4KjIsRis9ZVtyKjMrMV0qeCoyLHorPWVbciozKzJdKngqMiksbltyXT10LnZlbChrLEYseixNKS90LlZ9cmV0dXJuIG59ZnVuY3Rpb24gYTEodCxzLGU9MTI4KXtjb25zdCBjPS41KnQudHlwZS5zcGFuLG49dC55dyxNPW5ldyBGbG9hdDMyQXJyYXkoZSplKSx4PVswLDAsMF07Zm9yKGxldCByPTA7cjxlO3IrKylmb3IobGV0IGs9MDtrPGU7aysrKXtjb25zdCBGPS1jKzIqYyooaysuNSkvZSx6PW4tYysyKmMqKHIrLjUpL2U7TVtyKmUra109dC5pc1NvbGlkKEYseixzKT8tMTp0LnZlbChGLHoscyx4KS90LlZ9cmV0dXJue3JlczplLGhhbGY6YyxjeTpuLHo6cyxkYXRhOk19fWZ1bmN0aW9uIG4xKHQpe3ZhciBDO2NvbnN0IHM9VXRbdC50eXBlXSxlPVh0KHMse1Y6dC5WLGFscGhhRGVnOnQuYWxwaGEsYmV0YURlZzp0LmJldGF8fDB9KSxjPVp0KGUse246dC5ufHwxMjAwfSksbj1jLmxpbmVzLnJlZHVjZSgoTCxOKT0+TCtOLm4sMCksTT1uZXcgRmxvYXQzMkFycmF5KG4qMykseD1uZXcgRmxvYXQzMkFycmF5KG4pLHI9bmV3IEZsb2F0MzJBcnJheShuKSxrPW5ldyBJbnQzMkFycmF5KGMubGluZXMubGVuZ3RoKzEpLEY9bmV3IFVpbnQ4QXJyYXkoYy5saW5lcy5sZW5ndGgpO2xldCB6PTA7Yy5saW5lcy5mb3JFYWNoKChMLE4pPT57a1tOXT16LE0uc2V0KEwucCx6KjMpLHguc2V0KEwucyx6KSxyLnNldChMLnRhdSx6KSxGW05dPUwuZyx6Kz1MLm59KSxrW2MubGluZXMubGVuZ3RoXT16O2NvbnN0IEk9e2lkOnQuaWQsY2hhbm5lbDp0LmNoYW5uZWwsdHlwZTp0LnR5cGUsVjp0LlYsYWxwaGE6dC5hbHBoYSxiZXRhOnQuYmV0YXx8MCxrOmUuayxDTDplLkNMLHN0YWxsOmUuc3RhbGwsbGV4OmUubGV4Vi5sZW5ndGg+MCxsZXhCdXJzdDooKEM9ZS5sZXhWWzBdKT09bnVsbD92b2lkIDA6Qy5idXJzdCl8fDAsbGluZXM6e3BvczpNLHNwZDp4LHRhdTpyLG9mZjprLGdycDpGfSx2bWF4OmMudm1heCx2bWluOmMudm1pbn07cmV0dXJuIHQuZW52JiYoSS5jbG91ZD0kdChlLHQuZW52KSksdC5zbGljZSE9bnVsbCYmKEkuc2xpY2U9YTEoZSx0LnNsaWNlLDEyOCkpLHQuc3VyZmFjZSYmKEkuc3VyZmFjZT10MShlLHQuc3VyZmFjZS5wb3MsdC5zdXJmYWNlLm5ybSkpLEl9Y29uc3QgZTE9dD0+W3QubGluZXMucG9zLmJ1ZmZlcix0LmxpbmVzLnNwZC5idWZmZXIsdC5saW5lcy50YXUuYnVmZmVyLHQubGluZXMub2ZmLmJ1ZmZlcix0LmxpbmVzLmdycC5idWZmZXIsLi4udC5jbG91ZD9bdC5jbG91ZC5wb2ludHMuYnVmZmVyXTpbXSwuLi50LnNsaWNlP1t0LnNsaWNlLmRhdGEuYnVmZmVyXTpbXSwuLi50LnN1cmZhY2U/W3Quc3VyZmFjZS5idWZmZXJdOltdXTtzZWxmLm9ubWVzc2FnZT10PT57Y29uc3Qgcz1uMSh0LmRhdGEpO3NlbGYucG9zdE1lc3NhZ2UocyxlMShzKSl9fSkoKTsK",Zy=n=>Uint8Array.from(atob(n),t=>t.charCodeAt(0)),$f=typeof self<"u"&&self.Blob&&new Blob([Zy(k0)],{type:"text/javascript;charset=utf-8"});function Ky(n){let t;try{if(t=$f&&(self.URL||self.webkitURL).createObjectURL($f),!t)throw"";const e=new Worker(t,{name:n==null?void 0:n.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;base64,"+k0,{name:n==null?void 0:n.name})}finally{t&&(self.URL||self.webkitURL).revokeObjectURL(t)}}const mc=1.4,td=1004.5,qy=287.05,Es=Math.PI/180,ed=n=>.2969*Math.sqrt(Math.max(0,n))-.126*n-.3516*n*n+.2843*n**3-.1036*n**4,kc=n=>6.1094*Math.exp(17.625*n/(n+243.04));function Qy(n,t){const e=t.Tc+273.15,i=e+t.V*t.V/(2*td),s=Math.max(150,i-n*n/(2*td)),r=Math.pow(s/e,mc/(mc-1)),o=t.RH/100*kc(t.Tc)*r,a=s-273.15;return{T:a,pr:r,rh:o/kc(a),M:n/Math.sqrt(mc*qy*s)}}const Jy=n=>n<=2?2+(Math.PI-2)*Math.min(1,Math.max(0,n-1)):Math.PI+(4-Math.PI)*(1-2/n),$y=(n,t,e,i)=>(i[0]=Math.sin(1.3*t+2.1*e)+.5*Math.sin(3.7*e+1.1*n),i[1]=Math.sin(1.7*e+2.9*n)+.5*Math.sin(2.3*n+3.1*t),i[2]=Math.sin(2.3*n+1.9*t)+.5*Math.sin(3.3*t+1.7*e),i);function Xi(n,t){const e=(n[1][0]+n[2][0])/2,i=n[0][0];if(t<i-.05||t>e)return null;const s=Math.max(0,(t-i)/(e-i||1));return{u:s,le:n[0][1]+(n[1][1]-n[0][1])*s,te:n[3][1]+(n[2][1]-n[3][1])*s}}function tS(n,{V:t,alphaDeg:e,betaDeg:i=0}){const s=n.model,r=e*Es,o=i*Es,a=n.span/11.2,l=Math.sin(o),c=Math.sin(r)*Math.cos(o),h=-Math.cos(r)*Math.cos(o),f=[t*l,t*c,t*h],u=n.z0,d=n.z1,g=40,x=[],m=D=>{const ut=qe(s,D);return ut.hw*ut.hh*Jy(ut.n)};for(let D=0;D<g;D++){const ut=d-(d-u)*D/g,ct=d-(d-u)*(D+1)/g,L=(ut+ct)/2,w=qe(s,L),H=Math.max(w.hw,w.hh);x.push([w.yc,L,t*Math.cos(r)*(m(ct)-m(ut))/(4*Math.PI),(.5*H+.25)**2])}for(const D of s.engines||[])for(const ut of D.x?[1,-1]:[1]){const ct=t*Math.PI*D.r*D.r*.6/(4*Math.PI);x.push([D.y,D.z+D.len/2,ct,(D.r*.6)**2,ut*D.x],[D.y,D.z-D.len/2,-ct,(D.r*.6)**2,ut*D.x])}const p=s.wing.pts,v=(p[1][0]+p[2][0])/2,M=p[0][0],y=s.wing.y,S=2*v,_=Math.tan((s.wing.dih||0)*Es),T=p[0][1]-p[3][1],A=p[1][1]-p[2][1],b=S*S/n.aero.S,E=n.aero.stall,I=E-8,F=Math.max(0,Math.min(1,(e-I)/12)),j=2*Math.PI*b/(b+2);let P=j*(r+.035);e>E&&(P=j*(E*Es+.035)*(1-.45*Math.min(1,(e-E)/15)));const G=2*t*n.aero.S*P/(Math.PI*S),B=D=>y+Math.abs(D)*_,Y=D=>{const ut=Xi(p,Math.max(M,Math.abs(D)))||Xi(p,M);return ut.le+.25*(ut.te-ut.le)},q=.15*(T+A)/2,J=20,tt=[],mt=8*S,ft=[l,c,h],nt=(D,ut,ct,L)=>tt.push([D,ut,ct,D+ft[0]*mt,ut+ft[1]*mt,ct+ft[2]*mt,L,q]),ot=Array.from({length:J},(D,ut)=>{const ct=-S/2+S*(ut+.5)/J;return G*Math.sqrt(Math.max(0,1-(2*ct/S)**2))});for(let D=0;D<=J;D++){const ut=-S/2+S*D/J,ct=B(ut),L=Y(ut),w=(D>0?ot[D-1]:0)-(D<J?ot[D]:0);if(D<J){const H=-S/2+S*(D+1)/J;tt.push([ut,ct,L,H,B(H),Y(H),ot[D],q])}nt(ut,ct,L,w)}const Mt=[];if(s.lex&&e>3){const D=s.lex.pts,ut=D[0][1]-D[3][1],ct=Math.max(0,Math.min(1,(e-(E-4))/8)),L=t*ut*.35*Math.sin(r)*(1-.7*ct);for(const w of[1,-1]){const H=w*D[0][0],ht=s.lex.y+.05,yt=D[0][1],rt=w*(M+.35*(v-M)),pt=y+.35*a+.02*e*a,St=Y(rt)-.6*T,Ct=w*L;tt.push([H,ht,yt,rt,pt,St,Ct,.25*a]),tt.push([rt,pt,St,rt+ft[0]*mt,pt+ft[1]*mt,St+ft[2]*mt,Ct,.3*a]),Mt.push({a:[H,ht,yt],b:[rt,pt,St],burst:ct})}}let vt=1;const It=[0,0,0],Ot=(D,ut,ct,L)=>{let w=f[0],H=f[1],ht=f[2];for(const $ of x){const V=D-($[4]||0),dt=ut-$[0],Dt=ct-$[1],Ut=V*V+dt*dt+Dt*Dt+$[3],At=$[2]/(Ut*Math.sqrt(Ut));w+=At*V,H+=At*dt,ht+=At*Dt}for(const $ of tt){const V=D-$[0],dt=ut-$[1],Dt=ct-$[2],Ut=D-$[3],At=ut-$[4],Et=ct-$[5],Wt=$[3]-$[0],Vt=$[4]-$[1],O=$[5]-$[2],U=dt*Et-Dt*At,z=Dt*Ut-V*Et,R=V*At-dt*Ut,K=Wt*Wt+Vt*Vt+O*O,Z=U*U+z*z+R*R+$[7]*$[7]*K,_t=Math.sqrt(V*V+dt*dt+Dt*Dt)+1e-9,Rt=Math.sqrt(Ut*Ut+At*At+Et*Et)+1e-9,Yt=Wt*(V/_t-Ut/Rt)+Vt*(dt/_t-At/Rt)+O*(Dt/_t-Et/Rt),Qt=vt*$[6]/(4*Math.PI)*Yt/Z;w+=Qt*U,H+=Qt*z,ht+=Qt*R}const yt=Math.abs(D),rt=Xi(p,yt);let pt=0,St=0;if(rt){const $=(rt.le-ct)/(rt.le-rt.te),V=ut-B(D);if(F>0&&V>0&&V<1.8*a*(.5+F)&&$>1-F*1.05){const dt=(1-V/(1.8*a*(.5+F)))*Math.min(1,($-(1-F*1.05))*4);St=.65*F*dt,pt=.35*F*dt}$>1&&Math.abs(V)<1.6*a&&(pt=Math.max(pt,(.05+.3*F)*Math.exp(-(rt.te-ct)/(6*a))*(1-Math.abs(V)/(1.6*a))))}if(ct<u+1.5&&ct>u-10*a){const $=qe(s,u+.01),V=Math.hypot(D/($.hw+.5),(ut-$.yc)/($.hh+.5));V<1.4&&(pt=Math.max(pt,.08*(1-V/1.4)*Math.exp((ct-u)/(5*a))))}St&&(w*=1-St,H*=1-St,ht*=1-St),pt&&($y(D*1.7/a,ut*1.7/a,ct*1.7/a,It),w+=pt*t*It[0],H+=pt*t*It[1],ht+=pt*t*It[2]*.5);let Ct=Math.sqrt(w*w+H*H+ht*ht);const W=1.7*t;if(Ct>W){const $=W/Ct;w*=$,H*=$,ht*=$,Ct=W}return L[0]=w,L[1]=H,L[2]=ht,Ct},Pt=[{pts:p,th:s.wing.th,y0:y,dih:_},...s.lex?[{pts:s.lex.pts,th:s.lex.th+.05,y0:s.lex.y,dih:0}]:[],{pts:s.stab.pts,th:s.stab.th,y0:s.stab.y,dih:Math.tan((s.stab.dih||0)*Es)}],Nt=s.fins.map(D=>{const ut=D.cant*Es,ct=D.x<0?-1:1,L=Math.sin(ut)*ct,w=Math.cos(ut);return{...D,ux:L,uy:w,nx:w,ny:-L}}),Ft=.05,k=(D,ut,ct,L)=>{const w=Xi(D.pts,Math.abs(ut));if(!w||L>w.le+.02||L<w.te-.02)return null;const H=(w.le-L)/(w.le-w.te),ht=D.th*.5*ed(H)/.1*(1-.55*w.u);return{dy:ct-(D.y0+Math.abs(ut)*D.dih),yt:ht}},bt=(D,ut,ct,L)=>{const w=ut-D.x,H=ct-D.y,ht=w*D.ux+H*D.uy;if(ht<-.02)return null;const yt=Xi(D.pts,ht);if(!yt||L>yt.le+.02||L<yt.te-.02)return null;const rt=(yt.le-L)/(yt.le-yt.te),pt=D.th*.5*ed(rt)/.1*(1-.4*yt.u);return{h:ht,dn:w*D.nx+H*D.ny,yt:pt}},st=(D,ut)=>{for(let ct=0;ct<3;ct++){if(D[2]>u&&D[2]<d){const pt=qe(s,D[2]),St=Dc({...pt,hw:pt.hw+Ft,hh:pt.hh+Ft},D[0],D[1]);St<1&&(St<1e-6?D[1]=pt.yc+pt.hh+Ft:(D[0]/=St,D[1]=pt.yc+(D[1]-pt.yc)/St))}for(const pt of Pt){const St=k(pt,D[0],D[1],D[2]);if(!St)continue;const Ct=ut?k(pt,ut[0],ut[1],ut[2]):null,W=Ct?Math.sign(Ct.dy)||1:Math.sign(St.dy)||1,$=St.yt+Ft;(Math.abs(St.dy)<$||Math.sign(St.dy)!==W)&&(D[1]=pt.y0+Math.abs(D[0])*pt.dih+W*$)}for(const pt of Nt){const St=bt(pt,D[0],D[1],D[2]);if(!St)continue;const Ct=ut?bt(pt,ut[0],ut[1],ut[2]):null,W=Ct?Math.sign(Ct.dn)||1:Math.sign(St.dn)||1,$=St.yt+Ft;if(Math.abs(St.dn)<$||Math.sign(St.dn)!==W){const V=W*$;D[0]=pt.x+St.h*pt.ux+V*pt.nx,D[1]=pt.y+St.h*pt.uy+V*pt.ny}}for(const pt of s.intakes||[]){const St=D[0]-pt.x,Ct=D[1]-pt.y,W=pt.w/2+Ft,$=pt.h/2+Ft;if(D[2]<pt.z&&D[2]>pt.z-pt.len&&Math.abs(St)<W&&Math.abs(Ct)<$){const V=qe(s,D[2]).yc,dt=pt.x,Dt=pt.y-V,Ut=[[1,0,W-St],[-1,0,W+St],[0,1,$-Ct],[0,-1,$+Ct]].filter(([Wt,Vt])=>Wt*dt+Vt*Dt>=-1e-6||Math.abs(dt)<.05&&Wt!==0),[At,Et]=Ut.reduce((Wt,Vt)=>Vt[2]<Wt[2]?Vt:Wt);At?D[0]=pt.x+At*W:D[1]=pt.y+Et*$}}const L=s.canopy,w=L?D[2]>L.z?L.lf:L.la:1,H=L?D[0]/(L.r+Ft):9,ht=L?(D[1]-L.y)/(L.h+Ft):9,yt=L?(D[2]-L.z)/(w+Ft):9,rt=Math.hypot(H,ht,yt);L&&rt<1&&ht>-.2&&(D[0]/=rt,D[1]=L.y+(D[1]-L.y)/rt,D[2]=L.z+(D[2]-L.z)/rt);for(const pt of s.engines||[])for(const St of pt.x===0?[1]:[1,-1]){if(Math.abs(D[2]-pt.z)>pt.len/2)continue;const Ct=D[0]-St*pt.x,W=D[1]-pt.y,$=Math.hypot(Ct,W),V=pt.r+Ft;$<V&&($<1e-6?D[1]=pt.y+V:(D[0]=St*pt.x+Ct/$*V,D[1]=pt.y+W/$*V))}}for(let ct=0;ct<40&&gt(D[0],D[1],D[2]);ct++){const L=D[2]>u&&D[2]<d?qe(s,D[2]).yc:0,w=D[0],H=D[1]-L,ht=Math.hypot(w,H)||1;D[0]+=w/ht*.05,D[1]+=H/ht*.05+(ht<.01?.05:0)}},gt=(D,ut,ct)=>{if(ct>u&&ct<d&&Dc(qe(s,ct),D,ut)<1)return!0;for(const w of Pt){const H=k(w,D,ut,ct);if(H&&Math.abs(H.dy)<H.yt)return!0}for(const w of Nt){const H=bt(w,D,ut,ct);if(H&&Math.abs(H.dn)<H.yt)return!0}for(const w of s.intakes||[])if(ct<w.z&&ct>w.z-w.len&&Math.abs(D-w.x)<w.w/2&&Math.abs(ut-w.y)<w.h/2)return!0;const L=s.canopy;if(L&&ut-L.y>-.2*(L.h+Ft)&&Math.hypot(D/L.r,(ut-L.y)/L.h,(ct-L.z)/(ct>L.z?L.lf:L.la))<1)return!0;for(const w of s.engines||[])for(const H of w.x===0?[1]:[1,-1])if(Math.abs(ct-w.z)<w.len/2&&Math.hypot(D-H*w.x,ut-w.y)<w.r)return!0;return!1};{const D=[0,0,0],ut=S*.3,ct=Y(ut);Ot(ut,B(ut)+.8*a,ct,D)<Ot(ut,B(ut)-.8*a,ct,D)&&(vt=-1)}return{type:n,V:t,al:r,be:o,k:a,z0:u,z1:d,tip:v,yw:y,yAt:B,zq:Y,CL:P,G0:G,stall:F,lexV:Mt,ud:ft,vel:Ot,solid:st,isSolid:gt}}function eS(n,t,e){const i=n.type.model,s=n.k,r=[],o=1.6*s,a=(p,v,M,y)=>r.push([p,v,M,y]),l=n.z1,c=i.fus.st.reduce((p,v)=>v[1]>p[1]?v:p),h=Math.max(c[1],c[2]),f=qe(i,l-.3).yc;for(let p=0;p<12;p++)for(let v=0;v<26;v++){const M=h*(.12+1.15*((p+e())/12)**.9),y=(v+e()*.5)/26*2*Math.PI;a(M*Math.sin(y)*(c[1]/h)*1.05,f+M*Math.cos(y)*(c[2]/h)*1.05,l+o,1)}const u=i.wing.pts,d=(u[1][0]+u[2][0])/2,g=[-.5,-.22,-.08,.08,.22,.5,.9];for(const p of[1,-1])for(let v=0;v<24;v++){const M=u[0][0]+(d-u[0][0])*((v+.5+(e()-.5)*.6)/24),y=Xi(u,M),S=n.yAt(M);for(const _ of g)a(p*M,S+_*s,y.le+o*.7,2)}if(i.lex)for(const p of[1,-1])for(let v=0;v<24;v++){const M=i.lex.pts,y=M[0][1]-(M[0][1]-M[3][1])*(v+.5)/24,S=Math.min(1,(M[0][1]-y)/(M[0][1]-M[1][1])),_=M[0][0]+(M[1][0]-M[0][0])*S+.12;a(p*_,i.lex.y+.1+v%3*.15*s,y+.3,3)}for(const p of[1,-1]){const v=Xi(u,d*.98);for(let M=0;M<50;M++){const y=M/50*2*Math.PI,S=(.12+.5*e())*s;a(p*(d*.97+S*Math.cos(y)),n.yAt(d)+S*Math.sin(y),v.le+o*.5,4)}}for(const p of i.fins){const v=p.cant*Es,M=p.x<0?-1:1,y=Math.max(...p.pts.map(S=>S[0]));for(let S=0;S<9;S++)for(const _ of[-.45,-.15,.15,.45]){const T=y*(S+.5)/9,A=Xi(p.pts,T);a(p.x+T*Math.sin(v)*M+_*s*Math.cos(v),p.y+T*Math.cos(v)-_*s*Math.sin(v)*M,A.le+o*.5,5)}}const x=i.stab.pts,m=(x[1][0]+x[2][0])/2;for(const p of[1,-1])for(let v=0;v<10;v++){const M=x[0][0]+(m-x[0][0])*(v+.5)/10,y=Xi(x,M);for(const S of[-.3,-.1,.1,.3])a(p*M,i.stab.y+S*s,y.le+o*.5,6)}for(const p of i.engines||[])for(const v of p.x?[1,-1]:[1])for(let M=0;M<18;M++){const y=M/18*2*Math.PI,S=p.r*1.25;a(v*p.x+S*Math.cos(y),p.y+S*Math.sin(y),p.z+p.len/2+o*.5,7)}if(r.length>=t){const p=r.length/t;return Array.from({length:t},(v,M)=>r[Math.floor(M*p)])}for(;r.length<t;){const p=r[Math.floor(e()*r.length)];r.push([p[0]+(e()-.5)*.3*s,p[1]+(e()-.5)*.3*s,p[2],p[3]])}return r}function nS(n,{n:t=1200,seed:e=3}={}){let i=e;const s=()=>(i=i*16807%2147483647)/2147483647,{k:r,V:o}=n,a=.2*r,l=340,c=[],h=[0,0,0],f=[0,0,0],u=[0,0,0];let d=0,g=1e9;for(const x of eS(n,t,s)){const m=[x[0],x[1],x[2]];n.solid(m,null);const p=new Float32Array(l*3),v=new Float32Array(l),M=new Float32Array(l);let y=0,S=s()*.01;const _=b=>{p[y*3]=m[0],p[y*3+1]=m[1],p[y*3+2]=m[2],v[y]=b,M[y]=S,y++};let T=n.vel(m[0],m[1],m[2],h);_(T);const A=n.z0-(x[3]===3||x[3]===4?12:4)*r;for(;y<l&&m[2]>A&&T>.001;){u[0]=m[0],u[1]=m[1],u[2]=m[2];const b=[m[0]+h[0]/T*a/2,m[1]+h[1]/T*a/2,m[2]+h[2]/T*a/2];n.solid(b,u);const E=n.vel(b[0],b[1],b[2],f);m[0]+=f[0]/E*a,m[1]+=f[1]/E*a,m[2]+=f[2]/E*a,n.solid(m,u),S+=a/Math.max(E,.05*o),T=n.vel(m[0],m[1],m[2],h),_(T),T>d&&(d=T),T<g&&(g=T)}c.push({n:y,p:p.subarray(0,y*3),s:v.subarray(0,y),tau:M.subarray(0,y),g:x[3]})}return{lines:c,vmax:d,vmin:g,V:o}}function iS(n,t,{nx:e=56,ny:i=28,nz:s=80,maxPts:r=4e4,seed:o=5}={}){let a=o;const l=()=>(a=a*16807%2147483647)/2147483647,{k:c}=n,h=n.tip*.75,f=n.yw-2*c,u=n.yw+4*c,d=n.z0-3*c,g=n.z1+2*c,x=2*h/e,m=(u-f)/i,p=(g-d)/s,v=[0,0,0],M=[],y={vmax:0,pmin:1,Tmin:1e9,rhmax:0,Mmax:0,cells:0,cloud:0,cellSize:Math.max(x,m,p),dew:0};for(let T=0;T<e;T++)for(let A=0;A<i;A++)for(let b=0;b<s;b++){const E=-h+(T+.5)*x,I=f+(A+.5)*m,F=d+(b+.5)*p;if(n.isSolid(E,I,F))continue;const j=n.vel(E,I,F,v),P=Qy(j,t);if(y.cells++,j>y.vmax&&(y.vmax=j),P.pr<y.pmin&&(y.pmin=P.pr),P.T<y.Tmin&&(y.Tmin=P.T),P.rh>y.rhmax&&(y.rhmax=P.rh),P.M>y.Mmax&&(y.Mmax=P.M),P.rh>1){y.cloud++;const G=Math.min(1,(P.rh-1)*1.2),B=Math.ceil(G*3);for(let Y=0;Y<B;Y++)M.push(E+(l()-.5)*x,I+(l()-.5)*m,F+(l()-.5)*p,G*.9)}}if(M.length>r*4){const T=r*4/M.length,A=[];for(let b=0;b<M.length;b+=4)l()<T&&A.push(M[b],M[b+1],M[b+2],M[b+3]);M.length=0;for(const b of A)M.push(b)}const S=t.RH/100*kc(t.Tc),_=Math.log(S/6.1094);return y.dew=243.04*_/(17.625-_),{points:new Float32Array(M),stats:y}}function sS(n,t,e){const i=t.length/3,s=new Float32Array(i),r=[0,0,0],o=.12*n.k;for(let a=0;a<i;a++){let l=t[a*3]+e[a*3]*o,c=t[a*3+1]+e[a*3+1]*o,h=t[a*3+2]+e[a*3+2]*o;n.isSolid(l,c,h)&&(l+=e[a*3]*o*2,c+=e[a*3+1]*o*2,h+=e[a*3+2]*o*2),s[a]=n.vel(l,c,h,r)/n.V}return s}function rS(n,t,e=128){const i=.5*n.type.span,s=n.yw,r=new Float32Array(e*e),o=[0,0,0];for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=-i+2*i*(l+.5)/e,h=s-i+2*i*(a+.5)/e;r[a*e+l]=n.isSolid(c,h,t)?-1:n.vel(c,h,t,o)/n.V}return{res:e,half:i,cy:s,z:t,data:r}}function oS(n){var u;const t=Uo[n.type],e=tS(t,{V:n.V,alphaDeg:n.alpha,betaDeg:n.beta||0}),i=nS(e,{n:n.n||1200}),s=i.lines.reduce((d,g)=>d+g.n,0),r=new Float32Array(s*3),o=new Float32Array(s),a=new Float32Array(s),l=new Int32Array(i.lines.length+1),c=new Uint8Array(i.lines.length);let h=0;i.lines.forEach((d,g)=>{l[g]=h,r.set(d.p,h*3),o.set(d.s,h),a.set(d.tau,h),c[g]=d.g,h+=d.n}),l[i.lines.length]=h;const f={id:n.id,channel:n.channel,type:n.type,V:n.V,alpha:n.alpha,beta:n.beta||0,k:e.k,CL:e.CL,stall:e.stall,lex:e.lexV.length>0,lexBurst:((u=e.lexV[0])==null?void 0:u.burst)||0,lines:{pos:r,spd:o,tau:a,off:l,grp:c},vmax:i.vmax,vmin:i.vmin};return n.env&&(f.cloud=iS(e,n.env)),n.slice!=null&&(f.slice=rS(e,n.slice,128)),n.surface&&(f.surface=sS(e,n.surface.pos,n.surface.nrm)),f}function aS(){let n=null,t=0;const e={},i={},s={},r=(o,a)=>setTimeout(()=>{e[o]===a.id&&i[o](oS(a))},0);try{n=new Ky,n.onmessage=o=>{var l;const a=o.data;delete s[a.channel],e[a.channel]===a.id&&((l=i[a.channel])==null||l.call(i,a))},n.onerror=()=>{n=null;for(const[o,a]of Object.entries(s))r(o,a)}}catch{n=null}return{get threaded(){return!!n},request(o,a,l){const c={...a,id:++t,channel:o};if(e[o]=c.id,i[o]=l,n)try{s[o]={...c,surface:c.surface&&{pos:c.surface.pos.slice(),nrm:c.surface.nrm.slice()}},n.postMessage(c,c.surface?[c.surface.pos.buffer,c.surface.nrm.buffer]:[]);return}catch{n=null}r(o,c)}}}const Ka=["ORBIT","CHASE","COCKPIT","TOWER","TOP","DOOR"],G0=(n,t)=>n==="DOOR"?t?"Threshold":"Door":n.charAt(0)+n.slice(1).toLowerCase(),Xe=(n=0,t=0,e=0)=>new N(n,t,e);class lS{constructor(t,e){Object.assign(this,{cam:t,mode:"ORBIT",yaw:.9,pitch:.45,zoom:1,auto:!0,kick:0,pos:Xe(0,60,200),tgt:Xe(),up:Xe(0,1,0),fov:45,tr:null,fresh:!0,inside:!1,look:{yaw:0,pitch:0},out:Xe(0,60,200)}),this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches;let i=null;e.addEventListener("pointerdown",s=>{i=[s.clientX,s.clientY],this.auto=!1,e.setPointerCapture(s.pointerId)}),e.addEventListener("pointerup",()=>i=null),e.addEventListener("pointermove",s=>{if(i){if(this.mode==="COCKPIT"){this.turn(s.clientX-i[0],s.clientY-i[1]),i=[s.clientX,s.clientY];return}this.yaw-=(s.clientX-i[0])*.008,this.pitch=Wn.clamp(this.pitch+(s.clientY-i[1])*.006,.03,1.45),i=[s.clientX,s.clientY]}}),e.addEventListener("wheel",s=>{s.preventDefault(),this.zoom=Wn.clamp(this.zoom*(1+s.deltaY*.001),.25,4)},{passive:!1})}turn(t,e,i=.16){const s=this.look;s.yaw=Wn.clamp(s.yaw+t*i,-135,135),s.pitch=Wn.clamp(s.pitch+e*i,-55,70)}centre(){this.look.yaw=this.look.pitch=0}set(t){t!==this.mode&&(this.fresh=!0,this.tr=this.calm||!this.ap?null:{t:0,pos:this.out.clone().sub(this.ap),tgt:this.outT.clone().sub(this.ap),up:this.cam.up.clone(),fov:this.cam.fov},this.centre()),this.mode=t,this.zoom=1}update(t,e,{site:i,A:s,type:r,env:o}){e.updateMatrixWorld(!0);const a=i.kind==="runway",{L:l,W:c}=i,h=i.H||30,f=e.getWorldPosition(Xe()),u=r.length;let d,g,x=45,m=1-Math.exp(-t*5),p=Xe(0,1,0);switch(this.mode){case"ORBIT":{this.auto&&(this.yaw=.9+.25*Math.sin(performance.now()/6e3));const T=Math.cos(this.pitch);if(a){const A=Math.max(30,u*2.6)*this.zoom;g=f.clone(),g.y=Math.max(1,g.y),d=Xe(g.x+A*Math.sin(this.yaw)*T,g.y+A*Math.sin(this.pitch),g.z+A*Math.cos(this.yaw)*T),m=1-Math.exp(-t*8)}else{const A=Math.max(0,f.z),b=Xe(0,h*.3+Math.min(f.y,60)*.35*Math.min(1,A/40),-l*.44+A*.7),E=(Math.max(l,c*1.6)*.72+30+u*.8+A*1)*this.zoom;d=Xe(b.x+E*Math.sin(this.yaw)*T,b.y+E*Math.sin(this.pitch),b.z+E*Math.cos(this.yaw)*T),g=b}break}case"LAB":{this.auto&&(this.yaw=.85+.3*Math.sin(performance.now()/7e3));const T=u*2.4*this.zoom,A=Math.cos(this.pitch);g=Xe(0,1,0),d=Xe(T*Math.sin(this.yaw)*A,1+T*Math.sin(this.pitch),T*Math.cos(this.yaw)*A);break}case"CHASE":d=e.localToWorld(Xe(0,u*.28+1.6,u*1.15+6).multiplyScalar(this.zoom)),g=e.localToWorld(Xe(0,0,-u*2)),x=55,d.y<.8&&(d.y=.8);break;case"COCKPIT":{const T=Xe();d=Xe(),N0(r,e,this.look,d,T,p),g=T.multiplyScalar(40).add(d),this.zoom=Wn.clamp(this.zoom,.5,1.25),x=Co.fov*this.zoom,m=1;break}case"TOWER":if(a&&o){d=o.tower.clone(),g=f;const T=d.distanceTo(f);x=Wn.clamp(2*Math.atan(u*2.2/T)*180/Math.PI,3,50),m=1-Math.exp(-t*10)}else{const T=-(c/2-2.5),A=h*.72,b=A+(h-A)*Math.sqrt(Math.max(0,1-(T/(c/2))**2));d=Xe(T,Math.max(3,b-1.4),-(s.td+s.rollout*.4)),g=f,x=55}break;case"TOP":{if(a){const T=Math.max(120,u*9)*this.zoom;d=Xe(f.x,f.y+T,f.z-.01),g=Xe(f.x,0,f.z),p=Xe(-1,0,0),x=40}else{const T=-l*1.02,A=Math.max(l*.02,f.z+u*.6),b=A-T,E=(T+A)/2,I=this.cam.aspect,F=b*1.06/(2*Math.tan(Wn.degToRad(22.5))*I)*this.zoom;d=Xe(0,Math.max(F,h+5)+Math.max(0,f.y)*.7,E),g=Xe(0,0,E),p=Xe(-1,0,0)}break}case"FREE":d=this.fp||Xe(0,50,100),g=this.ft||Xe(),x=this.ff||45,m=1;break;case"DOOR":if(a&&o){d=o.threshold.clone(),g=f;const T=d.distanceTo(f);x=Wn.clamp(2*Math.atan(u*2/T)*180/Math.PI,6,60)}else d=Xe(0,Math.max(h*.4,2),Math.max(10,u)),g=f,x=55;break}this.fresh?(this.pos.copy(d),this.tgt.copy(g),this.fov=x,this.fresh=!1):(this.pos.lerp(d,m),this.tgt.lerp(g,m),this.fov+=(x-this.fov)*m);const v=this.out.copy(this.pos),M=this.tgt.clone();let y=this.fov,S=this.tr;if(S&&v.distanceTo(S.pos.clone().add(f))>420&&(S=this.tr=null),S){S.t=Math.min(1,S.t+t/.85);const T=S.t*S.t*S.t*(S.t*(S.t*6-15)+10);v.copy(S.pos).add(f).lerp(this.pos,T),M.copy(S.tgt).add(f).lerp(this.tgt,T),p.lerpVectors(S.up,p,T).normalize(),y=S.fov+(y-S.fov)*T,S.t>=1&&(this.tr=null)}if(this.ap=f,this.outT=M,this.cam.up.copy(p),this.cam.position.copy(v),this.kick>.002){const T=(this.mode==="COCKPIT"?.02:Math.min(.8,.008*v.distanceTo(f)))*this.kick;this.cam.position.add(Xe((Math.random()-.5)*T,(Math.random()-.5)*T,(Math.random()-.5)*T)),this.kick*=Math.exp(-t*5)}this.cam.lookAt(M),this.inside=this.mode==="COCKPIT"&&v.distanceTo(d)<.3,this.cam.layers.set(Qi.WORLD),this.inside||this.cam.layers.enable(Qi.OUTSIDE);const _=this.mode==="COCKPIT"?this.tr?.05:Co.near:Wn.clamp(Math.min(v.distanceTo(M),this.tr?v.distanceTo(f):1e9)*.015,.1,a?8:2);(Math.abs(this.cam.fov-y)>.01||Math.abs(this.cam.near-_)>_*.1)&&(this.cam.fov=y,this.cam.near=_,this.cam.updateProjectionMatrix())}}const cS=()=>new l0({uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.022},uVig:{value:.34},uCA:{value:.0012}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uGrain, uVig, uCA; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime) * 43758.5453); }
    void main(){
      vec2 d = vUv - .5; float r = dot(d, d); vec2 o = d * uCA * (1.0 + r * 4.0);
      vec3 c = vec3(texture2D(tDiffuse, vUv + o).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - o).b);
      c *= 1.0 - uVig * smoothstep(.08, .55, r * 1.6);
      c += (h(vUv * vec2(1920.0, 1080.0)) - .5) * uGrain;
      gl_FragColor = vec4(c, 1.0);
    }`});class Eh{constructor(t,{n:e=300,size:i=2,color:s=14542056,additive:r=!1,grow:o=2.2,drag:a=.98,gravity:l=0,opacity:c=.5}){Object.assign(this,{n:e,size:i,grow:o,drag:a,gravity:l,opacity:c,i:0}),this.pos=new Float32Array(e*3).fill(-1e4),this.vel=new Float32Array(e*3),this.age=new Float32Array(e).fill(1e9),this.life=new Float32Array(e).fill(1),this.aSize=new Float32Array(e),this.aAlpha=new Float32Array(e);const h=new ye;h.setAttribute("position",new Pe(this.pos,3)),h.setAttribute("aSize",new Pe(this.aSize,1)),h.setAttribute("aAlpha",new Pe(this.aAlpha,1)),this.mat=new pn({uniforms:{map:{value:M0()},uColor:{value:new te(s)},uScale:{value:800}},vertexShader:"attribute float aSize; attribute float aAlpha; varying float vA; uniform float uScale; void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform sampler2D map; uniform vec3 uColor; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(uColor, t.a * vA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1,blending:r?ks:Is}),this.points=new ah(h,this.mat),this.points.frustumCulled=!1,t.add(this.points)}emit(t,e,i){const s=this.i++%this.n;this.pos[s*3]=t.x,this.pos[s*3+1]=t.y,this.pos[s*3+2]=t.z,this.vel[s*3]=e.x,this.vel[s*3+1]=e.y,this.vel[s*3+2]=e.z,this.age[s]=0,this.life[s]=i}reset(){this.age.fill(1e9),this.aAlpha.fill(0),this.points.geometry.attributes.aAlpha.needsUpdate=!0}update(t,e){this.mat.uniforms.uScale.value=e;for(let s=0;s<this.n;s++){if(this.age[s]>this.life[s]){this.aAlpha[s]=0;continue}this.age[s]+=t;const r=Math.min(1,this.age[s]/this.life[s]);this.vel[s*3]*=this.drag,this.vel[s*3+1]=this.vel[s*3+1]*this.drag+this.gravity*t,this.vel[s*3+2]*=this.drag;for(let o=0;o<3;o++)this.pos[s*3+o]+=this.vel[s*3+o]*t;this.pos[s*3+1]<.05&&(this.pos[s*3+1]=.05,this.vel[s*3+1]*=-.3),this.aSize[s]=this.size*(1+r*this.grow),this.aAlpha[s]=this.opacity*(1-r)*(1-r)}const i=this.points.geometry.attributes;i.position.needsUpdate=i.aSize.needsUpdate=i.aAlpha.needsUpdate=!0}}const gc=3.28084;function hS(n,t){const e=devicePixelRatio||1,i=n.clientWidth,s=n.clientHeight;(n.width!==Math.round(i*e)||n.height!==Math.round(s*e))&&(n.width=Math.round(i*e),n.height=Math.round(s*e));const r=n.getContext("2d");if(r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,i,s),!t||t.behind)return;const o=t.type,a=o.model.cockpit.hud,l=o.id==="f35",c=t.ppd,h=t.cx,f=t.cy,u=Math.max(c*10.5,s*.17),d=Math.max(.6,Math.min(1.7,u/127)),g=f+c*3.5;r.strokeStyle=a,r.fillStyle=a,r.lineWidth=(l?1.2:1.6)*Math.max(.75,d),r.font=`${l?500:600} ${(13*d).toFixed(1)}px "IBM Plex Mono", monospace`,r.textBaseline="middle",r.shadowColor=a,r.shadowBlur=l?2:4,r.save(),r.beginPath(),r.rect(h-u*.98,g-u*.9,u*1.96,u*1.86),r.clip(),r.translate(h,f),r.rotate(-t.bank*Math.PI/180);for(let j=-20;j<=20;j+=5){const P=(t.pitch-j)*c;if(Math.abs(P)>u*2)continue;const G=j===0?u*.95:u*.3,B=j===0?u*.14:u*.12;r.setLineDash(j<0?[7*d,5*d]:[]),r.beginPath(),r.moveTo(-G,P),r.lineTo(-B,P),r.moveTo(B,P),r.lineTo(G,P),j&&(r.moveTo(-G,P),r.lineTo(-G,P+(j>0?6:-6)*d),r.moveTo(G,P),r.lineTo(G,P+(j>0?6:-6)*d)),r.stroke(),r.setLineDash([]),j&&(r.textAlign="right",r.fillText(Math.abs(j),-G-5*d,P),r.textAlign="left",r.fillText(Math.abs(j),G+5*d,P))}const x=(t.pitch+t.glide)*c;r.setLineDash([2,5]),r.beginPath(),r.moveTo(-u*.5,x),r.lineTo(u*.5,x),r.stroke(),r.setLineDash([]),r.restore(),r.beginPath(),[[-24,0],[-11,0],[-5.5,6.5],[0,0],[5.5,6.5],[11,0],[24,0]].forEach(([j,P],G)=>G?r.lineTo(h+j*d,f+P*d):r.moveTo(h+j*d,f+P*d)),r.stroke();const m=h+t.drift*c,p=f+t.aoa*c,v=7.5*d;if(r.beginPath(),r.arc(m,p,v,0,Math.PI*2),r.moveTo(m-v,p),r.lineTo(m-v*2.6,p),r.moveTo(m+v,p),r.lineTo(m+v*2.6,p),r.moveTo(m,p-v),r.lineTo(m,p-v*2),r.stroke(),!t.vertical&&t.ias>30){const j=p-(t.aoa-o.approach.aoa)*c*2.2,P=m-33*d,G=5*d,B=18*d;r.beginPath(),r.moveTo(P+G,j-B),r.lineTo(P,j-B),r.lineTo(P,j+B),r.lineTo(P+G,j+B),r.moveTo(P,j),r.lineTo(P+G*.8,j),r.stroke()}const M=27*d,y=10.5*d,S=h-u*.84,_=h+u*.84,T=g-u*.24,A=15.5*d,b=(j,P)=>{r.strokeRect(j-M,T-y,M*2,y*2),r.textAlign="right",r.fillText(P,j+M-4*d,T+.5)};b(S,`${Math.round(t.ias)}`),b(_,`${Math.round(t.alt*gc)}`),r.textAlign="right",r.fillText(`${Math.round(t.vs*gc*6)*10}`,_+M-4*d,T+y+A*.8),r.fillText(t.alt<600/gc?"R":"B",_-M-4*d,T),r.textAlign="left",r.fillText(`α ${t.aoa.toFixed(1)}`,S-M,T+y+A*.8),r.fillText("G 1.0",S-M,T+y+A*1.8),r.fillText(`M ${(t.ias*.5144/340).toFixed(2)}`,S-M,T+y+A*2.8);const E=g-u*.98,I=(t.heading%360+360)%360,F=u/34;r.save(),r.beginPath(),r.rect(h-u*.62,E-20*d,u*1.24,26*d),r.clip();for(let j=-30;j<=30;j+=5){const P=Math.round(I/5)*5+j,G=h+(P-I)*F;r.beginPath(),r.moveTo(G,E),r.lineTo(G,E-(P%10?3.5:7)*d),r.stroke(),P%10===0&&(r.textAlign="center",r.fillText(String((P%360+360)%360/10|0).padStart(2,"0"),G,E-13.5*d))}r.restore(),r.beginPath(),r.moveTo(h,E+2),r.lineTo(h-4.5*d,E+8*d),r.lineTo(h+4.5*d,E+8*d),r.closePath(),r.stroke(),r.textAlign="left",r.fillText(t.phase==="APPROACH"?t.runway?"ILS  LDG":"BAY  LDG":t.phase,h-u*.96,g+u*.9),r.textAlign="right",r.fillText(`${o.short}${l?" HMDS":""}`,h+u*.96,g+u*.9),t.papi&&r.fillText(t.papi,h+u*.96,g+u*.9-A),r.shadowBlur=0}const Sr={ac:[{k:"mass",l:"Gross mass (no fuel)",u:"kg"},{k:"fuelPct",l:"Fuel load",u:"%"},{k:"dL",l:"Left wing damage",u:"%",dmg:1},{k:"dR",l:"Right wing damage",u:"%",dmg:1},{k:"dT",l:"Tail damage",u:"%",dmg:1},{k:"dE",l:"Engine damage",u:"%",dmg:1},{k:"gear",l:"Landing gear condition",u:"%",dmg:-1}],hangar:[{k:"L",l:"Length",u:"m",min:50,max:600,step:5},{k:"W",l:"Width",u:"m",min:15,max:120,step:1},{k:"H",l:"Height",u:"m",min:5,max:40,step:1}],runway:[{k:"L",l:"Runway length",u:"m",min:1500,max:3600,step:50},{k:"head",l:"Headwind (− tailwind)",u:"kt",min:-10,max:30,step:1},{k:"cross",l:"Crosswind (+ from left)",u:"kt",min:-35,max:35,step:1}]},vi=n=>Number(n).toLocaleString("en-US"),Ca=(n,t)=>`<div class="sl"><div class="sl-h"><label for="${n}">${t}</label><output id="${n}_o" for="${n}"></output></div><input type="range" id="${n}"></div>`,B0=n=>n.style.setProperty("--p",(n.value-n.min)/(n.max-n.min)*100+"%");function uS(n,t,e){n.ac.innerHTML=Sr.ac.map(a=>Ca("s_"+a.k,a.l)).join(""),n.hangar.innerHTML=Sr.hangar.map(a=>Ca("h_"+a.k,a.l)).join(""),n.runway.innerHTML=Sr.runway.map(a=>Ca("r_"+a.k,a.l)).join("")+'<button id="r_cable" class="tog" type="button" aria-pressed="false">Arresting cables (BAK-12)</button>';const i=[...Sr.ac.map(a=>({...a,t:"ac",id:"s_"+a.k})),...Sr.hangar.map(a=>({...a,t:"hangar",id:"h_"+a.k})),...Sr.runway.map(a=>({...a,t:"runway",id:"r_"+a.k}))],s=(a,l)=>{const c=document.getElementById(l.id+"_o"),h=+l.value,f=a.dmg>0?h:100-h;c.textContent=`${h>0&&(a.k==="head"||a.k==="cross")?"+":""}${vi(h)} ${a.u}`,c.dataset.lv=a.dmg?f>60?"bad":f>30?"warn":"":"",B0(l)};let r=0;for(const a of i){const l=document.getElementById(a.id);l.oninput=()=>{t[a.t][a.k]=+l.value,s(a,l),a.t!=="ac"?(clearTimeout(r),r=setTimeout(e,90)):e()}}const o=document.getElementById("r_cable");return o.onclick=()=>{t.runway.cable=!t.runway.cable,o.classList.toggle("on",t.runway.cable),o.setAttribute("aria-pressed",t.runway.cable),e()},{sync(a){for(const l of i){const c=document.getElementById(l.id),h=l.k==="mass"?a.mass:{min:l.min??0,max:l.max??100,step:l.step??1};c.min=h.min,c.max=h.max,c.step=h.step??1,c.value=t[l.t][l.k],s(l,c)}o.classList.toggle("on",!!t.runway.cable),o.setAttribute("aria-pressed",!!t.runway.cable),o.disabled=!a.hook,o.title=a.hook?"":"This aircraft has no tailhook"}}}function fS(n,t,e){const i=devicePixelRatio||1,s=n.clientWidth||90,r=n.clientHeight||38;n.width=s*i,n.height=r*i;const o=n.getContext("2d");o.setTransform(i,0,0,i,0,0);const{polys:a,circles:l}=Mh(t),c=Math.min((s-6)/t.length,(r-4)/t.span),h=s/2,f=r/2,u=(t.z0+t.z1)/2,d=(g,x)=>[h+(x-u)*c,f+g*c];o.fillStyle=e;for(const g of a)o.beginPath(),g.forEach(([x,m],p)=>{const[v,M]=d(x,m);p?o.lineTo(v,M):o.moveTo(v,M)}),o.closePath(),o.fill();o.strokeStyle=e,o.globalAlpha=.4;for(const[g,x,m]of l){const[p,v]=d(g,x);o.beginPath(),o.arc(p,v,m*c,0,7),o.stroke()}o.globalAlpha=1}function dS(n,t,e){const i=[...new Set(t.map(a=>a.group))];n.innerHTML=i.map(a=>`<p class="fleet-h">${a}</p><div class="fleet">${t.filter(l=>l.group===a).map(l=>`<button class="card" data-id="${l.id}" title="${l.name} · ${l.role}"><canvas></canvas><b>${l.short}</b><span>${l.name.replace(l.short,"").trim()||l.role}</span></button>`).join("")}</div>`).join("");const s=[...n.querySelectorAll(".card")],r=Object.fromEntries(t.map(a=>[a.id,a])),o=()=>s.forEach(a=>fS(a.querySelector("canvas"),r[a.dataset.id],a.classList.contains("on")?"#8ae9f3":"#8fa6ac"));return n.onclick=a=>{const l=a.target.closest(".card");l&&e(l.dataset.id)},new ResizeObserver(o).observe(n),{set(a){s.forEach(l=>l.classList.toggle("on",l.dataset.id===a)),o()}}}function pS(n){const t=n.spec;return`${vi(t.length)} m long · ${vi(t.span)} m span · ${vi(t.height)} m tall · ${vi(t.empty)} kg empty · ${t.engines}, ${t.thrust} · wing ${n.aero.S} m² · ${n.approach.aoa}° approach AoA, ${n.approach.glide}° glide${n.approach.flare?"":", no-flare (carrier) technique"}${n.hook?" · tailhook":""}`}const mS={CLEAR:"Landing is within limits",MARGINAL:"Proceed with caution",ABORT:"Do not attempt this landing"},xc=n=>n.charAt(0)+n.slice(1).toLowerCase().replace(/\bbak-12\b/,"BAK-12").replace(/\btdz\b/,"TDZ"),gS=/EXCEEDS|STRIKE|LOST|COLLAPSE|NEAR LIMIT|OVERRUN|BARRIER|EXCURSION|HARD LANDING|FLAMEOUT/;function xS(n,t,e,i){const s=l=>document.getElementById(l),r=(l,c=0)=>vi(Number(l.toFixed(c))),o=i.kind==="runway";s("verdict").dataset.v=n.verdict,s("vScore").textContent=n.score.toFixed(0),s("vText").textContent=xc(n.verdict),s("vSub").textContent=`${mS[n.verdict]}. ${xc(n.mode)} landing${n.power!=="NORMAL"?", "+n.power.toLowerCase():""}.`,s("ringVal").style.strokeDashoffset=326.7*(1-n.score/100),s("chipVerdict").textContent=n.verdict,s("chipVerdict").dataset.v=n.verdict,s("chipMode").textContent=`${n.mode} LANDING`,s("chipType").textContent=`${t.short} · ${o?"Airfield runway":"Hangar bay"}`;const a=o?[["Landing mass",r(n.mass),`kg · T/W ${n.tw.toFixed(2)}`],["Approach speed",r(n.vapp),`kt · ${t.approach.aoa}° AoA`],["Touchdown",r(n.td),`m · TDZ ${Oe.tdz[0]}–${Oe.tdz[1]} m`],["Ground roll",r(n.rollout),n.cable?`m · cable at ${r(n.cable.at)} m`:`m · stops at ${r(n.td+n.rollout)} m`],["Sink rate",r(n.sink,1),`m/s · gear limit ${r(n.sinkLim,1)}`],["Crosswind",r(Math.abs(n.cross)),`kt · crab ${r(Math.abs(n.crab),1)}° · limit ${t.approach.xwind}`]]:[["Landing mass",r(n.mass),`kg · T/W ${n.tw.toFixed(2)}`],["Approach speed",r(n.vapp),`kt · ${t.approach.aoa}° AoA`],["Touchdown point",r(n.td),`m · window ${r(n.tdMin)}–${r(Math.max(n.tdMin,n.tdMax))} m`],["Rollout",r(n.rollout),"m with bay arrestor"],["Lateral drift",r(n.drift,1),`m · aim ${r(n.aim,1)} m off centre`],["Predicted path",r(e.duration,1),e.events.impact?"s · ends in impact":"s · stops safely"]];s("metrics").innerHTML=a.map(([l,c,h])=>`<div class="m"><small>${l}</small><b>${c}</b><i>${h}</i></div>`).join(""),s("margins").innerHTML=n.margins.map(({l,v:c,good:h,d:f,u})=>{if(!Number.isFinite(c))return"";const d=c<0?"bad":c<h*.5?"warn":"",g=c<0?100:Math.max(3,Math.min(100,c/h*100));return`<div class="mg" data-s="${d}"><div class="mg-h"><span>${l}</span><output>${c>=0?"+":""}${vi(Number(c.toFixed(f)))} ${u}</output></div><div class="bar"><i style="width:${g}%"></i></div></div>`}).join(""),s("hazards").innerHTML=n.hazards.map(l=>`<li class="${l.level}${gS.test(l.text)?" crit":""}">${xc(l.text)}</li>`).join("")}const Fn={acc:"#4fd8e6",ink:"#e7eff1",dim:"#7d949a",warn:"#f0a94e",bad:"#f06a5d",line:"rgba(160,205,212,.16)"};function W0(n){const t=devicePixelRatio||1,e=n.clientWidth,i=n.clientHeight;(n.width!==Math.round(e*t)||n.height!==Math.round(i*t))&&(n.width=Math.round(e*t),n.height=Math.round(i*t));const s=n.getContext("2d");return s.setTransform(t,0,0,t,0,0),s.clearRect(0,0,e,i),[s,e,i]}function MS(n,t,e,i,s,r){const o=t.kind==="runway",a=o?-150:0,l=o?t.L+Oe.overrun:t.L,c=n.clientWidth,h=1,f=16,u=(c-2*h)/(l-a),d=o?Math.max(1,34/(t.W*u)):1,g=t.W*u*d,x=Math.round(Math.max(40,g)+f+22)+"px";n.style.height!==x&&(n.style.height=x);const[m]=W0(n),p=A=>h+(A-a)*u,v=A=>f+(A*d+t.W/2*d)*u;if(m.fillStyle=o?"rgba(200,205,200,.16)":"rgba(255,255,255,.03)",m.fillRect(p(0),v(-t.W/2),t.L*u,g),o){m.fillStyle="rgba(240,169,78,.1)",m.fillRect(p(t.L),v(-t.W/2),Oe.overrun*u,g),m.fillStyle="rgba(255,255,255,.55)";for(let A=120;A<t.L-120;A+=60)m.fillRect(p(A),v(0)-.5,36*u,1);for(const A of[Oe.aim])for(const b of[-1,1])m.fillRect(p(A),v(b*13)-1.5,45*u,3);if(t.cable){m.strokeStyle=Fn.warn;for(const A of[Oe.cableFromEnd,t.L-Oe.cableFromEnd])m.beginPath(),m.moveTo(p(A)+.5,v(-t.W/2)),m.lineTo(p(A)+.5,v(t.W/2)),m.stroke()}}else{m.fillStyle="rgba(240,169,78,.12)",m.fillRect(p(0),v(-t.W/2),t.L*u,(t.W/2-i.cw)*u),m.fillRect(p(0),v(i.cw),t.L*u,(t.W/2-i.cw)*u),m.save(),m.beginPath(),m.rect(p(t.L-12),v(-t.W/2),12*u,g),m.clip(),m.strokeStyle="rgba(240,169,78,.5)",m.lineWidth=1;for(let A=-t.W;A<12+t.W;A+=2.5)m.beginPath(),m.moveTo(p(t.L-12+A),v(-t.W/2)),m.lineTo(p(t.L-12+A-t.W),v(t.W/2)),m.stroke();m.restore()}i.win>=0&&i.cw>0&&(m.fillStyle="rgba(79,216,230,.12)",m.strokeStyle="rgba(79,216,230,.55)",m.setLineDash([3,3]),m.fillRect(p(i.tdMin),v(-i.cw),i.win*u,2*i.cw*u*d),m.strokeRect(p(i.tdMin)+.5,v(-i.cw)+.5,i.win*u-1,2*i.cw*u*d-1),m.setLineDash([])),m.strokeStyle=Fn.line,m.lineWidth=1,m.strokeRect(p(0)+.5,v(-t.W/2)+.5,t.L*u-1,g-1);const M=s.samples.filter(A=>A.s>=a);if(M.length>1){m.fillStyle="rgba(79,216,230,.1)",m.beginPath(),M.forEach((A,b)=>b?m.lineTo(p(A.s),v(A.x-A.spread)):m.moveTo(p(A.s),v(A.x-A.spread)));for(let A=M.length-1;A>=0;A--)m.lineTo(p(M[A].s),v(M[A].x+M[A].spread));m.fill(),m.strokeStyle=s.events.impact?Fn.bad:Fn.ink,m.lineWidth=1.25,m.beginPath(),M.forEach((A,b)=>b?m.lineTo(p(A.s),v(A.x)):m.moveTo(p(A.s),v(A.x))),m.stroke()}const y=s.samples,S=(A,b)=>{m.strokeStyle=b,m.lineWidth=1.5,m.beginPath(),m.arc(p(y[A].s),v(y[A].x),3.5,0,7),m.stroke()};if(S(s.events.td,Fn.acc),S(s.events.stop,s.events.impact?Fn.bad:Fn.ink),r.s>=a-e.length/2){m.save(),m.translate(p(r.s),v(r.x)),m.rotate(r.heading*Math.PI/180);const A=Math.max(u,5/e.length*(o?1.6:1));m.scale(A,A);const{polys:b}=Mh(e),E=(e.z0+e.z1)/2;m.fillStyle=Fn.acc;for(const I of b)m.beginPath(),I.forEach(([F,j],P)=>P?m.lineTo(j-E,F):m.moveTo(j-E,F)),m.closePath(),m.fill();m.restore()}m.font="500 10px Inter, sans-serif",m.fillStyle=Fn.dim,m.textAlign="left",m.fillText(o?"Threshold 27":"Entrance",p(0),f-5),m.textAlign="right",m.fillText(o?"Overrun":"Rear wall",p(l),f-5);const _=o?500:50,T=v(t.W/2)+16;m.strokeStyle=Fn.dim,m.lineWidth=1,m.beginPath(),m.moveTo(p(a),T-4.5),m.lineTo(p(a+_),T-4.5),m.moveTo(p(a)+.5,T-8),m.lineTo(p(a)+.5,T-1),m.moveTo(p(a+_)-.5,T-8),m.lineTo(p(a+_)-.5,T-1),m.stroke(),m.textAlign="left",m.fillText(`${_} m`,p(a+_)+6,T-1),m.textAlign="right",m.fillText(o?`${vi(t.L)} × ${t.W} m · width ×${d.toFixed(0)}`:`${t.L} × ${t.W} × ${t.H} m`,p(l),T-1)}function vS(n,t,e){const[i,s,r]=W0(n),o=t.samples,a=t.duration,l=10,c=15,h=Math.max(1,...o.map(v=>v.alt)),f=Math.max(1,...o.map(v=>v.v)),u=v=>v/a*s,d=v=>r-c-v/h*(r-l-c),g=v=>r-c-v/f*(r-l-c),x=o[t.events.td].t;i.fillStyle="rgba(255,255,255,.025)",i.beginPath(),i.roundRect(0,l-4,s,r-l-c+4,6),i.fill();const m=i.createLinearGradient(0,l,0,r-c);if(m.addColorStop(0,"rgba(79,216,230,.28)"),m.addColorStop(1,"rgba(79,216,230,0)"),i.fillStyle=m,i.beginPath(),i.moveTo(0,r-c),o.forEach(v=>i.lineTo(u(v.t),d(v.alt))),i.lineTo(s,r-c),i.fill(),i.strokeStyle=Fn.acc,i.lineWidth=1.25,i.beginPath(),o.forEach((v,M)=>M?i.lineTo(u(v.t),d(v.alt)):i.moveTo(u(v.t),d(v.alt))),i.stroke(),i.strokeStyle="rgba(231,239,241,.45)",i.lineWidth=1,i.setLineDash([3,3]),i.beginPath(),o.forEach((v,M)=>M?i.lineTo(u(v.t),g(v.v)):i.moveTo(u(v.t),g(v.v))),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(u(x)+.5,l-4),i.lineTo(u(x)+.5,r-c),i.stroke(),t.events.cable>=0&&(i.fillStyle=Fn.warn,i.fillRect(u(o[t.events.cable].t)-1,l-4,2,r-l-c+4)),t.events.impact){const v=o[t.events.stop].t;i.fillStyle=Fn.bad,i.fillRect(u(v)-1,l-4,2,r-l-c+4)}i.font="500 10px Inter, sans-serif",i.fillStyle=Fn.dim,i.textAlign="left",i.fillText("Approach",0,r-2),u(x)>64&&i.fillText("Touchdown",Math.min(u(x)+4,s-58),r-2),i.textAlign="right",i.fillStyle="rgba(231,239,241,.6)",i.fillText("- - Speed",s-4,l+7),i.fillStyle=Fn.acc,i.fillText("— Altitude",s-66,l+7);const p=Math.round(u(Math.min(e,a)));i.fillStyle="#fff",i.fillRect(p-1,l-6,2,r-l-c+6),i.beginPath(),i.arc(p,l-6,3.5,0,7),i.fill()}function yS(n,t){const e=(r,o)=>`${r>=o?"+":""}${((r/o-1)*100).toFixed(0)}%`,i=n.cloud>0;return[["Fast air",`${n.vmax.toFixed(0)} m/s`,`Mach ${n.Mmax.toFixed(2)} · ${e(n.vmax,t)} over free stream`],["Low pressure",`${(n.pmin*101.325).toFixed(1)} kPa`,`${e(n.pmin,1)} vs ambient`],["Cold air",`${n.Tmin.toFixed(1)} °C`,`Free-stream dew point ${n.dew.toFixed(1)} °C`],i?["Cloud forms",`${(n.rhmax*100).toFixed(0)}% RH`,`${(100*n.cloud/n.cells).toFixed(1)}% of sampled air condenses`]:["No cloud",`${(n.rhmax*100).toFixed(0)}% RH`,"Air never cools below its dew point"]].map(([r,o,a],l)=>`<div class="step${l===3&&i?" hot":""}"><span class="num">${l+1}</span><div><em>${r}</em><b>${o}</b><small>${a}</small></div></div>`).join("")}function SS(n,t,e){const i=.6125*n.V*n.V,s=n.CL*i*t.aero.S/1e3,r=e*9.81/1e3,o=n.stall<=0?"Attached":n.stall<.5?"Separating at the trailing edge":"Stalled: separated over most of the wing";return[["Lift coefficient",n.CL.toFixed(2)],["Lift",`${vi(Math.round(s))} kN · ${(s/r).toFixed(1)} × weight`],["Wing flow",o],["Stall AoA",`${t.aero.stall}°`],["Vortices",`Wingtip pair${n.lex?`, LEX pair${n.lexBurst>.5?" (burst)":""}`:""}`]].map(([l,c])=>`<div class="kv"><span>${l}</span><b>${c}</b></div>`).join("")}const zt=n=>document.getElementById(n),In=Math.PI/180,Ai=(n=0,t=0,e=0)=>new N(n,t,e),se={type:"f16",site:"hangar",ac:{},hangar:{},runway:{L:2700,W:45,head:5,cross:0,cable:!1},preset:"NOMINAL"};let ue,Le,dn,ve,Vn,nd="",$n=null,id="",rn=0,yi=0,Ir=!0,Gc=1,Bc=-1,Ge=!1,cl="HIGH",hl=!0,Ki=!0,Wr=!1,Vs=innerWidth>900,ul="ORBIT",Ta=null;const on={V:250,alpha:6,beta:0,RH:75,Tc:15,slow:8,slice:45},Si={lines:!0,skin:!0,slice:!0,cloud:!0},Fo=()=>se.site==="runway"?{kind:"runway",...se.runway}:{kind:"hangar",...se.hangar},ei=zt("gl"),Yn=new Kd({canvas:ei,antialias:!1,powerPreference:"high-performance"});Yn.toneMapping=Zc;Yn.shadowMap.type=pd;const Je=new sh,H0=new Lc(Yn),_S=H0.fromScene(new hv,.04).texture,bS=(()=>{const n=new sh,t=new Do;t.scale.setScalar(1e3),n.add(t);const e=t.material.uniforms;e.turbidity.value=6,e.rayleigh.value=1.4,e.mieCoefficient.value=.004,e.mieDirectionalG.value=.82,e.sunPosition.value.setFromSphericalCoords(1,In*56,In*215);const i=new Ht(new ze(4e3,4e3),new Ve({color:5595711}));return i.rotation.x=-Math.PI/2,i.position.y=-5,n.add(i),H0.fromScene(n,0,1,3e3).texture})(),ti=new Pn(45,2,.3,3e4),Ra=new iv(11124680,2761756,.6);Je.add(Ra);const V0=new mh(16774376,2.4);V0.position.set(-30,50,40);const X0=new mh(10475775,1.2);X0.position.set(40,20,-60);const fl=new cv(400,80,1915456,991525);fl.material.transparent=!0;fl.material.opacity=.6;const dl=new Ce;dl.add(V0,X0,fl);dl.visible=!1;Je.add(dl);const Pa=new o0(16747050,0,30,2);Je.add(Pa);const j0=new Ht(new zn(2500,32,16),new pn({side:_n,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vP; void main(){ float h = vP.y;
    vec3 c = mix(vec3(.030,.045,.055), vec3(.006,.011,.016), smoothstep(0., .45, h));
    c += vec3(.10,.065,.035) * exp(-abs(h) * 14.) * .5; c = mix(c, vec3(.02,.025,.028), step(h, -.01));
    gl_FragColor = vec4(c, 1.); }`}));Je.add(j0);const Lh=new Ce,Ah=new Ce,Ro=new Ce,zo=new Ce,Wc=new Ce,cs=new Ce,Nr=new Ce;Je.add(Lh,Ah,Ro,zo,Wc);const Ie=new lS(ti,ei),TS=(()=>{const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);return e.addColorStop(0,"rgba(0,0,0,.85)"),e.addColorStop(.5,"rgba(0,0,0,.45)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new ni(n)})(),Ri=new Ht(new ze(1,1),new Ve({map:TS,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-10}));Ri.rotation.order="YXZ";Ri.rotation.x=-Math.PI/2;Je.add(Ri);const Dr=new Eh(Je,{n:600,size:1.6,color:13225938,grow:3,drag:.97,opacity:.42}),Po=new Eh(Je,{n:400,size:.22,color:16752712,additive:!0,grow:-.6,drag:.985,gravity:-9.8,opacity:1}),pl=new Eh(Je,{n:400,size:1.2,color:9276032,grow:2.5,drag:.96,opacity:.3}),Ms=new mv(Yn,new Xn(2,2,{type:fi,samples:4}));Ms.addPass(new gv(Je,ti));const Y0=new Py(Je,ti);Ms.addPass(Y0);const Mo=new Iy(Yn,Je),qa=new Gr(new Tt(256,256),.35,.5,.9);Ms.addPass(qa);Ms.addPass(new c0);const ml=cS();Ms.addPass(ml);const Z0={LOW:{pr:1,shadow:!1,bloom:!1,map:512,refl:!1,finish:!1,pip:{samples:0,every:2}},MED:{pr:1.25,shadow:!0,bloom:!0,map:1024,refl:!1,finish:!0,pip:{samples:4,every:2}},HIGH:{pr:2,shadow:!0,bloom:!0,map:2048,refl:!0,finish:!0,pip:{samples:4,every:1}}},sn={x:0,y:0,tx:0,ty:0};function gl(n){const t=ei.clientWidth,e=ei.clientHeight;if(sn.tx=sn.ty=0,innerWidth>900&&(Ge||Ie.mode!=="COCKPIT")){const i=Ki?zt("left").offsetLeft+zt("left").offsetWidth:0,s=Ki?t-zt("right").offsetLeft:0,r=zt("top").getBoundingClientRect().bottom,o=Ge?0:e-zt("hud").getBoundingClientRect().top;sn.tx=(s-i)/2,sn.ty=(o-r)/2}n===!0&&(sn.x=sn.tx,sn.y=sn.ty,Ch())}function Ch(){const n=ei.clientWidth,t=ei.clientHeight;Math.abs(sn.x)+Math.abs(sn.y)<.05?ti.clearViewOffset():ti.setViewOffset(n,t,sn.x,sn.y,n,t)}function wS(n){const t=sn.tx-sn.x,e=sn.ty-sn.y;if(Math.abs(t)+Math.abs(e)<.05)return;const i=Math.abs(t)+Math.abs(e)<.5?1:1-Math.exp(-n*7);sn.x+=t*i,sn.y+=e*i,Ch()}function K0(){const n=ei.clientWidth,t=ei.clientHeight;Yn.setSize(n,t,!1),Ms.setSize(n,t),ti.aspect=n/t,ti.updateProjectionMatrix(),gl(!0),Qn=null}function q0(){const n=Z0[cl],t=Math.min(devicePixelRatio,n.pr);Yn.setPixelRatio(t),Ms.setPixelRatio(t),K0();const e=Yn.shadowMap.enabled!==n.shadow;Yn.shadowMap.enabled=n.shadow,qa.enabled=n.bloom,ml.enabled=n.finish,Hc(),Mo.configure(n.pip),e&&Je.traverse(i=>{i.material&&[].concat(i.material).forEach(s=>s.needsUpdate=!0)})}function Hc(){const n=Z0[cl],t=(e,i)=>{e.shadow.mapSize.x!==i&&(e.shadow.mapSize.set(i,i),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null))};Vn&&(Vn.setReflect(n.refl&&!Ge&&se.site==="hangar"),Vn.spots.forEach((e,i)=>{e.castShadow=n.shadow&&i<2,t(e,n.map)})),$n&&($n.sun.castShadow=n.shadow,t($n.sun,n.map*2))}new ResizeObserver(K0).observe(ei);let sd="";function Q0(){const n=se.site==="runway"&&!Ge,t=`${se.site}|${Ge}`;if(t===sd)return;sd=t,Lh.visible=!Ge&&se.site==="hangar",Ah.visible=n,j0.visible=!n,dl.visible=Ge,Je.background=n?null:new te(329995);const e=Math.max(se.hangar.L*1.6,260);Je.fog=n?new nh(11846605,75e-6):new ih(462096,e,e*4),Je.environment=n?bS:_S,Je.environmentIntensity=n?1:.55,Ra.color.set(n?12900584:11124680),Ra.groundColor.set(n?5198390:2761756),Ra.intensity=n?.85:.6,Yn.toneMappingExposure=n?.58:1.12,qa.strength=n?.12:.35,qa.threshold=n?.97:.9,ml.uniforms.uVig.value=n?.22:.34,Ri.material.opacity=n?.3:.75,document.body.classList.toggle("site-runway",se.site==="runway"),zt("siteHangar").classList.toggle("on",se.site==="hangar"),zt("siteRunway").classList.toggle("on",se.site==="runway"),zt("hRearL").textContent=se.site==="runway"?"Runway left":"To rear wall",document.querySelectorAll("#povbar button").forEach(i=>{i.lastChild.textContent=G0(i.dataset.m,se.site==="runway")}),ve!=null&&ve.cockpit&&ve.cockpit.setDay(n),q0()}const Vc={NOMINAL:()=>{},"WING HIT":(n,t)=>Object.assign(t.ac,{dR:70,dT:20,fuelPct:30}),"GEAR FAIL":(n,t)=>{Object.assign(t.ac,{gear:10,fuelPct:20}),t.runway.cable=!!n.hook},"ENGINE OUT":(n,t)=>Object.assign(t.ac,{dE:85,dL:15}),HEAVY:(n,t)=>Object.assign(t.ac,{mass:n.mass.max,fuelPct:100})},Rh={hangar:{...Vc,"TIGHT BAY":(n,t)=>{t.hangar={L:Math.max(50,Math.round(n.hangar.L*.62/5)*5),W:Math.round(n.hangar.W*.75),H:Math.max(Math.ceil(n.tailH+2),Math.round(n.hangar.H*.8))},t.ac.dR=25}},runway:{...Vc,CROSSWIND:(n,t)=>Object.assign(t.runway,{cross:Math.round(n.approach.xwind*.9),head:8}),"SHORT RUNWAY":(n,t)=>Object.assign(t.runway,{L:1600,head:0}),TAILWIND:(n,t)=>Object.assign(t.runway,{head:-10})}},J0=n=>n.charAt(0)+n.slice(1).toLowerCase();function $0(){zt("presets").innerHTML=Object.keys(Rh[se.site]).map(n=>`<button data-p="${n}">${J0(n)}</button>`).join(""),Ph()}function Hr(n,t=!1){const e=Uo[se.type];se.ac=f0(e),se.hangar={...e.hangar},t||(se.runway={L:2700,W:45,head:5,cross:0,cable:!1}),e.hook||(se.runway.cable=!1),se.preset=n,(Rh[se.site][n]||Vc.NOMINAL)(e,se),CS.sync(e),tp(),Ph()}const Ph=()=>document.querySelectorAll("#presets button").forEach(n=>n.classList.toggle("on",n.dataset.p===se.preset));let _i=null,rd="";function tp(n){n&&(se.preset="",Ph()),ue=Uo[se.type];const t=Fo();if(Le=Iv(ue,se.ac,t),dn=Ov(ue,se.ac,t,Le),_i=null,cs.removeFromParent(),Nr.removeFromParent(),ve==null||ve.release(),al(Wc),ve=I0(ue,se.ac,{lite:Yn.capabilities.maxTextureSize<4096}),Wc.add(ve.group),Bc=-1,ve.cockpit.setDay(se.site==="runway"&&!Ge),Ia=-1e9,se.site==="hangar"){const e=`${t.L}|${t.W}|${t.H}`;e!==nd&&(Vn=Ny(Lh,t),nd=e,Hc()),Dy(Ro,t,Le),Je.fog&&Je.fog.isFog&&(Je.fog.near=Math.max(t.L*1.6,260),Je.fog.far=Je.fog.near*4)}else{$n||($n=zy(Ah),Hc());const e=`${t.L}`;e!==id&&($n.setRunway(t),id=e),$n.setWind(t.head,t.cross),Gy(Ro,t,Le)}Uy(zo,dn,Le,ue,ve,se.ac.gear),(Ie.mode==="COCKPIT"||Vs)&&(zt("pipName").textContent=zt("ckName").textContent=ue.short),ve.body.add(cs,Nr),xS(Le,ue,dn,t),zt("specs").textContent=pS(ue),rd!==se.type&&(RS.set(se.type),rd=se.type),rn=yi=0,ko(),xl(),Q0(),Ge?Go():Wr&&Nh()}const ko=()=>{Dr.reset(),Po.reset(),pl.reset()},Ih=aS(),ep=[{k:"V",l:"Airspeed",u:"m/s",min:40,max:330,step:5},{k:"alpha",l:"Angle of attack",u:"°",min:0,max:35,step:1},{k:"beta",l:"Sideslip",u:"°",min:-12,max:12,step:1},{k:"RH",l:"Relative humidity",u:"%",min:10,max:100,step:1},{k:"Tc",l:"Air temperature",u:"°C",min:-30,max:35,step:1},{k:"slice",l:"Slice station (nose → wake)",u:"%",min:0,max:100,step:1},{k:"slow",l:"Slow motion",u:"×",min:1,max:40,step:1}];zt("flowctl").innerHTML=ep.map(n=>Ca("f_"+n.k,n.l)).join("");for(const n of ep){const t=zt("f_"+n.k),e=zt("f_"+n.k+"_o");Object.assign(t,{min:n.min,max:n.max,step:n.step,value:on[n.k]});const i=()=>{e.textContent=`${t.value} ${n.u}`,B0(t)};i(),t.oninput=()=>{on[n.k]=+t.value,i(),n.k==="slow"?z0(zt("legend"),on.V,on.slow):((n.k==="alpha"||n.k==="beta")&&xl(),Go())}}zt("labtog").innerHTML=[["lines","Streamlines"],["skin","Surface speed"],["slice","Slice plane"],["cloud","Condensation"]].map(([n,t])=>`<button data-k="${n}" class="on">${t}</button>`).join("");zt("labtog").onclick=n=>{const t=n.target.closest("button");t&&(Si[t.dataset.k]=!Si[t.dataset.k],t.classList.toggle("on",Si[t.dataset.k]),Go())};let od=0,Xc=null,vo=null,ad=0;const ES=()=>ue.z1-(ue.length+8*ue.span/11.2)*on.slice/100;function Go(){clearTimeout(od),zt("chipLab").textContent="Computing flow field…",od=setTimeout(()=>{if(!Ge)return;_i&&(_i(),_i=null);const n=Si.skin?jy(ve):null;Ih.request("lab",{type:ue.id,V:on.V,alpha:on.alpha,beta:on.beta,n:Si.lines?1200:1,env:Si.cloud?{V:on.V,Tc:on.Tc,RH:on.RH}:null,slice:Si.slice?ES():null,surface:n?{pos:n.pos,nrm:n.nrm}:null},t=>LS(t,n))},120)}function LS(n,t){!Ge||n.type!==ue.id||(Za(cs),Xc=Si.lines?F0(cs,n):null,n.cloud&&Si.cloud&&Vy(cs,n.cloud),n.slice&&Xy(cs,n.slice,ue.model.fus.st.find(e=>e[1]>0)[3]),_i&&(_i(),_i=null),n.surface&&t&&(_i=Yy(t,n.surface)),n.cloud&&(zt("chain").innerHTML=yS(n.cloud.stats,on.V)),zt("aero").innerHTML=SS(n,ue,Le.mass),z0(zt("legend"),on.V,on.slow),zt("chipLab").textContent=`${ue.name} · ${on.V} m/s · ${on.alpha}° AoA${on.beta?` · ${on.beta}° sideslip`:""} · ${Si.lines?"1,200 streamlines":"streamlines off"}${Ih.threaded?"":" · main thread"}`)}function Nh(){if(Za(Nr),vo=null,!Wr||Ge)return;const n=Le.vapp*yn,t=Le.mode==="VERTICAL"?2:ue.approach.aoa;Ih.request("sim",{type:ue.id,V:n,alpha:t,beta:0,n:520},e=>{!Wr||Ge||e.type!==ue.id||(Za(Nr),vo=F0(Nr,e,1.6))})}function xl(){ve&&(ve.gearG.visible=!Ge,Ge&&(ve.group.position.set(0,0,0),ve.group.rotation.set(on.alpha*In,on.beta*In,0)),fl.position.y=-ue.tailH*1.4,np())}function Dh(n){n&&Ie.mode==="COCKPIT"&&Ii(ul),Ge=n,document.body.classList.toggle("lab",n),Ro.visible=zo.visible=!n&&hl,cs.visible=n,Nr.visible=!n,zt("modeSim").classList.toggle("on",!n),zt("modeLab").classList.toggle("on",n),!n&&_i&&(_i(),_i=null,Za(cs)),n?(Ie.set("LAB"),Ie.auto=!0,Go()):(Ii("ORBIT"),Nh()),Ri.visible=!n,xl(),Q0(),ko(),rn=yi=0,requestAnimationFrame(gl)}zt("modeSim").onclick=()=>Dh(!1);zt("modeLab").onclick=()=>Dh(!0);let Mc=0;const AS=()=>{Mc||(Mc=requestAnimationFrame(()=>{Mc=0,tp(!0)}))},CS=uS({ac:zt("ctlAc"),hangar:zt("ctlHg"),runway:zt("ctlRw")},se,AS),RS=dS(zt("fleet"),u0,n=>{n!==se.type&&(se.type=n,Hr("NOMINAL",!0))});zt("presets").onclick=n=>{const t=n.target.closest("button");t&&Hr(t.dataset.p)};const Uh=n=>{n!==se.site&&(se.site=n,$0(),Hr("NOMINAL"),Ii(Ie.mode==="COCKPIT"?"COCKPIT":"ORBIT"))};zt("siteHangar").onclick=()=>Uh("hangar");zt("siteRunway").onclick=()=>Uh("runway");zt("povbar").innerHTML=Ka.map((n,t)=>`<button data-m="${n}"><kbd>${t+1}</kbd>${G0(n,!1)}</button>`).join("");function Ii(n){const t=Ie.mode,e=n==="COCKPIT"&&!Ge;t!=="COCKPIT"&&t!=="LAB"&&Ka.includes(t)&&(ul=t),Ie.set(n),document.querySelectorAll("#povbar button").forEach(i=>{const s=i.dataset.m===n;i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)}),document.body.classList.toggle("cockpit",e),e&&t!=="COCKPIT"?(Ta=Ki,Ki&&Io(!1)):!e&&t==="COCKPIT"&&Ta!==null&&(Ta&&!Ki&&Io(!0),Ta=null),xl(),gl()}let Qn=null,Ia=-1e9;const Qa=()=>Vs&&!Ge&&Ie.mode!=="COCKPIT";function np(){const n=Qa();zt("pip").hidden=!n,zt("pipTog").classList.toggle("on",Vs),zt("pipTog").setAttribute("aria-pressed",Vs),Qn=null,ue&&(zt("pipName").textContent=zt("ckName").textContent=ue.short)}const Ml=n=>{Vs=n,n&&Ie.mode==="COCKPIT"&&Ii(ul),np()},Oh=()=>Ii("COCKPIT"),jc=()=>Ii(ul);zt("pipTog").onclick=()=>Ml(Ie.mode==="COCKPIT"?!0:!Vs);zt("pipClose").onclick=()=>Ml(!1);zt("pipExpand").onclick=Oh;zt("ckExit").onclick=jc;zt("ckCentre").onclick=()=>Ie.centre();{const n=zt("pipView");let t=null;n.onpointerdown=e=>{t=[e.clientX,e.clientY],n.setPointerCapture(e.pointerId)},n.onpointerup=n.onpointercancel=()=>t=null,n.onpointermove=e=>{t&&(Ie.turn(e.clientX-t[0],e.clientY-t[1],.3),t=[e.clientX,e.clientY])},n.ondblclick=Oh}new ResizeObserver(()=>Qn=null).observe(zt("pip"));addEventListener("scroll",()=>Qn=null,{passive:!0});zt("povbar").onclick=n=>{const t=n.target.closest("button");t&&Ii(t.dataset.m)};zt("quality").onchange=n=>{cl=n.target.value,q0()};const Fh=n=>{hl=n,zt("ovl").classList.toggle("on",n),zt("ovl").setAttribute("aria-pressed",n),Ro.visible=zo.visible=n&&!Ge},Io=n=>{Ki=n,zt("pnl").classList.toggle("on",n),zt("pnl").setAttribute("aria-pressed",n),document.body.classList.toggle("nopanels",!n),gl()},zh=n=>{Wr=n,zt("flw").classList.toggle("on",n),zt("flw").setAttribute("aria-pressed",n),Nh()};zt("ovl").onclick=()=>Fh(!hl);zt("pnl").onclick=()=>Io(!Ki);zt("flw").onclick=()=>zh(!Wr);const kh=n=>{Ir=n,zt("play").setAttribute("aria-label",n?"Pause":"Play"),zt("playIcon").setAttribute("d",n?"M4 3h3v10H4zM9 3h3v10H9z":"M4 2.5v11L13 8z")};zt("play").onclick=()=>kh(!Ir);zt("restart").onclick=()=>{rn=yi=0,ko()};zt("speed").onchange=n=>{Gc=+n.target.value};zt("scrub").oninput=n=>{rn=yi=n.target.value/1e3*dn.duration,ko()};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||n.target.tagName==="SELECT"||n.metaKey||n.ctrlKey||n.altKey||n.code==="Space"&&n.target.tagName==="BUTTON")return;const t=+n.key-1;!Ge&&t>=0&&t<Ka.length&&Ii(Ka[t]),n.code==="Space"&&!Ge&&(n.preventDefault(),kh(!Ir)),(n.key==="o"||n.key==="O")&&Fh(!hl),(n.key==="h"||n.key==="H")&&Io(!Ki),(n.key==="a"||n.key==="A")&&!Ge&&zh(!Wr),(n.key==="c"||n.key==="C")&&!Ge&&Ml(Ie.mode==="COCKPIT"?!0:!Vs),(n.key==="f"||n.key==="F")&&!Ge&&(Ie.mode==="COCKPIT"?jc():Oh()),n.key==="Escape"&&Ie.mode==="COCKPIT"&&jc()});const ip=Ai(),je=(n,t)=>n+Math.random()*(t-n);function ld(){const n=[];for(const[t,e]of ue.model.gear)if(t!==0)for(const i of[1,-1])n.push(ve.body.localToWorld(Ai(i*t,-ve.rideH,e)).setY(.08));return n}function PS(n){const t=dn.samples[dn.events.td].t,e=Math.max(1,ue.span/11);if(yi<t&&rn>=t&&(Ie.kick=Le.mode==="VERTICAL"?.35:Le.belly?1.4:ue.approach.flare?.8:1.3,Le.mode!=="VERTICAL"))for(const s of ld())for(let r=0;r<26;r++)Dr.emit(s,Ai(je(-2,2)*e,je(.3,1.6),je(2,6)),je(1.6,3.2));const i=dn.events.cable;if(i>=0&&yi<dn.samples[i].t&&rn>=dn.samples[i].t&&(Ie.kick=1.2),n.phase==="IMPACT"&&yi<rn&&Ha(dn,yi).phase!=="IMPACT"){Ie.kick=2;const s=ve.group.position;for(let r=0;r<120;r++)Po.emit(s,Ai(je(-8,8),je(1,7),je(0,6)),je(.4,1.1))}if((n.phase==="ROLLOUT"||n.phase==="ARRESTED"||n.phase==="OVERRUN")&&n.v>3){const s=ld();if(Le.belly){for(let r=0;r<6;r++){const o=s[r%s.length];Po.emit(o,Ai(je(-3,3),je(.5,3.5),n.v*je(.15,.4)),je(.25,.7))}Math.random()<.5&&Dr.emit(s[0],Ai(je(-1,1),je(.2,.8),je(0,2)),je(1.5,3))}else if(rn-t<1.4&&Math.random()<.6)for(const r of s)Dr.emit(r,Ai(je(-.6,.6),je(.1,.5),je(1,3)),je(1,2))}if(ue.model.rotors&&(n.phase==="APPROACH"||n.phase==="DESCENT")&&n.alt<12){const s=ve.group.position,r=Math.round((1-n.alt/12)*8);for(let o=0;o<r;o++){const a=Math.random()*6.283,l=je(1,4);pl.emit(ip.set(s.x+Math.cos(a)*l,.2,s.z+Math.sin(a)*l),Ai(Math.cos(a)*je(5,10),je(.2,1.2),Math.sin(a)*je(5,10)),je(1,2.2))}}Pa.position.copy(ve.group.position),Pa.position.y=.4,Pa.intensity=Le.belly&&/ROLLOUT|ARRESTED|OVERRUN/.test(n.phase)&&n.v>3?je(30,90):0}const IS=()=>se.site==="runway"&&!!Le.cable;function sp(n,t){const e=Sh(ue,se.ac.gear,n);ve.group.position.set(n.x,e.y,-n.s),ve.setGear(e.ext,n.phase==="APPROACH"?0:n.s-Le.td),ve.setHook(IS(),e.y,n.pitch),ve.group.rotation.set(n.pitch*In,-n.heading*In,-n.bank*In);const i=Math.max(0,1-n.alt/(ue.span*.9));Ri.visible=i>0&&!Ge,Ri.position.set(n.x,.035,-n.s),Ri.rotation.y=-n.heading*In,Ri.scale.set(ue.span*(.9+n.alt*.05),ue.length*(1+n.alt*.05),1),Ri.material.opacity=i*(se.site==="runway"?.3:.75);const s=n.phase==="IMPACT"&&Math.floor(t/250)%2?1:0;s!==Bc&&(Bc=s,ve.mats.forEach(r=>r.emissive.setHex(s?9054720:r.userData.e)))}function NS(n){zt("hPhase").textContent=J0(n.phase),zt("hIas").textContent=vi(Math.round(n.v/yn)),zt("hAlt").textContent=n.alt.toFixed(1),zt("hVs").textContent=n.vs.toFixed(1);const t=Fo(),e=t.kind==="runway"?t.L-n.s:t.L-n.s-ue.length/2;zt("hRear").textContent=vi(Math.round(e)),zt("tcode").textContent=`${Math.min(rn,dn.duration).toFixed(1)} / ${dn.duration.toFixed(1)} s`}let cd={pitch:0};function rp(n){const t=Fo(),e=t.kind==="runway",i=Math.atan2(-n.vs,Math.max(1,n.gs))/In,s=n.alt>.3,r=n.phase==="APPROACH"?.78:n.phase==="DESCENT"?.92:n.phase==="ROLLOUT"&&n.v>10&&ue.aero.reverse?.85:.62,o=ue.engine.count,a=Array.from({length:o},(f,u)=>{const d=o===1?se.ac.dE>=70:se.ac.dE>=50&&u===o-1,g=o===1||u===o-1?se.ac.dE/100:0,x=d?.12:r*(1-.12*g),m=Math.sin(rn*3+u*2)*.004;return{rpm:100*(x+m)*(d?1:1.06),egt:d?190:380+520*x+220*g,ff:d?0:ue.engine.dry*1e3*x*x*.075*(1+g*.2)/(ue.engine.dry>100?1.7:1),noz:d?5:n.phase==="APPROACH"?34:78}}),l=Le.aimS??Le.td,c=l-n.s,h=c>30?Math.atan2(n.alt,c)/In:Le.glide;return{t:rn,ias:n.v/yn,gs:n.gs/yn,alt:Math.max(0,n.alt*3.28084),vs:n.vs*196.85,pitch:n.pitch,roll:n.bank,hdg:(e?270:0)-n.heading,trk:-(n.heading-(n.crab||0)),course:e?270:0,aoa:s?n.pitch+i:n.pitch,aoaRef:ue.approach.aoa,drift:-(n.crab||0),fuel:se.ac.fuelPct/100*ue.fuelMax,fuelMax:ue.fuelMax,mass:Le.mass,eng:a,gear:se.ac.gear,dmg:se.ac,phase:n.phase,s:n.s,x:n.x,L:t.L,W:t.W,runway:e,stop:Le.td+Le.rollout,head:t.head||0,cross:t.cross||0,loc:Math.max(-2.5,Math.min(2.5,n.x/Math.max(6,Math.abs(c)*.012))),gsDev:s?Math.max(-2.5,Math.min(2.5,(h-Le.glide)/.35)):0,cable:!!Le.cable,vapp:Le.vapp,vertical:Le.mode==="VERTICAL"}}const lo=Ai();function op(n,t,e,i,s){const r=se.site==="runway",o=ue.model.cockpit;lo.copy(ve.body.localToWorld(Ai(o.x,o.y,o.z+2e3)));const a=e.worldToLocal(ip.copy(lo)).z>0;lo.project(e);const l=s/2/Math.tan(e.fov*In/2)*In,c=Math.atan2(-n.vs,Math.max(1,n.gs))/In;let h=null;if(r&&$n&&n.s<Oe.aim){const f=ve.group.position,u=Math.hypot(f.x+30,f.z+Oe.aim),d=Math.atan2(f.y-.8,u)/In;h="PAPI "+[3.5,3.17,2.83,2.5].map(g=>d>g?"W":"R").join("")}hS(t,{type:ue,ppd:l,behind:a,cx:(lo.x*.5+.5)*i,cy:(-lo.y*.5+.5)*s,ias:n.v/yn,alt:n.alt,vs:n.vs,pitch:n.pitch,bank:n.bank,heading:(r?270:0)-n.heading,aoa:n.alt>.3?n.pitch+c:n.pitch,drift:-(n.crab||0),glide:Le.glide,phase:n.phase,runway:r,papi:h,vertical:Le.mode==="VERTICAL"})}function DS(n){const t=ei.clientHeight;if(!Qn){const r=zt("pipView").getBoundingClientRect(),o=ei.getBoundingClientRect();Qn={x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height}}if(Qn.w<8||Qn.y+Qn.h<0||Qn.y>t)return;const e=[Dr,Po,pl],i=e.map(r=>r.mat.uniforms.uScale.value),s=se.site==="hangar"&&Vn.refl.visible;Mo.place(ue,ve.group,Ie.look),Mo.render(Qn,t,{before(r,o){const a=o/(2*Math.tan(r.fov*In/2));e.forEach(l=>l.mat.uniforms.uScale.value=a),s&&(Vn.refl.visible=!1),se.site==="hangar"&&Vn.update(r.position)},after(){e.forEach((r,o)=>r.mat.uniforms.uScale.value=i[o]),s&&(Vn.refl.visible=!0),se.site==="hangar"&&Vn.update(ti.position)}}),op(n,zt("pipHud"),Mo.cam,Qn.w,Qn.h)}let hd=performance.now(),ud=0,wa=0,fd=0;function ap(n){requestAnimationFrame(ap);const t=Math.min(.05,(n-hd)/1e3);hd=n,ml.uniforms.uTime.value=n%1e4/1e3;const e=Fo();let i=null;if(wS(t),Ge)ve.update(t,n/1e3,{thrust:!0}),Xc&&(Xc.uniforms.uTime.value=n/1e3/on.slow),Ie.update(t,ve.group,{site:e,A:Le,type:ue});else{yi=rn,Ir&&(rn+=t*Gc,rn>dn.duration+1.5&&(rn=yi=0,ko())),i=Ha(dn,rn),sp(i,n),ve.update(t,n/1e3,{fast:i.alt>1||i.phase==="DESCENT",thrust:i.phase==="APPROACH"||i.phase==="DESCENT"||i.phase==="ROLLOUT"&&i.v>10}),Ie.update(t,ve.group,{site:e,A:Le,type:ue,env:$n}),Ir&&PS(i),vo&&(ad+=t*Gc*i.v/Math.max(1,Le.vapp*yn)/4,vo.uniforms.uTime.value=ad,vo.uniforms.uOpacity.value=Math.min(1,i.v/(Le.vapp*yn*.6))*(i.phase==="STOPPED"?0:1)),se.site==="hangar"?(Vn.tick(n),Vn.update(ti.position),wa%12===0&&US()):$n&&($n.tick(n,ve.group.position),$n.follow(ve.group.position,ti.position)),Ie.mode==="COCKPIT"&&op(i,zt("hud2d"),ti,ei.clientWidth,ei.clientHeight);const r=Ie.mode==="COCKPIT"||Qa();(r||Ia<0)&&(ve.cockpit.draw(rp(i),n,Ia<0?0:cl==="LOW"?160:80),Ia=n),r&&t>0&&(ve.cockpit.controls(t,(i.pitch-cd.pitch)/Math.max(t,1/120),i.bank),cd.pitch=i.pitch);for(const o of zo.children)o.userData.approach&&(o.visible=Ie.mode!=="CHASE");n-ud>50&&(ud=n,NS(i),Ki&&MS(zt("map"),e,ue,Le,dn,i),vS(zt("prof"),dn,rn),Ir&&(zt("scrub").value=1e3*Math.min(1,rn/dn.duration)))}const s=Yn.domElement.height/(2*Math.tan(ti.fov*In/2));Dr.update(t,s),Po.update(t,s),pl.update(t,s),Y0.enabled=Ie.inside&&!Ge,Ms.render(),i&&Qa()&&DS(i),wa++,n-fd>1e3&&(zt("fps").textContent=`${wa} fps`,wa=0,fd=n),zt("loading").classList.contains("done")||zt("loading").classList.add("done")}function US(){if(!Vn||!Yn.shadowMap.enabled)return;const n=ve.group.position,t=[...Vn.spots].sort((e,i)=>e.position.distanceToSquared(n)-i.position.distanceToSquared(n)).slice(0,2);for(const e of Vn.spots)e.castShadow=t.includes(e)}Je.traverse(n=>{n.isLight&&n.layers.enableAll()});$0();Hr("NOMINAL");Ii("ORBIT");requestAnimationFrame(ap);window.__three={renderer:Yn,scene:Je,camera:ti,rig:Ie,viewport:Mo};window.__ops={settle(){const n=Ie.kick;Ge||sp(Ha(dn,rn),performance.now());for(let t=0;t<8;t++)Ie.update(1,ve.group,{site:Fo(),A:Le,type:ue,env:$n});Ie.kick=n,sn.x=sn.tx,sn.y=sn.ty,Ch()},setMode:Ii,setLab:Dh,setPip:Ml,get pip(){return Qa()},instruments:()=>rp(Ha(dn,rn)),setOverlays:Fh,setPanels:Io,setAirflow:zh,setSite:Uh,applyPreset:Hr,setPlaying:kh,state:se,FLOW:on,SHOW:Si,scheduleFlow:Go,pick(n){se.type=n,Hr("NOMINAL",!0)},ids:Object.keys(Uo),presets:()=>Object.keys(Rh[se.site]),get model(){return ve},get lab(){return Ge},get t(){return rn},set t(n){rn=yi=n},get path(){return dn},get A(){return Le}};
