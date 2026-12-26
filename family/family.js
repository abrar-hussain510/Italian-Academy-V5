(()=>{var Yu=0,zc=1,$u=2;var Jh=1,$r=2,ni=3,Ri=0,on=1,en=2,Ei=0,Ps=1,Vc=2,Hc=3,Gc=4,Zu=5,Yi=100,Ju=101,Ku=102,ju=103,Qu=104,ed=200,td=201,nd=202,id=203,Ha=204,Ga=205,sd=206,od=207,rd=208,ad=209,ld=210,cd=211,hd=212,ud=213,dd=214,Wa=0,qa=1,Xa=2,Us=3,Ya=4,$a=5,Za=6,Ja=7,Kh=0,fd=1,pd=2,Ci=0,md=1,gd=2,yd=3,jh=4,_d=5,vd=6,fc=7;var Qh=300,Os=301,Fs=302,Ka=303,ja=304,Zr=306,Qa=1e3,Zi=1001,el=1002,Un=1003,xd=1004;var Wo=1005;var Vn=1006,ra=1007;var Ji=1008;var li=1009,eu=1010,tu=1011,mo=1012,pc=1013,Ki=1014,si=1015,Ro=1016,mc=1017,gc=1018,Bs=1020,nu=35902,iu=1021,su=1022,Nn=1023,ou=1024,ru=1025,Ls=1026,zs=1027,au=1028,yc=1029,lu=1030,_c=1031;var vc=1033,_r=33776,vr=33777,xr=33778,br=33779,tl=35840,nl=35841,il=35842,sl=35843,ol=36196,rl=37492,al=37496,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,yl=37817,_l=37818,vl=37819,xl=37820,bl=37821,Mr=36492,Ml=36494,Sl=36495,cu=36283,wl=36284,Tl=36285,Al=36286;var Sr=2300,El=2301,aa=2302,Wc=2400,qc=2401,Xc=2402;var bd=3200,Md=3201;var hu=0,Sd=1,Ti="",Jt="srgb",Ws="srgb-linear",Jr="linear",St="srgb";var ds=7680;var Yc=519,wd=512,Td=513,Ad=514,uu=515,Ed=516,Cd=517,Id=518,Rd=519,Cl=35044;var $c="300 es",oi=2e3,wr=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,Il=180/Math.PI;function ri(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Kt(n,e,t){return Math.max(e,Math.min(t,n))}function kd(n,e){return(n%e+e)%e}function ca(n,e,t){return(1-t)*n+t*e}function zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class n{constructor(e,t,i,s,o,r,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,h)}set(e,t,i,s,o,r,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],E=s[1],S=s[4],y=s[7],k=s[2],A=s[5],w=s[8];return o[0]=r*_+a*E+l*k,o[3]=r*m+a*S+l*A,o[6]=r*p+a*y+l*w,o[1]=h*_+c*E+u*k,o[4]=h*m+c*S+u*A,o[7]=h*p+c*y+u*w,o[2]=d*_+f*E+g*k,o[5]=d*m+f*S+g*A,o[8]=d*p+f*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*r*c-t*a*h-i*o*c+i*a*l+s*o*h-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=c*r-a*h,d=a*l-c*o,f=h*o-r*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*h-c*i)*_,e[2]=(a*i-s*r)*_,e[3]=d*_,e[4]=(c*t-s*l)*_,e[5]=(s*o-a*t)*_,e[6]=f*_,e[7]=(i*l-h*t)*_,e[8]=(r*t-i*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let l=Math.cos(o),h=Math.sin(o);return this.set(i*l,i*h,-i*(l*r+h*a)+r+e,-s*h,s*l,-s*(-h*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ha=new st;function du(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){let n=Tr("canvas");return n.style.display="block",n}var Zc={};function co(n){n in Zc||(Zc[n]=!0,console.warn(n))}function Ld(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function Dd(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nd(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mt={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(n.r=ai(n.r),n.g=ai(n.g),n.b=ai(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?Jr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jc=[.64,.33,.3,.6,.15,.06],Kc=[.2126,.7152,.0722],jc=[.3127,.329],Qc=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[Ws]:{primaries:Jc,whitePoint:jc,transfer:Jr,toXYZ:Qc,fromXYZ:eh,luminanceCoefficients:Kc,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:Jc,whitePoint:jc,transfer:St,toXYZ:Qc,fromXYZ:eh,luminanceCoefficients:Kc,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var fs,Rl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fs===void 0&&(fs=Tr("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ai(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ua(s[r].image)):o.push(ua(s[r]))}else o=ua(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function ua(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Od=0,vn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zi,s=Zi,o=Vn,r=Ji,a=Nn,l=li,h=n.DEFAULT_ANISOTROPY,c=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ri(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Qh;vn.DEFAULT_ANISOTROPY=1;var Tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,y=(f+1)/2,k=(p+1)/2,A=(c+d)/4,w=(u+_)/4,I=(g+m)/4;return S>y&&S>k?S<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(S),s=A/i,o=w/i):y>k?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=A/s,o=I/s):k<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(k),i=w/o,s=I/o),this.set(i,s,o,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-c)/E,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ar(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Er=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||h!==f||c!==g){let m=1-a,p=l*d+h*f+c*g+u*_,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let k=Math.sqrt(S),A=Math.atan2(k,p*E);m=Math.sin(m*A)/k,a=Math.sin(a*A)/k}let y=a*E;if(l=l*m+d*y,h=h*m+f*y,c=c*m+g*y,u=u*m+_*y,m===1-a){let k=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=k,h*=k,c*=k,u*=k}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return e[t]=a*g+c*u+l*f-h*d,e[t+1]=l*g+c*d+h*u-a*f,e[t+2]=h*g+c*f+a*d-l*u,e[t+3]=c*g-a*u-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(o/2),d=l(i/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-h)*f,this._z=(r-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(o-h)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(r-s)/f,this._x=(o+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+r*a+s*h-o*l,this._y=s*c+r*l+o*a-i*h,this._z=o*c+r*h+i*l-s*a,this._w=r*c-i*a-s*l-o*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,h=2*(r*s-a*i),c=2*(a*t-o*s),u=2*(o*i-r*t);return this.x=t+l*h+r*u-a*c,this.y=i+l*c+a*h-o*u,this.z=s+l*u+o*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new B,th=new Pi,ji=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Pn):Pn.fromBufferAttribute(o,r),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Xo.subVectors(this.max,to),ps.subVectors(e.a,to),ms.subVectors(e.b,to),gs.subVectors(e.c,to),vi.subVectors(ms,ps),xi.subVectors(gs,ms),zi.subVectors(ps,gs);let t=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-zi.z,zi.y,vi.z,0,-vi.x,xi.z,0,-xi.x,zi.z,0,-zi.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-zi.y,zi.x,0];return!fa(t,ps,ms,gs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,ps,ms,gs,Xo))?!1:(Yo.crossVectors(vi,xi),t=[Yo.x,Yo.y,Yo.z],fa(t,ps,ms,gs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Kn=[new B,new B,new B,new B,new B,new B,new B,new B],Pn=new B,qo=new ji,ps=new B,ms=new B,gs=new B,vi=new B,xi=new B,zi=new B,to=new B,Xo=new B,Yo=new B,Vi=new B;function fa(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Vi.fromArray(n,o);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=e.dot(Vi),h=t.dot(Vi),c=i.dot(Vi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Fd=new ji,no=new B,pa=new B,go=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fd.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(no,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(pa)),this.expandByPoint(no.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new B,ma=new B,$o=new B,bi=new B,ga=new B,Zo=new B,ya=new B,Cr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ma.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(ma);let o=e.distanceTo(t)*.5,r=-this.direction.dot($o),a=bi.dot(this.direction),l=-bi.dot($o),h=bi.lengthSq(),c=Math.abs(1-r*r),u,d,f,g;if(c>0)if(u=r*l-a,d=r*a-l,g=o*c,u>=0)if(d>=-g)if(d<=g){let _=1/c;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+h}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+h):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ma).addScaledVector($o,d),f}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(o=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(o=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,s,o){ga.subVectors(t,e),Zo.subVectors(i,e),ya.crossVectors(ga,Zo);let r=this.direction.dot(ya),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;bi.subVectors(this.origin,e);let l=a*this.direction.dot(Zo.crossVectors(bi,Zo));if(l<0)return null;let h=a*this.direction.dot(ga.cross(bi));if(h<0||l+h>r)return null;let c=-a*bi.dot(ya);return c<0?null:this.at(c/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class n{constructor(e,t,i,s,o,r,a,l,h,c,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,h,c,u,d,f,g,_,m)}set(e,t,i,s,o,r,a,l,h,c,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),o=1/ys.setFromMatrixColumn(e,1).length(),r=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let d=r*c,f=r*u,g=a*c,_=a*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=f+g*h,t[5]=d-_*h,t[9]=-a*l,t[2]=_-d*h,t[6]=g+f*h,t[10]=r*l}else if(e.order==="YXZ"){let d=l*c,f=l*u,g=h*c,_=h*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=r*h,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){let d=l*c,f=l*u,g=h*c,_=h*u;t[0]=d-_*a,t[4]=-r*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=r*c,t[9]=_-d*a,t[2]=-r*h,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let d=r*c,f=r*u,g=a*c,_=a*u;t[0]=l*c,t[4]=g*h-f,t[8]=d*h+_,t[1]=l*u,t[5]=_*h+d,t[9]=f*h-g,t[2]=-h,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*h,g=a*l,_=a*h;t[0]=l*c,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*l,f=r*h,g=a*l,_=a*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+_,t[5]=r*c,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*c,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,zd)}lookAt(e,t,i){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Mi.crossVectors(i,yn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Mi.crossVectors(i,yn)),Mi.normalize(),Jo.crossVectors(yn,Mi),s[0]=Mi.x,s[4]=Jo.x,s[8]=yn.x,s[1]=Mi.y,s[5]=Jo.y,s[9]=yn.y,s[2]=Mi.z,s[6]=Jo.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],S=i[7],y=i[11],k=i[15],A=s[0],w=s[4],I=s[8],b=s[12],v=s[1],R=s[5],F=s[9],U=s[13],O=s[2],ee=s[6],Y=s[10],ae=s[14],$=s[3],de=s[7],ye=s[11],xe=s[15];return o[0]=r*A+a*v+l*O+h*$,o[4]=r*w+a*R+l*ee+h*de,o[8]=r*I+a*F+l*Y+h*ye,o[12]=r*b+a*U+l*ae+h*xe,o[1]=c*A+u*v+d*O+f*$,o[5]=c*w+u*R+d*ee+f*de,o[9]=c*I+u*F+d*Y+f*ye,o[13]=c*b+u*U+d*ae+f*xe,o[2]=g*A+_*v+m*O+p*$,o[6]=g*w+_*R+m*ee+p*de,o[10]=g*I+_*F+m*Y+p*ye,o[14]=g*b+_*U+m*ae+p*xe,o[3]=E*A+S*v+y*O+k*$,o[7]=E*w+S*R+y*ee+k*de,o[11]=E*I+S*F+y*Y+k*ye,o[15]=E*b+S*U+y*ae+k*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+o*l*u-s*h*u-o*a*d+i*h*d+s*a*f-i*l*f)+_*(+t*l*f-t*h*d+o*r*d-s*r*f+s*h*c-o*l*c)+m*(+t*h*u-t*a*f-o*r*u+i*r*f+o*a*c-i*h*c)+p*(-s*a*c-t*l*u+t*a*d+s*r*u-i*r*d+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],E=u*m*h-_*d*h+_*l*f-a*m*f-u*l*p+a*d*p,S=g*d*h-c*m*h-g*l*f+r*m*f+c*l*p-r*d*p,y=c*_*h-g*u*h+g*a*f-r*_*f-c*a*p+r*u*p,k=g*u*l-c*_*l-g*a*d+r*_*d+c*a*m-r*u*m,A=t*E+i*S+s*y+o*k;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=E*w,e[1]=(_*d*o-u*m*o-_*s*f+i*m*f+u*s*p-i*d*p)*w,e[2]=(a*m*o-_*l*o+_*s*h-i*m*h-a*s*p+i*l*p)*w,e[3]=(u*l*o-a*d*o-u*s*h+i*d*h+a*s*f-i*l*f)*w,e[4]=S*w,e[5]=(c*m*o-g*d*o+g*s*f-t*m*f-c*s*p+t*d*p)*w,e[6]=(g*l*o-r*m*o-g*s*h+t*m*h+r*s*p-t*l*p)*w,e[7]=(r*d*o-c*l*o+c*s*h-t*d*h-r*s*f+t*l*f)*w,e[8]=y*w,e[9]=(g*u*o-c*_*o-g*i*f+t*_*f+c*i*p-t*u*p)*w,e[10]=(r*_*o-g*a*o+g*i*h-t*_*h-r*i*p+t*a*p)*w,e[11]=(c*a*o-r*u*o-c*i*h+t*u*h+r*i*f-t*a*f)*w,e[12]=k*w,e[13]=(c*_*s-g*u*s+g*i*d-t*_*d-c*i*m+t*u*m)*w,e[14]=(g*a*s-r*_*s-g*i*l+t*_*l+r*i*m-t*a*m)*w,e[15]=(r*u*s-c*a*s+c*i*l-t*u*l-r*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,h=o*r,c=o*a;return this.set(h*r+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*r,0,h*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,h=o+o,c=r+r,u=a+a,d=o*h,f=o*c,g=o*u,_=r*c,m=r*u,p=a*u,E=l*h,S=l*c,y=l*u,k=i.x,A=i.y,w=i.z;return s[0]=(1-(_+p))*k,s[1]=(f+y)*k,s[2]=(g-S)*k,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+S)*w,s[9]=(m-E)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,o=ys.set(s[0],s[1],s[2]).length(),r=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);let h=1/o,c=1/r,u=1/a;return Ln.elements[0]*=h,Ln.elements[1]*=h,Ln.elements[2]*=h,Ln.elements[4]*=c,Ln.elements[5]*=c,Ln.elements[6]*=c,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),i.x=o,i.y=r,i.z=a,this}makePerspective(e,t,i,s,o,r,a=oi){let l=this.elements,h=2*o/(t-e),c=2*o/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===oi)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===wr)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=oi){let l=this.elements,h=1/(t-e),c=1/(i-s),u=1/(r-o),d=(t+e)*h,f=(i+s)*c,g,_;if(a===oi)g=(r+o)*u,_=-2*u;else if(a===wr)g=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ys=new B,Ln=new At,Bd=new B(0,0,0),zd=new B(1,1,1),Mi=new B,Jo=new B,yn=new B,nh=new At,ih=new Pi,Hn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vd=0,sh=new B,_s=new Pi,Qn=new At,Ko=new B,io=new B,Hd=new B,Gd=new Pi,oh=new B(1,0,0),rh=new B(0,1,0),ah=new B(0,0,1),lh={type:"added"},Wd={type:"removed"},vs={type:"childadded",child:null},_a={type:"childremoved",child:null},rn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Hn,i=new Pi,s=new B(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new st}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(rh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(rh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ko.copy(e):Ko.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(io,Ko,this.up):Qn.lookAt(Ko,io,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(Qn),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),h=r(e.textures),c=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new B(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new B,ei=new B,va=new B,ti=new B,xs=new B,bs=new B,ch=new B,xa=new B,ba=new B,Ma=new B,Sa=new Tt,wa=new Tt,Ta=new Tt,Ai=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Dn.subVectors(s,t),ei.subVectors(i,t),va.subVectors(e,t);let r=Dn.dot(Dn),a=Dn.dot(ei),l=Dn.dot(va),h=ei.dot(ei),c=ei.dot(va),u=r*h-a*a;if(u===0)return o.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,g=(r*c-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ti.x),l.addScaledVector(r,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return Sa.setScalar(0),wa.setScalar(0),Ta.setScalar(0),Sa.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,i),Ta.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Sa,o.x),r.addScaledVector(wa,o.y),r.addScaledVector(Ta,o.z),r}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),ei.subVectors(e,t),Dn.cross(ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;xs.subVectors(s,i),bs.subVectors(o,i),xa.subVectors(e,i);let l=xs.dot(xa),h=bs.dot(xa);if(l<=0&&h<=0)return t.copy(i);ba.subVectors(e,s);let c=xs.dot(ba),u=bs.dot(ba);if(c>=0&&u<=c)return t.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(xs,r);Ma.subVectors(e,o);let f=xs.dot(Ma),g=bs.dot(Ma);if(g>=0&&f<=g)return t.copy(o);let _=f*h-l*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(bs,a);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return ch.subVectors(o,s),a=(u-c)/(u-c+(f-g)),t.copy(s).addScaledVector(ch,a);let p=1/(m+_+d);return r=_*p,a=d*p,t.copy(i).addScaledVector(xs,r).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Aa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=kd(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=Aa(r,o,e+1/3),this.g=Aa(r,o,e),this.b=Aa(r,o,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=fu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return mt.fromWorkingColorSpace(sn.copy(this),e),Math.round(Kt(sn.r*255,0,255))*65536+Math.round(Kt(sn.g*255,0,255))*256+Math.round(Kt(sn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(sn.copy(this),t);let i=sn.r,s=sn.g,o=sn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,h,c=(a+r)/2;if(a===r)l=0,h=0;else{let u=r-a;switch(h=c<=.5?u/(r+a):u/(2-r-a),r){case i:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-i)/u+2;break;case o:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Jt){mt.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,s=sn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(jo);let i=ca(Si.h,jo.h,t),s=ca(Si.s,jo.s,t),o=ca(Si.l,jo.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ze;Ze.NAMES=fu;var qd=0,Li=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ri(),this.name="",this.blending=Ps,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Ga,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},an=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new B,Qo=new pe,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cl,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),o=wt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var Ir=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Rr=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xd=0,Sn=new At,Ea=new rn,Ms=new B,_n=new ji,so=new ji,Zt=new B,Ot=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(du(e)?Rr:Ir)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new st().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ut(i,3))}else{for(let i=0,s=t.count;i<s;i++){let o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];_n.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(_n.min,so.min),_n.expandByPoint(Zt),Zt.addVectors(_n.max,so.max),_n.expandByPoint(Zt)):(_n.expandByPoint(so.min),_n.expandByPoint(so.max))}_n.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Zt.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Zt.fromBufferAttribute(a,h),l&&(Ms.fromBufferAttribute(e,h),Zt.add(Ms)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new B,l[I]=new B;let h=new B,c=new B,u=new B,d=new pe,f=new pe,g=new pe,_=new B,m=new B;function p(I,b,v){h.fromBufferAttribute(i,I),c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,v),d.fromBufferAttribute(o,I),f.fromBufferAttribute(o,b),g.fromBufferAttribute(o,v),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(R),a[I].add(_),a[b].add(_),a[v].add(_),l[I].add(m),l[b].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,b=E.length;I<b;++I){let v=E[I],R=v.start,F=v.count;for(let U=R,O=R+F;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new B,y=new B,k=new B,A=new B;function w(I){k.fromBufferAttribute(s,I),A.copy(k);let b=a[I];S.copy(b),S.sub(k.multiplyScalar(k.dot(b))).normalize(),y.crossVectors(A,b);let R=y.dot(l[I])<0?-1:1;r.setXYZW(I,S.x,S.y,S.z,R)}for(let I=0,b=E.length;I<b;++I){let v=E[I],R=v.start,F=v.count;for(let U=R,O=R+F;U<O;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,o=new B,r=new B,a=new B,l=new B,h=new B,c=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),c.subVectors(r,o),u.subVectors(s,o),c.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,o),u.subVectors(s,o),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new Wt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let o=this.morphAttributes;for(let a in o){let l=[],h=o[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let h=r[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let o=e.morphAttributes;for(let h in o){let c=[],u=o[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let h=0,c=r.length;h<c;h++){let u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hh=new At,Hi=new Cr,er=new go,uh=new B,tr=new B,nr=new B,ir=new B,Ca=new B,sr=new B,dh=new B,or=new B,ft=class extends rn{constructor(e=new Ot,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){sr.set(0,0,0);for(let l=0,h=o.length;l<h;l++){let c=a[l],u=o[l];c!==0&&(Ca.fromBufferAttribute(u,e),r?sr.addScaledVector(Ca,c):sr.addScaledVector(Ca.sub(t),c))}t.add(sr)}return t}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),er.copy(i.boundingSphere),er.applyMatrix4(o),Hi.copy(e.ray).recast(e.near),!(er.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(er,uh)===null||Hi.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(hh.copy(o).invert(),Hi.copy(e.ray).applyMatrix4(hh),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,h=o.attributes.uv,c=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=r[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,k=S;y<k;y+=3){let A=a.getX(y),w=a.getX(y+1),I=a.getX(y+2);s=rr(this,p,e,i,h,c,u,A,w,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=rr(this,r,e,i,h,c,u,E,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=r[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,k=S;y<k;y+=3){let A=y,w=y+1,I=y+2;s=rr(this,p,e,i,h,c,u,A,w,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=m,S=m+1,y=m+2;s=rr(this,r,e,i,h,c,u,E,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yd(n,e,t,i,s,o,r,a){let l;if(e.side===on?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Ri,a),l===null)return null;or.copy(a),or.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(or);return h<t.near||h>t.far?null:{distance:h,point:or.clone(),object:n}}function rr(n,e,t,i,s,o,r,a,l,h){n.getVertexPosition(a,tr),n.getVertexPosition(l,nr),n.getVertexPosition(h,ir);let c=Yd(n,e,t,i,tr,nr,ir,dh);if(c){let u=new B;Ai.getBarycoord(dh,tr,nr,ir,u),s&&(c.uv=Ai.getInterpolatedAttribute(s,a,l,h,u,new pe)),o&&(c.uv1=Ai.getInterpolatedAttribute(o,a,l,h,u,new pe)),r&&(c.normal=Ai.getInterpolatedAttribute(r,a,l,h,u,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new B,materialIndex:0};Ai.getNormal(tr,nr,ir,d.normal),c.face=d,c.barycoord=u}return c}var xn=class n extends Ot{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2));function g(_,m,p,E,S,y,k,A,w,I,b){let v=y/w,R=k/I,F=y/2,U=k/2,O=A/2,ee=w+1,Y=I+1,ae=0,$=0,de=new B;for(let ye=0;ye<Y;ye++){let xe=ye*R-U;for(let We=0;We<ee;We++){let nt=We*v-F;de[_]=nt*E,de[m]=xe*S,de[p]=O,h.push(de.x,de.y,de.z),de[_]=0,de[m]=0,de[p]=A>0?1:-1,c.push(de.x,de.y,de.z),u.push(We/w),u.push(1-ye/I),ae+=1}}for(let ye=0;ye<I;ye++)for(let xe=0;xe<w;xe++){let We=d+xe+ee*ye,nt=d+xe+ee*(ye+1),ie=d+(xe+1)+ee*(ye+1),fe=d+(xe+1)+ee*ye;l.push(We,nt,fe),l.push(nt,ie,fe),$+=6}a.addGroup(f,$,b),f+=$,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Vs(n[t]);for(let s in i)e[s]=i[s]}return e}function $d(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Zd={clone:Vs,merge:hn},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},kr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new B,fh=new pe,ph=new pe,Qt=class extends kr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(la*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,h=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/h,s*=r.width/l,i*=r.height/h}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,ws=1,Ll=class extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Ss,ws,e,t);s.layers=this.layers,this.add(s);let o=new Qt(Ss,ws,e,t);o.layers=this.layers,this.add(o);let r=new Qt(Ss,ws,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Ss,ws,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Ss,ws,e,t);l.layers=this.layers,this.add(l);let h=new Qt(Ss,ws,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(let h of t)this.remove(h);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Pr=class extends vn{constructor(e,t,i,s,o,r,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Os,super(e,t,i,s,o,r,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dl=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),o=new Gn({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Ei});o.uniforms.tEquirect.value=t;let r=new ft(s,o),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Vn),new Ll(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},Ia=new B,jd=new B,Qd=new st,ii=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ia.subVectors(i,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ia),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qd.getNormalMatrix(e),s=this.coplanarPoint(Ia).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new go,ar=new B,_o=class{constructor(e=new ii,t=new ii,i=new ii,s=new ii,o=new ii,r=new ii){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi){let i=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],E=s[13],S=s[14],y=s[15];if(i[0].setComponents(l-o,d-h,m-f,y-p).normalize(),i[1].setComponents(l+o,d+h,m+f,y+p).normalize(),i[2].setComponents(l+r,d+c,m+g,y+E).normalize(),i[3].setComponents(l-r,d-c,m-g,y-E).normalize(),i[4].setComponents(l-a,d-u,m-_,y-S).normalize(),t===oi)i[5].setComponents(l+a,d+u,m+_,y+S).normalize();else if(t===wr)i[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ar.x=s.normal.x>0?e.max.x:e.min.x,ar.y=s.normal.y>0?e.max.y:e.min.y,ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mu(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function ef(n){let e=new WeakMap;function t(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){let c=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:o,update:r}}var Di=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<c;p++){let E=p*d-r;for(let S=0;S<h;S++){let y=S*u-o;g.push(y,-E,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let S=E+h*p,y=E+h*(p+1),k=E+1+h*(p+1),A=E+1+h*p;f.push(S,y,A),f.push(y,k,A)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ef=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qf=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,tp=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,_p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,_m=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:tf,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:of,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:lf,aomap_pars_fragment:cf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:vf,clipping_planes_vertex:xf,color_fragment:bf,color_pars_fragment:Mf,color_pars_vertex:Sf,color_vertex:wf,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Cf,displacementmap_vertex:If,emissivemap_fragment:Rf,emissivemap_pars_fragment:kf,colorspace_fragment:Pf,colorspace_pars_fragment:Lf,envmap_fragment:Df,envmap_common_pars_fragment:Nf,envmap_pars_fragment:Uf,envmap_pars_vertex:Of,envmap_physical_pars_fragment:$f,envmap_vertex:Ff,fog_vertex:Bf,fog_pars_vertex:zf,fog_fragment:Vf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Wf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Xf,lights_pars_begin:Yf,lights_toon_fragment:Zf,lights_toon_pars_fragment:Jf,lights_phong_fragment:Kf,lights_phong_pars_fragment:jf,lights_physical_fragment:Qf,lights_physical_pars_fragment:ep,lights_fragment_begin:tp,lights_fragment_maps:np,lights_fragment_end:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:lp,map_pars_fragment:cp,map_particle_fragment:hp,map_particle_pars_fragment:up,metalnessmap_fragment:dp,metalnessmap_pars_fragment:fp,morphinstance_vertex:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:yp,morphtarget_vertex:_p,normal_fragment_begin:vp,normal_fragment_maps:xp,normal_pars_fragment:bp,normal_pars_vertex:Mp,normal_vertex:Sp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Cp,opaque_fragment:Ip,packing:Rp,premultiplied_alpha_fragment:kp,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:Fp,shadowmap_vertex:Bp,shadowmask_pars_fragment:zp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Wp,specularmap_fragment:qp,specularmap_pars_fragment:Xp,tonemapping_fragment:Yp,tonemapping_pars_fragment:$p,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:Kp,uv_pars_vertex:jp,uv_vertex:Qp,worldpos_vertex:em,background_vert:tm,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:om,cube_frag:rm,depth_vert:am,depth_frag:lm,distanceRGBA_vert:cm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:ym,meshlambert_frag:_m,meshmatcap_vert:vm,meshmatcap_frag:xm,meshnormal_vert:bm,meshnormal_frag:Mm,meshphong_vert:Sm,meshphong_frag:wm,meshphysical_vert:Tm,meshphysical_frag:Am,meshtoon_vert:Em,meshtoon_frag:Cm,points_vert:Im,points_frag:Rm,shadow_vert:km,shadow_frag:Pm,sprite_vert:Lm,sprite_frag:Dm},ke={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Bn={basic:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:hn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:hn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:hn([ke.points,ke.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:hn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:hn([ke.common,ke.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:hn([ke.sprite,ke.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:hn([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:hn([ke.lights,ke.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Bn.physical={uniforms:hn([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var lr={r:0,b:0,g:0},Wi=new Hn,Nm=new At;function Um(n,e,t,i,s,o,r){let a=new Ze(0),l=o===!0?0:1,h,c,u=null,d=0,f=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function _(E){let S=!1,y=g(E);y===null?p(a,l):y&&y.isColor&&(p(y,1),S=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,r):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,S){let y=g(S);y&&(y.isCubeTexture||y.mapping===Zr)?(c===void 0&&(c=new ft(new xn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Vs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(k,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Wi.copy(S.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(Wi)),c.material.toneMapped=mt.getTransfer(y.colorSpace)!==St,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new ft(new Di(2,2),new Gn({name:"BackgroundMaterial",uniforms:Vs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=mt.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function p(E,S){E.getRGB(lr,pu(n)),i.buffers.color.setClear(lr.r,lr.g,lr.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m}}function Om(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),o=s,r=!1;function a(v,R,F,U,O){let ee=!1,Y=u(U,F,R);o!==Y&&(o=Y,h(o.object)),ee=f(v,U,F,O),ee&&g(v,U,F,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(ee||r)&&(r=!1,y(v,R,F,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function u(v,R,F){let U=F.wireframe===!0,O=i[v.id];O===void 0&&(O={},i[v.id]=O);let ee=O[R.id];ee===void 0&&(ee={},O[R.id]=ee);let Y=ee[U];return Y===void 0&&(Y=d(l()),ee[U]=Y),Y}function d(v){let R=[],F=[],U=[];for(let O=0;O<t;O++)R[O]=0,F[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,R,F,U){let O=o.attributes,ee=R.attributes,Y=0,ae=F.getAttributes();for(let $ in ae)if(ae[$].location>=0){let ye=O[$],xe=ee[$];if(xe===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(xe=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(xe=v.instanceColor)),ye===void 0||ye.attribute!==xe||xe&&ye.data!==xe.data)return!0;Y++}return o.attributesNum!==Y||o.index!==U}function g(v,R,F,U){let O={},ee=R.attributes,Y=0,ae=F.getAttributes();for(let $ in ae)if(ae[$].location>=0){let ye=ee[$];ye===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(ye=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(ye=v.instanceColor));let xe={};xe.attribute=ye,ye&&ye.data&&(xe.data=ye.data),O[$]=xe,Y++}o.attributes=O,o.attributesNum=Y,o.index=U}function _(){let v=o.newAttributes;for(let R=0,F=v.length;R<F;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let F=o.newAttributes,U=o.enabledAttributes,O=o.attributeDivisors;F[v]=1,U[v]===0&&(n.enableVertexAttribArray(v),U[v]=1),O[v]!==R&&(n.vertexAttribDivisor(v,R),O[v]=R)}function E(){let v=o.newAttributes,R=o.enabledAttributes;for(let F=0,U=R.length;F<U;F++)R[F]!==v[F]&&(n.disableVertexAttribArray(F),R[F]=0)}function S(v,R,F,U,O,ee,Y){Y===!0?n.vertexAttribIPointer(v,R,F,O,ee):n.vertexAttribPointer(v,R,F,U,O,ee)}function y(v,R,F,U){_();let O=U.attributes,ee=F.getAttributes(),Y=R.defaultAttributeValues;for(let ae in ee){let $=ee[ae];if($.location>=0){let de=O[ae];if(de===void 0&&(ae==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),ae==="instanceColor"&&v.instanceColor&&(de=v.instanceColor)),de!==void 0){let ye=de.normalized,xe=de.itemSize,We=e.get(de);if(We===void 0)continue;let nt=We.buffer,ie=We.type,fe=We.bytesPerElement,Pe=ie===n.INT||ie===n.UNSIGNED_INT||de.gpuType===pc;if(de.isInterleavedBufferAttribute){let Me=de.data,Fe=Me.stride,se=de.offset;if(Me.isInstancedInterleavedBuffer){for(let q=0;q<$.locationSize;q++)p($.location+q,Me.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let q=0;q<$.locationSize;q++)m($.location+q);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let q=0;q<$.locationSize;q++)S($.location+q,xe/$.locationSize,ie,ye,Fe*fe,(se+xe/$.locationSize*q)*fe,Pe)}else{if(de.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)p($.location+Me,de.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Me=0;Me<$.locationSize;Me++)m($.location+Me);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Me=0;Me<$.locationSize;Me++)S($.location+Me,xe/$.locationSize,ie,ye,xe*fe,xe/$.locationSize*Me*fe,Pe)}}else if(Y!==void 0){let ye=Y[ae];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv($.location,ye);break;case 3:n.vertexAttrib3fv($.location,ye);break;case 4:n.vertexAttrib4fv($.location,ye);break;default:n.vertexAttrib1fv($.location,ye)}}}}E()}function k(){I();for(let v in i){let R=i[v];for(let F in R){let U=R[F];for(let O in U)c(U[O].object),delete U[O];delete R[F]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let F in R){let U=R[F];for(let O in U)c(U[O].object),delete U[O];delete R[F]}delete i[v.id]}function w(v){for(let R in i){let F=i[R];if(F[v.id]===void 0)continue;let U=F[v.id];for(let O in U)c(U[O].object),delete U[O];delete F[v.id]}}function I(){b(),r=!0,o!==s&&(o=s,h(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:k,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Fm(n,e,t){let i;function s(h){i=h}function o(h,c){n.drawArrays(i,h,c),t.update(c,i,1)}function r(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),t.update(c,i,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,i,1)}function l(h,c,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)r(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bm(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Nn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===Ro&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==li&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==si&&!I)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:k,maxSamples:A}}function zm(n){let e=this,t=null,i=0,s=!1,o=!1,r=new ii,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||o&&!m)o?c(null):h();else{let E=o?0:i,S=E*4,y=p.clippingState||null;l.value=y,y=c(g,d,S,f);for(let k=0;k!==S;++k)y[k]=t[k];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=f;S!==_;++S,y+=4)r.copy(u[S]).applyMatrix4(E,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Vm(n){let e=new WeakMap;function t(r,a){return a===Ka?r.mapping=Os:a===ja&&(r.mapping=Fs),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===Ka||a===ja)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let h=new Dl(l.height);return h.fromEquirectangularTexture(n,r),e.set(r,h),r.addEventListener("dispose",s),t(h.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Lr=class extends kr{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,r=o+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,mh=[.125,.215,.35,.446,.526,.582],$i=20,Ra=new Lr,gh=new Ze,ka=null,Pa=0,La=0,Da=!1,Xi=(1+Math.sqrt(5))/2,Ts=1/Xi,yh=[new B(-Xi,Ts,0),new B(Xi,Ts,0),new B(-Ts,0,Xi),new B(Ts,0,Xi),new B(0,Xi,-Ts),new B(0,Xi,Ts),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Qi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ka=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,Pa,La),this._renderer.xr.enabled=Da,e.scissorTest=!1,cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Ro,format:Nn,colorSpace:Ws,depthBuffer:!1},s=_h(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(o)),this._blurMaterial=Gm(o,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Ra)}_sceneToCubeUV(e,t,i,s){let a=new Qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(gh),c.toneMapping=Ci,c.autoClear=!1;let f=new an({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new ft(new xn,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(gh),_=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let S=this._cubeSize;cr(s,E*S,p>2?S:0,S,S),c.setRenderTarget(s),_&&c.render(g,a),c.render(e,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Os||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new ft(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;cr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Ra)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=yh[(s-o-1)%yh.length];this._blur(e,o-1,o,r,a)}t.autoClear=i}_blur(e,t,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){let l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new ft(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*$i-1),_=o/g,m=isFinite(o)?1+Math.floor(c*_):$i;m>$i&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);let p=[],E=0;for(let w=0;w<$i;++w){let I=w/_,b=Math.exp(-I*I/2);p.push(b),w===0?E+=b:w<m&&(E+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let y=this._sizeLods[s],k=3*y*(s>S-Rs?s-S+Rs:0),A=4*(this._cubeSize-y);cr(t,k,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Ra)}};function Hm(n){let e=[],t=[],i=[],s=n,o=n-Rs+1+mh.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>n-Rs?l=mh[r-n+Rs-1]:r===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),S=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){let w=A%3*2/3-1,I=A>2?0:-1,b=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];E.set(b,_*g*A),S.set(d,m*g*A);let v=[A,A,A,A,A,A];y.set(v,p*g*A)}let k=new Ot;k.setAttribute("position",new Wt(E,_)),k.setAttribute("uv",new Wt(S,m)),k.setAttribute("faceIndex",new Wt(y,p)),e.push(k),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _h(n,e,t){let i=new ci(n,e,t);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Gm(n,e,t){let i=new Float32Array($i),s=new B(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function vh(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function xh(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function Wm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ka||l===ja,c=l===Os||l===Fs;if(h||c){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Qi(n)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(t===null&&(t=new Qi(n)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function o(a){let l=a.target;l.removeEventListener("dispose",o);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function qm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xm(n,e,t,i){let s={},o=new WeakMap;function r(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",r),delete s[d.id];let f=o.get(d);f&&(e.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],n.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let E=f.array;_=f.version;for(let S=0,y=E.length;S<y;S+=3){let k=E[S+0],A=E[S+1],w=E[S+2];d.push(k,A,A,w,w,k)}}else if(g!==void 0){let E=g.array;_=g.version;for(let S=0,y=E.length/3-1;S<y;S+=3){let k=S+0,A=S+1,w=S+2;d.push(k,A,A,w,w,k)}}else return;let m=new(du(d)?Rr:Ir)(d,1);m.version=_;let p=o.get(u);p&&e.remove(p),o.set(u,m)}function c(u){let d=o.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Ym(n,e,t){let i;function s(d){i=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,o,d*r),t.update(f,i,1)}function h(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,o,d*r,g),t.update(f,i,g))}function c(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,o,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function $m(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zm(n,e,t){let i=new WeakMap,s=new Tt;function o(r,a,l){let h=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,k=1;y>e.maxTextureSize&&(k=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*k*4*u),w=new Er(A,y,k,u);w.type=si,w.needsUpdate=!0;let I=S*4;for(let v=0;v<u;v++){let R=m[v],F=p[v],U=E[v],O=y*k*4*v;for(let ee=0;ee<R.count;ee++){let Y=ee*I;f===!0&&(s.fromBufferAttribute(R,ee),A[O+Y+0]=s.x,A[O+Y+1]=s.y,A[O+Y+2]=s.z,A[O+Y+3]=0),g===!0&&(s.fromBufferAttribute(F,ee),A[O+Y+4]=s.x,A[O+Y+5]=s.y,A[O+Y+6]=s.z,A[O+Y+7]=0),_===!0&&(s.fromBufferAttribute(U,ee),A[O+Y+8]=s.x,A[O+Y+9]=s.y,A[O+Y+10]=s.z,A[O+Y+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new pe(y,k)},i.set(a,d),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function Jm(n,e,t,i){let s=new WeakMap;function o(l){let h=i.render.frame,c=l.geometry,u=e.get(l,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function r(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:r}}var Dr=class extends vn{constructor(e,t,i,s,o,r,a,l,h,c=Ls){if(c!==Ls&&c!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Ls&&(i=Ki),i===void 0&&c===zs&&(i=Bs),super(null,s,o,r,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gu=new vn,bh=new Dr(1,1),yu=new Er,_u=new Pl,vu=new Pr,Mh=[],Sh=[],wh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=Mh[s];if(o===void 0&&(o=new Float32Array(s),Mh[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kr(n,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Km(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function t0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Ah.set(i),n.uniformMatrix2fv(this.addr,!1,Ah),Xt(t,i)}}function n0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Th.set(i),n.uniformMatrix3fv(this.addr,!1,Th),Xt(t,i)}}function i0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;wh.set(i),n.uniformMatrix4fv(this.addr,!1,wh),Xt(t,i)}}function s0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function r0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function a0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function l0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function h0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function d0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(bh.compareFunction=uu,o=bh):o=gu,t.setTexture2D(e||o,s)}function f0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_u,s)}function p0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||vu,s)}function m0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||yu,s)}function g0(n){switch(n){case 5126:return Km;case 35664:return jm;case 35665:return Qm;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return o0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function y0(n,e){n.uniform1fv(this.addr,e)}function _0(n,e){let t=qs(e,this.size,2);n.uniform2fv(this.addr,t)}function v0(n,e){let t=qs(e,this.size,3);n.uniform3fv(this.addr,t)}function x0(n,e){let t=qs(e,this.size,4);n.uniform4fv(this.addr,t)}function b0(n,e){let t=qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function M0(n,e){let t=qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function S0(n,e){let t=qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function w0(n,e){n.uniform1iv(this.addr,e)}function T0(n,e){n.uniform2iv(this.addr,e)}function A0(n,e){n.uniform3iv(this.addr,e)}function E0(n,e){n.uniform4iv(this.addr,e)}function C0(n,e){n.uniform1uiv(this.addr,e)}function I0(n,e){n.uniform2uiv(this.addr,e)}function R0(n,e){n.uniform3uiv(this.addr,e)}function k0(n,e){n.uniform4uiv(this.addr,e)}function P0(n,e,t){let i=this.cache,s=e.length,o=Kr(t,s);qt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||gu,o[r])}function L0(n,e,t){let i=this.cache,s=e.length,o=Kr(t,s);qt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||_u,o[r])}function D0(n,e,t){let i=this.cache,s=e.length,o=Kr(t,s);qt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||vu,o[r])}function N0(n,e,t){let i=this.cache,s=e.length,o=Kr(t,s);qt(i,o)||(n.uniform1iv(this.addr,o),Xt(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||yu,o[r])}function U0(n){switch(n){case 5126:return y0;case 35664:return _0;case 35665:return v0;case 35666:return x0;case 35674:return b0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return E0;case 5125:return C0;case 36294:return I0;case 36295:return R0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}}var Nl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=g0(t.type)}},Ul=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U0(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},Na=/(\w+)(\])?(\[|\.)?/g;function Eh(n,e){n.seq.push(e),n.map[e.id]=e}function O0(n,e,t){let i=n.name,s=i.length;for(Na.lastIndex=0;;){let o=Na.exec(i),r=Na.lastIndex,a=o[1],l=o[2]==="]",h=o[3];if(l&&(a=a|0),h===void 0||h==="["&&r+2===s){Eh(t,h===void 0?new Nl(a,n,e):new Ul(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ol(a),Eh(t,u)),t=u}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);O0(o,r,this)}}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Ch(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var F0=37297,B0=0;function z0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var Ih=new st;function V0(n){mt._getMatrix(Ih,mt.workingColorSpace,n);let e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Jr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+z0(n.getShaderSource(e),r)}else return s}function H0(n,e){let t=V0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G0(n,e){let t;switch(e){case md:t="Linear";break;case gd:t="Reinhard";break;case yd:t="Cineon";break;case jh:t="ACESFilmic";break;case vd:t="AgX";break;case fc:t="Neutral";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hr=new B;function W0(){mt.getLuminanceCoefficients(hr);let n=hr.x.toFixed(4),e=hr.y.toFixed(4),t=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function X0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Y0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function ho(n){return n!==""}function kh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ph(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(n){return n.replace($0,J0)}var Z0=new Map;function J0(n,e){let t=ot[e];if(t===void 0){let i=Z0.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fl(t)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(n){return n.replace(K0,j0)}function j0(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Dh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Q0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$r?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function eg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case Fs:e="ENVMAP_TYPE_CUBE";break;case Zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function ng(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kh:e="ENVMAP_BLENDING_MULTIPLY";break;case fd:e="ENVMAP_BLENDING_MIX";break;case pd:e="ENVMAP_BLENDING_ADD";break}return e}function ig(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function sg(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=Q0(t),h=eg(t),c=tg(t),u=ng(t),d=ig(t),f=q0(t),g=X0(o),_=s.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(m=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ci?G0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,H0("linearToOutputTexel",t.outputColorSpace),W0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),r=Fl(r),r=kh(r,t),r=Ph(r,t),a=Fl(a),a=kh(a,t),a=Ph(a,t),r=Lh(r),a=Lh(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+m+r,y=E+p+a,k=Ch(s,s.VERTEX_SHADER,S),A=Ch(s,s.FRAGMENT_SHADER,y);s.attachShader(_,k),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(k).trim(),O=s.getShaderInfoLog(A).trim(),ee=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,k,A);else{let ae=Rh(s,k,"vertex"),$=Rh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+ae+`
`+$)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||O==="")&&(Y=!1);Y&&(R.diagnostics={runnable:ee,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(k),s.deleteShader(A),I=new Ns(s,_),b=Y0(s,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,F0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=A,this}var og=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zl(e),t.set(e,i)),i}},zl=class{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}};function rg(n,e,t,i,s,o,r){let a=new yo,l=new Bl,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,v,R,F,U){let O=F.fog,ee=U.geometry,Y=b.isMeshStandardMaterial?F.environment:null,ae=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),$=ae&&ae.mapping===Zr?ae.image.height:null,de=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ye=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,xe=ye!==void 0?ye.length:0,We=0;ee.morphAttributes.position!==void 0&&(We=1),ee.morphAttributes.normal!==void 0&&(We=2),ee.morphAttributes.color!==void 0&&(We=3);let nt,ie,fe,Pe;if(de){let ze=Bn[de];nt=ze.vertexShader,ie=ze.fragmentShader}else nt=b.vertexShader,ie=b.fragmentShader,l.update(b),fe=l.getVertexShaderID(b),Pe=l.getFragmentShaderID(b);let Me=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),se=U.isInstancedMesh===!0,q=U.isBatchedMesh===!0,z=!!b.map,P=!!b.matcap,L=!!ae,M=!!b.aoMap,K=!!b.lightMap,Z=!!b.bumpMap,me=!!b.normalMap,H=!!b.displacementMap,Ce=!!b.emissiveMap,Ae=!!b.metalnessMap,C=!!b.roughnessMap,x=b.anisotropy>0,X=b.clearcoat>0,oe=b.dispersion>0,he=b.iridescence>0,re=b.sheen>0,Be=b.transmission>0,Ie=x&&!!b.anisotropyMap,De=X&&!!b.clearcoatMap,rt=X&&!!b.clearcoatNormalMap,ve=X&&!!b.clearcoatRoughnessMap,Ue=he&&!!b.iridescenceMap,Ye=he&&!!b.iridescenceThicknessMap,Ke=re&&!!b.sheenColorMap,Oe=re&&!!b.sheenRoughnessMap,ct=!!b.specularMap,et=!!b.specularColorMap,vt=!!b.specularIntensityMap,V=Be&&!!b.transmissionMap,Re=Be&&!!b.thicknessMap,ne=!!b.gradientMap,le=!!b.alphaMap,D=b.alphaTest>0,N=!!b.alphaHash,J=!!b.extensions,ue=Ci;b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ue=n.toneMapping);let Se={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:ie,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Pe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:q,batchingColor:q&&U._colorsTexture!==null,instancing:se,instancingColor:se&&U.instanceColor!==null,instancingMorph:se&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Ws,alphaToCoverage:!!b.alphaToCoverage,map:z,matcap:P,envMap:L,envMapMode:L&&ae.mapping,envMapCubeUVHeight:$,aoMap:M,lightMap:K,bumpMap:Z,normalMap:me,displacementMap:d&&H,emissiveMap:Ce,normalMapObjectSpace:me&&b.normalMapType===Sd,normalMapTangentSpace:me&&b.normalMapType===hu,metalnessMap:Ae,roughnessMap:C,anisotropy:x,anisotropyMap:Ie,clearcoat:X,clearcoatMap:De,clearcoatNormalMap:rt,clearcoatRoughnessMap:ve,dispersion:oe,iridescence:he,iridescenceMap:Ue,iridescenceThicknessMap:Ye,sheen:re,sheenColorMap:Ke,sheenRoughnessMap:Oe,specularMap:ct,specularColorMap:et,specularIntensityMap:vt,transmission:Be,transmissionMap:V,thicknessMap:Re,gradientMap:ne,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:D,alphaHash:N,combine:b.combine,mapUv:z&&_(b.map.channel),aoMapUv:M&&_(b.aoMap.channel),lightMapUv:K&&_(b.lightMap.channel),bumpMapUv:Z&&_(b.bumpMap.channel),normalMapUv:me&&_(b.normalMap.channel),displacementMapUv:H&&_(b.displacementMap.channel),emissiveMapUv:Ce&&_(b.emissiveMap.channel),metalnessMapUv:Ae&&_(b.metalnessMap.channel),roughnessMapUv:C&&_(b.roughnessMap.channel),anisotropyMapUv:Ie&&_(b.anisotropyMap.channel),clearcoatMapUv:De&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(b.sheenRoughnessMap.channel),specularMapUv:ct&&_(b.specularMap.channel),specularColorMapUv:et&&_(b.specularColorMap.channel),specularIntensityMapUv:vt&&_(b.specularIntensityMap.channel),transmissionMapUv:V&&_(b.transmissionMap.channel),thicknessMapUv:Re&&_(b.thicknessMap.channel),alphaMapUv:le&&_(b.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(me||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!ee.attributes.uv&&(z||le),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Fe,skinning:U.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:We,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:z&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===St,decodeVideoTextureEmissive:Ce&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===en,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:J&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&b.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Se.vertexUv1s=h.has(1),Se.vertexUv2s=h.has(2),Se.vertexUv3s=h.has(3),h.clear(),Se}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)v.push(R),v.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(E(v,b),S(v,b),v.push(n.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function E(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function S(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let v=g[b.type],R;if(v){let F=Bn[v];R=Zd.clone(F.uniforms)}else R=b.uniforms;return R}function k(b,v){let R;for(let F=0,U=c.length;F<U;F++){let O=c[F];if(O.cacheKey===v){R=O,++R.usedTimes;break}}return R===void 0&&(R=new sg(n,v,b,o),c.push(R)),R}function A(b){if(--b.usedTimes===0){let v=c.indexOf(b);c[v]=c[c.length-1],c.pop(),b.destroy()}}function w(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:k,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:I}}function ag(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uh(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(u,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=r(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=r(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function h(u,d){t.length>1&&t.sort(u||lg),i.length>1&&i.sort(d||Nh),s.length>1&&s.sort(d||Nh)}function c(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:c,sort:h}}function cg(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new Uh,n.set(i,[r])):s>=o.length?(r=new Uh,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function hg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ze};break;case"SpotLight":t={position:new B,direction:new B,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function ug(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var dg=0;function fg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pg(n){let e=new hg,t=ug(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new B);let s=new B,o=new At,r=new At;function a(h){let c=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,S=0,y=0,k=0,A=0,w=0;h.sort(fg);for(let b=0,v=h.length;b<v;b++){let R=h[b],F=R.color,U=R.intensity,O=R.distance,ee=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=F.r*U,u+=F.g*U,d+=F.b*U;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],U);w++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ae=R.shadow,$=t.get(R);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=ee,i.directionalShadowMatrix[f]=R.shadow.matrix,E++}i.directional[f]=Y,f++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(F).multiplyScalar(U),Y.distance=O,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[_]=Y;let ae=R.shadow;if(R.map&&(i.spotLightMap[k]=R.map,k++,ae.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[_]=ae.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=ee,y++}_++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy(F).multiplyScalar(U),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=Y,m++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let ae=R.shadow,$=t.get(R);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,$.shadowCameraNear=ae.camera.near,$.shadowCameraFar=ae.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=ee,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(U),Y.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[p]=Y,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==k||I.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+k-A,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=k,I.numLightProbes=w,i.version=dg++)}function l(h,c){let u=0,d=0,f=0,g=0,_=0,m=c.matrixWorldInverse;for(let p=0,E=h.length;p<E;p++){let S=h[p];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(S.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Oh(n){let e=new pg(n),t=[],i=[];function s(c){h.camera=c,t.length=0,i.length=0}function o(c){t.push(c)}function r(c){i.push(c)}function a(){e.setup(t)}function l(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function mg(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Oh(n),e.set(s,[a])):o>=r.length?(a=new Oh(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Vl=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function _g(n,e,t){let i=new _o,s=new pe,o=new pe,r=new Tt,a=new Vl({depthPacking:Md}),l=new Hl,h={},c=t.maxTextureSize,u={[Ri]:on,[on]:Ri,[en]:en},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:gg,fragmentShader:yg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let p=this.type;this.render=function(A,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ei),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==ni&&this.type===ni,O=p===ni&&this.type!==ni;for(let ee=0,Y=A.length;ee<Y;ee++){let ae=A[ee],$=ae.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let de=$.getFrameExtents();if(s.multiply(de),o.copy($.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/de.x),s.x=o.x*de.x,$.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/de.y),s.y=o.y*de.y,$.mapSize.y=o.y)),$.map===null||U===!0||O===!0){let xe=this.type!==ni?{minFilter:Un,magFilter:Un}:{};$.map!==null&&$.map.dispose(),$.map=new ci(s.x,s.y,xe),$.map.texture.name=ae.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let ye=$.getViewportCount();for(let xe=0;xe<ye;xe++){let We=$.getViewport(xe);r.set(o.x*We.x,o.y*We.y,o.x*We.z,o.y*We.w),F.viewport(r),$.updateMatrices(ae,xe),i=$.getFrustum(),y(w,I,$.camera,ae,this.type)}$.isPointLightShadow!==!0&&this.type===ni&&E($,I),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,v,R)};function E(A,w){let I=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,I,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,I,f,_,null)}function S(A,w,I,b){let v=null,R=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=I.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let F=v.uuid,U=w.uuid,O=h[F];O===void 0&&(O={},h[F]=O);let ee=O[U];ee===void 0&&(ee=v.clone(),O[U]=ee,w.addEventListener("dispose",k)),v=ee}if(v.visible=w.visible,v.wireframe=w.wireframe,b===ni?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=n.properties.get(v);F.light=I}return v}function y(A,w,I,b,v){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===ni)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let U=e.update(A),O=A.material;if(Array.isArray(O)){let ee=U.groups;for(let Y=0,ae=ee.length;Y<ae;Y++){let $=ee[Y],de=O[$.materialIndex];if(de&&de.visible){let ye=S(A,de,b,v);A.onBeforeShadow(n,A,w,I,U,ye,$),n.renderBufferDirect(I,null,U,ye,A,$),A.onAfterShadow(n,A,w,I,U,ye,$)}}}else if(O.visible){let ee=S(A,O,b,v);A.onBeforeShadow(n,A,w,I,U,ee,null),n.renderBufferDirect(I,null,U,ee,A,null),A.onAfterShadow(n,A,w,I,U,ee,null)}}let F=A.children;for(let U=0,O=F.length;U<O;U++)y(F[U],w,I,b,v)}function k(A){A.target.removeEventListener("dispose",k);for(let I in h){let b=h[I],v=A.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var vg={[Wa]:qa,[Xa]:Za,[Ya]:Ja,[Us]:$a,[qa]:Wa,[Za]:Xa,[Ja]:Ya,[$a]:Us};function xg(n,e){function t(){let V=!1,Re=new Tt,ne=null,le=new Tt(0,0,0,0);return{setMask:function(D){ne!==D&&!V&&(n.colorMask(D,D,D,D),ne=D)},setLocked:function(D){V=D},setClear:function(D,N,J,ue,Se){Se===!0&&(D*=ue,N*=ue,J*=ue),Re.set(D,N,J,ue),le.equals(Re)===!1&&(n.clearColor(D,N,J,ue),le.copy(Re))},reset:function(){V=!1,ne=null,le.set(-1,0,0,0)}}}function i(){let V=!1,Re=!1,ne=null,le=null,D=null;return{setReversed:function(N){if(Re!==N){let J=e.get("EXT_clip_control");Re?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT);let ue=D;D=null,this.setClear(ue)}Re=N},getReversed:function(){return Re},setTest:function(N){N?Me(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(N){ne!==N&&!V&&(n.depthMask(N),ne=N)},setFunc:function(N){if(Re&&(N=vg[N]),le!==N){switch(N){case Wa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case Ya:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case Ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=N}},setLocked:function(N){V=N},setClear:function(N){D!==N&&(Re&&(N=1-N),n.clearDepth(N),D=N)},reset:function(){V=!1,ne=null,le=null,D=null,Re=!1}}}function s(){let V=!1,Re=null,ne=null,le=null,D=null,N=null,J=null,ue=null,Se=null;return{setTest:function(ze){V||(ze?Me(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(ze){Re!==ze&&!V&&(n.stencilMask(ze),Re=ze)},setFunc:function(ze,je,Lt){(ne!==ze||le!==je||D!==Lt)&&(n.stencilFunc(ze,je,Lt),ne=ze,le=je,D=Lt)},setOp:function(ze,je,Lt){(N!==ze||J!==je||ue!==Lt)&&(n.stencilOp(ze,je,Lt),N=ze,J=je,ue=Lt)},setLocked:function(ze){V=ze},setClear:function(ze){Se!==ze&&(n.clearStencil(ze),Se=ze)},reset:function(){V=!1,Re=null,ne=null,le=null,D=null,N=null,J=null,ue=null,Se=null}}}let o=new t,r=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,S=null,y=null,k=null,A=null,w=new Ze(0,0,0),I=0,b=!1,v=null,R=null,F=null,U=null,O=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ae=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=ae>=2);let de=null,ye={},xe=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),nt=new Tt().fromArray(xe),ie=new Tt().fromArray(We);function fe(V,Re,ne,le){let D=new Uint8Array(4),N=n.createTexture();n.bindTexture(V,N),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ne;J++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,D):n.texImage2D(Re+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,D);return N}let Pe={};Pe[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),r.setFunc(Us),Z(!1),me(zc),Me(n.CULL_FACE),M(Ei);function Me(V){c[V]!==!0&&(n.enable(V),c[V]=!0)}function Fe(V){c[V]!==!1&&(n.disable(V),c[V]=!1)}function se(V,Re){return u[V]!==Re?(n.bindFramebuffer(V,Re),u[V]=Re,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Re),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function q(V,Re){let ne=f,le=!1;if(V){ne=d.get(Re),ne===void 0&&(ne=[],d.set(Re,ne));let D=V.textures;if(ne.length!==D.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let N=0,J=D.length;N<J;N++)ne[N]=n.COLOR_ATTACHMENT0+N;ne.length=D.length,le=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,le=!0);le&&n.drawBuffers(ne)}function z(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let P={[Yi]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};P[ju]=n.MIN,P[Qu]=n.MAX;let L={[ed]:n.ZERO,[td]:n.ONE,[nd]:n.SRC_COLOR,[Ha]:n.SRC_ALPHA,[ld]:n.SRC_ALPHA_SATURATE,[rd]:n.DST_COLOR,[sd]:n.DST_ALPHA,[id]:n.ONE_MINUS_SRC_COLOR,[Ga]:n.ONE_MINUS_SRC_ALPHA,[ad]:n.ONE_MINUS_DST_COLOR,[od]:n.ONE_MINUS_DST_ALPHA,[cd]:n.CONSTANT_COLOR,[hd]:n.ONE_MINUS_CONSTANT_COLOR,[ud]:n.CONSTANT_ALPHA,[dd]:n.ONE_MINUS_CONSTANT_ALPHA};function M(V,Re,ne,le,D,N,J,ue,Se,ze){if(V===Ei){_===!0&&(Fe(n.BLEND),_=!1);return}if(_===!1&&(Me(n.BLEND),_=!0),V!==Zu){if(V!==m||ze!==b){if((p!==Yi||y!==Yi)&&(n.blendEquation(n.FUNC_ADD),p=Yi,y=Yi),ze)switch(V){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}E=null,S=null,k=null,A=null,w.set(0,0,0),I=0,m=V,b=ze}return}D=D||Re,N=N||ne,J=J||le,(Re!==p||D!==y)&&(n.blendEquationSeparate(P[Re],P[D]),p=Re,y=D),(ne!==E||le!==S||N!==k||J!==A)&&(n.blendFuncSeparate(L[ne],L[le],L[N],L[J]),E=ne,S=le,k=N,A=J),(ue.equals(w)===!1||Se!==I)&&(n.blendColor(ue.r,ue.g,ue.b,Se),w.copy(ue),I=Se),m=V,b=!1}function K(V,Re){V.side===en?Fe(n.CULL_FACE):Me(n.CULL_FACE);let ne=V.side===on;Re&&(ne=!ne),Z(ne),V.blending===Ps&&V.transparent===!1?M(Ei):M(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),o.setMask(V.colorWrite);let le=V.stencilWrite;a.setTest(le),le&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ce(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(V){v!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),v=V)}function me(V){V!==Yu?(Me(n.CULL_FACE),V!==R&&(V===zc?n.cullFace(n.BACK):V===$u?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),R=V}function H(V){V!==F&&(Y&&n.lineWidth(V),F=V)}function Ce(V,Re,ne){V?(Me(n.POLYGON_OFFSET_FILL),(U!==Re||O!==ne)&&(n.polygonOffset(Re,ne),U=Re,O=ne)):Fe(n.POLYGON_OFFSET_FILL)}function Ae(V){V?Me(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function C(V){V===void 0&&(V=n.TEXTURE0+ee-1),de!==V&&(n.activeTexture(V),de=V)}function x(V,Re,ne){ne===void 0&&(de===null?ne=n.TEXTURE0+ee-1:ne=de);let le=ye[ne];le===void 0&&(le={type:void 0,texture:void 0},ye[ne]=le),(le.type!==V||le.texture!==Re)&&(de!==ne&&(n.activeTexture(ne),de=ne),n.bindTexture(V,Re||Pe[V]),le.type=V,le.texture=Re)}function X(){let V=ye[de];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ke(V){nt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),nt.copy(V))}function Oe(V){ie.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ie.copy(V))}function ct(V,Re){let ne=h.get(Re);ne===void 0&&(ne=new WeakMap,h.set(Re,ne));let le=ne.get(V);le===void 0&&(le=n.getUniformBlockIndex(Re,V.name),ne.set(V,le))}function et(V,Re){let le=h.get(Re).get(V);l.get(Re)!==le&&(n.uniformBlockBinding(Re,le,V.__bindingPointIndex),l.set(Re,le))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},de=null,ye={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,S=null,y=null,k=null,A=null,w=new Ze(0,0,0),I=0,b=!1,v=null,R=null,F=null,U=null,O=null,nt.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Me,disable:Fe,bindFramebuffer:se,drawBuffers:q,useProgram:z,setBlending:M,setMaterial:K,setFlipSided:Z,setCullFace:me,setLineWidth:H,setPolygonOffset:Ce,setScissorTest:Ae,activeTexture:C,bindTexture:x,unbindTexture:X,compressedTexImage2D:oe,compressedTexImage3D:he,texImage2D:Ue,texImage3D:Ye,updateUBOMapping:ct,uniformBlockBinding:et,texStorage2D:rt,texStorage3D:ve,texSubImage2D:re,texSubImage3D:Be,compressedTexSubImage2D:Ie,compressedTexSubImage3D:De,scissor:Ke,viewport:Oe,reset:vt}}function Fh(n,e,t,i){let s=bg(i);switch(t){case iu:return n*e;case ou:return n*e;case ru:return n*e*2;case au:return n*e/s.components*s.byteLength;case yc:return n*e/s.components*s.byteLength;case lu:return n*e*2/s.components*s.byteLength;case _c:return n*e*2/s.components*s.byteLength;case su:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case vc:return n*e*4/s.components*s.byteLength;case _r:case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xr:case br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(e,8)/4;case tl:case il:return Math.max(n,8)*Math.max(e,8)/2;case ol:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mr:case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cu:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(n){switch(n){case li:case eu:return{byteLength:1,components:1};case mo:case tu:case Ro:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ki:case pc:case si:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Mg(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pe,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,x){return f?new OffscreenCanvas(C,x):Tr("canvas")}function _(C,x,X){let oe=1,he=Ae(C);if((he.width>X||he.height>X)&&(oe=X/Math.max(he.width,he.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(oe*he.width),Be=Math.floor(oe*he.height);u===void 0&&(u=g(re,Be));let Ie=x?g(re,Be):u;return Ie.width=re,Ie.height=Be,Ie.getContext("2d").drawImage(C,0,0,re,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+re+"x"+Be+")."),Ie}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,x,X,oe,he=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let re=x;if(x===n.RED&&(X===n.FLOAT&&(re=n.R32F),X===n.HALF_FLOAT&&(re=n.R16F),X===n.UNSIGNED_BYTE&&(re=n.R8)),x===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.R8UI),X===n.UNSIGNED_SHORT&&(re=n.R16UI),X===n.UNSIGNED_INT&&(re=n.R32UI),X===n.BYTE&&(re=n.R8I),X===n.SHORT&&(re=n.R16I),X===n.INT&&(re=n.R32I)),x===n.RG&&(X===n.FLOAT&&(re=n.RG32F),X===n.HALF_FLOAT&&(re=n.RG16F),X===n.UNSIGNED_BYTE&&(re=n.RG8)),x===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.RG8UI),X===n.UNSIGNED_SHORT&&(re=n.RG16UI),X===n.UNSIGNED_INT&&(re=n.RG32UI),X===n.BYTE&&(re=n.RG8I),X===n.SHORT&&(re=n.RG16I),X===n.INT&&(re=n.RG32I)),x===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.RGB8UI),X===n.UNSIGNED_SHORT&&(re=n.RGB16UI),X===n.UNSIGNED_INT&&(re=n.RGB32UI),X===n.BYTE&&(re=n.RGB8I),X===n.SHORT&&(re=n.RGB16I),X===n.INT&&(re=n.RGB32I)),x===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),X===n.UNSIGNED_INT&&(re=n.RGBA32UI),X===n.BYTE&&(re=n.RGBA8I),X===n.SHORT&&(re=n.RGBA16I),X===n.INT&&(re=n.RGBA32I)),x===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),x===n.RGBA){let Be=he?Jr:mt.getTransfer(oe);X===n.FLOAT&&(re=n.RGBA32F),X===n.HALF_FLOAT&&(re=n.RGBA16F),X===n.UNSIGNED_BYTE&&(re=Be===St?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(C,x){let X;return C?x===null||x===Ki||x===Bs?X=n.DEPTH24_STENCIL8:x===si?X=n.DEPTH32F_STENCIL8:x===mo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ki||x===Bs?X=n.DEPTH_COMPONENT24:x===si?X=n.DEPTH_COMPONENT32F:x===mo&&(X=n.DEPTH_COMPONENT16),X}function k(C,x){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Un&&C.minFilter!==Vn?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function A(C){let x=C.target;x.removeEventListener("dispose",A),I(x),x.isVideoTexture&&c.delete(x)}function w(C){let x=C.target;x.removeEventListener("dispose",w),v(x)}function I(C){let x=i.get(C);if(x.__webglInit===void 0)return;let X=C.source,oe=d.get(X);if(oe){let he=oe[x.__cacheKey];he.usedTimes--,he.usedTimes===0&&b(C),Object.keys(oe).length===0&&d.delete(X)}i.remove(C)}function b(C){let x=i.get(C);n.deleteTexture(x.__webglTexture);let X=C.source,oe=d.get(X);delete oe[x.__cacheKey],r.memory.textures--}function v(C){let x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(x.__webglFramebuffer[oe]))for(let he=0;he<x.__webglFramebuffer[oe].length;he++)n.deleteFramebuffer(x.__webglFramebuffer[oe][he]);else n.deleteFramebuffer(x.__webglFramebuffer[oe]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[oe])}else{if(Array.isArray(x.__webglFramebuffer))for(let oe=0;oe<x.__webglFramebuffer.length;oe++)n.deleteFramebuffer(x.__webglFramebuffer[oe]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let oe=0;oe<x.__webglColorRenderbuffer.length;oe++)x.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[oe]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let X=C.textures;for(let oe=0,he=X.length;oe<he;oe++){let re=i.get(X[oe]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),r.memory.textures--),i.remove(X[oe])}i.remove(C)}let R=0;function F(){R=0}function U(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function O(C){let x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function ee(C,x){let X=i.get(C);if(C.isVideoTexture&&H(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let oe=C.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(X,C,x);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+x)}function Y(C,x){let X=i.get(C);if(C.version>0&&X.__version!==C.version){ie(X,C,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+x)}function ae(C,x){let X=i.get(C);if(C.version>0&&X.__version!==C.version){ie(X,C,x);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+x)}function $(C,x){let X=i.get(C);if(C.version>0&&X.__version!==C.version){fe(X,C,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+x)}let de={[Qa]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},ye={[Un]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[ra]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},xe={[wd]:n.NEVER,[Rd]:n.ALWAYS,[Td]:n.LESS,[uu]:n.LEQUAL,[Ad]:n.EQUAL,[Id]:n.GEQUAL,[Ed]:n.GREATER,[Cd]:n.NOTEQUAL};function We(C,x){if(x.type===si&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Vn||x.magFilter===ra||x.magFilter===Wo||x.magFilter===Ji||x.minFilter===Vn||x.minFilter===ra||x.minFilter===Wo||x.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,de[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,de[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,de[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ye[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ye[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Un||x.minFilter!==Wo&&x.minFilter!==Ji||x.type===si&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function nt(C,x){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",A));let oe=x.source,he=d.get(oe);he===void 0&&(he={},d.set(oe,he));let re=O(x);if(re!==C.__cacheKey){he[re]===void 0&&(he[re]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,X=!0),he[re].usedTimes++;let Be=he[C.__cacheKey];Be!==void 0&&(he[C.__cacheKey].usedTimes--,Be.usedTimes===0&&b(x)),C.__cacheKey=re,C.__webglTexture=he[re].texture}return X}function ie(C,x,X){let oe=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(oe=n.TEXTURE_3D);let he=nt(C,x),re=x.source;t.bindTexture(oe,C.__webglTexture,n.TEXTURE0+X);let Be=i.get(re);if(re.version!==Be.__version||he===!0){t.activeTexture(n.TEXTURE0+X);let Ie=mt.getPrimaries(mt.workingColorSpace),De=x.colorSpace===Ti?null:mt.getPrimaries(x.colorSpace),rt=x.colorSpace===Ti||Ie===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ve=_(x.image,!1,s.maxTextureSize);ve=Ce(x,ve);let Ue=o.convert(x.format,x.colorSpace),Ye=o.convert(x.type),Ke=S(x.internalFormat,Ue,Ye,x.colorSpace,x.isVideoTexture);We(oe,x);let Oe,ct=x.mipmaps,et=x.isVideoTexture!==!0,vt=Be.__version===void 0||he===!0,V=re.dataReady,Re=k(x,ve);if(x.isDepthTexture)Ke=y(x.format===zs,x.type),vt&&(et?t.texStorage2D(n.TEXTURE_2D,1,Ke,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,Ke,ve.width,ve.height,0,Ue,Ye,null));else if(x.isDataTexture)if(ct.length>0){et&&vt&&t.texStorage2D(n.TEXTURE_2D,Re,Ke,ct[0].width,ct[0].height);for(let ne=0,le=ct.length;ne<le;ne++)Oe=ct[ne],et?V&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Oe.width,Oe.height,Ue,Ye,Oe.data):t.texImage2D(n.TEXTURE_2D,ne,Ke,Oe.width,Oe.height,0,Ue,Ye,Oe.data);x.generateMipmaps=!1}else et?(vt&&t.texStorage2D(n.TEXTURE_2D,Re,Ke,ve.width,ve.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve.width,ve.height,Ue,Ye,ve.data)):t.texImage2D(n.TEXTURE_2D,0,Ke,ve.width,ve.height,0,Ue,Ye,ve.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){et&&vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ke,ct[0].width,ct[0].height,ve.depth);for(let ne=0,le=ct.length;ne<le;ne++)if(Oe=ct[ne],x.format!==Nn)if(Ue!==null)if(et){if(V)if(x.layerUpdates.size>0){let D=Fh(Oe.width,Oe.height,x.format,x.type);for(let N of x.layerUpdates){let J=Oe.data.subarray(N*D/Oe.data.BYTES_PER_ELEMENT,(N+1)*D/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,N,Oe.width,Oe.height,1,Ue,J)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,Oe.width,Oe.height,ve.depth,Ue,Oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,Ke,Oe.width,Oe.height,ve.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,Oe.width,Oe.height,ve.depth,Ue,Ye,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,Ke,Oe.width,Oe.height,ve.depth,0,Ue,Ye,Oe.data)}else{et&&vt&&t.texStorage2D(n.TEXTURE_2D,Re,Ke,ct[0].width,ct[0].height);for(let ne=0,le=ct.length;ne<le;ne++)Oe=ct[ne],x.format!==Nn?Ue!==null?et?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,Oe.width,Oe.height,Ue,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,Ke,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?V&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Oe.width,Oe.height,Ue,Ye,Oe.data):t.texImage2D(n.TEXTURE_2D,ne,Ke,Oe.width,Oe.height,0,Ue,Ye,Oe.data)}else if(x.isDataArrayTexture)if(et){if(vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ke,ve.width,ve.height,ve.depth),V)if(x.layerUpdates.size>0){let ne=Fh(ve.width,ve.height,x.format,x.type);for(let le of x.layerUpdates){let D=ve.data.subarray(le*ne/ve.data.BYTES_PER_ELEMENT,(le+1)*ne/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,ve.width,ve.height,1,Ue,Ye,D)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ue,Ye,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,ve.width,ve.height,ve.depth,0,Ue,Ye,ve.data);else if(x.isData3DTexture)et?(vt&&t.texStorage3D(n.TEXTURE_3D,Re,Ke,ve.width,ve.height,ve.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ue,Ye,ve.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,ve.width,ve.height,ve.depth,0,Ue,Ye,ve.data);else if(x.isFramebufferTexture){if(vt)if(et)t.texStorage2D(n.TEXTURE_2D,Re,Ke,ve.width,ve.height);else{let ne=ve.width,le=ve.height;for(let D=0;D<Re;D++)t.texImage2D(n.TEXTURE_2D,D,Ke,ne,le,0,Ue,Ye,null),ne>>=1,le>>=1}}else if(ct.length>0){if(et&&vt){let ne=Ae(ct[0]);t.texStorage2D(n.TEXTURE_2D,Re,Ke,ne.width,ne.height)}for(let ne=0,le=ct.length;ne<le;ne++)Oe=ct[ne],et?V&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Ue,Ye,Oe):t.texImage2D(n.TEXTURE_2D,ne,Ke,Ue,Ye,Oe);x.generateMipmaps=!1}else if(et){if(vt){let ne=Ae(ve);t.texStorage2D(n.TEXTURE_2D,Re,Ke,ne.width,ne.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,Ye,ve)}else t.texImage2D(n.TEXTURE_2D,0,Ke,Ue,Ye,ve);m(x)&&p(oe),Be.__version=re.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function fe(C,x,X){if(x.image.length!==6)return;let oe=nt(C,x),he=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let re=i.get(he);if(he.version!==re.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let Be=mt.getPrimaries(mt.workingColorSpace),Ie=x.colorSpace===Ti?null:mt.getPrimaries(x.colorSpace),De=x.colorSpace===Ti||Be===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let rt=x.isCompressedTexture||x.image[0].isCompressedTexture,ve=x.image[0]&&x.image[0].isDataTexture,Ue=[];for(let le=0;le<6;le++)!rt&&!ve?Ue[le]=_(x.image[le],!0,s.maxCubemapSize):Ue[le]=ve?x.image[le].image:x.image[le],Ue[le]=Ce(x,Ue[le]);let Ye=Ue[0],Ke=o.convert(x.format,x.colorSpace),Oe=o.convert(x.type),ct=S(x.internalFormat,Ke,Oe,x.colorSpace),et=x.isVideoTexture!==!0,vt=re.__version===void 0||oe===!0,V=he.dataReady,Re=k(x,Ye);We(n.TEXTURE_CUBE_MAP,x);let ne;if(rt){et&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,ct,Ye.width,Ye.height);for(let le=0;le<6;le++){ne=Ue[le].mipmaps;for(let D=0;D<ne.length;D++){let N=ne[D];x.format!==Nn?Ke!==null?et?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,0,0,N.width,N.height,Ke,N.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,ct,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,0,0,N.width,N.height,Ke,Oe,N.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,ct,N.width,N.height,0,Ke,Oe,N.data)}}}else{if(ne=x.mipmaps,et&&vt){ne.length>0&&Re++;let le=Ae(Ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,ct,le.width,le.height)}for(let le=0;le<6;le++)if(ve){et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ue[le].width,Ue[le].height,Ke,Oe,Ue[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ct,Ue[le].width,Ue[le].height,0,Ke,Oe,Ue[le].data);for(let D=0;D<ne.length;D++){let J=ne[D].image[le].image;et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,0,0,J.width,J.height,Ke,Oe,J.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,ct,J.width,J.height,0,Ke,Oe,J.data)}}else{et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ke,Oe,Ue[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ct,Ke,Oe,Ue[le]);for(let D=0;D<ne.length;D++){let N=ne[D];et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,0,0,Ke,Oe,N.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,ct,Ke,Oe,N.image[le])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),re.__version=he.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Pe(C,x,X,oe,he,re){let Be=o.convert(X.format,X.colorSpace),Ie=o.convert(X.type),De=S(X.internalFormat,Be,Ie,X.colorSpace),rt=i.get(x),ve=i.get(X);if(ve.__renderTarget=x,!rt.__hasExternalTextures){let Ue=Math.max(1,x.width>>re),Ye=Math.max(1,x.height>>re);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,re,De,Ue,Ye,x.depth,0,Be,Ie,null):t.texImage2D(he,re,De,Ue,Ye,0,Be,Ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),me(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,he,ve.__webglTexture,0,Z(x)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,he,ve.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(C,x,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){let oe=x.depthTexture,he=oe&&oe.isDepthTexture?oe.type:null,re=y(x.stencilBuffer,he),Be=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=Z(x);me(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,re,x.width,x.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,re,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,re,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,C)}else{let oe=x.textures;for(let he=0;he<oe.length;he++){let re=oe[he],Be=o.convert(re.format,re.colorSpace),Ie=o.convert(re.type),De=S(re.internalFormat,Be,Ie,re.colorSpace),rt=Z(x);X&&me(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,De,x.width,x.height):me(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,De,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,De,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=i.get(x.depthTexture);oe.__renderTarget=x,(!oe.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ee(x.depthTexture,0);let he=oe.__webglTexture,re=Z(x);if(x.depthTexture.format===Ls)me(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(x.depthTexture.format===zs)me(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function se(C){let x=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),oe){let he=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,oe.removeEventListener("dispose",he)};oe.addEventListener("dispose",he),x.__depthDisposeCallback=he}x.__boundDepthTexture=oe}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Fe(x.__webglFramebuffer,C)}else if(X){x.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[oe]),x.__webglDepthbuffer[oe]===void 0)x.__webglDepthbuffer[oe]=n.createRenderbuffer(),Me(x.__webglDepthbuffer[oe],C,!1);else{let he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,re)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Me(x.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function q(C,x,X){let oe=i.get(C);x!==void 0&&Pe(oe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&se(C)}function z(C){let x=C.texture,X=i.get(C),oe=i.get(x);C.addEventListener("dispose",w);let he=C.textures,re=C.isWebGLCubeRenderTarget===!0,Be=he.length>1;if(Be||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=x.version,r.memory.textures++),re){X.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer[Ie]=[];for(let De=0;De<x.mipmaps.length;De++)X.__webglFramebuffer[Ie][De]=n.createFramebuffer()}else X.__webglFramebuffer[Ie]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)X.__webglFramebuffer[Ie]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Be)for(let Ie=0,De=he.length;Ie<De;Ie++){let rt=i.get(he[Ie]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&me(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ie=0;Ie<he.length;Ie++){let De=he[Ie];X.__webglColorRenderbuffer[Ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Ie]);let rt=o.convert(De.format,De.colorSpace),ve=o.convert(De.type),Ue=S(De.internalFormat,rt,ve,De.colorSpace,C.isXRRenderTarget===!0),Ye=Z(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ue,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,X.__webglColorRenderbuffer[Ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),We(n.TEXTURE_CUBE_MAP,x);for(let Ie=0;Ie<6;Ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)Pe(X.__webglFramebuffer[Ie][De],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,De);else Pe(X.__webglFramebuffer[Ie],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Ie=0,De=he.length;Ie<De;Ie++){let rt=he[Ie],ve=i.get(rt);t.bindTexture(n.TEXTURE_2D,ve.__webglTexture),We(n.TEXTURE_2D,rt),Pe(X.__webglFramebuffer,C,rt,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,0),m(rt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ie=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ie=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ie,oe.__webglTexture),We(Ie,x),x.mipmaps&&x.mipmaps.length>0)for(let De=0;De<x.mipmaps.length;De++)Pe(X.__webglFramebuffer[De],C,x,n.COLOR_ATTACHMENT0,Ie,De);else Pe(X.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,Ie,0);m(x)&&p(Ie),t.unbindTexture()}C.depthBuffer&&se(C)}function P(C){let x=C.textures;for(let X=0,oe=x.length;X<oe;X++){let he=x[X];if(m(he)){let re=E(C),Be=i.get(he).__webglTexture;t.bindTexture(re,Be),p(re),t.unbindTexture()}}}let L=[],M=[];function K(C){if(C.samples>0){if(me(C)===!1){let x=C.textures,X=C.width,oe=C.height,he=n.COLOR_BUFFER_BIT,re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(C),Ie=x.length>1;if(Ie)for(let De=0;De<x.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let De=0;De<x.length;De++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[De]);let rt=i.get(x[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,X,oe,0,0,X,oe,he,n.NEAREST),l===!0&&(L.length=0,M.length=0,L.push(n.COLOR_ATTACHMENT0+De),C.depthBuffer&&C.resolveDepthBuffer===!1&&(L.push(re),M.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,M)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ie)for(let De=0;De<x.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Be.__webglColorRenderbuffer[De]);let rt=i.get(x[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,rt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Z(C){return Math.min(s.maxSamples,C.samples)}function me(C){let x=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function H(C){let x=r.render.frame;c.get(C)!==x&&(c.set(C,x),C.update())}function Ce(C,x){let X=C.colorSpace,oe=C.format,he=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Ws&&X!==Ti&&(mt.getTransfer(X)===St?(oe!==Nn||he!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),x}function Ae(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=ee,this.setTexture2DArray=Y,this.setTexture3D=ae,this.setTextureCube=$,this.rebindTextures=q,this.setupRenderTarget=z,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=me}function Sg(n,e){function t(i,s=Ti){let o,r=mt.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.BYTE;if(i===tu)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Ro)return n.HALF_FLOAT;if(i===iu)return n.ALPHA;if(i===su)return n.RGB;if(i===Nn)return n.RGBA;if(i===ou)return n.LUMINANCE;if(i===ru)return n.LUMINANCE_ALPHA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===au)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===lu)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===vc)return n.RGBA_INTEGER;if(i===_r||i===vr||i===xr||i===br)if(r===St)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===_r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===_r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===br)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===nl||i===il||i===sl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===tl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===rl||i===al)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ol||i===rl)return r===St?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===al)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===yl||i===_l||i===vl||i===xl||i===bl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ll)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return r===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mr||i===Ml||i===Sl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Mr)return r===St?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cu||i===wl||i===Tl||i===Al)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Mr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===wl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Je=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(h,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tg=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new vn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gn({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends ki{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,_=new Wl,m=t.getContextAttributes(),p=null,E=null,S=[],y=[],k=new pe,A=null,w=new Qt;w.viewport=new Tt;let I=new Qt;I.viewport=new Tt;let b=[w,I],v=new Gl,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=S[ie];return fe===void 0&&(fe=new uo,S[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=S[ie];return fe===void 0&&(fe=new uo,S[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=S[ie];return fe===void 0&&(fe=new uo,S[ie]=fe),fe.getHandSpace()};function U(ie){let fe=y.indexOf(ie.inputSource);if(fe===-1)return;let Pe=S[fe];Pe!==void 0&&(Pe.update(ie.inputSource,ie.frame,h||r),Pe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",ee);for(let ie=0;ie<S.length;ie++){let fe=y[ie];fe!==null&&(y[ie]=null,S[ie].disconnect(fe))}R=null,F=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",ee),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0){let fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new ci(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let fe=null,Pe=null,Me=null;m.depth&&(Me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?zs:Ls,Pe=m.stencil?Bs:Ki);let Fe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:o};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new ci(d.textureWidth,d.textureHeight,{format:Nn,type:li,depthTexture:new Dr(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(ie){for(let fe=0;fe<ie.removed.length;fe++){let Pe=ie.removed[fe],Me=y.indexOf(Pe);Me>=0&&(y[Me]=null,S[Me].disconnect(Pe))}for(let fe=0;fe<ie.added.length;fe++){let Pe=ie.added[fe],Me=y.indexOf(Pe);if(Me===-1){for(let se=0;se<S.length;se++)if(se>=y.length){y.push(Pe),Me=se;break}else if(y[se]===null){y[se]=Pe,Me=se;break}if(Me===-1)break}let Fe=S[Me];Fe&&Fe.connect(Pe)}}let Y=new B,ae=new B;function $(ie,fe,Pe){Y.setFromMatrixPosition(fe.matrixWorld),ae.setFromMatrixPosition(Pe.matrixWorld);let Me=Y.distanceTo(ae),Fe=fe.projectionMatrix.elements,se=Pe.projectionMatrix.elements,q=Fe[14]/(Fe[10]-1),z=Fe[14]/(Fe[10]+1),P=(Fe[9]+1)/Fe[5],L=(Fe[9]-1)/Fe[5],M=(Fe[8]-1)/Fe[0],K=(se[8]+1)/se[0],Z=q*M,me=q*K,H=Me/(-M+K),Ce=H*-M;if(fe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ce),ie.translateZ(H),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Fe[10]===-1)ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Ae=q+H,C=z+H,x=Z-Ce,X=me+(Me-Ce),oe=P*z/C*Ae,he=L*z/C*Ae;ie.projectionMatrix.makePerspective(x,X,oe,he,Ae,C),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function de(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let fe=ie.near,Pe=ie.far;_.texture!==null&&(_.depthNear>0&&(fe=_.depthNear),_.depthFar>0&&(Pe=_.depthFar)),v.near=I.near=w.near=fe,v.far=I.far=w.far=Pe,(R!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,F=v.far),w.layers.mask=ie.layers.mask|2,I.layers.mask=ie.layers.mask|4,v.layers.mask=w.layers.mask|I.layers.mask;let Me=ie.parent,Fe=v.cameras;de(v,Me);for(let se=0;se<Fe.length;se++)de(Fe[se],Me);Fe.length===2?$(v,w,I):v.projectionMatrix.copy(w.projectionMatrix),ye(ie,v,Me)};function ye(ie,fe,Pe){Pe===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(Pe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Il*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let xe=null;function We(ie,fe){if(c=fe.getViewerPose(h||r),g=fe,c!==null){let Pe=c.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Me=!1;Pe.length!==v.cameras.length&&(v.cameras.length=0,Me=!0);for(let se=0;se<Pe.length;se++){let q=Pe[se],z=null;if(f!==null)z=f.getViewport(q);else{let L=u.getViewSubImage(d,q);z=L.viewport,se===0&&(e.setRenderTargetTextures(E,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(E))}let P=b[se];P===void 0&&(P=new Qt,P.layers.enable(se),P.viewport=new Tt,b[se]=P),P.matrix.fromArray(q.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(q.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(z.x,z.y,z.width,z.height),se===0&&(v.matrix.copy(P.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Me===!0&&v.cameras.push(P)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let se=u.getDepthInformation(Pe[0]);se&&se.isValid&&se.texture&&_.init(e,se,s.renderState)}}for(let Pe=0;Pe<S.length;Pe++){let Me=y[Pe],Fe=S[Pe];Me!==null&&Fe!==void 0&&Fe.update(Me,fe,h||r)}xe&&xe(ie,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),g=null}let nt=new mu;nt.setAnimationLoop(We),this.setAnimationLoop=function(ie){xe=ie},this.dispose=function(){}}},qi=new Hn,Eg=new At;function Cg(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,pu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),c(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),_(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,S):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),S=E.envMap,y=E.envMapRotation;S&&(m.envMap.value=S,qi.copy(y),qi.x*=-1,qi.y*=-1,qi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(qi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ig(n,e,t,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let y=S.program;i.uniformBlockBinding(E,y)}function h(E,S){let y=s[E.id];y===void 0&&(g(E),y=c(E),s[E.id]=y,E.addEventListener("dispose",m));let k=S.program;i.updateUBOMapping(E,k);let A=e.render.frame;o[E.id]!==A&&(d(E),o[E.id]=A)}function c(E){let S=u();E.__bindingPointIndex=S;let y=n.createBuffer(),k=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,k,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let S=s[E.id],y=E.uniforms,k=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,w=y.length;A<w;A++){let I=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,v=I.length;b<v;b++){let R=I[b];if(f(R,A,b,k)===!0){let F=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],O=0;for(let ee=0;ee<U.length;ee++){let Y=U[ee],ae=_(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,F+O,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,O),O+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,S,y,k){let A=E.value,w=S+"_"+y;if(k[w]===void 0)return typeof A=="number"||typeof A=="boolean"?k[w]=A:k[w]=A.clone(),!0;{let I=k[w];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return k[w]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(E){let S=E.uniforms,y=0,k=16;for(let w=0,I=S.length;w<I;w++){let b=Array.isArray(S[w])?S[w]:[S[w]];for(let v=0,R=b.length;v<R;v++){let F=b[v],U=Array.isArray(F.value)?F.value:[F.value];for(let O=0,ee=U.length;O<ee;O++){let Y=U[O],ae=_(Y),$=y%k,de=$%ae.boundary,ye=$+de;y+=de,ye!==0&&k-ye<ae.storage&&(y+=k-ye),F.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=ae.storage}}}let A=y%k;return A>0&&(y+=k-A),E.__size=y,E.__cache={},this}function _(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);r=[],s={},o={}}return{bind:l,update:h,dispose:p}}var vo=class{constructor(e={}){let{canvas:t=Pd(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=Ci,this.toneMappingExposure=1;let y=this,k=!1,A=0,w=0,I=null,b=-1,v=null,R=new Tt,F=new Tt,U=null,O=new Ze(0),ee=0,Y=t.width,ae=t.height,$=1,de=null,ye=null,xe=new Tt(0,0,Y,ae),We=new Tt(0,0,Y,ae),nt=!1,ie=new _o,fe=!1,Pe=!1,Me=new At,Fe=new At,se=new B,q=new Tt,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function L(){return I===null?$:1}let M=i;function K(T,G){return t.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",N,!1),M===null){let G="webgl2";if(M=K(G,T),M===null)throw K(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Z,me,H,Ce,Ae,C,x,X,oe,he,re,Be,Ie,De,rt,ve,Ue,Ye,Ke,Oe,ct,et,vt,V;function Re(){Z=new qm(M),Z.init(),et=new Sg(M,Z),me=new Bm(M,Z,e,et),H=new xg(M,Z),me.reverseDepthBuffer&&d&&H.buffers.depth.setReversed(!0),Ce=new $m(M),Ae=new ag,C=new Mg(M,Z,H,Ae,me,et,Ce),x=new Vm(y),X=new Wm(y),oe=new ef(M),vt=new Om(M,oe),he=new Xm(M,oe,Ce,vt),re=new Jm(M,he,oe,Ce),Ke=new Zm(M,me,C),ve=new zm(Ae),Be=new rg(y,x,X,Z,me,vt,ve),Ie=new Cg(y,Ae),De=new cg,rt=new mg(Z),Ye=new Um(y,x,X,H,re,f,l),Ue=new _g(y,re,me),V=new Ig(M,Ce,me,H),Oe=new Fm(M,Z,Ce),ct=new Ym(M,Z,Ce),Ce.programs=Be.programs,y.capabilities=me,y.extensions=Z,y.properties=Ae,y.renderLists=De,y.shadowMap=Ue,y.state=H,y.info=Ce}Re();let ne=new ql(y,M);this.xr=ne,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(Y,ae,!1))},this.getSize=function(T){return T.set(Y,ae)},this.setSize=function(T,G,j=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,ae=G,t.width=Math.floor(T*$),t.height=Math.floor(G*$),j===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(Y*$,ae*$).floor()},this.setDrawingBufferSize=function(T,G,j){Y=T,ae=G,$=j,t.width=Math.floor(T*j),t.height=Math.floor(G*j),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(xe)},this.setViewport=function(T,G,j,Q){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,G,j,Q),H.viewport(R.copy(xe).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,G,j,Q){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,G,j,Q),H.scissor(F.copy(We).multiplyScalar($).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){H.setScissorTest(nt=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(T=!0,G=!0,j=!0){let Q=0;if(T){let W=!1;if(I!==null){let Te=I.texture.format;W=Te===vc||Te===_c||Te===yc}if(W){let Te=I.texture.type,Le=Te===li||Te===Ki||Te===mo||Te===Bs||Te===mc||Te===gc,Ve=Ye.getClearColor(),He=Ye.getClearAlpha(),tt=Ve.r,it=Ve.g,Ge=Ve.b;Le?(g[0]=tt,g[1]=it,g[2]=Ge,g[3]=He,M.clearBufferuiv(M.COLOR,0,g)):(_[0]=tt,_[1]=it,_[2]=Ge,_[3]=He,M.clearBufferiv(M.COLOR,0,_))}else Q|=M.COLOR_BUFFER_BIT}G&&(Q|=M.DEPTH_BUFFER_BIT),j&&(Q|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",N,!1),De.dispose(),rt.dispose(),Ae.dispose(),x.dispose(),X.dispose(),re.dispose(),vt.dispose(),V.dispose(),Be.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",gi),ne.removeEventListener("sessionend",zo),Rn.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let T=Ce.autoReset,G=Ue.enabled,j=Ue.autoUpdate,Q=Ue.needsUpdate,W=Ue.type;Re(),Ce.autoReset=T,Ue.enabled=G,Ue.autoUpdate=j,Ue.needsUpdate=Q,Ue.type=W}function N(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){let G=T.target;G.removeEventListener("dispose",J),ue(G)}function ue(T){Se(T),Ae.remove(T)}function Se(T){let G=Ae.get(T).programs;G!==void 0&&(G.forEach(function(j){Be.releaseProgram(j)}),T.isShaderMaterial&&Be.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,j,Q,W,Te){G===null&&(G=z);let Le=W.isMesh&&W.matrixWorld.determinant()<0,Ve=Wu(T,G,j,Q,W);H.setMaterial(Q,Le);let He=j.index,tt=1;if(Q.wireframe===!0){if(He=he.getWireframeAttribute(j),He===void 0)return;tt=2}let it=j.drawRange,Ge=j.attributes.position,yt=it.start*tt,It=(it.start+it.count)*tt;Te!==null&&(yt=Math.max(yt,Te.start*tt),It=Math.min(It,(Te.start+Te.count)*tt)),He!==null?(yt=Math.max(yt,0),It=Math.min(It,He.count)):Ge!=null&&(yt=Math.max(yt,0),It=Math.min(It,Ge.count));let Rt=It-yt;if(Rt<0||Rt===1/0)return;vt.setup(W,Q,Ve,j,He);let fn,xt=Oe;if(He!==null&&(fn=oe.get(He),xt=ct,xt.setIndex(fn)),W.isMesh)Q.wireframe===!0?(H.setLineWidth(Q.wireframeLinewidth*L()),xt.setMode(M.LINES)):xt.setMode(M.TRIANGLES);else if(W.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),H.setLineWidth(qe*L()),W.isLineSegments?xt.setMode(M.LINES):W.isLineLoop?xt.setMode(M.LINE_LOOP):xt.setMode(M.LINE_STRIP)}else W.isPoints?xt.setMode(M.POINTS):W.isSprite&&xt.setMode(M.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,Jn=W._multiDrawCounts,bt=W._multiDrawCount,kn=He?oe.get(He).bytesPerElement:1,us=Ae.get(Q).currentProgram.getUniforms();for(let gn=0;gn<bt;gn++)us.setValue(M,"_gl_DrawID",gn),xt.render(qe[gn]/kn,Jn[gn])}else if(W.isInstancedMesh)xt.renderInstances(yt,Rt,W.count);else if(j.isInstancedBufferGeometry){let qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Jn=Math.min(j.instanceCount,qe);xt.renderInstances(yt,Rt,Jn)}else xt.render(yt,Rt)};function ze(T,G,j){T.transparent===!0&&T.side===en&&T.forceSinglePass===!1?(T.side=on,T.needsUpdate=!0,Go(T,G,j),T.side=Ri,T.needsUpdate=!0,Go(T,G,j),T.side=en):Go(T,G,j)}this.compile=function(T,G,j=null){j===null&&(j=T),p=rt.get(j),p.init(G),S.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),T!==j&&T.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Q=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Te=W.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Ve=Te[Le];ze(Ve,j,W),Q.add(Ve)}else ze(Te,j,W),Q.add(Te)}),S.pop(),p=null,Q},this.compileAsync=function(T,G,j=null){let Q=this.compile(T,G,j);return new Promise(W=>{function Te(){if(Q.forEach(function(Le){Ae.get(Le).currentProgram.isReady()&&Q.delete(Le)}),Q.size===0){W(T);return}setTimeout(Te,10)}Z.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let je=null;function Lt(T){je&&je(T)}function gi(){Rn.stop()}function zo(){Rn.start()}let Rn=new mu;Rn.setAnimationLoop(Lt),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(T){je=T,ne.setAnimationLoop(T),T===null?Rn.stop():Rn.start()},ne.addEventListener("sessionstart",gi),ne.addEventListener("sessionend",zo),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,G,I),p=rt.get(T,S.length),p.init(G),S.push(p),Fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ie.setFromProjectionMatrix(Fe),Pe=this.localClippingEnabled,fe=ve.init(this.clippingPlanes,Pe),m=De.get(T,E.length),m.init(),E.push(m),ne.enabled===!0&&ne.isPresenting===!0){let Te=y.xr.getDepthSensingMesh();Te!==null&&Zn(Te,G,-1/0,y.sortObjects)}Zn(T,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(de,ye),P=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,P&&Ye.addToRenderList(m,T),this.info.render.frame++,fe===!0&&ve.beginShadows();let j=p.state.shadowsArray;Ue.render(j,T,G),fe===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){let Te=G.cameras;if(W.length>0)for(let Le=0,Ve=Te.length;Le<Ve;Le++){let He=Te[Le];Nc(Q,W,T,He)}P&&Ye.render(T);for(let Le=0,Ve=Te.length;Le<Ve;Le++){let He=Te[Le];Vo(m,T,He,He.viewport)}}else W.length>0&&Nc(Q,W,T,G),P&&Ye.render(T),Vo(m,T,G);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(y,T,G),vt.resetDefaultState(),b=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],fe===!0&&ve.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Zn(T,G,j,Q){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ie.intersectsSprite(T)){Q&&q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);let Le=re.update(T),Ve=T.material;Ve.visible&&m.push(T,Le,Ve,j,q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ie.intersectsObject(T))){let Le=re.update(T),Ve=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),q.copy(T.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),q.copy(Le.boundingSphere.center)),q.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)),Array.isArray(Ve)){let He=Le.groups;for(let tt=0,it=He.length;tt<it;tt++){let Ge=He[tt],yt=Ve[Ge.materialIndex];yt&&yt.visible&&m.push(T,Le,yt,j,q.z,Ge)}}else Ve.visible&&m.push(T,Le,Ve,j,q.z,null)}}let Te=T.children;for(let Le=0,Ve=Te.length;Le<Ve;Le++)Zn(Te[Le],G,j,Q)}function Vo(T,G,j,Q){let W=T.opaque,Te=T.transmissive,Le=T.transparent;p.setupLightsView(j),fe===!0&&ve.setGlobalState(y.clippingPlanes,j),Q&&H.viewport(R.copy(Q)),W.length>0&&Ho(W,G,j),Te.length>0&&Ho(Te,G,j),Le.length>0&&Ho(Le,G,j),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Nc(T,G,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new ci(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Ro:li,minFilter:Ji,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Te=p.state.transmissionRenderTarget[Q.id],Le=Q.viewport||R;Te.setSize(Le.z,Le.w);let Ve=y.getRenderTarget();y.setRenderTarget(Te),y.getClearColor(O),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear(),P&&Ye.render(j);let He=y.toneMapping;y.toneMapping=Ci;let tt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),fe===!0&&ve.setGlobalState(y.clippingPlanes,Q),Ho(T,j,Q),C.updateMultisampleRenderTarget(Te),C.updateRenderTargetMipmap(Te),Z.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ge=0,yt=G.length;Ge<yt;Ge++){let It=G[Ge],Rt=It.object,fn=It.geometry,xt=It.material,qe=It.group;if(xt.side===en&&Rt.layers.test(Q.layers)){let Jn=xt.side;xt.side=on,xt.needsUpdate=!0,Uc(Rt,j,Q,fn,xt,qe),xt.side=Jn,xt.needsUpdate=!0,it=!0}}it===!0&&(C.updateMultisampleRenderTarget(Te),C.updateRenderTargetMipmap(Te))}y.setRenderTarget(Ve),y.setClearColor(O,ee),tt!==void 0&&(Q.viewport=tt),y.toneMapping=He}function Ho(T,G,j){let Q=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Te=T.length;W<Te;W++){let Le=T[W],Ve=Le.object,He=Le.geometry,tt=Q===null?Le.material:Q,it=Le.group;Ve.layers.test(j.layers)&&Uc(Ve,G,j,He,tt,it)}}function Uc(T,G,j,Q,W,Te){T.onBeforeRender(y,G,j,Q,W,Te),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(y,G,j,Q,T,Te),W.transparent===!0&&W.side===en&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,y.renderBufferDirect(j,G,Q,W,T,Te),W.side=Ri,W.needsUpdate=!0,y.renderBufferDirect(j,G,Q,W,T,Te),W.side=en):y.renderBufferDirect(j,G,Q,W,T,Te),T.onAfterRender(y,G,j,Q,W,Te)}function Go(T,G,j){G.isScene!==!0&&(G=z);let Q=Ae.get(T),W=p.state.lights,Te=p.state.shadowsArray,Le=W.state.version,Ve=Be.getParameters(T,W.state,Te,G,j),He=Be.getProgramCacheKey(Ve),tt=Q.programs;Q.environment=T.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(T.isMeshStandardMaterial?X:x).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,tt===void 0&&(T.addEventListener("dispose",J),tt=new Map,Q.programs=tt);let it=tt.get(He);if(it!==void 0){if(Q.currentProgram===it&&Q.lightsStateVersion===Le)return Fc(T,Ve),it}else Ve.uniforms=Be.getUniforms(T),T.onBeforeCompile(Ve,y),it=Be.acquireProgram(Ve,He),tt.set(He,it),Q.uniforms=Ve.uniforms;let Ge=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=ve.uniform),Fc(T,Ve),Q.needsLights=Xu(T),Q.lightsStateVersion=Le,Q.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=it,Q.uniformsList=null,it}function Oc(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Ns.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Fc(T,G){let j=Ae.get(T);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Wu(T,G,j,Q,W){G.isScene!==!0&&(G=z),C.resetTextureUnits();let Te=G.fog,Le=Q.isMeshStandardMaterial?G.environment:null,Ve=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ws,He=(Q.isMeshStandardMaterial?X:x).get(Q.envMap||Le),tt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!j.morphAttributes.position,yt=!!j.morphAttributes.normal,It=!!j.morphAttributes.color,Rt=Ci;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let fn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xt=fn!==void 0?fn.length:0,qe=Ae.get(Q),Jn=p.state.lights;if(fe===!0&&(Pe===!0||T!==v)){let Mn=T===v&&Q.id===b;ve.setState(Q,T,Mn)}let bt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Jn.state.version||qe.outputColorSpace!==Ve||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==He||Q.fog===!0&&qe.fog!==Te||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ve.numPlanes||qe.numIntersection!==ve.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==it||qe.morphTargets!==Ge||qe.morphNormals!==yt||qe.morphColors!==It||qe.toneMapping!==Rt||qe.morphTargetsCount!==xt)&&(bt=!0):(bt=!0,qe.__version=Q.version);let kn=qe.currentProgram;bt===!0&&(kn=Go(Q,G,W));let us=!1,gn=!1,Qs=!1,kt=kn.getUniforms(),Fn=qe.uniforms;if(H.useProgram(kn.program)&&(us=!0,gn=!0,Qs=!0),Q.id!==b&&(b=Q.id,gn=!0),us||v!==T){H.buffers.depth.getReversed()?(Me.copy(T.projectionMatrix),Dd(Me),Nd(Me),kt.setValue(M,"projectionMatrix",Me)):kt.setValue(M,"projectionMatrix",T.projectionMatrix),kt.setValue(M,"viewMatrix",T.matrixWorldInverse);let yi=kt.map.cameraPosition;yi!==void 0&&yi.setValue(M,se.setFromMatrixPosition(T.matrixWorld)),me.logarithmicDepthBuffer&&kt.setValue(M,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&kt.setValue(M,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,gn=!0,Qs=!0)}if(W.isSkinnedMesh){kt.setOptional(M,W,"bindMatrix"),kt.setOptional(M,W,"bindMatrixInverse");let Mn=W.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),kt.setValue(M,"boneTexture",Mn.boneTexture,C))}W.isBatchedMesh&&(kt.setOptional(M,W,"batchingTexture"),kt.setValue(M,"batchingTexture",W._matricesTexture,C),kt.setOptional(M,W,"batchingIdTexture"),kt.setValue(M,"batchingIdTexture",W._indirectTexture,C),kt.setOptional(M,W,"batchingColorTexture"),W._colorsTexture!==null&&kt.setValue(M,"batchingColorTexture",W._colorsTexture,C));let eo=j.morphAttributes;if((eo.position!==void 0||eo.normal!==void 0||eo.color!==void 0)&&Ke.update(W,j,kn),(gn||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,kt.setValue(M,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Fn.envMap.value=He,Fn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(Fn.envMapIntensity.value=G.environmentIntensity),gn&&(kt.setValue(M,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&qu(Fn,Qs),Te&&Q.fog===!0&&Ie.refreshFogUniforms(Fn,Te),Ie.refreshMaterialUniforms(Fn,Q,$,ae,p.state.transmissionRenderTarget[T.id]),Ns.upload(M,Oc(qe),Fn,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ns.upload(M,Oc(qe),Fn,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&kt.setValue(M,"center",W.center),kt.setValue(M,"modelViewMatrix",W.modelViewMatrix),kt.setValue(M,"normalMatrix",W.normalMatrix),kt.setValue(M,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Mn=Q.uniformsGroups;for(let yi=0,_i=Mn.length;yi<_i;yi++){let Bc=Mn[yi];V.update(Bc,kn),V.bind(Bc,kn)}}return kn}function qu(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Xu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,G,j){Ae.get(T.texture).__webglTexture=G,Ae.get(T.depthTexture).__webglTexture=j;let Q=Ae.get(T);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){let j=Ae.get(T);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,j=0){I=T,A=G,w=j;let Q=!0,W=null,Te=!1,Le=!1;if(T){let He=Ae.get(T);if(He.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(M.FRAMEBUFFER,null),Q=!1;else if(He.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(He.__hasExternalTextures)C.rebindTextures(T,Ae.get(T.texture).__webglTexture,Ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(He.__boundDepthTexture!==Ge){if(Ge!==null&&Ae.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let tt=T.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Le=!0);let it=Ae.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(it[G])?W=it[G][j]:W=it[G],Te=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?W=Ae.get(T).__webglMultisampledFramebuffer:Array.isArray(it)?W=it[j]:W=it,R.copy(T.viewport),F.copy(T.scissor),U=T.scissorTest}else R.copy(xe).multiplyScalar($).floor(),F.copy(We).multiplyScalar($).floor(),U=nt;if(H.bindFramebuffer(M.FRAMEBUFFER,W)&&Q&&H.drawBuffers(T,W),H.viewport(R),H.scissor(F),H.setScissorTest(U),Te){let He=Ae.get(T.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+G,He.__webglTexture,j)}else if(Le){let He=Ae.get(T.texture),tt=G||0;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,He.__webglTexture,j||0,tt)}b=-1},this.readRenderTargetPixels=function(T,G,j,Q,W,Te,Le){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ve=Ve[Le]),Ve){H.bindFramebuffer(M.FRAMEBUFFER,Ve);try{let He=T.texture,tt=He.format,it=He.type;if(!me.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-Q&&j>=0&&j<=T.height-W&&M.readPixels(G,j,Q,W,et.convert(tt),et.convert(it),Te)}finally{let He=I!==null?Ae.get(I).__webglFramebuffer:null;H.bindFramebuffer(M.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,G,j,Q,W,Te,Le){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ve=Ve[Le]),Ve){let He=T.texture,tt=He.format,it=He.type;if(!me.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-Q&&j>=0&&j<=T.height-W){H.bindFramebuffer(M.FRAMEBUFFER,Ve);let Ge=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Ge),M.bufferData(M.PIXEL_PACK_BUFFER,Te.byteLength,M.STREAM_READ),M.readPixels(G,j,Q,W,et.convert(tt),et.convert(it),0);let yt=I!==null?Ae.get(I).__webglFramebuffer:null;H.bindFramebuffer(M.FRAMEBUFFER,yt);let It=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Ld(M,It,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ge),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Te),M.deleteBuffer(Ge),M.deleteSync(It),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,j=0){T.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);let Q=Math.pow(2,-j),W=Math.floor(T.image.width*Q),Te=Math.floor(T.image.height*Q),Le=G!==null?G.x:0,Ve=G!==null?G.y:0;C.setTexture2D(T,0),M.copyTexSubImage2D(M.TEXTURE_2D,j,0,0,Le,Ve,W,Te),H.unbindTexture()},this.copyTextureToTexture=function(T,G,j=null,Q=null,W=0){T.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,T=arguments[1],G=arguments[2],W=arguments[3]||0,j=null);let Te,Le,Ve,He,tt,it,Ge,yt,It,Rt=T.isCompressedTexture?T.mipmaps[W]:T.image;j!==null?(Te=j.max.x-j.min.x,Le=j.max.y-j.min.y,Ve=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,tt=j.min.y,it=j.isBox3?j.min.z:0):(Te=Rt.width,Le=Rt.height,Ve=Rt.depth||1,He=0,tt=0,it=0),Q!==null?(Ge=Q.x,yt=Q.y,It=Q.z):(Ge=0,yt=0,It=0);let fn=et.convert(G.format),xt=et.convert(G.type),qe;G.isData3DTexture?(C.setTexture3D(G,0),qe=M.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),qe=M.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),qe=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,G.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,G.unpackAlignment);let Jn=M.getParameter(M.UNPACK_ROW_LENGTH),bt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),kn=M.getParameter(M.UNPACK_SKIP_PIXELS),us=M.getParameter(M.UNPACK_SKIP_ROWS),gn=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,Rt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Rt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,He),M.pixelStorei(M.UNPACK_SKIP_ROWS,tt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,it);let Qs=T.isDataArrayTexture||T.isData3DTexture,kt=G.isDataArrayTexture||G.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Fn=Ae.get(T),eo=Ae.get(G),Mn=Ae.get(Fn.__renderTarget),yi=Ae.get(eo.__renderTarget);H.bindFramebuffer(M.READ_FRAMEBUFFER,Mn.__webglFramebuffer),H.bindFramebuffer(M.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let _i=0;_i<Ve;_i++)Qs&&M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ae.get(T).__webglTexture,W,it+_i),T.isDepthTexture?(kt&&M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ae.get(G).__webglTexture,W,It+_i),M.blitFramebuffer(He,tt,Te,Le,Ge,yt,Te,Le,M.DEPTH_BUFFER_BIT,M.NEAREST)):kt?M.copyTexSubImage3D(qe,W,Ge,yt,It+_i,He,tt,Te,Le):M.copyTexSubImage2D(qe,W,Ge,yt,It+_i,He,tt,Te,Le);H.bindFramebuffer(M.READ_FRAMEBUFFER,null),H.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else kt?T.isDataTexture||T.isData3DTexture?M.texSubImage3D(qe,W,Ge,yt,It,Te,Le,Ve,fn,xt,Rt.data):G.isCompressedArrayTexture?M.compressedTexSubImage3D(qe,W,Ge,yt,It,Te,Le,Ve,fn,Rt.data):M.texSubImage3D(qe,W,Ge,yt,It,Te,Le,Ve,fn,xt,Rt):T.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,W,Ge,yt,Te,Le,fn,xt,Rt.data):T.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,W,Ge,yt,Rt.width,Rt.height,fn,Rt.data):M.texSubImage2D(M.TEXTURE_2D,W,Ge,yt,Te,Le,fn,xt,Rt);M.pixelStorei(M.UNPACK_ROW_LENGTH,Jn),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,bt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,kn),M.pixelStorei(M.UNPACK_SKIP_ROWS,us),M.pixelStorei(M.UNPACK_SKIP_IMAGES,gn),W===0&&G.generateMipmaps&&M.generateMipmap(qe),H.unbindTexture()},this.copyTextureToTexture3D=function(T,G,j=null,Q=null,W=0){return T.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,T=arguments[2],G=arguments[3],W=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,j,Q,W)},this.initRenderTarget=function(T){Ae.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),H.unbindTexture()},this.resetState=function(){A=0,w=0,I=null,H.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var xo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},es=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new B,bo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),o=wt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mo=class extends Li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,oo=new B,Es=new B,Cs=new B,Is=new pe,ro=new pe,xu=new At,ur=new B,ao=new B,dr=new B,Bh=new pe,Ua=new pe,zh=new pe,Ur=class extends rn{constructor(e=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nr(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new bo(i,3,0,!1)),As.setAttribute("uv",new bo(i,2,3,!1))}this.geometry=As,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),xu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Cs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;fr(ur.set(-.5,-.5,0),Cs,r,Es,s,o),fr(ao.set(.5,-.5,0),Cs,r,Es,s,o),fr(dr.set(.5,.5,0),Cs,r,Es,s,o),Bh.set(0,0),Ua.set(1,0),zh.set(1,1);let a=e.ray.intersectTriangle(ur,ao,dr,!1,oo);if(a===null&&(fr(ao.set(-.5,.5,0),Cs,r,Es,s,o),Ua.set(0,1),a=e.ray.intersectTriangle(ur,dr,ao,!1,oo),a===null))return;let l=e.ray.origin.distanceTo(oo);l<e.near||l>e.far||t.push({distance:l,point:oo.clone(),uv:Ai.getInterpolation(oo,ur,ao,dr,Bh,Ua,zh,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fr(n,e,t,i,s,o){Is.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ro.x=o*Is.x-s*Is.y,ro.y=s*Is.x+o*Is.y):ro.copy(Is),n.copy(e),n.x+=ro.x,n.y+=ro.y,n.applyMatrix4(xu)}var Ni=class extends vn{constructor(e,t,i,s,o,r,a,l,h){super(e,t,i,s,o,r,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,l=o-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-r,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);let c=i[s],d=i[s+1]-c,f=(r-c)/d;return(s+f)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new pe:new B);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new B,s=[],o=[],r=[],a=new B,l=new At;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new B)}o[0]=new B,r[0]=new B;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(t===!0){let f=Math.acos(Kt(o[0].dot(o[e]),-1,1));f/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},So=class extends wn{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends So{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let n=0,e=0,t=0,i=0;function s(o,r,a,l){n=o,e=a,t=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,h){s(r,a,h*(a-o),h*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,h,c,u){let d=(r-o)/h-(a-o)/(h+c)+(a-r)/c,f=(a-r)/c-(l-r)/(c+u)+(l-a)/u;d*=c,f*=c,s(r,a,d,f)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var pr=new B,Oa=new bc,Fa=new bc,Ba=new bc,ts=class extends wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%o]:(pr.subVectors(s[0],s[1]).add(s[0]),h=pr);let u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?c=s[(a+2)%o]:(pr.subVectors(s[o-1],s[o-2]).add(s[o-1]),c=pr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Oa.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,_,m),Fa.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,_,m),Ba.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Oa.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Fa.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Ba.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(Oa.calc(l),Fa.calc(l),Ba.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vh(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+r)*l+(-3*t+3*i-2*o-r)*a+o*n+t}function Rg(n,e){let t=1-n;return t*t*e}function kg(n,e){return 2*(1-n)*n*e}function Pg(n,e){return n*n*e}function fo(n,e,t,i){return Rg(n,e)+kg(n,t)+Pg(n,i)}function Lg(n,e){let t=1-n;return t*t*t*e}function Dg(n,e){let t=1-n;return 3*t*t*n*e}function Ng(n,e){return 3*(1-n)*n*n*e}function Ug(n,e){return n*n*n*e}function po(n,e,t,i,s){return Lg(n,e)+Dg(n,t)+Ng(n,i)+Ug(n,s)}var Or=class extends wn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(po(e,s.x,o.x,r.x,a.x),po(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends wn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(po(e,s.x,o.x,r.x,a.x),po(e,s.y,o.y,r.y,a.y),po(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fr=class extends wn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends wn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends wn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(fo(e,s.x,o.x,r.x),fo(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends wn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(fo(e,s.x,o.x,r.x),fo(e,s.y,o.y,r.y),fo(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],h=s[r],c=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(Vh(a,l.x,h.x,c.x,u.x),Vh(a,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:ts,CubicBezierCurve:Or,CubicBezierCurve3:Yl,EllipseCurve:So,LineCurve:Fr,LineCurve3:$l,QuadraticBezierCurve:Br,QuadraticBezierCurve3:Zl,SplineCurve:zr}),Kl=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Jl[s.type]().fromJSON(s))}return this}},wo=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new Br(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new Or(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new zr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,o,r,a,l),this}absellipse(e,t,i,s,o,r,a,l){let h=new So(e,t,i,s,o,r,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wn=class n extends Ot{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Kt(s,0,Math.PI*2);let o=[],r=[],a=[],l=[],h=[],c=1/t,u=new B,d=new pe,f=new B,g=new B,_=new B,m=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let E=0;E<=t;E++){let S=i+E*c*s,y=Math.sin(S),k=Math.cos(S);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*k,r.push(u.x,u.y,u.z),d.x=E/t,d.y=A/(e.length-1),a.push(d.x,d.y);let w=l[3*A+0]*y,I=l[3*A+1],b=l[3*A+0]*k;h.push(w,I,b)}}for(let E=0;E<t;E++)for(let S=0;S<e.length-1;S++){let y=S+E*e.length,k=y,A=y+e.length,w=y+e.length+1,I=y+1;o.push(k,A,I),o.push(w,I,A)}this.setIndex(o),this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Vr=class n extends Wn{constructor(e=1,t=1,i=4,s=8){let o=new wo;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Hr=class n extends Ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],l=[],h=new B,c=new pe;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),r.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ns=class n extends Ot{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),o=Math.floor(o);let c=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;E(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function E(){let y=new B,k=new B,A=0,w=(t-e)/i;for(let I=0;I<=o;I++){let b=[],v=I/o,R=v*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,O=U*l+a,ee=Math.sin(O),Y=Math.cos(O);k.x=R*ee,k.y=-v*i+m,k.z=R*Y,u.push(k.x,k.y,k.z),y.set(ee,w,Y).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-v),b.push(g++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<o;b++){let v=_[b][I],R=_[b+1][I],F=_[b+1][I+1],U=_[b][I+1];(e>0||b!==0)&&(c.push(v,R,U),A+=3),(t>0||b!==o-1)&&(c.push(R,F,U),A+=3)}h.addGroup(p,A,0),p+=A}function S(y){let k=g,A=new pe,w=new B,I=0,b=y===!0?e:t,v=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let R=g;for(let F=0;F<=s;F++){let O=F/s*l+a,ee=Math.cos(O),Y=Math.sin(O);w.x=b*Y,w.y=m*v,w.z=b*ee,u.push(w.x,w.y,w.z),d.push(0,v,0),A.x=ee*.5+.5,A.y=Y*.5*v+.5,f.push(A.x,A.y),g++}for(let F=0;F<s;F++){let U=k+F,O=R+F;y===!0?c.push(O,O+1,U):c.push(O+1,O,U),I+=3}h.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class extends wo{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wo().fromJSON(s))}return this}},Og={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=bu(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,h,c,u,d,f;if(i&&(o=Hg(n,e,o,t)),n.length>80*t){a=h=n[0],l=c=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return To(o,r,t,a,l,f,0),r}};function bu(n,e,t,i,s){let o,r;if(s===Qg(n,e,t,i)>0)for(o=e;o<t;o+=i)r=Hh(o,n[o],n[o+1],r);else for(o=t-i;o>=e;o-=i)r=Hh(o,n[o],n[o+1],r);return r&&jr(r,r.next)&&(Eo(r),r=r.next),r}function is(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(jr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function To(n,e,t,i,s,o,r){if(!n)return;!r&&o&&Yg(n,i,s,o);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,o?Bg(n,i,s,o):Fg(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),Eo(n),n=h.next,a=h.next;continue}if(n=h,n===a){r?r===1?(n=zg(is(n),e,t),To(n,e,t,i,s,o,2)):r===2&&Vg(n,e,t,i,s,o):To(is(n),e,t,i,s,o,1);break}}}function Fg(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,l=t.y,h=i.y,c=s<o?s<r?s:r:o<r?o:r,u=a<l?a<h?a:h:l<h?l:h,d=s>o?s>r?s:r:o>r?o:r,f=a>l?a>h?a:h:l>h?l:h,g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&ks(s,a,o,l,r,h,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bg(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Dt(s,o,r)>=0)return!1;let a=s.x,l=o.x,h=r.x,c=s.y,u=o.y,d=r.y,f=a<l?a<h?a:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,_=a>l?a>h?a:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,p=jl(f,g,e,t,i),E=jl(_,m,e,t,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=p&&y&&y.z<=E;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==r&&ks(a,c,l,u,h,d,S.x,S.y)&&Dt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ks(a,c,l,u,h,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==r&&ks(a,c,l,u,h,d,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ks(a,c,l,u,h,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zg(n,e,t){let i=n;do{let s=i.prev,o=i.next.next;!jr(s,o)&&Mu(s,i,i.next,o)&&Ao(s,o)&&Ao(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),Eo(i),Eo(i.next),i=n=o),i=i.next}while(i!==n);return is(i)}function Vg(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Jg(r,a)){let l=Su(r,a);r=is(r,r.next),l=is(l,l.next),To(r,e,t,i,s,o,0),To(l,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Hg(n,e,t,i){let s=[],o,r,a,l,h;for(o=0,r=e.length;o<r;o++)a=e[o]*i,l=o<r-1?e[o+1]*i:n.length,h=bu(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(Zg(h));for(s.sort(Gg),o=0;o<s.length;o++)t=Wg(s[o],t);return t}function Gg(n,e){return n.x-e.x}function Wg(n,e){let t=qg(n,e);if(!t)return e;let i=Su(t,n);return is(i,i.next),is(t,t.next)}function qg(n,e){let t=e,i=-1/0,s,o=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,u;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&ks(r<h?o:i,r,l,h,r<h?i:o,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(o-t.x),Ao(t,n)&&(u<c||u===c&&(t.x>s.x||t.x===s.x&&Xg(s,t)))&&(s=t,c=u)),t=t.next;while(t!==a);return s}function Xg(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function Yg(n,e,t,i){let s=n;do s.z===0&&(s.z=jl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$g(s)}function $g(n){let e,t,i,s,o,r,a,l,h=1;do{for(t=n,n=null,o=null,r=0;t;){for(r++,i=t,a=0,e=0;e<h&&(a++,i=i.nextZ,!!i);e++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,h*=2}while(r>1);return n}function jl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Zg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ks(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function Jg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Kg(n,e)&&(Ao(n,e)&&Ao(e,n)&&jg(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||jr(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function jr(n,e){return n.x===e.x&&n.y===e.y}function Mu(n,e,t,i){let s=gr(Dt(n,e,t)),o=gr(Dt(n,e,i)),r=gr(Dt(t,i,n)),a=gr(Dt(t,i,e));return!!(s!==o&&r!==a||s===0&&mr(n,t,e)||o===0&&mr(n,i,e)||r===0&&mr(t,n,i)||a===0&&mr(t,e,i))}function mr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function gr(n){return n>0?1:n<0?-1:0}function Kg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ao(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function jg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Su(n,e){let t=new Ql(n.i,n.x,n.y),i=new Ql(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Hh(n,e,t,i){let s=new Ql(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qg(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var Ii=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];Gh(e),Wh(i,e);let r=e.length;t.forEach(Gh);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Wh(i,t[l]);let a=Og.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function Gh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hi=class n extends Ot{constructor(e=new Tn([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],o=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];r(h)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(o,2)),this.computeVertexNormals();function r(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:ey,S,y=!1,k,A,w,I;p&&(S=p.getSpacedPoints(c),y=!0,d=!1,k=p.computeFrenetFrames(c,!1),A=new B,w=new B,I=new B),d||(m=0,f=0,g=0,_=0);let b=a.extractPoints(h),v=b.shape,R=b.holes;if(!Ii.isClockWise(v)){v=v.reverse();for(let P=0,L=R.length;P<L;P++){let M=R[P];Ii.isClockWise(M)&&(R[P]=M.reverse())}}let U=Ii.triangulateShape(v,R),O=v;for(let P=0,L=R.length;P<L;P++){let M=R[P];v=v.concat(M)}function ee(P,L,M){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(L,M)}let Y=v.length,ae=U.length;function $(P,L,M){let K,Z,me,H=P.x-L.x,Ce=P.y-L.y,Ae=M.x-P.x,C=M.y-P.y,x=H*H+Ce*Ce,X=H*C-Ce*Ae;if(Math.abs(X)>Number.EPSILON){let oe=Math.sqrt(x),he=Math.sqrt(Ae*Ae+C*C),re=L.x-Ce/oe,Be=L.y+H/oe,Ie=M.x-C/he,De=M.y+Ae/he,rt=((Ie-re)*C-(De-Be)*Ae)/(H*C-Ce*Ae);K=re+H*rt-P.x,Z=Be+Ce*rt-P.y;let ve=K*K+Z*Z;if(ve<=2)return new pe(K,Z);me=Math.sqrt(ve/2)}else{let oe=!1;H>Number.EPSILON?Ae>Number.EPSILON&&(oe=!0):H<-Number.EPSILON?Ae<-Number.EPSILON&&(oe=!0):Math.sign(Ce)===Math.sign(C)&&(oe=!0),oe?(K=-Ce,Z=H,me=Math.sqrt(x)):(K=H,Z=Ce,me=Math.sqrt(x/2))}return new pe(K/me,Z/me)}let de=[];for(let P=0,L=O.length,M=L-1,K=P+1;P<L;P++,M++,K++)M===L&&(M=0),K===L&&(K=0),de[P]=$(O[P],O[M],O[K]);let ye=[],xe,We=de.concat();for(let P=0,L=R.length;P<L;P++){let M=R[P];xe=[];for(let K=0,Z=M.length,me=Z-1,H=K+1;K<Z;K++,me++,H++)me===Z&&(me=0),H===Z&&(H=0),xe[K]=$(M[K],M[me],M[H]);ye.push(xe),We=We.concat(xe)}for(let P=0;P<m;P++){let L=P/m,M=f*Math.cos(L*Math.PI/2),K=g*Math.sin(L*Math.PI/2)+_;for(let Z=0,me=O.length;Z<me;Z++){let H=ee(O[Z],de[Z],K);Me(H.x,H.y,-M)}for(let Z=0,me=R.length;Z<me;Z++){let H=R[Z];xe=ye[Z];for(let Ce=0,Ae=H.length;Ce<Ae;Ce++){let C=ee(H[Ce],xe[Ce],K);Me(C.x,C.y,-M)}}}let nt=g+_;for(let P=0;P<Y;P++){let L=d?ee(v[P],We[P],nt):v[P];y?(w.copy(k.normals[0]).multiplyScalar(L.x),A.copy(k.binormals[0]).multiplyScalar(L.y),I.copy(S[0]).add(w).add(A),Me(I.x,I.y,I.z)):Me(L.x,L.y,0)}for(let P=1;P<=c;P++)for(let L=0;L<Y;L++){let M=d?ee(v[L],We[L],nt):v[L];y?(w.copy(k.normals[P]).multiplyScalar(M.x),A.copy(k.binormals[P]).multiplyScalar(M.y),I.copy(S[P]).add(w).add(A),Me(I.x,I.y,I.z)):Me(M.x,M.y,u/c*P)}for(let P=m-1;P>=0;P--){let L=P/m,M=f*Math.cos(L*Math.PI/2),K=g*Math.sin(L*Math.PI/2)+_;for(let Z=0,me=O.length;Z<me;Z++){let H=ee(O[Z],de[Z],K);Me(H.x,H.y,u+M)}for(let Z=0,me=R.length;Z<me;Z++){let H=R[Z];xe=ye[Z];for(let Ce=0,Ae=H.length;Ce<Ae;Ce++){let C=ee(H[Ce],xe[Ce],K);y?Me(C.x,C.y+S[c-1].y,S[c-1].x+M):Me(C.x,C.y,u+M)}}}ie(),fe();function ie(){let P=s.length/3;if(d){let L=0,M=Y*L;for(let K=0;K<ae;K++){let Z=U[K];Fe(Z[2]+M,Z[1]+M,Z[0]+M)}L=c+m*2,M=Y*L;for(let K=0;K<ae;K++){let Z=U[K];Fe(Z[0]+M,Z[1]+M,Z[2]+M)}}else{for(let L=0;L<ae;L++){let M=U[L];Fe(M[2],M[1],M[0])}for(let L=0;L<ae;L++){let M=U[L];Fe(M[0]+Y*c,M[1]+Y*c,M[2]+Y*c)}}i.addGroup(P,s.length/3-P,0)}function fe(){let P=s.length/3,L=0;Pe(O,L),L+=O.length;for(let M=0,K=R.length;M<K;M++){let Z=R[M];Pe(Z,L),L+=Z.length}i.addGroup(P,s.length/3-P,1)}function Pe(P,L){let M=P.length;for(;--M>=0;){let K=M,Z=M-1;Z<0&&(Z=P.length-1);for(let me=0,H=c+m*2;me<H;me++){let Ce=Y*me,Ae=Y*(me+1),C=L+K+Ce,x=L+Z+Ce,X=L+Z+Ae,oe=L+K+Ae;se(C,x,X,oe)}}}function Me(P,L,M){l.push(P),l.push(L),l.push(M)}function Fe(P,L,M){q(P),q(L),q(M);let K=s.length/3,Z=E.generateTopUV(i,s,K-3,K-2,K-1);z(Z[0]),z(Z[1]),z(Z[2])}function se(P,L,M,K){q(P),q(L),q(K),q(L),q(M),q(K);let Z=s.length/3,me=E.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);z(me[0]),z(me[1]),z(me[3]),z(me[1]),z(me[2]),z(me[3])}function q(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function z(P){o.push(P.x),o.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ty(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jl[s.type]().fromJSON(s)),new n(i,e.options)}},ey={generateTopUV:function(n,e,t,i,s){let o=e[t*3],r=e[t*3+1],a=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new pe(o,r),new pe(a,l),new pe(h,c)]},generateSideWallUV:function(n,e,t,i,s,o){let r=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[o*3],m=e[o*3+1],p=e[o*3+2];return Math.abs(a-c)<Math.abs(r-h)?[new pe(r,1-l),new pe(h,1-u),new pe(d,1-g),new pe(_,1-p)]:[new pe(a,1-l),new pe(c,1-u),new pe(f,1-g),new pe(m,1-p)]}};function ty(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hs=class n extends Ot{constructor(e=new Tn([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(r,2));function h(c){let u=s.length/3,d=c.extractPoints(t),f=d.shape,g=d.holes;Ii.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];Ii.isClockWise(E)===!0&&(g[m]=E.reverse())}let _=Ii.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){let E=f[m];s.push(E.x,E.y,0),o.push(0,0,1),r.push(E.x,E.y)}for(let m=0,p=_.length;m<p;m++){let E=_[m],S=E[0]+u,y=E[1]+u,k=E[2]+u;i.push(S,y,k),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ny(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function ny(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Vt=class n extends Ot{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),h=0,c=[],u=new B,d=new B,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let E=[],S=p/i,y=0;p===0&&r===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let k=0;k<=t;k++){let A=k/t;u.x=-e*Math.cos(s+A*o)*Math.sin(r+S*a),u.y=e*Math.cos(r+S*a),u.z=e*Math.sin(s+A*o)*Math.sin(r+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+y,1-S),E.push(h++)}c.push(E)}for(let p=0;p<i;p++)for(let E=0;E<t;E++){let S=c[p][E+1],y=c[p][E],k=c[p+1][E],A=c[p+1][E+1];(p!==0||r>0)&&f.push(S,y,A),(p!==i-1||l<Math.PI)&&f.push(y,k,A)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var un=class n extends Ot{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],h=[],c=new B,u=new B,d=new B;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*o,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,E=(s+1)*f+g;r.push(_,m,E),r.push(m,p,E)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yt=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends Yt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function yr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function iy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case qc:o=e,a=2*t-i;break;case Xc:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:r=e,l=2*i-t;break;case Xc:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=o*c,this._offsetNext=r*c}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,E=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let k=0;k!==a;++k)o[k]=p*r[c+k]+E*r[h+k]+S*r[l+k]+y*r[u+k];return o}},tc=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),u=1-c;for(let d=0;d!==a;++d)o[d]=r[h+d]*u+r[l+d]*c;return o}},nc=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case El:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&iy(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===aa,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let u=a*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,l=r*i,h=0;h!==i;++h)t[l+h]=t[a+h];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=El;var ss=class extends On{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Sr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends On{};ic.prototype.ValueTypeName="color";var sc=class extends On{};sc.prototype.ValueTypeName="number";var oc=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)Pi.slerpFlat(o,0,r,h-a,r,h,l);return o}},Gr=class extends On{InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends On{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Sr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends On{};rc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},sy=new ac,lc=class{constructor(e){this.manager=e!==void 0?e:sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wr=class extends Co{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},za=new At,qh=new B,Xh=new B,qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),za.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yh=new At,lo=new B,Va=new B,cc=class extends qr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),i.position.copy(lo),Va.copy(i.position),Va.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Va),i.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),Yh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yh)}},Xr=class extends Co{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hc=class extends qr{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mc="\\[\\]\\.:\\/",oy=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",ry="[^"+Mc.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",Sc),ly=/(WCOD+)?/.source.replace("WCOD",ry),cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),uy=new RegExp("^"+ay+ly+cy+hy+"$"),dy=["material","materials","bones","map"],uc=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(oy,"")}static parseTrackName(e){let t=uy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);dy.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let r=e[s];if(r===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=uc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ly=new Float32Array(1);var $h=new At,Yr=class{constructor(e,t,i=0,s=1/0){this.ray=new Cr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(e,t=!0,i=[]){return dc(e,this,i,t),i.sort(Zh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)dc(e[s],this,i,t);return i.sort(Zh),i}};function Zh(n,e){return n.distance-e.distance}function dc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let r=0,a=o.length;r<a;r++)dc(o[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Po=new B;function An(n,e,t,i,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Po.copy(e),Po[i]=0,Po.normalize();let h=.5*r/(r+a),c=1-Po.angleTo(n)/l;return Math.sign(Po[t])===1?c*h:a/(r+a)+h+h*(1-c)}var ui=class extends xn{constructor(e=1,t=1,i=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,i/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new B,l=new B,h=new B(e,t,i).divideScalar(2).subScalar(o),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=c.length/6,g=new B,_=.5/s;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(a.fromArray(c,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),c[m+0]=h.x*Math.sign(a.x)+l.x*o,c[m+1]=h.y*Math.sign(a.y)+l.y*o,c[m+2]=h.z*Math.sign(a.z)+l.z*o,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=An(g,l,"z","y",o,i),d[p+1]=1-An(g,l,"y","z",o,t);break;case 1:g.set(-1,0,0),d[p+0]=1-An(g,l,"z","y",o,i),d[p+1]=1-An(g,l,"y","z",o,t);break;case 2:g.set(0,1,0),d[p+0]=1-An(g,l,"x","z",o,e),d[p+1]=An(g,l,"z","x",o,i);break;case 3:g.set(0,-1,0),d[p+0]=1-An(g,l,"x","z",o,e),d[p+1]=1-An(g,l,"z","x",o,i);break;case 4:g.set(0,0,1),d[p+0]=1-An(g,l,"x","y",o,e),d[p+1]=1-An(g,l,"y","x",o,t);break;case 5:g.set(0,0,-1),d[p+0]=An(g,l,"x","y",o,e),d[p+1]=1-An(g,l,"y","x",o,t);break}}};var Qr=class extends es{constructor(){super();let e=new xn;e.deleteAttribute("uv");let t=new Yt({side:on}),i=new Yt,s=new Xr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new ft(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new ft(e,i);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let a=new ft(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ft(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new ft(e,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new ft(e,i);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let u=new ft(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ft(e,Xs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new ft(e,Xs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new ft(e,Xs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new ft(e,Xs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new ft(e,Xs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new ft(e,Xs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Xs(n){let e=new an;return e.color.setScalar(n),e}var ge=(n,e,t)=>new B(n,e,t),pi=Math.hypot,Et=(n,e,t)=>Math.max(e,Math.min(t,n)),be=(n,e,t,i,s,o,r,a,l)=>{let h=(n-i)/r,c=(e-s)/a,u=(t-o)/l,d=pi(h,c,u),f=pi(h/r,c/a,u/l);return f<1e-6?-Math.min(r,a,l):d*(d-1)/f},Mt=(n,e,t,i,s,o)=>{let r=s[0]-i[0],a=s[1]-i[1],l=s[2]-i[2],h=Et(((n-i[0])*r+(e-i[1])*a+(t-i[2])*l)/(r*r+a*a+l*l),0,1);return pi(n-i[0]-r*h,e-i[1]-a*h,t-i[2]-l*h)-o},Ne=(n,e,t)=>{let i=Math.max(t-Math.abs(n-e),0)/t;return Math.min(n,e)-i*i*t/4},En=(n,e,t)=>-Ne(-n,e,t),Bt=(n,e,t)=>-Ne(-n,-e,t);function pt(n,[e,t,i],[s,o,r],a){let l=Math.ceil((s-e)/a)+1,h=Math.ceil((o-t)/a)+1,c=Math.ceil((r-i)/a)+1,u=new Float32Array(l*h*c),d=(k,A,w)=>k+l*(A+h*w);for(let k=0;k<c;k++)for(let A=0;A<h;A++)for(let w=0;w<l;w++)u[d(w,A,k)]=n(e+w*a,t+A*a,i+k*a);let f=new Int32Array(l*h*c).fill(-1),g=[],_=[],m=[];for(let k=0;k<8;k++)for(let A of[1,2,4])k&A||m.push([k,k|A]);for(let k=0;k<c-1;k++)for(let A=0;A<h-1;A++)for(let w=0;w<l-1;w++){let I=[],b=0;for(let O=0;O<8;O++){let ee=u[d(w+(O&1),A+(O>>1&1),k+(O>>2))];I.push(ee),ee<0&&b++}if(!b||b===8)continue;let v=0,R=0,F=0,U=0;for(let[O,ee]of m)if(I[O]<0!=I[ee]<0){let Y=I[O]/(I[O]-I[ee]);v+=(O&1)+((ee&1)-(O&1))*Y,R+=(O>>1&1)+((ee>>1&1)-(O>>1&1))*Y,F+=(O>>2)+((ee>>2)-(O>>2))*Y,U++}f[d(w,A,k)]=g.length/3,g.push(e+(w+v/U)*a,t+(A+R/U)*a,i+(k+F/U)*a)}let p=(k,A,w,I,b)=>{k<0||A<0||w<0||I<0||(b?_.push(k,w,A,k,I,w):_.push(k,A,w,k,w,I))};for(let k=1;k<c-1;k++)for(let A=1;A<h-1;A++)for(let w=1;w<l-1;w++){let I=u[d(w,A,k)]<0;I!==u[d(w+1,A,k)]<0&&p(f[d(w,A-1,k-1)],f[d(w,A,k-1)],f[d(w,A,k)],f[d(w,A-1,k)],!I),I!==u[d(w,A+1,k)]<0&&p(f[d(w-1,A,k-1)],f[d(w-1,A,k)],f[d(w,A,k)],f[d(w,A,k-1)],!I),I!==u[d(w,A,k+1)]<0&&p(f[d(w-1,A-1,k)],f[d(w,A-1,k)],f[d(w,A,k)],f[d(w-1,A,k)],!I)}let E=new Float32Array(g.length),S=a*.35;for(let k=0;k<g.length;k+=3){let[A,w,I]=[g[k],g[k+1],g[k+2]];for(let b=0;b<2;b++){let v=n(A,w,I),R=n(A+S,w,I)-n(A-S,w,I),F=n(A,w+S,I)-n(A,w-S,I),U=n(A,w,I+S)-n(A,w,I-S),O=pi(R,F,U)||1;if(E[k]=R/O,E[k+1]=F/O,E[k+2]=U/O,!b){let ee=Et(v,-a,a)*.8;A-=ee*R/O,w-=ee*F/O,I-=ee*U/O}}g[k]=A,g[k+1]=w,g[k+2]=I}let y=new Ot;return y.setAttribute("position",new ut(g,3)),y.setAttribute("normal",new Wt(E,3)),y.setIndex(_),y}var ta={},te=(n,e=.85)=>ta["c"+n+e]||=new tn({color:n,roughness:e,sheen:.22,sheenRoughness:.5,sheenColor:new Ze(n).lerp(new Ze("#fff"),.45)}),Cn=n=>ta["s"+n]||=new tn({color:n,roughness:.62,sheen:.3,sheenRoughness:.5,sheenColor:new Ze("#ff9a7a")}),ce=(n,e=.25)=>ta["g"+n+e]||=new tn({color:n,roughness:e,clearcoat:.7,clearcoatRoughness:.15}),ea=n=>ta["h"+n]||=new tn({color:n,roughness:.6,sheen:.35,sheenRoughness:.5,sheenColor:new Ze(n).lerp(new Ze("#ffd9b0"),.35)}),we=(n,e)=>{let t=new ft(n,e);return t.castShadow=t.receiveShadow=!0,t};var Ic={nina:{name:"Nina",skin:"#d08a5c",hair:"#5a2a1c",top:"#ffc93c",legs:"#3b7ddd",shoe:"#ff4b5c",brow:"#4a2015"},beppe:{name:"Beppe",skin:"#ffc8a2",hair:"#ffffff",top:"#ff5a52",legs:"#3a4a86",shoe:"#8a5433",brow:"#f4f1ea"},karim:{name:"Karim",skin:"#e6ab7a",hair:"#33262b",top:"#2fb67c",legs:"#4c5478",shoe:"#ffffff",brow:"#2c2025"},pina:{name:"Pina",skin:"#ffd2b8",hair:"#efe9f7",top:"#9a6fd0",legs:"#ffd2b8",shoe:"#6a3d8f",brow:"#b9aecb"},marco:{name:"Marco",skin:"#eeb78c",hair:"#6b3f22",top:"#33508f",legs:"#5a5046",shoe:"#c98a3a",brow:"#5a3218"},giulia:{name:"Giulia",skin:"#f0bd95",hair:"#8a3f22",top:"#2bb3b1",legs:"#2bb3b1",shoe:"#ffffff",brow:"#6e2f18"},pepe:{name:"Pepe",skin:"#a3a0b5",hair:"#4e4a63",top:"#a3a0b5",legs:"#a3a0b5",shoe:"#4e4a63",brow:"#4e4a63"},sofia:{name:"Sofia",skin:"#ffd0ac",hair:"#e8a13a",top:"#ff8fb8",legs:"#ffd0ac",shoe:"#3b7ddd",brow:"#c07f22"},rossi:{name:"Signor Rossi",skin:"#f6c5a4",hair:"#8d8f9c",top:"#fdfdfd",legs:"#454b63",shoe:"#2b2730",brow:"#74768a"},rita:{name:"Rita",skin:"#8f5a3c",hair:"#2a1c22",top:"#8fc6f2",legs:"#26407a",shoe:"#26222e",brow:"#2a1c22"},micio:{name:"Micio",skin:"#f59a45",hair:"#d9742a",top:"#f59a45",legs:"#f59a45",shoe:"#fff3e4",brow:"#d9742a"}},rs=(n,e,t)=>Math.exp(-(((n-e)/t)**2)),fy=(n,e,t)=>{let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)},Cu={nina:{leg:22,arm:25,torso:.8,head:.9,limb:1.06,girth:n=>1.04},beppe:{leg:17,arm:26,torso:.98,head:.88,limb:1.12,girth:n=>1.06+.72*rs(n,.35,.5)},karim:{leg:37,arm:33,torso:1,head:.78,limb:.84,girth:n=>.84},pina:{leg:14,arm:19,torso:.62,head:.84,limb:.84,girth:n=>.98+.22*rs(n,.1,.5)},marco:{leg:17,arm:31,torso:1.02,head:.8,limb:1.3,girth:n=>.86+.86*fy(n,.1,1.05)},giulia:{leg:34,arm:30,torso:.92,head:.78,limb:.86,girth:n=>.9-.1*rs(n,.55,.25)},pepe:{leg:16,arm:24,torso:.92,head:.92,limb:1.1,girth:n=>1.02+.6*rs(n,.2,.6)},sofia:{leg:14,arm:18,torso:.58,head:.82,limb:.82,girth:n=>.86},rossi:{leg:30,arm:29,torso:1.06,head:.78,limb:.98,girth:n=>.98+.42*rs(n,.28,.38)},rita:{leg:27,arm:28,torso:.92,head:.84,limb:1.04,girth:n=>1.04+.16*rs(n,0,.4)},micio:{leg:9,arm:15,torso:.56,head:.74,limb:.9,girth:n=>.98+.4*rs(n,.2,.6)}},Ec=()=>1,Rc={nina:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.1,-.02,.98,.92,.9),be(n,e,t,0,-.28,.06,.93,.7,.85),.4);return s=Ne(s,be(n,e,t,0,-.13,.93,.12,.1,.11),.05),Ne(s,be(i,e,t,.99,-.12,-.05,.13,.2,.13),.05)},beppe:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.16,-.02,.9,.88,.86),be(n,e,t,0,-.36,.06,1,.7,.88),.5);return s=Ne(s,be(n,e,t,0,-.1,1,.23,.2,.2),.05),Ne(s,be(i,e,t,1,-.06,-.05,.16,.25,.15),.05)},karim:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.16,-.02,.9,.94,.87),be(n,e,t,0,-.42,.1,.78,.64,.76),.45);return s=Ne(s,Mt(n,e,t,[0,.02,.82],[0,-.14,.95],.115),.07),Ne(s,be(i,e,t,.92,-.06,-.05,.13,.2,.13),.05)}};Object.assign(Rc,{pina:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.12,-.02,.9,.86,.84),be(n,e,t,0,-.3,.06,.86,.64,.8),.4);return s=Ne(s,be(n,e,t,0,-.12,.92,.15,.13,.15),.06),s=Ne(s,be(n,e,t,0,-.78,.42,.26,.18,.24),.2),Ne(s,be(i,e,t,.93,-.1,-.05,.13,.22,.13),.05)},marco:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.14,-.02,.84,.88,.82),be(i,e,t,.28,-.46,.1,.64,.5,.7),.3);return s=Ne(s,Mt(n,e,t,[0,0,.84],[0,-.12,.94],.15),.07),Ne(s,be(i,e,t,.9,-.04,-.05,.14,.21,.13),.05)},giulia:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.14,-.02,.9,.94,.87),be(n,e,t,0,-.42,.1,.7,.62,.72),.5);return s=Ne(s,be(n,e,t,0,-.12,.92,.1,.09,.12),.06),Ne(s,be(i,e,t,.92,-.1,-.05,.12,.19,.12),.05)},pepe:(n,e,t)=>Ne(be(n,e,t,0,.2,-.05,.82,.86,.82),be(n,e,t,0,-.46,.42,.74,.54,.74),.3),sofia:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.14,-.02,.96,.9,.88),be(n,e,t,0,-.28,.08,.94,.62,.82),.4);return s=Ne(s,be(n,e,t,0,-.14,.92,.09,.08,.1),.05),Ne(s,be(i,e,t,.97,-.12,-.05,.12,.18,.12),.05)},rossi:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.28,-.04,.8,.92,.8),be(n,e,t,0,-.4,.06,.86,.62,.78),.5);return s=Ne(s,Mt(n,e,t,[0,.06,.8],[0,-.16,1],.13),.07),Ne(s,be(i,e,t,.87,-.04,-.05,.13,.23,.13),.05)},rita:(n,e,t)=>{let i=Math.abs(n),s=Ne(be(n,e,t,0,.12,-.02,.93,.92,.88),be(n,e,t,0,-.34,.08,.86,.64,.8),.45);return s=Ne(s,be(n,e,t,0,-.13,.93,.15,.1,.11),.05),Ne(s,be(i,e,t,.95,-.1,-.05,.12,.19,.12),.05)},micio:(n,e,t)=>{let i=Math.abs(n),s=be(n,e,t,0,0,0,1.05,.88,.88);return s=Ne(s,be(i,e,t,.19,-.32,.74,.27,.21,.24),.1),Ne(s,Mt(i,e,t,[.58,.5,-.02],[.74,1.02,-.04],.19),.22)}});var ls=Rc.nina,Do=0,qn=(n,e,t)=>{t||=ls;let i=1.5;for(let s=0;s<40;s++){let o=t(n,e,i);if(o<.002||(i-=o*.8,i<-.5))break}return i};function di(n,e,t,i){let s=new Tn(n.map(m=>new pe(m[0],m[1]))),o=new Hs(s),r=[],a=o.getAttribute("position"),l=o.index.array,h=(m,p,E,S)=>{if(!S){for(let w of[m,p,E])r.push(w[0],w[1],qn(w[0],w[1],i)+e+Do);return}let y=c(m,p),k=c(p,E),A=c(E,m);h(m,y,A,S-1),h(y,p,k,S-1),h(A,k,E,S-1),h(y,k,A,S-1)},c=(m,p)=>[(m[0]+p[0])/2,(m[1]+p[1])/2],u=m=>[a.getX(m),a.getY(m)];for(let m=0;m<l.length;m+=3)h(u(l[m]),u(l[m+1]),u(l[m+2]),2);let d=new Ot;d.setAttribute("position",new ut(r,3)),d.computeVertexNormals(),d.computeBoundingBox();let f=d.boundingBox,g=[];for(let m=0;m<r.length;m+=3)g.push((r[m]-f.min.x)/(f.max.x-f.min.x),(r[m+1]-f.min.y)/(f.max.y-f.min.y));d.setAttribute("uv",new ut(g,2));let _=we(d,t);return _.castShadow=!1,_}var wc=(n,e,t,i,s=0,o=.5)=>{let r=new ts(n.map(([a,l])=>ge(a,l,qn(a,l,i)+s+Do)));return at(r.getPoints(18),a=>e*(o+(1-o)*Math.sin(Math.PI*Et(a,.02,.98))**.6),t,8)};function wu(n,e,t,i){let s=n.length,o=new Float32Array((s+2)*(t+1)*3),r=new Float32Array(o.length),a=ge(0,0,1);for(let h=-1;h<=s;h++){let c=Et(h,0,s-1),u=n[Math.min(s-1,c+1)].clone().sub(n[Math.max(0,c-1)]).normalize();h<0&&(a=Math.abs(u.z)>.9?ge(0,1,0):ge(0,0,1));let d=a.clone().sub(u.clone().multiplyScalar(a.dot(u))).normalize(),f=u.clone().cross(d);a=d;let g=h<0||h===s?1e-4:e(c/(s-1));for(let _=0;_<=t;_++){let m=_/t*Math.PI*2,p=Math.cos(m),E=Math.sin(m),S=((h+1)*(t+1)+_)*3;for(let y=0;y<3;y++){let k=y===0?"x":y===1?"y":"z",A=d[k]*p+f[k]*E;o[S+y]=n[c][k]+A*g,r[S+y]=h<0?-u[k]:h===s?u[k]:A}}}if(i)return i.attributes.position.array.set(o),i.attributes.normal.array.set(r),i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=!0,i;let l=[];for(let h=0;h<s+1;h++)for(let c=0;c<t;c++){let u=h*(t+1)+c,d=u+t+1;l.push(u,u+1,d,d,u+1,d+1)}return i=new Ot,i.setAttribute("position",new Wt(o,3)),i.setAttribute("normal",new Wt(r,3)),i.setIndex(l),i}function at(n,e,t,i=18){let s=we(wu(n,e,i),t);return s.frustumCulled=!1,s.reshape=(o,r)=>wu(o,r,i,s.geometry),s}var Tc=(n,e,t,i,s=28)=>Array.from({length:s},(o,r)=>{let a=r/s*Math.PI*2;return[n+Math.cos(a)*t,e+Math.sin(a)*i]}),Xn=(n,e,t,i,s)=>{let o=we(new Vt(n,20,16),e);return o.position.set(t,i,s),o};function py(n){let e=Ic[n],t=new Je,i=Cn(e.skin),s=ea(e.hair),o=.036,r=n==="nina",a=n==="beppe",l=n==="karim",h=n==="pina",c=n==="marco",u=n==="giulia",d=n==="pepe",f=n==="sofia",g=n==="rossi",_=n==="rita",m=n==="micio";if(ls=Rc[n],Do=0,t.add(we(pt(ls,[-1.3,-1.25,-1.1],[1.3,1.25,1.35],o),i)),!d&&!m)for(let se of[-1,1]){let q=we(new Vt(.075,20,14),Cn("#"+new Ze(e.skin).lerp(new Ze("#d8553f"),.3).getHexString()));q.position.set(se*(l||u||c||h?.98:g?.93:1),-.1,.07),q.scale.set(.6,1.3,.7),q.castShadow=!1,t.add(q)}let p=.275,E=a||h?.32:c||g?.29:.365,S=.13,y=new tn({color:"#2a1a1f",roughness:.18,clearcoat:1,clearcoatRoughness:.05}),k=new tn({color:"#ffffff",roughness:.3,clearcoat:.5,clearcoatRoughness:.1}),A=new an({color:"#fff"}),w=te("#2a1a1f",.6),I=[],b=l||u||c||d||g?.325:m?.42:.345,v=d?.32:.17;for(let se of[-1,1]){let q=new Je,z=new Je,P=qn(se*b,v);q.position.set(se*b,v,P-.035),q.rotation.set(-.1,se*.3,0),t.add(q),q.add(z);let L=we(new Vt(1,40,28),k);L.scale.set(p,E,S),L.castShadow=!1,z.add(L);let M=new Je,K=we(new Vt(1,36,24),y);K.scale.set(.185,.24,.05),K.castShadow=!1,M.add(K);for(let[Ce,Ae,C]of[[.055,.085,.055],[-.06,-.085,.028]]){let x=new ft(new Vt(1,16,12),A);x.scale.set(C,C*1.15,.018),x.position.set(Ce,Ae,.043),M.add(x)}if(z.add(M),r||u||_)for(let[Ce,Ae]of[[.95,.13],[.55,.13],[.15,.1]]){let C=se*Math.cos(Ce)*p*.97,x=Math.sin(Ce)*E*.97;z.add(at([ge(C*.93,x*.93,.03),ge(C*1.12,x*1.1,.035),ge(C+se*Math.cos(Ce)*Ae,x+Math.sin(Ce)*Ae+.03,.02)],X=>.028*(1-X*.7),w,10))}let Z=Ce=>at(Array.from({length:17},(Ae,C)=>{let x=-1+C/8;return ge(x*p*.92,Ce*(.13-.2*x*x)+(Ce>0?.02:-.02),.075-.05*x*x)}),Ae=>.042*(.55+.45*Math.sin(Math.PI*Et(Ae,.05,.95))),w,12),me=Z(-1),H=Z(1);me.visible=H.visible=!1,q.add(me,H),I.push({e:q,open:z,p:M,shut:me,happy:H,s:se})}let R=a?.52:c?.54:m||h?.6:d?.82:.66,F=[-1,1].map(se=>{let q=new Je,z=l||c||g?.25:.2;return q.position.set(se*b*1.05,R,qn(se*b,R)+.03),q.rotation.y=se*.28,q.add(at([ge(-z,-.035,-.02),ge(-z*.4,.025,.02),ge(z*.4,.025,.02),ge(z,-.035,-.02)].flatMap((P,L,M)=>L<3?[0,.25,.5,.75].map(K=>P.clone().lerp(M[L+1],K)):[P]),P=>(l?.062:c?.085:a?.075:.042)*(.6+.4*Math.sin(Math.PI*Et(P,.05,.95))),ea(e.brow),14)),q.userData.y=R,t.add(q),q});Do=d||m?.02:0;let U=a?-.56:d?-.66:m?-.5:g?-.54:c?-.5:-.46,O=new Yt({color:"#7a1c2c",roughness:.8}),ee=ce("#ffffff",.35),Y=te("#ff7a7f",.7),ae=te(l?"#6b2a26":"#8a3a30",.7),$={},de=(se,q,z,P=16)=>Array.from({length:P+1},(L,M)=>{let K=-se+2*se*M/P;return[K,q+z*(K/se)**2]}),ye=(se,q,z,P)=>[...de(se,q,z),...Array.from({length:17},(L,M)=>{let K=Math.PI*(M+1)/18;return[Math.cos(K)*se,q+z*Math.cos(K)**2-P*Math.sin(K)**.8]})],xe=(se,...q)=>{$[se]=new Je,q.forEach(z=>{z.castShadow=!1,$[se].add(z)}),$[se].visible=!1,t.add($[se])},We=(se,q,z,P,L)=>{let M=q-P*.92,K=[];for(let[Z,me]of Tc(0,M,L,P*.42)){let H=Et(Z/se,-.98,.98),Ce=q+z*H*H-P*(1-H*H)**.4;K.push([Z,Math.max(me,Ce+.02)])}return K};xe("smile",wc(de(.25,U-.05,.1),.034,ae,null,.006,.7)),xe("sad",wc(de(.2,U-.03,-.09),.034,ae,null,.006,.7)),xe("flat",wc([[-.17,U-.05],[0,U-.04],[.17,U-.06]],.034,ae,null,.006,.7)),xe("happy",di(ye(.36,U,.07,.36),.012,O),di(We(.36,U,.07,.36,.2),.02,Y),di([...de(.31,U-.015,.052),...de(.28,U-.105,.045).reverse()],.024,ee)),xe("a",di(ye(.22,U+.01,.03,.26),.012,O),di(We(.22,U+.01,.03,.26,.13),.02,Y)),xe("e",di(ye(.27,U,.04,.15),.012,O),di([...de(.22,U-.01,.026),...de(.2,U-.065,.022).reverse()],.02,ee)),xe("o",di(Tc(0,U-.08,.125,.145),.012,O)),$.open=$.a,$.closed=$.smile,$.effort=$.flat,Do=0;let nt=document.createElement("canvas");nt.width=nt.height=64;let ie=nt.getContext("2d"),fe=ie.createRadialGradient(32,32,4,32,32,31);fe.addColorStop(0,"rgba(255,92,80,1)"),fe.addColorStop(.55,"rgba(255,92,80,.75)"),fe.addColorStop(1,"rgba(255,92,80,0)"),ie.fillStyle=fe,ie.fillRect(0,0,64,64);let Pe=new Ni(nt);Pe.colorSpace=Jt;let Me=new an({map:Pe,transparent:!0,opacity:.36,depthWrite:!1});for(let se of[-1,1]){let q=di(Tc(se*(d?.5:.62),d?.02:-.25,.19,.14),.012,Me);q.receiveShadow=!1,t.add(q)}let Fe=(se,q,z)=>(P,L,M)=>{let K=z(P,L,M);for(let[Z,me,H,Ce]of se)Math.abs(P-Z)<Ce+.4&&Math.abs(L-me)<Ce+.4&&(K=Ne(K,pi(P-Z,L-me,M-H)-Ce,q));return K};if(r){let se=[[-.62,.72,.52,.25],[-.28,.86,.64,.27],[.1,.9,.66,.27],[.46,.82,.58,.26],[.76,.58,.42,.24],[-.86,.42,.36,.24],[-1,.08,.16,.22],[1,.1,.16,.22],[-1.02,-.22,.02,.19],[1.02,-.2,.02,.19]];for(let L=0;L<16;L++){let M=L*2.4,K=1-L/15*1.7,Z=Math.sqrt(Math.max(0,1-K*K));se.push([Math.cos(M)*Z*.36,1.4+K*.3,-.18+Math.sin(M)*Z*.36,.22])}let q=(L,M,K)=>{let Z=be(L,M,K,0,.14,-.16,1.07,1.03,1);return Z=En(Z,be(L,M,K,0,-.3,.95,1.05,1,.85),.1),Z=Ne(Z,pi(L,M-1.4,K+.18)-.4,.1),Bt(Z,-(M+.55),.15)};t.add(we(pt(Fe(se,.07,q),[-1.35,-.8,-1.3],[1.35,2.25,1.1],o),s));let z=at(Array.from({length:49},(L,M)=>{let K=-Math.PI*.5+M/48*Math.PI;return ge(Math.sin(K)*1.11,.12+Math.cos(K)*1.05,.12-.1*Math.cos(K))}),()=>.115,te("#ff4b5c",.6),18);t.add(z);let P=L=>{let M=we(pt((K,Z,me)=>{let H=Math.abs(K);return Ne(be(K,Z,me,0,0,0,.1,.11,.1),be(H-.2,Z-H*.35,me,0,0,0,.18,.13,.09),.05)},[-.5,-.3,-.2],[.5,.4,.2],.03),L);return M.position.set(.52,1.12,.28),M.rotation.set(-.2,.3,-.45),M};t.add(P(te("#ff4b5c",.6)));for(let L of[-1,1]){let M=we(new Vt(.085,20,16),ce("#ffd34d",.2));M.position.set(L*1.07,-.36,.02),t.add(M)}}else if(l){let se=[[[-.62,.78,.5],[-.3,1.22,.62],.24],[[-.3,.88,.62],[.06,1.34,.66],.27],[[.06,.9,.64],[.44,1.32,.6],.27],[[.42,.82,.54],[.76,1.12,.42],.23]];t.add(we(pt((q,z,P)=>{let L=be(q,z,P,0,.26,-.14,.97,.98,.93);L=En(L,be(q,z,P,0,-.28,.95,1,1,.82),.08),L=Bt(L,-(z+.22),.1),L=Ne(L,be(q,z,P,.05,1.02,.1,.7,.3,.6),.2);for(let[M,K,Z]of se)L=Ne(L,Mt(q,z,P,M,K,Z*(1-.25*Et((z-M[1])/.5,0,1))),.045);return L},[-1.25,-.5,-1.2],[1.25,1.75,1.05],o),s)),t.add(we(pt((q,z,P)=>{let L=Math.abs(q),M=ls(q,z,P)-.055;return M=Bt(M,z+.3-.75*Et(L-.45,0,.5),.06),M=Bt(M,-(P+.02),.08),M=En(M,be(q,z,P,0,-.5,1,.4,.245,.6),.05),M=En(M,be(L,z,P,.5,-.18,.8,.3,.2,.4),.08),M},[-1.2,-1.3,-.3],[1.2,.3,1.2],o),s),we(pt((q,z,P)=>{let L=Math.abs(q);return Ne(Mt(L,z,P,[.02,-.335,qn(.02,-.335)+.01],[.2,-.35,qn(.2,-.35)],.07),Mt(L,z,P,[.2,-.35,qn(.2,-.35)],[.36,-.45,qn(.36,-.45)],.045),.05)},[-.6,-.65,.5],[.6,-.15,1.2],.026),s))}else if(h){let se=[];for(let z=0;z<26;z++){let P=z*2.4,L=.98-z/25*1.15,M=Math.sqrt(1-L*L),K=Math.cos(P)*M,Z=Math.sin(P)*M;Z>.55&&L<.42||se.push([K*.92,.28+L*.92,-.12+Z*.84,.3])}se.push([-.52,.86,.5,.24],[-.18,.96,.6,.25],[.18,.96,.6,.25],[.52,.86,.5,.24],[-.86,.42,.3,.25],[.86,.42,.3,.25],[-.94,.1,.06,.22],[.94,.1,.06,.22]),t.add(we(pt(Fe(se,.06,(z,P,L)=>{let M=be(z,P,L,0,.26,-.16,.92,.92,.88);return En(M,be(z,P,L,0,-.3,.9,1,1,.84),.08)}),[-1.45,-.5,-1.4],[1.45,1.6,1],o),s));let q=ce("#e2467a",.25);for(let z of[-1,1]){let P=we(new un(.33,.04,14,44),q);P.position.set(z*.37,.15,.97),P.rotation.y=z*.22,P.scale.y=.95,t.add(P,at([ge(z*.7,.2,.86),ge(z*.92,.16,.4),ge(z*.98,.08,0)],()=>.03,q,10));for(let L=0;L<9;L++)t.add(Xn(.04,ce("#ffd34d",.2),z*(.98+.05*Math.sin(L)),.02-L*.1,-.02+L*.015))}t.add(at([ge(-.06,.2,1.04),ge(0,.23,1.06),ge(.06,.2,1.04)],()=>.034,q,10))}else if(c){t.add(we(pt((q,z,P)=>{let L=be(q,z,P,0,.16,-.14,.91,.92,.88);return L=En(L,be(q,z,P,0,-.2,.95,1,1,.9),.06),L=Bt(L,z-.55,.05),Bt(L,-(z+.3),.08)},[-1.2,-.6,-1.2],[1.2,.8,.6],o),s));let se=ce("#ffc21f",.35);t.add(we(pt((q,z,P)=>{let L=be(q,z,P,0,.5,-.06,1.02,.82,1.02);return L=Bt(L,-(z-.56),.05),L=Ne(L,Bt(be(q,z,P,0,.6,.12,1.12,.4,1.22),Math.abs(z-.6)-.045,.04),.06),Ne(L,Math.max(Math.abs(q)-.13,Math.abs(be(q,z,P,0,.5,-.06,1.08,.9,1.08))-.02,.62-z),.06)},[-1.3,.4,-1.3],[1.3,1.55,1.5],o),se))}else if(u){t.add(we(pt((q,z,P)=>{let L=be(q,z,P,0,.22,-.14,.99,.99,.95);return L=En(L,be(q,z,P,.14,-.3,.95,.98,1.02,.82),.08),L=Bt(L,-(z+.3),.15),L=Ne(L,Mt(q,z,P,[.5,.92,.46],[-.62,.62,.56],.2),.1),L=Ne(L,Mt(q,z,P,[-.62,.62,.56],[-.94,.1,.22],.16),.1),Ne(L,Mt(q,z,P,[.5,.92,.46],[.92,.3,.26],.16),.1)},[-1.3,-.5,-1.3],[1.3,1.45,1.05],o),s)),t.add(we(pt((q,z,P)=>{let L=Ne(be(q,z,P,.95,.55,-.62,.3,.3,.3),Mt(q,z,P,[1.12,.45,-.62],[1.38,-.3,-.5],.27),.15);return L=Ne(L,Mt(q,z,P,[1.38,-.3,-.5],[1.2,-.85,-.42],.19),.16),Ne(L,Mt(q,z,P,[1.2,-.85,-.42],[1.32,-1.1,-.4],.07),.14)},[.5,-1.35,-1.1],[1.85,1,-.05],o),s));let se=we(new un(.2,.08,12,28),te("#ffd34d",.6));se.position.set(1.05,.52,-.62),se.rotation.set(.4,.9,.3),t.add(se);for(let q of[-1,1])t.add(Xn(.055,ce("#ffffff",.1),q*.98,-.32,.02))}else if(d){let se=Cn("#ece6ea"),q=Cn("#e9a9b6");t.add(we(pt((z,P,L)=>{let M=ls(z,P,L)-.016;return Bt(M,be(z,P,L,0,-.6,.85,.8,.56,.62),.05)},[-1,-1.2,0],[1,.1,1.35],.034),se));for(let z of[-1,1]){t.add(Xn(.07,te("#6d6880",.6),z*.2,-.32,qn(z*.2,-.32)-.01));let P=new Je;P.add(we(pt((L,M,K)=>{let Z=be(L,M,K,0,.62,0,.24,.74,.16);return En(Z,be(L,M,K,0,.62,.16,.14,.56,.1),.05)},[-.35,-.2,-.3],[.35,1.45,.3],.034),i),we(pt((L,M,K)=>be(L,M,K,0,.62,.03,.15,.56,.07),[-.3,-.1,-.2],[.3,1.3,.2],.034),q)),P.position.set(z*.56,.72,-.1),P.rotation.z=-z*.42,t.add(P),t["ear"+z]=P}t.add(we(pt(Fe([[-.16,.98,.46,.19],[.12,1.02,.48,.2],[.02,.82,.66,.15],[-.05,1.12,.2,.22],[.02,1.1,-.12,.24],[0,.98,-.42,.25],[0,.74,-.66,.25],[0,.42,-.8,.24]],.08,()=>9),[-.7,.1,-1.2],[.7,1.5,1],o),s))}else if(f){t.add(we(pt((se,q,z)=>{let P=Math.abs(se),L=be(se,q,z,0,.2,-.14,1.05,.98,.97);L=En(L,be(se,q,z,0,-.36,.95,1.02,1,.84),.07),L=Bt(L,-(q+.3),.12);for(let[M,K,Z]of[[-.42,.62,.66],[-.14,.56,.76],[.14,.56,.76],[.42,.62,.66]])L=Ne(L,be(se,q,z,M,K,Z,.17,.26,.14),.05);return L=Ne(L,be(P,q,z,1.16,.5,-.2,.2,.2,.2),.06),L=Ne(L,Mt(P,q,z,[1.3,.42,-.2],[1.62,-.12,-.12],.23),.08),Ne(L,be(P,q,z,1.66,-.32,-.1,.13,.22,.13),.12)},[-2,-.75,-1.3],[2,1.35,1.05],o),s));for(let se of[-1,1])for(let q of[-.09,.09])t.add(Xn(.13,ce("#3b7ddd",.3),se*1.16+q,.62+Math.abs(q)*.3,.02));for(let se of[-1,1])for(let[q,z]of[[.5,-.12],[.62,-.02],[.72,-.14]])t.add(Xn(.022,Cn("#d98a5a"),se*q,z,qn(se*q,z)));t.add(we(new xn(.001,.001,.001),s))}else if(g){t.add(we(pt((q,z,P)=>{let L=Math.abs(q),M=9;for(let[K,Z,me,H]of[[.82,.34,-.1,.18],[.88,.14,-.2,.19],[.8,0,-.42,.22],[.56,-.04,-.66,.24],[.22,-.06,-.76,.24]])M=Ne(M,pi(L-K,z-Z,P-me)-H,.1);return M},[-1.2,-.5,-1.2],[1.2,.7,.3],o),s),we(pt((q,z,P)=>{let L=Math.abs(q);return Ne(Mt(L,z,P,[.04,-.37,.93],[.26,-.36,.87],.062),Mt(L,z,P,[.26,-.36,.87],[.44,-.27,.76],.03),.05)},[-.6,-.55,.5],[.6,-.1,1.1],.024),s));for(let q=-1;q<2;q++)t.add(at(Array.from({length:12},(z,P)=>{let L=-.9+P/11*1.7;return ge(Math.sin(L)*.84,.27+Math.cos(L)*.905,.06+q*.1-.1*Math.sin(L))}),z=>.022*Math.sin(Math.PI*Et(z,.08,.92))+.004,s,8));let se=ce("#2b2730",.3);for(let q of[-1,1]){let z=we(new un(.27,.03,12,40),se);z.scale.set(1.1,.82,1),z.position.set(q*.345,.12,.96),z.rotation.y=q*.2,t.add(z,at([ge(q*.64,.16,.84),ge(q*.86,.14,.4),ge(q*.92,.06,0)],()=>.025,se,10))}t.add(at([ge(-.05,.16,1),ge(0,.18,1.02),ge(.05,.16,1)],()=>.028,se,10))}else if(_){t.add(we(pt((z,P,L)=>{let M=Math.abs(z),K=be(z,P,L,0,.16,-.16,1.06,1,.98);return K=En(K,be(z,P,L,0,-.3,.95,.93,1.1,.86),.07),K=Bt(K,P-.7,.05),K=Ne(K,Mt(M,P,L,[.96,.2,-.02],[1,-.5,.06],.22),.12),K=Ne(K,Mt(z,P,L,[-.9,-.45,-.4],[.9,-.45,-.4],.3),.15),Bt(K,-(P+.74),.06)},[-1.45,-1,-1.3],[1.45,.9,.8],o),s));let se=te("#26407a",.8),q=ce("#1b2230",.25);t.add(we(pt((z,P,L)=>{let M=be(z,P,L,0,.98,-.1,1.14,.34,1.12);return M=Ne(M,Bt(be(z,P,L,0,.7,-.08,.99,.6,.97),Math.abs(P-.74)-.16,.04),.06),M},[-1.3,.5,-1.4],[1.3,1.45,1.2],o),se),we(pt((z,P,L)=>{let M=be(z,P,L,0,.58,.6,.8,.6,.62);return M=Bt(M,Math.abs(P-.62+.42*(L-.8)+.16*z*z)-.035,.04),En(M,be(z,P,L,0,.5,-.08,.92,.9,.9),.03)},[-1,.1,.3],[1,.95,1.4],.03),q),at(Array.from({length:25},(z,P)=>{let L=-1.15+P/24*2.3;return ge(Math.sin(L)*1,.66,-.08+Math.cos(L)*.98)}),()=>.035,ce("#ffd34d",.25),8),Xn(.1,ce("#ffd34d",.2),0,.82,.93));for(let z of[-1,1]){let P=we(new un(.1,.024,12,28),ce("#ffd34d",.2));P.position.set(z*1.02,-.42,.24),P.rotation.y=1,t.add(P)}}else if(m){let se=Cn("#fff3e4");t.add(we(pt((z,P,L)=>Bt(ls(z,P,L)-.014,be(z,P,L,0,-.42,.8,.52,.34,.5),.04),[-.7,-.9,.2],[.7,.1,1.2],.03),se),we(pt((z,P,L)=>{let M=Math.abs(z),K=Math.min(Mt(z,P,L,[0,.9,.1],[0,.5,.85],.055),Mt(M,P,L,[.2,.86,.1],[.2,.58,.75],.045),Mt(M,P,L,[1.15,-.02,.2],[.82,0,.6],.045),Mt(M,P,L,[1.1,-.22,.2],[.8,-.18,.62],.045));return Bt(ls(z,P,L)-.012,K,.02)},[-1.2,-.5,-.1],[1.2,1.2,1.1],.026),s));for(let z of[-1,1]){let P=we(pt((L,M,K)=>Mt(L,M,K,[0,0,0],[.1,.26,0],.12),[-.2,-.2,-.2],[.3,.5,.2],.03),Cn("#ffb3a8"));P.scale.x=z,P.position.set(z*.6,.72,.09),P.scale.z=.5,t.add(P);for(let L of[-1,0,1])t.add(at([ge(z*.42,-.34+L*.05,.9),ge(z*.85,-.3+L*.12,.86),ge(z*1.22,-.32+L*.2,.72)],M=>.015*(1-M*.7),te("#fff",.6),6))}let q=we(pt((z,P,L)=>Ne(be(Math.abs(z)-.05,P-.02,L,0,0,0,.06,.05,.05),be(z,P+.03,L,0,0,0,.04,.05,.05),.05),[-.2,-.2,-.15],[.2,.2,.15],.02),ce("#f0637a",.3));q.position.set(0,-.2,.99),t.add(q)}else{t.add(we(pt((P,L,M)=>{let K=Math.abs(P),Z=9;for(let[me,H,Ce,Ae]of[[.98,.3,-.12,.24],[1.06,.08,-.2,.22],[.98,-.12,-.36,.22],[.88,.1,-.5,.3],[.6,0,-.75,.3],[.25,-.05,-.88,.3]])Z=Ne(Z,pi(K-me,L-H,M-Ce)-Ae,.08);return Z},[-1.4,-.5,-1.3],[1.4,.75,.3],o),s)),t.add(we(pt((P,L,M)=>{let K=Math.abs(P),Z=Ne(Mt(K,L,M,[.1,-.34,1.02],[.32,-.38,.97],.15),Mt(K,L,M,[.32,-.38,.97],[.6,-.33,.83],.1),.1);return Ne(Z,pi(K-.7,L+.22,M-.77)-.05,.12)},[-1,-.7,.5],[1,0,1.35],.03),s));let se=te("#4f8f86",.95),q=te("#3d766e",.95);t.add(we(pt((P,L,M)=>{let K=be(P,L,M,0,.74,-.1,1.14,.5,1.14);return Bt(K,-(L-.62+.1*M),.14)},[-1.3,.35,-1.4],[1.3,1.45,1.2],o),se),we(pt((P,L,M)=>{let K=be(P,L,M,0,.62,.72,.82,.6,.68);return K=Bt(K,Math.abs(L-.68+.3*(M-.75)+.14*P*P)-.06,.06),En(K,be(P,L,M,0,.3,-.1,.85,.9,.85),.04)},[-1.05,.2,.3],[1.05,1.05,1.6],o),q));let z=we(new Vt(.1,20,14),q);z.position.set(0,1.24,-.1),z.scale.y=.6,t.add(z)}return t.face={set({blink:se=0,eye:q="open",mouth:z="smile",brow:P=0,worry:L=0,look:M=[0,0],wide:K=0}){let Z=q==="open"?1-se:0;for(let me of I){me.open.visible=Z>.12,me.open.scale.set(1+(1-Z)*.1+K*.06,Math.max(.05,Z)*(1+K*.1),1),me.shut.visible=Z<=.12&&q!=="happy",me.happy.visible=Z<=.12&&q==="happy";let H=Et(M[0],-1,1)*.095-me.s*.02,Ce=Et(M[1],-1,1)*.12;me.p.position.set(H,Ce,S*Math.sqrt(Math.max(.05,1-(H/p)**2-(Ce/E)**2))-.012),me.p.rotation.set(-Ce*.9,H*.9,0)}F.forEach((me,H)=>{me.position.y=me.userData.y+P*.16,me.rotation.z=(H?-1:1)*L*.4});for(let me in $)$[me].visible=!1;($[z]||$.smile).visible=!0}},t.face.set({}),t}var as=[[-.18,.34,.27],[-.05,.385,.31],[.15,.4,.325],[.4,.39,.32],[.7,.4,.325],[1,.455,.34],[1.2,.47,.31],[1.33,.38,.26],[1.42,.22,.2],[1.47,.1,.1]],Iu=n=>{let e=0;for(;e<as.length-2&&as[e+1][0]<n;)e++;let t=as[Math.max(0,e-1)],i=as[e],s=as[e+1],o=as[Math.min(as.length-1,e+2)],r=Et((n-i[0])/(s[0]-i[0]),0,1),a=l=>.5*(2*i[l]+(s[l]-t[l])*r+(2*t[l]-5*i[l]+4*s[l]-o[l])*r*r+(3*i[l]-t[l]-3*s[l]+o[l])*r**3);return[a(1)*Ec(n),a(2)*Ec(n)]},ln=(n,e,t=0)=>{let[i,s]=Iu(n),o=Math.cos(e),r=Math.sin(e),a=2.4,l=(Math.abs(r)**a+Math.abs(o)**a)**(-1/a);return ge(r*l*(i+t),n,o*l*(s+t))};function ht(n,e,t,i,s,o,r=()=>1,a=34,l=26){let h=[],c=[];for(let d=0;d<=l;d++)for(let f=0;f<=a;f++){let g=f/a,_=d/l,m=r(_),p=(t+i)/2,E=Math.min(1,Math.min(g,1-g)*14,Math.min(_,1-_)*12),S=i-t>6.2?Math.min(1,Math.min(_,1-_)*12):E,y=ln(n+(e-n)*_,p+(t+(i-t)*g-p)*m,-.03+(s+.03)*Math.sqrt(S));h.push(y.x,y.y,y.z)}for(let d=0;d<l;d++)for(let f=0;f<a;f++){let g=d*(a+1)+f,_=g+a+1;c.push(g,g+1,_,_,g+1,_+1)}let u=new Ot;return u.setAttribute("position",new ut(h,3)),u.setIndex(c),u.computeVertexNormals(),we(u,o)}var pn=(n,e,t,i=.02)=>at(new ts(n.map(([s,o])=>ln(s,o,i))).getPoints(24),()=>e,t,10);function my(n){Ec=Cu[n].girth;let e=Ic[n],t=new Je,i=te(e.top),s=Math.PI*2;if(t.add(ht(-.18,1.46,0,s,0,i,void 0,48,40)),n==="nina"){let o=te(e.legs,.9),r=te("#6d9fdc",.9),a=new Yt({color:"#ffcf5a",metalness:.9,roughness:.3});t.add(ht(-.22,.5,0,s,.035,o,void 0,48,20),pn([[.5,0],[.5,1.05],[.5,2.1],[.5,3.14],[.5,4.2],[.5,5.24],[.5,6.28]],.035,o,.012),ht(.42,1.06,-.95,.95,.045,o,l=>1-.22*l));for(let l of[-1,1]){t.add(pn([[1,l*.62],[1.2,l*.75],[1.34,l*1],[1.36,l*1.7],[1.2,Math.PI-l*-0-.8*(l>0?1:-1)*1],[.5,l>0?2.7:3.6]].slice(0,4),.06,o,.03));let h=we(new ns(.055,.055,.03,20),a),c=ln(.98,l*.62,.075);h.position.copy(c),h.rotation.x=Math.PI/2,h.rotation.z=-l*.4,t.add(h)}t.add(ht(.6,.88,-.42,.42,.072,o,l=>.84+.16*l),pn([[.86,-.38],[.875,0],[.86,.38]],.012,r,.078),pn([[.9,-.3],[.9,.3]],.004,r,.05))}if(n==="beppe"){let o=te("#f7efdd",.9);t.add(ht(-.3,.72,-1.5,1.5,.05,o),ht(.6,1.1,-.72,.72,.05,o,a=>1-.2*a),ht(.12,.4,-.5,.5,.075,o)),t.add(pn([[1.08,-.5],[1.25,-.62],[1.4,-.8]],.028,o,.04),pn([[1.08,.5],[1.25,.62],[1.4,.8]],.028,o,.04),pn([[.55,1.3],[.55,2.2],[.55,3.1],[.55,4],[.55,4.98]],.035,o,.02));for(let a of[-1,1])t.add(ht(1.24,1.43,a>0?.08:-.9,a>0?.9:-.08,.05,te("#d84a58")));let r=ln(.86,0,.05)}if(n==="karim"&&(t.add(ht(.78,.98,0,s,.012,te("#fbfaf5"),void 0,48,10),ht(.85,.91,0,s,.02,te("#ffc02e"),void 0,48,8),ht(-.2,-.12,0,s,.02,te("#107251"),void 0,48,8)),t.add(pn([[1.41,0],[1.41,1.57],[1.41,3.14],[1.41,4.71],[1.41,6.28]],.045,te("#107251"),0))),n==="pina"){let o=te("#fff6fb",.9),r=te("#b58be4",.95),a=te("#5b3f8c",.9);t.add(ht(.3,1.44,.34,s-.34,.05,r,void 0,44,24),ht(1.2,1.46,0,s,.03,o,void 0,40,10));for(let h of[.5,.8,1.1]){let c=we(new Vt(.05,16,12),ce("#ffd34d",.25));c.position.copy(ln(h,.42,.07)),t.add(c)}for(let h=0;h<11;h++){let c=we(new Vt(.055,16,12),ce("#ffffff",.12));c.position.copy(ln(1.24-.1*Math.cos((h-5)/5*1.4),(h-5)*.19,.06)),t.add(c)}let l=we(new Wn([[.02,-.42],[.6,-.52],[.67,-.52],[.7,-.46],[.62,-.2],[.55,.05],[.5,.3],[.42,.5],[.02,.5]].map(h=>new pe(...h)),48),a);l.scale.z=.86,t.add(l),t.add(pn([[.48,0],[.48,1.57],[.48,3.14],[.48,4.71],[.48,6.28]],.04,a,.06))}if(n==="marco"){let o=te("#ff7a2b",.8),r=ce("#f5f2dc",.3);t.add(ht(.12,1.44,.3,s-.3,.055,o,void 0,50,26),ht(.42,.54,.3,s-.3,.075,r,void 0,50,8),ht(.8,.92,.3,s-.3,.075,r,void 0,50,8));for(let l of[-1,1])t.add(ht(.8,1.42,l>0?.62:-.82,l>0?.82:-.62,.078,r,void 0,10,20));t.add(ht(-.2,.1,0,s,.03,te(e.legs,.9),void 0,48,10),pn([[.1,0],[.1,1.57],[.1,3.14],[.1,4.71],[.1,6.28]],.05,te("#3b2c20",.7),.02));let a=we(new xn(.13,.1,.05),ce("#ffd34d",.25));a.position.copy(ln(.1,0,.08)),t.add(a)}if(n==="giulia"){let o=te("#1f8d8b"),r=ce("#38405e",.35);t.add(ht(-.3,.1,0,s,.03,i,void 0,48,12));for(let c of[-1,1])t.add(pn([[1.44,c*.85],[1.3,c*.4],[1.12,0]],.035,o,.02),pn([[1.4,c*1.2],[1.2,c*.62],[.95,c*.42],[.78,c*.1]],.028,r,.05));t.add(pn([[.78,0],[.66,.12],[.6,.3]],.028,r,.05));let a=we(new ns(.09,.09,.05,24),ce("#e8edf5",.2));a.position.copy(ln(.56,.34,.06)),a.rotation.x=Math.PI/2,t.add(a);let l=we(new xn(.2,.14,.03),ce("#fff",.4));l.position.copy(ln(1,-.62,.03)),l.rotation.y=-.5,t.add(l);let h=we(new Vt(.03,12,10),ce("#ff4b5c"));h.position.copy(ln(1,-.62,.055)),t.add(h)}if(n==="pepe"){t.add(ht(-.16,1,-.95,.95,.02,Cn("#ece6ea"),l=>1-.35*l),ht(1.12,1.4,0,s,.09,te("#ff5a52",.8),void 0,48,14));let o=we(pt((l,h,c)=>{let u=Math.abs(l);return Ne(be(l,h,c,0,0,0,.1,.1,.09),be(u-.14,h+.2+u*.2,c,0,0,0,.1,.2,.05),.06)},[-.45,-.55,-.2],[.45,.25,.2],.03),te("#ff5a52",.8));o.position.copy(ln(1.18,0,.16)),t.add(o);let r=at([ge(0,0,-.55),ge(.25,-.1,-.85),ge(.5,.15,-.95),ge(.62,.4,-.9)],()=>.05,i,10),a=Xn(.15,ea(e.hair),.64,.52,-.9);t.add(r,a)}if(n==="sofia"){let o=te("#ff8fb8",.9),r=te("#ffffff",.9),a=we(new Wn([[.02,-.3],[.6,-.44],[.68,-.44],[.7,-.37],[.56,0],[.44,.35],[.36,.6],[.02,.6]].map(c=>new pe(...c)),60),o),l=a.geometry.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),d=l.getZ(c),f=1+.05*Math.cos(Math.atan2(d,u)*10)*Et(.3-l.getY(c),0,.7);l.setX(c,u*f),l.setZ(c,d*f*.9)}a.geometry.computeVertexNormals(),t.add(a);for(let c of[-1,1])t.add(ht(1.2,1.45,c>0?.04:-1,c>0?1:-.04,.05,r),pn([[1.42,c*1],[1.1,c*.85],[.75,c*1],[.6,c*1.5]],.055,te("#3b7ddd",.8),.04));let h=we(pt((c,u,d)=>{let f=be(c,u,d,0,.9,-.55,.46,.56,.34);return Ne(f,be(c,u,d,0,.7,-.8,.32,.26,.14),.05)},[-.6,.2,-1.1],[.6,1.6,0],.034),te("#3b7ddd",.8));t.add(h);for(let c=0;c<9;c++)t.add(Xn(.05,r,...ln(.75-c%3*.2,-.7+c%3*.1+Math.floor(c/3)*.62,.1+c%3*.08).toArray()))}if(n==="rossi"){let o=te("#5b6484",.85),r=te("#495172",.85),a=te("#d2344b",.7);t.add(ht(-.3,1.44,.3,s-.3,.06,o,void 0,50,30));for(let l of[-1,1])t.add(ht(.55,1.42,l>0?.26:-.62,l>0?.62:-.26,.085,r,h=>.45+.55*h,14,24),ht(1.28,1.45,l>0?.04:-.7,l>0?.7:-.04,.06,te("#fff",.8)));t.add(ht(.3,1.24,-.17,.17,.045,a,l=>1-.45*l,12,24),ht(1.2,1.34,-.13,.13,.075,a,()=>1,10,8),ht(1,1.1,-.85,-.6,.1,te("#fff",.8),()=>1,8,6));for(let l of[.1,.32]){let h=we(new Vt(.045,14,10),ce("#2b2730",.3));h.position.copy(ln(l,.42,.07)),t.add(h)}t.add(ht(-.2,.16,0,s,.02,te(e.legs,.9),void 0,48,10))}if(n==="rita"){let o=te("#26407a",.85),r=ce("#ffd34d",.25);t.add(ht(.1,1.18,.5,s-.5,.05,o,void 0,50,26),ht(-.25,.16,0,s,.03,o,void 0,48,10));for(let l of[-1,1])t.add(ht(1.26,1.45,l>0?.06:-.8,l>0?.8:-.06,.05,te("#a9d6f7",.8)));t.add(ht(.5,1.28,-.12,.12,.04,te("#ff5a52",.7),l=>1-.3*l,12,20));for(let l of[.35,.6,.85]){let h=we(new Vt(.042,14,10),r);h.position.copy(ln(l,.62,.06)),t.add(h)}let a=we(new Vt(.07,16,12),r);a.scale.z=.4,a.position.copy(ln(.98,-.72,.06)),t.add(a)}if(n==="micio"){t.add(ht(-.16,1.05,-.8,.8,.02,Cn("#fff3e4"),r=>1-.3*r),ht(1.2,1.4,0,s,.07,ce("#e2467a",.35),void 0,48,12));let o=Xn(.12,ce("#ffd34d",.15),0,0,0);o.position.copy(ln(1.18,0,.16)),t.add(o);for(let r of[.35,.65,.95])t.add(ht(r,r+.13,1.3,s-1.3,.016,te("#d9742a",.8),void 0,30,8));t.add(at(new ts([ge(0,0,-.4),ge(.35,-.05,-.8),ge(.85,.2,-.85),ge(1,.75,-.75),ge(.85,1.15,-.7)]).getPoints(26),r=>.11*Math.min(1,.6+r*2),i,14),Xn(.12,ea(e.hair),.85,1.17,-.7))}return t}var gy=()=>pt((n,e,t)=>{let i=Ne(be(n,e,t,0,.1,.02,.17,.2,.24),be(n,e,t,0,.05,.32,.185,.15,.26),.16);return i=Bt(i,-(e+.03),.04),i},[-.3,-.15,-.35],[.3,.4,.7],.026),yy=()=>pt((n,e,t)=>Bt(Math.min(be(n,e*.2,t,0,0,.02,.195,.4,.265),9)<9?Ne(be(n,0,t,0,0,.02,.195,.4,.27),be(n,0,t,0,0,.33,.21,.4,.28),.1):9,Math.abs(e+.045)-.045,.03),[-.3,-.15,-.35],[.3,.06,.7],.022),Tu,Au;function _y(n){let e=new Je;Tu||=gy(),Au||=yy(),e.add(we(Tu,ce(n,.45)),we(Au,te(n==="#f4f4f2"?"#cf2438":"#f6f0e4",.7)));for(let t of[.12,.21,.3])e.add(at([ge(-.085,.235-t*.22,t),ge(0,.262-t*.25,t+.01),ge(.085,.235-t*.22,t)],()=>.015,te(n==="#f4f4f2"?"#8b93a8":"#fff",.7),8));return e}function vy(n,e){let t=new Je,i={},s=a=>pt((h,c,u)=>{let d=be(h,c,u,0,0,.13,.125,.075,.15);for(let f=0;f<4;f++){let g=-.09+f*.06,_=[.115,.135,.125,.095][f],m=a*1.15,p=a*2.35,E=[g,.012,.22],S=[g*1.05,.012-Math.sin(m)*_,.22+Math.cos(m)*_],y=[g*1.05,S[1]-Math.sin(p)*_*.85,S[2]+Math.cos(p)*_*.85];d=Ne(d,Math.min(Mt(h,c,u,E,S,.037),Mt(h,c,u,S,y,.034)),.018)}return d=Ne(d,Mt(h,c,u,[e*-.1,-.01,.08],[e*-.165,-.05-a*.03,.17],.043),.05),d=Ne(d,Mt(h,c,u,[e*-.165,-.05-a*.03,.17],[e*-.13+e*a*.06,-.09-a*.05,.24],.036),.02),d},[-.28,-.32,-.08],[.28,.16,.56],.017),o=we(s(.25),n),r=we(s(.85),n);return r.visible=!1,t.add(o,r),t.grip=a=>{o.visible=!a,r.visible=a},t.scale.setScalar(1.3),t}var Ru=262,Cc=40,fi=Math.PI/180,dn=(n,e)=>ge((n[0]-180)/Cc,(Ru-n[1])/Cc,e),Lo=(n,e,t)=>[n[0]+e*Math.sin(t*fi),n[1]+e*Math.cos(t*fi)],Eu=(n,e,t,i,s)=>{let o=e[0]-n[0],r=e[1]-n[1],a=Math.hypot(o,r)||1,l=t+i-.5;a>l&&(o*=l/a,r*=l/a,a=l);let h=(t*t-i*i+a*a)/(2*a),c=Math.sqrt(Math.max(0,t*t-h*h));return[[n[0]+o*h/a-s*r*c/a,n[1]+r*h/a+s*o*c/a],[n[0]+o,n[1]+r]]},Ac=(n,e,t,i=.3)=>{let s=[],o=e.clone().lerp(n,i),r=e.clone().lerp(t,i);for(let a=0;a<=5;a++)s.push(n.clone().lerp(o,a/5));for(let a=1;a<=8;a++){let l=a/8;s.push(o.clone().multiplyScalar((1-l)**2).add(e.clone().multiplyScalar(2*l*(1-l))).add(r.clone().multiplyScalar(l*l)))}for(let a=1;a<=5;a++)s.push(r.clone().lerp(t,a/5));return s},Ys=(n,e,t)=>{let i=n.length-1,s=[];for(let o=0;o<=12;o++){let r=(e+(t-e)*o/12)*i,a=Math.min(i-1,Math.floor(r));s.push(n[a].clone().lerp(n[a+1],r-a))}return s};function kc(n){let e=Ic[n],t=new Je,i=Cn(e.skin),s=["pina","pepe","sofia","micio"].includes(n)?i:te(e.legs,.9),o=new Je,r=new Je,a=Cu[n],l=a.leg,h=a.arm,c=a.torso,u=a.limb,d=py(n),f=()=>Ac(ge(0,2,0),ge(0,1,0),ge(0,0,0)),g=n==="beppe"||n==="marco"||n==="pina",_=["pina","marco","pepe","rossi","micio"].includes(n);r.rotation.y=Math.PI/2;let m=my(n);m.scale.set(1.12,c,1.12);let p=.4*(n==="beppe"?1.12:a.girth(1.15)),E=p-.4,S=n==="marco"?.23:n==="karim"||n==="giulia"?.185:n==="beppe"?.27:.215;r.add(m);let y=at([ge(0,1.2*c,-.02),ge(0,1.45*c,0),ge(0,1.45*c+.3,.04)],()=>.17*Math.sqrt(u),i);r.add(y);let k=new Je;k.position.set(0,1.62*c,.03),d.scale.setScalar(a.head),d.position.set(0,.8*a.head,.03),k.add(d),r.add(k),o.add(r),t.add(o);let A=[0,1].map(()=>{let I={leg:at(f(),()=>.1,s),cuff:at(Ys(f(),0,1),()=>.1,n==="pina"||n==="sofia"?te("#ffffff"):n==="pepe"||n==="micio"?i:te(n==="nina"?"#6d9fdc":e.legs,.9)),shoe:_y(e.shoe)};return I.shoe.scale.setScalar(Math.sqrt(u)),t.add(I.leg,I.cuff,I.shoe),I}),w=[0,1].map(I=>{let b={arm:at(f(),()=>.1,i),sleeve:at(Ys(f(),0,1),()=>.1,n==="pepe"||n==="micio"?i:n==="pina"?te("#b58be4",.95):n==="rossi"?te("#5b6484",.85):te(e.top)),hem:at(Ys(f(),0,1),()=>.1,n==="pepe"||n==="micio"?i:te({beppe:"#d84a58",pina:"#b58be4",marco:"#2a4378",rossi:"#ffffff",rita:"#6fb2e8"}[n]||e.top)),hand:vy(n==="pepe"?Cn("#6a6582"):n==="micio"?Cn("#fff3e4"):i,I?1:-1)};return b.hand.scale.multiplyScalar(Math.sqrt(u)),t.add(b.arm,b.sleeve,b.hem,b.hand),b});return t.kit={sz:p,arm:h,up:49*c/40,belly:Iu(.4)[1]*1.12,mouth:[-p,1.62*c+.3*a.head-49*c/40,.06+.98*a.head],height:(l*2+8)/40+1.62*c+1.95*a.head},t.neck=k,t.head=d,t.hands=w.map(I=>I.hand),t.pose=I=>{let b=I.lean||0,v=I.hip,R;if(I.feet)R=I.feet.map(U=>Eu(v,U,l,l,-1));else{let U=O=>I.legs.map(([ee,Y])=>{let ae=Lo(O,l,ee);return[ae,Lo(ae,l,ee-Y)]});v||=[I.x,Ru-8-(I.jump||0)-Math.max(...U([0,0]).map(O=>O[1][1]))],R=U(v)}o.position.copy(dn(v,0)),o.rotation.set((I.side||0)*fi,0,-b*fi),t.scale.set(1/Math.sqrt(I.squash||1),I.squash||1,1/Math.sqrt(I.squash||1)),k.rotation.set((I.head||0)*fi,(I.turn||0)*fi,(I.tilt||0)*fi),d.face.set(I.face||{});let F=Lo(v,-49*c,-b);R.forEach(([U,O],ee)=>{let Y=ee?-S:S,ae=A[ee],$=Ac(dn([v[0],v[1]-1],Y*.95),dn(U,Y*1.05),dn([O[0],O[1]-3],Y)),de=I.flat?0:Et(Math.atan2(U[0]-O[0],O[1]-U[1])/fi,-14,60);ae.leg.reshape($,ye=>ye>.985?.12:(.235-.07*Math.min(1,ye*1.15)+(n==="nina"?.01:0))*(n==="pina"||n==="sofia"?.62:u)),ae.cuff.reshape(Ys($,.84,.95),ye=>(n==="nina"?.193:n==="pina"||n==="sofia"?.112:.178)*(n==="pina"||n==="sofia"?1:u)*Math.min(1,.86+6*Math.min(ye,1-ye))),ae.shoe.position.copy(dn([O[0],O[1]+3.5],Y)),ae.shoe.rotation.set(0,Math.PI/2,0),ae.shoe.rotation.order="ZYX",ae.shoe.rotation.z=-de*.6*fi*(de>0?-1:1)*-1}),I.arms.map((U,O)=>{let ee=I.arm||h,Y,ae;U.to?[Y,ae]=Eu(F,U.to,ee,ee,U.side||1):U.a&&(Y=Lo(F,ee,U.a[0]),ae=Lo(Y,ee,U.a[1])),U.p&&(Y=ae=F);let $=O?-1:1,de=U.out||0,ye=dn(F,$*p),xe=w[O],We=dn(Y,$*(.6+E+de)),nt=dn(ae,U.z??$*(.5+E+de));if(U.p){ye.y+=0;let P=ge(U.p[2],U.p[1],$*U.p[0]),L=ee/Cc,M=Et(P.length(),.2,2*L-.01),K=P.normalize(),Z=ge(...U.pole?[U.pole[2],U.pole[1],$*U.pole[0]]:[-.6,-.5,$]);nt=ye.clone().addScaledVector(K,M),Z.addScaledVector(K,-Z.dot(K)).normalize(),We=ye.clone().addScaledVector(K,M/2).addScaledVector(Z,Math.sqrt(Math.max(0,L*L-M*M/4)))}let ie=Ac(ye,We,nt);xe.arm.reshape(ie,P=>(.125-.035*P)*u*Math.min(1,.3+P*6));let fe=_?.9:g?.66:.42;xe.sleeve.reshape(Ys(ie,0,fe),P=>P>.99?.15*u:(.2-.03*P)*u*Math.sqrt(Math.min(1,.25+P*7))),xe.hem.reshape(Ys(ie,fe-.07,fe+.005),P=>.182*u*Math.min(1,.88+5*Math.min(P,1-P)));let Pe=nt.clone().sub(We).normalize(),Me=0;xe.hand.position.copy(nt).addScaledVector(Pe,-.06);let Fe=new At,se=Pe,q=ge(0,0,U.roll?0:1).cross(se).normalize();U.roll&&q.copy(ge(0,1,0).cross(se).normalize());let z=se.clone().cross(q);if(U.palm){let P=ge(U.palm[2],U.palm[1],$*U.palm[0]);z.copy(P).negate(),z.addScaledVector(se,-z.dot(se)).normalize(),q.copy(z).cross(se)}Fe.makeBasis(q,z,se),xe.hand.quaternion.setFromRotationMatrix(Fe),!U.roll&&!U.palm&&xe.hand.rotateZ($>0?Math.PI:0),U.twist&&xe.hand.rotateZ(U.twist),xe.hand.grip(!!U.grip),U.at=nt}),t.updateMatrixWorld(!0),t.mouth=d.localToWorld(ge(0,-.5,.98))},t}var Pc=Math.PI*2,xy=n=>(n=Et(n,0,1),n*n*(3-2*n)),bn=(n,e,t)=>xy((n-e)/(t-e)),jt=(n,e,t)=>Array.isArray(n)?n.map((i,s)=>i+(e[s]-i)*t):n+(e-n)*t,cs=n=>{let e=n%3.3;return e<.16?Math.sin(e/.16*Math.PI):0},gt=(n="#b8743f")=>te(n,.7),$e=(n,e,t,i,s=0,o=0,r=0,a=.05)=>{let l=we(new ui(n,e,t,4,Math.min(a,n/2.1,e/2.1,t/2.1)),i);return l.position.set(s,o,r),l},lt=(n,e,t,i,s,o=1)=>{let r=we(new Vt(n,32,24),e);return r.position.set(t,i,s),r.scale.y=o,r},_e=(n,e,t,i,s,o,r=n)=>{let a=we(new ns(r,n,e,36),t);return a.position.set(i,s,o),a},Oi=(n,e)=>{let t=we(new Di(80,80),new Yt({color:e,roughness:1}));return t.rotation.x=-Math.PI/2,t.castShadow=!1,n.add(t),t},Ui=n=>{let e=Math.sin(n*127.1+3.7)*43758.5453;return e-Math.floor(e)},by=ce("#e02a1c",.18),na=te("#3f8f3b",.6),Lc=[te("#3f9a45",.65),te("#57ad4b",.65),te("#2f8040",.65)].map(n=>(n.side=en,n)),No,Uo,$s;function Yn(n=.2){if(!No){No=new Vt(1,40,28);let t=No.attributes.position;for(let o=0;o<t.count;o++){let r=t.getX(o),a=t.getY(o),l=t.getZ(o),h=Math.atan2(l,r),c=Math.hypot(r,l),u=1+.035*Math.cos(h*5)*c;t.setXYZ(o,r*u*1.06,a*.86-.22*Math.exp(-c*c*9)*Math.sign(a),l*u*1.06)}No.computeVertexNormals();let i=new Tn;for(let o=0;o<40;o++){let r=o/40*Pc,a=.13+.42*Math.max(0,Math.cos(r*2.5))**2;o?i.lineTo(Math.cos(r)*a,Math.sin(r)*a):i.moveTo(a,0)}Uo=new hi(i,{depth:.03,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:4}),Uo.rotateX(-Math.PI/2);let s=Uo.attributes.position;for(let o=0;o<s.count;o++){let r=Math.hypot(s.getX(o),s.getZ(o));s.setY(o,s.getY(o)+.7+r*.28-r*r*.5)}Uo.computeVertexNormals()}let e=new Je;return e.add(we(No,by),we(Uo,na),at([ge(0,.66,0),ge(.02,.85,0),ge(.07,1.02,0)],()=>.06,na,8)),e.scale.setScalar(n),e}function Pu(n,e){if(!$s){let i=new Tn,s=[[0,0],[.1,.12],[.3,.16],[.26,.3],[.42,.42],[.3,.5],[.34,.68],[.18,.7],[0,1]];i.moveTo(0,0);for(let r=1;r<s.length;r++)i.quadraticCurveTo(s[r-1][0]+.08,s[r][1]-.04,...s[r]);for(let r=s.length-2;r>=0;r--)i.quadraticCurveTo(-s[r][0]-.08,s[r+1][1]-.1,-s[r][0],s[r][1]);$s=new Hs(i,6),$s.rotateX(Math.PI/2);let o=$s.attributes.position;for(let r=0;r<o.count;r++)o.setY(r,Math.abs(o.getX(r))*.35-o.getZ(r)**2*.45);$s.computeVertexNormals()}let t=we($s,Lc[e%3]);return t.scale.setScalar(n),t}function ku(n,e,t=0){let i=new Je;i.add(_e(.035,n+.3,gt("#d3a565"),0,n/2+.15,-.05)),i.add(at(Array.from({length:14},(s,o)=>ge(Math.sin(o*.9+e)*.05,o/13*n,Math.cos(o*1.1)*.05)),s=>.055-.03*s,na,10));for(let s=0;s<n*9;s++){let o=.35+s/(n*9)*(n-.3),r=s*2.4+e,a=.15+Ui(s+e)*.5,l=new Je,h=.62-.25*o/n;l.position.set(0,o,0),l.rotation.y=r;let c=at([ge(0,0,0),ge(0,.08,.15),ge(0,.06,.3)],()=>.018,na,6);l.add(c);for(let[u,d,f]of[[0,.28,0],[.02,.2,1],[-.02,.2,-1]]){let g=Pu(h*(f?.7:1),s+(f?1:0));g.position.set(u,.06,d),g.rotation.set(a*.6,f*1,0),l.add(g)}i.add(l)}for(let s=0;s<t;s++){let o=Yn(.13+Ui(s+e)*.05),r=s*2.1+e;o.position.set(Math.cos(r)*.24,.7+s/t*(n-1.1),Math.sin(r)*.24),i.add(o)}return i}function My(){let n=new Je,e=gt("#d49a55"),t=gt("#b97a3c");for(let s=0;s<8;s++){let o=s*.068,r=1+s*.022,a=Array.from({length:73},(l,h)=>{let c=h/72*Pc;return ge(Math.cos(c)*.46*r*(1+.022*Math.sin(c*18+s*Math.PI)),o,Math.sin(c)*.36*r*(1+.022*Math.sin(c*18+s*Math.PI)))});n.add(at(a,()=>.04,s%2?e:t,8))}n.add(at(Array.from({length:61},(s,o)=>{let r=o/60*Pc;return ge(Math.cos(r)*.545,.55,Math.sin(r)*.43)}),()=>.058,e,10),at(Array.from({length:25},(s,o)=>{let r=o/24*Math.PI;return ge(0,.53+Math.sin(r)*.62,Math.cos(r)*.44)}),()=>.042,t,10));let i=_e(.44,.05,t,0,0,0);return i.scale.z=.78,n.add(i),n}var Oo=(n,e,t,i)=>{let s=new Je,o=new Yt({color:"#fff",roughness:1});for(let[r,a,l]of[[0,0,.7],[.8,-.1,.5],[-.8,-.12,.52],[.35,.35,.5]]){let h=lt(l,o,r,a,0);h.castShadow=!1,s.add(h)}return s.position.set(n,e,t),s.scale.setScalar(i),s};var Sy=(n,e,t,i)=>{let s=new Je;s.add(_e(.16,1.5,gt("#8b5a35"),0,.75,0,.11));let o=te(["#4aa352","#5fb457","#3b8f50"][i%3],.8);for(let[r,a,l,h]of[[0,2.2,0,.85],[.5,1.8,.2,.55],[-.5,1.85,.1,.6],[.1,2.8,0,.55]])s.add(lt(h,o,r,a,l));return s.position.set(n,0,e),s.scale.setScalar(t),s};function wy(n,e,t,i){let s=new Je,o=te("#fff7ea",.8),r=te(["#2f7d5b","#2f5f9e","#8b3f3a"][i%3],.7),a=ce("#5b86b3",.1);s.add($e(2.9,t,2,te(e,.9),0,t/2,0,.08),$e(3.2,.16,2.4,te("#c8623f",.8),0,t+.05,0));for(let l=0;l<6;l++){let h=_e(.09,3.2,te(l%2?"#c8623f":"#d97650",.8),0,t+.2+l*.14,1.05-l*.2);h.rotation.z=Math.PI/2,s.add(h)}for(let l=0;l<Math.floor(t/1.7);l++)for(let h of[-.75,.75]){let c=1.75+l*1.65-(l?0:.1);if(!l&&h<0){s.add($e(.85,1.75,.12,r,h,.88,1),$e(1.05,1.95,.08,o,h,.95,.98),lt(.05,ce("#ffcf5a"),h+.28,.85,1.1));continue}s.add($e(.72,.95,.1,o,h,c,1),$e(.56,.8,.1,a,h,c,1.03),$e(.05,.8,.12,o,h,c,1.05),$e(.3,.95,.07,r,h-.5,c,1.04),$e(.3,.95,.07,r,h+.5,c,1.04),$e(.85,.12,.22,te("#c8623f"),h,c-.56,1.12));for(let u=0;u<4;u++)s.add(lt(.09,te(["#e8415a","#ffb3c4","#ffd04a"][(u+i)%3]),h-.27+u*.18,c-.45,1.14))}return s.position.x=n,s}var ia={raccogliere:{sky:"#cfeedd",who:"nina",en:"to pick, to harvest",forms:["raccolgo","raccogli","raccoglie"],rest:"i pomodori",restEn:"picks the tomatoes",loop:7.8,cam:[[4.3,3.5,10.6],[.55,2.62,0]],build(n){Oi(n,"#a8693f");let e=(s,o)=>{let r=we(new Vr(.5,26,8,24),te("#7d4a2c",1));r.rotation.z=Math.PI/2,r.scale.set(.42,1,o),r.position.set(0,-.02,s),n.add(r)};for(let s of[-1.6,-3.6,-5.6]){e(s,1);for(let o=0;o<9;o++){let r=ku(2.5+Ui(o+s)*.5,o*1.7-s,5);r.position.set(-7.5+o*1.75+(s<-3?.8:0),.15,s),n.add(r)}}let t=new Yt({color:"#eef5f2",roughness:.35,metalness:.2});for(let s of[-6.4,-2.7,3.2,6.9])n.add(at(Array.from({length:40},(o,r)=>{let a=r/39*Math.PI;return ge(s,Math.sin(a)*5.6,-4.7+Math.cos(a)*5)}),()=>.06,t,8));this.main=ku(3.3,2,0),this.main.position.set(1.62,0,-.05),n.add(this.main);for(let[s,o,r,a]of[[1.85,2.5,.22,.17],[1.8,1.25,.28,.19],[1.95,1.75,.1,.2],[1.45,3,.15,.14],[1.6,.85,.25,.17]]){let l=Yn(a);l.position.set(s,o,r),n.add(l)}this.spots=[[222,128],[226,152],[219,172]],this.fruit=this.spots.map(()=>{let s=Yn(.2);return n.add(s),s}),this.basket=My(),n.add(this.basket),this.pile=[[-.2,.42,.05],[.14,.44,-.12],[.02,.5,.16],[.28,.4,.1],[-.05,.38,-.2]].map(([s,o,r])=>{let a=Yn(.19);return a.position.set(s,o,r),a.rotation.set(r*3,s*4,s*2),this.basket.add(a),a});let i=new Je;for(let s of[.12,.34])i.add($e(1.2,.17,.05,gt("#dca866"),0,s,.4),$e(1.2,.17,.05,gt("#c98f4f"),0,s,-.4),$e(.05,.17,.8,gt("#c98f4f"),-.6,s,0),$e(.05,.17,.8,gt("#c98f4f"),.6,s,0));i.add($e(1.2,.05,.8,gt("#b97a3c"),0,.03,0));for(let s=0;s<15;s++){let o=Yn(.17);o.position.set(-.45+s%5*.22,.36+Ui(s)*.08,-.24+Math.floor(s/5)*.24),o.rotation.set(Ui(s)*.8,Ui(s+9)*6,.3),i.add(o)}i.position.set(-1.75,0,.75),i.rotation.y=.35,n.add(i)},frame(n,e){let t=n%7.8,i=Math.min(2,Math.floor(t/2.6)),s=t%2.6,o=this.spots[i],r=bn(s,.1,.75),a=bn(s,1.15,1.95),l=[193,160],h=jt(jt(l,[o[0]-5,o[1]],r),l,a),c=jt(jt(.35,.25,r),.15,a),u=-14*Math.sin(Math.PI*a),d=[h[0],h[1]+u];e.pose({x:164,lean:4+7*r*(1-a),head:(i-1)*5*(1-a)-a*8,turn:-16-18*a*(1-bn(s,2.2,2.6)),face:{blink:cs(n),look:[.12,.1*(1-i)]},legs:[[9,8],[-9,6]],arms:[{to:d,z:c,grip:s>.75&&s<1.95},{to:[193,176],z:-.1,grip:!0}]});let f=dn([196,194],.06);this.basket.position.copy(f),this.basket.rotation.z=-.04+.02*Math.sin(n*2),this.fruit.forEach((_,m)=>{let p=this.spots[m];_.visible=m>i||m===i&&s<1.98,_.position.copy(m===i&&s>.78?dn([d[0]+6,d[1]+1],c+.02):dn(p,.28)),_.rotation.z=m===i&&s>.78?-.4*a:.1});let g=i+(s>=1.98?1:0);this.pile.forEach((_,m)=>_.visible=m>2||m<g)}},camminare:{sky:"#bfe6fb",who:"karim",en:"to walk",forms:["cammino","cammini","cammina"],rest:"per strada",restEn:"walks down the street",loop:4,cam:[[5.2,3.1,10.2],[.1,2.55,0]],build(n){Oi(n,"#8fcf86");let e=$e(80,.06,3.4,te("#e9d6b4",1),0,0,0,.02);n.add(e,$e(80,.16,.22,te("#f7eeda"),0,.05,1.8),$e(80,.16,.22,te("#f7eeda"),0,.05,-1.75)),this.move=new Je,n.add(this.move);let t=["#f3a65b","#ef7d62","#ffd67f","#f6b2b5","#9fcfd6","#f7c59a"];for(let i=0;i<12;i++){let s=wy(-24+i*3.6,t[i%6],[4.6,5.6,4.2][i%3],i%6);s.position.z=-5.4,this.move.add(s),i%2&&this.move.add(Sy(-22.3+i*3.6,-3,.85,i));let o=new Je;o.add(_e(.2,.4,te("#c8623f"),0,.25,0,.28),lt(.3,Lc[0],0,.6,0));for(let r=0;r<7;r++)o.add(lt(.08,te(["#e8415a","#ffd04a"][i%2]),Math.cos(r)*.26,.68+.12*Math.sin(r*3),Math.sin(r)*.26));o.position.set(-24+i*3.6,0,-2.4),this.move.add(o)}for(let i=0;i<60;i++){let s=$e(.5,.05,.34,te(["#dcc59d","#f1e2c4","#d6bd92"][i%3]),-24+i*.72+Ui(i)*.3,.022,-1.2+Ui(i+5)*2.5,.02);s.castShadow=!1,this.move.add(s)}n.add(Oo(-4,7.5,-14,1.2),Oo(5,8.6,-15,1))},frame(n,e){let t=n*5.2,i=Math.sin(t),s=Math.cos(t);this.move.position.x=-(n*1.75%21.6),e.pose({x:180,lean:3,head:i*1.5,turn:-22,face:{blink:cs(n)},legs:[[i*27+2,8+40*Math.max(0,s)],[-i*27+2,8+40*Math.max(0,-s)]],arms:[{a:[-i*28,-i*26+20]},{a:[i*28,i*26+20]}]})}},mangiare:{sky:"#ffe3a1",who:"karim",en:"to eat",forms:["mangio","mangi","mangia"],rest:"una fetta di pizza",restEn:"eats a slice of pizza",loop:7.5,cam:[[4.4,3.8,8.6],[.35,2.55,0]],build(n){Oi(n,"#d98f5c");for(let r=-9;r<9;r++)for(let a=-4;a<4;a++)if((r+a)%2){let l=$e(1,.02,1,te("#e8a673"),r,0,a,.01);l.castShadow=!1,n.add(l)}n.add($e(30,12,.2,te("#ffdf98",1),0,6,-3.6),$e(30,.35,.3,te("#fff6e2"),0,.17,-3.5));let e=new Je;e.add($e(2.5,2.3,.16,te("#fff"),0,0,0),$e(2.2,2,.1,new an({color:"#aee0fb"}),0,0,.06),$e(.1,2,.2,te("#fff"),0,0,.1),$e(2.2,.1,.2,te("#fff"),0,.1,.1),$e(2.9,.14,.45,te("#fff"),0,-1.2,.2));let t=we(new Hr(.95,40,0,Math.PI),te("#7cc576"));t.position.set(-.1,-1,.115),t.castShadow=!1,e.add(t);for(let r=0;r<3;r++)e.add(_e(.12,.25,te("#c8623f"),-.8+r*.8,-1,.25,.16),lt(.2,Lc[r],-.8+r*.8,-.75,.25));e.position.set(-2.1,3.6,-3.4),n.add(e),n.add($e(3.4,.12,.6,gt(),2.4,3.5,-3.2)),[["#d3233a",.5],["#2f7d5b",.36],["#ffc02e",.44],["#fff7ea",.62],["#2f5f9e",.4]].forEach(([r,a],l)=>{n.add(_e(.17,a,ce(r,.3),1.1+l*.62,3.56+a/2,-3.2),_e(.175,.08,gt("#e2b87c"),1.1+l*.62,3.6+a,-3.2))}),n.add($e(3.6,1.7,.9,te("#5fa38c"),2.6,.85,-3),$e(3.8,.14,1.05,te("#fff4dc"),2.6,1.76,-3));for(let r of[1.6,2.7,3.7])n.add($e(.92,1.3,.05,te("#72b69e"),r,.85,-2.54),lt(.05,ce("#ffcf5a"),r+.3,1.2,-2.48));n.add($e(2.9,.13,1.7,gt("#c98247"),1.72,1.83,0));for(let[r,a]of[[.5,-.65],[.5,.65],[2.95,-.65],[2.95,.65]])n.add(_e(.07,1.8,gt("#a5652f"),r,.9,a,.09));n.add($e(.95,.12,.95,gt("#a5652f"),-.86,1.4,0));for(let[r,a]of[[-1.2,-.35],[-1.2,.35],[-.5,-.35],[-.5,.35]])n.add(_e(.055,1.4,gt("#8d5427"),r,.7,a));n.add($e(.1,1.3,.9,gt("#a5652f"),-1.32,2,0));let i=_e(.56,.05,ce("#fff"),1.75,1.93,.05,.66);n.add(i,_e(.4,.02,ce("#f2f0ea"),1.75,1.96,.05));let s=()=>{let r=new Je,a=new Tn;a.moveTo(-.95,0),a.lineTo(0,.38),a.quadraticCurveTo(.1,0,0,-.38),a.closePath();let l={depth:.05,bevelSize:.03,bevelThickness:.03,bevelSegments:3},h=we(new hi(a,l),te("#e9b96b",.8)),c=we(new hi(a,{...l,depth:.025}),ce("#ffc93f",.4));h.rotation.x=c.rotation.x=-Math.PI/2,c.position.y=.05,c.scale.setScalar(.94),r.add(h,c,at([ge(0,.06,-.4),ge(.07,.07,0),ge(0,.06,.4)].flatMap((u,d,f)=>d<2?[0,.25,.5,.75].map(g=>u.clone().lerp(f[d+1],g)):[u]),()=>.1,te("#cf8a3e",.7),14));for(let[u,d]of[[-.2,.14],[-.28,-.15],[-.55,.03]])r.add(_e(.095,.03,ce("#c9301f",.4),u,.12,d));for(let[u,d,f]of[[-.12,-.08,1],[-.42,.1,2]]){let g=Pu(.16,0);g.position.set(u,.13,d),g.rotation.y=f,r.add(g)}return r},o=s();o.position.set(1.95,1.98,.02),o.rotation.y=2.5,o.scale.setScalar(.62),n.add(o),this.slice=s(),this.slice.scale.setScalar(.72),n.add(this.slice),n.add(_e(.13,.46,new tn({color:"#dff3ff",roughness:.05,transparent:!0,opacity:.35,clearcoat:1}),2.55,2.13,.42,.17),_e(.115,.28,new tn({color:"#79c4ee",roughness:.05,transparent:!0,opacity:.7}),2.55,2.06,.42,.14))},frame(n,e){let t=n%7.5,i=Math.min(2,Math.floor(t/2.5)),s=t%2.5,o=bn(s,.15,.85)-bn(s,1.2,1.8),r=jt([204,168],[203,131],o),a=jt(.42,.4,o),l=s>1.15,h=i+(s>1?1:0);e.pose({hip:[146,199],lean:5+o*2,flat:!0,head:2+o*2,turn:-24,face:{blink:cs(n),mouth:s>.5&&s<1.02?"open":l&&s<2.2&&Math.sin(n*15)>0?"closed":"smile",brow:o*.04},legs:[[80,78],[76,74]],arms:[{to:r,z:a,grip:!0,out:.12},{to:[204,183],z:-.45,roll:0}]});let c=dn([r[0]+1,r[1]-5],a);this.slice.position.copy(c),this.slice.rotation.set(jt(0,.5,o),jt(.1,.32,o),jt(-.12,-.05,o)),this.slice.scale.set(.72*(1-h*.24),.72,.72)}},sollevare:{sky:"#c9d6f5",who:"beppe",en:"to lift",forms:["sollevo","sollevi","solleva"],rest:"il bilanciere",restEn:"lifts the barbell",loop:6.4,cam:[[5.2,3.6,13.8],[.3,3.2,0]],build(n){Oi(n,"#4b5680"),n.add($e(7,.06,4.4,te("#2f3859",.95),0,0,0,.03),$e(30,12,.2,te("#dbe4fb",1),0,6,-3.8),$e(30,1.4,.24,te("#3e63b8"),0,.7,-3.75)),n.add($e(4.2,3.6,.1,te("#fff"),-3,3.6,-3.65),$e(3.9,3.3,.1,new tn({color:"#d9ebff",roughness:.1,metalness:.1}),-3,3.6,-3.62));let e=new Yt({color:"#dfe5ee",metalness:.95,roughness:.22}),t=(s,o,r=.13)=>{let a=new Je,l=_e(s,r,ce("#1b1d26",.45),0,0,0),h=_e(s*.78,r+.02,ce(o,.35),0,0,0),c=_e(s*.3,r+.05,e,0,0,0);a.add(l,h,c);let u=we(new un(s*.97,r*.36,14,48),ce("#1b1d26",.45));return u.rotation.x=Math.PI/2,a.add(u),a.rotation.x=Math.PI/2,a};for(let s of[1.5,2.9]){n.add($e(3.6,.1,.7,gt("#c98247"),3,s,-3.2));for(let o=0;o<4;o++){let r=new Je,a=_e(.05,.5,e,0,0,0);a.rotation.z=Math.PI/2,r.add(a);for(let l of[-1,1]){let h=_e(.2,.2,ce(["#d3233a","#ffc02e","#2f7d5b","#2f5f9e"][(o+(s>2?2:0))%4],.4),l*.3,0,0);h.rotation.z=Math.PI/2,r.add(h)}r.position.set(1.65+o*.92,s+.26,-3.1),r.rotation.y=.5,n.add(r)}}this.bar=new Je;let i=_e(.045,4.1,e,0,0,0);i.rotation.x=Math.PI/2,this.bar.add(i);for(let s of[-1,1]){let o=t(.72,"#d3233a"),r=t(.52,"#ffc02e"),a=_e(.09,.14,e,0,0,s*1.86);a.rotation.x=Math.PI/2,o.position.z=s*1.5,r.position.z=s*1.68,this.bar.add(o,r,a)}n.add(this.bar)},frame(n,e){let t=n%6.4,i=bn(t,.8,1.8)-bn(t,5.1,5.9),s=bn(t,2.1,2.9)-bn(t,4.3,5),o=s>.97?Math.sin(n*38)*.5:0,r=jt([153,216],[170,183],i),a=s>0?jt([190,170],[182,34],s):jt([191,233],[190,170],i),l=s>0&&s<1?[a[0]+16*Math.sin(Math.PI*s),a[1]]:a,h=i>.04&&i<.98||s>.02&&s<.9;e.pose({hip:r,lean:jt(44,0,i)+o,flat:!0,arm:30+20*s,head:-jt(26,0,i),turn:-26,face:{blink:cs(n),mouth:h?"effort":"smile",brow:h?-.03:.02},feet:[[178,254],[166,254]],arms:[{to:l,z:.82,grip:!0,side:s>.5?-1:1},{to:l,z:-.82,grip:!0,side:s>.5?-1:1}]}),this.bar.position.copy(dn([l[0],l[1]],0)),this.bar.rotation.z=n*0}},bere:{sky:"#cdeadf",who:"beppe",en:"to drink",forms:["bevo","bevi","beve"],rest:"un caff\xE8",restEn:"drinks a coffee",loop:5.4,cam:[[4.3,3.7,9.8],[.45,2.68,0]],build(n){Oi(n,"#e6d3b1");for(let a=-9;a<9;a++)for(let l=-4;l<4;l++)if((a+l)%2){let h=$e(1,.02,1,te("#b9574a"),a,0,l,.01);h.castShadow=!1,n.add(h)}n.add($e(30,12,.2,te("#a9d8c6",1),0,6,-3.8),$e(30,2.2,.24,gt("#8a5530"),0,1.1,-3.7)),n.add($e(6.4,.14,.75,gt("#a5652f"),.6,3.3,-3.3),$e(6.4,.14,.75,gt("#a5652f"),.6,4.7,-3.3));for(let a=0;a<13;a++){let l=["#2f7d5b","#d3233a","#e8a33a","#2f5f9e","#7b3f8c"][a%5],h=-2.3+a*.48;n.add(_e(.13,.7,ce(l,.15),h,3.72,-3.3),_e(.05,.3,ce(l,.15),h,4.2,-3.3),_e(.13,.22,te("#fff7ea"),h,3.7,-3.29)),a%2&&n.add(_e(.14,.26,ce("#fff"),h,4.9,-3.3,.19),_e(.14,.26,ce("#fff"),h,5.16,-3.3,.19))}n.add($e(4.6,2.2,1.2,gt("#9a5a30"),3.4,1.1,-.6,.08),$e(4.9,.16,1.5,ce("#fbf3e2",.2),3.4,2.27,-.6,.07));for(let a=0;a<6;a++)n.add($e(.6,1.7,.06,gt("#b26d3c"),1.5+a*.75,1.1,.02));let e=new Je,t=new Yt({color:"#e9eef2",metalness:.9,roughness:.2});e.add($e(1.5,.9,.8,ce("#d3233a",.2),0,.75,0,.14),$e(1.6,.14,.9,t,0,1.24,0),$e(1.6,.16,1,t,0,.1,.05),_e(.09,.22,t,-.35,.4,.5),_e(.09,.22,t,.35,.4,.5));for(let a of[-.35,.35]){let l=_e(.045,.45,ce("#1c1c22",.4),a,.5,.72);l.rotation.x=Math.PI/2,e.add(l)}for(let a=0;a<4;a++)e.add(_e(.12,.18,ce("#fff"),-.5+a*.33,1.4,0,.16));e.position.set(3.5,2.35,-.75),n.add(e);let i=new Je,s=[[0,0],[.1,0],[.12,.03],[.17,.12],[.19,.26],[.175,.26],[.15,.13],[.1,.05],[0,.05]].map(([a,l])=>new pe(a,l)),o=ce("#fffdf7",.15);o.side=en,i.add(we(new Wn(s,40),o));let r=we(new un(.075,.024,12,24),o);r.position.set(-.2,.15,0),i.add(r),this.coffee=_e(.165,.01,ce("#4a2310",.1),0,.2,0),i.add(this.coffee),i.scale.setScalar(1.25),this.cup=i,n.add(i),n.add(_e(.24,.035,ce("#fff"),1.6,2.37,-.1,.3)),this.steam=[0,1,2].map(a=>{let l=new ft(new Vt(.09,16,12),new an({color:"#fff",transparent:!0,opacity:.3,depthWrite:!1}));return n.add(l),l})},frame(n,e){let t=n%5.4,i=bn(t,.5,1.4)-bn(t,3.2,4.1),s=bn(t,1.4,1.9)-bn(t,2.9,3.3),o=jt([196,160],[203,117],i),r=jt(.4,.37,i);e.pose({x:160,lean:1-3*s,head:-9*s,turn:-26,face:{blink:s>.5?1:cs(n),mouth:i>.8?"closed":"smile",brow:t>4?.05:0},legs:[[5,5],[-7,5]],arms:[{to:o,z:r,grip:!0,out:.15},{a:[-6,20]}]});let a=dn([o[0]+jt(3,-3,i),o[1]+jt(-4,2,i)],r+.03);this.cup.position.copy(a),this.cup.rotation.z=.85*s+.1*i,this.cup.rotation.y=-.2,this.coffee.visible=s<.4,this.steam.forEach((l,h)=>{let c=(n*.5+h/3)%1;l.position.set(a.x+Math.sin(c*7+h)*.05,a.y+.4+c*.6,a.z),l.scale.setScalar(.6+c),l.material.opacity=s>.1?0:.28*Math.sin(c*Math.PI)})}}};function Du(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,l=new Ot,h=0;for(let c=0;c<n.length;++c){let u=n[c],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=n[d].attributes.position.count}l.setIndex(u)}for(let c in o){let u=Lu(o[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<r[c].length;++_)f.push(r[c][_][d]);let g=Lu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Lu(n){let e,t,i,s=-1,o=0;for(let h=0;h<n.length;++h){let c=n[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=c.count*t}let r=new e(o),a=new Wt(r,t,i),l=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<t;g++){let _=c.getComponent(d,g);a.setComponent(d+u,g,_)}}else r.set(c.array,l);l+=c.count*t}return s!==void 0&&(a.gpuType=s),a}function Nu(n,e){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),i=new Map;(function s(o){for(let r of[...o.children])if(!e.has(r))if(r.isMesh&&!r.children.length){let a=r.material.uuid+r.castShadow;i.has(a)||i.set(a,[]),i.get(a).push(r)}else s(r)})(n);for(let s of i.values()){if(s.length<2)continue;let o=s.map(a=>{let l=a.geometry.clone();l.index&&(l=l.toNonIndexed());for(let h of Object.keys(l.attributes))h!=="position"&&h!=="normal"&&l.deleteAttribute(h);return l.applyMatrix4(t.clone().multiply(a.matrixWorld)),l}),r=new ft(Du(o),s[0].material);r.castShadow=s[0].castShadow,r.receiveShadow=s[0].receiveShadow,s.forEach(a=>a.removeFromParent()),n.add(r),o.forEach(a=>a.dispose())}}var Ee=Math.sin,Ht=Math.cos,Ct=(n,e,t)=>{let i=Et((n-e)/(t-e),0,1);return i*i*(3-2*i)},In=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),_t=(n,e,t,i,s=0,o=0,r=0)=>{let a=we(new ui(n,e,t,3,Math.min(.05,n/2.2,e/2.2,t/2.2)),i);return a.position.set(s,o,r),a},Qe=(...n)=>{let e=new Je;return e.add(...n),e},mi=(n,e,t)=>we(new un(n,e,14,40),t),Nt=(n,e,t=0,i=0)=>(n.rotation.set(e,t,i),n),Ut=(n,e,t,i)=>(n.position.set(e,t,i),n),Zs=()=>ce("#dfe6ee",.2),Js=()=>te("#ffffff",.8),$n="#ff4b5c",Ty="#26407a",Fo="#ffd34d";function Ks(n,e,t,i=256){let s=document.createElement("canvas");s.width=i,s.height=Math.round(i*e/n),t(s.getContext("2d"),s.width,s.height);let o=new Ni(s);return o.colorSpace=Jt,new ft(new Di(n,e),new Yt({map:o,transparent:!0,roughness:.9,side:en}))}var Uu=(n,e,t,i,s="#9fb0cf")=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle=s;for(let o=0;o<i;o++)n.fillRect(e*.1,t*(.14+o*.76/i),e*(.5+.3*(o*7%3)/2),t*.035)},Ay=(n,e)=>{let t=Qe(_t(1.1,.5,.75,gt(n)));for(let i of[-.12,.12])t.add(_t(1.14,.04,.79,gt("#a86f36"),0,i,0));if(e)for(let i=0;i<12;i++){let s=Yn(.16);s.position.set(-.38+i%4*.25,.3,-.22+Math.floor(i/4)*.22),t.add(s)}return t},Ou={can:()=>{let n=ce("#3b7ddd",.35),e=Qe(_e(.27,.42,n,0,0,0,.24));return e.add(Nt(Ut(_e(.05,.55,n,0,0,0),-.4,.06,0),0,0,.95),Nt(Ut(_e(.06,.08,n,0,0,0,.13),-.63,.22,0),0,0,.95),Ut(mi(.2,.035,n),.12,.26,0)),e},hoe:()=>Qe(_e(.035,2.5,gt("#b97a3c"),0,0,0),_t(.36,.26,.05,Zs(),0,-1.25,.12)),crateT:()=>Ay("#dca866",!0),crateB:()=>Qe(_t(1.05,.72,.75,te("#d9a05f")),_t(.18,.73,.76,te("#f4dfb8"))),tom:()=>Yn(.23),glass:()=>{let n=new tn({color:"#e2f4ff",roughness:.05,transparent:!0,opacity:.45,clearcoat:1,side:en});return Qe(_e(.14,.42,n,0,0,0,.19),_e(.14,.03,n,0,-.2,0))},rag:()=>{let n=_t(.42,.34,.1,te("#ffffff",.95));return n.add(_t(.43,.05,.11,te($n),0,-.1,0)),n},tray:()=>{let n=Qe(_e(.62,.05,ce("#c9d4e2",.25),0,0,0,.66));for(let[e,t]of[[-.28,.1],[.05,-.22],[.3,.14]])n.add(_e(.1,.2,ce("#fff",.2),e,.12,t,.15),_e(.13,.012,ce("#5a2d18",.3),e,.2,t));return n},mic:()=>Qe(_e(.06,.42,ce("#2b2730",.4),0,0,0),lt(.13,ce("#8f97a8",.5),0,.28,0)),book:()=>{let n=Qe();for(let e of[-1,1])n.add(Nt(Ut(_t(.5,.66,.05,te($n)),e*.24,0,0),0,-e*.35,0),Nt(Ut(_t(.46,.6,.05,Js()),e*.23,0,-.04),0,-e*.35,0));return n},pan:()=>{let n=ce("#30323e",.35);return Qe(_e(.42,.1,n,0,0,0,.48),Nt(Ut(_e(.045,.7,n,0,0,0),.75,.04,0),0,0,Math.PI/2))},egg:()=>{let n=lt(.3,ce("#ffffff",.4),0,0,0,.16);return Qe(n,lt(.12,ce("#ffb81f",.3),0,.05,0,.6))},trolley:()=>{let n=ce("#ff7a2b",.4),e=Qe(_t(1.5,.09,1.1,n,0,-1.15,.5),Nt(Ut(_e(.045,1.2,n,0,0,0),-.6,-.58,0),0),Nt(Ut(_e(.045,1.2,n,0,0,0),.6,-.58,0),0),Nt(_e(.05,1.3,n,0,0,0),0,0,Math.PI/2));e.add(_t(.8,.55,.7,te("#d9a05f"),-.25,-.83,.5),_t(.6,.45,.6,te("#e5b277"),.35,-.88,.55),_t(.55,.4,.5,te("#c98f4f"),-.2,-.36,.5));for(let t of[-.6,.6])for(let i of[.1,.9])e.add(Nt(Ut(_e(.1,.08,ce("#30323e"),0,0,0),t,-1.28,i),0,0,Math.PI/2));return e},phone:()=>Qe(_t(.2,.4,.06,ce("#22252f",.2)),_t(.17,.34,.02,ce("#8fd3f2",.2),0,0,.03)),needle:()=>Qe(_e(.022,1,Zs(),0,0,0),lt(.055,ce($n),0,.5,0)),knit:()=>{let n=Qe();for(let e=0;e<6;e++)for(let t=0;t<7;t++)n.add(lt(.06,te(e%2?"#ff8fb8":"#ffc0d6",.95),-.24+t*.08,-.05-e*.085,0));return n},sheet:()=>Qe(_t(.62,.8,.03,Js()),Ut(Ks(.58,.76,(n,e,t)=>{Uu(n,e,t,8),n.strokeStyle="#e2333f",n.lineWidth=9,n.beginPath(),n.moveTo(e*.15,t*.2),n.lineTo(e*.6,t*.2),n.moveTo(e*.55,t*.5),n.lineTo(e*.8,t*.64),n.moveTo(e*.8,t*.5),n.lineTo(e*.55,t*.64),n.stroke()}),0,0,.02)),pen:()=>Qe(_e(.03,.42,ce($n,.3),0,0,0),_e(.005,.07,ce("#222"),0,-.24,0,.03)),pot:()=>{let n=ce($n,.3),e=Qe(_e(.5,.55,n,0,0,0,.54),_e(.49,.02,ce("#f3b04a",.5),0,.24,0));for(let t of[-1,1])e.add(Nt(Ut(mi(.12,.035,n),t*.6,.1,0),Math.PI/2));for(let t=0;t<7;t++)e.add(lt(.06,te(["#ff7a2b","#5fb457","#fff1c9"][t%3]),Ht(t*2.4)*.3,.26,Ee(t*2.4)*.3));return e},spoon:()=>Qe(_e(.03,.95,gt("#c98f4f"),0,0,0),lt(.1,gt("#c98f4f"),0,-.5,0,1.3)),cane:()=>Qe(_e(.04,1.35,gt("#8a5330"),0,-.68,0),at(Array.from({length:14},(n,e)=>{let t=e/13*Math.PI;return ge(.13-Ht(t)*.13,Ee(t)*.13,0)}),()=>.042,gt("#8a5330"),10)),bino:()=>{let n=ce("#30323e",.4),e=Qe(_t(.18,.1,.16,n));for(let t of[-1,1])e.add(Nt(Ut(_e(.13,.34,n,0,0,0,.1),t*.17,0,.05),-Math.PI/2),Nt(Ut(_e(.115,.02,ce("#8fd3f2",.1),0,0,0),t*.17,0,.23),Math.PI/2));return e},board:()=>Qe(_t(.66,.86,.05,gt("#b97a3c")),_t(.56,.72,.02,Js(),0,-.03,-.035),_t(.24,.1,.08,Zs(),0,.4,0)),wheel:()=>{let n=ce("#30323e",.45),e=Qe(mi(.5,.065,n),lt(.14,n,0,0,0));for(let t of[0,2.1,4.2])e.add(Nt(Ut(_e(.04,.48,n,0,0,0),Ee(t)*.25,Ht(t)*.25,0),0,0,-t));return e},whistle:()=>Qe(Nt(_e(.1,.12,ce(Fo,.3),0,0,0),0,0,Math.PI/2),_t(.1,.09,.22,ce(Fo,.3),0,.05,-.12)),watch:()=>Qe(_e(.13,.06,ce(Fo,.2),0,0,0),_e(.105,.07,Js(),0,0,0)),thermo:()=>Qe(_e(.045,.62,ce("#fff",.2),0,0,0),_e(.02,.4,ce($n),0,.02,.035),lt(.07,ce($n,.3),0,-.32,0)),disc:()=>Qe(Nt(_e(.13,.06,Zs(),0,0,0),Math.PI/2),Nt(_e(.1,.02,ce("#38405e"),0,0,.04),Math.PI/2)),syringe:()=>Qe(_e(.09,.5,new tn({color:"#dff3ff",transparent:!0,opacity:.55,roughness:.1}),0,0,0),_e(.075,.26,ce("#7fd6f0",.2),0,.08,0),_e(.12,.04,ce("#fff"),0,-.26,0),_e(.03,.24,ce("#fff"),0,-.38,0),_e(.1,.03,ce("#fff"),0,-.5,0),_e(.01,.24,Zs(),0,.37,0)),plaster:()=>Qe(_t(.52,.17,.035,te("#f3b98a",.8)),_t(.17,.16,.045,te("#ffe3cc"))),soap:()=>{let n=Qe();for(let e=0;e<14;e++)n.add(lt(.06+e%3*.025,ce("#ffffff",.1),Ht(e*2.4)*.16,Ee(e*1.7)*.1,Ee(e*2.4)*.12));return n},ticket:()=>Qe(_t(.42,.22,.02,te(Fo,.7)),Ut(Ks(.36,.17,(n,e,t)=>{n.fillStyle="#26407a",n.font=`800 ${t*.7}px sans-serif`,n.textAlign="center",n.fillText("BUS",e/2,t*.76)}),0,0,.012)),punch:()=>{let n=ce($n,.3);return Qe(_t(.1,.42,.09,n),Nt(Ut(_t(.08,.4,.08,n),.12,-.02,0),0,0,.3),_t(.16,.12,.12,Zs(),0,.2,0))},map:()=>{let n=Qe();for(let e=0;e<4;e++)n.add(Nt(Ut(Ks(.36,.8,(t,i,s)=>{t.fillStyle=["#cfeec9","#ffe9ad","#bfe3f7","#ffd3c2"][e],t.fillRect(0,0,i,s),t.strokeStyle="#fff",t.lineWidth=26,t.beginPath(),t.moveTo(0,s*(.3+.1*e)),t.lineTo(i,s*(.4+.1*e)),t.moveTo(i*.4,0),t.lineTo(i*.6,s),t.stroke(),t.fillStyle="#e2333f",e===2&&(t.beginPath(),t.arc(i*.5,s*.3,26,0,7),t.fill())}),-.51+e*.34,0,0),0,e%2?.3:-.3,0));return n},notes:()=>{let n=Qe();for(let e=0;e<5;e++){let t=_t(.56,.28,.012,te(["#8fd0a0","#a5dbb2"][e%2],.8));t.position.set(0,0,e*.015),t.rotation.z=(e-2)*.14,t.add(_e(.08,.014,te("#e9fff0"),0,0,0)),t.children[0].rotation.x=Math.PI/2,n.add(t)}return n},deed:()=>Qe(_t(.62,.82,.03,Js()),Ut(Ks(.58,.78,(n,e,t)=>{Uu(n,e,t,7),n.fillStyle="#26407a",n.fillRect(e*.2,t*.04,e*.6,t*.05),n.strokeStyle="#26407a",n.lineWidth=6,n.beginPath(),n.moveTo(e*.5,t*.9),n.bezierCurveTo(e*.6,t*.78,e*.65,t*.98,e*.72,t*.86),n.lineTo(e*.88,t*.88),n.stroke()}),0,0,.02)),bluepen:()=>Qe(_e(.03,.42,ce(Ty,.3),0,0,0)),keys:()=>{let n=ce(Fo,.2),e=Qe(Ut(mi(.12,.02,n),0,0,0));for(let t of[-.35,.1,.5]){let i=Qe(Ut(mi(.075,.028,n),0,-.2,0),_e(.022,.32,n,0,-.42,0),_t(.1,.04,.03,n,.05,-.54,0),_t(.08,.04,.03,n,.05,-.46,0));i.rotation.z=t,e.add(i)}return e},crayon:()=>Qe(_e(.035,.4,ce($n,.4),0,0,0)),art:()=>Qe(_t(.66,.84,.03,Js()),Ut(Ks(.62,.8,(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#5fb457",n.fillRect(e*.47,t*.45,e*.06,t*.45);for(let i=0;i<6;i++)n.fillStyle="#ff8fb8",n.beginPath(),n.arc(e*.5+Ht(i*1.047)*e*.15,t*.36+Ee(i*1.047)*e*.15,e*.1,0,7),n.fill();n.fillStyle="#ffd34d",n.beginPath(),n.arc(e*.5,t*.36,e*.09,0,7),n.fill(),n.beginPath(),n.arc(e*.85,t*.1,e*.1,0,7),n.fill()}),0,0,.02)),wand:()=>Qe(_e(.025,.4,ce("#3b7ddd"),0,-.2,0),Ut(mi(.11,.022,ce("#3b7ddd")),0,.11,0)),bball:()=>{let n=Qe(lt(.3,ce("#ff4b5c",.35),0,0,0));return n.add(Nt(mi(.3,.025,ce("#fff",.4)),1.2,.3,0),Nt(mi(.3,.025,ce("#fff",.4)),0,1,0)),n},cone:()=>Qe(Nt(_e(.13,.4,te("#e9b06a"),0,-.15,0,.02),Math.PI),lt(.17,te("#ff9fc0",.7),0,.14,0),lt(.14,te("#fff3cf",.7),.02,.34,0),lt(.05,ce("#e2333f"),.02,.49,0)),carrot:()=>{let n=Qe(_e(.02,.7,te("#ff8a2b",.6),0,0,0,.14));for(let e=0;e<5;e++)n.add(Nt(Ut(_e(.03,.3,te("#4fae4a"),0,0,0,.012),Ee(e*1.3)*.06,.45,Ht(e*1.3)*.06),Ht(e)*.3,0,Ee(e)*.4));return n},fly:()=>Qe(lt(.05,te("#2b2730"),0,0,0),lt(.045,new an({color:"#fff",transparent:!0,opacity:.8}),.05,.04,0,.5),lt(.045,new an({color:"#fff",transparent:!0,opacity:.8}),-.05,.04,0,.5)),yarn:()=>{let n=Qe(lt(.32,te("#e2467a",.95),0,0,0));for(let e=0;e<9;e++)n.add(Nt(mi(.32,.022,te("#ff7aa5",.95)),e*.7,e*1.1,0));return n},mouse:()=>{let n=te("#b9b6c8",.9),e=Qe(lt(.17,n,0,0,0,.8));e.children[0].scale.z=1.5;for(let t of[-1,1])e.add(lt(.08,te("#f2b6c2"),t*.1,.13,.08,1),lt(.022,ce("#222"),t*.06,.05,.24));return e.add(lt(.03,te("#f0637a"),0,0,.27),at([ge(0,0,-.22),ge(.12,.05,-.42),ge(-.05,.1,-.6)],()=>.018,te("#f2b6c2"),8)),e},bowl:()=>Qe(_e(.28,.22,ce("#3b7ddd",.25),0,0,0,.4),_e(.37,.02,ce("#ffffff",.3),0,.1,0)),rope:()=>at(Array.from({length:22},()=>ge(0,0,0)),()=>.03,te($n),8),drop:()=>lt(.045,ce("#5fb8f0",.1),0,0,0,1.5),bub:()=>lt(.12,new tn({color:"#dff6ff",transparent:!0,opacity:.38,roughness:.02,clearcoat:1,iridescence:1}),0,0,0),note:()=>Ks(.4,.4,(n,e)=>{n.fillStyle="#26407a",n.font=`800 ${e*.9}px sans-serif`,n.textAlign="center",n.fillText("\u266A",e/2,e*.8)}),steam:()=>lt(.12,new an({color:"#fff",transparent:!0,opacity:.4,depthWrite:!1}),0,0,0)};function Fu(n){let e={pole:[1,-.6,-.2]},t=(l,h,c={})=>{let u=n();return u.A=[{p:l,pole:c.p0||e.pole,palm:c.pa||[-1,0,0]},{p:h,pole:c.p1||e.pole,palm:c.pb||[-1,0,0]}],u.grip=c.g||[1,1],u.face=c.f||{},u},i=[.32,-1.18,.12],s=[.42,-.72,.3],o={eye:"happy",mouth:"happy",brow:.5},r=(l,h,c=1)=>{let u=Ee(h*5),d=Ht(h*5);return l.L=[[u*18*c,6+26*c*Math.max(0,d)],[-u*18*c,6+26*c*Math.max(0,-d)]],l.jump=0,l.side=2.5*u,l.fast=1,l},a=(l,h,c,u,d,f,g=1,_=1)=>{for(let m=0;m<c;m++){let p=(u*_+m/c)%1;l.h.push([h,"body",[d[0]+(f[0]-d[0])*p+Ee(m*5)*.08,d[1]+(f[1]-d[1])*p,d[2]+(f[2]-d[2])*p],[0,0,h==="note"?Ee(u*3+m)*.3:0],g*(h==="drop"?1:.5+p)])}};return{innaffiare(l,h){let c=Ee(l*1.6);return h.h=[["can",0,[-.08,-.3,.1],[0,0,.35+.1*c]]],a(h,"drop",9,l,[-1.55,1.45,.6],[-1.8,.1,.7],1,1.8),Object.assign(t([.25,-.35,.62],s,{g:[1,0]}),{side:-4+2*c,turn:-16,head:8,face:{mouth:"smile",look:[-.6,-.6]}})},zappare(l,h){let c=l%1.7,u=Ct(c,0,.7)-Ct(c,.85,1.1),d=1-u;return h.h=[["hoe","mid",[.05,-.35-.1*d,.25],[-.75+1.05*u,0,.12]]],Object.assign(t([-.1,-.55+.95*u,.65],[-.1,-.85+.85*u,.6]),{lean:20*d-4*u,head:6*d,face:u>.4?{mouth:"e",worry:-.4}:{mouth:"flat",look:[0,-.6]}})},cassetta(l,h){return h.h=[["crateT","mid",[0,.2,.3],[0,0,.02*Ee(l*5)]]],r(Object.assign(t([.18,-.6,.78],[.18,-.6,.78],{pa:[-.4,.8,0],pb:[-.4,.8,0]}),{lean:-5,face:{mouth:"happy",brow:.2}}),l,.7)},assaggiare(l,h){let c=l%3,u=Ct(c,.2,.8)-Ct(c,1.2,1.7);return h.near=1,(c<1.25||c>2.7)&&(h.h=[["tom",0,[.08,.12,.12]]]),Object.assign(t(In([.1,-.4,.75],[-.16,.34,1],u),s,{g:[1,0]}),{head:4*u,face:c>.6&&c<1.2?{mouth:"a"}:c>1.2&&c<2.4?{...o,mouth:Ee(l*16)>0?"flat":"smile"}:{mouth:"happy"}})},asciugare(l,h){let c=Ee(l*7);return h.h=[["glass",1,[-.02,.22,.1]],["rag",0,[.12,.1+.05*c,.22],[0,.3*c,.3*c]]],Object.assign(t([-.2+.06*c,-.28+.08*c,.85],[-.18,-.32,.8]),{tilt:4*Ee(l*1.4),face:{mouth:"smile",look:[.1,-.5],brow:.2}})},vassoio(l,h){return h.h=[["tray",0,[0,.16,.06],[0,l*.1,.03*Ee(l*5)]]],r(Object.assign(t([.42,.5,.42],[.2,-.45,.5],{pa:[0,1,0],g:[0,0]}),{tilt:-4,face:{mouth:"happy",brow:.4}}),l,.7)},cantare(l,h){let c=Ee(l*2.6);return h.near=1,h.h=[["mic",0,[.02,.1,.06],[-.5,0,-.35]]],a(h,"note",4,l,[1,2.7,.8],[1.9,4.3,.4],.9,.4),Object.assign(t([-.14,.16,1],[.85,.15+.35*c,.45],{g:[1,0],pb:[0,1,.3]}),{side:5*c,tilt:7*c,head:-7,face:{mouth:Ee(l*5)>-.2?"a":"o",eye:c>.4?"shut":"open",brow:.6}})},barzelletta(l){let h=l%4.4,c=h>2.6,u=Ee(l*20),d=c?t([.02,-.72,.7],[.02,-.72,.7],{g:[0,0]}):t([.4,.1+.2*Ee(l*5),.75],[.45,-.2+.15*Ht(l*4),.7],{g:[0,0],pa:[-.3,.7,.3],pb:[-.3,.7,.3]});return Object.assign(d,c?{head:-14,squash:1+.04*u,face:o}:{tilt:6*Ee(l*3),lean:6,face:{mouth:["a","e","smile","o"][Math.floor(l*7)%4],brow:.5+.4*Ee(l*4)}})},studiare(l,h){let c=l%3.4;return h.h=[["book","mid",[0,.22,.16],[-.35,0,0]]],Object.assign(t([.02,-.18,.85],[.02,-.18,.85]),{head:9,turn:7*Ee(l*1.6),face:c>2.6?{mouth:"o",brow:.9,look:[0,.7]}:{mouth:["smile","e","a","flat"][Math.floor(l*5)%4],look:[.6*Ee(l*1.9),-.8]}})},cucinare(l,h){let c=l%1.8,u=Ct(c,.1,.35)-Ct(c,.35,.6),d=Et((c-.25)/1,0,1),f=c>.25&&c<1.25;return h.h=[["pan",0,[-.62,.05,.15],[0,0,-.22*u]],["egg",0,[-.62,.16+(f?4*d*(1-d)*1.15:0),.15],[f?d*Math.PI*2:0,0,0]]],Object.assign(t([.2,-.42+.22*u,.78],s,{g:[1,0]}),{head:f?-6:5,face:{mouth:f?"a":"happy",look:[-.4,f?.7:-.4],brow:f?.7:.2}})},carrello(l,h){return h.h=[["trolley","mid",[0,.02,.12]]],r(Object.assign(t([.18,-.62,.86],[.18,-.62,.86],{pa:[0,-1,0],pb:[0,-1,0]}),{lean:9,face:{mouth:"flat",brow:.1}}),l,1)},telefonare(l,h){h.h=[["phone",0,[.06,.12,.04],[0,-.9,.1]]];let c=Ee(l*2.4);return Object.assign(t([.18,.72,.28],[.35,-.3+.2*c,.7],{g:[1,0],pb:[-.3,.8,.2]}),{tilt:9,side:2*c,turn:12,face:{mouth:l%4<2.4?["a","e","happy","o"][Math.floor(l*7)%4]:"smile",eye:l%4>3?"happy":"open",brow:.4}})},maglia(l,h){let c=Ee(l*9);return h.h=[["needle",0,[.18,.18,.1],[0,0,-.95+.1*c]],["needle",1,[-.18,.18,.1],[0,0,.95+.1*c]],["knit","mid",[0,.12,.16]]],Object.assign(t([-.06,-.32+.03*c,.8],[-.06,-.32-.03*c,.8]),{head:8,tilt:2*Ee(l),face:{mouth:"smile",look:[0,-.8]}})},correggere(l,h){let c=l%2.6,u=c<1.4?Ee(l*16):0;return h.h=[["sheet",1,[-.28,.14,.12],[-.25,.1,0]],["pen",0,[-.03,.02,.12],[-.4,0,.5]]],Object.assign(t([-.24+.06*u,-.2+.05*Ht(l*11),.88],[.02,-.34,.72]),{head:7,turn:c>1.7?11*Ee(l*12):4,face:c>1.7?{mouth:"o",brow:.9,worry:.4}:{mouth:"flat",worry:-.6,look:[0,-.7]}})},minestra(l,h){let c=l*3.2;return h.h=[["pot","body",[0,1.02,1.02]],["spoon",0,[Ht(c)*.06,-.18,.08],[.12*Ee(c),0,-.15*Ht(c)]]],a(h,"steam",4,l,[0,1.5,1],[.1,2.7,1],.8,.4),Object.assign(t([-.3+.14*Ht(c),-.08,.98+.1*Ee(c)],[.2,-.4,.7],{pa:[0,-1,0]}),{tilt:4*Ee(l*1.5),face:{eye:l%5>3.6?"happy":"open",mouth:"smile",look:[0,-.7]}})},bastone(l,h){let c=Ee(l*3);return h.h=[["cane",0,[-.02,-.02,.04],[.12*c,0,0]]],Object.assign(t([.32,-.52,.5+.12*c],[.05,-.78,-.42],{pa:[0,-1,0],g:[1,1]}),{lean:12,head:-6,L:[[c*13,6+14*Math.max(0,Ht(l*3))],[-c*13,6+14*Math.max(0,-Ht(l*3))]],side:3*c,face:{mouth:"smile"}})},binocolo(l,h){let c=Ee(l*.9);return h.near=1,h.h=[["bino","mouth",[0,.52,.2]]],Object.assign(t([-.12,.72,.92],[-.12,.72,.92]),{turn:24*c,lean:7,face:{mouth:l%3>2?"o":"smile",brow:.8}})},cassa(l,h){let c=l%3.6,u=Ct(c,.5,1.3)-Ct(c,2.6,3.3),d=1-u;return h.h=[["crateB","mid",[0,.12,.3]]],Object.assign(t([.05,-.8+.42*u,.85],[.05,-.8+.42*u,.85],{pa:[-.6,.7,0],pb:[-.6,.7,0]}),{L:[[42*d+3,78*d+5],[42*d-2,78*d+5]],lean:26*d-6*u,head:-14*d,face:u>.05&&u<.95?{mouth:"e",eye:"shut",worry:-.6}:{mouth:u>.5?"happy":"flat"}})},contare(l,h){let c=Math.floor(l*1.6),u=l*1.6%1;return h.h=[["board",1,[-.12,.2,.1],[-.6,.2,0]]],Object.assign(t([.5,.35-.12*Ct(u,.1,.4)+.12*Ct(u,.5,.9),.85],[.05,-.42,.68],{g:[1,1]}),{turn:-18+c%4*9,head:3*Ee(l*10),face:{mouth:["a","e","o","smile"][c%4],look:[-.6+c%4*.4,.3],brow:.2}})},muletto(l,h){let c=.5*Ee(l*1.5);return h.h=[["wheel","body",[0,1.62,.98],[-.5,0,c]]],Object.assign(t([.2-.1*c,-.42+.32*c,.92],[.2+.1*c,-.42-.32*c,.92]),{jump:1.6*Math.abs(Ee(l*11)),side:-7*c,turn:10*c,face:{mouth:"happy",worry:-.2,look:[.5*c,0]}})},fischiare(l,h){let c=l%2.2,u=c>.4&&c<1.4;return h.near=1,h.h=[["whistle","mouth",[0,.06,.12]]],Object.assign(t([-.22,.32,1.05],[.75,.75+.2*Ee(l*9),.3],{g:[1,0],pb:[0,0,1]}),{head:u?-7:0,squash:u?1.03:1,face:{mouth:"o",brow:u?.7:.1,eye:u?"shut":"open"}})},orologio(l,h){let c=l%3>2;return h.h=[["watch",1,[.04,.03,-.02],[.3,0,0]]],Object.assign(t(s,[-.22,-.08,.86],{g:[0,1],pb:[0,-1,.2]}),{head:11,turn:13,L:[[3,5],[-2,3+14*Math.abs(Ee(l*10))]],face:c?{mouth:"o",brow:1,wide:.8,look:[.3,-.5]}:{mouth:"flat",worry:-.4,look:[.4,-.8]}})},febbre(l,h){let c=l%3.2,u=c<1.4?Ee(l*18):0;return h.h=[["thermo",0,[.04,.26,.06],[0,0,.25*u]]],Object.assign(t([.12+.06*u,.12,.82],s,{g:[1,0]}),{tilt:-5,turn:-12,face:c>1.6?{mouth:c>2.4?"happy":"o",look:[-.5,.1],brow:.5}:{mouth:"smile",look:[-.4,.1]}})},cuore(l,h){h.h=[["disc",0,[0,.04,.16]]];let c=Math.max(0,Ee(l*6))**6;return Object.assign(t([.12,-.22+.04*c,1.02],[.25,.55,.2],{g:[1,1]}),{tilt:7,lean:6,face:{eye:"shut",mouth:"smile",brow:.3+.3*c}})},puntura(l,h){let c=l%3;return h.h=[["syringe",0,[.02,.3,.08],[0,0,.08]]],c>1&&c<1.8&&a(h,"drop",3,l,[-.62,3,.85],[-.62,3.5,.85],1,2),Object.assign(t([.18,.1,.84],[.3,-.5,.6],{g:[1,0]}),{turn:-10,face:{mouth:c>1.9?"happy":"flat",look:[-.4,.3],brow:c>1.9?.5:.1}})},mani(l,h){let c=Ee(l*8);return h.h=[["soap","mid",[0,.02,.12],[l,l*1.3,0]]],a(h,"bub",4,l,[0,1.9,1],[.5,3.6,.9],.7,.35),Object.assign(t([-.3+.05*c,-.3+.07*c,.85],[-.3-.05*c,-.3-.07*c,.85],{g:[0,0],pa:[-1,.2,0],pb:[-1,-.2,0]}),{tilt:4*Ee(l*2),face:{...o,eye:l%4>2.6?"happy":"open",look:[0,-.5]}})},cerotto(l,h){let c=l%3,u=Ct(c,.3,1);return h.h=[["plaster",c<1.4?0:1,c<1.4?[0,.04,.12]:[0,.16,-.02],c<1.4?[0,0,0]:[0,.3,1.4]]],Object.assign(t(In([.2,-.2,.9],[-.42,-.2,.8],u),[-.06,-.3,.72],{g:[1,1]}),{head:7,turn:7,face:c>1.6?o:{mouth:"smile",look:[.2,-.7]}})},guidare(l,h){let c=.75*Ee(l*1.1);return h.h=[["wheel","body",[0,1.8,.98],[-.75,0,c],1.15]],Object.assign(t([.2-.12*c,-.4+.36*c,.9],[.2+.12*c,-.4-.36*c,.9]),{jump:.7*Math.abs(Ee(l*7)),side:6*c,turn:-12*c,face:{mouth:l%5>3?"happy":"smile",look:[-.7*c,0]}})},clacson(l,h){let c=l%1.3,u=Ct(c,.2,.32)-Ct(c,.55,.75);return h.h=[["wheel","body",[0,1.8,.98+.03*u],[-.75,0,0],1.15]],u>.3&&a(h,"note",2,l,[.9,2.8,.9],[1.7,3.8,.7],1,1),Object.assign(t([-.36,-.3,.82+.16*u],[0,-.42,.9],{pa:[0,0,-1],g:[0,1]}),{lean:7*u,squash:1+.02*u,face:{mouth:u>.4?"a":"happy",brow:u,worry:-.3*u}})},biglietti(l,h){let c=l%2,u=Ct(c,.7,.85)-Ct(c,1,1.2);return h.h=[["ticket",1,[-.2,.16,.12]],["punch",0,[.06,.1,.1],[0,0,-.7+.2*u]]],Object.assign(t([-.1+.1*u,-.14,.86],[.06,-.22,.8]),{head:6+3*u,face:{mouth:c>1.1?"happy":"smile",look:[.1,-.6],brow:c>1.1?.4:0}})},mappa(l,h){h.h=[["map","mid",[0,.2,.1],[-.25,0,.04*Ee(l*2)]]];let c=l%4;return Object.assign(t([.28,-.16,.8],[.28,-.16,.8]),{head:8,tilt:11*Ee(l*1.1),turn:8*Ee(l*1.7),face:c>3?{mouth:"a",brow:1}:{mouth:"flat",worry:.5,look:[.6*Ee(l*2),-.6]}})},soldi(l,h){let c=l*3%1;return h.h=[["notes",1,[-.12,.16,.1],[-.2,0,.1]],["notes",0,[.05,.1,.1],[0,0,-.3-.5*c],.5]],Object.assign(t([-.1+.3*c,-.18,.86],[-.02,-.24,.8]),{head:7,face:{mouth:["e","smile","flat","smile"][Math.floor(l*3)%4],eye:l%5>3.8?"happy":"open",look:[0,-.7],brow:.3}})},firmare(l,h){let c=l%3,u=c<1.7?Ee(l*14):0;return h.h=[["deed",1,[-.28,.14,.1],[-.35,.1,0]],["bluepen",0,[-.02,.04,.1],[-.4,0,.5]]],Object.assign(t([-.26+.2*Et(c/1.7,0,1),-.36+.04*u,.88],[.02,-.34,.72]),{head:c<1.8?8:-2,face:c<1.8?{mouth:"flat",look:[0,-.8]}:{mouth:"happy",brow:.4}})},chiavi(l,h){let c=Ee(l*7);return h.h=[["keys",0,[0,-.04,.08],[0,.2*c,.28*c]]],Object.assign(t([.42,.5,.62],[.06,-.95,-.38],{g:[1,1]}),{tilt:-4,turn:-7,face:{mouth:"happy",brow:.5,look:[-.5,.2]}})},cravatta(l){let h=Ee(l*5)*(l%3<1.6?1:0);return Object.assign(t([-.3,-.02+.05*h,.62],[-.3,-.28-.04*h,.66],{pa:[-.3,0,-1],pb:[-.3,0,-1]}),{head:-8,turn:9*h,face:{mouth:l%3>1.8?"happy":"flat",eye:l%3>2.2?"shut":"open",brow:.6}})},bussare(l){let h=l%2.6,c=h<1.1?Math.abs(Ee(h*8.6)):0;return Object.assign(t([.3,.32,.7+.28*c],[.06,-.95,-.38],{pa:[0,0,-1]}),{lean:3+3*c,turn:h>1.4?22:0,tilt:h>1.4?9:0,face:h>1.4?{mouth:"o",brow:.6,look:[.6,0]}:{mouth:"smile"}})},corda(l,h){let c=l*7.5;h.rope=c;let u=Math.max(0,-Ht(c));return Object.assign(t([.75,-.62+.08*Ee(c),.2+.1*Ht(c)],[.75,-.62+.08*Ee(c),.2+.1*Ht(c)]),{jump:13*u,squash:1+.05*(u-.4),L:[[3+9*u,6+26*u],[-2+9*u,5+26*u]],face:o,fast:1})},disegnare(l,h){let c=l*6;return h.h=[["art",1,[-.28,.16,.1],[-.2,.1,0]],["crayon",0,[-.02,.03,.1],[-.4,0,.5]]],Object.assign(t([-.26+.07*Ht(c),-.22+.07*Ee(c),.9],[.02,-.34,.72]),{head:7,tilt:9*Ee(l*1.4),face:l%4>2.8?o:{mouth:"o",look:[0,-.7],brow:.2}})},bolle(l,h){let c=l%2.6;return h.near=1,h.h=[["wand",0,[-.02,.16,.1]]],a(h,"bub",8,l,[.05,2.3,1.2],[1*Ee(Math.floor(l*.3)+1),4.4,1.6],.9,.33),Object.assign(t([-.18,.1,1.05],[.4,-.5,.5],{g:[1,0]}),{head:-5,face:c<1.6?{mouth:"o",brow:.4}:{...o}})},palla(l,h){let c=l*1.35%1,u=4*c*(1-c);h.h=[["bball","body",[0,1.35+u*2,1],[l*4,l*2,0]]];let d=c<.12||c>.88?1:0;return Object.assign(t([.02,-.35+.25*u,.9],[.02,-.35+.25*u,.9],{g:[0,0],pa:[0,1,0],pb:[0,1,0]}),{head:-12*u+4,squash:d?.97:1.01,jump:2*u,face:{mouth:u>.5?"a":"happy",look:[0,u*1.6-.8],brow:u*.6},fast:1})},gelato(l,h){let c=l%2,u=Ct(c,.1,.5)-Ct(c,1,1.4);return h.near=1,h.h=[["cone",0,[.02,.22,.1],[.15,0,.2*u]]],Object.assign(t(In([.08,-.2,.8],[-.14,.1,1.02],u),[.4,-.6,.4],{g:[1,0]}),{tilt:7*Ee(l*2),head:5*u,face:u>.7?{mouth:"a",eye:"shut"}:{...o,eye:c>1.2?"happy":"open"}})},sbadigliare(l){let h=l%4,c=Ct(h,.2,1.1)-Ct(h,2.3,3);return Object.assign(t(In(i,[.55,.85,.1],c),In(i,[-.05,.3,.9],c),{g:[1,0],pb:[0,0,-1]}),{head:-16*c,squash:1+.06*c,tilt:6*c,face:{mouth:c>.3?"a":"flat",eye:c>.15||h>3?"shut":"open"}})},carota(l,h){let c=l%2.4,u=Ct(c,.1,.5)-Ct(c,1,1.4);return h.near=1,h.h=[["carrot",0,[0,.2,.12],[-.9-.4*u,0,Math.PI-.5]]],Object.assign(t(In([.08,-.3,.82],[-.1,.12,1.12],u),[.35,-.9,.35],{g:[1,0]}),{head:3*Ee(l*12)*(c>1?1:0),face:c>.4&&c<1?{mouth:"a"}:{eye:"happy",mouth:Ee(l*14)>0?"flat":"happy"}})},ragliare(l){let h=Ee(l*6);return Object.assign(t([.5,-.7,.1],[.5,-.7,.1],{g:[0,0],pa:[0,-1,0],pb:[0,-1,0]}),{head:-20+9*h,squash:1+.04*h,jump:3*Math.max(0,h),face:{mouth:h>-.2?"a":"e",eye:"shut",brow:.6}})},mosche(l,h){h.h=[0,1,2].map(u=>["fly","mouth",[Ht(l*(2.2+u*.5)+u*2)*(1+.15*u),.8+.5*Ee(l*3+u*2),.25+.4*Ee(l*2.1+u)],[0,0,l*9]]);let c=Ee(l*8);return Object.assign(t([.45+.25*c,.75,.6],[.45-.25*c,.6,.6],{g:[0,0],pa:[0,0,1],pb:[0,0,1]}),{turn:15*Ee(l*4),tilt:8*Ee(l*5),face:{mouth:"flat",worry:-.7,look:[Ee(l*2.2),.6]}})},lavarsi(l){let h=Ee(l*5);return Object.assign(t([-.12,.5+.22*h,.98],[.3,-.8,.35],{g:[1,0],pa:[0,0,-1]}),{tilt:-13+6*h,head:6,face:{eye:"shut",mouth:h<-.2?"a":"smile"}})},gomitolo(l,h){let c=.55*Ee(l*2.2);h.h=[["yarn","body",[c,.34,1.35],[l*2,0,-c*4]]];let u=Ee(l*9);return Object.assign(t([.1-c*.5,-.7+.14*u,.95],[.1+c*.5,-.7-.14*u,.95],{g:[0,0],pa:[0,-1,0],pb:[0,-1,0]}),{lean:20,L:[[34,62],[30,62]],side:7*Ee(l*2.2),head:-8,face:{mouth:"happy",look:[c*1.5,-.9],wide:.5}})},topo(l,h){let c=l%2.8,u=Ct(c,1.5,1.8)-Ct(c,2.2,2.6),d=.55*Ee(l*3);return h.h=[["mouse","body",[d*(1-u)+1.05*u,.34,1.05],[0,1.2+u,0],1.5]],Object.assign(t(In([.2,-.6,.7],[0,-.45,1.15],u),In([.2,-.6,.7],[0,-.45,1.15],u),{g:[0,0],pa:[0,-1,0],pb:[0,-1,0]}),{L:[[44*(1-u),80*(1-u)+5],[40*(1-u),80*(1-u)+5]],jump:11*u,lean:16+14*u,side:u?0:4*Ee(l*13),head:-14,face:{mouth:u>.2?"a":"smile",worry:-.5,wide:.8,look:[d,-.8]}})},stirarsi(l){let h=l%3.6,c=Ct(h,.2,1)-Ct(h,2.2,3),u=.02*Ee(l*24)*c;return Object.assign(t(In(i,[.35,1.12+u,.05],c),In(i,[.35,1.12-u,.05],c),{g:[0,0],pa:[0,0,1],pb:[0,0,1]}),{squash:1+.13*c,side:7*Ee(l*1.7)*c,head:-9*c,face:c>.3?{eye:"shut",mouth:"a"}:o})},latte(l,h){let c=l%3,u=Ct(c,.2,.8)-Ct(c,1.9,2.4);return h.near=1,h.h=[["bowl","mid",[0,.12,.12],[-.45*u,0,0]]],Object.assign(t(In([-.02,-.35,.85],[-.14,.04,1],u),In([-.02,-.35,.85],[-.14,.04,1],u),{g:[0,0],pa:[-.6,.7,0],pb:[-.6,.7,0]}),{head:7*u,face:u>.7?{eye:"shut",mouth:Ee(l*12)>0?"a":"smile"}:{...o}})}}}var h_=Math.PI*2,Xe=Math.sin,hs=Math.cos,$t=(n,e,t)=>{let i=Et((n-e)/(t-e),0,1);return i*i*(3-2*i)},Fi=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),oa={p:[.32,-1.18,.12],pole:[1,0,-.5],palm:[-1,0,.2]},js={p:[.42,-.72,.3],pole:[1,.1,-.5],palm:[-1,0,0]},Ft=()=>({jump:0,lean:0,side:0,turn:0,head:0,tilt:0,squash:1,yaw:0,L:[[3,5],[-2,3]],A:[{...oa},{...oa}],grip:[0,0],face:{}});var Gt={idle(n){let e=Ft();return e.squash=1+.008*Xe(n*2.4),e.side=1.2*Xe(n*.9),e.tilt=2*Xe(n*.7),e.A=[{...oa,p:[.33+.02*Xe(n*2.4),-1.17,.14]},{...oa,p:[.33+.02*Xe(n*2.4),-1.17,.14]}],e},nod(n){let e=Gt.idle(n);return e.head=11*Xe(n*9)*Math.max(0,1-n),e.face={mouth:"happy",eye:n<.8?"happy":"open",brow:.4},e},listen(n){let e=Gt.idle(n);return e.tilt=-7,e.lean=4,e.A[1]={p:[.05,.5,.55],pole:[1,-1,0],palm:[-1,0,0]},e.face={brow:.4},e},salutare(n){let e=Gt.idle(n);return e.A[0]={p:[.72+.16*Xe(n*9),.82,.3],pole:[1,-1,-.2],palm:[0,0,1]},e.tilt=-6,e.side=-3,e.face={mouth:"happy",brow:.4},e},talk(n){let e=Gt.idle(n),t=Xe(n*2.6),i=Xe(n*3.4+1);return e.A=[{p:[.3+.1*i,-.42+.16*t,.72],pole:[1,-.6,-.3],palm:[-.5,.8,.2]},{p:[.34-.08*t,-.55-.12*i,.62],pole:[1,-.6,-.3],palm:[-.5,.8,.2]}],e.tilt=4*Xe(n*1.9),e.head=2.5*Xe(n*4.2),e.lean=2,e},right(n){let e=Ft(),t=Math.abs(Xe(n*6)),i=n<1.7?1:0;e.jump=i*t*15,e.squash=i?1+.12*(t-.45):1;let s=.1*Xe(n*18);return e.A=[0,1].map(()=>({p:[.62+s,1,.2],pole:[1,-.6,0],palm:[0,0,1]})),e.grip=[1,1],e.L=[[12*t*i,30*t*i],[-4,34*t*i]],e.face={eye:"happy",mouth:"happy",brow:.7},e.tilt=5*Xe(n*6),e},wrong(n){let e=Ft();return e.head=15,e.lean=7,e.tilt=9*Xe(n*8)*Math.max(0,1-n/1.3),e.turn=16*Xe(n*8)*Math.max(0,1-n/1.3),e.squash=.965,e.A=[0,1].map(()=>({p:[.2,-1.2,.2],pole:[1,0,-1],palm:[-1,0,0]})),e.face={mouth:"sad",worry:.9,brow:-.1,look:[0,-.5]},e},tickle(n){let e=Ft(),t=Xe(n*26);return e.squash=1+.07*Xe(n*13)*Math.max(0,1-n/1.4),e.side=5*t*Math.max(0,1-n/1.4),e.A=[0,1].map(()=>({p:[-.18,-.62,.56],pole:[1,-.3,0],palm:[-1,0,-.3]})),e.tilt=8*Xe(n*13),e.face={eye:"happy",mouth:"happy",brow:.6},e},boop(n){let e=Ft(),t=Math.max(0,1-n/.9);return e.head=-14*t,e.squash=1-.1*Xe(n*16)*t,e.face={mouth:n<.9?"o":"happy",wide:t,brow:.9*t,eye:n<.9?"open":"happy"},e.A=[0,1].map(()=>({p:[.5,-.35,.5],pole:[1,-1,-.3],palm:[0,0,1]})),e},mangiare(n,e){let t=Gt.idle(n),i=n%2.4,s=$t(i,.1,.55)-$t(i,1.05,1.5);return t.A[0]={p:Fi([.05,-.35,.8],[-.16,.34,1],s),pole:[1,-.7,-.2],palm:[-.8,0,-.4]},t.grip[0]=1,e.pizza=1,e.bites=Math.floor(n%9.6/2.4)+(i>.85?1:0),t.head=5*s,t.face={mouth:i>.35&&i<.85?"a":i>.9&&i<2.2?Xe(n*17)>0?"flat":"smile":"happy",brow:.3*s,eye:i>1.2&&i<2.1?"happy":"open",look:[-.2,-.6*(1-s)]},t},bere(n,e){let t=Gt.idle(n),i=n%3.6,s=$t(i,.15,.75)-$t(i,2.2,2.8),o=$t(i,.8,1.2)-$t(i,1.9,2.2);return t.A[0]={p:Fi([.05,-.4,.75],[-.12,.36,.98],s),pole:[1,-.7,-.2],palm:[-1,0,0]},t.grip[0]=1,e.cup=1,e.tip=o,t.head=-12*o,t.face={mouth:s>.8?"o":i>2.8?"happy":"smile",eye:o>.5?"shut":i>2.8?"happy":"open",brow:i>2.8?.6:0},t},correre(n){let e=Ft(),t=Xe(n*11),i=hs(n*11);return e.yaw=48,e.turn=-34,e.lean=12,e.jump=5+9*Math.abs(i),e.L=[[t*50+8,20+72*Math.max(0,i)],[-t*50+8,20+72*Math.max(0,-i)]],e.A=[-t,t].map(s=>({p:[.16,-.42+.1*s,.3+.62*s],pole:[.7,-.3,-1],palm:[-1,0,0]})),e.grip=[1,1],e.face={mouth:"a",brow:.2},e.fast=1,e},camminare(n){let e=Ft(),t=Xe(n*5.6),i=hs(n*5.6);return e.yaw=46,e.turn=-32,e.lean=2,e.side=3*t,e.L=[[t*27,8+40*Math.max(0,i)],[-t*27,8+40*Math.max(0,-i)]],e.A=[-t,t].map(s=>({p:[.2,-1.05,.12+.62*s],pole:[1,0,-1],palm:[-1,0,0]})),e.face={mouth:"happy"},e.fast=1,e},dormire(n,e){let t=Ft();return t.tilt=24,t.head=9+2*Xe(n*1.8),t.squash=1+.022*Xe(n*1.8),t.side=5,t.A=[{p:[-.62,.34,.55],pole:[.6,-1,.2],palm:[.9,.5,0]},{p:[.12,.3,.5],pole:[1,-1,0],palm:[-.9,.5,0]}],e.zzz=1,t.face={eye:"shut",mouth:Xe(n*1.8)>.2?"o":"flat"},t},sollevare(n,e){let t=Ft(),i=n%3.4,s=$t(i,.7,1.3)-$t(i,2.5,3.1),o=1-s;return t.L=[[34*o+3,62*o+5],[34*o-2,62*o+5]],t.A=[0,1].map(()=>({p:Fi([.36,-.12,.62],[.42,1.12,.12],s),pole:[1,-.7,0],palm:[0,0,1]})),t.grip=[1,1],e.bar=1,t.squash=1+.03*Xe(i*9)*s,t.face=s>.02&&s<.97?{mouth:"e",worry:-.6,eye:"shut"}:{mouth:s>.5?"happy":"flat",brow:s*.5},t},ballare(n){let e=Ft(),t=Xe(n*6),i=hs(n*6),s=Math.abs(t);return e.jump=6*Math.abs(i),e.side=9*t,e.tilt=-9*t,e.yaw=18*Xe(n*3),e.squash=1+.05*hs(n*12),e.L=[[14*Math.max(0,t),40*Math.max(0,t)],[14*Math.max(0,-t),40*Math.max(0,-t)]],e.A=[{p:[.62,.55+.5*t,.35],pole:[1,-.6,0],palm:[0,0,1]},{p:[.62,.55-.5*t,.35],pole:[1,-.6,0],palm:[0,0,1]}],e.face={eye:s>.3?"happy":"open",mouth:"happy",brow:.5},e.fast=1,e},raccogliere(n,e){let t=Gt.idle(n),i=n%3.2,s=$t(i,.2,.8),o=$t(i,1.1,1.8),r=$t(i,2.7,3.2);return t.A[1]={p:Fi(Fi([.4,-.4,.5],[1.1,.15,.45],s),[-.05,-.2,1],o),pole:[1,-1,-.2],palm:[-.4,.6,0]},t.A[1].p=Fi(t.A[1].p,[.4,-.4,.5],r),t.grip[1]=1,t.side=7*s*(1-o),t.turn=24*s*(1-o),e.fruit=i>.85&&i<2.9?1:0,e.hang=i<.85?1:0,t.face={mouth:o>.5?"happy":"smile",eye:o>.8&&i<2.7?"happy":"open",look:[s*(1-o)*1,0]},t}};Object.assign(Gt,Fu(Ft));Object.assign(Gt,{wrong_pina(n){let e=Ft(),t=Xe(n*13);return e.A[0]={p:[.3+.16*t,.35,.7],pole:[1,-1,0],palm:[0,0,1]},e.A[1]={...js},e.grip[0]=1,e.tilt=5*t,e.lean=8,e.face={mouth:"flat",worry:-.8,brow:-.2},e},wrong_marco(n){let e=Ft(),t=$t(n,0,.3);return e.A[1]={p:Fi([.3,-.9,.3],[-.25,-.15,.85],t),pole:[1,-.4,0],palm:[0,-1,.3]},e.A[0]={...js},e.head=12*t,e.turn=14*t,e.L=[[3,5],[-2,3+14*Math.abs(Xe(n*11))]],e.face={mouth:"flat",worry:-.5,look:[.4,-.7]},e},wrong_giulia(n){let e=Ft();return e.A[0]={p:[-.2,-.3,.55],pole:[1,-.6,0],palm:[-.4,0,-1]},e.tilt=8,e.head=4*Xe(n*5),e.lean=4,e.face={mouth:"smile",worry:.6,brow:.2},e},wrong_pepe(n){let e=Ft();return e.tilt=14*Xe(n*1.4),e.head=-8*$t(n,.2,.7)+14*$t(n,1.1,1.6),e.squash=.96,e.face=n<1.15?{mouth:"a",eye:"shut"}:{mouth:"flat",eye:"shut"},e},wrong_beppe(n){let e=Ft(),t=$t(n,0,.3);return e.A=[0,1].map(()=>({p:[.75,-.25+.12*t,.45],pole:[1,-1,-.4],palm:[0,1,.3]})),e.tilt=9,e.face={mouth:"flat",worry:.5,brow:.5},e},wrong_micio(n){let e=Ft();return e.yaw=65*$t(n,.1,.5),e.head=-9,e.face={mouth:"flat",eye:"shut",worry:-.4},e},wrong_sofia(n){let e=Ft(),t=Xe(n*12)*Math.max(0,1-n/1.5);return e.A=[0,1].map(()=>({p:[-.22,.42,.75],pole:[1,-1,0],palm:[0,0,-1]})),e.side=6*t,e.face={mouth:"o",worry:.9,wide:.6},e},right_karim(n){let e=Ft(),t=Math.abs(Xe(n*9));return e.A=[0,1].map(()=>({p:[-.26+.24*t,-.12,.75],pole:[1,-.8,0],palm:[-1,0,0]})),e.tilt=6,e.jump=3*t,e.face={eye:"happy",mouth:"smile",brow:.5},e},right_pina(n){let e=Ft(),t=Math.abs(Xe(n*8));return e.A=[0,1].map(()=>({p:[-.3+.22*t,-.05,.6],pole:[1,-.8,0],palm:[-1,0,0]})),e.head=7*Xe(n*8),e.face={eye:"happy",mouth:"happy",brow:.6},e},right_beppe(n){let e=Ft(),t=Xe(n*20);return e.A=[0,1].map(()=>({p:[.02,-.75,.7],pole:[1,.1,-.3],palm:[-1,0,0]})),e.head=-13,e.squash=1+.035*t,e.face={eye:"happy",mouth:"happy",brow:.7},e},right_marco(n){let e=Gt.idle(n),t=$t(n,0,.25);return e.A[0]={p:[.12,.05+.06*Xe(n*9),.95*t+.1],pole:[1,-1,0],palm:[-1,0,0]},e.A[1]={...js},e.grip[0]=1,e.head=8*Xe(n*7)*(n<1?1:0),e.face={mouth:"happy",brow:.4},e},right_giulia(n){let e=Ft(),t=.05*Xe(n*12);return e.A=[0,1].map(()=>({p:[-.24+t,-.02,.62],pole:[1,-.8,0],palm:[-1,0,0]})),e.jump=5*Math.abs(Xe(n*6)),e.tilt=7*Xe(n*4),e.face={eye:"happy",mouth:"happy",brow:.6},e},right_rossi(n){let e=Gt.idle(n),t=$t(n,.1,.5)-$t(n,1.2,1.6);return e.lean=34*t,e.A[0]={p:Fi([.33,-1.1,.15],[-.3,-.25,.6],t),pole:[1,-.5,0],palm:[-.5,0,-1]},e.face={eye:t>.4?"shut":"happy",mouth:"happy",brow:.4},e},right_micio(n){let e=Gt.ballare(n);return e.face={eye:"happy",mouth:"happy",brow:.5},e},idle_pepe(n){let e=Gt.idle(n*.6);return e.tilt=6*Xe(n*.5),e.head=5+4*Xe(n*.8),n%9>6.2&&(e.face={eye:"shut",mouth:"flat"}),e},idle_marco(n){let e=Gt.idle(n*1.5);return e.A=[{...js},{...js}],e.L=[[3,5],[-2,3+10*Math.max(0,Xe(n*7))]],e},idle_pina(n){let e=Gt.idle(n);return e.A=[0,1].map(()=>({p:[-.24,-.62,.5],pole:[1,-.2,-.3],palm:[-.6,0,-.6]})),e.lean=4,e},idle_sofia(n){let e=Gt.idle(n*1.6);return e.side=5*Xe(n*2.2),e.yaw=12*Xe(n*1.1),e.jump=2.5*Math.abs(Xe(n*2.2)),e},idle_rossi(n){let e=Gt.idle(n*.8);return e.A=[0,1].map(()=>({p:[.12,-.95,-.38],pole:[1,0,-.3],palm:[0,0,1]})),e.head=-4,e},idle_giulia(n){let e=Gt.idle(n);return e.A[1]={...js},e.tilt=4+2*Xe(n*.8),e}});function Ey(){let n=new Je,e=new Tn;e.moveTo(0,-.62),e.lineTo(.36,.12),e.quadraticCurveTo(0,.24,-.36,.12),e.closePath();let t={depth:.05,bevelSize:.035,bevelThickness:.03,bevelSegments:4},i=we(new hi(e,t),te("#f0b75e",.8)),s=we(new hi(e,{...t,depth:.03}),ce("#ffd23f",.4));s.scale.setScalar(.92),s.position.z=.06,n.add(i,s,at([ge(-.38,.14,.05),ge(-.2,.24,.06),ge(0,.27,.06),ge(.2,.24,.06),ge(.38,.14,.05)],()=>.1,te("#d98f3f",.7),14));for(let[o,r]of[[-.12,.02],[.13,-.05],[0,-.3]]){let a=_e(.085,.03,ce("#e23b2e",.4),o,r,.13);a.rotation.x=Math.PI/2,n.add(a)}return n}function Cy(){let n=new Je,e=ce("#ffffff",.2);e.side=en,n.add(we(new Wn([[0,0],[.13,0],[.17,.06],[.22,.2],[.235,.36],[.215,.36],[.19,.2],[.12,.08],[0,.08]].map(s=>new pe(...s)),40),e),_e(.21,.012,ce("#5a2d18",.2),0,.3,0));let t=we(new un(.1,.032,12,28),e);t.position.set(.26,.2,0),n.add(t);let i=_e(.226,.07,ce("#ff4b5c",.3),0,.22,0,.232);return i.scale.set(1,1,1),n.add(i),n}function Iy(){let n=new Je,e=_e(.045,3.1,ce("#e8edf5",.2),0,0,0);e.rotation.z=Math.PI/2,n.add(e);for(let t of[-1,1])for(let[i,s,o]of[[1.32,.48,"#ff4b5c"],[1.5,.34,"#ffc93c"]]){let r=_e(s,.14,ce(o,.35),t*i,0,0);r.rotation.z=Math.PI/2;let a=we(new un(s,.07,14,40),ce(o,.35));a.rotation.y=Math.PI/2,a.position.x=t*i,n.add(r,a)}return n}function Ry(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.font="800 110px sans-serif",e.textAlign="center",e.fillStyle="#fff",e.strokeStyle="#3b7ddd",e.lineWidth=12,e.strokeText("z",64,96),e.fillText("z",64,96);let t=new Ni(n);return t.colorSpace=Jt,new Mo({map:t,transparent:!0,depthWrite:!1})}var Dc=class{constructor(e){this.id=e,this.body=kc(e),this.root=new Je,this.root.add(this.body),this.move="idle",this.since=0,this.until=0,this.then="idle",this.look=[0,0],this.gaze=[0,0],this.cur=null,this.talking=!1,this.seed=e.length*1.7,this.props={pizza:Ey(),cup:Cy(),bar:Iy(),fruit:Yn(.2),z:[0,1,2].map(()=>new Ur(Ry()))};for(let t of[this.props.pizza,this.props.cup,this.props.bar,this.props.fruit,...this.props.z])t.visible=!1,this.root.add(t)}play(e,t=0,i="idle"){this.move=e,this.since=0,this.until=t,this.then=i}fit(e,t){let i=this.body.kit,s=i.arm/25;for(let o of[0,1]){let r=12+o*9;if(e[r+2]>.85&&e[r+1]>.2&&(t.pizza||t.cup||t.near)){e[r]+=i.mouth[0]+.416,e[r+1]+=i.mouth[1]-.586,e[r+2]+=i.mouth[2]-.942;continue}let l=e[r]<.15&&e[r+2]>.3;for(let h=0;h<3;h++)e[r+h]*=s;l?(e[r]=e[r]/s-(i.sz-.416),e[r+1]<-.2&&(e[r+2]=Math.max(e[r+2]/s,i.belly+.16))):e[r+1]<-.6&&(e[r]=Math.max(e[r],i.belly*1.18+.14-i.sz+.12))}}tick(e,t){this.since+=e,this.until&&this.since>this.until&&this.play(this.then);let i={},s=(Gt[this.move+"_"+this.id]||Gt[this.move])(this.since+(this.move==="idle"||this.move==="talk"?this.seed:0),i),o=[s.jump,s.lean,s.side,s.turn,s.head,s.tilt,s.squash,s.yaw,...s.L.flat(),...s.A.flatMap(y=>[...y.p,...y.pole,...y.palm])];this.fit(o,i),this.cur||(this.cur=o.slice());let r=1-Math.exp(-e*(s.fast?26:15));for(let y=0;y<o.length;y++)this.cur[y]+=(o[y]-this.cur[y])*r;let a=this.cur,l=1-Math.exp(-e*9);for(let y of[0,1])this.gaze[y]+=(this.look[y]-this.gaze[y])*l;let h=["idle","talk","listen","salutare"].includes(this.move),c={blink:cs(t+this.seed),...s.face};if(h){let y=s.face.look||[0,0];c.look=[this.gaze[0]+y[0],this.gaze[1]+y[1]]}if(this.talking){let y=Math.floor(t*9+this.seed),k=Xe(y*12.9)*43758.5;c.mouth=["a","e","o","smile","a","happy"][Math.floor((k-Math.floor(k))*6)]}let u=y=>({p:a.slice(12+y*9,15+y*9),pole:a.slice(15+y*9,18+y*9),palm:a.slice(18+y*9,21+y*9),grip:s.grip[y]}),d=[u(0),u(1)];this.body.pose({x:180,jump:a[0],lean:a[1],side:a[2],turn:a[3]+(h?this.gaze[0]*13:0),head:a[4]-(h?this.gaze[1]*8:0),tilt:a[5],squash:a[6],legs:[[a[8],a[9]],[a[10],a[11]]],arms:d,face:c}),this.body.rotation.y=-Math.PI/2+a[7]*Math.PI/180;let f=this.props,g=y=>this.root.worldToLocal(this.body.localToWorld(d[y].at.clone())),_=this.root.worldToLocal(this.body.mouth.clone());if(f.pizza.visible=!!i.pizza,i.pizza){let y=g(0),k=Et(i.bites,0,3);f.pizza.position.copy(y).add(ge(.12,.1,.12)),f.pizza.rotation.set(-.5,-.35,1.15),f.pizza.scale.setScalar(.95-k*.14)}if(f.cup.visible=!!i.cup,i.cup){let y=g(0);f.cup.position.copy(y).add(ge(.3,-.12+i.tip*.06,.06)),f.cup.rotation.set(-1*i.tip,Math.PI,0)}f.bar.visible=!!i.bar,i.bar&&f.bar.position.copy(g(0).add(g(1)).multiplyScalar(.5)).add(ge(0,.06,.1)),f.fruit.visible=!!i.fruit,i.fruit&&f.fruit.position.copy(g(1)).add(ge(-.06,.2,.08)),this.used||={};for(let y in this.used)this.used[y].forEach(k=>k.visible=!1);let m={},p=this.body.kit,E=p.height/4.35,S=(y,k)=>{let A=this.used[y]||=[];return A[k]||(A[k]=Ou[y](),this.root.add(A[k])),A[k].visible=!0,A[k]};for(let[y,k,A=[0,0,0],w=[0,0,0],I=1]of i.h||[]){let b=m[y]=(m[y]??-1)+1,v=S(y,b),R=k==="mid"?g(0).add(g(1)).multiplyScalar(.5):k==="mouth"?_:k==="body"?ge(0,0,0):g(k);k==="body"?v.position.set(A[0],A[1]*(A[1]>.5?E:1),A[2]+p.belly-.37):v.position.set(R.x+A[0],R.y+A[1],R.z+A[2]),v.rotation.set(...w),v.scale.setScalar(I)}if(i.rope!==void 0){let y=S("rope",0),k=g(0),A=g(1),w=Array.from({length:22},(I,b)=>{let v=b/21,R=Xe(v*Math.PI)**.6,F=k.y+(A.y-k.y)*v,U=p.height*.62;return ge(k.x+(A.x-k.x)*v,F+R*U*hs(i.rope)*(hs(i.rope)>0?1.55:1)*(hs(i.rope)<0?(F-.06)/U:1),k.z+R*1*Xe(i.rope))});y.reshape(w,()=>.032)}f.z.forEach((y,k)=>{if(y.visible=!!i.zzz,i.zzz){let A=(t*.45+k/3)%1;y.position.set(_.x+.5+A*.9,_.y+.9+A*1.3,_.z),y.scale.setScalar(.25+A*.4),y.material.opacity=Xe(A*Math.PI)}})}},Bu={nina:"raccogliere",beppe:"bere",karim:"camminare",pepe:"raccogliere",sofia:"camminare",rita:"camminare",micio:"camminare"},sa={pina:["#ffd9e6","#d59a6a","#f7b8cf"],rossi:["#d9e3f7","#b98a5e","#9fb3dc"],giulia:["#d5f3f0","#dfe9ee","#8fd6d0"],marco:["#e6e2d6","#a9a59b","#f0b64a"]},dt=(n,e,t,i,s,o,r)=>{let a=we(new ui(n,e,t,3,Math.min(.06,n/3,e/3,t/3)),te(i,.8));return a.position.set(s,o,r),a};function ky(n,e){let[t,i,s]=sa[e];if(Oi(n,i),n.add(dt(30,14,.2,t,0,7,-4.2),dt(30,1.5,.26,s,0,.75,-4.15)),e==="pina"){n.add(dt(2.4,1.1,1,"#a66fc4",2.7,.75,-2.8),dt(2.4,1.6,.4,"#8f5ab0",2.7,1.4,-3.3),dt(.4,1.1,1.1,"#8f5ab0",1.45,.95,-2.7),dt(.4,1.1,1.1,"#8f5ab0",3.95,.95,-2.7),dt(1.6,1.9,.1,"#fff",-2.3,3.7,-4.05),dt(1.35,1.65,.1,"#8fd3f2",-2.3,3.7,-4),dt(1,1.2,.1,"#c98a4a",.9,4,-4.05),dt(.8,1,.1,"#ffe7a8",.9,4,-4),_e(.06,2.6,gt("#8a5a3a"),-3.3,1.3,-3),lt(.5,te("#ffe08a",.6),-3.3,2.8,-3,.8));let o=_e(2.1,.05,te("#ffc0d6",1),0,.02,0);n.add(o)}if(e==="rossi"){for(let o=0;o<4;o++){n.add(dt(3.2,.1,.7,"#8a5a3a",2.6,1+o*1.05,-3.7));for(let r=0;r<11;r++)n.add(dt(.2,.6+r*7%4*.08,.5,["#d2344b","#3b7ddd","#ffc93c","#2fb67c","#8f5ab0"][(r+o)%5],1.25+r*.26,1.4+o*1.05,-3.65))}n.add(dt(1.5,1.9,.1,"#fff",-2.4,3.7,-4.05),dt(1.25,1.65,.1,"#8fd3f2",-2.4,3.7,-4),dt(2.2,.12,1,"#9a5a30",-2.4,1.5,-2.4),dt(.14,1.5,.9,"#7f4826",-3.3,.75,-2.4),dt(.14,1.5,.9,"#7f4826",-1.5,.75,-2.4),dt(.7,.06,.5,"#fff",-2.5,1.6,-2.3))}if(e==="giulia"){n.add(dt(2.6,.5,1.2,"#ffffff",2.7,1.1,-2.8),dt(2.6,.16,1.2,"#2bb3b1",2.7,1.42,-2.8),dt(.7,.22,.9,"#ffffff",3.5,1.58,-2.8),dt(1.3,1.3,.1,"#ffffff",-2.2,3.9,-4.05),dt(.9,.28,.12,"#ff5a63",-2.2,3.9,-4),dt(.28,.9,.12,"#ff5a63",-2.2,3.9,-4),dt(1.6,2.2,.8,"#ffffff",-2.9,1.1,-3.4),dt(.7,.8,.1,"#d5f3f0",-3.3,1.6,-2.98),dt(.7,.8,.1,"#d5f3f0",-2.5,1.6,-2.98));for(let o of[1.6,3.8])for(let r of[-3.2,-2.4])n.add(_e(.06,.9,ce("#c9d4de",.3),o,.45,r))}if(e==="marco"){for(let o of[-2.7,2.7]){for(let r=0;r<4;r++){n.add(dt(3.4,.14,1.1,"#f08a2c",o,.5+r*1.45,-3.4));for(let a=0;a<3;a++)if((a+r+(o>0?1:0))%4){let l=.75+(a*5+r*3)%3*.14;n.add(dt(.92,l,.8,["#d9a05f","#c98f4f","#e5b277"][(a+r)%3],o-1.05+a*1.05,.57+r*1.45+l/2,-3.35),dt(.16,l+.01,.82,"#f4dfb8",o-1.05+a*1.05,.57+r*1.45+l/2,-3.35))}}for(let r of[-1.75,1.75])n.add(dt(.14,5.6,.14,"#3b6fc4",o+r,2.8,-2.9))}n.add(dt(1.7,.16,1.2,"#c98f4f",1.9,.1,-.9),dt(.8,.7,.8,"#d9a05f",1.6,.55,-.9),dt(.7,.6,.7,"#e5b277",2.4,.5,-.9))}}function zu(n,e=!1){let t=new vo({canvas:n,antialias:!0,preserveDrawingBuffer:e,powerPreference:"high-performance"});t.toneMapping=fc,t.shadowMap.enabled=!0,t.shadowMap.type=$r;let i=new es;i.environment=new Qi(t).fromScene(new Qr,.04).texture,i.environmentIntensity=.55,i.background=new Ze("#8fd8f5"),i.fog=new xo("#8fd8f5",15,30),i.add(new Wr("#ffffff","#ffe4cc",1.35));let s=new Io("#fff4e4",1.6);s.position.set(3.5,8,8),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-6,right:6,top:7,bottom:-3,near:1,far:26}),s.shadow.radius=6,s.shadow.bias=-3e-4,s.shadow.normalBias=.035,i.add(s);let o=new Qt(26,1,.1,80),r={},a={},l={p:ge(0,3,15),t:ge(0,2.4,0)},h={p:l.p.clone(),t:l.t.clone()},c=[],u="",d=1,f=1,g=2,_=16,m=0,p=0,E=w=>(r[w]||(r[w]=new Dc(w),i.add(r[w].root)),r[w]);function S(w){if(u=w,!a[w]){let b=new Je;if(w==="home"){Oi(b,"#7fd6a0").material.color.set("#86dba6");for(let[R,F,U]of[[-6,-9,6],[5,-11,7],[0,-14,8]]){let O=lt(U,new Yt({color:"#6bcb8d",roughness:1}),R,-U*.72,F);O.castShadow=!1,b.add(O)}b.add(Oo(-3.4,6.6,-9,.75),Oo(3.6,7.4,-10,.6))}else if(sa[w])ky(b,w);else{let v=ia[Bu[w]];v.build(b);for(let R of Object.values(v).flat())R&&R.isObject3D&&R!==v.main&&R!==v.move&&(R.visible=!1);v.main&&v.main.position.set(1.75,0,-.35),v.move&&(v.move.position.x=1.2),w==="nina"&&b.children.filter(R=>!R.isMesh&&Math.abs(R.position.x)<.3).forEach(()=>{})}Nu(b,new Set(b.children.filter(v=>!v.visible))),a[w]=b,i.add(b)}for(let b in a)a[b].visible=b===w;let I=w==="home"?"#8fdcf7":sa[w]?sa[w][0]:ia[Bu[w]].sky;i.background.set(I),i.fog.color.set(I),i.fog.near=w==="home"?60:15,i.fog.far=w==="home"?90:30}let y=!1;function k(){let w=d/f;if(y&&c[0]){let I=r[c[0]].body.kit.height;l.p.set(.35,I*.78,4.9+I*.9),l.t.set(0,I*.7,0);return}if(u==="home"){let I=Math.max(13.5,7.7/w/.46);l.p.set(0,3.3,I),l.t.set(0,2.6,0)}else{let I=Math.max(3.9,r[c[0]]?r[c[0]].body.kit.height+(u==="pepe"?.5:0):4.4),b=Math.max(I*2.72,5.1/w/.46);l.p.set(.5,I*.72,b),l.t.set(0,I*.575,0)}}return{family(w){S("home"),c=w.flat(),c.forEach(E);for(let b in r)r[b].root.visible=!0;let I=[[0,0],[1.75,-2.1],[3.7,-4.2]];w.forEach((b,v)=>b.forEach((R,F)=>r[R].root.position.set((F-(b.length-1)/2)*[2.5,3,2.75][v],I[v][0],I[v][1]))),[1,2].forEach(b=>{let v=dt(11.6,I[b][0],2,b===1?"#ffc93c":"#ff8f5a",0,I[b][0]/2,I[b][1]-.05);i.add(v)}),l.p.set(0,5.9,25.5),l.t.set(0,4.05,-1),h.p.copy(l.p),h.t.copy(l.t)},actor:E,bust(w){y=w,k()},time:()=>p,close(w){let I=r[w].body.kit.height;l.p.set(.4,I*.8,9),l.t.set(0,I-1.02*r[w].body.head.scale.x*1.05,0),h.p.copy(l.p),h.t.copy(l.t)},stage(w,I){S(w),I.forEach(E),c=I;for(let b in r)r[b].root.visible=I.includes(b);I.forEach((b,v)=>{r[b].root.position.set((v-(I.length-1)/2)*2.35,0,I.length===3&&v!==1?-.35:0)}),k()},size(w,I){d=w,f=I,g=Math.min(g,devicePixelRatio||1),t.setPixelRatio(g),t.setSize(w,I,!1),o.aspect=w/I,o.updateProjectionMatrix(),k()},jump(){h.p.copy(l.p),h.t.copy(l.t)},draw(w,I){p+=w,w<.3&&(_+=(w*1e3-_)*.05,_>32&&g>1&&++m>45&&(g=Math.max(1,g-.35),m=0,_=18,t.setPixelRatio(g),t.setSize(d,f,!1)));let b=Math.min(w,.05);c.forEach(R=>r[R].tick(b,p));let v=1-Math.exp(-w*6);h.p.lerp(l.p,v),h.t.lerp(l.t,v),o.position.copy(h.p),o.lookAt(h.t),I||t.render(i,o)},look(w,I){c.forEach(b=>{let v=r[b],R=v.body.mouth.clone().project(o);v.look=[Et((w-R.x)*1.5,-1,1),Et((I-R.y-.15)*1.3,-1,1)]})},rest(){c.forEach(w=>r[w].look=[0,0])},touch(w,I){let b=new Yr;b.setFromCamera(new pe(w,I),o);for(let v of c){let R=r[v],F=R.root.position.clone(),U=R.body.mouth.clone(),O=b.ray.distanceToPoint(U.clone().add(ge(0,.5,-.7))),ee=b.ray.distanceToPoint(F.add(ge(0,R.body.kit.height*.3,0)));if(O<1)return{id:v,part:"head"};if(ee<.95)return{id:v,part:"body"}}return null},headOf(w){let I=r[w].body.mouth.clone().add(ge(0,1.6,0)).project(o);return[(I.x+1)/2*d,(1-I.y)/2*f]}}}var mn={nina:{n:"Nina",d:"Farm worker",hi:["Ciao! Che bello vederti!","Hi! How nice to see you!"],card:[["Mi chiamo Nina e ho ventisette anni.","My name is Nina and I am 27."],["Lavoro in campagna con i pomodori.","I work on a farm with tomatoes."],["Mi piace ballare. Non mi piace la pioggia.","I like dancing. I don\u2019t like rain."],["Pepe \xE8 il mio asino. Dorme sempre!","Pepe is my donkey. He always sleeps!"]],pals:["pepe","karim"]},beppe:{n:"Beppe",d:"Bar owner",hi:["Buongiorno! Benvenuto al bar!","Good morning! Welcome to the bar!"],card:[["Sono Beppe e ho sessantotto anni.","I am Beppe and I am 68."],["Ho un bar in paese.","I have a bar in the village."],["Mi piace il caff\xE8 forte. Non mi piace il silenzio.","I like strong coffee. I don\u2019t like silence."],["Sofia \xE8 mia nipote.","Sofia is my granddaughter."]],pals:["sofia","pina"]},karim:{n:"Karim",d:"New in Italy",hi:["Ehi, ciao! Come va?","Hey, hi! How is it going?"],card:[["Sono Karim e ho trentun anni.","I am Karim and I am 31."],["Lavoro in un magazzino.","I work in a warehouse."],["Mi piace correre. Non mi piace aspettare l\u2019autobus.","I like running. I don\u2019t like waiting for the bus."],["Marco \xE8 il mio capo.","Marco is my boss."]],pals:["marco","nina"]},marco:{n:"Marco",d:"Warehouse boss",hi:["Ciao! Veloce, veloce, sono in ritardo!","Hi! Quick, quick, I am late!"],card:[["Sono Marco e ho quarantacinque anni.","I am Marco and I am 45."],["Sono il capo del magazzino.","I am the boss of the warehouse."],["Mi piace lavorare. Non mi piace aspettare.","I like working. I don\u2019t like waiting."],["Karim lavora con me. \xC8 bravo!","Karim works with me. He is good!"]],pals:["karim","giulia"]},giulia:{n:"Giulia",d:"Nurse",hi:["Ciao! Tutto bene?","Hi! Is everything all right?"],card:[["Sono Giulia e ho trentaquattro anni.","I am Giulia and I am 34."],["Sono infermiera e lavoro in ospedale.","I am a nurse and I work in a hospital."],["Mi piace aiutare le persone. Non mi piace il rumore.","I like helping people. I don\u2019t like noise."],["Marco \xE8 mio marito.","Marco is my husband."]],pals:["marco","pina"]},pina:{n:"Signora Pina",d:"Retired teacher",hi:["Buongiorno, caro! Come sta?","Good morning, dear! How are you?"],card:[["Mi chiamo Pina e ho settantanove anni.","My name is Pina and I am 79."],["Ero una maestra. Adesso sono in pensione.","I was a teacher. Now I am retired."],["Mi piace la grammatica. Non mi piacciono gli errori!","I like grammar. I don\u2019t like mistakes!"],["Micio \xE8 il mio gatto.","Micio is my cat."]],pals:["micio","beppe"]},rossi:{n:"Signor Rossi",d:"Landlord",hi:["Buongiorno. Prego, si accomodi.","Good morning. Please, have a seat."],card:[["Sono il signor Rossi e ho sessant\u2019anni.","I am Mr Rossi and I am 60."],["Affitto appartamenti.","I rent out flats."],["Mi piace l\u2019ordine. Non mi piacciono i ritardi.","I like order. I don\u2019t like delays."],["Karim abita in un mio appartamento.","Karim lives in one of my flats."]],pals:["karim","rita"]},rita:{n:"Rita",d:"Bus driver",hi:["Ciao! Sali, si parte!","Hi! Get on, we are leaving!"],card:[["Sono Rita e ho trentanove anni.","I am Rita and I am 39."],["Guido l\u2019autobus.","I drive the bus."],["Mi piace cantare. Non mi piace il traffico.","I like singing. I don\u2019t like traffic."],["Ogni mattina porto Sofia a scuola.","Every morning I take Sofia to school."]],pals:["sofia","rossi"]},sofia:{n:"Sofia",d:"Schoolgirl",hi:["Ciao! Impariamo insieme?","Hi! Shall we learn together?"],card:[["Mi chiamo Sofia e ho otto anni.","My name is Sofia and I am 8."],["Vado a scuola.","I go to school."],["Mi piacciono gli animali. Non mi piacciono i compiti!","I like animals. I don\u2019t like homework!"],["Beppe \xE8 mio nonno.","Beppe is my grandfather."]],pals:["beppe","micio"]},micio:{n:"Micio",d:"Pina\u2019s cat",hi:["Miao! Hai del pesce?","Meow! Do you have some fish?"],card:[["Miao! Sono Micio, un gatto arancione.","Meow! I am Micio, an orange cat."],["Abito con la signora Pina.","I live with Mrs Pina."],["Mi piace il pesce. Non mi piace l\u2019acqua.","I like fish. I don\u2019t like water."],["Sofia \xE8 la mia amica.","Sofia is my friend."]],pals:["pina","sofia"]},pepe:{n:"Pepe",d:"Sleepy donkey",hi:["Eh? Ah\u2026 ciao. Dormivo.","Eh? Ah\u2026 hi. I was sleeping."],card:[["Sono Pepe, l\u2019asino di Nina.","I am Pepe, Nina\u2019s donkey."],["Abito in campagna.","I live in the countryside."],["Mi piace dormire. Non mi piace lavorare.","I like sleeping. I don\u2019t like working."],["Mangio troppi pomodori!","I eat too many tomatoes!"]],pals:["nina","micio"]}},Vu=["nina","beppe","karim","pina","marco","giulia","rita","rossi","sofia","pepe","micio"],Hu={marco:[{say:"Prendi quella scatola, per favore.",en:"",ask:"What does Marco want?",ok:"Take that box, please",no:["Open that door, please","Close the window, please"],after:"Bravo, grazie!",afterEn:"Well done, thanks!"},{say:"Che cosa faccio?",en:"What am I doing?",act:"cassa",ask:"What is Marco doing?",ok:"Sollevi una cassa.",no:["Leggi un libro.","Mangi una mela."],after:"S\xEC! Facile!",afterEn:"Yes! Easy!"},{say:"A che ora cominci domani?",en:"What time do you start tomorrow?",ask:"Answer Marco",ok:"Comincio alle otto.",no:["Sono otto scatole.","Ho ventisette anni."],after:"Perfetto. Non fare tardi!",afterEn:"Perfect. Don\u2019t be late!"}],giulia:[{say:"Dove Le fa male?",en:"Where does it hurt?",ask:"Answer Giulia",ok:"Mi fa male la schiena.",no:["Mi piace la schiena.","Vado a scuola."],after:"Capisco. La aiuto io.",afterEn:"I see. I will help you."},{say:"Respiri profondamente.",en:"",ask:"What does Giulia ask?",ok:"Breathe deeply",no:["Sit down","Close your eyes"],after:"Benissimo, cos\xEC.",afterEn:"Very good, like that."},{say:"Ha bisogno di un appuntamento?",en:"Do you need an appointment?",ask:"Answer Giulia",ok:"S\xEC, per domani, grazie.",no:["S\xEC, sono un dottore.","No, \xE8 nel bar."],after:"A domani, allora!",afterEn:"See you tomorrow, then!",then:"salutare"}],pina:[{say:"Attenzione! Un pomodoro, due\u2026",en:"Careful! One tomato, two\u2026",ask:"Finish Pina\u2019s sentence",ok:"pomodori",no:["pomodora","pomodore"],after:"Bravissimo!",afterEn:"Excellent!"},{say:"Si dice \u201Cvado a Milano\u201D o \u201Cvado in Milano\u201D?",en:"Do we say \u201Cvado a\u201D or \u201Cvado in\u201D?",ask:"Answer Pina",ok:"Vado a Milano.",no:["Vado in Milano.","Vado di Milano."],after:"Giusto! \u201CA\u201D con le citt\xE0.",afterEn:"Right! We use \u201Ca\u201D with cities."},{say:"Vuole un t\xE8 con i biscotti?",en:"Would you like tea with biscuits?",ask:"Say yes politely",ok:"S\xEC, grazie. Molto gentile!",no:["No, \xE8 mio!","Sono un biscotto."],after:"Che persona educata!",afterEn:"What a polite person!",then:"bere"}],rossi:[{say:"L\u2019affitto \xE8 seicento euro al mese.",en:"",ask:"How much is the rent?",ok:"\u20AC600 a month",no:["\u20AC700 a month","\u20AC600 a week"],after:"Esatto.",afterEn:"Exactly."},{say:"Quando vuole vedere l\u2019appartamento?",en:"When do you want to see the flat?",ask:"Answer Signor Rossi",ok:"Domani mattina, se \xE8 possibile.",no:["L\u2019appartamento \xE8 verde.","Sono al terzo piano."],after:"Va bene, alle dieci.",afterEn:"All right, at ten."},{say:"Le bollette non sono incluse.",en:"",ask:"What is not included?",ok:"The bills",no:["The furniture","The keys"],after:"Ha capito tutto!",afterEn:"You understood everything!"}],rita:[{say:"Buongiorno! Dove va?",en:"Good morning! Where are you going?",ask:"Answer Rita",ok:"Vado alla stazione.",no:["Vengo dal bagno.","Sono le dieci."],after:"Salga, La porto io!",afterEn:"Get on, I will take you!"},{say:"La prossima fermata \xE8 l\u2019ospedale.",en:"",ask:"What is the next stop?",ok:"The hospital",no:["The school","The supermarket"],after:"Giusto!",afterEn:"Right!"},{say:"Il biglietto, per favore.",en:"Your ticket, please.",ask:"Answer Rita",ok:"S\xEC, eccolo!",no:["S\xEC, \xE8 luned\xEC.","No, sono Rita."],after:"Grazie. Buon viaggio!",afterEn:"Thanks. Have a good trip!",then:"salutare"}],sofia:[{say:"Quale di questi \xE8 un animale?",en:"Which of these is an animal?",ask:"Help Sofia with her homework",ok:"Il cavallo",no:["Il cavolo","Il cappello"],after:"S\xEC, il cavallo!",afterEn:"Yes, the horse!"},{say:"Indovina! Che cosa faccio?",en:"Guess! What am I doing?",act:"palla",ask:"What is Sofia doing?",ok:"Giochi a palla!",no:["Dormi!","Studi!"],after:"S\xEC! Gioco a palla!",afterEn:"Yes! I am playing ball!",then:"palla"},{say:"Uno, due, tre, quattro\u2026",en:"One, two, three, four\u2026",ask:"What comes next?",ok:"cinque",no:["quindici","sette"],after:"Evviva!",afterEn:"Hooray!"}],micio:[{say:"Miao! Ho molta sete.",en:"",ask:"What does Micio want?",ok:"Something to drink",no:["Something to eat","To go out"],after:"Che buono!",afterEn:"So good!",then:"latte"},{say:"Dove sono? Sono sotto il tavolo!",en:"",ask:"Where is Micio?",ok:"Under the table",no:["On the table","Behind the door"],after:"Mi hai trovato!",afterEn:"You found me!"},{say:"Il cane \xE8 grande. Io sono\u2026",en:"The dog is big. I am\u2026",ask:"Finish the sentence",ok:"piccolo",no:["pieno","lungo"],after:"Piccolo ma bello!",afterEn:"Small but handsome!"}],pepe:[{say:"Che cosa faccio?",en:"What am I doing?",act:"dormire",ask:"What is Pepe doing?",ok:"Dormi.",no:["Corri.","Lavori."],after:"S\xEC\u2026 cinque minuti ancora.",afterEn:"Yes\u2026 five more minutes."},{say:"Sono stanco morto!",en:"",ask:"What does Pepe mean?",ok:"I am very, very tired",no:["I am very hungry","I am very angry"],after:"Esatto\u2026 buonanotte.",afterEn:"Exactly\u2026 good night.",then:"dormire"},{say:"Nina dice: \u201CAlzati!\u201D",en:"",ask:"What does Nina tell Pepe?",ok:"Get up!",no:["Sit down!","Be quiet!"],after:"Va bene, mi alzo!",afterEn:"All right, I am getting up!"}]},Gu={pina:["No, no, no! Riprovi, caro.","No, no, no! Try again, dear."],marco:["No! Dai, veloce, riprova!","No! Come on, quick, try again!"],giulia:["Con calma. Riprovi!","Take it easy. Try again!"],pepe:["Mmm\u2026 no. Che sonno.","Hmm\u2026 no. I am so sleepy."],beppe:["Eh no! Riprovi!","Oh no! Try again!"],micio:["Miao! No!","Meow! No!"],sofia:["Oh no! Ancora!","Oh no! Again!"],rossi:["No, mi dispiace. Riprovi.","No, I am sorry. Try again."]};var Bo={nina:[["raccogliere","Raccogli i pomodori!","Pick the tomatoes!","Raccolgo i pomodori.","I am picking the tomatoes."],["innaffiare","Innaffia le piante!","Water the plants!","Innaffio le piante.","I am watering the plants."],["zappare","Zappa la terra!","Hoe the soil!","Zappo la terra.","I am hoeing the soil."],["cassetta","Porta la cassetta!","Carry the crate!","Porto la cassetta. Pesa!","I am carrying the crate. It is heavy!"],["assaggiare","Assaggia un pomodoro!","Taste a tomato!","Assaggio un pomodoro. Che dolce!","I am tasting a tomato. So sweet!"]],beppe:[["asciugare","Asciuga il bicchiere!","Dry the glass!","Asciugo il bicchiere.","I am drying the glass."],["vassoio","Porta il vassoio!","Carry the tray!","Porto il vassoio al tavolo.","I am taking the tray to the table."],["bere","Bevi un caff\xE8!","Drink a coffee!","Bevo un caff\xE8.","I am drinking a coffee."],["cantare","Canta una canzone!","Sing a song!","Canto una vecchia canzone.","I am singing an old song."],["barzelletta","Racconta una barzelletta!","Tell a joke!","Racconto una barzelletta.","I am telling a joke."]],karim:[["correre","Corri!","Run!","Corro ogni mattina.","I run every morning."],["studiare","Studia l\u2019italiano!","Study Italian!","Studio l\u2019italiano.","I am studying Italian."],["cucinare","Cucina la cena!","Cook dinner!","Cucino la cena.","I am cooking dinner."],["carrello","Spingi il carrello!","Push the trolley!","Spingo il carrello.","I am pushing the trolley."],["telefonare","Telefona a casa!","Phone home!","Telefono alla mia famiglia.","I am phoning my family."]],pina:[["maglia","Lavori a maglia!","Knit!","Lavoro a maglia.","I am knitting."],["correggere","Corregga i compiti!","Correct the homework!","Correggo i compiti. Quanti errori!","I am correcting the homework. So many mistakes!"],["minestra","Mescoli la minestra!","Stir the soup!","Mescolo la minestra.","I am stirring the soup."],["bastone","Cammini con il bastone!","Walk with the stick!","Cammino piano, con il bastone.","I am walking slowly, with my stick."],["binocolo","Guardi i vicini!","Watch the neighbours!","Guardo i vicini con il binocolo.","I am watching the neighbours with binoculars."]],marco:[["cassa","Solleva la cassa!","Lift the crate!","Sollevo la cassa.","I am lifting the crate."],["contare","Conta le scatole!","Count the boxes!","Conto le scatole.","I am counting the boxes."],["muletto","Guida il muletto!","Drive the forklift!","Guido il muletto.","I am driving the forklift."],["fischiare","Fischia!","Blow the whistle!","Fischio. Tutti al lavoro!","I am blowing the whistle. Everyone to work!"],["orologio","Guarda l\u2019orologio!","Look at your watch!","Guardo l\u2019orologio. \xC8 tardi!","I am looking at my watch. It is late!"]],giulia:[["febbre","Misura la febbre!","Take the temperature!","Misuro la febbre.","I am taking the temperature."],["cuore","Ascolta il cuore!","Listen to the heart!","Ascolto il cuore.","I am listening to the heart."],["puntura","Prepara la puntura!","Prepare the injection!","Preparo la puntura.","I am preparing the injection."],["mani","Lavati le mani!","Wash your hands!","Mi lavo le mani.","I am washing my hands."],["cerotto","Metti il cerotto!","Put on the plaster!","Metto il cerotto.","I am putting on the plaster."]],rita:[["guidare","Guida l\u2019autobus!","Drive the bus!","Guido l\u2019autobus.","I am driving the bus."],["clacson","Suona il clacson!","Sound the horn!","Suono il clacson!","I am sounding the horn!"],["biglietti","Controlla i biglietti!","Check the tickets!","Controllo i biglietti.","I am checking the tickets."],["salutare","Saluta i passeggeri!","Greet the passengers!","Saluto i passeggeri.","I am greeting the passengers."],["mappa","Guarda la mappa!","Look at the map!","Guardo la mappa.","I am looking at the map."]],rossi:[["soldi","Conti i soldi!","Count the money!","Conto i soldi.","I am counting the money."],["firmare","Firmi il contratto!","Sign the contract!","Firmo il contratto.","I am signing the contract."],["chiavi","Mostri le chiavi!","Show the keys!","Ecco le chiavi di casa.","Here are the house keys."],["cravatta","Sistemi la cravatta!","Fix your tie!","Sistemo la cravatta.","I am fixing my tie."],["bussare","Bussi alla porta!","Knock on the door!","Busso alla porta.","I am knocking on the door."]],sofia:[["corda","Salta la corda!","Skip rope!","Salto la corda!","I am skipping rope!"],["disegnare","Disegna un fiore!","Draw a flower!","Disegno un fiore.","I am drawing a flower."],["bolle","Fai le bolle!","Blow bubbles!","Faccio le bolle.","I am blowing bubbles."],["palla","Gioca a palla!","Play ball!","Gioco a palla.","I am playing ball."],["gelato","Mangia il gelato!","Eat the ice cream!","Mangio il gelato. Che buono!","I am eating the ice cream. So good!"]],pepe:[["dormire","Dormi!","Sleep!","Dormo. Buonanotte.","I am sleeping. Good night."],["sbadigliare","Sbadiglia!","Yawn!","Sbadiglio. Che sonno!","I am yawning. So sleepy!"],["carota","Mangia la carota!","Eat the carrot!","Mangio la carota.","I am eating the carrot."],["ragliare","Raglia!","Bray!","Io raglio molto forte!","I bray very loudly!"],["mosche","Scaccia le mosche!","Chase the flies away!","Scaccio le mosche.","I am chasing the flies away."]],micio:[["lavarsi","Lavati!","Wash yourself!","Mi lavo il muso.","I am washing my face."],["gomitolo","Gioca con il gomitolo!","Play with the ball of wool!","Gioco con il gomitolo.","I am playing with the ball of wool."],["topo","Prendi il topo!","Catch the mouse!","Ora prendo il topo!","Now I will catch the mouse!"],["stirarsi","Stirati!","Stretch!","Mi stiro. Che bello!","I am stretching. Lovely!"],["latte","Bevi il latte!","Drink the milk!","Bevo il latte.","I am drinking the milk."]]};var Bi=[{id:"a1-nina",level:"A1",who:"nina",it:"Il primo giorno",en:"The first day",turns:[{k:"s",it:"Ciao! Sei nuovo qui?",en:"Hi! Are you new here?"},{k:"pick",it:"S\xEC, \xE8 il mio primo giorno.",en:"Yes, it is my first day.",no:["No, \xE8 una mela.","S\xEC, sono le otto."]},{k:"s",it:"Benvenuto! Io sono Nina.",en:"Welcome! I am Nina."},{k:"build",it:"Piacere, Nina.",en:"Nice to meet you, Nina."},{k:"s",it:"Hai i guanti?",en:"Do you have gloves?"},{k:"gap",it:"No, non ho i guanti.",gap:"No, non ___ i guanti.",opt:["ho","sono","hai"],en:"No, I don\u2019t have gloves."},{k:"l",it:"Ecco i guanti. Sono grandi.",en:"Here are the gloves. They are big."},{k:"pick",it:"Grazie mille!",en:"Thank you very much!",no:["Buonanotte!","Quanto costa?"]},{k:"s",it:"Vedi le piante?",en:"Do you see the plants?"},{k:"build",it:"S\xEC, vedo le piante.",en:"Yes, I see the plants."},{k:"s",it:"Prendi solo i pomodori rossi.",en:"Take only the red tomatoes."},{k:"pick",it:"E quelli verdi?",en:"And the green ones?",no:["E il gatto?","E la scuola?"]},{k:"s",it:"Quelli verdi no. Domani!",en:"Not the green ones. Tomorrow!"},{k:"gap",it:"Va bene, solo rossi.",gap:"Va bene, solo ___.",opt:["rossi","rosso","rossa"],en:"All right, only red ones."},{k:"l",it:"Metti i pomodori nella cassetta.",en:"Put the tomatoes in the crate."},{k:"build",it:"Dov\u2019\xE8 la cassetta?",en:"Where is the crate?"},{k:"s",it:"\xC8 qui, vicino a Pepe.",en:"It is here, near Pepe."},{k:"pick",it:"Chi \xE8 Pepe?",en:"Who is Pepe?",no:["Che ora \xE8?","Dove abiti?"]},{k:"s",it:"\xC8 il mio asino. Dorme sempre!",en:"He is my donkey. He always sleeps!"},{k:"gap",it:"Che bello! \xC8 simpatico.",gap:"Che bello! ___ simpatico.",opt:["\xC8","Sono","Ha"],en:"How lovely! He is nice."},{k:"s",it:"Hai sete? Fa caldo.",en:"Are you thirsty? It is hot."},{k:"build",it:"S\xEC, vorrei un po\u2019 d\u2019acqua.",en:"Yes, I would like some water."},{k:"s",it:"Ecco l\u2019acqua. A mezzogiorno mangiamo.",en:"Here is the water. We eat at noon."},{k:"pick",it:"Perfetto. Ho gi\xE0 fame!",en:"Perfect. I am already hungry!",no:["Perfetto. Ho gi\xE0 sonno, addio!","Perfetto. Ho due fratelli."]},{k:"s",it:"Bravo! Lavori bene.",en:"Well done! You work well."}],check:[["You need to pick the green tomatoes.",!1],["Pepe is a donkey.",!0],["They eat at noon.",!0]]},{id:"a1-beppe",level:"A1",who:"beppe",it:"La colazione al bar",en:"Breakfast at the bar",turns:[{k:"s",it:"Buongiorno! Prego!",en:"Good morning! Go ahead!"},{k:"pick",it:"Buongiorno! Un cappuccino, per favore.",en:"Good morning! A cappuccino, please.",no:["Buonasera! Un letto, per favore.","Ciao! Sono un cappuccino."]},{k:"s",it:"Subito. Vuole anche un cornetto?",en:"Right away. Do you want a croissant too?"},{k:"build",it:"S\xEC, un cornetto, grazie.",en:"Yes, a croissant, thanks."},{k:"s",it:"Alla crema o al cioccolato?",en:"With cream or with chocolate?"},{k:"gap",it:"Al cioccolato, per favore.",gap:"___ cioccolato, per favore.",opt:["Al","Alla","Allo"],en:"With chocolate, please."},{k:"l",it:"Ottima scelta! \xC8 ancora caldo.",en:"Great choice! It is still warm."},{k:"pick",it:"Che buono!",en:"How good!",no:["Che freddo!","Che ore sono?"]},{k:"s",it:"Lei \xE8 di qui?",en:"Are you from here?"},{k:"build",it:"No, abito qui da poco.",en:"No, I have lived here for a short time."},{k:"s",it:"Le piace il paese?",en:"Do you like the village?"},{k:"gap",it:"S\xEC, mi piace molto.",gap:"S\xEC, mi ___ molto.",opt:["piace","piaccio","piacciono"],en:"Yes, I like it a lot."},{k:"s",it:"Che lavoro fa?",en:"What work do you do?"},{k:"pick",it:"Lavoro in campagna.",en:"I work on a farm.",no:["Lavoro \xE8 luned\xEC.","Sono molto caldo."]},{k:"s",it:"Con Nina? \xC8 una brava ragazza!",en:"With Nina? She is a good girl!"},{k:"build",it:"S\xEC, lavoro con Nina.",en:"Yes, I work with Nina."},{k:"l",it:"La domenica il bar \xE8 chiuso.",en:"On Sundays the bar is closed."},{k:"pick",it:"E il sabato?",en:"And on Saturdays?",no:["E il latte?","E la nonna?"]},{k:"s",it:"Il sabato \xE8 aperto.",en:"On Saturdays it is open."},{k:"gap",it:"Quanto pago?",gap:"Quanto ___?",opt:["pago","paga","paghi"],en:"How much do I pay?"},{k:"s",it:"Tre euro e cinquanta.",en:"Three euros fifty."},{k:"build",it:"Ecco cinque euro.",en:"Here are five euros."},{k:"s",it:"Ecco il resto. Buona giornata!",en:"Here is your change. Have a nice day!"},{k:"pick",it:"Grazie, a domani!",en:"Thank you, see you tomorrow!",no:["Prego, sono io!","Scusi, \xE8 rosso!"]}],check:[["The croissant is with cream.",!1],["The bar is closed on Sundays.",!0],["Breakfast costs \u20AC3.50.",!0]]},{id:"a1-rita",level:"A1",who:"rita",it:"Sull\u2019autobus",en:"On the bus",turns:[{k:"s",it:"Buongiorno! Dove va?",en:"Good morning! Where are you going?"},{k:"pick",it:"Vado in centro.",en:"I am going to the centre.",no:["Vado bene, tu?","Sono in centro ieri."]},{k:"s",it:"Bene. Ha il biglietto?",en:"Good. Do you have a ticket?"},{k:"build",it:"No, non ho il biglietto.",en:"No, I don\u2019t have a ticket."},{k:"s",it:"Nessun problema. Costa due euro.",en:"No problem. It costs two euros."},{k:"gap",it:"Posso pagare con la carta?",gap:"Posso ___ con la carta?",opt:["pagare","pago","pagato"],en:"Can I pay by card?"},{k:"s",it:"S\xEC, certo. Qui.",en:"Yes, of course. Here."},{k:"pick",it:"Grazie. Quante fermate sono?",en:"Thanks. How many stops is it?",no:["Grazie. Quanti anni sono?","Grazie. Quale colore \xE8?"]},{k:"l",it:"Sono cinque fermate. Quindici minuti.",en:"It is five stops. Fifteen minutes."},{k:"build",it:"Mi dice quando scendere?",en:"Will you tell me when to get off?"},{k:"s",it:"S\xEC, La chiamo io.",en:"Yes, I will call you."},{k:"gap",it:"Lei \xE8 molto gentile.",gap:"Lei \xE8 molto ___.",opt:["gentile","gentili","gentilmente"],en:"You are very kind."},{k:"s",it:"\xC8 la prima volta in centro?",en:"Is it your first time in the centre?"},{k:"pick",it:"S\xEC, vado al supermercato.",en:"Yes, I am going to the supermarket.",no:["S\xEC, sono una fermata.","No, ho sete ieri."]},{k:"s",it:"\xC8 davanti alla chiesa.",en:"It is in front of the church."},{k:"build",it:"\xC8 lontano dalla fermata?",en:"Is it far from the stop?"},{k:"s",it:"No, due minuti a piedi.",en:"No, two minutes on foot."},{k:"gap",it:"Devo girare a destra o a sinistra?",gap:"Devo girare ___ destra o a sinistra?",opt:["a","in","di"],en:"Do I turn right or left?"},{k:"l",it:"A destra. Poi sempre dritto.",en:"Right. Then straight on."},{k:"pick",it:"A destra e poi dritto. Capito!",en:"Right and then straight on. Got it!",no:["A sinistra e poi gi\xF9. Capito!","Sempre rosso. Capito!"]},{k:"s",it:"L\u2019ultimo autobus \xE8 alle otto.",en:"The last bus is at eight."},{k:"build",it:"Alle otto? Va bene.",en:"At eight? All right."},{k:"s",it:"Ecco, scenda qui. Ciao!",en:"Here, get off here. Bye!"}],check:[["The ticket costs two euros.",!0],["The supermarket is behind the church.",!1],["The last bus is at eight.",!0]]},{id:"a1-sofia",level:"A1",who:"sofia",it:"La mia famiglia",en:"My family",turns:[{k:"s",it:"Ciao! Mi aiuti con i compiti?",en:"Hi! Will you help me with my homework?"},{k:"pick",it:"Certo! Che compiti hai?",en:"Of course! What homework do you have?",no:["Certo! Che scarpe sei?","No, sono verde."]},{k:"s",it:"Devo parlare della famiglia.",en:"I have to talk about the family."},{k:"build",it:"Quanti siete in famiglia?",en:"How many are you in the family?"},{k:"s",it:"Siamo in quattro.",en:"There are four of us."},{k:"gap",it:"Hai fratelli o sorelle?",gap:"Hai fratelli o ___?",opt:["sorelle","sorella","suora"],en:"Do you have brothers or sisters?"},{k:"l",it:"Ho un fratello. Si chiama Luca.",en:"I have a brother. His name is Luca."},{k:"pick",it:"Quanti anni ha?",en:"How old is he?",no:["Quanto costa?","Dove sono le chiavi?"]},{k:"s",it:"Ha dodici anni. \xC8 alto!",en:"He is twelve. He is tall!"},{k:"build",it:"E i tuoi genitori?",en:"And your parents?"},{k:"s",it:"La mamma lavora in ospedale.",en:"Mum works in a hospital."},{k:"gap",it:"E tuo padre, che lavoro fa?",gap:"E tuo padre, che lavoro ___?",opt:["fa","fai","faccio"],en:"And your father, what work does he do?"},{k:"s",it:"Pap\xE0 fa il cuoco.",en:"Dad is a cook."},{k:"pick",it:"Allora mangi bene!",en:"So you eat well!",no:["Allora piove molto!","Allora sei un treno!"]},{k:"s",it:"S\xEC! Mi piace la sua pasta.",en:"Yes! I like his pasta."},{k:"build",it:"Hai anche un nonno?",en:"Do you have a grandfather too?"},{k:"s",it:"S\xEC, nonno Beppe. Ha un bar.",en:"Yes, grandpa Beppe. He has a bar."},{k:"gap",it:"Tuo nonno \xE8 simpatico.",gap:"Tuo nonno \xE8 ___.",opt:["simpatico","simpatica","simpatici"],en:"Your grandpa is nice."},{k:"l",it:"Racconta sempre le stesse storie!",en:"He always tells the same stories!"},{k:"pick",it:"Come tutti i nonni!",en:"Like all grandpas!",no:["Come tutte le sedie!","Come va la pioggia?"]},{k:"s",it:"E tu? Hai una famiglia grande?",en:"And you? Do you have a big family?"},{k:"build",it:"S\xEC, ma abita lontano.",en:"Yes, but it lives far away."},{k:"s",it:"Ti manca?",en:"Do you miss it?"},{k:"pick",it:"Un po\u2019. Ma ci sentiamo spesso.",en:"A little. But we talk often.",no:["Un po\u2019. Ma \xE8 sul tavolo.","Mai. Io sono una mela."]},{k:"s",it:"Che bello! Grazie per l\u2019aiuto!",en:"How nice! Thanks for the help!"}],check:[["Sofia\u2019s brother is twelve.",!0],["Her father is a nurse.",!1],["Beppe is her grandfather.",!0]]},{id:"a2-karim",level:"A2",who:"karim",it:"L\u2019invito a cena",en:"The dinner invitation",turns:[{k:"s",it:"Ehi! Che fai sabato sera?",en:"Hey! What are you doing on Saturday evening?"},{k:"pick",it:"Niente di speciale. Perch\xE9?",en:"Nothing special. Why?",no:["Niente zucchero. Perch\xE9?","Sabato era freddo?"]},{k:"s",it:"Vorrei cucinare per gli amici.",en:"I would like to cook for my friends."},{k:"build",it:"Che bella idea! Cosa prepari?",en:"What a nice idea! What are you making?"},{k:"s",it:"Riso con pollo e spezie.",en:"Rice with chicken and spices."},{k:"gap",it:"Non l\u2019ho mai mangiato.",gap:"Non ___ mai mangiato.",opt:["l\u2019ho","lo ho","ci ho"],en:"I have never eaten it."},{k:"l",it:"\xC8 la ricetta di mia madre.",en:"It is my mother\u2019s recipe."},{k:"pick",it:"Allora sar\xE0 buonissimo.",en:"Then it will be delicious.",no:["Allora sar\xE0 luned\xEC.","Allora era chiuso."]},{k:"s",it:"Spero! Ieri ho provato e ho bruciato tutto.",en:"I hope so! Yesterday I tried and burned everything."},{k:"build",it:"Tutto? Che cosa \xE8 successo?",en:"Everything? What happened?"},{k:"s",it:"Ho risposto al telefono.",en:"I answered the phone."},{k:"gap",it:"Succede! Anch\u2019io ho bruciato la pasta.",gap:"Succede! Anch\u2019io ___ bruciato la pasta.",opt:["ho","sono","sto"],en:"It happens! I burned the pasta too."},{k:"s",it:"La pasta? Non ci credo!",en:"The pasta? I don\u2019t believe it!"},{k:"pick",it:"S\xEC, ho dimenticato l\u2019acqua.",en:"Yes, I forgot the water.",no:["S\xEC, sono nato in cucina.","No, la pasta \xE8 una citt\xE0."]},{k:"s",it:"Ah ah! Allora non cucini tu!",en:"Ha ha! Then you are not cooking!"},{k:"build",it:"Posso portare il dolce.",en:"I can bring dessert."},{k:"l",it:"Perfetto. Nina porta l\u2019insalata.",en:"Perfect. Nina is bringing the salad."},{k:"gap",it:"A che ora devo venire?",gap:"A che ora ___ venire?",opt:["devo","devi","deve"],en:"What time do I have to come?"},{k:"s",it:"Alle otto, a casa mia.",en:"At eight, at my place."},{k:"pick",it:"Qualcuno non mangia qualcosa?",en:"Is there something someone doesn\u2019t eat?",no:["Qualcuno abita nel dolce?","Qualcosa \xE8 alto?"]},{k:"s",it:"Giusto! Giulia non mangia carne.",en:"Right! Giulia doesn\u2019t eat meat."},{k:"build",it:"Puoi fare anche delle verdure.",en:"You can make some vegetables too."},{k:"s",it:"Buona idea. Faccio due piatti.",en:"Good idea. I will make two dishes."},{k:"gap",it:"Se vuoi, vengo prima e ti aiuto.",gap:"Se vuoi, vengo prima e ti ___.",opt:["aiuto","aiuti","aiutato"],en:"If you want, I will come earlier and help you."},{k:"s",it:"Grazie! Ma il telefono lo tieni tu!",en:"Thanks! But you hold the phone!"}],check:[["Karim is using his mother\u2019s recipe.",!0],["Giulia doesn\u2019t eat meat.",!0],["You will bring the salad.",!1]]},{id:"a2-giulia",level:"A2",who:"giulia",it:"Mal di schiena",en:"Back pain",turns:[{k:"s",it:"Buongiorno. Come si sente?",en:"Good morning. How do you feel?"},{k:"pick",it:"Non molto bene.",en:"Not very well.",no:["Molto alto, grazie.","Sono sentito."]},{k:"s",it:"Che cosa \xE8 successo?",en:"What happened?"},{k:"build",it:"Ho sollevato una cassa pesante.",en:"I lifted a heavy crate."},{k:"s",it:"Quando?",en:"When?"},{k:"gap",it:"Due giorni fa.",gap:"Due giorni ___.",opt:["fa","fanno","prima di"],en:"Two days ago."},{k:"l",it:"E ha dolore anche alla gamba?",en:"And do you have pain in the leg too?"},{k:"pick",it:"No, solo alla schiena.",en:"No, only in the back.",no:["No, solo al cinema.","S\xEC, la gamba \xE8 marted\xEC."]},{k:"s",it:"Ha preso qualcosa?",en:"Have you taken anything?"},{k:"build",it:"No, non ho preso niente.",en:"No, I haven\u2019t taken anything."},{k:"s",it:"\xC8 allergico a qualche medicina?",en:"Are you allergic to any medicine?"},{k:"gap",it:"No, che io sappia.",gap:"No, che io ___.",opt:["sappia","so","sapere"],en:"No, not that I know."},{k:"s",it:"Bene. Si sieda, per favore.",en:"Good. Sit down, please."},{k:"pick",it:"Dove mi siedo? Qui?",en:"Where do I sit? Here?",no:["Dove mi chiamo? Qui?","Quando \xE8 la sedia?"]},{k:"s",it:"S\xEC, l\xEC. Le fa male se tocco qui?",en:"Yes, there. Does it hurt if I touch here?"},{k:"build",it:"Ahi! S\xEC, proprio l\xEC.",en:"Ouch! Yes, right there."},{k:"l",it:"\xC8 solo un muscolo. Non \xE8 grave.",en:"It is only a muscle. It is not serious."},{k:"gap",it:"Meno male! Posso lavorare domani?",gap:"Meno male! Posso ___ domani?",opt:["lavorare","lavoro","lavorato"],en:"Thank goodness! Can I work tomorrow?"},{k:"s",it:"No, meglio riposare tre giorni.",en:"No, better rest for three days."},{k:"pick",it:"Mi serve un certificato?",en:"Do I need a certificate?",no:["Mi serve un cavallo?","Mi piace il certificato?"]},{k:"s",it:"S\xEC, lo fa il dottore. Aspetti qui.",en:"Yes, the doctor does it. Wait here."},{k:"build",it:"E a casa cosa devo fare?",en:"And what should I do at home?"},{k:"s",it:"Metta qualcosa di caldo e cammini un po\u2019.",en:"Put something warm on it and walk a little."},{k:"gap",it:"Se non passa, torno da Lei.",gap:"Se non passa, ___ da Lei.",opt:["torno","torna","torni"],en:"If it doesn\u2019t go away, I will come back to you."},{k:"s",it:"Certo. E non sollevi pesi da solo!",en:"Of course. And don\u2019t lift heavy things alone!"}],check:[["The pain is also in the leg.",!1],["You must rest for three days.",!0],["The nurse writes the certificate.",!1]]},{id:"a2-rossi",level:"A2",who:"rossi",it:"L\u2019appartamento",en:"The flat",turns:[{k:"s",it:"Prego, entri. Ecco il soggiorno.",en:"Please, come in. Here is the living room."},{k:"pick",it:"\xC8 molto luminoso.",en:"It is very bright.",no:["\xC8 molto puntuale.","\xC8 sposato?"]},{k:"s",it:"S\xEC, ha due finestre grandi.",en:"Yes, it has two big windows."},{k:"build",it:"Quante camere ci sono?",en:"How many bedrooms are there?"},{k:"s",it:"Una camera e uno studio piccolo.",en:"One bedroom and a small study."},{k:"gap",it:"La cucina \xE8 separata?",gap:"La cucina \xE8 ___?",opt:["separata","separato","separare"],en:"Is the kitchen separate?"},{k:"l",it:"No, \xE8 qui, nel soggiorno.",en:"No, it is here, in the living room."},{k:"pick",it:"Funziona tutto?",en:"Does everything work?",no:["Cammina tutto?","Mangia tutto?"]},{k:"s",it:"Tutto. Il forno \xE8 nuovo.",en:"Everything. The oven is new."},{k:"build",it:"C\u2019\xE8 anche la lavatrice?",en:"Is there a washing machine too?"},{k:"s",it:"S\xEC, in bagno.",en:"Yes, in the bathroom."},{k:"gap",it:"E il riscaldamento \xE8 incluso?",gap:"E il riscaldamento \xE8 ___?",opt:["incluso","inclusa","includere"],en:"And is the heating included?"},{k:"l",it:"Il riscaldamento no. L\u2019acqua s\xEC.",en:"Not the heating. The water, yes."},{k:"pick",it:"Quanto si paga al mese?",en:"How much do you pay a month?",no:["Quanto si dorme al mese?","Quando si paga il gatto?"]},{k:"s",it:"Cinquecentocinquanta euro.",en:"Five hundred and fifty euros."},{k:"build",it:"E quanti mesi di cauzione?",en:"And how many months of deposit?"},{k:"s",it:"Due mesi.",en:"Two months."},{k:"gap",it:"\xC8 un po\u2019 caro per me.",gap:"\xC8 un po\u2019 caro per ___.",opt:["me","io","mi"],en:"It is a bit expensive for me."},{k:"s",it:"Il quartiere \xE8 tranquillo.",en:"The neighbourhood is quiet."},{k:"pick",it:"\xC8 vicino alla stazione?",en:"Is it near the station?",no:["\xC8 vicino a luned\xEC?","\xC8 vicina di casa?"]},{k:"s",it:"Dieci minuti a piedi.",en:"Ten minutes on foot."},{k:"build",it:"Posso pensarci qualche giorno?",en:"Can I think about it for a few days?"},{k:"s",it:"Certo, ma c\u2019\xE8 un\u2019altra persona interessata.",en:"Of course, but another person is interested."},{k:"gap",it:"Allora Le telefono domani.",gap:"Allora Le ___ domani.",opt:["telefono","telefona","telefonare"],en:"Then I will phone you tomorrow."},{k:"s",it:"Perfetto. Aspetto la Sua chiamata.",en:"Perfect. I will wait for your call."}],check:[["The oven is new.",!0],["The heating is included.",!1],["The deposit is two months.",!0]]},{id:"a2-pina",level:"A2",who:"pina",it:"Che cosa ha fatto ieri?",en:"What did you do yesterday?",turns:[{k:"s",it:"Oggi facciamo il passato!",en:"Today we do the past tense!"},{k:"pick",it:"Va bene, sono pronto.",en:"All right, I am ready.",no:["Va bene, sono passato di moda.","No, sono futuro."]},{k:"s",it:"Che cosa ha fatto ieri mattina?",en:"What did you do yesterday morning?"},{k:"build",it:"Ho fatto colazione al bar.",en:"I had breakfast at the bar."},{k:"s",it:"Bravo! E poi?",en:"Well done! And then?"},{k:"gap",it:"Poi sono andato al lavoro.",gap:"Poi ___ andato al lavoro.",opt:["sono","ho","sto"],en:"Then I went to work."},{k:"l",it:"Giusto! Andare vuole essere.",en:"Right! \u201CAndare\u201D wants \u201Cessere\u201D."},{k:"pick",it:"Sempre essere con andare?",en:"Always \u201Cessere\u201D with \u201Candare\u201D?",no:["Sempre andare al mare?","Sempre essere stanco?"]},{k:"s",it:"Sempre. E dove ha mangiato?",en:"Always. And where did you eat?"},{k:"build",it:"Ho mangiato un panino in campagna.",en:"I ate a sandwich in the countryside."},{k:"s",it:"Con chi?",en:"With whom?"},{k:"gap",it:"Con Nina. Abbiamo parlato molto.",gap:"Con Nina. ___ parlato molto.",opt:["Abbiamo","Siamo","Hanno"],en:"With Nina. We talked a lot."},{k:"s",it:"Di che cosa avete parlato?",en:"What did you talk about?"},{k:"pick",it:"Del tempo e dei pomodori.",en:"About the weather and the tomatoes.",no:["Dal tempo e sui pomodoro.","Il tempo ha parlato."]},{k:"s",it:"Che romantico!",en:"How romantic!"},{k:"build",it:"No, signora! Siamo solo amici!",en:"No, madam! We are just friends!"},{k:"l",it:"Certo, certo. E la sera?",en:"Sure, sure. And in the evening?"},{k:"gap",it:"La sera sono tornato a casa.",gap:"La sera sono ___ a casa.",opt:["tornato","tornata","tornare"],en:"In the evening I came back home."},{k:"s",it:"Ha guardato la televisione?",en:"Did you watch television?"},{k:"pick",it:"No, ho studiato i verbi.",en:"No, I studied verbs.",no:["No, ho studiato la televisione.","S\xEC, sono guardato."]},{k:"s",it:"Non ci credo!",en:"I don\u2019t believe it!"},{k:"build",it:"Ha ragione. Mi sono addormentato.",en:"You are right. I fell asleep."},{k:"s",it:"Almeno il verbo \xE8 corretto!",en:"At least the verb is correct!"},{k:"gap",it:"Grazie! Ho imparato tanto oggi.",gap:"Grazie! Ho ___ tanto oggi.",opt:["imparato","imparata","imparo"],en:"Thanks! I learned a lot today."},{k:"s",it:"Bravissimo. Un biscotto?",en:"Very good. A biscuit?"},{k:"pick",it:"Volentieri!",en:"Gladly!",no:["Purtroppo!","Mai visto!"]}],check:[["\u201CAndare\u201D uses \u201Cessere\u201D in the past.",!0],["You ate a sandwich with Karim.",!1],["In the evening you fell asleep.",!0]]},{id:"b1-marco",level:"B1",who:"marco",it:"Il cambio turno",en:"The shift change",turns:[{k:"s",it:"Hai un minuto?",en:"Do you have a minute?"},{k:"pick",it:"S\xEC, dimmi pure.",en:"Yes, go ahead.",no:["S\xEC, sono le tre.","No, ho un\u2019ora di pane."]},{k:"s",it:"Domani mi serve una mano di notte.",en:"I need a hand tomorrow night."},{k:"build",it:"Di notte? Non me l\u2019aspettavo.",en:"At night? I didn\u2019t expect that."},{k:"s",it:"Lo so. Luigi si \xE8 ammalato.",en:"I know. Luigi has fallen ill."},{k:"gap",it:"Mi dispiace. Spero che non sia grave.",gap:"Mi dispiace. ___ che non sia grave.",opt:["Spero","Penso","Credo"],en:"I am sorry. I hope it isn\u2019t serious."},{k:"l",it:"Solo influenza. Ma ho tre camion in arrivo.",en:"Just flu. But I have three lorries coming."},{k:"pick",it:"Domani per\xF2 avevo un impegno.",en:"But I had a commitment tomorrow.",no:["Domani per\xF2 ero un camion.","Domani per\xF2 piaceva."]},{k:"s",it:"Importante?",en:"Important?"},{k:"build",it:"Dovevo portare mia moglie a cena.",en:"I was supposed to take my wife to dinner."},{k:"s",it:"Ahi. Questo \xE8 un problema serio.",en:"Ouch. This is a serious problem."},{k:"gap",it:"Se me lo avessi detto prima, sarebbe stato pi\xF9 facile.",gap:"Se me lo ___ detto prima, sarebbe stato pi\xF9 facile.",opt:["avessi","avevi","hai"],en:"If you had told me earlier, it would have been easier."},{k:"s",it:"Hai ragione. L\u2019ho saputo un\u2019ora fa.",en:"You are right. I found out an hour ago."},{k:"pick",it:"Fino a che ora sarebbe?",en:"Until what time would it be?",no:["Fino a che colore sarebbe?","Da dove sarebbe la cena?"]},{k:"s",it:"Dalle dieci alle sei.",en:"From ten to six."},{k:"build",it:"E lo straordinario \xE8 pagato?",en:"And is the overtime paid?"},{k:"l",it:"Certo. E venerd\xEC resti a casa.",en:"Of course. And on Friday you stay home."},{k:"gap",it:"Cos\xEC avrei tre giorni liberi.",gap:"Cos\xEC ___ tre giorni liberi.",opt:["avrei","avessi","avr\xF2 avuto"],en:"So I would have three days off."},{k:"s",it:"Esatto. Un fine settimana lungo!",en:"Exactly. A long weekend!"},{k:"pick",it:"Fammi chiamare mia moglie.",en:"Let me call my wife.",no:["Fammi mangiare mia moglie.","Fammi un camion."]},{k:"s",it:"Dille che offro io la cena.",en:"Tell her dinner is on me."},{k:"build",it:"Davvero? Allora dir\xE0 di s\xEC.",en:"Really? Then she will say yes."},{k:"s",it:"Ristorante a scelta sua.",en:"Restaurant of her choice."},{k:"gap",it:"Attento: a lei piacciono i ristoranti cari!",gap:"Attento: a lei ___ i ristoranti cari!",opt:["piacciono","piace","piacciamo"],en:"Careful: she likes expensive restaurants!"},{k:"s",it:"Ho capito. Mi costi pi\xF9 di Luigi!",en:"I see. You cost me more than Luigi!"},{k:"pick",it:"Per\xF2 io domani ci sono.",en:"But I will be there tomorrow.",no:["Per\xF2 io domani c\u2019ero.","Per\xF2 io sono caro."]},{k:"s",it:"Grazie. Mi hai salvato.",en:"Thanks. You saved me."}],check:[["Luigi has the flu.",!0],["You will work on Friday too.",!1],["Marco pays for the dinner.",!0]]},{id:"b1-karim",level:"B1",who:"karim",it:"Perch\xE9 sei venuto qui?",en:"Why did you come here?",turns:[{k:"s",it:"Posso farti una domanda?",en:"Can I ask you a question?"},{k:"pick",it:"Certo, chiedi pure.",en:"Of course, go ahead.",no:["Certo, chiudi la porta.","No, sono la risposta."]},{k:"s",it:"Perch\xE9 sei venuto in Italia?",en:"Why did you come to Italy?"},{k:"build",it:"Cercavo una vita pi\xF9 tranquilla.",en:"I was looking for a quieter life."},{k:"s",it:"E l\u2019hai trovata?",en:"And did you find it?"},{k:"gap",it:"In parte s\xEC. All\u2019inizio era difficile.",gap:"In parte s\xEC. All\u2019inizio ___ difficile.",opt:["era","eri","essere"],en:"Partly, yes. At the beginning it was hard."},{k:"l",it:"Anche per me. Non capivo niente!",en:"For me too. I didn\u2019t understand anything!"},{k:"pick",it:"Io avevo paura di parlare.",en:"I was afraid to speak.",no:["Io avevo paura del pane.","Io parlavo la paura."]},{k:"s",it:"E adesso?",en:"And now?"},{k:"build",it:"Adesso sbaglio, ma parlo.",en:"Now I make mistakes, but I speak."},{k:"s",it:"\xC8 il segreto! Che cosa ti manca?",en:"That is the secret! What do you miss?"},{k:"gap",it:"Mi mancano gli amici e il cibo.",gap:"Mi ___ gli amici e il cibo.",opt:["mancano","manca","manco"],en:"I miss my friends and the food."},{k:"s",it:"A me manca il rumore della mia citt\xE0.",en:"I miss the noise of my city."},{k:"pick",it:"Qui la sera \xE8 tutto chiuso!",en:"Everything is closed here in the evening!",no:["Qui la sera \xE8 tutto giallo!","Qui il rumore \xE8 sposato!"]},{k:"s",it:"Alle nove dormono tutti.",en:"At nine everybody is asleep."},{k:"build",it:"Per\xF2 l\u2019aria \xE8 pulita.",en:"But the air is clean."},{k:"l",it:"\xC8 vero. E la gente mi saluta per nome.",en:"It is true. And people greet me by name."},{k:"gap",it:"Da quando abito qui, dormo meglio.",gap:"Da quando ___ qui, dormo meglio.",opt:["abito","abitavo","abiter\xF2"],en:"Since I have lived here, I sleep better."},{k:"s",it:"Pensi di tornare un giorno?",en:"Do you think you will go back one day?"},{k:"pick",it:"Non lo so. Forse in vacanza.",en:"I don\u2019t know. Maybe on holiday.",no:["Non lo so. Forse in frigo.","S\xEC, sono tornato domani."]},{k:"s",it:"Anch\u2019io. Ormai casa mia \xE8 qui.",en:"Me too. By now my home is here."},{k:"build",it:"Penso che si possano avere due case.",en:"I think you can have two homes."},{k:"s",it:"Bella frase! L\u2019hai letta?",en:"Nice sentence! Did you read it somewhere?"},{k:"gap",it:"No, l\u2019ho appena inventata.",gap:"No, l\u2019ho ___ inventata.",opt:["appena","ancora","mai"],en:"No, I just made it up."},{k:"s",it:"Allora il tuo italiano \xE8 ottimo!",en:"Then your Italian is great!"}],check:[["At first Karim understood everything.",!1],["People greet Karim by name.",!0],["Karim feels his home is here now.",!0]]},{id:"b1-nina",level:"B1",who:"nina",it:"Troppa pioggia",en:"Too much rain",turns:[{k:"s",it:"Hai visto il cielo?",en:"Have you seen the sky?"},{k:"pick",it:"S\xEC, sta per piovere.",en:"Yes, it is about to rain.",no:["S\xEC, sta per mangiare.","No, \xE8 in tasca."]},{k:"s",it:"Ancora! \xC8 la terza volta questa settimana.",en:"Again! It is the third time this week."},{k:"build",it:"\xC8 un problema per i pomodori?",en:"Is it a problem for the tomatoes?"},{k:"s",it:"Enorme. Le piante si ammalano.",en:"Huge. The plants get ill."},{k:"gap",it:"Se piove troppo, le radici marciscono.",gap:"Se ___ troppo, le radici marciscono.",opt:["piove","piovesse","piover\xE0 che"],en:"If it rains too much, the roots rot."},{k:"l",it:"Vedo che hai studiato!",en:"I see you have studied!"},{k:"pick",it:"Me l\u2019hai spiegato tu ieri.",en:"You explained it to me yesterday.",no:["Me l\u2019hai mangiato tu ieri.","Te lo spiegher\xF2 ieri."]},{k:"s",it:"Ah s\xEC? Che brava insegnante!",en:"Oh yes? What a good teacher!"},{k:"build",it:"Allora, che cosa facciamo?",en:"So, what do we do?"},{k:"s",it:"Dobbiamo coprire le piante.",en:"We have to cover the plants."},{k:"gap",it:"Con i teli? Li prendo io.",gap:"Con i teli? Li ___ io.",opt:["prendo","prendi","prendono"],en:"With the sheets? I will get them."},{k:"s",it:"Sono dietro il magazzino.",en:"They are behind the warehouse."},{k:"pick",it:"E se il vento li porta via?",en:"And if the wind blows them away?",no:["E se il vento li mangia?","E se i teli piovono?"]},{k:"s",it:"Li fissiamo con le corde.",en:"We fix them with ropes."},{k:"build",it:"Ci vorr\xE0 almeno un\u2019ora.",en:"It will take at least an hour."},{k:"l",it:"Abbiamo solo venti minuti!",en:"We only have twenty minutes!"},{k:"gap",it:"Allora \xE8 meglio che chiamiamo anche Karim.",gap:"Allora \xE8 meglio che ___ anche Karim.",opt:["chiamiamo","chiamare","chiamavamo"],en:"Then it is better that we call Karim too."},{k:"s",it:"Buona idea. E Pepe?",en:"Good idea. And Pepe?"},{k:"pick",it:"Pepe dorme, come sempre.",en:"Pepe is asleep, as always.",no:["Pepe guida, come sempre.","Pepe \xE8 un telo."]},{k:"s",it:"Quell\u2019asino! Mangia e dorme.",en:"That donkey! He eats and sleeps."},{k:"build",it:"Beato lui!",en:"Lucky him!"},{k:"s",it:"L\u2019anno scorso ho perso met\xE0 del raccolto.",en:"Last year I lost half the harvest."},{k:"gap",it:"Quest\u2019anno non succeder\xE0. Te lo prometto.",gap:"Quest\u2019anno non ___. Te lo prometto.",opt:["succeder\xE0","succedeva","sia successo"],en:"It won\u2019t happen this year. I promise you."},{k:"s",it:"Grazie. Corri, sento le prime gocce!",en:"Thanks. Run, I feel the first drops!"}],check:[["The sheets are behind the warehouse.",!0],["They have an hour before the rain.",!1],["Last year Nina lost half the harvest.",!0]]},{id:"b1-pepe",level:"B1",who:"pepe",it:"Non voglio lavorare",en:"I don\u2019t want to work",turns:[{k:"s",it:"Che ore sono?",en:"What time is it?"},{k:"pick",it:"Sono le dieci, Pepe.",en:"It is ten o\u2019clock, Pepe.",no:["Sono le mele, Pepe.","\xC8 il dieci gatto."]},{k:"s",it:"Le dieci? \xC8 notte!",en:"Ten? It is night!"},{k:"build",it:"Ma se c\u2019\xE8 il sole!",en:"But the sun is out!"},{k:"s",it:"Il sole sbaglia.",en:"The sun is wrong."},{k:"gap",it:"Nina vuole che tu porti le cassette.",gap:"Nina vuole che tu ___ le cassette.",opt:["porti","porta","portare"],en:"Nina wants you to carry the crates."},{k:"l",it:"Nina vuole sempre qualcosa.",en:"Nina always wants something."},{k:"pick",it:"Sono solo cinque cassette.",en:"It is only five crates.",no:["Sono solo cinque anni.","Sono sola in cinque."]},{k:"s",it:"Cinque! Ieri erano quattro.",en:"Five! Yesterday it was four."},{k:"build",it:"E ieri quante ne hai portate?",en:"And how many did you carry yesterday?"},{k:"s",it:"Nessuna. Avevo mal di zoccolo.",en:"None. I had a sore hoof."},{k:"gap",it:"Tu hai sempre una scusa pronta.",gap:"Tu ___ sempre una scusa pronta.",opt:["hai","sei","fai"],en:"You always have an excuse ready."},{k:"s",it:"Non \xE8 una scusa. \xC8 talento.",en:"It is not an excuse. It is talent."},{k:"pick",it:"Facciamo un accordo?",en:"Shall we make a deal?",no:["Facciamo un asino?","Mangiamo l\u2019accordo?"]},{k:"s",it:"Ti ascolto. Con un occhio solo.",en:"I am listening. With one eye only."},{k:"build",it:"Se lavori un\u2019ora, ti do dieci carote.",en:"If you work for an hour, I will give you ten carrots."},{k:"l",it:"Venti carote e mezz\u2019ora.",en:"Twenty carrots and half an hour."},{k:"gap",it:"Quindici. E non dirlo a Nina!",gap:"Quindici. E non ___ a Nina!",opt:["dirlo","lo dici","lo dica"],en:"Fifteen. And don\u2019t tell Nina!"},{k:"s",it:"Sei un tipo duro.",en:"You are a tough guy."},{k:"pick",it:"Ho imparato da Marco.",en:"I learned from Marco.",no:["Ho imparato la carota.","Sono Marco da ieri."]},{k:"s",it:"Va bene. Comincio domani.",en:"All right. I will start tomorrow."},{k:"build",it:"Domani? Adesso, Pepe!",en:"Tomorrow? Now, Pepe!"},{k:"s",it:"Prima le carote.",en:"Carrots first."},{k:"gap",it:"Prima il lavoro, poi le carote.",gap:"Prima il lavoro, ___ le carote.",opt:["poi","mai","ieri"],en:"First the work, then the carrots."},{k:"s",it:"E prima ancora, un pisolino.",en:"And before that, a little nap."},{k:"pick",it:"Sei impossibile!",en:"You are impossible!",no:["Sei puntuale!","Sei un ombrello!"]},{k:"s",it:"Buonanotte!",en:"Good night!"}],check:[["Yesterday Pepe carried four crates.",!1],["The deal is fifteen carrots.",!0],["Pepe starts working at once.",!1]]},{id:"b2-rossi",level:"B2",who:"rossi",it:"La caldaia rotta",en:"The broken boiler",turns:[{k:"s",it:"Buonasera. Mi ha cercato?",en:"Good evening. Were you looking for me?"},{k:"pick",it:"S\xEC, la caldaia non funziona da una settimana.",en:"Yes, the boiler hasn\u2019t worked for a week.",no:["S\xEC, la caldaia cucina da una settimana.","No, la settimana \xE8 rotta."]},{k:"s",it:"Una settimana? Nessuno mi ha avvisato.",en:"A week? Nobody told me."},{k:"build",it:"Le ho mandato tre messaggi.",en:"I sent you three messages."},{k:"s",it:"Ah. Forse mi sono sfuggiti.",en:"Ah. Maybe I missed them."},{k:"gap",it:"Con questo freddo non si pu\xF2 vivere.",gap:"Con questo freddo non si pu\xF2 ___.",opt:["vivere","vissuto","viva"],en:"You can\u2019t live in this cold."},{k:"l",it:"Capisco. Per\xF2 la manutenzione spetta a Lei.",en:"I understand. But maintenance is up to you."},{k:"pick",it:"Quella ordinaria s\xEC, non i guasti.",en:"The ordinary kind yes, not breakdowns.",no:["Quella rossa s\xEC, non i gusti.","Quella di ieri s\xEC, non domani."]},{k:"s",it:"\xC8 sicuro?",en:"Are you sure?"},{k:"build",it:"\xC8 scritto nel contratto, a pagina quattro.",en:"It is written in the contract, on page four."},{k:"s",it:"Vedo che si \xE8 informato.",en:"I see you have done your research."},{k:"gap",it:"Preferirei che la cosa si risolvesse senza discussioni.",gap:"Preferirei che la cosa si ___ senza discussioni.",opt:["risolvesse","risolve","risolver\xE0"],en:"I would prefer the matter to be solved without arguments."},{k:"s",it:"Anch\u2019io. Per\xF2 il mio tecnico \xE8 in ferie.",en:"Me too. But my technician is on holiday."},{k:"pick",it:"Ne posso chiamare un altro io.",en:"I can call another one myself.",no:["Ne posso mangiare un altro io.","Ci posso volare io."]},{k:"s",it:"E chi paga?",en:"And who pays?"},{k:"build",it:"Anticipo io e scaliamo la spesa dall\u2019affitto.",en:"I pay first and we take the cost off the rent."},{k:"l",it:"Mi faccia avere un preventivo, prima.",en:"Let me have a quote first."},{k:"gap",it:"Glielo mando entro domani.",gap:"Glielo ___ entro domani.",opt:["mando","manda","mandi"],en:"I will send it to you by tomorrow."},{k:"s",it:"Se supera i trecento euro, ne parliamo.",en:"If it is over three hundred euros, we will talk about it."},{k:"pick",it:"Mi sembra ragionevole.",en:"That seems reasonable to me.",no:["Mi sembra una caldaia.","Mi assomiglia molto."]},{k:"s",it:"Nel frattempo Le presto una stufa.",en:"In the meantime I will lend you a heater."},{k:"build",it:"La ringrazio. Mi serviva proprio.",en:"Thank you. I really needed it."},{k:"s",it:"Non sono poi cos\xEC cattivo.",en:"I am not so bad after all."},{k:"gap",it:"Non l\u2019ho mai pensato. Quasi mai.",gap:"Non l\u2019ho mai ___. Quasi mai.",opt:["pensato","pensata","pensare"],en:"I never thought so. Almost never."},{k:"s",it:"Apprezzo la sincerit\xE0.",en:"I appreciate your honesty."},{k:"pick",it:"Allora mettiamo tutto per iscritto?",en:"So shall we put everything in writing?",no:["Allora mettiamo tutto in forno?","Allora scriviamo la stufa?"]},{k:"s",it:"Lei non lascia nulla al caso!",en:"You leave nothing to chance!"}],check:[["You sent Rossi three messages.",!0],["Rossi\u2019s technician is on holiday.",!0],["You will pay the whole repair yourself.",!1]]},{id:"b2-giulia",level:"B2",who:"giulia",it:"Troppo lavoro",en:"Too much work",turns:[{k:"s",it:"Scusa il ritardo. Giornata infinita.",en:"Sorry I am late. Endless day."},{k:"pick",it:"Figurati. Hai l\u2019aria stanca.",en:"Don\u2019t worry. You look tired.",no:["Figurati. Hai l\u2019aria condizionata.","Certo. L\u2019aria \xE8 in ritardo."]},{k:"s",it:"Dodici ore in piedi.",en:"Twelve hours on my feet."},{k:"build",it:"Ma non finivi alle due?",en:"But weren\u2019t you finishing at two?"},{k:"s",it:"In teoria. Mancavano due colleghe.",en:"In theory. Two colleagues were missing."},{k:"gap",it:"E ovviamente hanno chiesto a te di restare.",gap:"E ovviamente hanno chiesto ___ di restare.",opt:["a te","te","per te"],en:"And of course they asked you to stay."},{k:"l",it:"Non riesco mai a dire di no.",en:"I can never say no."},{k:"pick",it:"Prima o poi dovrai imparare.",en:"Sooner or later you will have to learn.",no:["Prima o poi dovrai piovere.","Mai o sempre avrai detto."]},{k:"s",it:"Se dico no, chi cura i pazienti?",en:"If I say no, who looks after the patients?"},{k:"build",it:"Se ti ammali tu, chi li cura?",en:"If you get ill, who looks after them?"},{k:"s",it:"Colpita.",en:"Touch\xE9."},{k:"gap",it:"Quando \xE8 stata l\u2019ultima volta che ti sei riposata?",gap:"Quando \xE8 stata l\u2019ultima volta che ___ riposata?",opt:["ti sei","ti hai","sei ti"],en:"When was the last time you rested?"},{k:"s",it:"Riposata? Fammi pensare.",en:"Rested? Let me think."},{k:"pick",it:"Il fatto che tu debba pensarci dice tutto.",en:"The fact that you have to think about it says it all.",no:["Il fatto che tu debba nuotare dice tutto.","Il pensiero \xE8 di lana."]},{k:"s",it:"Marco dice la stessa cosa.",en:"Marco says the same thing."},{k:"build",it:"Proprio lui, che vive in magazzino!",en:"He of all people, who lives in the warehouse!"},{k:"l",it:"Ah ah! Siamo una bella coppia.",en:"Ha ha! We make a fine couple."},{k:"gap",it:"Avete bisogno di staccare tutti e due.",gap:"Avete bisogno di ___ tutti e due.",opt:["staccare","staccate","staccato"],en:"You both need to switch off."},{k:"s",it:"Pensavo a un fine settimana al lago.",en:"I was thinking of a weekend at the lake."},{k:"pick",it:"Pensavi o hai gi\xE0 prenotato?",en:"Were you thinking or have you already booked?",no:["Pensavi o hai gi\xE0 piovuto?","Il lago pensava?"]},{k:"s",it:"Pensavo.",en:"I was thinking."},{k:"build",it:"Dammi il telefono, prenoto io.",en:"Give me the phone, I will book it."},{k:"s",it:"Adesso? Ma non so i turni!",en:"Now? But I don\u2019t know the shifts!"},{k:"gap",it:"Se aspetti i turni, non partirai mai.",gap:"Se aspetti i turni, non ___ mai.",opt:["partirai","partivi","partissi"],en:"If you wait for the shifts, you will never leave."},{k:"s",it:"Hai ragione. Sabato. Prenota.",en:"You are right. Saturday. Book it."},{k:"pick",it:"Fatto. Niente scuse.",en:"Done. No excuses.",no:["Fatto. Niente zucchero.","Fatto. Sabato \xE8 rotto."]},{k:"s",it:"Sai che ti dico? Mi sento gi\xE0 meglio.",en:"You know what? I feel better already."}],check:[["Giulia should have finished at two.",!0],["Two patients were missing.",!1],["They book a weekend at the lake.",!0]]},{id:"b2-beppe",level:"B2",who:"beppe",it:"Vendere il bar?",en:"Sell the bar?",turns:[{k:"s",it:"Siediti. Devo dirti una cosa.",en:"Sit down. I have to tell you something."},{k:"pick",it:"Mi fai preoccupare.",en:"You are worrying me.",no:["Mi fai un caff\xE8 preoccupato.","Mi siedo ieri."]},{k:"s",it:"Mi hanno offerto dei soldi per il bar.",en:"They offered me money for the bar."},{k:"build",it:"Chi? Qualcuno del paese?",en:"Who? Someone from the village?"},{k:"s",it:"Una catena. Vogliono farne un locale moderno.",en:"A chain. They want to make a modern place out of it."},{k:"gap",it:"E tu che cosa ne pensi?",gap:"E tu che cosa ___ pensi?",opt:["ne","ci","lo"],en:"And what do you think about it?"},{k:"l",it:"La testa dice s\xEC, il cuore dice no.",en:"My head says yes, my heart says no."},{k:"pick",it:"Ti capisco. \xC8 una vita che sei qui.",en:"I understand you. You have been here a lifetime.",no:["Ti capisco. \xC8 una vite che sei qui.","Il cuore ha la testa."]},{k:"s",it:"Quarantadue anni. Mi alzo alle cinque ogni giorno.",en:"Forty-two years. I get up at five every day."},{k:"build",it:"Non sei stanco?",en:"Aren\u2019t you tired?"},{k:"s",it:"Le ginocchia s\xEC. Io no.",en:"My knees are. I am not."},{k:"gap",it:"Se lo vendessi, che cosa faresti tutto il giorno?",gap:"Se lo ___, che cosa faresti tutto il giorno?",opt:["vendessi","venderai","vendi"],en:"If you sold it, what would you do all day?"},{k:"s",it:"\xC8 quello che mi spaventa.",en:"That is what scares me."},{k:"pick",it:"Potresti assumere qualcuno.",en:"You could hire someone.",no:["Potresti assumere una sedia.","Potresti spaventare il caff\xE8."]},{k:"s",it:"E chi? I giovani scappano in citt\xE0.",en:"And who? Young people run off to the city."},{k:"build",it:"Non tutti. Karim cerca un secondo lavoro.",en:"Not all. Karim is looking for a second job."},{k:"l",it:"Karim? Ma sa fare il caff\xE8?",en:"Karim? But can he make coffee?"},{k:"gap",it:"Lo impara, purch\xE9 tu abbia pazienza.",gap:"Lo impara, ___ tu abbia pazienza.",opt:["purch\xE9","perch\xE9 non","sebbene"],en:"He will learn, provided that you are patient."},{k:"s",it:"Pazienza? Io?",en:"Patience? Me?"},{k:"pick",it:"Appunto. Sar\xE0 una prova per tutti e due.",en:"Exactly. It will be a test for both of you.",no:["Appunto. Sar\xE0 un punto di pane.","Appunto. La prova \xE8 chiusa."]},{k:"s",it:"Lui il mattino, io il pomeriggio.",en:"Him in the morning, me in the afternoon."},{k:"build",it:"Cos\xEC finalmente dormi fino alle otto.",en:"So you finally sleep until eight."},{k:"s",it:"Alle otto! Un sogno.",en:"Eight! A dream."},{k:"gap",it:"E il bar resterebbe tuo.",gap:"E il bar ___ tuo.",opt:["resterebbe","restasse","\xE8 restata"],en:"And the bar would stay yours."},{k:"s",it:"Chiama Karim. Prima che cambi idea.",en:"Call Karim. Before I change my mind."},{k:"pick",it:"E alla catena cosa rispondi?",en:"And what do you answer the chain?",no:["E alla collana cosa mangi?","E la catena chi \xE8?"]},{k:"s",it:"Che il caff\xE8 buono non si vende!",en:"That good coffee is not for sale!"}],check:[["Beppe has worked there for 42 years.",!0],["He decides to sell to the chain.",!1],["Karim could work in the mornings.",!0]]},{id:"b2-marco",level:"B2",who:"marco",it:"La promozione",en:"The promotion",turns:[{k:"s",it:"Entra e chiudi la porta.",en:"Come in and close the door."},{k:"pick",it:"Ho combinato qualcosa?",en:"Have I done something wrong?",no:["Ho cucinato qualcosa?","Ho chiuso qualcuno?"]},{k:"s",it:"Al contrario. Cerco un responsabile.",en:"On the contrary. I am looking for a supervisor."},{k:"build",it:"Per il turno del mattino?",en:"For the morning shift?"},{k:"s",it:"Esatto. E ho pensato a te.",en:"Exactly. And I thought of you."},{k:"gap",it:"Non so cosa dire. Mi cogli di sorpresa.",gap:"Non so cosa ___. Mi cogli di sorpresa.",opt:["dire","dico","detto"],en:"I don\u2019t know what to say. You take me by surprise."},{k:"l",it:"Sei preciso e gli altri ti ascoltano.",en:"You are precise and the others listen to you."},{k:"pick",it:"Per\xF2 il mio italiano non \xE8 perfetto.",en:"But my Italian isn\u2019t perfect.",no:["Per\xF2 il mio panino non \xE8 perfetto.","Per\xF2 gli altri sono precisi me."]},{k:"s",it:"Nemmeno il mio!",en:"Neither is mine!"},{k:"build",it:"Che responsabilit\xE0 avrei?",en:"What responsibilities would I have?"},{k:"s",it:"Turni, consegne e qualche telefonata.",en:"Shifts, deliveries and a few phone calls."},{k:"gap",it:"Le telefonate mi mettono un po\u2019 d\u2019ansia.",gap:"Le telefonate mi ___ un po\u2019 d\u2019ansia.",opt:["mettono","mettano","metto"],en:"Phone calls make me a bit anxious."},{k:"s",it:"Le prime settimane le facciamo insieme.",en:"We will make them together for the first weeks."},{k:"pick",it:"E lo stipendio?",en:"And the salary?",no:["E lo stivale?","E lo specchio?"]},{k:"s",it:"Diretto. Mi piace. Duecento euro in pi\xF9.",en:"Direct. I like it. Two hundred euros more."},{k:"build",it:"Speravo in qualcosa di pi\xF9.",en:"I was hoping for something more."},{k:"l",it:"Dopo sei mesi ne riparliamo.",en:"We will talk about it again after six months."},{k:"gap",it:"Mi piacerebbe averlo per iscritto.",gap:"Mi ___ averlo per iscritto.",opt:["piacerebbe","piacesse","piacevo"],en:"I would like to have it in writing."},{k:"s",it:"Sembri il signor Rossi!",en:"You sound like Mr Rossi!"},{k:"pick",it:"\xC8 lui che me l\u2019ha insegnato.",en:"He is the one who taught me.",no:["\xC8 lui che me l\u2019ha cucinato.","Lui \xE8 insegnato da me."]},{k:"s",it:"E va bene. Lo scriviamo.",en:"All right then. We will write it down."},{k:"build",it:"Quando dovrei cominciare?",en:"When should I start?"},{k:"s",it:"Luned\xEC. Hai il fine settimana per pensarci.",en:"Monday. You have the weekend to think about it."},{k:"gap",it:"Non serve. Accetto volentieri.",gap:"Non serve. ___ volentieri.",opt:["Accetto","Accetta","Accettavo"],en:"No need. I gladly accept."},{k:"s",it:"Sapevo di aver scelto bene.",en:"I knew I had chosen well."},{k:"pick",it:"Cercher\xF2 di non deluderti.",en:"I will try not to let you down.",no:["Cercher\xF2 di non dormirti.","Cercavo le chiavi del luned\xEC."]},{k:"s",it:"Non mi deluderai. E adesso al lavoro!",en:"You won\u2019t. And now, to work!"}],check:[["The job is on the night shift.",!1],["Marco offers \u20AC200 more.",!0],["You start on Monday.",!0]]},{id:"c1-pina",level:"C1",who:"pina",it:"Le parole che cambiano",en:"Words that change",turns:[{k:"s",it:"Ha notato come parlano i ragazzi?",en:"Have you noticed how young people talk?"},{k:"pick",it:"Usano molte parole inglesi.",en:"They use many English words.",no:["Usano molti cavalli inglesi.","Parlano dentro le scarpe."]},{k:"s",it:"Troppe! \u201CTi mando il link nella chat.\u201D",en:"Too many! \u201CTi mando il link nella chat.\u201D"},{k:"build",it:"Per\xF2 ci capiamo lo stesso.",en:"But we understand each other all the same."},{k:"s",it:"Capirsi non basta. Conta la bellezza.",en:"Understanding is not enough. Beauty matters."},{k:"gap",it:"Mi pare che ogni lingua cambi nel tempo.",gap:"Mi pare che ogni lingua ___ nel tempo.",opt:["cambi","cambia","cambiare"],en:"It seems to me that every language changes over time."},{k:"l",it:"Certo. Nemmeno Dante parlava come me.",en:"Of course. Not even Dante spoke like me."},{k:"pick",it:"E Lei non parla come Sua nonna.",en:"And you don\u2019t speak like your grandmother.",no:["E Lei non mangia come una chat.","E Dante era Sua nonna."]},{k:"s",it:"Mia nonna parlava solo dialetto.",en:"My grandmother spoke only dialect."},{k:"build",it:"E a Lei dispiace averlo perso?",en:"And are you sorry you lost it?"},{k:"s",it:"Pi\xF9 di quanto immagini.",en:"More than you imagine."},{k:"gap",it:"Allora il problema non \xE8 l\u2019inglese, bens\xEC ci\xF2 che dimentichiamo.",gap:"Allora il problema non \xE8 l\u2019inglese, ___ ci\xF2 che dimentichiamo.",opt:["bens\xEC","bench\xE9","affinch\xE9"],en:"So the problem is not English, but what we forget."},{k:"s",it:"Ecco una frase degna di un tema!",en:"There is a sentence worthy of an essay!"},{k:"pick",it:"Merito della mia insegnante.",en:"Credit to my teacher.",no:["Merito del mio insetto.","Colpa della mia tema."]},{k:"s",it:"Adulatore! Mi dica una parola che ama.",en:"Flatterer! Tell me a word you love."},{k:"build",it:"\u201CMagari\u201D. Non si traduce mai bene.",en:"\u201CMagari\u201D. It never translates well."},{k:"l",it:"Dentro c\u2019\xE8 un desiderio e un dubbio.",en:"There is a wish and a doubt in it."},{k:"gap",it:"Proprio cos\xEC. Vale pi\xF9 di quanto sembri.",gap:"Proprio cos\xEC. Vale pi\xF9 di ___ sembri.",opt:["quanto","quale","come che"],en:"Exactly. It is worth more than it seems."},{k:"s",it:"E una che non sopporta?",en:"And one you can\u2019t stand?"},{k:"pick",it:"\u201CComunque\u201D, quando apre ogni frase.",en:"\u201CComunque\u201D, when it opens every sentence.",no:["\u201CTavolo\u201D, quando dorme.","\u201COgni\u201D, quando \xE8 comunque."]},{k:"s",it:"Anch\u2019io! La cancellavo in rosso.",en:"Me too! I used to cross it out in red."},{k:"build",it:"Lei correggeva anche i silenzi!",en:"You used to correct even silences!"},{k:"s",it:"I silenzi sono le frasi migliori.",en:"Silences are the best sentences."},{k:"gap",it:"Se tutti la pensassero cos\xEC, ci sarebbe pi\xF9 pace.",gap:"Se tutti la ___ cos\xEC, ci sarebbe pi\xF9 pace.",opt:["pensassero","pensano","penseranno"],en:"If everyone thought so, there would be more peace."},{k:"s",it:"E io avrei meno compiti da correggere!",en:"And I would have less homework to correct!"},{k:"pick",it:"Ammetta che Le manca la scuola.",en:"Admit that you miss school.",no:["Ammetta che Le manca la scala.","Ammetta che la scuola La mangia."]},{k:"s",it:"Ogni santo giorno, caro mio.",en:"Every single day, my dear."}],check:[["Pina\u2019s grandmother spoke only dialect.",!0],["You love the word \u201Ccomunque\u201D.",!1],["Pina misses the school.",!0]]},{id:"c1-rita",level:"C1",who:"rita",it:"L\u2019ultima corsa",en:"The last ride",turns:[{k:"s",it:"Ultima corsa. Siamo solo noi due.",en:"Last ride. It is just the two of us."},{k:"pick",it:"Le dispiace se mi siedo davanti?",en:"Do you mind if I sit in front?",no:["Le dispiace se mi siedo ieri?","La corsa ha due sedie?"]},{k:"s",it:"Anzi, mi fa compagnia.",en:"On the contrary, you keep me company."},{k:"build",it:"Chiss\xE0 quante storie avr\xE0 sentito.",en:"Who knows how many stories you must have heard."},{k:"s",it:"L\u2019autobus \xE8 un confessionale con le ruote.",en:"The bus is a confessional on wheels."},{k:"gap",it:"La gente si confida come se La conoscesse da sempre.",gap:"La gente si confida ___ La conoscesse da sempre.",opt:["come se","anche se","appena"],en:"People confide in you as if they had always known you."},{k:"l",it:"Perch\xE9 sanno che poi scendono.",en:"Because they know they will get off afterwards."},{k:"pick",it:"Qual \xE8 la storia che non dimentica?",en:"Which story do you not forget?",no:["Qual \xE8 la ruota che non dimentica?","Quando scende la storia?"]},{k:"s",it:"Un signore. Ogni sera, stesso posto.",en:"A gentleman. Every evening, same seat."},{k:"build",it:"Tornava dal lavoro?",en:"Was he coming back from work?"},{k:"s",it:"No. Andava avanti e indietro.",en:"No. He went back and forth."},{k:"gap",it:"Come mai? Non aveva dove andare?",gap:"Come mai? Non aveva dove ___?",opt:["andare","andato","andasse"],en:"Why? Did he have nowhere to go?"},{k:"s",it:"Aveva conosciuto sua moglie su questa linea.",en:"He had met his wife on this line."},{k:"pick",it:"E lei non c\u2019era pi\xF9.",en:"And she was no longer there.",no:["E lei c\u2019era sempre dopo.","E la linea era sposata."]},{k:"l",it:"Le teneva il posto con il cappello.",en:"He kept her seat with his hat."},{k:"build",it:"Mi vengono i brividi.",en:"It gives me goosebumps."},{k:"s",it:"Un giorno non \xE8 pi\xF9 salito.",en:"One day he didn\u2019t get on any more."},{k:"gap",it:"E Lei ha continuato a guardare quel posto.",gap:"E Lei ha ___ a guardare quel posto.",opt:["continuato","continuata","continui"],en:"And you kept looking at that seat."},{k:"s",it:"Lo guardo ancora.",en:"I still look at it."},{k:"pick",it:"Ora vogliono tagliare questa corsa, vero?",en:"Now they want to cut this ride, right?",no:["Ora vogliono tagliare questa torta, vero?","Ora vuole il posto tagliato?"]},{k:"s",it:"Dicono che non conviene.",en:"They say it doesn\u2019t pay."},{k:"build",it:"Certe cose non si misurano in biglietti.",en:"Some things are not measured in tickets."},{k:"s",it:"Lo dica al Comune!",en:"Tell the town council!"},{k:"gap",it:"Se raccogliessimo delle firme, forse ci ascolterebbero.",gap:"Se raccogliessimo delle firme, forse ci ___.",opt:["ascolterebbero","ascoltassero","ascoltarono"],en:"If we collected signatures, maybe they would listen to us."},{k:"s",it:"La prima \xE8 la mia.",en:"The first is mine."},{k:"pick",it:"E la seconda \xE8 la mia.",en:"And the second is mine.",no:["E la seconda \xE8 di luned\xEC.","E la firma \xE8 seduta."]},{k:"s",it:"Siamo arrivati. Buonanotte, e grazie.",en:"We have arrived. Good night, and thank you."}],check:[["The man kept a seat with his hat.",!0],["The last ride is very profitable.",!1],["They decide to collect signatures.",!0]]},{id:"c1-karim",level:"C1",who:"karim",it:"Sentirsi a casa",en:"Feeling at home",turns:[{k:"s",it:"Ieri mi hanno chiesto di dove sono.",en:"Yesterday they asked me where I am from."},{k:"pick",it:"E tu che cosa hai risposto?",en:"And what did you answer?",no:["E tu che cosa hai piovuto?","E dove sono ieri?"]},{k:"s",it:"\u201CDi qui.\u201D E loro: \u201CNo, davvero?\u201D",en:"\u201CFrom here.\u201D And they: \u201CNo, really?\u201D"},{k:"build",it:"Che fastidio, quella domanda!",en:"How annoying, that question!"},{k:"s",it:"Non \xE8 cattiveria. \xC8 curiosit\xE0.",en:"It is not malice. It is curiosity."},{k:"gap",it:"Sar\xE0, ma alla lunga stanca.",gap:"Sar\xE0, ma alla lunga ___.",opt:["stanca","stanchi","stancare"],en:"Maybe, but in the long run it is tiring."},{k:"l",it:"\xC8 come se dovessi sempre spiegarmi.",en:"It is as if I always had to explain myself."},{k:"pick",it:"A un italiano non lo chiederebbero.",en:"They wouldn\u2019t ask an Italian.",no:["A un gelato non lo chiederebbero.","Un italiano \xE8 una domanda."]},{k:"s",it:"Dipende. A Marco chiedono di Napoli!",en:"It depends. They ask Marco about Naples!"},{k:"build",it:"Allora siamo tutti un po\u2019 stranieri.",en:"So we are all a bit foreign."},{k:"s",it:"Forse s\xEC. Tu quando ti senti a casa?",en:"Maybe so. When do you feel at home?"},{k:"gap",it:"Quando qualcuno mi prende in giro senza che io mi offenda.",gap:"Quando qualcuno mi prende in giro senza ___ io mi offenda.",opt:["che","di","per"],en:"When someone teases me without my taking offence."},{k:"s",it:"Bella definizione!",en:"Nice definition!"},{k:"pick",it:"E tu?",en:"And you?",no:["E ieri?","E quanto?"]},{k:"s",it:"Quando sogno in italiano.",en:"When I dream in Italian."},{k:"build",it:"Ti capita spesso?",en:"Does it happen to you often?"},{k:"l",it:"Sempre di pi\xF9. Con gli stessi errori!",en:"More and more. With the same mistakes!"},{k:"gap",it:"Almeno sei coerente!",gap:"Almeno sei ___!",opt:["coerente","coerenti","coerentemente"],en:"At least you are consistent!"},{k:"s",it:"Mia madre dice che parlo la nostra lingua con l\u2019accento.",en:"My mother says I speak our language with an accent."},{k:"pick",it:"E ci stai male?",en:"And does that hurt you?",no:["E ti pettina?","E l\u2019accento cucina?"]},{k:"s",it:"Un po\u2019. Come se avessi perso qualcosa.",en:"A little. As if I had lost something."},{k:"build",it:"Magari non l\u2019hai persa, l\u2019hai allargata.",en:"Maybe you haven\u2019t lost it, you have widened it."},{k:"s",it:"Da quando sei cos\xEC saggio?",en:"Since when are you so wise?"},{k:"gap",it:"Da quando frequento il bar di Beppe.",gap:"Da quando ___ il bar di Beppe.",opt:["frequento","frequentavo","frequenterei"],en:"Since I have been going to Beppe\u2019s bar."},{k:"s",it:"Allora offri tu!",en:"Then you are paying!"},{k:"pick",it:"Lo sapevo che finiva cos\xEC.",en:"I knew it would end like this.",no:["Lo sapevo che finiva il gatto.","Lo so che \xE8 finito domani."]},{k:"s",it:"Vedi? Ti prendo in giro. Sei a casa.",en:"See? I am teasing you. You are at home."}],check:[["Karim thinks the question is malicious.",!1],["Karim dreams in Italian.",!0],["His mother notices an accent.",!0]]},{id:"c1-micio",level:"C1",who:"micio",it:"Lezione di un gatto",en:"Lesson from a cat",turns:[{k:"s",it:"Umano, siediti. Ti osservo da tempo.",en:"Human, sit down. I have been watching you for a while."},{k:"pick",it:"E che cosa hai notato?",en:"And what have you noticed?",no:["E che cosa hai cucinato?","E il tempo dove siede?"]},{k:"s",it:"Corri. Sempre. Dietro a cosa?",en:"You run. Always. After what?"},{k:"build",it:"Dietro alle scadenze, suppongo.",en:"After deadlines, I suppose."},{k:"s",it:"Si mangiano?",en:"Can you eat them?"},{k:"gap",it:"No, semmai sono loro che mangiano me.",gap:"No, ___ sono loro che mangiano me.",opt:["semmai","sebbene","affinch\xE9"],en:"No, if anything they eat me."},{k:"l",it:"Io inseguo solo ci\xF2 che posso prendere.",en:"I only chase what I can catch."},{k:"pick",it:"Eppure quel topo ti \xE8 scappato.",en:"And yet that mouse got away from you.",no:["Eppure quel tappo ti \xE8 sposato.","Eppure il topo ti insegue."]},{k:"s",it:"L\u2019ho lasciato andare. Per eleganza.",en:"I let him go. Out of elegance."},{k:"build",it:"Come no! Eri furioso.",en:"Oh sure! You were furious."},{k:"s",it:"Un gatto non \xE8 furioso. \xC8 deluso.",en:"A cat is not furious. He is disappointed."},{k:"gap",it:"Dimmi, come fai a non preoccuparti mai?",gap:"Dimmi, come fai a non ___ mai?",opt:["preoccuparti","preoccupi","preoccupato"],en:"Tell me, how do you manage never to worry?"},{k:"s",it:"Dormo sedici ore. Aiuta.",en:"I sleep sixteen hours. It helps."},{k:"pick",it:"Se dormissi sedici ore, mi licenzierebbero.",en:"If I slept sixteen hours, they would fire me.",no:["Se dormissi sedici ore, mi pioverebbero.","Se licenzio, dormirei il capo."]},{k:"l",it:"Ecco il tuo errore: hai un padrone.",en:"There is your mistake: you have a master."},{k:"build",it:"Anche tu ce l\u2019hai: Pina.",en:"You have one too: Pina."},{k:"s",it:"Pina? Lei apre le scatolette. \xC8 personale di servizio.",en:"Pina? She opens the tins. She is staff."},{k:"gap",it:"Guai se ti sentisse!",gap:"Guai se ti ___!",opt:["sentisse","sente che","sentir\xE0"],en:"You would be in trouble if she heard you!"},{k:"s",it:"Non dirglielo. \xC8 sensibile.",en:"Don\u2019t tell her. She is sensitive."},{k:"pick",it:"In fondo le vuoi bene.",en:"Deep down you love her.",no:["In fondo le vuoi pane.","In fondo al mare c\u2019\xE8 lei."]},{k:"s",it:"Diciamo che la tollero con affetto.",en:"Let us say I tolerate her with affection."},{k:"build",it:"Quando era malata, non ti sei mosso dal letto.",en:"When she was ill, you didn\u2019t move from the bed."},{k:"s",it:"Era caldo. Pura coincidenza.",en:"It was warm. Pure coincidence."},{k:"gap",it:"Sei pi\xF9 tenero di quanto tu voglia ammettere.",gap:"Sei pi\xF9 tenero di quanto tu ___ ammettere.",opt:["voglia","vuoi","volere"],en:"You are more tender than you want to admit."},{k:"s",it:"Questa conversazione \xE8 finita.",en:"This conversation is over."},{k:"pick",it:"E la lezione qual era?",en:"And what was the lesson?",no:["E la lezione quanto pesa?","E il gatto era luned\xEC?"]},{k:"s",it:"Siediti al sole. Il resto scappa da solo.",en:"Sit in the sun. The rest runs away by itself."}],check:[["Micio sleeps sixteen hours.",!0],["Micio admits he was furious.",!1],["Micio stayed with Pina when she was ill.",!0]]},{id:"c2-pina",level:"C2",who:"pina",it:"Tra il dire e il fare",en:"Between saying and doing",turns:[{k:"s",it:"Oggi niente grammatica. Oggi proverbi.",en:"No grammar today. Proverbs today."},{k:"pick",it:"Finalmente si fa sul serio.",en:"At last we are getting serious.",no:["Finalmente si fa sul tavolo.","Finalmente il serio si fa."]},{k:"s",it:"\u201CChi va piano va sano e va lontano.\u201D Concorda?",en:"\u201CSlow and steady wins the race.\u201D Do you agree?"},{k:"build",it:"Dipende da chi ti insegue.",en:"It depends on who is chasing you."},{k:"s",it:"Ah! Lei ha l\u2019ironia di chi osserva.",en:"Ah! You have the irony of someone who observes."},{k:"gap",it:"Diciamo che non prendo i proverbi per oro colato.",gap:"Diciamo che non prendo i proverbi per oro ___.",opt:["colato","colata","colare"],en:"Let us say I don\u2019t take proverbs as gospel."},{k:"l",it:"Fa bene. Spesso si contraddicono.",en:"You are right. They often contradict each other."},{k:"pick",it:"\u201CChi dorme non piglia pesci\u201D, ma \u201Cla notte porta consiglio\u201D.",en:"\u201CYou snooze, you lose\u201D, but \u201Csleep on it\u201D.",no:["\u201CChi dorme piglia Pepe\u201D, ma \u201Cla notte \xE8 un pesce\u201D.","\u201CChi pesca dorme\u201D, quindi mangia."]},{k:"s",it:"Appunto. La saggezza popolare \xE8 furba.",en:"Exactly. Popular wisdom is sly."},{k:"build",it:"Ha sempre ragione a posteriori.",en:"It is always right after the fact."},{k:"s",it:"Come certi mariti.",en:"Like certain husbands."},{k:"gap",it:"Non mi dica che il Suo era cos\xEC!",gap:"Non mi dica che il Suo era ___!",opt:["cos\xEC","quale","molto che"],en:"Don\u2019t tell me yours was like that!"},{k:"s",it:"Buonanima! \u201CTe l\u2019avevo detto\u201D era il suo motto.",en:"God rest him! \u201CI told you so\u201D was his motto."},{k:"pick",it:"E Lei come ribatteva?",en:"And how did you answer back?",no:["E Lei come stirava?","E il motto quanto costava?"]},{k:"l",it:"Tacevo. Il silenzio lo mandava in bestia.",en:"I kept quiet. Silence drove him mad."},{k:"build",it:"Un\u2019arma raffinatissima.",en:"A most refined weapon."},{k:"s",it:"L\u2019unica che non fa rumore.",en:"The only one that makes no noise."},{k:"gap",it:"Quand\u2019anche avesse avuto torto, non glielo diceva?",gap:"___ avesse avuto torto, non glielo diceva?",opt:["Quand\u2019anche","Purch\xE9","Affinch\xE9"],en:"Even if he was wrong, you didn\u2019t tell him?"},{k:"s",it:"Glielo facevo trovare corretto in rosso.",en:"I let him find it corrected in red."},{k:"pick",it:"Non oso immaginare le lettere d\u2019amore.",en:"I dare not imagine the love letters.",no:["Non oso immaginare le lettere del gas.","Non oso cucinare l\u2019alfabeto."]},{k:"s",it:"Quattro errori nella prima. L\u2019ho sposato lo stesso.",en:"Four mistakes in the first one. I married him anyway."},{k:"build",it:"Questo s\xEC che \xE8 amore.",en:"Now that is love."},{k:"s",it:"\xC8 che il quinto era un congiuntivo perfetto.",en:"It is just that there was also a perfect subjunctive."},{k:"gap",it:"Ci si innamora per molto meno.",gap:"Ci si innamora per molto ___.",opt:["meno","minore","poco"],en:"People fall in love for much less."},{k:"s",it:"E Lei, a che punto \xE8 con la lingua?",en:"And you, how far are you with the language?"},{k:"pick",it:"A volte mi pare di averla in pugno, poi mi sfugge.",en:"Sometimes I feel I have mastered it, then it escapes me.",no:["A volte mi pare di averla in forno, poi mi brucia.","A volte la lingua \xE8 un pugno di pane."]},{k:"s",it:"Benvenuto. \xC8 cos\xEC anche per noi.",en:"Welcome. It is like that for us too."}],check:[["Pina\u2019s husband used to say \u201CI told you so\u201D.",!0],["Pina answered him by shouting.",!1],["His first love letter had mistakes.",!0]]},{id:"c2-beppe",level:"C2",who:"beppe",it:"Il paese di una volta",en:"The village as it used to be",turns:[{k:"s",it:"Vedi quella saracinesca? Era il fornaio.",en:"See that shutter? It was the baker\u2019s."},{k:"pick",it:"Da quanto \xE8 chiusa?",en:"How long has it been closed?",no:["Da quanto \xE8 cotta?","Quanto pesa la chiusura?"]},{k:"s",it:"Da vent\u2019anni. Eppure sento ancora il profumo.",en:"For twenty years. And yet I still smell it."},{k:"build",it:"La memoria ha buon naso.",en:"Memory has a good nose."},{k:"s",it:"E poco giudizio. Abbellisce tutto.",en:"And little judgement. It makes everything prettier."},{k:"gap",it:"Quindi non rimpiangi davvero quei tempi?",gap:"Quindi non ___ davvero quei tempi?",opt:["rimpiangi","rimpianga","rimpiangere"],en:"So you don\u2019t really regret those days?"},{k:"l",it:"Rimpiango i miei vent\u2019anni, non la miseria.",en:"I miss being twenty, not the poverty."},{k:"pick",it:"\xC8 una distinzione che pochi fanno.",en:"It is a distinction few people make.",no:["\xC8 una distinzione che pochi mangiano.","\xC8 una miseria che ha vent\u2019anni."]},{k:"s",it:"Perch\xE9 costa ammetterlo.",en:"Because admitting it is costly."},{k:"build",it:"Qui dentro, per\xF2, il tempo si \xE8 fermato.",en:"In here, though, time has stopped."},{k:"s",it:"Si \xE8 solo seduto. Prende un caff\xE8 anche lui.",en:"It has only sat down. It is having a coffee too."},{k:"gap",it:"Parli come un libro stampato.",gap:"Parli come un libro ___.",opt:["stampato","stampata","stampare"],en:"You talk like a book."},{k:"s",it:"\xC8 che ho ascoltato tanto. Il banco insegna.",en:"It is that I have listened a lot. The counter teaches you."},{k:"pick",it:"Che cosa ti ha insegnato di pi\xF9?",en:"What did it teach you most?",no:["Che cosa ti ha stirato di pi\xF9?","Chi ha insegnato al caff\xE8?"]},{k:"l",it:"Che nessuno viene al bar per il caff\xE8.",en:"That nobody comes to the bar for the coffee."},{k:"build",it:"E per che cosa, allora?",en:"And what for, then?"},{k:"s",it:"Per essere visto. Per sapere di esserci.",en:"To be seen. To know they exist."},{k:"gap",it:"Un tempo bastava affacciarsi alla finestra.",gap:"Un tempo bastava ___ alla finestra.",opt:["affacciarsi","affacciato","si affaccia"],en:"Once it was enough to look out of the window."},{k:"s",it:"Adesso ci si affaccia a uno schermo.",en:"Now we look out at a screen."},{k:"pick",it:"Non sar\xE0 mica tutta colpa del telefono!",en:"It can\u2019t all be the phone\u2019s fault!",no:["Non sar\xE0 mica tutta colpa del formaggio!","Il telefono non \xE8 mica il fornaio!"]},{k:"s",it:"No. Il telefono \xE8 l\u2019alibi.",en:"No. The phone is the alibi."},{k:"build",it:"E il colpevole chi sarebbe?",en:"And who would the guilty one be?"},{k:"s",it:"La fretta. Ci ha convinti che ascoltare \xE8 tempo perso.",en:"Haste. It has convinced us that listening is a waste of time."},{k:"gap",it:"Se non altro, noi due stiamo perdendo un bel pomeriggio.",gap:"Se non altro, noi due stiamo ___ un bel pomeriggio.",opt:["perdendo","perduto","perdere"],en:"If nothing else, the two of us are wasting a fine afternoon."},{k:"s",it:"Il migliore della settimana.",en:"The best of the week."},{k:"pick",it:"Un altro caff\xE8, prima che chiuda anche tu?",en:"Another coffee, before you close too?",no:["Un altro fornaio, prima che piova anche tu?","Un altro pomeriggio, ma senza zucchero?"]},{k:"s",it:"Io non chiudo. Al massimo, socchiudo.",en:"I don\u2019t close. At most, I leave the door ajar."}],check:[["The baker\u2019s closed twenty years ago.",!0],["Beppe misses the poverty.",!1],["Beppe says people come mainly for coffee.",!1]]},{id:"c2-rossi",level:"C2",who:"rossi",it:"L\u2019arte di trattare",en:"The art of negotiating",turns:[{k:"s",it:"Ho riflettuto sulla Sua proposta.",en:"I have thought about your proposal."},{k:"pick",it:"E dal Suo tono deduco che non La convince.",en:"And from your tone I gather it doesn\u2019t convince you.",no:["E dal Suo tonno deduco la cena.","E il Suo tono abita qui?"]},{k:"s",it:"Diciamo che la trovo\u2026 audace.",en:"Let us say I find it\u2026 bold."},{k:"build",it:"\xC8 un modo elegante per dire di no.",en:"It is an elegant way of saying no."},{k:"s",it:"\xC8 un modo elegante per dire \u201Cnon ancora\u201D.",en:"It is an elegant way of saying \u201Cnot yet\u201D."},{k:"gap",it:"Allora scopriamo le carte, se non Le dispiace.",gap:"Allora scopriamo le carte, se non Le ___.",opt:["dispiace","dispiaccia","dispiacesse"],en:"Then let us put our cards on the table, if you don\u2019t mind."},{k:"l",it:"Prego. Ma le mie restano in tasca.",en:"Please do. But mine stay in my pocket."},{k:"pick",it:"Comprare casa Sua a quel prezzo \xE8 un azzardo.",en:"Buying your house at that price is a gamble.",no:["Comprare casa Sua a quel pranzo \xE8 un azzurro.","Vendere il prezzo \xE8 una casa."]},{k:"s",it:"La posizione \xE8 impareggiabile.",en:"The location is unrivalled."},{k:"build",it:"E il tetto \xE8 da rifare.",en:"And the roof needs redoing."},{k:"s",it:"Un dettaglio.",en:"A detail."},{k:"gap",it:"Un dettaglio da ventimila euro, a occhio e croce.",gap:"Un dettaglio da ventimila euro, ___.",opt:["a occhio e croce","a testa e croce","a occhio nudo"],en:"A detail of twenty thousand euros, roughly."},{k:"s",it:"Vedo che ha fatto i compiti.",en:"I see you have done your homework."},{k:"pick",it:"Ho avuto un maestro esigente: Lei.",en:"I had a demanding teacher: you.",no:["Ho avuto un maestro di tetti: Lei.","I compiti hanno fatto me."]},{k:"l",it:"Touch\xE9. Potrei venirLe incontro.",en:"Touch\xE9. I could meet you halfway."},{k:"build",it:"Di quanto, se posso permettermi?",en:"By how much, if I may ask?"},{k:"s",it:"Diecimila. E mi piange il cuore.",en:"Ten thousand. And my heart weeps."},{k:"gap",it:"Non vorrei vederLa in lacrime. Facciamo quindici.",gap:"Non ___ vederLa in lacrime. Facciamo quindici.",opt:["vorrei","voglia","vorr\xF2"],en:"I wouldn\u2019t want to see you in tears. Let us say fifteen."},{k:"s",it:"Lei mi prende per la gola.",en:"You are holding a knife to my throat."},{k:"pick",it:"La prendo in parola, semmai.",en:"I am taking you at your word, if anything.",no:["La prendo in padella, semmai.","Lo prendo, il collo, domani."]},{k:"s",it:"Dodici, e Le lascio i mobili.",en:"Twelve, and I leave you the furniture."},{k:"build",it:"Compreso quell\u2019armadio orrendo?",en:"Including that awful wardrobe?"},{k:"s",it:"\xC8 di mia suocera. Consideri un favore reciproco.",en:"It is my mother-in-law\u2019s. Consider it a mutual favour."},{k:"gap",it:"Affare fatto, purch\xE9 l\u2019armadio resti Suo.",gap:"Affare fatto, ___ l\u2019armadio resti Suo.",opt:["purch\xE9","nonostante","finch\xE9 non"],en:"Deal, provided that the wardrobe stays yours."},{k:"s",it:"Sapevo che c\u2019era una clausola nascosta.",en:"I knew there was a hidden clause."},{k:"pick",it:"Ho imparato a leggere tra le righe.",en:"I have learned to read between the lines.",no:["Ho imparato a dormire tra le righe.","Le righe leggono la clausola."]},{k:"s",it:"E io a vendere tra le lacrime. Qua la mano!",en:"And I to sell through tears. Let us shake hands!"}],check:[["The roof needs repairing.",!0],["The final discount is fifteen thousand.",!1],["You refuse the wardrobe.",!0]]},{id:"c2-pepe",level:"C2",who:"pepe",it:"Elogio della pigrizia",en:"In praise of laziness",turns:[{k:"s",it:"Mi hanno dato del pigro. Di nuovo.",en:"They called me lazy. Again."},{k:"pick",it:"E la cosa ti offende?",en:"And does that offend you?",no:["E la cosa ti pettina?","E chi l\u2019ha dato, il pigro?"]},{k:"s",it:"Mi lusinga. Ma \xE8 impreciso.",en:"It flatters me. But it is inaccurate."},{k:"build",it:"E quale sarebbe il termine esatto?",en:"And what would the exact term be?"},{k:"s",it:"Contemplativo.",en:"Contemplative."},{k:"gap",it:"Non \xE8 che stai cercando un alibi?",gap:"Non \xE8 che ___ cercando un alibi?",opt:["stai","stare","stato"],en:"You aren\u2019t looking for an alibi, are you?"},{k:"l",it:"L\u2019alibi serve a chi si sente in colpa.",en:"An alibi is for those who feel guilty."},{k:"pick",it:"E tu non ne provi neanche un po\u2019?",en:"And you don\u2019t feel any at all?",no:["E tu non ne cucini neanche un po\u2019?","E la colpa prova te?"]},{k:"s",it:"Solo quando Nina mi guarda in silenzio.",en:"Only when Nina looks at me in silence."},{k:"build",it:"Allora un cuore ce l\u2019hai.",en:"So you do have a heart."},{k:"s",it:"S\xEC, ma riposa anche lui.",en:"Yes, but it is resting too."},{k:"gap",it:"Se tutti facessero come te, il mondo si fermerebbe.",gap:"Se tutti ___ come te, il mondo si fermerebbe.",opt:["facessero","fanno","faranno"],en:"If everybody did as you do, the world would stop."},{k:"s",it:"E chi ti dice che sarebbe un male?",en:"And who says that would be a bad thing?"},{k:"pick",it:"I pomodori non si raccolgono da soli.",en:"Tomatoes don\u2019t pick themselves.",no:["I pomodori non si sposano da soli.","Da soli non ci sono i mondi."]},{k:"l",it:"Cadono, per\xF2. Con grande naturalezza.",en:"They do fall, though. Very naturally."},{k:"build",it:"Hai una risposta per tutto.",en:"You have an answer for everything."},{k:"s",it:"Ho avuto tempo per pensarci.",en:"I have had time to think about it."},{k:"gap",it:"Eppure ieri, quando nessuno guardava, hai spinto il carro.",gap:"Eppure ieri, ___ nessuno guardava, hai spinto il carro.",opt:["quando","qualora","bench\xE9"],en:"And yet yesterday, when nobody was looking, you pushed the cart."},{k:"s",it:"Menzogne. Chi te l\u2019ha detto?",en:"Lies. Who told you?"},{k:"pick",it:"Nina ha trovato le tue impronte.",en:"Nina found your hoofprints.",no:["Nina ha trovato le tue improvvisate.","Nina ha le impronte di pane."]},{k:"s",it:"Era in salita. Mi faceva pena.",en:"It was uphill. I felt sorry for it."},{k:"build",it:"Quindi lavori, ma di nascosto.",en:"So you work, but in secret."},{k:"s",it:"Se si venisse a sapere, sarebbe la fine.",en:"If word got out, it would be the end."},{k:"gap",it:"Il tuo segreto \xE8 al sicuro, a patto che tu mi dia una carota.",gap:"Il tuo segreto \xE8 al sicuro, a ___ che tu mi dia una carota.",opt:["patto","parte","prezzo"],en:"Your secret is safe, on condition that you give me a carrot."},{k:"s",it:"Ricatto! Hai imparato in fretta.",en:"Blackmail! You have learned fast."},{k:"pick",it:"Ho avuto un ottimo maestro di pigrizia.",en:"I had an excellent teacher of laziness.",no:["Ho avuto un ottimo carro di pigrizia.","Il maestro ha avuto me luned\xEC."]},{k:"s",it:"Allora sdraiati. La lezione comincia adesso.",en:"Then lie down. The lesson starts now."}],check:[["Pepe prefers the word \u201Ccontemplative\u201D.",!0],["Pepe never works at all.",!1],["Nina found his hoofprints.",!0]]}];{let m=function(){f||(f=!0,d.src=_,d.play().catch(()=>{f=!1}))},p=function(){l++;try{d.pause(),speechSynthesis.cancel()}catch{}c&&(c.talking=!1)},E=function(D,N,J){p();let ue=c=R.actor(D),Se=l,ze=!1,je=()=>{ze||Se!==l||(ze=!0,ue.talking=!1,J?.())};g(D).then(Lt=>{if(Se===l){if(!Lt[N]){S(D,N,je,ue);return}d.onended=je,d.onerror=()=>{Se===l&&S(D,N,je,ue)},d.onplaying=()=>{Se===l&&(ue.talking=!0)},d.src="data:audio/mpeg;base64,"+Lt[N],d.play().catch(()=>{Se===l&&S(D,N,je,ue)}),setTimeout(je,14e3)}})},S=function(D,N,J,ue){let Se=500+N.length*72/a[D].rate;ue.talking=!0;try{let ze=new SpeechSynthesisUtterance(N.replace("\u2026","")),je=a[D],Lt=speechSynthesis.getVoices().filter(Zn=>/^it/i.test(Zn.lang)),gi;for(let Zn of je.like)if(gi=Lt.find(Vo=>Zn.test(Vo.name)))break;let zo=gi||!je.plain;gi||=Lt.find(Zn=>r.test(Zn.name))||Lt[0],ze.lang="it-IT",ze.rate=je.rate,ze.pitch=zo?je.pitch:je.plain,gi&&(ze.voice=gi);let Rn=!1;ze.onstart=()=>Rn=!0,ze.onend=()=>setTimeout(J,Rn?0:Se),speechSynthesis.speak(ze),setTimeout(()=>{Rn||J()},Se),setTimeout(J,Se*2.2)}catch{setTimeout(J,Se)}},A=function(D){if(!(y&&!y.sound()))try{k||=new(window.AudioContext||webkitAudioContext),k.resume(),D.forEach(([N,J,ue])=>{let Se=k.createOscillator(),ze=k.createGain(),je=k.currentTime+N;Se.type="triangle",Se.frequency.value=J,ze.gain.setValueAtTime(0,je),ze.gain.linearRampToValueAtTime(.14,je+.015),ze.gain.exponentialRampToValueAtTime(1e-4,je+ue),Se.connect(ze).connect(k.destination),Se.start(je),Se.stop(je+ue)})}catch{}},v=function(D){e||(n("fly").innerHTML=Array.from({length:D},(N,J)=>`<i style="left:${Math.random()*100}%;top:${-20-Math.random()*90}px;background:${["#ffc93c","#ff4b5c","#2fb67c","#3b7ddd","#fff"][J%5]};--x:${Math.random()*80-40}px;animation-delay:${Math.random()*.3}s"></i>`).join(""),setTimeout(()=>n("fly").innerHTML="",2300))},xe=function(D,N){h=D,n("say").hidden=!1,n("say").querySelector("b").textContent=D,n("say").querySelector("small").textContent=N||"",V()},We=function(D,N,J,ue){xe(D,N);let Se=R.actor(F);Se.play(J||"talk"),E(F,D,()=>{Se.move==="talk"&&Se.play("idle"),ue?.()}),Y=0},z=function(){O="home",F="",p(),clearTimeout(de),n("say").hidden=n("back").hidden=n("bar").hidden=n("box").hidden=!0,n("photo").hidden=n("title").hidden=!1,n("title").textContent="My Italian family",document.body.classList.remove("long","playing"),n("log").hidden=!0,R.bust(!1);let D=N=>Bi.filter(J=>J.level===N&&ie[J.id]!==void 0).length;n("low").innerHTML=`<div class="tabs"><button data-tab="talks" class="${fe==="talks"?"on":""}">Long talks</button><button data-tab="people" class="${fe==="people"?"on":""}">People</button></div>`+(fe==="people"?`<p><b>Choose a person.</b> They talk to you in Italian.</p><div class="who">${Vu.map(q).join("")}</div>`:`<div class="levels">${nt.map(N=>`<button data-level="${N}" class="${N===Pe?"on":""}">${N}<small>${D(N)}/${Bi.filter(J=>J.level===N).length}</small></button>`).join("")}</div>${Bi.filter(N=>N.level===Pe).map(N=>`<button class="talk" data-long="${N.id}">${Me(N.who)}<span><b lang="it">${N.it}</b><small>${N.en}</small><small>${mn[N.who].n} \xB7 ${N.turns.length} lines${ie[N.id]!==void 0?` \xB7 <b>\u2713 ${ie[N.id]}%</b>`:""}</small></span></button>`).join("")}`),P(),scrollTo(0,0)},L=function(D){F=D,O="meet",p(),g(D),clearTimeout(de),n("photo").hidden=n("bar").hidden=!0,n("box").hidden=n("back").hidden=n("title").hidden=n("say").hidden=!1,n("title").textContent=mn[D].n,n("say").querySelector("b").textContent="\u2026",n("say").querySelector("small").textContent="",n("wait").hidden=!!se[D];let N=mn[D].n;n("low").innerHTML=`<button class="go" id="talk">Talk with ${N}</button><button id="card">Who is ${N}?</button><button id="tell">Tell ${N} what to do</button>`,scrollTo(0,0),setTimeout(()=>{F===D&&(R.stage(D,[D]),se[D]=1,V(),R.jump(),n("wait").hidden=!0,O==="meet"&&We(...mn[D].hi,"salutare",()=>{O==="meet"&&R.actor(D).play("idle")}))},60)},M=function(){O="card";let D=mn[F];n("low").innerHTML=`<div class="card">${D.card.map((N,J)=>`<button data-line="${J}"><b lang="it">${N[0]}</b><small>${N[1]}</small></button>`).join("")}</div><h2>${D.n} knows</h2><div class="who">${D.pals.map(q).join("")}</div><button class="go" id="talk">Talk with ${D.n}</button>`,K(0,!0)},K=function(D,N){let J=mn[F].card[D];document.querySelectorAll("[data-line]").forEach((ue,Se)=>ue.classList.toggle("yes",Se===D)),We(J[0],J[1],"",()=>{N&&O==="card"&&D<3&&ye(()=>{O==="card"&&K(D+1,!0)},700)})},Ce=function(D,N,J,ue){p();let Se=l,ze=!1,je=()=>{ze||Se!==l||(ze=!0,ue&&(ue.talking=!1),J?.())};g(N).then(Lt=>{if(Se===l){if(!Lt[D]){setTimeout(je,900);return}ue&&(c=ue),d.onended=je,d.onerror=()=>setTimeout(je,900),d.onplaying=()=>{ue&&Se===l&&(ue.talking=!0)},d.src="data:audio/mpeg;base64,"+Lt[D],d.play().catch(()=>setTimeout(je,900)),setTimeout(je,15e3)}})},Ae=function(D){let N=Bi.find(J=>J.id===D);H={t:N,i:0,tries:0,right:0,total:0,wait:0,pack:"talk:"+D},F=N.who,O="long",p(),clearTimeout(de),g(H.pack),document.body.classList.remove("playing"),document.body.classList.add("long"),n("photo").hidden=n("title").hidden=n("say").hidden=!0,n("box").hidden=n("back").hidden=n("bar").hidden=n("log").hidden=!1,n("bar").firstElementChild.style.width="0",n("log").innerHTML=`<p class="note"><b lang="it">${N.it}</b> \xB7 ${N.en}<br>Tap a line to hear it again${C()?"":" and see the English"}.</p>`,n("low").innerHTML="",n("wait").hidden=!!se[F],scrollTo(0,0),setTimeout(()=>{H?.t===N&&(R.stage(F,[F]),se[F]=1,R.bust(!0),V(),R.jump(),n("wait").hidden=!0,R.actor(F).play("salutare",1.8,"listen"),ye(oe,900))},60)},x=function(D,N,J){let ue=document.createElement("button");return ue.className="line "+D+(J?" secret":"")+(C()||D==="me"?"":" no-en"),ue.innerHTML='<b lang="it"></b><small></small>',ue.firstChild.textContent=J?"\u{1F3A7} Listen\u2026":N.it,ue.lastChild.textContent=J?"":N.en,ue.onclick=()=>{if(ue.classList.contains("secret")||ue.classList.remove("no-en"),O!=="long"||H.busy)return;let Se=D==="me"?null:R.actor(F);Ce(N.it,H.pack,null,Se)},n("log").append(ue),X(),ue},oe=function(){let D=H.t,N=D.turns[H.i];if(n("bar").firstElementChild.style.width=H.i/(D.turns.length+D.check.length)*100+"%",H.tries=0,H.wait=0,H.busy=!0,!N){De(0);return}let J=R.actor(F);if(N.k==="s"||N.k==="l"){n("low").innerHTML="";let Se=x("them",N,N.k==="l");J.play("talk"),Ce(N.it,H.pack,()=>{J.move==="talk"&&J.play("listen"),N.k==="s"?(H.i++,ye(oe,250)):he(N,Se)},J);return}H.busy=!1,H.total++;let ue=`<p class="ask">${N.k==="pick"?`Answer ${mn[F].n}`:`Say: <b>${N.en}</b>`}</p>`;if(N.k==="pick")n("low").innerHTML=ue+Z([N.it,...N.no]).map(Se=>`<button data-ans="${Se===N.it?1:0}" lang="it">${Se}</button>`).join("");else if(N.k==="gap")n("low").innerHTML=ue+`<p class="gap" lang="it">${N.gap.replace("___","<i>&nbsp;</i>")}</p><div class="three">${Z(N.opt).map(Se=>`<button data-ans="${Se===N.opt[0]?1:0}" lang="it">${Se}</button>`).join("")}</div>`;else{let Se=N.it.split(" ").map(me).filter(Boolean),ze=Z(D.turns.filter(je=>je.k!==N.k&&je!==N).flatMap(je=>je.it.split(" ").map(me)).filter(je=>je.length>2&&!Se.some(Lt=>Lt.toLowerCase()===je.toLowerCase())));H.words=Se,H.put=[],n("low").innerHTML=ue+`<div class="built" lang="it" aria-label="Your sentence"></div><div class="bank">${Z([...Se,...ze.slice(0,C()?1:3)]).map((je,Lt)=>`<button data-word="${Lt}" lang="it">${je}</button>`).join("")}</div>`}X()},he=function(D,N){H.busy=!1,H.total++;let J=H.t,ue=Z(J.turns.filter(Se=>(Se.k==="s"||Se.k==="l")&&Se!==D&&Math.abs(Se.en.length-D.en.length)<22)).slice(0,2);H.secret=[D,N],n("low").innerHTML=`<p class="ask">What did ${mn[F].n} say? <button data-again="1">\u{1F50A} Again</button></p>`+Z([D,...ue]).map(Se=>`<button data-ans="${Se===D?1:0}">${Se.en}</button>`).join(""),X()},re=function(){let D=H.t.turns[H.i],N=R.actor(F);H.busy=!0,H.tries?A([[0,659,.1]]):(H.right++,y?y.right():A(w));let J=D.k==="l";if(J){let[,ue]=H.secret;ue.classList.remove("secret","no-en"),ue.firstChild.textContent=D.it,ue.lastChild.textContent=D.en}ye(()=>{n("low").innerHTML="",J||x("me",D),N.play(J?"nod":"listen");let ue=()=>{H.i++,ye(oe,200)};J?ye(ue,700):Ce(D.it,H.pack,ue)},420)},Be=function(D){H.tries++,A(I),D?.classList.add("no","off"),D&&(D.disabled=!0),R.actor(F).play("wrong",1.5,"listen"),H.wait=0},Ie=function(D){let N=H.t.turns[H.i],J=document.querySelector(".built");if(H.busy)return;if(H.wait=0,D.dataset.word!==void 0){if(H.put.length>=H.words.length)return;H.put.push(D.textContent),D.style.visibility="hidden";let Se=document.createElement("button");Se.textContent=D.textContent,Se.lang="it",Se.dataset.back=D.dataset.word,J.append(Se)}else{let Se=[...J.children].indexOf(D);H.put.splice(Se,1),document.querySelector(`[data-word="${D.dataset.back}"]`).style.visibility="",D.remove();return}if(H.put.length<H.words.length)return;if(H.put.join(" ")===H.words.join(" ")){J.classList.add("yes"),re();return}Be(),H.busy=!0,J.classList.add("no");let ue=H.t;setTimeout(()=>{if(H?.t!==ue||O!=="long")return;H.busy=!1,J.classList.remove("no");let Se=0;for(;H.put[Se]===H.words[Se];)Se++;[...J.children].slice(Se).forEach(ze=>{document.querySelector(`[data-word="${ze.dataset.back}"]`).style.visibility="",ze.remove()}),H.put.length=Se,H.tries>1&&(document.querySelector(".ask").innerHTML=`Copy it: <b lang="it">${N.it}</b>`)},1100)},De=function(D){let N=H.t.check[D];if(O="long",H.busy=!1,H.n=D,n("bar").firstElementChild.style.width=(H.t.turns.length+D)/(H.t.turns.length+H.t.check.length)*100+"%",!N){ve();return}H.total++,n("low").innerHTML=`<p class="ask">Did you understand? Question ${D+1} of ${H.t.check.length}</p><p><b>${N[0]}</b></p><div class="two"><button data-tf="1">True</button><button data-tf="0">False</button></div>`,X()},rt=function(D){if(H.busy)return;let N=D.dataset.tf==="1"===H.t.check[H.n][1];H.busy=!0,D.classList.add(N?"yes":"no"),N?(H.right++,y?y.right():A(w),R.actor(F).play("nod",.9,"listen")):(A(I),document.querySelector(`[data-tf="${D.dataset.tf==="1"?0:1}"]`).classList.add("yes"),R.actor(F).play("wrong",1.2,"listen")),ye(()=>De(H.n+1),N?900:1700)},ve=function(){O="over";let D=H.t,N=Math.round(H.right/H.total*100),J=Bi.indexOf(D),ue=Bi[J+1];ie[D.id]=Math.max(N,ie[D.id]??0),y?.talkDone(D.id,ie[D.id]),n("bar").firstElementChild.style.width="100%",N>=60&&(A(b),v(70)),R.actor(F).play("right",1.8,Bo[F][J%5][0]),n("low").innerHTML=`<h2>${N}% right the first time</h2><button class="go" id="replay">\u25B6 Listen to the whole talk</button>${ue?`<button data-long="${ue.id}">Next: ${ue.level} \xB7 <span lang="it">${ue.it}</span></button>`:""}<button data-long="${D.id}">Do it again</button><button id="lessons">All lessons</button>`,X()},Ue=function(D=0){O="replay",document.body.classList.add("playing");let N=H.t.turns[D],J=[...document.querySelectorAll("#log .line")],ue=R.actor(F);if(J.forEach((ze,je)=>ze.classList.toggle("now",je===D)),!N){O="over",document.body.classList.remove("playing"),ue.play("salutare",2,"idle"),n("replay").textContent="\u25B6 Listen to the whole talk";return}n("log").scrollTo({top:J[D].offsetTop-n("log").offsetTop-n("log").clientHeight/2+30,behavior:e?"auto":"smooth"});let Se=N.k!=="s"&&N.k!=="l";ue.play(Se?"listen":"talk"),Ce(N.it,H.pack,()=>ye(()=>{O==="replay"&&Ue(D+1)},300),Se?null:ue)},Ye=function(){O="talk",ee=0,ae=!1;let D=t[F][U];n("title").hidden=!0,n("bar").hidden=!1,n("bar").firstElementChild.style.width=U/t[F].length*100+"%";let N=[D.ok,...D.no].sort(()=>Math.random()-.5);n("low").innerHTML=`<h2>${D.ask}</h2>${N.map(J=>`<button data-pick="${D.ok===J?1:0}">${J}</button>`).join("")}`,We(D.say,D.en,D.act||D.move,()=>{!ae&&!D.act&&R.actor(F).play("listen")})},Ke=function(D){if(ae)return;let N=t[F][U],J=R.actor(F);if(Y=0,D.dataset.pick==="1")ae=!0,ee||$++,D.classList.add("yes"),document.querySelectorAll('[data-pick="0"]').forEach(ue=>ue.classList.add("off")),y?y.right():A(w),v(26),J.play("right",1.7),xe(N.after,N.afterEn),E(F,N.after,()=>{}),n("bar").firstElementChild.style.width=(U+1)/t[F].length*100+"%",ye(()=>{N.then?J.play(N.then):J.play("idle")},1700),n("low").insertAdjacentHTML("beforeend",'<button class="go" id="next">Next</button>'),n("next").scrollIntoView({block:"nearest",behavior:e?"auto":"smooth"});else{ee++,D.classList.add("no","off"),D.disabled=!0,A(I);let ue=Gu[F]||["Mmm, no. Riprova!","Hmm, no. Try again!"];J.play("wrong",1.9,N.act||"listen"),xe(...ue),E(F,ue[0],()=>{!ae&&O==="talk"&&xe(N.say,N.en)})}},Oe=function(){O="end",Fe[F]=1,y?.finished(F),A(b),v(70);let D=t[F].length;n("low").innerHTML=`<h2>Bravo! ${$} of ${D} right the first time</h2><button class="go" id="tell">Tell ${mn[F].n} what to do</button><button id="again">Talk again</button><button id="home">Choose another person</button>`,We("Bravo! Sei fantastico!","Well done! You are fantastic!","ballare")},ct=function(){O="tell",n("bar").hidden=!0,n("title").hidden=!1,n("title").textContent=`Tell ${mn[F].n}\u2026`,n("low").innerHTML=`<div class="two">${Bo[F].map((D,N)=>`<button data-do="${N}"><span lang="it">${D[1]}</span><small>${D[2]}</small></button>`).join("")}</div>`,(F==="pina"||F==="rossi")&&n("low").insertAdjacentHTML("beforeend",`<p>With ${mn[F].n} you use the polite form: <b lang="it">Lei</b>.</p>`),We("Dimmi! Che cosa faccio?","Tell me! What shall I do?","",()=>{O==="tell"&&R.actor(F).move==="idle"&&R.actor(F).play("listen")})},V=function(){let D=n("box");D.clientWidth&&R.size(D.clientWidth,D.clientHeight)},ne=function(D){let N=Math.min(.1,(D-Re)/1e3||.016);if(Re=D,!document.hidden&&O!=="home"&&se[F]){if(R.draw(N),Y+=N,O==="long"&&H&&!H.busy){H.wait+=N;let J=R.actor(F);H.wait>7&&J.move==="listen"&&(H.wait=-6,J.play(Bo[F][Math.floor(Math.random()*5)][0],5,"listen"))}if(Y>14&&O==="talk"&&!ae&&!R.actor(F).talking){Y=0;let J=t[F][U];xe("Ci sei ancora?","Are you still there?"),R.actor(F).play("salutare",2.4,J.act||"listen"),E(F,"Ci sei ancora?",()=>{!ae&&O==="talk"&&xe(J.say,J.en)})}}requestAnimationFrame(ne)},n=D=>document.getElementById(D),e=matchMedia("(prefers-reduced-motion: reduce)").matches,t={nina:[{say:"Ciao! Io sono Nina. E tu, come ti chiami?",en:"Hi! I am Nina. And you, what is your name?",move:"salutare",ask:"Answer Nina",ok:"Ciao Nina, mi chiamo\u2026",no:["Buonanotte, Nina!","Ho due pomodori."],after:"Piacere!",afterEn:"Nice to meet you!"},{say:"Guarda! Che cosa faccio?",en:"Look! What am I doing?",act:"raccogliere",ask:"What is Nina doing?",ok:"Raccogli i pomodori.",no:["Mangi la pizza.","Dormi."],after:"S\xEC! Raccolgo i pomodori.",afterEn:"Yes! I am picking the tomatoes."},{say:"Ho fame!",en:"",ask:"What does Nina mean?",ok:"I am hungry",no:["I am cold","I am late"],after:"Che buona la pizza!",afterEn:"How good the pizza is!",then:"mangiare"},{say:"Come stai oggi?",en:"How are you today?",ask:"Answer Nina",ok:"Bene, grazie. E tu?",no:["Sono le tre.","A domani!"],after:"Benissimo!",afterEn:"Very well!",then:"ballare"},{say:"Sono stanca\u2026 Buonanotte!",en:"",ask:"What does Nina want to do?",ok:"Dormire",no:["Correre","Ballare"],after:"Buonanotte!",afterEn:"Good night!",then:"dormire"}],beppe:[{say:"Buongiorno! Che cosa prende?",en:"Good morning! What will you have?",move:"salutare",ask:"Order from Beppe",ok:"Un caff\xE8, per favore.",no:["Sono un caff\xE8.","Dov\u2019\xE8 la stazione?"],after:"Subito!",afterEn:"Right away!"},{say:"Che cosa faccio?",en:"What am I doing?",act:"bere",ask:"What is Beppe doing?",ok:"Beve un caff\xE8.",no:["Mangia una mela.","Lava le tazze."],after:"S\xEC! Bevo un caff\xE8.",afterEn:"Yes! I am drinking a coffee."},{say:"Un euro e venti, grazie.",en:"",ask:"How much is it?",ok:"\u20AC1.20",no:["\u20AC1.12","\u20AC20.00"],after:"Perfetto!",afterEn:"Perfect!"},{say:"Che cosa faccio adesso?",en:"What am I doing now?",act:"cantare",ask:"What is Beppe doing?",ok:"Canta una canzone.",no:["Apre la porta.","Beve un t\xE8."],after:"Canto bene, vero?",afterEn:"I sing well, don\u2019t I?"},{say:"Buona giornata!",en:"Have a nice day!",ask:"Answer Beppe",ok:"Grazie, anche a Lei!",no:["Prego, sono Beppe.","No, \xE8 rosso."],after:"Arrivederci!",afterEn:"Goodbye!",then:"salutare"}],karim:[{say:"Ciao, io sono Karim! Da dove vieni?",en:"Hi, I am Karim! Where do you come from?",move:"salutare",ask:"Answer Karim",ok:"Vengo da\u2026",no:["Vado a letto.","Costa poco."],after:"Che bello!",afterEn:"How nice!"},{say:"Che cosa faccio?",en:"What am I doing?",act:"correre",ask:"What is Karim doing?",ok:"Corri.",no:["Dormi.","Bevi."],after:"S\xEC! Corro ogni mattina.",afterEn:"Yes! I run every morning."},{say:"Sono in ritardo!",en:"",ask:"What does Karim mean?",ok:"I am late",no:["I am tired","I am ready"],after:"Devo correre!",afterEn:"I have to run!",then:"correre"},{say:"Andiamo a prendere un caff\xE8?",en:"Shall we go for a coffee?",ask:"Say yes to Karim",ok:"S\xEC, volentieri!",no:["No, mai!","\xC8 di Karim."],after:"Andiamo!",afterEn:"Let\u2019s go!",then:"camminare"},{say:"Ci vediamo dopo!",en:"",ask:"What does Karim mean?",ok:"See you later!",no:["I can\u2019t see you!","Look at that!"],after:"Ciao ciao!",afterEn:"Bye bye!",then:"salutare"}]};Object.assign(t,Hu);let i={head:["Attenzione al mio naso!","Careful with my nose!"],body:["Smettila! Mi fai il solletico!","Stop it! You are tickling me!"]},s=/luca|cosimo|diego|giuseppe|riccardo|benigno|calimero|cataldo|gianni|lisandro|rinaldo/i,o=/reed|eddy|rocko/i,r=/alice|federica|emma|paola|elsa|isabella|google/i,a={nina:{like:[r],pitch:1.2,rate:.92},karim:{like:[s,o],pitch:1.02,plain:.72,rate:.92},marco:{like:[s,o],pitch:.84,plain:.6,rate:1.08},giulia:{like:[r],pitch:1,rate:.88},pina:{like:[/grandma|nonna/i,r],pitch:.86,rate:.78},rossi:{like:[s,o],pitch:.9,plain:.62,rate:.84},rita:{like:[r],pitch:.92,rate:1},sofia:{like:[r],pitch:1.65,rate:.98},micio:{like:[r],pitch:1.95,rate:1.05},pepe:{like:[s,o],pitch:.62,plain:.42,rate:.7},beppe:{like:[s,/grandpa|nonno/i,o],pitch:.76,plain:.5,rate:.8}},l=0,h=null,c=null,u={},d=new Audio,f=!1,g=D=>u[D]||=fetch(D.startsWith("talk:")?`./talk-${D.slice(5)}.json`:`./voice-${D}.json`).then(N=>N.ok?N.json():{}).catch(()=>(delete u[D],{})),_="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=",y=null;try{y=parent!==window&&parent.familyLink||null}catch{}let k,w=[[0,659,.14],[.1,988,.28]],I=[[0,233,.18],[.13,185,.28]],b=[[0,523,.18],[.13,659,.18],[.26,784,.18],[.39,1047,.5]],R=zu(n("stage")),F="",U=0,O="home",ee=0,Y=0,ae=!1,$=0,de=0,ye=(D,N)=>{clearTimeout(de),de=setTimeout(D,N)},nt=["A1","A2","B1","B2","C1","C2"],ie=y?y.talked():{},fe="talks",Pe=y?.level()||"A1",Me=D=>`<img src="face-${D}.jpg" alt="" width="72" height="72">`,Fe=y?y.seen():{},se={},q=D=>`<button data-who="${D}" class="${Fe[D]?"yes":""}">${Me(D)}<span>${mn[D].n}</span><small>${mn[D].d}</small></button>`;async function P(){if(!(!y||!("caches"in window)))try{let D=(await caches.keys()).find(ue=>ue.startsWith("italian-academy-voices-")),N=D?(await(await caches.open(D)).keys()).length:0;if(O!=="home")return;let J=n("saved");J||(J=document.createElement("p"),J.id="saved",J.className="note",n("low").append(J)),J.textContent=N>=35?"\u2713 All voices are saved. Works offline.":`Saving voices for offline: ${N} of 35`,N<35&&setTimeout(P,2500)}catch{}}let Z=D=>D.map(N=>[Math.random(),N]).sort((N,J)=>N[0]-J[0]).map(N=>N[1]),me=D=>D.replace(/[.,!?…“”:;]/g,""),H=null,C=()=>H.t.level[0]==="A",X=()=>setTimeout(()=>n("log").scrollTo({top:1e6,behavior:e?"auto":"smooth"}),30);document.addEventListener("visibilitychange",()=>{document.hidden&&p()}),document.addEventListener("click",D=>{m();let N=D.target.closest("button");if(!N)return;let J=N.dataset;if(Y=0,J.who)document.body.classList.remove("long"),n("log").hidden=!0,R.bust(!1),L(J.who);else if(J.long)Ae(J.long);else if(J.tab)fe=J.tab,z();else if(J.level)Pe=J.level,z();else if(J.ans){if(H.busy)return;J.ans==="1"?(N.classList.add("yes"),re()):Be(N)}else if(J.word!==void 0||J.back!==void 0)Ie(N);else if(J.tf)rt(N);else if(J.again){let ue=H.secret[0];Ce(ue.it,H.pack,null,R.actor(F))}else if(N.id==="replay")O==="replay"?(O="over",document.body.classList.remove("playing"),p(),clearTimeout(de),N.textContent="\u25B6 Listen to the whole talk"):(N.textContent="\u25A0 Stop",Ue());else if(N.id==="lessons")z();else{if(N.classList.contains("line"))return;if(J.line)clearTimeout(de),K(+J.line);else if(N.id==="card")M();else if(J.pick)Ke(N);else if(J.do){let ue=Bo[F][J.do];clearTimeout(de),document.querySelectorAll("[data-do]").forEach(Se=>Se.classList.toggle("yes",Se===N)),We(ue[3],ue[4],ue[0])}else if(N.id==="talk"||N.id==="again")U=$=0,Ye();else if(N.id==="tell")ct();else if(N.id==="next")clearTimeout(de),++U<t[F].length?Ye():Oe();else if(N.id==="back"||N.id==="home")z();else if(N.id==="hear"&&h){let ue=R.actor(F);["idle","listen"].includes(ue.move)&&ue.play("talk"),E(F,h,()=>{ue.move==="talk"&&ue.play(O==="talk"?"listen":"idle")})}}});let et=D=>{let N=n("box").getBoundingClientRect();return[(D.clientX-N.left)/N.width*2-1,1-(D.clientY-N.top)/N.height*2]},vt=0;addEventListener("pointermove",D=>{R.look(...et(D)),clearTimeout(vt),vt=setTimeout(R.rest,1600)}),addEventListener("pointerdown",D=>{R.look(...et(D)),clearTimeout(vt),vt=setTimeout(R.rest,1600)}),n("box").addEventListener("click",D=>{let N=R.touch(...et(D));if(!N)return;Y=0;let J=R.actor(F),ue=J.move,Se=[h,n("say").querySelector("small").textContent],ze=i[N.part];if(!(["boop","tickle","right"].includes(ue)||O==="long"&&H.busy||O==="replay")){if(O==="long"||O==="over"){J.play(N.part==="head"?"boop":"tickle",1.4,ue==="talk"?"listen":ue),A([[0,700,.08],[.08,880,.1]]);return}J.play(N.part==="head"?"boop":"tickle",1.5,["talk","salutare"].includes(ue)?"idle":ue),A(N.part==="head"?[[0,520,.1],[.07,780,.14]]:[[0,700,.08],[.08,880,.08],[.16,1040,.12]]),xe(...ze),E(F,ze[0],()=>{h===ze[0]&&xe(...Se)})}}),new ResizeObserver(V).observe(n("box"));let Re=0;try{speechSynthesis.getVoices()}catch{}z();let le=y?.open?.();if(le){let D=Bi.find(N=>N.id===le);D&&(Pe=D.level,Ae(le))}requestAnimationFrame(ne)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
