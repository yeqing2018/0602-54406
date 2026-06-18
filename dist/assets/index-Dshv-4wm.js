(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function il(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const fe={},ms=[],On=()=>{},nu=()=>!1,xo=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),yo=n=>n.startsWith("onUpdate:"),He=Object.assign,sl=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},ef=Object.prototype.hasOwnProperty,se=(n,t)=>ef.call(n,t),Wt=Array.isArray,gs=n=>fr(n)==="[object Map]",iu=n=>fr(n)==="[object Set]",Hl=n=>fr(n)==="[object Date]",Zt=n=>typeof n=="function",Me=n=>typeof n=="string",zn=n=>typeof n=="symbol",ae=n=>n!==null&&typeof n=="object",su=n=>(ae(n)||Zt(n))&&Zt(n.then)&&Zt(n.catch),ru=Object.prototype.toString,fr=n=>ru.call(n),nf=n=>fr(n).slice(8,-1),ou=n=>fr(n)==="[object Object]",rl=n=>Me(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Ys=il(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Mo=n=>{const t=Object.create(null);return e=>t[e]||(t[e]=n(e))},sf=/-\w/g,yn=Mo(n=>n.replace(sf,t=>t.slice(1).toUpperCase())),rf=/\B([A-Z])/g,Vi=Mo(n=>n.replace(rf,"-$1").toLowerCase()),au=Mo(n=>n.charAt(0).toUpperCase()+n.slice(1)),Bo=Mo(n=>n?`on${au(n)}`:""),Dn=(n,t)=>!Object.is(n,t),zo=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},lu=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},of=n=>{const t=parseFloat(n);return isNaN(t)?n:t};let Vl;const So=()=>Vl||(Vl=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ui(n){if(Wt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=Me(i)?hf(i):Ui(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(Me(n)||ae(n))return n}const af=/;(?![^(]*\))/g,lf=/:([^]+)/,cf=/\/\*[^]*?\*\//g;function hf(n){const t={};return n.replace(cf,"").split(af).forEach(e=>{if(e){const i=e.split(lf);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function ge(n){let t="";if(Me(n))t=n;else if(Wt(n))for(let e=0;e<n.length;e++){const i=ge(n[e]);i&&(t+=i+" ")}else if(ae(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const uf="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",df=il(uf);function cu(n){return!!n||n===""}function ff(n,t){if(n.length!==t.length)return!1;let e=!0;for(let i=0;e&&i<n.length;i++)e=ol(n[i],t[i]);return e}function ol(n,t){if(n===t)return!0;let e=Hl(n),i=Hl(t);if(e||i)return e&&i?n.getTime()===t.getTime():!1;if(e=zn(n),i=zn(t),e||i)return n===t;if(e=Wt(n),i=Wt(t),e||i)return e&&i?ff(n,t):!1;if(e=ae(n),i=ae(t),e||i){if(!e||!i)return!1;const s=Object.keys(n).length,r=Object.keys(t).length;if(s!==r)return!1;for(const a in n){const o=n.hasOwnProperty(a),l=t.hasOwnProperty(a);if(o&&!l||!o&&l||!ol(n[a],t[a]))return!1}}return String(n)===String(t)}const hu=n=>!!(n&&n.__v_isRef===!0),Et=n=>Me(n)?n:n==null?"":Wt(n)||ae(n)&&(n.toString===ru||!Zt(n.toString))?hu(n)?Et(n.value):JSON.stringify(n,uu,2):String(n),uu=(n,t)=>hu(t)?uu(n,t.value):gs(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[ko(i,r)+" =>"]=s,e),{})}:iu(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>ko(e))}:zn(t)?ko(t):ae(t)&&!Wt(t)&&!ou(t)?String(t):t,ko=(n,t="")=>{var e;return zn(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ue;class pf{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Ue&&(Ue.active?(this.parent=Ue,this.index=(Ue.scopes||(Ue.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes)for(t=0,e=this.scopes.length;t<e;t++)this.scopes[t].pause();for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes)for(t=0,e=this.scopes.length;t<e;t++)this.scopes[t].resume();for(t=0,e=this.effects.length;t<e;t++)this.effects[t].resume()}}run(t){if(this._active){const e=Ue;try{return Ue=this,t()}finally{Ue=e}}}on(){++this._on===1&&(this.prevScope=Ue,Ue=this)}off(){if(this._on>0&&--this._on===0){if(Ue===this)Ue=this.prevScope;else{let t=Ue;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){for(e=0,i=this.scopes.length;e<i;e++)this.scopes[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function mf(){return Ue}let de;const Go=new WeakSet;class du{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ue&&(Ue.active?Ue.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Go.has(this)&&(Go.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||pu(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Wl(this),mu(this);const t=de,e=Mn;de=this,Mn=!0;try{return this.fn()}finally{gu(this),de=t,Mn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)cl(t);this.deps=this.depsTail=void 0,Wl(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Go.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ia(this)&&this.run()}get dirty(){return Ia(this)}}let fu=0,qs,Zs;function pu(n,t=!1){if(n.flags|=8,t){n.next=Zs,Zs=n;return}n.next=qs,qs=n}function al(){fu++}function ll(){if(--fu>0)return;if(Zs){let t=Zs;for(Zs=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;qs;){let t=qs;for(qs=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function mu(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function gu(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),cl(i),gf(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function Ia(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(_u(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function _u(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===sr)||(n.globalVersion=sr,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Ia(n))))return;n.flags|=2;const t=n.dep,e=de,i=Mn;de=n,Mn=!0;try{mu(n);const s=n.fn(n._value);(t.version===0||Dn(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{de=e,Mn=i,gu(n),n.flags&=-3}}function cl(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)cl(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function gf(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Mn=!0;const vu=[];function ti(){vu.push(Mn),Mn=!1}function ei(){const n=vu.pop();Mn=n===void 0?!0:n}function Wl(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=de;de=void 0;try{t()}finally{de=e}}}let sr=0;class _f{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class hl{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!de||!Mn||de===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==de)e=this.activeLink=new _f(de,this),de.deps?(e.prevDep=de.depsTail,de.depsTail.nextDep=e,de.depsTail=e):de.deps=de.depsTail=e,xu(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=de.depsTail,e.nextDep=void 0,de.depsTail.nextDep=e,de.depsTail=e,de.deps===e&&(de.deps=i)}return e}trigger(t){this.version++,sr++,this.notify(t)}notify(t){al();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{ll()}}}function xu(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)xu(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const Ua=new WeakMap,Ni=Symbol(""),Na=Symbol(""),rr=Symbol("");function ze(n,t,e){if(Mn&&de){let i=Ua.get(n);i||Ua.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new hl),s.map=i,s.key=e),s.track()}}function Jn(n,t,e,i,s,r){const a=Ua.get(n);if(!a){sr++;return}const o=l=>{l&&l.trigger()};if(al(),t==="clear")a.forEach(o);else{const l=Wt(n),c=l&&rl(e);if(l&&e==="length"){const h=Number(i);a.forEach((u,d)=>{(d==="length"||d===rr||!zn(d)&&d>=h)&&o(u)})}else switch((e!==void 0||a.has(void 0))&&o(a.get(e)),c&&o(a.get(rr)),t){case"add":l?c&&o(a.get("length")):(o(a.get(Ni)),gs(n)&&o(a.get(Na)));break;case"delete":l||(o(a.get(Ni)),gs(n)&&o(a.get(Na)));break;case"set":gs(n)&&o(a.get(Ni));break}}ll()}function Xi(n){const t=ie(n);return t===n?t:(ze(t,"iterate",rr),fn(n)?t:t.map(bn))}function bo(n){return ze(n=ie(n),"iterate",rr),n}function Cn(n,t){return ni(n)?Ms(Fi(n)?bn(t):t):bn(t)}const vf={__proto__:null,[Symbol.iterator](){return Ho(this,Symbol.iterator,n=>Cn(this,n))},concat(...n){return Xi(this).concat(...n.map(t=>Wt(t)?Xi(t):t))},entries(){return Ho(this,"entries",n=>(n[1]=Cn(this,n[1]),n))},every(n,t){return Hn(this,"every",n,t,void 0,arguments)},filter(n,t){return Hn(this,"filter",n,t,e=>e.map(i=>Cn(this,i)),arguments)},find(n,t){return Hn(this,"find",n,t,e=>Cn(this,e),arguments)},findIndex(n,t){return Hn(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return Hn(this,"findLast",n,t,e=>Cn(this,e),arguments)},findLastIndex(n,t){return Hn(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return Hn(this,"forEach",n,t,void 0,arguments)},includes(...n){return Vo(this,"includes",n)},indexOf(...n){return Vo(this,"indexOf",n)},join(n){return Xi(this).join(n)},lastIndexOf(...n){return Vo(this,"lastIndexOf",n)},map(n,t){return Hn(this,"map",n,t,void 0,arguments)},pop(){return Ps(this,"pop")},push(...n){return Ps(this,"push",n)},reduce(n,...t){return Xl(this,"reduce",n,t)},reduceRight(n,...t){return Xl(this,"reduceRight",n,t)},shift(){return Ps(this,"shift")},some(n,t){return Hn(this,"some",n,t,void 0,arguments)},splice(...n){return Ps(this,"splice",n)},toReversed(){return Xi(this).toReversed()},toSorted(n){return Xi(this).toSorted(n)},toSpliced(...n){return Xi(this).toSpliced(...n)},unshift(...n){return Ps(this,"unshift",n)},values(){return Ho(this,"values",n=>Cn(this,n))}};function Ho(n,t,e){const i=bo(n),s=i[t]();return i!==n&&!fn(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=e(r.value)),r}),s}const xf=Array.prototype;function Hn(n,t,e,i,s,r){const a=bo(n),o=a!==n&&!fn(n),l=a[t];if(l!==xf[t]){const u=l.apply(n,r);return o?bn(u):u}let c=e;a!==n&&(o?c=function(u,d){return e.call(this,Cn(n,u),d,n)}:e.length>2&&(c=function(u,d){return e.call(this,u,d,n)}));const h=l.call(a,c,i);return o&&s?s(h):h}function Xl(n,t,e,i){const s=bo(n),r=s!==n&&!fn(n);let a=e,o=!1;s!==n&&(r?(o=i.length===0,a=function(c,h,u){return o&&(o=!1,c=Cn(n,c)),e.call(this,c,Cn(n,h),u,n)}):e.length>3&&(a=function(c,h,u){return e.call(this,c,h,u,n)}));const l=s[t](a,...i);return o?Cn(n,l):l}function Vo(n,t,e){const i=ie(n);ze(i,"iterate",rr);const s=i[t](...e);return(s===-1||s===!1)&&pl(e[0])?(e[0]=ie(e[0]),i[t](...e)):s}function Ps(n,t,e=[]){ti(),al();const i=ie(n)[t].apply(n,e);return ll(),ei(),i}const yf=il("__proto__,__v_isRef,__isVue"),yu=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(zn));function Mf(n){zn(n)||(n=String(n));const t=ie(this);return ze(t,"has",n),t.hasOwnProperty(n)}class Mu{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?Lf:Eu:r?wu:bu).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const a=Wt(t);if(!s){let l;if(a&&(l=vf[e]))return l;if(e==="hasOwnProperty")return Mf}const o=Reflect.get(t,e,Ge(t)?t:i);if((zn(e)?yu.has(e):yf(e))||(s||ze(t,"get",e),r))return o;if(Ge(o)){const l=a&&rl(e)?o:o.value;return s&&ae(l)?Oa(l):l}return ae(o)?s?Oa(o):dl(o):o}}class Su extends Mu{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const a=Wt(t)&&rl(e);if(!this._isShallow){const c=ni(r);if(!fn(i)&&!ni(i)&&(r=ie(r),i=ie(i)),!a&&Ge(r)&&!Ge(i))return c||(r.value=i),!0}const o=a?Number(e)<t.length:se(t,e),l=Reflect.set(t,e,i,Ge(t)?t:s);return t===ie(s)&&(o?Dn(i,r)&&Jn(t,"set",e,i):Jn(t,"add",e,i)),l}deleteProperty(t,e){const i=se(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&Jn(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!zn(e)||!yu.has(e))&&ze(t,"has",e),i}ownKeys(t){return ze(t,"iterate",Wt(t)?"length":Ni),Reflect.ownKeys(t)}}class Sf extends Mu{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const bf=new Su,wf=new Sf,Ef=new Su(!0);const Fa=n=>n,Mr=n=>Reflect.getPrototypeOf(n);function Tf(n,t,e){return function(...i){const s=this.__v_raw,r=ie(s),a=gs(r),o=n==="entries"||n===Symbol.iterator&&a,l=n==="keys"&&a,c=s[n](...i),h=e?Fa:t?Ms:bn;return!t&&ze(r,"iterate",l?Na:Ni),He(Object.create(c),{next(){const{value:u,done:d}=c.next();return d?{value:u,done:d}:{value:o?[h(u[0]),h(u[1])]:h(u),done:d}}})}}function Sr(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function Af(n,t){const e={get(s){const r=this.__v_raw,a=ie(r),o=ie(s);n||(Dn(s,o)&&ze(a,"get",s),ze(a,"get",o));const{has:l}=Mr(a),c=t?Fa:n?Ms:bn;if(l.call(a,s))return c(r.get(s));if(l.call(a,o))return c(r.get(o));r!==a&&r.get(s)},get size(){const s=this.__v_raw;return!n&&ze(ie(s),"iterate",Ni),s.size},has(s){const r=this.__v_raw,a=ie(r),o=ie(s);return n||(Dn(s,o)&&ze(a,"has",s),ze(a,"has",o)),s===o?r.has(s):r.has(s)||r.has(o)},forEach(s,r){const a=this,o=a.__v_raw,l=ie(o),c=t?Fa:n?Ms:bn;return!n&&ze(l,"iterate",Ni),o.forEach((h,u)=>s.call(r,c(h),c(u),a))}};return He(e,n?{add:Sr("add"),set:Sr("set"),delete:Sr("delete"),clear:Sr("clear")}:{add(s){const r=ie(this),a=Mr(r),o=ie(s),l=!t&&!fn(s)&&!ni(s)?o:s;return a.has.call(r,l)||Dn(s,l)&&a.has.call(r,s)||Dn(o,l)&&a.has.call(r,o)||(r.add(l),Jn(r,"add",l,l)),this},set(s,r){!t&&!fn(r)&&!ni(r)&&(r=ie(r));const a=ie(this),{has:o,get:l}=Mr(a);let c=o.call(a,s);c||(s=ie(s),c=o.call(a,s));const h=l.call(a,s);return a.set(s,r),c?Dn(r,h)&&Jn(a,"set",s,r):Jn(a,"add",s,r),this},delete(s){const r=ie(this),{has:a,get:o}=Mr(r);let l=a.call(r,s);l||(s=ie(s),l=a.call(r,s)),o&&o.call(r,s);const c=r.delete(s);return l&&Jn(r,"delete",s,void 0),c},clear(){const s=ie(this),r=s.size!==0,a=s.clear();return r&&Jn(s,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=Tf(s,n,t)}),e}function ul(n,t){const e=Af(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(se(e,s)&&s in i?e:i,s,r)}const Rf={get:ul(!1,!1)},Cf={get:ul(!1,!0)},Pf={get:ul(!0,!1)};const bu=new WeakMap,wu=new WeakMap,Eu=new WeakMap,Lf=new WeakMap;function Df(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function dl(n){return ni(n)?n:fl(n,!1,bf,Rf,bu)}function If(n){return fl(n,!1,Ef,Cf,wu)}function Oa(n){return fl(n,!0,wf,Pf,Eu)}function fl(n,t,e,i,s){if(!ae(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const a=Df(nf(n));if(a===0)return n;const o=new Proxy(n,a===2?i:e);return s.set(n,o),o}function Fi(n){return ni(n)?Fi(n.__v_raw):!!(n&&n.__v_isReactive)}function ni(n){return!!(n&&n.__v_isReadonly)}function fn(n){return!!(n&&n.__v_isShallow)}function pl(n){return n?!!n.__v_raw:!1}function ie(n){const t=n&&n.__v_raw;return t?ie(t):n}function Uf(n){return!se(n,"__v_skip")&&Object.isExtensible(n)&&lu(n,"__v_skip",!0),n}const bn=n=>ae(n)?dl(n):n,Ms=n=>ae(n)?Oa(n):n;function Ge(n){return n?n.__v_isRef===!0:!1}function be(n){return Nf(n,!1)}function Nf(n,t){return Ge(n)?n:new Ff(n,t)}class Ff{constructor(t,e){this.dep=new hl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:ie(t),this._value=e?t:bn(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||fn(t)||ni(t);t=i?t:ie(t),Dn(t,e)&&(this._rawValue=t,this._value=i?t:bn(t),this.dep.trigger())}}function Of(n){return Ge(n)?n.value:n}const Bf={get:(n,t,e)=>t==="__v_raw"?n:Of(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return Ge(s)&&!Ge(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function Tu(n){return Fi(n)?n:new Proxy(n,Bf)}class zf{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new hl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=sr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&de!==this)return pu(this,!0),!0}get value(){const t=this.dep.track();return _u(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function kf(n,t,e=!1){let i,s;return Zt(n)?i=n:(i=n.get,s=n.set),new zf(i,s,e)}const br={},io=new WeakMap;let Ci;function Gf(n,t=!1,e=Ci){if(e){let i=io.get(e);i||io.set(e,i=[]),i.push(n)}}function Hf(n,t,e=fe){const{immediate:i,deep:s,once:r,scheduler:a,augmentJob:o,call:l}=e,c=S=>s?S:fn(S)||s===!1||s===0?fi(S,1):fi(S);let h,u,d,f,v=!1,_=!1;if(Ge(n)?(u=()=>n.value,v=fn(n)):Fi(n)?(u=()=>c(n),v=!0):Wt(n)?(_=!0,v=n.some(S=>Fi(S)||fn(S)),u=()=>n.map(S=>{if(Ge(S))return S.value;if(Fi(S))return c(S);if(Zt(S))return l?l(S,2):S()})):Zt(n)?t?u=l?()=>l(n,2):n:u=()=>{if(d){ti();try{d()}finally{ei()}}const S=Ci;Ci=h;try{return l?l(n,3,[f]):n(f)}finally{Ci=S}}:u=On,t&&s){const S=u,L=s===!0?1/0:s;u=()=>fi(S(),L)}const m=mf(),p=()=>{h.stop(),m&&m.active&&sl(m.effects,h)};if(r&&t){const S=t;t=(...L)=>{const w=S(...L);return p(),w}}let y=_?new Array(n.length).fill(br):br;const M=S=>{if(!(!(h.flags&1)||!h.dirty&&!S))if(t){const L=h.run();if(S||s||v||(_?L.some((w,C)=>Dn(w,y[C])):Dn(L,y))){d&&d();const w=Ci;Ci=h;try{const C=[L,y===br?void 0:_&&y[0]===br?[]:y,f];y=L,l?l(t,3,C):t(...C)}finally{Ci=w}}}else h.run()};return o&&o(M),h=new du(u),h.scheduler=a?()=>a(M,!1):M,f=S=>Gf(S,!1,h),d=h.onStop=()=>{const S=io.get(h);if(S){if(l)l(S,4);else for(const L of S)L();io.delete(h)}},t?i?M(!0):y=h.run():a?a(M.bind(null,!0),!0):h.run(),p.pause=h.pause.bind(h),p.resume=h.resume.bind(h),p.stop=p,p}function fi(n,t=1/0,e){if(t<=0||!ae(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,Ge(n))fi(n.value,t,e);else if(Wt(n))for(let i=0;i<n.length;i++)fi(n[i],t,e);else if(iu(n)||gs(n))n.forEach(i=>{fi(i,t,e)});else if(ou(n)){for(const i in n)fi(n[i],t,e);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&fi(n[i],t,e)}return n}/**
* @vue/runtime-core v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function pr(n,t,e,i){try{return i?n(...i):n()}catch(s){wo(s,t,e)}}function wn(n,t,e,i){if(Zt(n)){const s=pr(n,t,e,i);return s&&su(s)&&s.catch(r=>{wo(r,t,e)}),s}if(Wt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(wn(n[r],t,e,i));return s}}function wo(n,t,e,i=!0){const s=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||fe;if(t){let o=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${e}`;for(;o;){const h=o.ec;if(h){for(let u=0;u<h.length;u++)if(h[u](n,l,c)===!1)return}o=o.parent}if(r){ti(),pr(r,null,10,[n,l,c]),ei();return}}Vf(n,e,s,i,a)}function Vf(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const je=[];let An=-1;const _s=[];let ui=null,ds=0;const Au=Promise.resolve();let so=null;function Wf(n){const t=so||Au;return n?t.then(this?n.bind(this):n):t}function Xf(n){let t=An+1,e=je.length;for(;t<e;){const i=t+e>>>1,s=je[i],r=or(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function ml(n){if(!(n.flags&1)){const t=or(n),e=je[je.length-1];!e||!(n.flags&2)&&t>=or(e)?je.push(n):je.splice(Xf(t),0,n),n.flags|=1,Ru()}}function Ru(){so||(so=Au.then(Pu))}function Yf(n){Wt(n)?_s.push(...n):ui&&n.id===-1?ui.splice(ds+1,0,n):n.flags&1||(_s.push(n),n.flags|=1),Ru()}function Yl(n,t,e=An+1){for(;e<je.length;e++){const i=je[e];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;je.splice(e,1),e--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Cu(n){if(_s.length){const t=[...new Set(_s)].sort((e,i)=>or(e)-or(i));if(_s.length=0,ui){ui.push(...t);return}for(ui=t,ds=0;ds<ui.length;ds++){const e=ui[ds];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}ui=null,ds=0}}const or=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Pu(n){try{for(An=0;An<je.length;An++){const t=je[An];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),pr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;An<je.length;An++){const t=je[An];t&&(t.flags&=-2)}An=-1,je.length=0,Cu(),so=null,(je.length||_s.length)&&Pu()}}let Nn=null,Lu=null;function ro(n){const t=Nn;return Nn=n,Lu=n&&n.type.__scopeId||null,t}function qf(n,t=Nn,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&ic(-1);const r=ro(t);let a;try{a=n(...s)}finally{ro(r),i._d&&ic(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function bi(n,t,e,i){const s=n.dirs,r=t&&t.dirs;for(let a=0;a<s.length;a++){const o=s[a];r&&(o.oldValue=r[a].value);let l=o.dir[i];l&&(ti(),wn(l,e,8,[n.el,o,n,t]),ei())}}function Zf(n,t){if(Je){let e=Je.provides;const i=Je.parent&&Je.parent.provides;i===e&&(e=Je.provides=Object.create(i)),e[n]=t}}function Qr(n,t,e=!1){const i=Yp();if(i||vs){let s=vs?vs._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&Zt(t)?t.call(i&&i.proxy):t}}const Kf=Symbol.for("v-scx"),jf=()=>Qr(Kf);function Wo(n,t,e){return Du(n,t,e)}function Du(n,t,e=fe){const{immediate:i,deep:s,flush:r,once:a}=e,o=He({},e),l=t&&i||!t&&r!=="post";let c;if(lr){if(r==="sync"){const f=jf();c=f.__watcherHandles||(f.__watcherHandles=[])}else if(!l){const f=()=>{};return f.stop=On,f.resume=On,f.pause=On,f}}const h=Je;o.call=(f,v,_)=>wn(f,h,v,_);let u=!1;r==="post"?o.scheduler=f=>{$e(f,h&&h.suspense)}:r!=="sync"&&(u=!0,o.scheduler=(f,v)=>{v?f():ml(f)}),o.augmentJob=f=>{t&&(f.flags|=4),u&&(f.flags|=2,h&&(f.id=h.uid,f.i=h))};const d=Hf(n,t,o);return lr&&(c?c.push(d):l&&d()),d}function Jf(n,t,e){const i=this.proxy,s=Me(n)?n.includes(".")?Iu(i,n):()=>i[n]:n.bind(i,i);let r;Zt(t)?r=t:(r=t.handler,e=t);const a=mr(this),o=Du(s,r.bind(i),e);return a(),o}function Iu(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const $f=Symbol("_vte"),Qf=n=>n.__isTeleport,Xo=Symbol("_leaveCb");function gl(n,t){n.shapeFlag&6&&n.component?(n.transition=t,gl(n.component.subTree,t)):n.shapeFlag&128?(n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)):n.transition=t}function Uu(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function ql(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const oo=new WeakMap;function Ks(n,t,e,i,s=!1){if(Wt(n)){n.forEach((_,m)=>Ks(_,t&&(Wt(t)?t[m]:t),e,i,s));return}if(js(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Ks(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?Ml(i.component):i.el,a=s?null:r,{i:o,r:l}=n,c=t&&t.r,h=o.refs===fe?o.refs={}:o.refs,u=o.setupState,d=ie(u),f=u===fe?nu:_=>ql(h,_)?!1:se(d,_),v=(_,m)=>!(m&&ql(h,m));if(c!=null&&c!==l){if(Zl(t),Me(c))h[c]=null,f(c)&&(u[c]=null);else if(Ge(c)){const _=t;v(c,_.k)&&(c.value=null),_.k&&(h[_.k]=null)}}if(Zt(l))pr(l,o,12,[a,h]);else{const _=Me(l),m=Ge(l);if(_||m){const p=()=>{if(n.f){const y=_?f(l)?u[l]:h[l]:v()||!n.k?l.value:h[n.k];if(s)Wt(y)&&sl(y,r);else if(Wt(y))y.includes(r)||y.push(r);else if(_)h[l]=[r],f(l)&&(u[l]=h[l]);else{const M=[r];v(l,n.k)&&(l.value=M),n.k&&(h[n.k]=M)}}else _?(h[l]=a,f(l)&&(u[l]=a)):m&&(v(l,n.k)&&(l.value=a),n.k&&(h[n.k]=a))};if(a){const y=()=>{p(),oo.delete(n)};y.id=-1,oo.set(n,y),$e(y,e)}else Zl(n),p()}}}function Zl(n){const t=oo.get(n);t&&(t.flags|=8,oo.delete(n))}So().requestIdleCallback;So().cancelIdleCallback;const js=n=>!!n.type.__asyncLoader,Nu=n=>n.type.__isKeepAlive;function tp(n,t){Fu(n,"a",t)}function ep(n,t){Fu(n,"da",t)}function Fu(n,t,e=Je){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(Eo(t,i,e),e){let s=e.parent;for(;s&&s.parent;)Nu(s.parent.vnode)&&np(i,t,e,s),s=s.parent}}function np(n,t,e,i){const s=Eo(t,n,i,!0);_l(()=>{sl(i[t],s)},e)}function Eo(n,t,e=Je,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...a)=>{ti();const o=mr(e),l=wn(t,e,n,a);return o(),ei(),l});return i?s.unshift(r):s.push(r),r}}const si=n=>(t,e=Je)=>{(!lr||n==="sp")&&Eo(n,(...i)=>t(...i),e)},ip=si("bm"),Ou=si("m"),sp=si("bu"),rp=si("u"),op=si("bum"),_l=si("um"),ap=si("sp"),lp=si("rtg"),cp=si("rtc");function hp(n,t=Je){Eo("ec",n,t)}const up=Symbol.for("v-ndc");function ri(n,t,e,i){let s;const r=e,a=Wt(n);if(a||Me(n)){const o=a&&Fi(n);let l=!1,c=!1;o&&(l=!fn(n),c=ni(n),n=bo(n)),s=new Array(n.length);for(let h=0,u=n.length;h<u;h++)s[h]=t(l?c?Ms(bn(n[h])):bn(n[h]):n[h],h,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let o=0;o<n;o++)s[o]=t(o+1,o,void 0,r)}else if(ae(n))if(n[Symbol.iterator])s=Array.from(n,(o,l)=>t(o,l,void 0,r));else{const o=Object.keys(n);s=new Array(o.length);for(let l=0,c=o.length;l<c;l++){const h=o[l];s[l]=t(n[h],h,l,r)}}else s=[];return s}const Ba=n=>n?rd(n)?Ml(n):Ba(n.parent):null,Js=He(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Ba(n.parent),$root:n=>Ba(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>zu(n),$forceUpdate:n=>n.f||(n.f=()=>{ml(n.update)}),$nextTick:n=>n.n||(n.n=Wf.bind(n.proxy)),$watch:n=>Jf.bind(n)}),Yo=(n,t)=>n!==fe&&!n.__isScriptSetup&&se(n,t),dp={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:a,type:o,appContext:l}=n;if(t[0]!=="$"){const d=a[t];if(d!==void 0)switch(d){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(Yo(i,t))return a[t]=1,i[t];if(s!==fe&&se(s,t))return a[t]=2,s[t];if(se(r,t))return a[t]=3,r[t];if(e!==fe&&se(e,t))return a[t]=4,e[t];za&&(a[t]=0)}}const c=Js[t];let h,u;if(c)return t==="$attrs"&&ze(n.attrs,"get",""),c(n);if((h=o.__cssModules)&&(h=h[t]))return h;if(e!==fe&&se(e,t))return a[t]=4,e[t];if(u=l.config.globalProperties,se(u,t))return u[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return Yo(s,t)?(s[t]=e,!0):i!==fe&&se(i,t)?(i[t]=e,!0):se(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:a}},o){let l;return!!(e[o]||n!==fe&&o[0]!=="$"&&se(n,o)||Yo(t,o)||se(r,o)||se(i,o)||se(Js,o)||se(s.config.globalProperties,o)||(l=a.__cssModules)&&l[o])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:se(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function Kl(n){return Wt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let za=!0;function fp(n){const t=zu(n),e=n.proxy,i=n.ctx;za=!1,t.beforeCreate&&jl(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:a,watch:o,provide:l,inject:c,created:h,beforeMount:u,mounted:d,beforeUpdate:f,updated:v,activated:_,deactivated:m,beforeDestroy:p,beforeUnmount:y,destroyed:M,unmounted:S,render:L,renderTracked:w,renderTriggered:C,errorCaptured:G,serverPrefetch:E,expose:A,inheritAttrs:K,components:j,directives:ct,filters:F}=t;if(c&&pp(c,i,null),a)for(const et in a){const J=a[et];Zt(J)&&(i[et]=J.bind(e))}if(s){const et=s.call(e,e);ae(et)&&(n.data=dl(et))}if(za=!0,r)for(const et in r){const J=r[et],it=Zt(J)?J.bind(e,e):Zt(J.get)?J.get.bind(e,e):On,ot=!Zt(J)&&Zt(J.set)?J.set.bind(e):On,dt=Ws({get:it,set:ot});Object.defineProperty(i,et,{enumerable:!0,configurable:!0,get:()=>dt.value,set:ht=>dt.value=ht})}if(o)for(const et in o)Bu(o[et],i,e,et);if(l){const et=Zt(l)?l.call(e):l;Reflect.ownKeys(et).forEach(J=>{Zf(J,et[J])})}h&&jl(h,n,"c");function Y(et,J){Wt(J)?J.forEach(it=>et(it.bind(e))):J&&et(J.bind(e))}if(Y(ip,u),Y(Ou,d),Y(sp,f),Y(rp,v),Y(tp,_),Y(ep,m),Y(hp,G),Y(cp,w),Y(lp,C),Y(op,y),Y(_l,S),Y(ap,E),Wt(A))if(A.length){const et=n.exposed||(n.exposed={});A.forEach(J=>{Object.defineProperty(et,J,{get:()=>e[J],set:it=>e[J]=it,enumerable:!0})})}else n.exposed||(n.exposed={});L&&n.render===On&&(n.render=L),K!=null&&(n.inheritAttrs=K),j&&(n.components=j),ct&&(n.directives=ct),E&&Uu(n)}function pp(n,t,e=On){Wt(n)&&(n=ka(n));for(const i in n){const s=n[i];let r;ae(s)?"default"in s?r=Qr(s.from||i,s.default,!0):r=Qr(s.from||i):r=Qr(s),Ge(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:a=>r.value=a}):t[i]=r}}function jl(n,t,e){wn(Wt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function Bu(n,t,e,i){let s=i.includes(".")?Iu(e,i):()=>e[i];if(Me(n)){const r=t[n];Zt(r)&&Wo(s,r)}else if(Zt(n))Wo(s,n.bind(e));else if(ae(n))if(Wt(n))n.forEach(r=>Bu(r,t,e,i));else{const r=Zt(n.handler)?n.handler.bind(e):t[n.handler];Zt(r)&&Wo(s,r,n)}}function zu(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:a}}=n.appContext,o=r.get(t);let l;return o?l=o:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(c=>ao(l,c,a,!0)),ao(l,t,a)),ae(t)&&r.set(t,l),l}function ao(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&ao(n,r,e,!0),s&&s.forEach(a=>ao(n,a,e,!0));for(const a in t)if(!(i&&a==="expose")){const o=mp[a]||e&&e[a];n[a]=o?o(n[a],t[a]):t[a]}return n}const mp={data:Jl,props:$l,emits:$l,methods:Vs,computed:Vs,beforeCreate:Ye,created:Ye,beforeMount:Ye,mounted:Ye,beforeUpdate:Ye,updated:Ye,beforeDestroy:Ye,beforeUnmount:Ye,destroyed:Ye,unmounted:Ye,activated:Ye,deactivated:Ye,errorCaptured:Ye,serverPrefetch:Ye,components:Vs,directives:Vs,watch:_p,provide:Jl,inject:gp};function Jl(n,t){return t?n?function(){return He(Zt(n)?n.call(this,this):n,Zt(t)?t.call(this,this):t)}:t:n}function gp(n,t){return Vs(ka(n),ka(t))}function ka(n){if(Wt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function Ye(n,t){return n?[...new Set([].concat(n,t))]:t}function Vs(n,t){return n?He(Object.create(null),n,t):t}function $l(n,t){return n?Wt(n)&&Wt(t)?[...new Set([...n,...t])]:He(Object.create(null),Kl(n),Kl(t??{})):t}function _p(n,t){if(!n)return t;if(!t)return n;const e=He(Object.create(null),n);for(const i in t)e[i]=Ye(n[i],t[i]);return e}function ku(){return{app:null,config:{isNativeTag:nu,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let vp=0;function xp(n,t){return function(i,s=null){Zt(i)||(i=He({},i)),s!=null&&!ae(s)&&(s=null);const r=ku(),a=new WeakSet,o=[];let l=!1;const c=r.app={_uid:vp++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:$p,get config(){return r.config},set config(h){},use(h,...u){return a.has(h)||(h&&Zt(h.install)?(a.add(h),h.install(c,...u)):Zt(h)&&(a.add(h),h(c,...u))),c},mixin(h){return r.mixins.includes(h)||r.mixins.push(h),c},component(h,u){return u?(r.components[h]=u,c):r.components[h]},directive(h,u){return u?(r.directives[h]=u,c):r.directives[h]},mount(h,u,d){if(!l){const f=c._ceVNode||Bn(i,s);return f.appContext=r,d===!0?d="svg":d===!1&&(d=void 0),n(f,h,d),l=!0,c._container=h,h.__vue_app__=c,Ml(f.component)}},onUnmount(h){o.push(h)},unmount(){l&&(wn(o,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(h,u){return r.provides[h]=u,c},runWithContext(h){const u=vs;vs=c;try{return h()}finally{vs=u}}};return c}}let vs=null;const yp=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${yn(t)}Modifiers`]||n[`${Vi(t)}Modifiers`];function Mp(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||fe;let s=e;const r=t.startsWith("update:"),a=r&&yp(i,t.slice(7));a&&(a.trim&&(s=e.map(h=>Me(h)?h.trim():h)),a.number&&(s=e.map(of)));let o,l=i[o=Bo(t)]||i[o=Bo(yn(t))];!l&&r&&(l=i[o=Bo(Vi(t))]),l&&wn(l,n,6,s);const c=i[o+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[o])return;n.emitted[o]=!0,wn(c,n,6,s)}}const Sp=new WeakMap;function Gu(n,t,e=!1){const i=e?Sp:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let a={},o=!1;if(!Zt(n)){const l=c=>{const h=Gu(c,t,!0);h&&(o=!0,He(a,h))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!o?(ae(n)&&i.set(n,null),null):(Wt(r)?r.forEach(l=>a[l]=null):He(a,r),ae(n)&&i.set(n,a),a)}function To(n,t){return!n||!xo(t)?!1:(t=t.slice(2).replace(/Once$/,""),se(n,t[0].toLowerCase()+t.slice(1))||se(n,Vi(t))||se(n,t))}function Ql(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:a,attrs:o,emit:l,render:c,renderCache:h,props:u,data:d,setupState:f,ctx:v,inheritAttrs:_}=n,m=ro(n);let p,y;try{if(e.shapeFlag&4){const S=s||i,L=S;p=Pn(c.call(L,S,h,u,f,d,v)),y=o}else{const S=t;p=Pn(S.length>1?S(u,{attrs:o,slots:a,emit:l}):S(u,null)),y=t.props?o:bp(o)}}catch(S){$s.length=0,wo(S,n,1),p=Bn(xi)}let M=p;if(y&&_!==!1){const S=Object.keys(y),{shapeFlag:L}=M;S.length&&L&7&&(r&&S.some(yo)&&(y=wp(y,r)),M=Ss(M,y,!1,!0))}return e.dirs&&(M=Ss(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(e.dirs):e.dirs),e.transition&&gl(M,e.transition),p=M,ro(m),p}const bp=n=>{let t;for(const e in n)(e==="class"||e==="style"||xo(e))&&((t||(t={}))[e]=n[e]);return t},wp=(n,t)=>{const e={};for(const i in n)(!yo(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function Ep(n,t,e){const{props:i,children:s,component:r}=n,{props:a,children:o,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?tc(i,a,c):!!a;if(l&8){const h=t.dynamicProps;for(let u=0;u<h.length;u++){const d=h[u];if(Hu(a,i,d)&&!To(c,d))return!0}}}else return(s||o)&&(!o||!o.$stable)?!0:i===a?!1:i?a?tc(i,a,c):!0:!!a;return!1}function tc(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(Hu(t,n,r)&&!To(e,r))return!0}return!1}function Hu(n,t,e){const i=n[e],s=t[e];return e==="style"&&ae(i)&&ae(s)?!ol(i,s):i!==s}function Tp({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const Vu={},Wu=()=>Object.create(Vu),Xu=n=>Object.getPrototypeOf(n)===Vu;function Ap(n,t,e,i=!1){const s={},r=Wu();n.propsDefaults=Object.create(null),Yu(n,t,s,r);for(const a in n.propsOptions[0])a in s||(s[a]=void 0);e?n.props=i?s:If(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function Rp(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:a}}=n,o=ie(s),[l]=n.propsOptions;let c=!1;if((i||a>0)&&!(a&16)){if(a&8){const h=n.vnode.dynamicProps;for(let u=0;u<h.length;u++){let d=h[u];if(To(n.emitsOptions,d))continue;const f=t[d];if(l)if(se(r,d))f!==r[d]&&(r[d]=f,c=!0);else{const v=yn(d);s[v]=Ga(l,o,v,f,n,!1)}else f!==r[d]&&(r[d]=f,c=!0)}}}else{Yu(n,t,s,r)&&(c=!0);let h;for(const u in o)(!t||!se(t,u)&&((h=Vi(u))===u||!se(t,h)))&&(l?e&&(e[u]!==void 0||e[h]!==void 0)&&(s[u]=Ga(l,o,u,void 0,n,!0)):delete s[u]);if(r!==o)for(const u in r)(!t||!se(t,u))&&(delete r[u],c=!0)}c&&Jn(n.attrs,"set","")}function Yu(n,t,e,i){const[s,r]=n.propsOptions;let a=!1,o;if(t)for(let l in t){if(Ys(l))continue;const c=t[l];let h;s&&se(s,h=yn(l))?!r||!r.includes(h)?e[h]=c:(o||(o={}))[h]=c:To(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,a=!0)}if(r){const l=ie(e),c=o||fe;for(let h=0;h<r.length;h++){const u=r[h];e[u]=Ga(s,l,u,c[u],n,!se(c,u))}}return a}function Ga(n,t,e,i,s,r){const a=n[e];if(a!=null){const o=se(a,"default");if(o&&i===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&Zt(l)){const{propsDefaults:c}=s;if(e in c)i=c[e];else{const h=mr(s);i=c[e]=l.call(null,t),h()}}else i=l;s.ce&&s.ce._setProp(e,i)}a[0]&&(r&&!o?i=!1:a[1]&&(i===""||i===Vi(e))&&(i=!0))}return i}const Cp=new WeakMap;function qu(n,t,e=!1){const i=e?Cp:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,a={},o=[];let l=!1;if(!Zt(n)){const h=u=>{l=!0;const[d,f]=qu(u,t,!0);He(a,d),f&&o.push(...f)};!e&&t.mixins.length&&t.mixins.forEach(h),n.extends&&h(n.extends),n.mixins&&n.mixins.forEach(h)}if(!r&&!l)return ae(n)&&i.set(n,ms),ms;if(Wt(r))for(let h=0;h<r.length;h++){const u=yn(r[h]);ec(u)&&(a[u]=fe)}else if(r)for(const h in r){const u=yn(h);if(ec(u)){const d=r[h],f=a[u]=Wt(d)||Zt(d)?{type:d}:He({},d),v=f.type;let _=!1,m=!0;if(Wt(v))for(let p=0;p<v.length;++p){const y=v[p],M=Zt(y)&&y.name;if(M==="Boolean"){_=!0;break}else M==="String"&&(m=!1)}else _=Zt(v)&&v.name==="Boolean";f[0]=_,f[1]=m,(_||se(f,"default"))&&o.push(u)}}const c=[a,o];return ae(n)&&i.set(n,c),c}function ec(n){return n[0]!=="$"&&!Ys(n)}const vl=n=>n==="_"||n==="_ctx"||n==="$stable",xl=n=>Wt(n)?n.map(Pn):[Pn(n)],Pp=(n,t,e)=>{if(t._n)return t;const i=qf((...s)=>xl(t(...s)),e);return i._c=!1,i},Zu=(n,t,e)=>{const i=n._ctx;for(const s in n){if(vl(s))continue;const r=n[s];if(Zt(r))t[s]=Pp(s,r,i);else if(r!=null){const a=xl(r);t[s]=()=>a}}},Ku=(n,t)=>{const e=xl(t);n.slots.default=()=>e},ju=(n,t,e)=>{for(const i in t)(e||!vl(i))&&(n[i]=t[i])},Lp=(n,t,e)=>{const i=n.slots=Wu();if(n.vnode.shapeFlag&32){const s=t._;s?(ju(i,t,e),e&&lu(i,"_",s,!0)):Zu(t,i)}else t&&Ku(n,t)},Dp=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,a=fe;if(i.shapeFlag&32){const o=t._;o?e&&o===1?r=!1:ju(s,t,e):(r=!t.$stable,Zu(t,s)),a=t}else t&&(Ku(n,t),a={default:1});if(r)for(const o in s)!vl(o)&&a[o]==null&&delete s[o]},$e=Op;function Ip(n){return Up(n)}function Up(n,t){const e=So();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:a,createText:o,createComment:l,setText:c,setElementText:h,parentNode:u,nextSibling:d,setScopeId:f=On,insertStaticContent:v}=n,_=(g,I,N,V=null,B=null,tt=null,nt=void 0,b=null,x=!!I.dynamicChildren)=>{if(g===I)return;g&&!Ls(g,I)&&(V=At(g),ht(g,B,tt,!0),g=null),I.patchFlag===-2&&(x=!1,I.dynamicChildren=null);const{type:P,ref:W,shapeFlag:O}=I;switch(P){case Ao:m(g,I,N,V);break;case xi:p(g,I,N,V);break;case to:g==null&&y(I,N,V,nt);break;case De:j(g,I,N,V,B,tt,nt,b,x);break;default:O&1?L(g,I,N,V,B,tt,nt,b,x):O&6?ct(g,I,N,V,B,tt,nt,b,x):(O&64||O&128)&&P.process(g,I,N,V,B,tt,nt,b,x,Pt)}W!=null&&B?Ks(W,g&&g.ref,tt,I||g,!I):W==null&&g&&g.ref!=null&&Ks(g.ref,null,tt,g,!0)},m=(g,I,N,V)=>{if(g==null)i(I.el=o(I.children),N,V);else{const B=I.el=g.el;I.children!==g.children&&c(B,I.children)}},p=(g,I,N,V)=>{g==null?i(I.el=l(I.children||""),N,V):I.el=g.el},y=(g,I,N,V)=>{[g.el,g.anchor]=v(g.children,I,N,V,g.el,g.anchor)},M=({el:g,anchor:I},N,V)=>{let B;for(;g&&g!==I;)B=d(g),i(g,N,V),g=B;i(I,N,V)},S=({el:g,anchor:I})=>{let N;for(;g&&g!==I;)N=d(g),s(g),g=N;s(I)},L=(g,I,N,V,B,tt,nt,b,x)=>{if(I.type==="svg"?nt="svg":I.type==="math"&&(nt="mathml"),g==null)w(I,N,V,B,tt,nt,b,x);else{const P=g.el&&g.el._isVueCE?g.el:null;try{P&&P._beginPatch(),E(g,I,B,tt,nt,b,x)}finally{P&&P._endPatch()}}},w=(g,I,N,V,B,tt,nt,b)=>{let x,P;const{props:W,shapeFlag:O,transition:H,dirs:at}=g;if(x=g.el=a(g.type,tt,W&&W.is,W),O&8?h(x,g.children):O&16&&G(g.children,x,null,V,B,qo(g,tt),nt,b),at&&bi(g,null,V,"created"),C(x,g,g.scopeId,nt,V),W){for(const ut in W)ut!=="value"&&!Ys(ut)&&r(x,ut,null,W[ut],tt,V);"value"in W&&r(x,"value",null,W.value,tt),(P=W.onVnodeBeforeMount)&&Tn(P,V,g)}at&&bi(g,null,V,"beforeMount");const rt=Np(B,H);rt&&H.beforeEnter(x),i(x,I,N),((P=W&&W.onVnodeMounted)||rt||at)&&$e(()=>{try{P&&Tn(P,V,g),rt&&H.enter(x),at&&bi(g,null,V,"mounted")}finally{}},B)},C=(g,I,N,V,B)=>{if(N&&f(g,N),V)for(let tt=0;tt<V.length;tt++)f(g,V[tt]);if(B){let tt=B.subTree;if(I===tt||td(tt.type)&&(tt.ssContent===I||tt.ssFallback===I)){const nt=B.vnode;C(g,nt,nt.scopeId,nt.slotScopeIds,B.parent)}}},G=(g,I,N,V,B,tt,nt,b,x=0)=>{for(let P=x;P<g.length;P++){const W=g[P]=b?jn(g[P]):Pn(g[P]);_(null,W,I,N,V,B,tt,nt,b)}},E=(g,I,N,V,B,tt,nt)=>{const b=I.el=g.el;let{patchFlag:x,dynamicChildren:P,dirs:W}=I;x|=g.patchFlag&16;const O=g.props||fe,H=I.props||fe;let at;if(N&&wi(N,!1),(at=H.onVnodeBeforeUpdate)&&Tn(at,N,I,g),W&&bi(I,g,N,"beforeUpdate"),N&&wi(N,!0),(O.innerHTML&&H.innerHTML==null||O.textContent&&H.textContent==null)&&h(b,""),P?A(g.dynamicChildren,P,b,N,V,qo(I,B),tt):nt||J(g,I,b,null,N,V,qo(I,B),tt,!1),x>0){if(x&16)K(b,O,H,N,B);else if(x&2&&O.class!==H.class&&r(b,"class",null,H.class,B),x&4&&r(b,"style",O.style,H.style,B),x&8){const rt=I.dynamicProps;for(let ut=0;ut<rt.length;ut++){const ft=rt[ut],wt=O[ft],k=H[ft];(k!==wt||ft==="value")&&r(b,ft,wt,k,B,N)}}x&1&&g.children!==I.children&&h(b,I.children)}else!nt&&P==null&&K(b,O,H,N,B);((at=H.onVnodeUpdated)||W)&&$e(()=>{at&&Tn(at,N,I,g),W&&bi(I,g,N,"updated")},V)},A=(g,I,N,V,B,tt,nt)=>{for(let b=0;b<I.length;b++){const x=g[b],P=I[b],W=x.el&&(x.type===De||!Ls(x,P)||x.shapeFlag&198)?u(x.el):N;_(x,P,W,null,V,B,tt,nt,!0)}},K=(g,I,N,V,B)=>{if(I!==N){if(I!==fe)for(const tt in I)!Ys(tt)&&!(tt in N)&&r(g,tt,I[tt],null,B,V);for(const tt in N){if(Ys(tt))continue;const nt=N[tt],b=I[tt];nt!==b&&tt!=="value"&&r(g,tt,b,nt,B,V)}"value"in N&&r(g,"value",I.value,N.value,B)}},j=(g,I,N,V,B,tt,nt,b,x)=>{const P=I.el=g?g.el:o(""),W=I.anchor=g?g.anchor:o("");let{patchFlag:O,dynamicChildren:H,slotScopeIds:at}=I;at&&(b=b?b.concat(at):at),g==null?(i(P,N,V),i(W,N,V),G(I.children||[],N,W,B,tt,nt,b,x)):O>0&&O&64&&H&&g.dynamicChildren&&g.dynamicChildren.length===H.length?(A(g.dynamicChildren,H,N,B,tt,nt,b),(I.key!=null||B&&I===B.subTree)&&Ju(g,I,!0)):J(g,I,N,W,B,tt,nt,b,x)},ct=(g,I,N,V,B,tt,nt,b,x)=>{I.slotScopeIds=b,g==null?I.shapeFlag&512?B.ctx.activate(I,N,V,nt,x):F(I,N,V,B,tt,nt,x):X(g,I,x)},F=(g,I,N,V,B,tt,nt)=>{const b=g.component=Xp(g,V,B);if(Nu(g)&&(b.ctx.renderer=Pt),qp(b,!1,nt),b.asyncDep){if(B&&B.registerDep(b,Y,nt),!g.el){const x=b.subTree=Bn(xi);p(null,x,I,N),g.placeholder=x.el}}else Y(b,g,I,N,B,tt,nt)},X=(g,I,N)=>{const V=I.component=g.component;if(Ep(g,I,N))if(V.asyncDep&&!V.asyncResolved){et(V,I,N);return}else V.next=I,V.update();else I.el=g.el,V.vnode=I},Y=(g,I,N,V,B,tt,nt)=>{const b=()=>{if(g.isMounted){let{next:O,bu:H,u:at,parent:rt,vnode:ut}=g;{const It=$u(g);if(It){O&&(O.el=ut.el,et(g,O,nt)),It.asyncDep.then(()=>{$e(()=>{g.isUnmounted||P()},B)});return}}let ft=O,wt;wi(g,!1),O?(O.el=ut.el,et(g,O,nt)):O=ut,H&&zo(H),(wt=O.props&&O.props.onVnodeBeforeUpdate)&&Tn(wt,rt,O,ut),wi(g,!0);const k=Ql(g),bt=g.subTree;g.subTree=k,_(bt,k,u(bt.el),At(bt),g,B,tt),O.el=k.el,ft===null&&Tp(g,k.el),at&&$e(at,B),(wt=O.props&&O.props.onVnodeUpdated)&&$e(()=>Tn(wt,rt,O,ut),B)}else{let O;const{el:H,props:at}=I,{bm:rt,m:ut,parent:ft,root:wt,type:k}=g,bt=js(I);wi(g,!1),rt&&zo(rt),!bt&&(O=at&&at.onVnodeBeforeMount)&&Tn(O,ft,I),wi(g,!0);{wt.ce&&wt.ce._hasShadowRoot()&&wt.ce._injectChildStyle(k,g.parent?g.parent.type:void 0);const It=g.subTree=Ql(g);_(null,It,N,V,g,B,tt),I.el=It.el}if(ut&&$e(ut,B),!bt&&(O=at&&at.onVnodeMounted)){const It=I;$e(()=>Tn(O,ft,It),B)}(I.shapeFlag&256||ft&&js(ft.vnode)&&ft.vnode.shapeFlag&256)&&g.a&&$e(g.a,B),g.isMounted=!0,I=N=V=null}};g.scope.on();const x=g.effect=new du(b);g.scope.off();const P=g.update=x.run.bind(x),W=g.job=x.runIfDirty.bind(x);W.i=g,W.id=g.uid,x.scheduler=()=>ml(W),wi(g,!0),P()},et=(g,I,N)=>{I.component=g;const V=g.vnode.props;g.vnode=I,g.next=null,Rp(g,I.props,V,N),Dp(g,I.children,N),ti(),Yl(g),ei()},J=(g,I,N,V,B,tt,nt,b,x=!1)=>{const P=g&&g.children,W=g?g.shapeFlag:0,O=I.children,{patchFlag:H,shapeFlag:at}=I;if(H>0){if(H&128){ot(P,O,N,V,B,tt,nt,b,x);return}else if(H&256){it(P,O,N,V,B,tt,nt,b,x);return}}at&8?(W&16&&Tt(P,B,tt),O!==P&&h(N,O)):W&16?at&16?ot(P,O,N,V,B,tt,nt,b,x):Tt(P,B,tt,!0):(W&8&&h(N,""),at&16&&G(O,N,V,B,tt,nt,b,x))},it=(g,I,N,V,B,tt,nt,b,x)=>{g=g||ms,I=I||ms;const P=g.length,W=I.length,O=Math.min(P,W);let H;for(H=0;H<O;H++){const at=I[H]=x?jn(I[H]):Pn(I[H]);_(g[H],at,N,null,B,tt,nt,b,x)}P>W?Tt(g,B,tt,!0,!1,O):G(I,N,V,B,tt,nt,b,x,O)},ot=(g,I,N,V,B,tt,nt,b,x)=>{let P=0;const W=I.length;let O=g.length-1,H=W-1;for(;P<=O&&P<=H;){const at=g[P],rt=I[P]=x?jn(I[P]):Pn(I[P]);if(Ls(at,rt))_(at,rt,N,null,B,tt,nt,b,x);else break;P++}for(;P<=O&&P<=H;){const at=g[O],rt=I[H]=x?jn(I[H]):Pn(I[H]);if(Ls(at,rt))_(at,rt,N,null,B,tt,nt,b,x);else break;O--,H--}if(P>O){if(P<=H){const at=H+1,rt=at<W?I[at].el:V;for(;P<=H;)_(null,I[P]=x?jn(I[P]):Pn(I[P]),N,rt,B,tt,nt,b,x),P++}}else if(P>H)for(;P<=O;)ht(g[P],B,tt,!0),P++;else{const at=P,rt=P,ut=new Map;for(P=rt;P<=H;P++){const _t=I[P]=x?jn(I[P]):Pn(I[P]);_t.key!=null&&ut.set(_t.key,P)}let ft,wt=0;const k=H-rt+1;let bt=!1,It=0;const Ut=new Array(k);for(P=0;P<k;P++)Ut[P]=0;for(P=at;P<=O;P++){const _t=g[P];if(wt>=k){ht(_t,B,tt,!0);continue}let Dt;if(_t.key!=null)Dt=ut.get(_t.key);else for(ft=rt;ft<=H;ft++)if(Ut[ft-rt]===0&&Ls(_t,I[ft])){Dt=ft;break}Dt===void 0?ht(_t,B,tt,!0):(Ut[Dt-rt]=P+1,Dt>=It?It=Dt:bt=!0,_(_t,I[Dt],N,null,B,tt,nt,b,x),wt++)}const Lt=bt?Fp(Ut):ms;for(ft=Lt.length-1,P=k-1;P>=0;P--){const _t=rt+P,Dt=I[_t],te=I[_t+1],pe=_t+1<W?te.el||Qu(te):V;Ut[P]===0?_(null,Dt,N,pe,B,tt,nt,b,x):bt&&(ft<0||P!==Lt[ft]?dt(Dt,N,pe,2):ft--)}}},dt=(g,I,N,V,B=null)=>{const{el:tt,type:nt,transition:b,children:x,shapeFlag:P}=g;if(P&6){dt(g.component.subTree,I,N,V);return}if(P&128){g.suspense.move(I,N,V);return}if(P&64){nt.move(g,I,N,Pt);return}if(nt===De){i(tt,I,N);for(let O=0;O<x.length;O++)dt(x[O],I,N,V);i(g.anchor,I,N);return}if(nt===to){M(g,I,N);return}if(V!==2&&P&1&&b)if(V===0)b.persisted&&!tt[Xo]?i(tt,I,N):(b.beforeEnter(tt),i(tt,I,N),$e(()=>b.enter(tt),B));else{const{leave:O,delayLeave:H,afterLeave:at}=b,rt=()=>{g.ctx.isUnmounted?s(tt):i(tt,I,N)},ut=()=>{const ft=tt._isLeaving||!!tt[Xo];tt._isLeaving&&tt[Xo](!0),b.persisted&&!ft?rt():O(tt,()=>{rt(),at&&at()})};H?H(tt,rt,ut):ut()}else i(tt,I,N)},ht=(g,I,N,V=!1,B=!1)=>{const{type:tt,props:nt,ref:b,children:x,dynamicChildren:P,shapeFlag:W,patchFlag:O,dirs:H,cacheIndex:at,memo:rt}=g;if(O===-2&&(B=!1),b!=null&&(ti(),Ks(b,null,N,g,!0),ei()),at!=null&&(I.renderCache[at]=void 0),W&256){I.ctx.deactivate(g);return}const ut=W&1&&H,ft=!js(g);let wt;if(ft&&(wt=nt&&nt.onVnodeBeforeUnmount)&&Tn(wt,I,g),W&6)yt(g.component,N,V);else{if(W&128){g.suspense.unmount(N,V);return}ut&&bi(g,null,I,"beforeUnmount"),W&64?g.type.remove(g,I,N,Pt,V):P&&!P.hasOnce&&(tt!==De||O>0&&O&64)?Tt(P,I,N,!1,!0):(tt===De&&O&384||!B&&W&16)&&Tt(x,I,N),V&&Q(g)}const k=rt!=null&&at==null;(ft&&(wt=nt&&nt.onVnodeUnmounted)||ut||k)&&$e(()=>{wt&&Tn(wt,I,g),ut&&bi(g,null,I,"unmounted"),k&&(g.el=null)},N)},Q=g=>{const{type:I,el:N,anchor:V,transition:B}=g;if(I===De){lt(N,V);return}if(I===to){S(g);return}const tt=()=>{s(N),B&&!B.persisted&&B.afterLeave&&B.afterLeave()};if(g.shapeFlag&1&&B&&!B.persisted){const{leave:nt,delayLeave:b}=B,x=()=>nt(N,tt);b?b(g.el,tt,x):x()}else tt()},lt=(g,I)=>{let N;for(;g!==I;)N=d(g),s(g),g=N;s(I)},yt=(g,I,N)=>{const{bum:V,scope:B,job:tt,subTree:nt,um:b,m:x,a:P}=g;nc(x),nc(P),V&&zo(V),B.stop(),tt&&(tt.flags|=8,ht(nt,g,I,N)),b&&$e(b,I),$e(()=>{g.isUnmounted=!0},I)},Tt=(g,I,N,V=!1,B=!1,tt=0)=>{for(let nt=tt;nt<g.length;nt++)ht(g[nt],I,N,V,B)},At=g=>{if(g.shapeFlag&6)return At(g.component.subTree);if(g.shapeFlag&128)return g.suspense.next();const I=d(g.anchor||g.el),N=I&&I[$f];return N?d(N):I};let zt=!1;const Ht=(g,I,N)=>{let V;g==null?I._vnode&&(ht(I._vnode,null,null,!0),V=I._vnode.component):_(I._vnode||null,g,I,null,null,null,N),I._vnode=g,zt||(zt=!0,Yl(V),Cu(),zt=!1)},Pt={p:_,um:ht,m:dt,r:Q,mt:F,mc:G,pc:J,pbc:A,n:At,o:n};return{render:Ht,hydrate:void 0,createApp:xp(Ht)}}function qo({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function wi({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function Np(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function Ju(n,t,e=!1){const i=n.children,s=t.children;if(Wt(i)&&Wt(s))for(let r=0;r<i.length;r++){const a=i[r];let o=s[r];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=s[r]=jn(s[r]),o.el=a.el),!e&&o.patchFlag!==-2&&Ju(a,o)),o.type===Ao&&(o.patchFlag===-1&&(o=s[r]=jn(o)),o.el=a.el),o.type===xi&&!o.el&&(o.el=a.el)}}function Fp(n){const t=n.slice(),e=[0];let i,s,r,a,o;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=e[e.length-1],n[s]<c){t[i]=s,e.push(i);continue}for(r=0,a=e.length-1;r<a;)o=r+a>>1,n[e[o]]<c?r=o+1:a=o;c<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,a=e[r-1];r-- >0;)e[r]=a,a=t[a];return e}function $u(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:$u(t)}function nc(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Qu(n){if(n.placeholder)return n.placeholder;const t=n.component;return t?Qu(t.subTree):null}const td=n=>n.__isSuspense;function Op(n,t){t&&t.pendingBranch?Wt(n)?t.effects.push(...n):t.effects.push(n):Yf(n)}const De=Symbol.for("v-fgt"),Ao=Symbol.for("v-txt"),xi=Symbol.for("v-cmt"),to=Symbol.for("v-stc"),$s=[];let on=null;function Ot(n=!1){$s.push(on=n?null:[])}function Bp(){$s.pop(),on=$s[$s.length-1]||null}let ar=1;function ic(n,t=!1){ar+=n,n<0&&on&&t&&(on.hasOnce=!0)}function ed(n){return n.dynamicChildren=ar>0?on||ms:null,Bp(),ar>0&&on&&on.push(n),n}function kt(n,t,e,i,s,r){return ed(D(n,t,e,i,s,r,!0))}function zp(n,t,e,i,s){return ed(Bn(n,t,e,i,s,!0))}function nd(n){return n?n.__v_isVNode===!0:!1}function Ls(n,t){return n.type===t.type&&n.key===t.key}const id=({key:n})=>n??null,eo=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?Me(n)||Ge(n)||Zt(n)?{i:Nn,r:n,k:t,f:!!e}:n:null);function D(n,t=null,e=null,i=0,s=null,r=n===De?0:1,a=!1,o=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&id(t),ref:t&&eo(t),scopeId:Lu,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Nn};return o?(yl(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=Me(e)?8:16),ar>0&&!a&&on&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&on.push(l),l}const Bn=kp;function kp(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===up)&&(n=xi),nd(n)){const o=Ss(n,t,!0);return e&&yl(o,e),ar>0&&!r&&on&&(o.shapeFlag&6?on[on.indexOf(n)]=o:on.push(o)),o.patchFlag=-2,o}if(Jp(n)&&(n=n.__vccOpts),t){t=Gp(t);let{class:o,style:l}=t;o&&!Me(o)&&(t.class=ge(o)),ae(l)&&(pl(l)&&!Wt(l)&&(l=He({},l)),t.style=Ui(l))}const a=Me(n)?1:td(n)?128:Qf(n)?64:ae(n)?4:Zt(n)?2:0;return D(n,t,e,i,s,a,r,!0)}function Gp(n){return n?pl(n)||Xu(n)?He({},n):n:null}function Ss(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:a,children:o,transition:l}=n,c=t?Hp(s||{},t):s,h={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&id(c),ref:t&&t.ref?e&&r?Wt(r)?r.concat(eo(t)):[r,eo(t)]:eo(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:o,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==De?a===-1?16:a|16:a,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Ss(n.ssContent),ssFallback:n.ssFallback&&Ss(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&gl(h,l.clone(h)),h}function sd(n=" ",t=0){return Bn(Ao,null,n,t)}function wr(n,t){const e=Bn(to,null,n);return e.staticCount=t,e}function ne(n="",t=!1){return t?(Ot(),zp(xi,null,n)):Bn(xi,null,n)}function Pn(n){return n==null||typeof n=="boolean"?Bn(xi):Wt(n)?Bn(De,null,n.slice()):nd(n)?jn(n):Bn(Ao,null,String(n))}function jn(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Ss(n)}function yl(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(Wt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),yl(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!Xu(t)?t._ctx=Nn:s===3&&Nn&&(Nn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else Zt(t)?(t={default:t,_ctx:Nn},e=32):(t=String(t),i&64?(e=16,t=[sd(t)]):e=8);n.children=t,n.shapeFlag|=e}function Hp(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=ge([t.class,i.class]));else if(s==="style")t.style=Ui([t.style,i.style]);else if(xo(s)){const r=t[s],a=i[s];a&&r!==a&&!(Wt(r)&&r.includes(a))?t[s]=r?[].concat(r,a):a:a==null&&r==null&&!yo(s)&&(t[s]=a)}else s!==""&&(t[s]=i[s])}return t}function Tn(n,t,e,i=null){wn(n,t,7,[e,i])}const Vp=ku();let Wp=0;function Xp(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||Vp,r={uid:Wp++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new pf(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:qu(i,s),emitsOptions:Gu(i,s),emit:null,emitted:null,propsDefaults:fe,inheritAttrs:i.inheritAttrs,ctx:fe,data:fe,props:fe,attrs:fe,slots:fe,refs:fe,setupState:fe,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=Mp.bind(null,r),n.ce&&n.ce(r),r}let Je=null;const Yp=()=>Je||Nn;let lo,Ha;{const n=So(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(a=>a(r)):s[0](r)}};lo=t("__VUE_INSTANCE_SETTERS__",e=>Je=e),Ha=t("__VUE_SSR_SETTERS__",e=>lr=e)}const mr=n=>{const t=Je;return lo(n),n.scope.on(),()=>{n.scope.off(),lo(t)}},sc=()=>{Je&&Je.scope.off(),lo(null)};function rd(n){return n.vnode.shapeFlag&4}let lr=!1;function qp(n,t=!1,e=!1){t&&Ha(t);const{props:i,children:s}=n.vnode,r=rd(n);Ap(n,i,r,t),Lp(n,s,e||t);const a=r?Zp(n,t):void 0;return t&&Ha(!1),a}function Zp(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,dp);const{setup:i}=e;if(i){ti();const s=n.setupContext=i.length>1?jp(n):null,r=mr(n),a=pr(i,n,0,[n.props,s]),o=su(a);if(ei(),r(),(o||n.sp)&&!js(n)&&Uu(n),o){if(a.then(sc,sc),t)return a.then(l=>{rc(n,l)}).catch(l=>{wo(l,n,0)});n.asyncDep=a}else rc(n,a)}else od(n)}function rc(n,t,e){Zt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:ae(t)&&(n.setupState=Tu(t)),od(n)}function od(n,t,e){const i=n.type;n.render||(n.render=i.render||On);{const s=mr(n);ti();try{fp(n)}finally{ei(),s()}}}const Kp={get(n,t){return ze(n,"get",""),n[t]}};function jp(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,Kp),slots:n.slots,emit:n.emit,expose:t}}function Ml(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Tu(Uf(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in Js)return Js[e](n)},has(t,e){return e in t||e in Js}})):n.proxy}function Jp(n){return Zt(n)&&"__vccOpts"in n}const Ws=(n,t)=>kf(n,t,lr),$p="3.5.38";/**
* @vue/runtime-dom v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Va;const oc=typeof window<"u"&&window.trustedTypes;if(oc)try{Va=oc.createPolicy("vue",{createHTML:n=>n})}catch{}const ad=Va?n=>Va.createHTML(n):n=>n,Qp="http://www.w3.org/2000/svg",tm="http://www.w3.org/1998/Math/MathML",Kn=typeof document<"u"?document:null,ac=Kn&&Kn.createElement("template"),em={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?Kn.createElementNS(Qp,n):t==="mathml"?Kn.createElementNS(tm,n):e?Kn.createElement(n,{is:e}):Kn.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Kn.createTextNode(n),createComment:n=>Kn.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Kn.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const a=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{ac.innerHTML=ad(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const o=ac.content;if(i==="svg"||i==="mathml"){const l=o.firstChild;for(;l.firstChild;)o.appendChild(l.firstChild);o.removeChild(l)}t.insertBefore(o,e)}return[a?a.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},nm=Symbol("_vtc");function im(n,t,e){const i=n[nm];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const lc=Symbol("_vod"),sm=Symbol("_vsh"),rm=Symbol(""),om=/(?:^|;)\s*display\s*:/;function am(n,t,e){const i=n.style,s=Me(e);let r=!1;if(e&&!s){if(t)if(Me(t))for(const a of t.split(";")){const o=a.slice(0,a.indexOf(":")).trim();e[o]==null&&Xs(i,o,"")}else for(const a in t)e[a]==null&&Xs(i,a,"");for(const a in e){a==="display"&&(r=!0);const o=e[a];o!=null?cm(n,a,!Me(t)&&t?t[a]:void 0,o)||Xs(i,a,o):Xs(i,a,"")}}else if(s){if(t!==e){const a=i[rm];a&&(e+=";"+a),i.cssText=e,r=om.test(e)}}else t&&n.removeAttribute("style");lc in n&&(n[lc]=r?i.display:"",n[sm]&&(i.display="none"))}const cc=/\s*!important$/;function Xs(n,t,e){if(Wt(e))e.forEach(i=>Xs(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))n.setProperty(t,e);else{const i=lm(n,t);cc.test(e)?n.setProperty(Vi(i),e.replace(cc,""),"important"):n[i]=e}}const hc=["Webkit","Moz","ms"],Zo={};function lm(n,t){const e=Zo[t];if(e)return e;let i=yn(t);if(i!=="filter"&&i in n)return Zo[t]=i;i=au(i);for(let s=0;s<hc.length;s++){const r=hc[s]+i;if(r in n)return Zo[t]=r}return t}function cm(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Me(i)&&e===i}const uc="http://www.w3.org/1999/xlink";function dc(n,t,e,i,s,r=df(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(uc,t.slice(6,t.length)):n.setAttributeNS(uc,t,e):e==null||r&&!cu(e)?n.removeAttribute(t):n.setAttribute(t,r?"":zn(e)?String(e):e)}function fc(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?ad(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const o=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(o!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let a=!1;if(e===""||e==null){const o=typeof n[t];o==="boolean"?e=cu(e):e==null&&o==="string"?(e="",a=!0):o==="number"&&(e=0,a=!0)}try{n[t]=e}catch{}a&&n.removeAttribute(s||t)}function hm(n,t,e,i){n.addEventListener(t,e,i)}function um(n,t,e,i){n.removeEventListener(t,e,i)}const pc=Symbol("_vei");function dm(n,t,e,i,s=null){const r=n[pc]||(n[pc]={}),a=r[t];if(i&&a)a.value=i;else{const[o,l]=fm(t);if(i){const c=r[t]=gm(i,s);hm(n,o,c,l)}else a&&(um(n,o,a,l),r[t]=void 0)}}const mc=/(?:Once|Passive|Capture)$/;function fm(n){let t;if(mc.test(n)){t={};let i;for(;i=n.match(mc);)n=n.slice(0,n.length-i[0].length),t[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Vi(n.slice(2)),t]}let Ko=0;const pm=Promise.resolve(),mm=()=>Ko||(pm.then(()=>Ko=0),Ko=Date.now());function gm(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(Wt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const a=s.slice(),o=[i];for(let l=0;l<a.length&&!i._stopped;l++){const c=a[l];c&&wn(c,t,5,o)}}else wn(s,t,5,[i])};return e.value=n,e.attached=mm(),e}const gc=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,_m=(n,t,e,i,s,r)=>{const a=s==="svg";t==="class"?im(n,i,a):t==="style"?am(n,e,i):xo(t)?yo(t)||dm(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):vm(n,t,i,a))?(fc(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&dc(n,t,i,a,r,t!=="value")):n._isVueCE&&(xm(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!Me(i)))?fc(n,yn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),dc(n,t,i,a))};function vm(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&gc(t)&&Zt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return gc(t)&&Me(e)?!1:t in n}function xm(n,t){const e=n._def.props;if(!e)return!1;const i=yn(t);return Array.isArray(e)?e.some(s=>yn(s)===i):Object.keys(e).some(s=>yn(s)===i)}const ym=He({patchProp:_m},em);let _c;function Mm(){return _c||(_c=Ip(ym))}const Sm=(...n)=>{const t=Mm().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=wm(i);if(!s)return;const r=t._component;!Zt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const a=e(s,!1,bm(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),a},t};function bm(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function wm(n){return Me(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sl="160",Em=0,vc=1,Tm=2,ld=1,cd=2,Zn=3,yi=0,Qe=1,_n=2,gi=0,xs=1,xc=2,yc=3,Mc=4,Am=5,Di=100,Rm=101,Cm=102,Sc=103,bc=104,Pm=200,Lm=201,Dm=202,Im=203,Wa=204,Xa=205,Um=206,Nm=207,Fm=208,Om=209,Bm=210,zm=211,km=212,Gm=213,Hm=214,Vm=0,Wm=1,Xm=2,co=3,Ym=4,qm=5,Zm=6,Km=7,hd=0,jm=1,Jm=2,_i=0,$m=1,Qm=2,tg=3,eg=4,ng=5,ig=6,ud=300,bs=301,ws=302,Ya=303,qa=304,Ro=306,Za=1e3,vn=1001,Ka=1002,Ke=1003,wc=1004,jo=1005,hn=1006,sg=1007,cr=1008,vi=1009,rg=1010,og=1011,bl=1012,dd=1013,pi=1014,mi=1015,hr=1016,fd=1017,pd=1018,Oi=1020,ag=1021,xn=1023,lg=1024,cg=1025,Bi=1026,Es=1027,hg=1028,md=1029,ug=1030,gd=1031,_d=1033,Jo=33776,$o=33777,Qo=33778,ta=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,vd=36196,Cc=37492,Pc=37496,Lc=37808,Dc=37809,Ic=37810,Uc=37811,Nc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,kc=37817,Gc=37818,Hc=37819,Vc=37820,Wc=37821,ea=36492,Xc=36494,Yc=36495,dg=36283,qc=36284,Zc=36285,Kc=36286,xd=3e3,zi=3001,fg=3200,pg=3201,yd=0,mg=1,dn="",Ne="srgb",ii="srgb-linear",wl="display-p3",Co="display-p3-linear",ho="linear",me="srgb",uo="rec709",fo="p3",Yi=7680,jc=519,gg=512,_g=513,vg=514,Md=515,xg=516,yg=517,Mg=518,Sg=519,ja=35044,Jc="300 es",Ja=1035,$n=2e3,po=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $c=1234567;const Qs=Math.PI/180,ur=180/Math.PI;function Qn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function El(n,t){return(n%t+t)%t}function bg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function wg(n,t,e){return n!==t?(e-n)/(t-n):0}function tr(n,t,e){return(1-e)*n+e*t}function Eg(n,t,e,i){return tr(n,t,1-Math.exp(-e*i))}function Tg(n,t=1){return t-Math.abs(El(n,t*2)-t)}function Ag(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Rg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Cg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pg(n,t){return n+Math.random()*(t-n)}function Lg(n){return n*(.5-Math.random())}function Dg(n){n!==void 0&&($c=n);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ig(n){return n*Qs}function Ug(n){return n*ur}function $a(n){return(n&n-1)===0&&n!==0}function Ng(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fg(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qc={DEG2RAD:Qs,RAD2DEG:ur,generateUUID:Qn,clamp:Ie,euclideanModulo:El,mapLinear:bg,inverseLerp:wg,lerp:tr,damp:Eg,pingpong:Tg,smoothstep:Ag,smootherstep:Rg,randInt:Cg,randFloat:Pg,randFloatSpread:Lg,seededRandom:Dg,degToRad:Ig,radToDeg:Ug,isPowerOfTwo:$a,ceilPowerOfTwo:Ng,floorPowerOfTwo:mo,setQuaternionFromProperEuler:Fg,normalize:re,denormalize:In};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,i,s,r,a,o,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],_=s[0],m=s[3],p=s[6],y=s[1],M=s[4],S=s[7],L=s[2],w=s[5],C=s[8];return r[0]=a*_+o*y+l*L,r[3]=a*m+o*M+l*w,r[6]=a*p+o*S+l*C,r[1]=c*_+h*y+u*L,r[4]=c*m+h*M+u*w,r[7]=c*p+h*S+u*C,r[2]=d*_+f*y+v*L,r[5]=d*m+f*M+v*w,r[8]=d*p+f*S+v*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,v=e*u+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const na=new Qt;function Sd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Og(){const n=go("canvas");return n.style.display="block",n}const th={};function er(n){n in th||(th[n]=!0,console.warn(n))}const eh=new Qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nh=new Qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Er={[ii]:{transfer:ho,primaries:uo,toReference:n=>n,fromReference:n=>n},[Ne]:{transfer:me,primaries:uo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Co]:{transfer:ho,primaries:fo,toReference:n=>n.applyMatrix3(nh),fromReference:n=>n.applyMatrix3(eh)},[wl]:{transfer:me,primaries:fo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(nh),fromReference:n=>n.applyMatrix3(eh).convertLinearToSRGB()}},Bg=new Set([ii,Co]),oe={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Bg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=Er[t].toReference,s=Er[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Er[n].primaries},getTransfer:function(n){return n===dn?ho:Er[n].transfer}};function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qi;class bd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=go("canvas")),qi.width=t.width,qi.height=t.height;const i=qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=go("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ys(e[i]/255)*255):e[i]=ys(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zg=0;class wd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Qn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sa(s[a].image)):r.push(sa(s[a]))}else r=sa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kg=0;class tn extends As{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,i=vn,s=vn,r=hn,a=cr,o=xn,l=vi,c=tn.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Qn(),this.name="",this.source=new wd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===zi?Ne:dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ne?zi:xd}set encoding(t){er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===zi?Ne:dn}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=ud;tn.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,S=(f+1)/2,L=(p+1)/2,w=(h+d)/4,C=(u+_)/4,G=(v+m)/4;return M>S&&M>L?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=C/i):S>L?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=G/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=G/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gg extends As{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(er("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===zi?Ne:dn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new wd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends Gg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ed extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hg extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],v=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==v){let m=1-o;const p=l*d+c*f+h*v+u*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const L=Math.sqrt(M),w=Math.atan2(L,p*y);m=Math.sin(m*w)/L,o=Math.sin(o*w)/L}const S=o*y;if(l=l*m+d*S,c=c*m+f*S,h=h*m+v*S,u=u*m+_*S,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ra=new R,ih=new gr;class _r{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Ar.subVectors(this.max,Ds),Zi.subVectors(t.a,Ds),Ki.subVectors(t.b,Ds),ji.subVectors(t.c,Ds),oi.subVectors(Ki,Zi),ai.subVectors(ji,Ki),Ei.subVectors(Zi,ji);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];return!oa(e,Zi,Ki,ji,Ar)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Zi,Ki,ji,Ar))?!1:(Rr.crossVectors(oi,ai),e=[Rr.x,Rr.y,Rr.z],oa(e,Zi,Ki,ji,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vn=[new R,new R,new R,new R,new R,new R,new R,new R],pn=new R,Tr=new _r,Zi=new R,Ki=new R,ji=new R,oi=new R,ai=new R,Ei=new R,Ds=new R,Ar=new R,Rr=new R,Ti=new R;function oa(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Vg=new _r,Is=new R,aa=new R;class Po{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Vg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Is,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(aa)),this.expandByPoint(Is.copy(t.center).sub(aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new R,la=new R,Cr=new R,li=new R,ca=new R,Pr=new R,ha=new R;class Td{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){la.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(la);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=li.dot(this.direction),l=-li.dot(Cr),c=li.lengthSq(),h=Math.abs(1-a*a);let u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=r*h,u>=0)if(d>=-v)if(d<=v){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(la).addScaledVector(Cr,d),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){ca.subVectors(e,t),Pr.subVectors(i,t),ha.crossVectors(ca,Pr);let a=this.direction.dot(ha),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,t);const l=o*this.direction.dot(Pr.crossVectors(li,Pr));if(l<0)return null;const c=o*this.direction.dot(ca.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(ha);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,v,_,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,v,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,v,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,_=c*u;e[0]=d+_*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,v=o*h,_=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,v=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,v=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wg,t,Xg)}lookAt(t,e,i){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ci.crossVectors(i,nn),ci.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ci.crossVectors(i,nn)),ci.normalize(),Lr.crossVectors(nn,ci),s[0]=ci.x,s[4]=Lr.x,s[8]=nn.x,s[1]=ci.y,s[5]=Lr.y,s[9]=nn.y,s[2]=ci.z,s[6]=Lr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],_=i[6],m=i[10],p=i[14],y=i[3],M=i[7],S=i[11],L=i[15],w=s[0],C=s[4],G=s[8],E=s[12],A=s[1],K=s[5],j=s[9],ct=s[13],F=s[2],X=s[6],Y=s[10],et=s[14],J=s[3],it=s[7],ot=s[11],dt=s[15];return r[0]=a*w+o*A+l*F+c*J,r[4]=a*C+o*K+l*X+c*it,r[8]=a*G+o*j+l*Y+c*ot,r[12]=a*E+o*ct+l*et+c*dt,r[1]=h*w+u*A+d*F+f*J,r[5]=h*C+u*K+d*X+f*it,r[9]=h*G+u*j+d*Y+f*ot,r[13]=h*E+u*ct+d*et+f*dt,r[2]=v*w+_*A+m*F+p*J,r[6]=v*C+_*K+m*X+p*it,r[10]=v*G+_*j+m*Y+p*ot,r[14]=v*E+_*ct+m*et+p*dt,r[3]=y*w+M*A+S*F+L*J,r[7]=y*C+M*K+S*X+L*it,r[11]=y*G+M*j+S*Y+L*ot,r[15]=y*E+M*ct+S*et+L*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],_=t[7],m=t[11],p=t[15];return v*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],_=t[13],m=t[14],p=t[15],y=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,M=v*d*c-h*m*c-v*l*f+a*m*f+h*l*p-a*d*p,S=h*_*c-v*u*c+v*o*f-a*_*f-h*o*p+a*u*p,L=v*u*l-h*_*l-v*o*d+a*_*d+h*o*m-a*u*m,w=e*y+i*M+s*S+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=y*C,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*C,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*C,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*C,t[4]=M*C,t[5]=(h*m*r-v*d*r+v*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(v*l*r-a*m*r-v*s*c+e*m*c+a*s*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*C,t[8]=S*C,t[9]=(v*u*r-h*_*r-v*i*f+e*_*f+h*i*p-e*u*p)*C,t[10]=(a*_*r-v*o*r+v*i*c-e*_*c-a*i*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*C,t[12]=L*C,t[13]=(h*_*s-v*u*s+v*i*d-e*_*d-h*i*m+e*u*m)*C,t[14]=(v*o*s-a*_*s-v*i*l+e*_*l+a*i*m-e*o*m)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,v=r*u,_=a*h,m=a*u,p=o*u,y=l*c,M=l*h,S=l*u,L=i.x,w=i.y,C=i.z;return s[0]=(1-(_+p))*L,s[1]=(f+S)*L,s[2]=(v-M)*L,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(v+M)*C,s[9]=(m-y)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ji.set(s[0],s[1],s[2]).length();const a=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const c=1/r,h=1/a,u=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=$n){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,v;if(o===$n)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===po)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=$n){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h;let v,_;if(o===$n)v=(a+r)*u,_=-2*u;else if(o===po)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ji=new R,mn=new xe,Wg=new R(0,0,0),Xg=new R(1,1,1),ci=new R,Lr=new R,nn=new R,sh=new xe,rh=new gr;class Lo{constructor(t=0,e=0,i=0,s=Lo.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lo.DEFAULT_ORDER="XYZ";class Ad{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yg=0;const oh=new R,$i=new gr,Xn=new xe,Dr=new R,Us=new R,qg=new R,Zg=new gr,ah=new R(1,0,0),lh=new R(0,1,0),ch=new R(0,0,1),Kg={type:"added"},jg={type:"removed"};class Ee extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new R,e=new Lo,i=new gr,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Qt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ad,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dr.copy(t):Dr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Us,Dr,this.up):Xn.lookAt(Dr,Us,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Xn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Kg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jg)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new R(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new R,Yn=new R,ua=new R,qn=new R,Qi=new R,ts=new R,hh=new R,da=new R,fa=new R,pa=new R;let Ir=!1;class un{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gn.subVectors(s,e),Yn.subVectors(i,e),ua.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Yn),l=gn.dot(ua),c=Yn.dot(Yn),h=Yn.dot(ua),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getUV(t,e,i,s,r,a,o,l){return Ir===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ir=!0),this.getInterpolation(t,e,i,s,r,a,o,l)}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static isFrontFacing(t,e,i,s){return gn.subVectors(i,e),Yn.subVectors(t,e),gn.cross(Yn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),gn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Ir===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ir=!0),un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,i),ts.subVectors(r,i),da.subVectors(t,i);const l=Qi.dot(da),c=ts.dot(da);if(l<=0&&c<=0)return e.copy(i);fa.subVectors(t,s);const h=Qi.dot(fa),u=ts.dot(fa);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Qi,a);pa.subVectors(t,r);const f=Qi.dot(pa),v=ts.dot(pa);if(v>=0&&f<=v)return e.copy(r);const _=f*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(ts,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return hh.subVectors(r,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(hh,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(i).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function ma(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=El(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ma(a,r,t+1/3),this.g=ma(a,r,t),this.b=ma(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=Rd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return oe.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ie(Be.r*255,0,255))*65536+Math.round(Ie(Be.g*255,0,255))*256+Math.round(Ie(Be.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Be.copy(this),e);const i=Be.r,s=Be.g,r=Be.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ne){oe.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,i=Be.g,s=Be.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ur);const i=tr(hi.h,Ur.h,e),s=tr(hi.s,Ur.s,e),r=tr(hi.l,Ur.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Kt;Kt.NAMES=Rd;let Jg=0;class Wi extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=xs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Xa&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class le extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new R,Nr=new gt;class Sn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ja,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=In(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ja&&(t.usage=this.usage),t}}class Cd extends Sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Pd extends Sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ee extends Sn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let $g=0;const ln=new xe,ga=new Ee,es=new R,sn=new _r,Ns=new _r,Le=new R;class Te extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sd(t)?Pd:Cd)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,i){return ln.makeTranslation(t,e,i),this.applyMatrix4(ln),this}scale(t,e,i){return ln.makeScale(t,e,i),this.applyMatrix4(ln),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(sn.min,Ns.min),sn.expandByPoint(Le),Le.addVectors(sn.max,Ns.max),sn.expandByPoint(Le)):(sn.expandByPoint(Ns.min),sn.expandByPoint(Ns.max))}sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Le.add(es)),s=Math.max(s,i.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<o;A++)c[A]=new R,h[A]=new R;const u=new R,d=new R,f=new R,v=new gt,_=new gt,m=new gt,p=new R,y=new R;function M(A,K,j){u.fromArray(s,A*3),d.fromArray(s,K*3),f.fromArray(s,j*3),v.fromArray(a,A*2),_.fromArray(a,K*2),m.fromArray(a,j*2),d.sub(u),f.sub(u),_.sub(v),m.sub(v);const ct=1/(_.x*m.y-m.x*_.y);isFinite(ct)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(ct),y.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(ct),c[A].add(p),c[K].add(p),c[j].add(p),h[A].add(y),h[K].add(y),h[j].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let A=0,K=S.length;A<K;++A){const j=S[A],ct=j.start,F=j.count;for(let X=ct,Y=ct+F;X<Y;X+=3)M(i[X+0],i[X+1],i[X+2])}const L=new R,w=new R,C=new R,G=new R;function E(A){C.fromArray(r,A*3),G.copy(C);const K=c[A];L.copy(K),L.sub(C.multiplyScalar(C.dot(K))).normalize(),w.crossVectors(G,K);const ct=w.dot(h[A])<0?-1:1;l[A*4]=L.x,l[A*4+1]=L.y,l[A*4+2]=L.z,l[A*4+3]=ct}for(let A=0,K=S.length;A<K;++A){const j=S[A],ct=j.start,F=j.count;for(let X=ct,Y=ct+F;X<Y;X+=3)E(i[X+0]),E(i[X+1]),E(i[X+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new Sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uh=new xe,Ai=new Td,Fr=new Po,dh=new R,ns=new R,is=new R,ss=new R,_a=new R,Or=new R,Br=new gt,zr=new gt,kr=new gt,fh=new R,ph=new R,mh=new R,Gr=new R,Hr=new R;class st extends Ee{constructor(t=new Te,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(_a.fromBufferAttribute(u,t),a?Or.addScaledVector(_a,h):Or.addScaledVector(_a.sub(e),h))}e.add(Or)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Fr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Fr,dh)===null||Ai.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(uh),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,L=M;S<L;S+=3){const w=o.getX(S),C=o.getX(S+1),G=o.getX(S+2);s=Vr(this,p,t,i,c,h,u,w,C,G),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const y=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);s=Vr(this,a,t,i,c,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){const m=d[v],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,L=M;S<L;S+=3){const w=S,C=S+1,G=S+2;s=Vr(this,p,t,i,c,h,u,w,C,G),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const y=m,M=m+1,S=m+2;s=Vr(this,a,t,i,c,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Qg(n,t,e,i,s,r,a,o){let l;if(t.side===Qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:n}}function Vr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ns),n.getVertexPosition(l,is),n.getVertexPosition(c,ss);const h=Qg(n,t,e,i,ns,is,ss,Gr);if(h){s&&(Br.fromBufferAttribute(s,o),zr.fromBufferAttribute(s,l),kr.fromBufferAttribute(s,c),h.uv=un.getInterpolation(Gr,ns,is,ss,Br,zr,kr,new gt)),r&&(Br.fromBufferAttribute(r,o),zr.fromBufferAttribute(r,l),kr.fromBufferAttribute(r,c),h.uv1=un.getInterpolation(Gr,ns,is,ss,Br,zr,kr,new gt),h.uv2=h.uv1),a&&(fh.fromBufferAttribute(a,o),ph.fromBufferAttribute(a,l),mh.fromBufferAttribute(a,c),h.normal=un.getInterpolation(Gr,ns,is,ss,fh,ph,mh,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};un.getNormal(ns,is,ss,u.normal),h.face=u}return h}class Bt extends Te{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function v(_,m,p,y,M,S,L,w,C,G,E){const A=S/C,K=L/G,j=S/2,ct=L/2,F=w/2,X=C+1,Y=G+1;let et=0,J=0;const it=new R;for(let ot=0;ot<Y;ot++){const dt=ot*K-ct;for(let ht=0;ht<X;ht++){const Q=ht*A-j;it[_]=Q*y,it[m]=dt*M,it[p]=F,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[p]=w>0?1:-1,h.push(it.x,it.y,it.z),u.push(ht/C),u.push(1-ot/G),et+=1}}for(let ot=0;ot<G;ot++)for(let dt=0;dt<C;dt++){const ht=d+dt+X*ot,Q=d+dt+X*(ot+1),lt=d+(dt+1)+X*(ot+1),yt=d+(dt+1)+X*ot;l.push(ht,Q,yt),l.push(Q,lt,yt),J+=6}o.addGroup(f,J,E),f+=J,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function qe(n){const t={};for(let e=0;e<n.length;e++){const i=Ts(n[e]);for(const s in i)t[s]=i[s]}return t}function t0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ld(n){return n.getRenderTarget()===null?n.outputColorSpace:oe.workingColorSpace}const e0={clone:Ts,merge:qe};var n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Tl extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class rn extends Tl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,os=1;class s0 extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(rs,os,t,e);s.layers=this.layers,this.add(s);const r=new rn(rs,os,t,e);r.layers=this.layers,this.add(r);const a=new rn(rs,os,t,e);a.layers=this.layers,this.add(a);const o=new rn(rs,os,t,e);o.layers=this.layers,this.add(o);const l=new rn(rs,os,t,e);l.layers=this.layers,this.add(l);const c=new rn(rs,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Dd extends tn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class r0 extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(er("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===zi?Ne:dn),this.texture=new Dd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bt(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:gi});r.uniforms.tEquirect.value=e;const a=new st(s,r),o=e.minFilter;return e.minFilter===cr&&(e.minFilter=hn),new s0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const va=new R,o0=new R,a0=new Qt;class Pi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=va.subVectors(i,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(va),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||a0.getNormalMatrix(t),s=this.coplanarPoint(va).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Po,Wr=new R;class Al{constructor(t=new Pi,e=new Pi,i=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],_=s[10],m=s[11],p=s[12],y=s[13],M=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,m-f,S-p).normalize(),i[1].setComponents(l+r,d+c,m+f,S+p).normalize(),i[2].setComponents(l+a,d+h,m+v,S+y).normalize(),i[3].setComponents(l-a,d-h,m-v,S-y).normalize(),i[4].setComponents(l-o,d-u,m-_,S-M).normalize(),e===$n)i[5].setComponents(l+o,d+u,m+_,S+M).normalize();else if(e===po)i[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Id(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function l0(n,t){const e=t.isWebGL2,i=new WeakMap;function s(c,h){const u=c.array,d=c.usage,f=u.byteLength,v=n.createBuffer();n.bindBuffer(h,v),n.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=n.SHORT;else if(u instanceof Uint32Array)_=n.UNSIGNED_INT;else if(u instanceof Int32Array)_=n.INT;else if(u instanceof Int8Array)_=n.BYTE;else if(u instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){const d=h.array,f=h._updateRange,v=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&v.length===0&&n.bufferSubData(u,0,d),v.length!==0){for(let _=0,m=v.length;_<m;_++){const p=v[_];e?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}class cn extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*d-a;for(let M=0;M<c;M++){const S=M*u-r;v.push(S,-y,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const M=y+c*p,S=y+c*(p+1),L=y+1+c*(p+1),w=y+1+c*p;f.push(M,S,w),f.push(S,L,w)}this.setIndex(f),this.setAttribute("position",new ee(v,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.widthSegments,t.heightSegments)}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`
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
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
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
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a_=`PhysicalMaterial material;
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
#endif`,l_=`struct PhysicalMaterial {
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
}`,c_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,m_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,__=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b_=`#ifdef USE_MORPHNORMALS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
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
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,D_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,$_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,_v=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,Dv=`#define STANDARD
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
}`,Iv=`#define STANDARD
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
}`,Uv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Fv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,zv=`uniform vec3 color;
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
}`,kv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:d0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:_0,batching_vertex:v0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:b0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:L0,common:D0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:z0,colorspace_pars_fragment:k0,envmap_fragment:G0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:n_,envmap_vertex:X0,fog_vertex:Y0,fog_pars_vertex:q0,fog_fragment:Z0,fog_pars_fragment:K0,gradientmap_pars_fragment:j0,lightmap_fragment:J0,lightmap_pars_fragment:$0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:t_,lights_pars_begin:e_,lights_toon_fragment:i_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:o_,lights_physical_fragment:a_,lights_physical_pars_fragment:l_,lights_fragment_begin:c_,lights_fragment_maps:h_,lights_fragment_end:u_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:__,map_particle_fragment:v_,map_particle_pars_fragment:x_,metalnessmap_fragment:y_,metalnessmap_pars_fragment:M_,morphcolor_vertex:S_,morphnormal_vertex:b_,morphtarget_pars_vertex:w_,morphtarget_vertex:E_,normal_fragment_begin:T_,normal_fragment_maps:A_,normal_pars_fragment:R_,normal_pars_vertex:C_,normal_vertex:P_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:D_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:N_,opaque_fragment:F_,packing:O_,premultiplied_alpha_fragment:B_,project_vertex:z_,dithering_fragment:k_,dithering_pars_fragment:G_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:Y_,shadowmask_pars_fragment:q_,skinbase_vertex:Z_,skinning_pars_vertex:K_,skinning_vertex:j_,skinnormal_vertex:J_,specularmap_fragment:$_,specularmap_pars_fragment:Q_,tonemapping_fragment:tv,tonemapping_pars_fragment:ev,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:ov,worldpos_vertex:av,background_vert:lv,background_frag:cv,backgroundCube_vert:hv,backgroundCube_frag:uv,cube_vert:dv,cube_frag:fv,depth_vert:pv,depth_frag:mv,distanceRGBA_vert:gv,distanceRGBA_frag:_v,equirect_vert:vv,equirect_frag:xv,linedashed_vert:yv,linedashed_frag:Mv,meshbasic_vert:Sv,meshbasic_frag:bv,meshlambert_vert:wv,meshlambert_frag:Ev,meshmatcap_vert:Tv,meshmatcap_frag:Av,meshnormal_vert:Rv,meshnormal_frag:Cv,meshphong_vert:Pv,meshphong_frag:Lv,meshphysical_vert:Dv,meshphysical_frag:Iv,meshtoon_vert:Uv,meshtoon_frag:Nv,points_vert:Fv,points_frag:Ov,shadow_vert:Bv,shadow_frag:zv,sprite_vert:kv,sprite_frag:Gv},mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ln={basic:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:qe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:qe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:qe([mt.points,mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:qe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:qe([mt.common,mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:qe([mt.sprite,mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:qe([mt.common,mt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:qe([mt.lights,mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ln.physical={uniforms:qe([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Xr={r:0,b:0,g:0};function Hv(n,t,e,i,s,r,a){const o=new Kt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(m,p){let y=!1,M=p.isScene===!0?p.background:null;M&&M.isTexture&&(M=(p.backgroundBlurriness>0?e:t).get(M)),M===null?_(o,l):M&&M.isColor&&(_(M,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Ro)?(h===void 0&&(h=new st(new Bt(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Ts(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=oe.getTransfer(M.colorSpace)!==me,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new st(new cn(2,2),new Gi({name:"BackgroundMaterial",uniforms:Ts(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Xr,Ld(n)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:v}}function Vv(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null);let c=l,h=!1;function u(F,X,Y,et,J){let it=!1;if(a){const ot=_(et,Y,X);c!==ot&&(c=ot,f(c.object)),it=p(F,et,Y,J),it&&y(F,et,Y,J)}else{const ot=X.wireframe===!0;(c.geometry!==et.id||c.program!==Y.id||c.wireframe!==ot)&&(c.geometry=et.id,c.program=Y.id,c.wireframe=ot,it=!0)}J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(it||h)&&(h=!1,G(F,X,Y,et),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(F){return i.isWebGL2?n.bindVertexArray(F):r.bindVertexArrayOES(F)}function v(F){return i.isWebGL2?n.deleteVertexArray(F):r.deleteVertexArrayOES(F)}function _(F,X,Y){const et=Y.wireframe===!0;let J=o[F.id];J===void 0&&(J={},o[F.id]=J);let it=J[X.id];it===void 0&&(it={},J[X.id]=it);let ot=it[et];return ot===void 0&&(ot=m(d()),it[et]=ot),ot}function m(F){const X=[],Y=[],et=[];for(let J=0;J<s;J++)X[J]=0,Y[J]=0,et[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Y,attributeDivisors:et,object:F,attributes:{},index:null}}function p(F,X,Y,et){const J=c.attributes,it=X.attributes;let ot=0;const dt=Y.getAttributes();for(const ht in dt)if(dt[ht].location>=0){const lt=J[ht];let yt=it[ht];if(yt===void 0&&(ht==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),ht==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;ot++}return c.attributesNum!==ot||c.index!==et}function y(F,X,Y,et){const J={},it=X.attributes;let ot=0;const dt=Y.getAttributes();for(const ht in dt)if(dt[ht].location>=0){let lt=it[ht];lt===void 0&&(ht==="instanceMatrix"&&F.instanceMatrix&&(lt=F.instanceMatrix),ht==="instanceColor"&&F.instanceColor&&(lt=F.instanceColor));const yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),J[ht]=yt,ot++}c.attributes=J,c.attributesNum=ot,c.index=et}function M(){const F=c.newAttributes;for(let X=0,Y=F.length;X<Y;X++)F[X]=0}function S(F){L(F,0)}function L(F,X){const Y=c.newAttributes,et=c.enabledAttributes,J=c.attributeDivisors;Y[F]=1,et[F]===0&&(n.enableVertexAttribArray(F),et[F]=1),J[F]!==X&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,X),J[F]=X)}function w(){const F=c.newAttributes,X=c.enabledAttributes;for(let Y=0,et=X.length;Y<et;Y++)X[Y]!==F[Y]&&(n.disableVertexAttribArray(Y),X[Y]=0)}function C(F,X,Y,et,J,it,ot){ot===!0?n.vertexAttribIPointer(F,X,Y,J,it):n.vertexAttribPointer(F,X,Y,et,J,it)}function G(F,X,Y,et){if(i.isWebGL2===!1&&(F.isInstancedMesh||et.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const J=et.attributes,it=Y.getAttributes(),ot=X.defaultAttributeValues;for(const dt in it){const ht=it[dt];if(ht.location>=0){let Q=J[dt];if(Q===void 0&&(dt==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),dt==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){const lt=Q.normalized,yt=Q.itemSize,Tt=e.get(Q);if(Tt===void 0)continue;const At=Tt.buffer,zt=Tt.type,Ht=Tt.bytesPerElement,Pt=i.isWebGL2===!0&&(zt===n.INT||zt===n.UNSIGNED_INT||Q.gpuType===dd);if(Q.isInterleavedBufferAttribute){const Mt=Q.data,g=Mt.stride,I=Q.offset;if(Mt.isInstancedInterleavedBuffer){for(let N=0;N<ht.locationSize;N++)L(ht.location+N,Mt.meshPerAttribute);F.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let N=0;N<ht.locationSize;N++)S(ht.location+N);n.bindBuffer(n.ARRAY_BUFFER,At);for(let N=0;N<ht.locationSize;N++)C(ht.location+N,yt/ht.locationSize,zt,lt,g*Ht,(I+yt/ht.locationSize*N)*Ht,Pt)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<ht.locationSize;Mt++)L(ht.location+Mt,Q.meshPerAttribute);F.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<ht.locationSize;Mt++)S(ht.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let Mt=0;Mt<ht.locationSize;Mt++)C(ht.location+Mt,yt/ht.locationSize,zt,lt,yt*Ht,yt/ht.locationSize*Mt*Ht,Pt)}}else if(ot!==void 0){const lt=ot[dt];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(ht.location,lt);break;case 3:n.vertexAttrib3fv(ht.location,lt);break;case 4:n.vertexAttrib4fv(ht.location,lt);break;default:n.vertexAttrib1fv(ht.location,lt)}}}}w()}function E(){j();for(const F in o){const X=o[F];for(const Y in X){const et=X[Y];for(const J in et)v(et[J].object),delete et[J];delete X[Y]}delete o[F]}}function A(F){if(o[F.id]===void 0)return;const X=o[F.id];for(const Y in X){const et=X[Y];for(const J in et)v(et[J].object),delete et[J];delete X[Y]}delete o[F.id]}function K(F){for(const X in o){const Y=o[X];if(Y[F.id]===void 0)continue;const et=Y[F.id];for(const J in et)v(et[J].object),delete et[J];delete Y[F.id]}}function j(){ct(),h=!0,c!==l&&(c=l,f(c.object))}function ct(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:j,resetDefaultState:ct,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:K,initAttributes:M,enableAttribute:S,disableUnusedAttributes:w}}function Wv(n,t,e,i){const s=i.isWebGL2;let r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,v;if(s)f=n,v="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[v](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<d;v++)this.render(h[v],u[v]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let v=0;for(let _=0;_<d;_++)v+=u[_];e.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Xv(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,S=a||t.has("OES_texture_float"),L=M&&S,w=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:M,floatFragmentTextures:S,floatVertexTextures:L,maxSamples:w}}function Yv(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Pi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,M=y*4;let S=p.clippingState||null;l.value=S,S=h(v,d,M,f);for(let L=0;L!==M;++L)S[L]=e[L];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=f;M!==_;++M,S+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function qv(n){let t=new WeakMap;function e(a,o){return o===Ya?a.mapping=bs:o===qa&&(a.mapping=ws),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ya||o===qa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new r0(l.height/2);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Ud extends Tl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const fs=4,gh=[.125,.215,.35,.446,.526,.582],Ii=20,xa=new Ud,_h=new Kt;let ya=null,Ma=0,Sa=0;const Li=(1+Math.sqrt(5))/2,as=1/Li,vh=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Li,as),new R(0,Li,-as),new R(as,0,Li),new R(-as,0,Li),new R(Li,as,0),new R(-Li,as,0)];class xh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,Ma,Sa),t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:hr,format:xn,colorSpace:ii,depthBuffer:!1},s=yh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zv(r)),this._blurMaterial=Kv(r,t,e)}return s}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,i,s){const o=new rn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_h),h.toneMapping=_i,h.autoClear=!1;const f=new le({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),v=new st(new Bt,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(_h),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Yr(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===bs||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Yr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,xa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vh[(s-1)%vh.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ii-1),_=r/v,m=isFinite(r)?1+Math.floor(h*_):Ii;m>Ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);const p=[];let y=0;for(let C=0;C<Ii;++C){const G=C/_,E=Math.exp(-G*G/2);p.push(E),C===0?y+=E:C<m&&(y+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-i;const S=this._sizeLods[s],L=3*S*(s>M-fs?s-M+fs:0),w=4*(this._cubeSize-S);Yr(e,L,w,3*S,2*S),l.setRenderTarget(e),l.render(u,xa)}}function Zv(n){const t=[],e=[],i=[];let s=n;const r=n-fs+1+gh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-fs?l=gh[a-n+fs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,_=3,m=2,p=1,y=new Float32Array(_*v*f),M=new Float32Array(m*v*f),S=new Float32Array(p*v*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,G=w>2?0:-1,E=[C,G,0,C+2/3,G,0,C+2/3,G+1,0,C,G,0,C+2/3,G+1,0,C,G+1,0];y.set(E,_*v*w),M.set(d,m*v*w);const A=[w,w,w,w,w,w];S.set(A,p*v*w)}const L=new Te;L.setAttribute("position",new Sn(y,_)),L.setAttribute("uv",new Sn(M,m)),L.setAttribute("faceIndex",new Sn(S,p)),t.push(L),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yh(n,t,e){const i=new ki(n,t,e);return i.texture.mapping=Ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Kv(n,t,e){const i=new Float32Array(Ii),s=new R(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Mh(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Sh(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function jv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ya||l===qa,h=l===bs||l===ws;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new xh(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new xh(n));const d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Jv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $v(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const _=d.morphAttributes[v];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const v in d)t.update(d[v],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const _=f[v];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,v=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let M=0,S=y.length;M<S;M+=3){const L=y[M+0],w=y[M+1],C=y[M+2];d.push(L,w,w,C,C,L)}}else if(v!==void 0){const y=v.array;_=v.version;for(let M=0,S=y.length/3-1;M<S;M+=3){const L=M+0,w=M+1,C=M+2;d.push(L,w,w,C,C,L)}}else return;const m=new(Sd(d)?Pd:Cd)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Qv(n,t,e,i){const s=i.isWebGL2;let r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,v){n.drawElements(r,v,o,f*l),e.update(v,r,1)}function u(f,v,_){if(_===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,v,o,f*l,_),e.update(v,r,_)}function d(f,v,_){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,v[p]);else{m.multiDrawElementsWEBGL(r,v,0,o,f,0,_);let p=0;for(let y=0;y<_;y++)p+=v[y];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function tx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,t){return n[0]-t[0]}function nx(n,t){return Math.abs(t[1])-Math.abs(n[1])}function ix(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,a=new _e,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=v!==void 0?v.length:0;let m=r.get(h);if(m===void 0||m.count!==_){let X=function(){ct.dispose(),r.delete(h),h.removeEventListener("dispose",X)};var f=X;m!==void 0&&m.texture.dispose();const M=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,L=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],G=h.morphAttributes.color||[];let E=0;M===!0&&(E=1),S===!0&&(E=2),L===!0&&(E=3);let A=h.attributes.position.count*E,K=1;A>t.maxTextureSize&&(K=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const j=new Float32Array(A*K*4*_),ct=new Ed(j,A,K,_);ct.type=mi,ct.needsUpdate=!0;const F=E*4;for(let Y=0;Y<_;Y++){const et=w[Y],J=C[Y],it=G[Y],ot=A*K*4*Y;for(let dt=0;dt<et.count;dt++){const ht=dt*F;M===!0&&(a.fromBufferAttribute(et,dt),j[ot+ht+0]=a.x,j[ot+ht+1]=a.y,j[ot+ht+2]=a.z,j[ot+ht+3]=0),S===!0&&(a.fromBufferAttribute(J,dt),j[ot+ht+4]=a.x,j[ot+ht+5]=a.y,j[ot+ht+6]=a.z,j[ot+ht+7]=0),L===!0&&(a.fromBufferAttribute(it,dt),j[ot+ht+8]=a.x,j[ot+ht+9]=a.y,j[ot+ht+10]=a.z,j[ot+ht+11]=it.itemSize===4?a.w:1)}}m={count:_,texture:ct,size:new gt(A,K)},r.set(h,m),h.addEventListener("dispose",X)}let p=0;for(let M=0;M<d.length;M++)p+=d[M];const y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const v=d===void 0?0:d.length;let _=i[h.id];if(_===void 0||_.length!==v){_=[];for(let S=0;S<v;S++)_[S]=[S,0];i[h.id]=_}for(let S=0;S<v;S++){const L=_[S];L[0]=S,L[1]=d[S]}_.sort(nx);for(let S=0;S<8;S++)S<v&&_[S][1]?(o[S][0]=_[S][0],o[S][1]=_[S][1]):(o[S][0]=Number.MAX_SAFE_INTEGER,o[S][1]=0);o.sort(ex);const m=h.morphAttributes.position,p=h.morphAttributes.normal;let y=0;for(let S=0;S<8;S++){const L=o[S],w=L[0],C=L[1];w!==Number.MAX_SAFE_INTEGER&&C?(m&&h.getAttribute("morphTarget"+S)!==m[w]&&h.setAttribute("morphTarget"+S,m[w]),p&&h.getAttribute("morphNormal"+S)!==p[w]&&h.setAttribute("morphNormal"+S,p[w]),s[S]=C,y+=C):(m&&h.hasAttribute("morphTarget"+S)===!0&&h.deleteAttribute("morphTarget"+S),p&&h.hasAttribute("morphNormal"+S)===!0&&h.deleteAttribute("morphNormal"+S),s[S]=0)}const M=h.morphTargetsRelative?1:1-y;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function sx(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Nd extends tn{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Bi,h!==Bi&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bi&&(i=pi),i===void 0&&h===Es&&(i=Oi),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Fd=new tn,Od=new Nd(1,1);Od.compareFunction=Md;const Bd=new Ed,zd=new Hg,kd=new Dd,bh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function Rs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=bh[s];if(r===void 0&&(r=new Float32Array(s),bh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Do(n,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function lx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function cx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Ah.set(i),n.uniformMatrix2fv(this.addr,!1,Ah),Re(e,i)}}function hx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Th.set(i),n.uniformMatrix3fv(this.addr,!1,Th),Re(e,i)}}function ux(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Eh.set(i),n.uniformMatrix4fv(this.addr,!1,Eh),Re(e,i)}}function dx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function gx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function yx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Od:Fd;e.setTexture2D(t||r,s)}function Mx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zd,s)}function Sx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||kd,s)}function bx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bd,s)}function wx(n){switch(n){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}function Ex(n,t){n.uniform1fv(this.addr,t)}function Tx(n,t){const e=Rs(t,this.size,2);n.uniform2fv(this.addr,e)}function Ax(n,t){const e=Rs(t,this.size,3);n.uniform3fv(this.addr,e)}function Rx(n,t){const e=Rs(t,this.size,4);n.uniform4fv(this.addr,e)}function Cx(n,t){const e=Rs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Px(n,t){const e=Rs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Lx(n,t){const e=Rs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Dx(n,t){n.uniform1iv(this.addr,t)}function Ix(n,t){n.uniform2iv(this.addr,t)}function Ux(n,t){n.uniform3iv(this.addr,t)}function Nx(n,t){n.uniform4iv(this.addr,t)}function Fx(n,t){n.uniform1uiv(this.addr,t)}function Ox(n,t){n.uniform2uiv(this.addr,t)}function Bx(n,t){n.uniform3uiv(this.addr,t)}function zx(n,t){n.uniform4uiv(this.addr,t)}function kx(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fd,r[a])}function Gx(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zd,r[a])}function Hx(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||kd,r[a])}function Vx(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bd,r[a])}function Wx(n){switch(n){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Ix;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}class Xx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}}class Yx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}}class qx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function Rh(n,t){n.seq.push(t),n.map[t.id]=t}function Zx(n,t,e){const i=n.name,s=i.length;for(ba.lastIndex=0;;){const r=ba.exec(i),a=ba.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rh(e,c===void 0?new Xx(o,n,t):new Yx(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new qx(o),Rh(e,u)),e=u}}}class no{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Zx(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Ch(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Kx=37297;let jx=0;function Jx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function $x(n){const t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(n);let i;switch(t===e?i="":t===fo&&e===uo?i="LinearDisplayP3ToLinearSRGB":t===uo&&e===fo&&(i="LinearSRGBToLinearDisplayP3"),n){case ii:case Co:return[i,"LinearTransferOETF"];case Ne:case wl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ph(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Jx(n.getShaderSource(t),a)}else return s}function Qx(n,t){const e=$x(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ty(n,t){let e;switch(t){case $m:e="Linear";break;case Qm:e="Reinhard";break;case tg:e="OptimizedCineon";break;case eg:e="ACESFilmic";break;case ig:e="AgX";break;case ng:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ey(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ps).join(`
`)}function ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ps).join(`
`)}function iy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ps(n){return n!==""}function Lh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(n){return n.replace(ry,ay)}const oy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ay(n,t){let e=qt[t];if(e===void 0){const i=oy.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}const ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(n){return n.replace(ly,cy)}function cy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function uy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case bs:case ws:t="ENVMAP_TYPE_CUBE";break;case Ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function fy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hd:t="ENVMAP_BLENDING_MULTIPLY";break;case jm:t="ENVMAP_BLENDING_MIX";break;case Jm:t="ENVMAP_BLENDING_ADD";break}return t}function py(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function my(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=hy(e),c=uy(e),h=dy(e),u=fy(e),d=py(e),f=e.isWebGL2?"":ey(e),v=ny(e),_=iy(r),m=s.createProgram();let p,y,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ps).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ps).join(`
`),y.length>0&&(y+=`
`)):(p=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),y=[f,Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?qt.tonemapping_pars_fragment:"",e.toneMapping!==_i?ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=Qa(a),a=Lh(a,e),a=Dh(a,e),o=Qa(o),o=Lh(o,e),o=Dh(o,e),a=Ih(a),o=Ih(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const S=M+p+a,L=M+y+o,w=Ch(s,s.VERTEX_SHADER,S),C=Ch(s,s.FRAGMENT_SHADER,L);s.attachShader(m,w),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function G(j){if(n.debug.checkShaderErrors){const ct=s.getProgramInfoLog(m).trim(),F=s.getShaderInfoLog(w).trim(),X=s.getShaderInfoLog(C).trim();let Y=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,C);else{const J=Ph(s,w,"vertex"),it=Ph(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+ct+`
`+J+`
`+it)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(F===""||X==="")&&(et=!1);et&&(j.diagnostics={runnable:Y,programLog:ct,vertexShader:{log:F,prefix:p},fragmentShader:{log:X,prefix:y}})}s.deleteShader(w),s.deleteShader(C),E=new no(s,m),A=sy(s,m)}let E;this.getUniforms=function(){return E===void 0&&G(this),E};let A;this.getAttributes=function(){return A===void 0&&G(this),A};let K=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(m,Kx)),K},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}let gy=0;class _y{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new vy(t),e.set(t,i)),i}}class vy{constructor(t){this.id=gy++,this.code=t,this.usedTimes=0}}function xy(n,t,e,i,s,r,a){const o=new Ad,l=new _y,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return E===0?"uv":`uv${E}`}function m(E,A,K,j,ct){const F=j.fog,X=ct.geometry,Y=E.isMeshStandardMaterial?j.environment:null,et=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),J=et&&et.mapping===Ro?et.image.height:null,it=v[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=ot!==void 0?ot.length:0;let ht=0;X.morphAttributes.position!==void 0&&(ht=1),X.morphAttributes.normal!==void 0&&(ht=2),X.morphAttributes.color!==void 0&&(ht=3);let Q,lt,yt,Tt;if(it){const Ve=Ln[it];Q=Ve.vertexShader,lt=Ve.fragmentShader}else Q=E.vertexShader,lt=E.fragmentShader,l.update(E),yt=l.getVertexShaderID(E),Tt=l.getFragmentShaderID(E);const At=n.getRenderTarget(),zt=ct.isInstancedMesh===!0,Ht=ct.isBatchedMesh===!0,Pt=!!E.map,Mt=!!E.matcap,g=!!et,I=!!E.aoMap,N=!!E.lightMap,V=!!E.bumpMap,B=!!E.normalMap,tt=!!E.displacementMap,nt=!!E.emissiveMap,b=!!E.metalnessMap,x=!!E.roughnessMap,P=E.anisotropy>0,W=E.clearcoat>0,O=E.iridescence>0,H=E.sheen>0,at=E.transmission>0,rt=P&&!!E.anisotropyMap,ut=W&&!!E.clearcoatMap,ft=W&&!!E.clearcoatNormalMap,wt=W&&!!E.clearcoatRoughnessMap,k=O&&!!E.iridescenceMap,bt=O&&!!E.iridescenceThicknessMap,It=H&&!!E.sheenColorMap,Ut=H&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,_t=!!E.specularColorMap,Dt=!!E.specularIntensityMap,te=at&&!!E.transmissionMap,pe=at&&!!E.thicknessMap,Jt=!!E.gradientMap,pt=!!E.alphaMap,U=E.alphaTest>0,vt=!!E.alphaHash,xt=!!E.extensions,Gt=!!X.attributes.uv1,Nt=!!X.attributes.uv2,ce=!!X.attributes.uv3;let he=_i;return E.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(he=n.toneMapping),{isWebGL2:h,shaderID:it,shaderType:E.type,shaderName:E.name,vertexShader:Q,fragmentShader:lt,defines:E.defines,customVertexShaderID:yt,customFragmentShaderID:Tt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ht,instancing:zt,instancingColor:zt&&ct.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ii,map:Pt,matcap:Mt,envMap:g,envMapMode:g&&et.mapping,envMapCubeUVHeight:J,aoMap:I,lightMap:N,bumpMap:V,normalMap:B,displacementMap:d&&tt,emissiveMap:nt,normalMapObjectSpace:B&&E.normalMapType===mg,normalMapTangentSpace:B&&E.normalMapType===yd,metalnessMap:b,roughnessMap:x,anisotropy:P,anisotropyMap:rt,clearcoat:W,clearcoatMap:ut,clearcoatNormalMap:ft,clearcoatRoughnessMap:wt,iridescence:O,iridescenceMap:k,iridescenceThicknessMap:bt,sheen:H,sheenColorMap:It,sheenRoughnessMap:Ut,specularMap:Lt,specularColorMap:_t,specularIntensityMap:Dt,transmission:at,transmissionMap:te,thicknessMap:pe,gradientMap:Jt,opaque:E.transparent===!1&&E.blending===xs,alphaMap:pt,alphaTest:U,alphaHash:vt,combine:E.combine,mapUv:Pt&&_(E.map.channel),aoMapUv:I&&_(E.aoMap.channel),lightMapUv:N&&_(E.lightMap.channel),bumpMapUv:V&&_(E.bumpMap.channel),normalMapUv:B&&_(E.normalMap.channel),displacementMapUv:tt&&_(E.displacementMap.channel),emissiveMapUv:nt&&_(E.emissiveMap.channel),metalnessMapUv:b&&_(E.metalnessMap.channel),roughnessMapUv:x&&_(E.roughnessMap.channel),anisotropyMapUv:rt&&_(E.anisotropyMap.channel),clearcoatMapUv:ut&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(E.sheenRoughnessMap.channel),specularMapUv:Lt&&_(E.specularMap.channel),specularColorMapUv:_t&&_(E.specularColorMap.channel),specularIntensityMapUv:Dt&&_(E.specularIntensityMap.channel),transmissionMapUv:te&&_(E.transmissionMap.channel),thicknessMapUv:pe&&_(E.thicknessMap.channel),alphaMapUv:pt&&_(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(B||P),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:Gt,vertexUv2s:Nt,vertexUv3s:ce,pointsUvs:ct.isPoints===!0&&!!X.attributes.uv&&(Pt||pt),fog:!!F,useFog:E.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ct.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ht,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&K.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Pt&&E.map.isVideoTexture===!0&&oe.getTransfer(E.map.colorSpace)===me,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_n,flipSided:E.side===Qe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:xt&&E.extensions.derivatives===!0,extensionFragDepth:xt&&E.extensions.fragDepth===!0,extensionDrawBuffers:xt&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function p(E){const A=[];if(E.shaderID?A.push(E.shaderID):(A.push(E.customVertexShaderID),A.push(E.customFragmentShaderID)),E.defines!==void 0)for(const K in E.defines)A.push(K),A.push(E.defines[K]);return E.isRawShaderMaterial===!1&&(y(A,E),M(A,E),A.push(n.outputColorSpace)),A.push(E.customProgramCacheKey),A.join()}function y(E,A){E.push(A.precision),E.push(A.outputColorSpace),E.push(A.envMapMode),E.push(A.envMapCubeUVHeight),E.push(A.mapUv),E.push(A.alphaMapUv),E.push(A.lightMapUv),E.push(A.aoMapUv),E.push(A.bumpMapUv),E.push(A.normalMapUv),E.push(A.displacementMapUv),E.push(A.emissiveMapUv),E.push(A.metalnessMapUv),E.push(A.roughnessMapUv),E.push(A.anisotropyMapUv),E.push(A.clearcoatMapUv),E.push(A.clearcoatNormalMapUv),E.push(A.clearcoatRoughnessMapUv),E.push(A.iridescenceMapUv),E.push(A.iridescenceThicknessMapUv),E.push(A.sheenColorMapUv),E.push(A.sheenRoughnessMapUv),E.push(A.specularMapUv),E.push(A.specularColorMapUv),E.push(A.specularIntensityMapUv),E.push(A.transmissionMapUv),E.push(A.thicknessMapUv),E.push(A.combine),E.push(A.fogExp2),E.push(A.sizeAttenuation),E.push(A.morphTargetsCount),E.push(A.morphAttributeCount),E.push(A.numDirLights),E.push(A.numPointLights),E.push(A.numSpotLights),E.push(A.numSpotLightMaps),E.push(A.numHemiLights),E.push(A.numRectAreaLights),E.push(A.numDirLightShadows),E.push(A.numPointLightShadows),E.push(A.numSpotLightShadows),E.push(A.numSpotLightShadowsWithMaps),E.push(A.numLightProbes),E.push(A.shadowMapType),E.push(A.toneMapping),E.push(A.numClippingPlanes),E.push(A.numClipIntersection),E.push(A.depthPacking)}function M(E,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),E.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function S(E){const A=v[E.type];let K;if(A){const j=Ln[A];K=e0.clone(j.uniforms)}else K=E.uniforms;return K}function L(E,A){let K;for(let j=0,ct=c.length;j<ct;j++){const F=c[j];if(F.cacheKey===A){K=F,++K.usedTimes;break}}return K===void 0&&(K=new my(n,A,E,r),c.push(K)),K}function w(E){if(--E.usedTimes===0){const A=c.indexOf(E);c[A]=c[c.length-1],c.pop(),E.destroy()}}function C(E){l.remove(E)}function G(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:G}}function yy(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function My(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Nh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,v,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,v,_,m){const p=a(u,d,f,v,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||My),i.length>1&&i.sort(d||Nh),s.length>1&&s.sort(d||Nh)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Sy(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Fh,n.set(i,[a])):s>=r.length?(a=new Fh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function by(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Kt};break;case"SpotLight":e={position:new R,direction:new R,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function wy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ey=0;function Ty(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ay(n,t){const e=new by,i=wy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);const r=new R,a=new xe,o=new xe;function l(h,u){let d=0,f=0,v=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let _=0,m=0,p=0,y=0,M=0,S=0,L=0,w=0,C=0,G=0,E=0;h.sort(Ty);const A=u===!0?Math.PI:1;for(let j=0,ct=h.length;j<ct;j++){const F=h[j],X=F.color,Y=F.intensity,et=F.distance,J=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)d+=X.r*Y*A,f+=X.g*Y*A,v+=X.b*Y*A;else if(F.isLightProbe){for(let it=0;it<9;it++)s.probe[it].addScaledVector(F.sh.coefficients[it],Y);E++}else if(F.isDirectionalLight){const it=e.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity*A),F.castShadow){const ot=F.shadow,dt=i.get(F);dt.shadowBias=ot.bias,dt.shadowNormalBias=ot.normalBias,dt.shadowRadius=ot.radius,dt.shadowMapSize=ot.mapSize,s.directionalShadow[_]=dt,s.directionalShadowMap[_]=J,s.directionalShadowMatrix[_]=F.shadow.matrix,S++}s.directional[_]=it,_++}else if(F.isSpotLight){const it=e.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(X).multiplyScalar(Y*A),it.distance=et,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,s.spot[p]=it;const ot=F.shadow;if(F.map&&(s.spotLightMap[C]=F.map,C++,ot.updateMatrices(F),F.castShadow&&G++),s.spotLightMatrix[p]=ot.matrix,F.castShadow){const dt=i.get(F);dt.shadowBias=ot.bias,dt.shadowNormalBias=ot.normalBias,dt.shadowRadius=ot.radius,dt.shadowMapSize=ot.mapSize,s.spotShadow[p]=dt,s.spotShadowMap[p]=J,w++}p++}else if(F.isRectAreaLight){const it=e.get(F);it.color.copy(X).multiplyScalar(Y),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),s.rectArea[y]=it,y++}else if(F.isPointLight){const it=e.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity*A),it.distance=F.distance,it.decay=F.decay,F.castShadow){const ot=F.shadow,dt=i.get(F);dt.shadowBias=ot.bias,dt.shadowNormalBias=ot.normalBias,dt.shadowRadius=ot.radius,dt.shadowMapSize=ot.mapSize,dt.shadowCameraNear=ot.camera.near,dt.shadowCameraFar=ot.camera.far,s.pointShadow[m]=dt,s.pointShadowMap[m]=J,s.pointShadowMatrix[m]=F.shadow.matrix,L++}s.point[m]=it,m++}else if(F.isHemisphereLight){const it=e.get(F);it.skyColor.copy(F.color).multiplyScalar(Y*A),it.groundColor.copy(F.groundColor).multiplyScalar(Y*A),s.hemi[M]=it,M++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=v;const K=s.hash;(K.directionalLength!==_||K.pointLength!==m||K.spotLength!==p||K.rectAreaLength!==y||K.hemiLength!==M||K.numDirectionalShadows!==S||K.numPointShadows!==L||K.numSpotShadows!==w||K.numSpotMaps!==C||K.numLightProbes!==E)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=M,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+C-G,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=E,K.directionalLength=_,K.pointLength=m,K.spotLength=p,K.rectAreaLength=y,K.hemiLength=M,K.numDirectionalShadows=S,K.numPointShadows=L,K.numSpotShadows=w,K.numSpotMaps=C,K.numLightProbes=E,s.version=Ey++)}function c(h,u){let d=0,f=0,v=0,_=0,m=0;const p=u.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){const S=h[y];if(S.isDirectionalLight){const L=s.directional[d];L.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),d++}else if(S.isSpotLight){const L=s.spot[v];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),v++}else if(S.isRectAreaLight){const L=s.rectArea[_];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(p),o.identity(),a.copy(S.matrixWorld),a.premultiply(p),o.extractRotation(a),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const L=s.point[f];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const L=s.hemi[m];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Oh(n,t){const e=new Ay(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ry(n,t){let e=new WeakMap;function i(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new Oh(n,t),e.set(r,[l])):a>=o.length?(l=new Oh(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}class Cy extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Py extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;function Iy(n,t,e){let i=new Al;const s=new gt,r=new gt,a=new _e,o=new Cy({depthPacking:pg}),l=new Py,c={},h=e.maxTextureSize,u={[yi]:Qe,[Qe]:yi,[_n]:_n},d=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Ly,fragmentShader:Dy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Te;v.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let p=this.type;this.render=function(w,C,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const E=n.getRenderTarget(),A=n.getActiveCubeFace(),K=n.getActiveMipmapLevel(),j=n.state;j.setBlending(gi),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const ct=p!==Zn&&this.type===Zn,F=p===Zn&&this.type!==Zn;for(let X=0,Y=w.length;X<Y;X++){const et=w[X],J=et.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const it=J.getFrameExtents();if(s.multiply(it),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,J.mapSize.y=r.y)),J.map===null||ct===!0||F===!0){const dt=this.type!==Zn?{minFilter:Ke,magFilter:Ke}:{};J.map!==null&&J.map.dispose(),J.map=new ki(s.x,s.y,dt),J.map.texture.name=et.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const ot=J.getViewportCount();for(let dt=0;dt<ot;dt++){const ht=J.getViewport(dt);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),j.viewport(a),J.updateMatrices(et,dt),i=J.getFrustum(),S(C,G,J.camera,et,this.type)}J.isPointLightShadow!==!0&&this.type===Zn&&y(J,G),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,A,K)};function y(w,C){const G=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ki(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,G,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,G,f,_,null)}function M(w,C,G,E){let A=null;const K=G.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(K!==void 0)A=K;else if(A=G.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const j=A.uuid,ct=C.uuid;let F=c[j];F===void 0&&(F={},c[j]=F);let X=F[ct];X===void 0&&(X=A.clone(),F[ct]=X,C.addEventListener("dispose",L)),A=X}if(A.visible=C.visible,A.wireframe=C.wireframe,E===Zn?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,G.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const j=n.properties.get(A);j.light=G}return A}function S(w,C,G,E,A){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Zn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld);const ct=t.update(w),F=w.material;if(Array.isArray(F)){const X=ct.groups;for(let Y=0,et=X.length;Y<et;Y++){const J=X[Y],it=F[J.materialIndex];if(it&&it.visible){const ot=M(w,it,E,A);w.onBeforeShadow(n,w,C,G,ct,ot,J),n.renderBufferDirect(G,null,ct,ot,w,J),w.onAfterShadow(n,w,C,G,ct,ot,J)}}}else if(F.visible){const X=M(w,F,E,A);w.onBeforeShadow(n,w,C,G,ct,X,null),n.renderBufferDirect(G,null,ct,X,w,null),w.onAfterShadow(n,w,C,G,ct,X,null)}}const j=w.children;for(let ct=0,F=j.length;ct<F;ct++)S(j[ct],C,G,E,A)}function L(w){w.target.removeEventListener("dispose",L);for(const G in c){const E=c[G],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Uy(n,t,e){const i=e.isWebGL2;function s(){let U=!1;const vt=new _e;let xt=null;const Gt=new _e(0,0,0,0);return{setMask:function(Nt){xt!==Nt&&!U&&(n.colorMask(Nt,Nt,Nt,Nt),xt=Nt)},setLocked:function(Nt){U=Nt},setClear:function(Nt,ce,he,Ce,Ve){Ve===!0&&(Nt*=Ce,ce*=Ce,he*=Ce),vt.set(Nt,ce,he,Ce),Gt.equals(vt)===!1&&(n.clearColor(Nt,ce,he,Ce),Gt.copy(vt))},reset:function(){U=!1,xt=null,Gt.set(-1,0,0,0)}}}function r(){let U=!1,vt=null,xt=null,Gt=null;return{setTest:function(Nt){Nt?Ht(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(Nt){vt!==Nt&&!U&&(n.depthMask(Nt),vt=Nt)},setFunc:function(Nt){if(xt!==Nt){switch(Nt){case Vm:n.depthFunc(n.NEVER);break;case Wm:n.depthFunc(n.ALWAYS);break;case Xm:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case Ym:n.depthFunc(n.EQUAL);break;case qm:n.depthFunc(n.GEQUAL);break;case Zm:n.depthFunc(n.GREATER);break;case Km:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){Gt!==Nt&&(n.clearDepth(Nt),Gt=Nt)},reset:function(){U=!1,vt=null,xt=null,Gt=null}}}function a(){let U=!1,vt=null,xt=null,Gt=null,Nt=null,ce=null,he=null,Ce=null,Ve=null;return{setTest:function(ue){U||(ue?Ht(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(ue){vt!==ue&&!U&&(n.stencilMask(ue),vt=ue)},setFunc:function(ue,We,En){(xt!==ue||Gt!==We||Nt!==En)&&(n.stencilFunc(ue,We,En),xt=ue,Gt=We,Nt=En)},setOp:function(ue,We,En){(ce!==ue||he!==We||Ce!==En)&&(n.stencilOp(ue,We,En),ce=ue,he=We,Ce=En)},setLocked:function(ue){U=ue},setClear:function(ue){Ve!==ue&&(n.clearStencil(ue),Ve=ue)},reset:function(){U=!1,vt=null,xt=null,Gt=null,Nt=null,ce=null,he=null,Ce=null,Ve=null}}}const o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap;let d={},f={},v=new WeakMap,_=[],m=null,p=!1,y=null,M=null,S=null,L=null,w=null,C=null,G=null,E=new Kt(0,0,0),A=0,K=!1,j=null,ct=null,F=null,X=null,Y=null;const et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,it=0;const ot=n.getParameter(n.VERSION);ot.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(ot)[1]),J=it>=1):ot.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),J=it>=2);let dt=null,ht={};const Q=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),yt=new _e().fromArray(Q),Tt=new _e().fromArray(lt);function At(U,vt,xt,Gt){const Nt=new Uint8Array(4),ce=n.createTexture();n.bindTexture(U,ce),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let he=0;he<xt;he++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(vt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(vt+he,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return ce}const zt={};zt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(zt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ht(n.DEPTH_TEST),l.setFunc(co),nt(!1),b(vc),Ht(n.CULL_FACE),B(gi);function Ht(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function Pt(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function Mt(U,vt){return f[U]!==vt?(n.bindFramebuffer(U,vt),f[U]=vt,i&&(U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt)),!0):!1}function g(U,vt){let xt=_,Gt=!1;if(U)if(xt=v.get(vt),xt===void 0&&(xt=[],v.set(vt,xt)),U.isWebGLMultipleRenderTargets){const Nt=U.texture;if(xt.length!==Nt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,he=Nt.length;ce<he;ce++)xt[ce]=n.COLOR_ATTACHMENT0+ce;xt.length=Nt.length,Gt=!0}}else xt[0]!==n.COLOR_ATTACHMENT0&&(xt[0]=n.COLOR_ATTACHMENT0,Gt=!0);else xt[0]!==n.BACK&&(xt[0]=n.BACK,Gt=!0);Gt&&(e.isWebGL2?n.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function I(U){return m!==U?(n.useProgram(U),m=U,!0):!1}const N={[Di]:n.FUNC_ADD,[Rm]:n.FUNC_SUBTRACT,[Cm]:n.FUNC_REVERSE_SUBTRACT};if(i)N[Sc]=n.MIN,N[bc]=n.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(N[Sc]=U.MIN_EXT,N[bc]=U.MAX_EXT)}const V={[Pm]:n.ZERO,[Lm]:n.ONE,[Dm]:n.SRC_COLOR,[Wa]:n.SRC_ALPHA,[Bm]:n.SRC_ALPHA_SATURATE,[Fm]:n.DST_COLOR,[Um]:n.DST_ALPHA,[Im]:n.ONE_MINUS_SRC_COLOR,[Xa]:n.ONE_MINUS_SRC_ALPHA,[Om]:n.ONE_MINUS_DST_COLOR,[Nm]:n.ONE_MINUS_DST_ALPHA,[zm]:n.CONSTANT_COLOR,[km]:n.ONE_MINUS_CONSTANT_COLOR,[Gm]:n.CONSTANT_ALPHA,[Hm]:n.ONE_MINUS_CONSTANT_ALPHA};function B(U,vt,xt,Gt,Nt,ce,he,Ce,Ve,ue){if(U===gi){p===!0&&(Pt(n.BLEND),p=!1);return}if(p===!1&&(Ht(n.BLEND),p=!0),U!==Am){if(U!==y||ue!==K){if((M!==Di||w!==Di)&&(n.blendEquation(n.FUNC_ADD),M=Di,w=Di),ue)switch(U){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,L=null,C=null,G=null,E.set(0,0,0),A=0,y=U,K=ue}return}Nt=Nt||vt,ce=ce||xt,he=he||Gt,(vt!==M||Nt!==w)&&(n.blendEquationSeparate(N[vt],N[Nt]),M=vt,w=Nt),(xt!==S||Gt!==L||ce!==C||he!==G)&&(n.blendFuncSeparate(V[xt],V[Gt],V[ce],V[he]),S=xt,L=Gt,C=ce,G=he),(Ce.equals(E)===!1||Ve!==A)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Ve),E.copy(Ce),A=Ve),y=U,K=!1}function tt(U,vt){U.side===_n?Pt(n.CULL_FACE):Ht(n.CULL_FACE);let xt=U.side===Qe;vt&&(xt=!xt),nt(xt),U.blending===xs&&U.transparent===!1?B(gi):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);const Gt=U.stencilWrite;c.setTest(Gt),Gt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),P(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ht(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(U){j!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),j=U)}function b(U){U!==Em?(Ht(n.CULL_FACE),U!==ct&&(U===vc?n.cullFace(n.BACK):U===Tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),ct=U}function x(U){U!==F&&(J&&n.lineWidth(U),F=U)}function P(U,vt,xt){U?(Ht(n.POLYGON_OFFSET_FILL),(X!==vt||Y!==xt)&&(n.polygonOffset(vt,xt),X=vt,Y=xt)):Pt(n.POLYGON_OFFSET_FILL)}function W(U){U?Ht(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function O(U){U===void 0&&(U=n.TEXTURE0+et-1),dt!==U&&(n.activeTexture(U),dt=U)}function H(U,vt,xt){xt===void 0&&(dt===null?xt=n.TEXTURE0+et-1:xt=dt);let Gt=ht[xt];Gt===void 0&&(Gt={type:void 0,texture:void 0},ht[xt]=Gt),(Gt.type!==U||Gt.texture!==vt)&&(dt!==xt&&(n.activeTexture(xt),dt=xt),n.bindTexture(U,vt||zt[U]),Gt.type=U,Gt.texture=vt)}function at(){const U=ht[dt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function rt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){yt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),yt.copy(U))}function te(U){Tt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Tt.copy(U))}function pe(U,vt){let xt=u.get(vt);xt===void 0&&(xt=new WeakMap,u.set(vt,xt));let Gt=xt.get(U);Gt===void 0&&(Gt=n.getUniformBlockIndex(vt,U.name),xt.set(U,Gt))}function Jt(U,vt){const Gt=u.get(vt).get(U);h.get(vt)!==Gt&&(n.uniformBlockBinding(vt,Gt,U.__bindingPointIndex),h.set(vt,Gt))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},dt=null,ht={},f={},v=new WeakMap,_=[],m=null,p=!1,y=null,M=null,S=null,L=null,w=null,C=null,G=null,E=new Kt(0,0,0),A=0,K=!1,j=null,ct=null,F=null,X=null,Y=null,yt.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ht,disable:Pt,bindFramebuffer:Mt,drawBuffers:g,useProgram:I,setBlending:B,setMaterial:tt,setFlipSided:nt,setCullFace:b,setLineWidth:x,setPolygonOffset:P,setScissorTest:W,activeTexture:O,bindTexture:H,unbindTexture:at,compressedTexImage2D:rt,compressedTexImage3D:ut,texImage2D:Lt,texImage3D:_t,updateUBOMapping:pe,uniformBlockBinding:Jt,texStorage2D:It,texStorage3D:Ut,texSubImage2D:ft,texSubImage3D:wt,compressedTexSubImage2D:k,compressedTexSubImage3D:bt,scissor:Dt,viewport:te,reset:pt}}function Ny(n,t,e,i,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,x){return f?new OffscreenCanvas(b,x):go("canvas")}function _(b,x,P,W){let O=1;if((b.width>W||b.height>W)&&(O=W/Math.max(b.width,b.height)),O<1||x===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){const H=x?mo:Math.floor,at=H(O*b.width),rt=H(O*b.height);u===void 0&&(u=v(at,rt));const ut=P?v(at,rt):u;return ut.width=at,ut.height=rt,ut.getContext("2d").drawImage(b,0,0,at,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+at+"x"+rt+")."),ut}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return $a(b.width)&&$a(b.height)}function p(b){return o?!1:b.wrapS!==vn||b.wrapT!==vn||b.minFilter!==Ke&&b.minFilter!==hn}function y(b,x){return b.generateMipmaps&&x&&b.minFilter!==Ke&&b.minFilter!==hn}function M(b){n.generateMipmap(b)}function S(b,x,P,W,O=!1){if(o===!1)return x;if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let H=x;if(x===n.RED&&(P===n.FLOAT&&(H=n.R32F),P===n.HALF_FLOAT&&(H=n.R16F),P===n.UNSIGNED_BYTE&&(H=n.R8)),x===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(H=n.R8UI),P===n.UNSIGNED_SHORT&&(H=n.R16UI),P===n.UNSIGNED_INT&&(H=n.R32UI),P===n.BYTE&&(H=n.R8I),P===n.SHORT&&(H=n.R16I),P===n.INT&&(H=n.R32I)),x===n.RG&&(P===n.FLOAT&&(H=n.RG32F),P===n.HALF_FLOAT&&(H=n.RG16F),P===n.UNSIGNED_BYTE&&(H=n.RG8)),x===n.RGBA){const at=O?ho:oe.getTransfer(W);P===n.FLOAT&&(H=n.RGBA32F),P===n.HALF_FLOAT&&(H=n.RGBA16F),P===n.UNSIGNED_BYTE&&(H=at===me?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function L(b,x,P){return y(b,P)===!0||b.isFramebufferTexture&&b.minFilter!==Ke&&b.minFilter!==hn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function w(b){return b===Ke||b===wc||b===jo?n.NEAREST:n.LINEAR}function C(b){const x=b.target;x.removeEventListener("dispose",C),E(x),x.isVideoTexture&&h.delete(x)}function G(b){const x=b.target;x.removeEventListener("dispose",G),K(x)}function E(b){const x=i.get(b);if(x.__webglInit===void 0)return;const P=b.source,W=d.get(P);if(W){const O=W[x.__cacheKey];O.usedTimes--,O.usedTimes===0&&A(b),Object.keys(W).length===0&&d.delete(P)}i.remove(b)}function A(b){const x=i.get(b);n.deleteTexture(x.__webglTexture);const P=b.source,W=d.get(P);delete W[x.__cacheKey],a.memory.textures--}function K(b){const x=b.texture,P=i.get(b),W=i.get(x);if(W.__webglTexture!==void 0&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(P.__webglFramebuffer[O]))for(let H=0;H<P.__webglFramebuffer[O].length;H++)n.deleteFramebuffer(P.__webglFramebuffer[O][H]);else n.deleteFramebuffer(P.__webglFramebuffer[O]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[O])}else{if(Array.isArray(P.__webglFramebuffer))for(let O=0;O<P.__webglFramebuffer.length;O++)n.deleteFramebuffer(P.__webglFramebuffer[O]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let O=0;O<P.__webglColorRenderbuffer.length;O++)P.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[O]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let O=0,H=x.length;O<H;O++){const at=i.get(x[O]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),a.memory.textures--),i.remove(x[O])}i.remove(x),i.remove(b)}let j=0;function ct(){j=0}function F(){const b=j;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),j+=1,b}function X(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function Y(b,x){const P=i.get(b);if(b.isVideoTexture&&tt(b),b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){const W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(P,b,x);return}}e.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+x)}function et(b,x){const P=i.get(b);if(b.version>0&&P.__version!==b.version){yt(P,b,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+x)}function J(b,x){const P=i.get(b);if(b.version>0&&P.__version!==b.version){yt(P,b,x);return}e.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+x)}function it(b,x){const P=i.get(b);if(b.version>0&&P.__version!==b.version){Tt(P,b,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+x)}const ot={[Za]:n.REPEAT,[vn]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},dt={[Ke]:n.NEAREST,[wc]:n.NEAREST_MIPMAP_NEAREST,[jo]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[sg]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},ht={[gg]:n.NEVER,[Sg]:n.ALWAYS,[_g]:n.LESS,[Md]:n.LEQUAL,[vg]:n.EQUAL,[Mg]:n.GEQUAL,[xg]:n.GREATER,[yg]:n.NOTEQUAL};function Q(b,x,P){if(P?(n.texParameteri(b,n.TEXTURE_WRAP_S,ot[x.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ot[x.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ot[x.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,dt[x.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,dt[x.minFilter])):(n.texParameteri(b,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(b,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(x.wrapS!==vn||x.wrapT!==vn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(b,n.TEXTURE_MAG_FILTER,w(x.magFilter)),n.texParameteri(b,n.TEXTURE_MIN_FILTER,w(x.minFilter)),x.minFilter!==Ke&&x.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ht[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const W=t.get("EXT_texture_filter_anisotropic");if(x.magFilter===Ke||x.minFilter!==jo&&x.minFilter!==cr||x.type===mi&&t.has("OES_texture_float_linear")===!1||o===!1&&x.type===hr&&t.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||i.get(x).__currentAnisotropy)&&(n.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy)}}function lt(b,x){let P=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",C));const W=x.source;let O=d.get(W);O===void 0&&(O={},d.set(W,O));const H=X(x);if(H!==b.__cacheKey){O[H]===void 0&&(O[H]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,P=!0),O[H].usedTimes++;const at=O[b.__cacheKey];at!==void 0&&(O[b.__cacheKey].usedTimes--,at.usedTimes===0&&A(x)),b.__cacheKey=H,b.__webglTexture=O[H].texture}return P}function yt(b,x,P){let W=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=n.TEXTURE_3D);const O=lt(b,x),H=x.source;e.bindTexture(W,b.__webglTexture,n.TEXTURE0+P);const at=i.get(H);if(H.version!==at.__version||O===!0){e.activeTexture(n.TEXTURE0+P);const rt=oe.getPrimaries(oe.workingColorSpace),ut=x.colorSpace===dn?null:oe.getPrimaries(x.colorSpace),ft=x.colorSpace===dn||rt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const wt=p(x)&&m(x.image)===!1;let k=_(x.image,wt,!1,s.maxTextureSize);k=nt(x,k);const bt=m(k)||o,It=r.convert(x.format,x.colorSpace);let Ut=r.convert(x.type),Lt=S(x.internalFormat,It,Ut,x.colorSpace,x.isVideoTexture);Q(W,x,bt);let _t;const Dt=x.mipmaps,te=o&&x.isVideoTexture!==!0&&Lt!==vd,pe=at.__version===void 0||O===!0,Jt=L(x,k,bt);if(x.isDepthTexture)Lt=n.DEPTH_COMPONENT,o?x.type===mi?Lt=n.DEPTH_COMPONENT32F:x.type===pi?Lt=n.DEPTH_COMPONENT24:x.type===Oi?Lt=n.DEPTH24_STENCIL8:Lt=n.DEPTH_COMPONENT16:x.type===mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Bi&&Lt===n.DEPTH_COMPONENT&&x.type!==bl&&x.type!==pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=pi,Ut=r.convert(x.type)),x.format===Es&&Lt===n.DEPTH_COMPONENT&&(Lt=n.DEPTH_STENCIL,x.type!==Oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=Oi,Ut=r.convert(x.type))),pe&&(te?e.texStorage2D(n.TEXTURE_2D,1,Lt,k.width,k.height):e.texImage2D(n.TEXTURE_2D,0,Lt,k.width,k.height,0,It,Ut,null));else if(x.isDataTexture)if(Dt.length>0&&bt){te&&pe&&e.texStorage2D(n.TEXTURE_2D,Jt,Lt,Dt[0].width,Dt[0].height);for(let pt=0,U=Dt.length;pt<U;pt++)_t=Dt[pt],te?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,_t.width,_t.height,It,Ut,_t.data):e.texImage2D(n.TEXTURE_2D,pt,Lt,_t.width,_t.height,0,It,Ut,_t.data);x.generateMipmaps=!1}else te?(pe&&e.texStorage2D(n.TEXTURE_2D,Jt,Lt,k.width,k.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,k.width,k.height,It,Ut,k.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,k.width,k.height,0,It,Ut,k.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){te&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,Lt,Dt[0].width,Dt[0].height,k.depth);for(let pt=0,U=Dt.length;pt<U;pt++)_t=Dt[pt],x.format!==xn?It!==null?te?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,_t.width,_t.height,k.depth,It,_t.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Lt,_t.width,_t.height,k.depth,0,_t.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,_t.width,_t.height,k.depth,It,Ut,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Lt,_t.width,_t.height,k.depth,0,It,Ut,_t.data)}else{te&&pe&&e.texStorage2D(n.TEXTURE_2D,Jt,Lt,Dt[0].width,Dt[0].height);for(let pt=0,U=Dt.length;pt<U;pt++)_t=Dt[pt],x.format!==xn?It!==null?te?e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,_t.width,_t.height,It,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Lt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,_t.width,_t.height,It,Ut,_t.data):e.texImage2D(n.TEXTURE_2D,pt,Lt,_t.width,_t.height,0,It,Ut,_t.data)}else if(x.isDataArrayTexture)te?(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,Lt,k.width,k.height,k.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,It,Ut,k.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,k.width,k.height,k.depth,0,It,Ut,k.data);else if(x.isData3DTexture)te?(pe&&e.texStorage3D(n.TEXTURE_3D,Jt,Lt,k.width,k.height,k.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,It,Ut,k.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,k.width,k.height,k.depth,0,It,Ut,k.data);else if(x.isFramebufferTexture){if(pe)if(te)e.texStorage2D(n.TEXTURE_2D,Jt,Lt,k.width,k.height);else{let pt=k.width,U=k.height;for(let vt=0;vt<Jt;vt++)e.texImage2D(n.TEXTURE_2D,vt,Lt,pt,U,0,It,Ut,null),pt>>=1,U>>=1}}else if(Dt.length>0&&bt){te&&pe&&e.texStorage2D(n.TEXTURE_2D,Jt,Lt,Dt[0].width,Dt[0].height);for(let pt=0,U=Dt.length;pt<U;pt++)_t=Dt[pt],te?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,It,Ut,_t):e.texImage2D(n.TEXTURE_2D,pt,Lt,It,Ut,_t);x.generateMipmaps=!1}else te?(pe&&e.texStorage2D(n.TEXTURE_2D,Jt,Lt,k.width,k.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Ut,k)):e.texImage2D(n.TEXTURE_2D,0,Lt,It,Ut,k);y(x,bt)&&M(W),at.__version=H.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Tt(b,x,P){if(x.image.length!==6)return;const W=lt(b,x),O=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+P);const H=i.get(O);if(O.version!==H.__version||W===!0){e.activeTexture(n.TEXTURE0+P);const at=oe.getPrimaries(oe.workingColorSpace),rt=x.colorSpace===dn?null:oe.getPrimaries(x.colorSpace),ut=x.colorSpace===dn||at===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const ft=x.isCompressedTexture||x.image[0].isCompressedTexture,wt=x.image[0]&&x.image[0].isDataTexture,k=[];for(let pt=0;pt<6;pt++)!ft&&!wt?k[pt]=_(x.image[pt],!1,!0,s.maxCubemapSize):k[pt]=wt?x.image[pt].image:x.image[pt],k[pt]=nt(x,k[pt]);const bt=k[0],It=m(bt)||o,Ut=r.convert(x.format,x.colorSpace),Lt=r.convert(x.type),_t=S(x.internalFormat,Ut,Lt,x.colorSpace),Dt=o&&x.isVideoTexture!==!0,te=H.__version===void 0||W===!0;let pe=L(x,bt,It);Q(n.TEXTURE_CUBE_MAP,x,It);let Jt;if(ft){Dt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,_t,bt.width,bt.height);for(let pt=0;pt<6;pt++){Jt=k[pt].mipmaps;for(let U=0;U<Jt.length;U++){const vt=Jt[U];x.format!==xn?Ut!==null?Dt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,0,0,vt.width,vt.height,Ut,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,_t,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,0,0,vt.width,vt.height,Ut,Lt,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,_t,vt.width,vt.height,0,Ut,Lt,vt.data)}}}else{Jt=x.mipmaps,Dt&&te&&(Jt.length>0&&pe++,e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,_t,k[0].width,k[0].height));for(let pt=0;pt<6;pt++)if(wt){Dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,k[pt].width,k[pt].height,Ut,Lt,k[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,_t,k[pt].width,k[pt].height,0,Ut,Lt,k[pt].data);for(let U=0;U<Jt.length;U++){const xt=Jt[U].image[pt].image;Dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,0,0,xt.width,xt.height,Ut,Lt,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,_t,xt.width,xt.height,0,Ut,Lt,xt.data)}}else{Dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ut,Lt,k[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,_t,Ut,Lt,k[pt]);for(let U=0;U<Jt.length;U++){const vt=Jt[U];Dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,0,0,Ut,Lt,vt.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,_t,Ut,Lt,vt.image[pt])}}}y(x,It)&&M(n.TEXTURE_CUBE_MAP),H.__version=O.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function At(b,x,P,W,O,H){const at=r.convert(P.format,P.colorSpace),rt=r.convert(P.type),ut=S(P.internalFormat,at,rt,P.colorSpace);if(!i.get(x).__hasExternalTextures){const wt=Math.max(1,x.width>>H),k=Math.max(1,x.height>>H);O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?e.texImage3D(O,H,ut,wt,k,x.depth,0,at,rt,null):e.texImage2D(O,H,ut,wt,k,0,at,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),B(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,O,i.get(P).__webglTexture,0,V(x)):(O===n.TEXTURE_2D||O>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,O,i.get(P).__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(b,x,P){if(n.bindRenderbuffer(n.RENDERBUFFER,b),x.depthBuffer&&!x.stencilBuffer){let W=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(P||B(x)){const O=x.depthTexture;O&&O.isDepthTexture&&(O.type===mi?W=n.DEPTH_COMPONENT32F:O.type===pi&&(W=n.DEPTH_COMPONENT24));const H=V(x);B(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,W,x.width,x.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,H,W,x.width,x.height)}else n.renderbufferStorage(n.RENDERBUFFER,W,x.width,x.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,b)}else if(x.depthBuffer&&x.stencilBuffer){const W=V(x);P&&B(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,n.DEPTH24_STENCIL8,x.width,x.height):B(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,n.DEPTH24_STENCIL8,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,b)}else{const W=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let O=0;O<W.length;O++){const H=W[O],at=r.convert(H.format,H.colorSpace),rt=r.convert(H.type),ut=S(H.internalFormat,at,rt,H.colorSpace),ft=V(x);P&&B(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,ut,x.width,x.height):B(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,ut,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ut,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);const W=i.get(x.depthTexture).__webglTexture,O=V(x);if(x.depthTexture.format===Bi)B(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(x.depthTexture.format===Es)B(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Pt(b){const x=i.get(b),P=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");Ht(x.__webglFramebuffer,b)}else if(P){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]=n.createRenderbuffer(),zt(x.__webglDepthbuffer[W],b,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=n.createRenderbuffer(),zt(x.__webglDepthbuffer,b,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(b,x,P){const W=i.get(b);x!==void 0&&At(W.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&Pt(b)}function g(b){const x=b.texture,P=i.get(b),W=i.get(x);b.addEventListener("dispose",G),b.isWebGLMultipleRenderTargets!==!0&&(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=x.version,a.memory.textures++);const O=b.isWebGLCubeRenderTarget===!0,H=b.isWebGLMultipleRenderTargets===!0,at=m(b)||o;if(O){P.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(o&&x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer[rt]=[];for(let ut=0;ut<x.mipmaps.length;ut++)P.__webglFramebuffer[rt][ut]=n.createFramebuffer()}else P.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)P.__webglFramebuffer[rt]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(H)if(s.drawBuffers){const rt=b.texture;for(let ut=0,ft=rt.length;ut<ft;ut++){const wt=i.get(rt[ut]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&B(b)===!1){const rt=H?x:[x];P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ut=0;ut<rt.length;ut++){const ft=rt[ut];P.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[ut]);const wt=r.convert(ft.format,ft.colorSpace),k=r.convert(ft.type),bt=S(ft.internalFormat,wt,k,ft.colorSpace,b.isXRRenderTarget===!0),It=V(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,bt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,P.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(P.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Q(n.TEXTURE_CUBE_MAP,x,at);for(let rt=0;rt<6;rt++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let ut=0;ut<x.mipmaps.length;ut++)At(P.__webglFramebuffer[rt][ut],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ut);else At(P.__webglFramebuffer[rt],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);y(x,at)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(H){const rt=b.texture;for(let ut=0,ft=rt.length;ut<ft;ut++){const wt=rt[ut],k=i.get(wt);e.bindTexture(n.TEXTURE_2D,k.__webglTexture),Q(n.TEXTURE_2D,wt,at),At(P.__webglFramebuffer,b,wt,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),y(wt,at)&&M(n.TEXTURE_2D)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?rt=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,W.__webglTexture),Q(rt,x,at),o&&x.mipmaps&&x.mipmaps.length>0)for(let ut=0;ut<x.mipmaps.length;ut++)At(P.__webglFramebuffer[ut],b,x,n.COLOR_ATTACHMENT0,rt,ut);else At(P.__webglFramebuffer,b,x,n.COLOR_ATTACHMENT0,rt,0);y(x,at)&&M(rt),e.unbindTexture()}b.depthBuffer&&Pt(b)}function I(b){const x=m(b)||o,P=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let W=0,O=P.length;W<O;W++){const H=P[W];if(y(H,x)){const at=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,rt=i.get(H).__webglTexture;e.bindTexture(at,rt),M(at),e.unbindTexture()}}}function N(b){if(o&&b.samples>0&&B(b)===!1){const x=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],P=b.width,W=b.height;let O=n.COLOR_BUFFER_BIT;const H=[],at=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=i.get(b),ut=b.isWebGLMultipleRenderTargets===!0;if(ut)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){H.push(n.COLOR_ATTACHMENT0+ft),b.depthBuffer&&H.push(at);const wt=rt.__ignoreDepthValues!==void 0?rt.__ignoreDepthValues:!1;if(wt===!1&&(b.depthBuffer&&(O|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&(O|=n.STENCIL_BUFFER_BIT)),ut&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ft]),wt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[at]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[at])),ut){const k=i.get(x[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,P,W,0,0,P,W,O,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ft]);const wt=i.get(x[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}}function V(b){return Math.min(s.maxSamples,b.samples)}function B(b){const x=i.get(b);return o&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function tt(b){const x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function nt(b,x){const P=b.colorSpace,W=b.format,O=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Ja||P!==ii&&P!==dn&&(oe.getTransfer(P)===me?o===!1?t.has("EXT_sRGB")===!0&&W===xn?(b.format=Ja,b.minFilter=hn,b.generateMipmaps=!1):x=bd.sRGBToLinear(x):(W!==xn||O!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),x}this.allocateTextureUnit=F,this.resetTextureUnits=ct,this.setTexture2D=Y,this.setTexture2DArray=et,this.setTexture3D=J,this.setTextureCube=it,this.rebindTextures=Mt,this.setupRenderTarget=g,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=B}function Fy(n,t,e){const i=e.isWebGL2;function s(r,a=dn){let o;const l=oe.getTransfer(a);if(r===vi)return n.UNSIGNED_BYTE;if(r===fd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===pd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===rg)return n.BYTE;if(r===og)return n.SHORT;if(r===bl)return n.UNSIGNED_SHORT;if(r===dd)return n.INT;if(r===pi)return n.UNSIGNED_INT;if(r===mi)return n.FLOAT;if(r===hr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ag)return n.ALPHA;if(r===xn)return n.RGBA;if(r===lg)return n.LUMINANCE;if(r===cg)return n.LUMINANCE_ALPHA;if(r===Bi)return n.DEPTH_COMPONENT;if(r===Es)return n.DEPTH_STENCIL;if(r===Ja)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===hg)return n.RED;if(r===md)return n.RED_INTEGER;if(r===ug)return n.RG;if(r===gd)return n.RG_INTEGER;if(r===_d)return n.RGBA_INTEGER;if(r===Jo||r===$o||r===Qo||r===ta)if(l===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$o)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ta)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ec||r===Tc||r===Ac||r===Rc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ec)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ac)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===vd)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Cc||r===Pc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Cc)return l===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Pc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Lc||r===Dc||r===Ic||r===Uc||r===Nc||r===Fc||r===Oc||r===Bc||r===zc||r===kc||r===Gc||r===Hc||r===Vc||r===Wc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Lc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ic)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Uc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Oc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Bc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Hc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wc)return l===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ea||r===Xc||r===Yc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ea)return l===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===dg||r===qc||r===Zc||r===Kc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ea)return o.COMPRESSED_RED_RGTC1_EXT;if(r===qc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Oi?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class Oy extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Fn extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const By={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(By)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class zy extends As{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const _=e.getContextAttributes();let m=null,p=null;const y=[],M=[],S=new gt;let L=null;const w=new rn;w.layers.enable(1),w.viewport=new _e;const C=new rn;C.layers.enable(2),C.viewport=new _e;const G=[w,C],E=new Oy;E.layers.enable(1),E.layers.enable(2);let A=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let lt=y[Q];return lt===void 0&&(lt=new wa,y[Q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Q){let lt=y[Q];return lt===void 0&&(lt=new wa,y[Q]=lt),lt.getGripSpace()},this.getHand=function(Q){let lt=y[Q];return lt===void 0&&(lt=new wa,y[Q]=lt),lt.getHandSpace()};function j(Q){const lt=M.indexOf(Q.inputSource);if(lt===-1)return;const yt=y[lt];yt!==void 0&&(yt.update(Q.inputSource,Q.frame,c||a),yt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ct(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",F);for(let Q=0;Q<y.length;Q++){const lt=M[Q];lt!==null&&(M[Q]=null,y[Q].disconnect(lt))}A=null,K=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const lt={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new ki(f.framebufferWidth,f.framebufferHeight,{format:xn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let lt=null,yt=null,Tt=null;_.depth&&(Tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?Es:Bi,yt=_.stencil?Oi:pi);const At={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new ki(d.textureWidth,d.textureHeight,{format:xn,type:vi,depthTexture:new Nd(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const zt=t.properties.get(p);zt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function F(Q){for(let lt=0;lt<Q.removed.length;lt++){const yt=Q.removed[lt],Tt=M.indexOf(yt);Tt>=0&&(M[Tt]=null,y[Tt].disconnect(yt))}for(let lt=0;lt<Q.added.length;lt++){const yt=Q.added[lt];let Tt=M.indexOf(yt);if(Tt===-1){for(let zt=0;zt<y.length;zt++)if(zt>=M.length){M.push(yt),Tt=zt;break}else if(M[zt]===null){M[zt]=yt,Tt=zt;break}if(Tt===-1)break}const At=y[Tt];At&&At.connect(yt)}}const X=new R,Y=new R;function et(Q,lt,yt){X.setFromMatrixPosition(lt.matrixWorld),Y.setFromMatrixPosition(yt.matrixWorld);const Tt=X.distanceTo(Y),At=lt.projectionMatrix.elements,zt=yt.projectionMatrix.elements,Ht=At[14]/(At[10]-1),Pt=At[14]/(At[10]+1),Mt=(At[9]+1)/At[5],g=(At[9]-1)/At[5],I=(At[8]-1)/At[0],N=(zt[8]+1)/zt[0],V=Ht*I,B=Ht*N,tt=Tt/(-I+N),nt=tt*-I;lt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(nt),Q.translateZ(tt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert();const b=Ht+tt,x=Pt+tt,P=V-nt,W=B+(Tt-nt),O=Mt*Pt/x*b,H=g*Pt/x*b;Q.projectionMatrix.makePerspective(P,W,O,H,b,x),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}function J(Q,lt){lt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(lt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;E.near=C.near=w.near=Q.near,E.far=C.far=w.far=Q.far,(A!==E.near||K!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),A=E.near,K=E.far);const lt=Q.parent,yt=E.cameras;J(E,lt);for(let Tt=0;Tt<yt.length;Tt++)J(yt[Tt],lt);yt.length===2?et(E,w,C):E.projectionMatrix.copy(w.projectionMatrix),it(Q,E,lt)};function it(Q,lt,yt){yt===null?Q.matrix.copy(lt.matrixWorld):(Q.matrix.copy(yt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(lt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ur*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)};let ot=null;function dt(Q,lt){if(h=lt.getViewerPose(c||a),v=lt,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let Tt=!1;yt.length!==E.cameras.length&&(E.cameras.length=0,Tt=!0);for(let At=0;At<yt.length;At++){const zt=yt[At];let Ht=null;if(f!==null)Ht=f.getViewport(zt);else{const Mt=u.getViewSubImage(d,zt);Ht=Mt.viewport,At===0&&(t.setRenderTargetTextures(p,Mt.colorTexture,d.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(p))}let Pt=G[At];Pt===void 0&&(Pt=new rn,Pt.layers.enable(At),Pt.viewport=new _e,G[At]=Pt),Pt.matrix.fromArray(zt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(zt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),At===0&&(E.matrix.copy(Pt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Tt===!0&&E.cameras.push(Pt)}}for(let yt=0;yt<y.length;yt++){const Tt=M[yt],At=y[yt];Tt!==null&&At!==void 0&&At.update(Tt,lt,c||a)}ot&&ot(Q,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),v=null}const ht=new Id;ht.setAnimationLoop(dt),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}}function ky(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ld(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const M=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*M,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,t,e,i){let s={},r={},a=[];const o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,M){const S=M.program;i.uniformBlockBinding(y,S)}function c(y,M){let S=s[y.id];S===void 0&&(v(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",m));const L=M.program;i.updateUBOMapping(y,L);const w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){const M=u();y.__bindingPointIndex=M;const S=n.createBuffer(),L=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],S=y.uniforms,L=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,C=S.length;w<C;w++){const G=Array.isArray(S[w])?S[w]:[S[w]];for(let E=0,A=G.length;E<A;E++){const K=G[E];if(f(K,w,E,L)===!0){const j=K.__offset,ct=Array.isArray(K.value)?K.value:[K.value];let F=0;for(let X=0;X<ct.length;X++){const Y=ct[X],et=_(Y);typeof Y=="number"||typeof Y=="boolean"?(K.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,j+F,K.__data)):Y.isMatrix3?(K.__data[0]=Y.elements[0],K.__data[1]=Y.elements[1],K.__data[2]=Y.elements[2],K.__data[3]=0,K.__data[4]=Y.elements[3],K.__data[5]=Y.elements[4],K.__data[6]=Y.elements[5],K.__data[7]=0,K.__data[8]=Y.elements[6],K.__data[9]=Y.elements[7],K.__data[10]=Y.elements[8],K.__data[11]=0):(Y.toArray(K.__data,F),F+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,j,K.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,M,S,L){const w=y.value,C=M+"_"+S;if(L[C]===void 0)return typeof w=="number"||typeof w=="boolean"?L[C]=w:L[C]=w.clone(),!0;{const G=L[C];if(typeof w=="number"||typeof w=="boolean"){if(G!==w)return L[C]=w,!0}else if(G.equals(w)===!1)return G.copy(w),!0}return!1}function v(y){const M=y.uniforms;let S=0;const L=16;for(let C=0,G=M.length;C<G;C++){const E=Array.isArray(M[C])?M[C]:[M[C]];for(let A=0,K=E.length;A<K;A++){const j=E[A],ct=Array.isArray(j.value)?j.value:[j.value];for(let F=0,X=ct.length;F<X;F++){const Y=ct[F],et=_(Y),J=S%L;J!==0&&L-J<et.boundary&&(S+=L-J),j.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=S,S+=et.storage}}}const w=S%L;return w>0&&(S+=L-w),y.__size=S,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Gd{constructor(t={}){const{canvas:e=Og(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;const f=new Uint32Array(4),v=new Int32Array(4);let _=null,m=null;const p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this._useLegacyLights=!1,this.toneMapping=_i,this.toneMappingExposure=1;const M=this;let S=!1,L=0,w=0,C=null,G=-1,E=null;const A=new _e,K=new _e;let j=null;const ct=new Kt(0);let F=0,X=e.width,Y=e.height,et=1,J=null,it=null;const ot=new _e(0,0,X,Y),dt=new _e(0,0,X,Y);let ht=!1;const Q=new Al;let lt=!1,yt=!1,Tt=null;const At=new xe,zt=new gt,Ht=new R,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Mt(){return C===null?et:1}let g=i;function I(T,z){for(let Z=0;Z<T.length;Z++){const $=T[Z],q=e.getContext($,z);if(q!==null)return q}return null}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sl}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",vt,!1),g===null){const z=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&z.shift(),g=I(z,T),g===null)throw I(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&g instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),g.getShaderPrecisionFormat===void 0&&(g.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let N,V,B,tt,nt,b,x,P,W,O,H,at,rt,ut,ft,wt,k,bt,It,Ut,Lt,_t,Dt,te;function pe(){N=new Jv(g),V=new Xv(g,N,t),N.init(V),_t=new Fy(g,N,V),B=new Uy(g,N,V),tt=new tx(g),nt=new yy,b=new Ny(g,N,B,nt,V,_t,tt),x=new qv(M),P=new jv(M),W=new l0(g,V),Dt=new Vv(g,N,W,V),O=new $v(g,W,tt,Dt),H=new sx(g,O,W,tt),It=new ix(g,V,b),wt=new Yv(nt),at=new xy(M,x,P,N,V,Dt,wt),rt=new ky(M,nt),ut=new Sy,ft=new Ry(N,V),bt=new Hv(M,x,P,B,H,d,l),k=new Iy(M,H,V),te=new Gy(g,tt,V,B),Ut=new Wv(g,N,tt,V),Lt=new Qv(g,N,tt,V),tt.programs=at.programs,M.capabilities=V,M.extensions=N,M.properties=nt,M.renderLists=ut,M.shadowMap=k,M.state=B,M.info=tt}pe();const Jt=new zy(M,g);this.xr=Jt,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const T=N.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=N.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(T){T!==void 0&&(et=T,this.setSize(X,Y,!1))},this.getSize=function(T){return T.set(X,Y)},this.setSize=function(T,z,Z=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,Y=z,e.width=Math.floor(T*et),e.height=Math.floor(z*et),Z===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(X*et,Y*et).floor()},this.setDrawingBufferSize=function(T,z,Z){X=T,Y=z,et=Z,e.width=Math.floor(T*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,z,Z,$){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,z,Z,$),B.viewport(A.copy(ot).multiplyScalar(et).floor())},this.getScissor=function(T){return T.copy(dt)},this.setScissor=function(T,z,Z,$){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,z,Z,$),B.scissor(K.copy(dt).multiplyScalar(et).floor())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){B.setScissorTest(ht=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(T=!0,z=!0,Z=!0){let $=0;if(T){let q=!1;if(C!==null){const St=C.texture.format;q=St===_d||St===gd||St===md}if(q){const St=C.texture.type,Ct=St===vi||St===pi||St===bl||St===Oi||St===fd||St===pd,Ft=bt.getClearColor(),Vt=bt.getClearAlpha(),jt=Ft.r,Xt=Ft.g,Yt=Ft.b;Ct?(f[0]=jt,f[1]=Xt,f[2]=Yt,f[3]=Vt,g.clearBufferuiv(g.COLOR,0,f)):(v[0]=jt,v[1]=Xt,v[2]=Yt,v[3]=Vt,g.clearBufferiv(g.COLOR,0,v))}else $|=g.COLOR_BUFFER_BIT}z&&($|=g.DEPTH_BUFFER_BIT),Z&&($|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ut.dispose(),ft.dispose(),nt.dispose(),x.dispose(),P.dispose(),H.dispose(),Dt.dispose(),te.dispose(),at.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",Ve),Jt.removeEventListener("sessionend",ue),Tt&&(Tt.dispose(),Tt=null),We.stop()};function pt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=tt.autoReset,z=k.enabled,Z=k.autoUpdate,$=k.needsUpdate,q=k.type;pe(),tt.autoReset=T,k.enabled=z,k.autoUpdate=Z,k.needsUpdate=$,k.type=q}function vt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){const z=T.target;z.removeEventListener("dispose",xt),Gt(z)}function Gt(T){Nt(T),nt.remove(T)}function Nt(T){const z=nt.get(T).programs;z!==void 0&&(z.forEach(function(Z){at.releaseProgram(Z)}),T.isShaderMaterial&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Z,$,q,St){z===null&&(z=Pt);const Ct=q.isMesh&&q.matrixWorld.determinant()<0,Ft=Jd(T,z,Z,$,q);B.setMaterial($,Ct);let Vt=Z.index,jt=1;if($.wireframe===!0){if(Vt=O.getWireframeAttribute(Z),Vt===void 0)return;jt=2}const Xt=Z.drawRange,Yt=Z.attributes.position;let Se=Xt.start*jt,en=(Xt.start+Xt.count)*jt;St!==null&&(Se=Math.max(Se,St.start*jt),en=Math.min(en,(St.start+St.count)*jt)),Vt!==null?(Se=Math.max(Se,0),en=Math.min(en,Vt.count)):Yt!=null&&(Se=Math.max(Se,0),en=Math.min(en,Yt.count));const Pe=en-Se;if(Pe<0||Pe===1/0)return;Dt.setup(q,$,Ft,Z,Vt);let Gn,ve=Ut;if(Vt!==null&&(Gn=W.get(Vt),ve=Lt,ve.setIndex(Gn)),q.isMesh)$.wireframe===!0?(B.setLineWidth($.wireframeLinewidth*Mt()),ve.setMode(g.LINES)):ve.setMode(g.TRIANGLES);else if(q.isLine){let $t=$.linewidth;$t===void 0&&($t=1),B.setLineWidth($t*Mt()),q.isLineSegments?ve.setMode(g.LINES):q.isLineLoop?ve.setMode(g.LINE_LOOP):ve.setMode(g.LINE_STRIP)}else q.isPoints?ve.setMode(g.POINTS):q.isSprite&&ve.setMode(g.TRIANGLES);if(q.isBatchedMesh)ve.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)ve.renderInstances(Se,Pe,q.count);else if(Z.isInstancedBufferGeometry){const $t=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Uo=Math.min(Z.instanceCount,$t);ve.renderInstances(Se,Pe,Uo)}else ve.render(Se,Pe)};function ce(T,z,Z){T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,yr(T,z,Z),T.side=yi,T.needsUpdate=!0,yr(T,z,Z),T.side=_n):yr(T,z,Z)}this.compile=function(T,z,Z=null){Z===null&&(Z=T),m=ft.get(Z),m.init(),y.push(m),Z.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(M._useLegacyLights);const $=new Set;return T.traverse(function(q){const St=q.material;if(St)if(Array.isArray(St))for(let Ct=0;Ct<St.length;Ct++){const Ft=St[Ct];ce(Ft,Z,q),$.add(Ft)}else ce(St,Z,q),$.add(St)}),y.pop(),m=null,$},this.compileAsync=function(T,z,Z=null){const $=this.compile(T,z,Z);return new Promise(q=>{function St(){if($.forEach(function(Ct){nt.get(Ct).currentProgram.isReady()&&$.delete(Ct)}),$.size===0){q(T);return}setTimeout(St,10)}N.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let he=null;function Ce(T){he&&he(T)}function Ve(){We.stop()}function ue(){We.start()}const We=new Id;We.setAnimationLoop(Ce),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(T){he=T,Jt.setAnimationLoop(T),T===null?We.stop():We.start()},Jt.addEventListener("sessionstart",Ve),Jt.addEventListener("sessionend",ue),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(z),z=Jt.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,z,C),m=ft.get(T,y.length),m.init(),y.push(m),At.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Q.setFromProjectionMatrix(At),yt=this.localClippingEnabled,lt=wt.init(this.clippingPlanes,yt),_=ut.get(T,p.length),_.init(),p.push(_),En(T,z,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(J,it),this.info.render.frame++,lt===!0&&wt.beginShadows();const Z=m.state.shadowsArray;if(k.render(Z,T,z),lt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),bt.render(_,T),m.setupLights(M._useLegacyLights),z.isArrayCamera){const $=z.cameras;for(let q=0,St=$.length;q<St;q++){const Ct=$[q];Fl(_,T,Ct,Ct.viewport)}}else Fl(_,T,z);C!==null&&(b.updateMultisampleRenderTarget(C),b.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(M,T,z),Dt.resetDefaultState(),G=-1,E=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function En(T,z,Z,$){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){$&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(At);const Ct=H.update(T),Ft=T.material;Ft.visible&&_.push(T,Ct,Ft,Z,Ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){const Ct=H.update(T),Ft=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ht.copy(Ct.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(At)),Array.isArray(Ft)){const Vt=Ct.groups;for(let jt=0,Xt=Vt.length;jt<Xt;jt++){const Yt=Vt[jt],Se=Ft[Yt.materialIndex];Se&&Se.visible&&_.push(T,Ct,Se,Z,Ht.z,Yt)}}else Ft.visible&&_.push(T,Ct,Ft,Z,Ht.z,null)}}const St=T.children;for(let Ct=0,Ft=St.length;Ct<Ft;Ct++)En(St[Ct],z,Z,$)}function Fl(T,z,Z,$){const q=T.opaque,St=T.transmissive,Ct=T.transparent;m.setupLightsView(Z),lt===!0&&wt.setGlobalState(M.clippingPlanes,Z),St.length>0&&jd(q,St,z,Z),$&&B.viewport(A.copy($)),q.length>0&&xr(q,z,Z),St.length>0&&xr(St,z,Z),Ct.length>0&&xr(Ct,z,Z),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function jd(T,z,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;const St=V.isWebGL2;Tt===null&&(Tt=new ki(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")?hr:vi,minFilter:cr,samples:St?4:0})),M.getDrawingBufferSize(zt),St?Tt.setSize(zt.x,zt.y):Tt.setSize(mo(zt.x),mo(zt.y));const Ct=M.getRenderTarget();M.setRenderTarget(Tt),M.getClearColor(ct),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear();const Ft=M.toneMapping;M.toneMapping=_i,xr(T,Z,$),b.updateMultisampleRenderTarget(Tt),b.updateRenderTargetMipmap(Tt);let Vt=!1;for(let jt=0,Xt=z.length;jt<Xt;jt++){const Yt=z[jt],Se=Yt.object,en=Yt.geometry,Pe=Yt.material,Gn=Yt.group;if(Pe.side===_n&&Se.layers.test($.layers)){const ve=Pe.side;Pe.side=Qe,Pe.needsUpdate=!0,Ol(Se,Z,$,en,Pe,Gn),Pe.side=ve,Pe.needsUpdate=!0,Vt=!0}}Vt===!0&&(b.updateMultisampleRenderTarget(Tt),b.updateRenderTargetMipmap(Tt)),M.setRenderTarget(Ct),M.setClearColor(ct,F),M.toneMapping=Ft}function xr(T,z,Z){const $=z.isScene===!0?z.overrideMaterial:null;for(let q=0,St=T.length;q<St;q++){const Ct=T[q],Ft=Ct.object,Vt=Ct.geometry,jt=$===null?Ct.material:$,Xt=Ct.group;Ft.layers.test(Z.layers)&&Ol(Ft,z,Z,Vt,jt,Xt)}}function Ol(T,z,Z,$,q,St){T.onBeforeRender(M,z,Z,$,q,St),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(M,z,Z,$,T,St),q.transparent===!0&&q.side===_n&&q.forceSinglePass===!1?(q.side=Qe,q.needsUpdate=!0,M.renderBufferDirect(Z,z,$,q,T,St),q.side=yi,q.needsUpdate=!0,M.renderBufferDirect(Z,z,$,q,T,St),q.side=_n):M.renderBufferDirect(Z,z,$,q,T,St),T.onAfterRender(M,z,Z,$,q,St)}function yr(T,z,Z){z.isScene!==!0&&(z=Pt);const $=nt.get(T),q=m.state.lights,St=m.state.shadowsArray,Ct=q.state.version,Ft=at.getParameters(T,q.state,St,z,Z),Vt=at.getProgramCacheKey(Ft);let jt=$.programs;$.environment=T.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(T.isMeshStandardMaterial?P:x).get(T.envMap||$.environment),jt===void 0&&(T.addEventListener("dispose",xt),jt=new Map,$.programs=jt);let Xt=jt.get(Vt);if(Xt!==void 0){if($.currentProgram===Xt&&$.lightsStateVersion===Ct)return zl(T,Ft),Xt}else Ft.uniforms=at.getUniforms(T),T.onBuild(Z,Ft,M),T.onBeforeCompile(Ft,M),Xt=at.acquireProgram(Ft,Vt),jt.set(Vt,Xt),$.uniforms=Ft.uniforms;const Yt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Yt.clippingPlanes=wt.uniform),zl(T,Ft),$.needsLights=Qd(T),$.lightsStateVersion=Ct,$.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.lightProbe.value=q.state.probe,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.directionalShadowMap.value=q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotShadowMap.value=q.state.spotShadowMap,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMap.value=q.state.pointShadowMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=Xt,$.uniformsList=null,Xt}function Bl(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=no.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function zl(T,z){const Z=nt.get(T);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Jd(T,z,Z,$,q){z.isScene!==!0&&(z=Pt),b.resetTextureUnits();const St=z.fog,Ct=$.isMeshStandardMaterial?z.environment:null,Ft=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ii,Vt=($.isMeshStandardMaterial?P:x).get($.envMap||Ct),jt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Yt=!!Z.morphAttributes.position,Se=!!Z.morphAttributes.normal,en=!!Z.morphAttributes.color;let Pe=_i;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=M.toneMapping);const Gn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ve=Gn!==void 0?Gn.length:0,$t=nt.get($),Uo=m.state.lights;if(lt===!0&&(yt===!0||T!==E)){const an=T===E&&$.id===G;wt.setState($,T,an)}let ye=!1;$.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Uo.state.version||$t.outputColorSpace!==Ft||q.isBatchedMesh&&$t.batching===!1||!q.isBatchedMesh&&$t.batching===!0||q.isInstancedMesh&&$t.instancing===!1||!q.isInstancedMesh&&$t.instancing===!0||q.isSkinnedMesh&&$t.skinning===!1||!q.isSkinnedMesh&&$t.skinning===!0||q.isInstancedMesh&&$t.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&$t.instancingColor===!1&&q.instanceColor!==null||$t.envMap!==Vt||$.fog===!0&&$t.fog!==St||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==wt.numPlanes||$t.numIntersection!==wt.numIntersection)||$t.vertexAlphas!==jt||$t.vertexTangents!==Xt||$t.morphTargets!==Yt||$t.morphNormals!==Se||$t.morphColors!==en||$t.toneMapping!==Pe||V.isWebGL2===!0&&$t.morphTargetsCount!==ve)&&(ye=!0):(ye=!0,$t.__version=$.version);let Mi=$t.currentProgram;ye===!0&&(Mi=yr($,z,q));let kl=!1,Cs=!1,No=!1;const Fe=Mi.getUniforms(),Si=$t.uniforms;if(B.useProgram(Mi.program)&&(kl=!0,Cs=!0,No=!0),$.id!==G&&(G=$.id,Cs=!0),kl||E!==T){Fe.setValue(g,"projectionMatrix",T.projectionMatrix),Fe.setValue(g,"viewMatrix",T.matrixWorldInverse);const an=Fe.map.cameraPosition;an!==void 0&&an.setValue(g,Ht.setFromMatrixPosition(T.matrixWorld)),V.logarithmicDepthBuffer&&Fe.setValue(g,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Fe.setValue(g,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,Cs=!0,No=!0)}if(q.isSkinnedMesh){Fe.setOptional(g,q,"bindMatrix"),Fe.setOptional(g,q,"bindMatrixInverse");const an=q.skeleton;an&&(V.floatVertexTextures?(an.boneTexture===null&&an.computeBoneTexture(),Fe.setValue(g,"boneTexture",an.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Fe.setOptional(g,q,"batchingTexture"),Fe.setValue(g,"batchingTexture",q._matricesTexture,b));const Fo=Z.morphAttributes;if((Fo.position!==void 0||Fo.normal!==void 0||Fo.color!==void 0&&V.isWebGL2===!0)&&It.update(q,Z,Mi),(Cs||$t.receiveShadow!==q.receiveShadow)&&($t.receiveShadow=q.receiveShadow,Fe.setValue(g,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Si.envMap.value=Vt,Si.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),Cs&&(Fe.setValue(g,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&$d(Si,No),St&&$.fog===!0&&rt.refreshFogUniforms(Si,St),rt.refreshMaterialUniforms(Si,$,et,Y,Tt),no.upload(g,Bl($t),Si,b)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(no.upload(g,Bl($t),Si,b),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Fe.setValue(g,"center",q.center),Fe.setValue(g,"modelViewMatrix",q.modelViewMatrix),Fe.setValue(g,"normalMatrix",q.normalMatrix),Fe.setValue(g,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const an=$.uniformsGroups;for(let Oo=0,tf=an.length;Oo<tf;Oo++)if(V.isWebGL2){const Gl=an[Oo];te.update(Gl,Mi),te.bind(Gl,Mi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Mi}function $d(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Qd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,z,Z){nt.get(T.texture).__webglTexture=z,nt.get(T.depthTexture).__webglTexture=Z;const $=nt.get(T);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,z){const Z=nt.get(T);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Z=0){C=T,L=z,w=Z;let $=!0,q=null,St=!1,Ct=!1;if(T){const Vt=nt.get(T);Vt.__useDefaultFramebuffer!==void 0?(B.bindFramebuffer(g.FRAMEBUFFER,null),$=!1):Vt.__webglFramebuffer===void 0?b.setupRenderTarget(T):Vt.__hasExternalTextures&&b.rebindTextures(T,nt.get(T.texture).__webglTexture,nt.get(T.depthTexture).__webglTexture);const jt=T.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ct=!0);const Xt=nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?q=Xt[z][Z]:q=Xt[z],St=!0):V.isWebGL2&&T.samples>0&&b.useMultisampledRTT(T)===!1?q=nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[Z]:q=Xt,A.copy(T.viewport),K.copy(T.scissor),j=T.scissorTest}else A.copy(ot).multiplyScalar(et).floor(),K.copy(dt).multiplyScalar(et).floor(),j=ht;if(B.bindFramebuffer(g.FRAMEBUFFER,q)&&V.drawBuffers&&$&&B.drawBuffers(T,q),B.viewport(A),B.scissor(K),B.setScissorTest(j),St){const Vt=nt.get(T.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+z,Vt.__webglTexture,Z)}else if(Ct){const Vt=nt.get(T.texture),jt=z||0;g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,Vt.__webglTexture,Z||0,jt)}G=-1},this.readRenderTargetPixels=function(T,z,Z,$,q,St,Ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){B.bindFramebuffer(g.FRAMEBUFFER,Ft);try{const Vt=T.texture,jt=Vt.format,Xt=Vt.type;if(jt!==xn&&_t.convert(jt)!==g.getParameter(g.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Yt=Xt===hr&&(N.has("EXT_color_buffer_half_float")||V.isWebGL2&&N.has("EXT_color_buffer_float"));if(Xt!==vi&&_t.convert(Xt)!==g.getParameter(g.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xt===mi&&(V.isWebGL2||N.has("OES_texture_float")||N.has("WEBGL_color_buffer_float")))&&!Yt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-$&&Z>=0&&Z<=T.height-q&&g.readPixels(z,Z,$,q,_t.convert(jt),_t.convert(Xt),St)}finally{const Vt=C!==null?nt.get(C).__webglFramebuffer:null;B.bindFramebuffer(g.FRAMEBUFFER,Vt)}}},this.copyFramebufferToTexture=function(T,z,Z=0){const $=Math.pow(2,-Z),q=Math.floor(z.image.width*$),St=Math.floor(z.image.height*$);b.setTexture2D(z,0),g.copyTexSubImage2D(g.TEXTURE_2D,Z,0,0,T.x,T.y,q,St),B.unbindTexture()},this.copyTextureToTexture=function(T,z,Z,$=0){const q=z.image.width,St=z.image.height,Ct=_t.convert(Z.format),Ft=_t.convert(Z.type);b.setTexture2D(Z,0),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,Z.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,Z.unpackAlignment),z.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,$,T.x,T.y,q,St,Ct,Ft,z.image.data):z.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,$,T.x,T.y,z.mipmaps[0].width,z.mipmaps[0].height,Ct,z.mipmaps[0].data):g.texSubImage2D(g.TEXTURE_2D,$,T.x,T.y,Ct,Ft,z.image),$===0&&Z.generateMipmaps&&g.generateMipmap(g.TEXTURE_2D),B.unbindTexture()},this.copyTextureToTexture3D=function(T,z,Z,$,q=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const St=T.max.x-T.min.x+1,Ct=T.max.y-T.min.y+1,Ft=T.max.z-T.min.z+1,Vt=_t.convert($.format),jt=_t.convert($.type);let Xt;if($.isData3DTexture)b.setTexture3D($,0),Xt=g.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)b.setTexture2DArray($,0),Xt=g.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,$.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,$.unpackAlignment);const Yt=g.getParameter(g.UNPACK_ROW_LENGTH),Se=g.getParameter(g.UNPACK_IMAGE_HEIGHT),en=g.getParameter(g.UNPACK_SKIP_PIXELS),Pe=g.getParameter(g.UNPACK_SKIP_ROWS),Gn=g.getParameter(g.UNPACK_SKIP_IMAGES),ve=Z.isCompressedTexture?Z.mipmaps[q]:Z.image;g.pixelStorei(g.UNPACK_ROW_LENGTH,ve.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,ve.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,T.min.x),g.pixelStorei(g.UNPACK_SKIP_ROWS,T.min.y),g.pixelStorei(g.UNPACK_SKIP_IMAGES,T.min.z),Z.isDataTexture||Z.isData3DTexture?g.texSubImage3D(Xt,q,z.x,z.y,z.z,St,Ct,Ft,Vt,jt,ve.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),g.compressedTexSubImage3D(Xt,q,z.x,z.y,z.z,St,Ct,Ft,Vt,ve.data)):g.texSubImage3D(Xt,q,z.x,z.y,z.z,St,Ct,Ft,Vt,jt,ve),g.pixelStorei(g.UNPACK_ROW_LENGTH,Yt),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,Se),g.pixelStorei(g.UNPACK_SKIP_PIXELS,en),g.pixelStorei(g.UNPACK_SKIP_ROWS,Pe),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Gn),q===0&&$.generateMipmaps&&g.generateMipmap(Xt),B.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),B.unbindTexture()},this.resetState=function(){L=0,w=0,C=null,B.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===wl?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===Co?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ne?zi:xd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===zi?Ne:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Hy extends Gd{}Hy.prototype.isWebGL1Renderer=!0;class dr{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=i}clone(){return new dr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vy extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class Wy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ja,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new R;class _o{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _o(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vo extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ls;const Fs=new R,cs=new R,hs=new R,us=new gt,Os=new gt,Hd=new xe,qr=new R,Bs=new R,Zr=new R,Bh=new gt,Ea=new gt,zh=new gt;class tl extends Ee{constructor(t=new vo){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wy(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new _o(i,3,0,!1)),ls.setAttribute("uv",new _o(i,2,3,!1))}this.geometry=ls,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Kr(qr.set(-.5,-.5,0),hs,a,cs,s,r),Kr(Bs.set(.5,-.5,0),hs,a,cs,s,r),Kr(Zr.set(.5,.5,0),hs,a,cs,s,r),Bh.set(0,0),Ea.set(1,0),zh.set(1,1);let o=t.ray.intersectTriangle(qr,Bs,Zr,!1,Fs);if(o===null&&(Kr(Bs.set(-.5,.5,0),hs,a,cs,s,r),Ea.set(0,1),o=t.ray.intersectTriangle(qr,Zr,Bs,!1,Fs),o===null))return;const l=t.ray.origin.distanceTo(Fs);l<t.near||l>t.far||e.push({distance:l,point:Fs.clone(),uv:un.getInterpolation(Fs,qr,Bs,Zr,Bh,Ea,zh,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Kr(n,t,e,i,s,r){us.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Os.x=r*us.x-s*us.y,Os.y=s*us.x+r*us.y):Os.copy(us),n.copy(t),n.x+=Os.x,n.y+=Os.y,n.applyMatrix4(Hd)}class Cl extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kh=new R,Gh=new R,Hh=new xe,Ta=new Td,jr=new Po;class el extends Ee{constructor(t=new Te,e=new Cl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)kh.fromBufferAttribute(e,s-1),Gh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kh.distanceTo(Gh);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;Hh.copy(s).invert(),Ta.copy(t.ray).applyMatrix4(Hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new R,h=new R,u=new R,d=new R,f=this.isLineSegments?2:1,v=i.index,m=i.attributes.position;if(v!==null){const p=Math.max(0,a.start),y=Math.min(v.count,a.start+a.count);for(let M=p,S=y-1;M<S;M+=f){const L=v.getX(M),w=v.getX(M+1);if(c.fromBufferAttribute(m,L),h.fromBufferAttribute(m,w),Ta.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const G=t.ray.origin.distanceTo(d);G<t.near||G>t.far||e.push({distance:G,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let M=p,S=y-1;M<S;M+=f){if(c.fromBufferAttribute(m,M),h.fromBufferAttribute(m,M+1),Ta.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const w=t.ray.origin.distanceTo(d);w<t.near||w>t.far||e.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Vh=new R,Wh=new R;class Xy extends el{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Vh.fromBufferAttribute(e,s),Wh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vh.distanceTo(Wh);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nl extends tn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new R,s=[],r=[],a=[],o=new R,l=new xe;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Pl extends kn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const i=e||new gt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yy extends Pl{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ll(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Jr=new R,Aa=new Ll,Ra=new Ll,Ca=new Ll;class qy extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Aa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,_,m),Ra.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,_,m),Ca.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ra.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ca.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Aa.calc(l),Ra.calc(l),Ca.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xh(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Zy(n,t){const e=1-n;return e*e*t}function Ky(n,t){return 2*(1-n)*n*t}function jy(n,t){return n*n*t}function nr(n,t,e,i){return Zy(n,t)+Ky(n,e)+jy(n,i)}function Jy(n,t){const e=1-n;return e*e*e*t}function $y(n,t){const e=1-n;return 3*e*e*n*t}function Qy(n,t){return 3*(1-n)*n*n*t}function tM(n,t){return n*n*n*t}function ir(n,t,e,i,s){return Jy(n,t)+$y(n,e)+Qy(n,i)+tM(n,s)}class Vd extends kn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(t,s.x,r.x,a.x,o.x),ir(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eM extends kn{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ir(t,s.x,r.x,a.x,o.x),ir(t,s.y,r.y,a.y,o.y),ir(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wd extends kn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nM extends kn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xd extends kn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(t,s.x,r.x,a.x),nr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iM extends kn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(nr(t,s.x,r.x,a.x),nr(t,s.y,r.y,a.y),nr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yd extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Xh(o,l.x,c.x,h.x,u.x),Xh(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var Yh=Object.freeze({__proto__:null,ArcCurve:Yy,CatmullRomCurve3:qy,CubicBezierCurve:Vd,CubicBezierCurve3:eM,EllipseCurve:Pl,LineCurve:Wd,LineCurve3:nM,QuadraticBezierCurve:Xd,QuadraticBezierCurve3:iM,SplineCurve:Yd});class sM extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Yh[s.type]().fromJSON(s))}return this}}class rM extends sM{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Wd(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Xd(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new Vd(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Yd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){const c=new Pl(t,e,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Dl extends Te{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,d=new gt,f=new R,v=new R,_=new R;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(v)}for(let y=0;y<=e;y++){const M=i+y*h*s,S=Math.sin(M),L=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*S,u.y=t[w].y,u.z=t[w].x*L,a.push(u.x,u.y,u.z),d.x=y/e,d.y=w/(t.length-1),o.push(d.x,d.y);const C=l[3*w+0]*S,G=l[3*w+1],E=l[3*w+0]*L;c.push(C,G,E)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const S=M+y*t.length,L=S,w=S+t.length,C=S+t.length+1,G=S+1;r.push(L,w,G),r.push(C,G,w)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dl(t.points,t.segments,t.phiStart,t.phiLength)}}class Un extends Dl{constructor(t=1,e=1,i=4,s=8){const r=new rM;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Un(t.radius,t.length,t.capSegments,t.radialSegments)}}class Il extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ze extends Te{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let v=0;const _=[],m=i/2;let p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function y(){const S=new R,L=new R;let w=0;const C=(e-t)/i;for(let G=0;G<=r;G++){const E=[],A=G/r,K=A*(e-t)+t;for(let j=0;j<=s;j++){const ct=j/s,F=ct*l+o,X=Math.sin(F),Y=Math.cos(F);L.x=K*X,L.y=-A*i+m,L.z=K*Y,u.push(L.x,L.y,L.z),S.set(X,C,Y).normalize(),d.push(S.x,S.y,S.z),f.push(ct,1-A),E.push(v++)}_.push(E)}for(let G=0;G<s;G++)for(let E=0;E<r;E++){const A=_[E][G],K=_[E+1][G],j=_[E+1][G+1],ct=_[E][G+1];h.push(A,K,ct),h.push(K,j,ct),w+=6}c.addGroup(p,w,0),p+=w}function M(S){const L=v,w=new gt,C=new R;let G=0;const E=S===!0?t:e,A=S===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),v++;const K=v;for(let j=0;j<=s;j++){const F=j/s*l+o,X=Math.cos(F),Y=Math.sin(F);C.x=E*Y,C.y=m*A,C.z=E*X,u.push(C.x,C.y,C.z),d.push(0,A,0),w.x=X*.5+.5,w.y=Y*.5*A+.5,f.push(w.x,w.y),v++}for(let j=0;j<s;j++){const ct=L+j,F=K+j;S===!0?h.push(F,F+1,ct):h.push(F+1,F,ct),G+=3}c.addGroup(p,G,S===!0?1:2),p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn extends Ze{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ul extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new R,S=new R,L=new R;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],S),f(e[w+2],L),l(M,S,L,y)}function l(y,M,S,L){const w=L+1,C=[];for(let G=0;G<=w;G++){C[G]=[];const E=y.clone().lerp(S,G/w),A=M.clone().lerp(S,G/w),K=w-G;for(let j=0;j<=K;j++)j===0&&G===w?C[G][j]=E:C[G][j]=E.clone().lerp(A,j/K)}for(let G=0;G<w;G++)for(let E=0;E<2*(w-G)-1;E++){const A=Math.floor(E/2);E%2===0?(d(C[G][A+1]),d(C[G+1][A]),d(C[G][A])):(d(C[G][A+1]),d(C[G+1][A+1]),d(C[G+1][A]))}}function c(y){const M=new R;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){const y=new R;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const S=m(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(S,1-L)}v(),u()}function u(){for(let y=0;y<a.length;y+=6){const M=a[y+0],S=a[y+2],L=a[y+4],w=Math.max(M,S,L),C=Math.min(M,S,L);w>.9&&C<.1&&(M<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const S=y*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function v(){const y=new R,M=new R,S=new R,L=new R,w=new gt,C=new gt,G=new gt;for(let E=0,A=0;E<r.length;E+=9,A+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),w.set(a[A+0],a[A+1]),C.set(a[A+2],a[A+3]),G.set(a[A+4],a[A+5]),L.copy(y).add(M).add(S).divideScalar(3);const K=m(L);_(w,A+0,y,K),_(C,A+2,M,K),_(G,A+4,S,K)}}function _(y,M,S,L){L<0&&y.x===1&&(a[M]=y.x-1),S.x===0&&S.z===0&&(a[M]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.vertices,t.indices,t.radius,t.details)}}class Io extends Ul{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Io(t.radius,t.detail)}}class Nl extends Te{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new R,v=new gt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const y=p+m,M=y,S=y+i+1,L=y+i+2,w=y+1;o.push(M,S,w),o.push(S,L,w)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ke extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],v=[],_=[],m=[];for(let p=0;p<=i;p++){const y=[],M=p/i;let S=0;p===0&&a===0?S=.5/e:p===i&&l===Math.PI&&(S=-.5/e);for(let L=0;L<=e;L++){const w=L/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+S,1-M),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const M=h[p][y+1],S=h[p][y],L=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(M,S,w),(p!==i-1||l<Math.PI)&&f.push(S,L,w)}this.setIndex(f),this.setAttribute("position",new ee(v,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hi extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){const _=v/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){const _=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,p=(s+1)*(f-1)+v,y=(s+1)*f+v;a.push(_,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rt extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yd,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qh extends Cl{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class vr extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class oM extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pa=new xe,Zh=new R,Kh=new R;class qd{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Al,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const jh=new xe,zs=new R,La=new R;class aM extends qd{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),i.position.copy(zs),La.copy(i.position),La.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(La),i.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),jh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh)}}class di extends vr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new aM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lM extends qd{constructor(){super(new Ud(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zd extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new lM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kd extends vr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class cM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Jh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Jh(){return(typeof performance>"u"?Date:performance).now()}class hM extends Xy{constructor(t=10,e=10,i=4473924,s=8947848){i=new Kt(i),s=new Kt(s);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let d=0,f=0,v=-o;d<=e;d++,v+=a){l.push(-o,0,v,o,0,v),l.push(v,0,-o,v,0,o);const _=d===r?i:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}const h=new Te;h.setAttribute("position",new ee(l,3)),h.setAttribute("color",new ee(c,3));const u=new Cl({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);const ks={default:{name:"默认城市",bgColor:8900331,fogColor:8900331,fogNear:80,fogFar:300,groundColor:3815994,groundRoughness:.9,sidewalkColor:7039851,roadColor:2763306,buildingColors:[7043980,9149891,6122878,8359053,9807270,12436423],roofColor:4868698,accentColor:4886745,spawnPoint:{x:0,y:1.7,z:50},ambientIntensity:.6,ambientColor:16777215,sunIntensity:.9,sunColor:16777215,sunPosition:{x:50,y:80,z:30},buildingHeightMin:15,buildingHeightMax:75,buildingWidthMin:8,buildingWidthMax:20,buildingStyle:"modern",decorationDensity:.6,parkourDifficulty:1},paris:{name:"巴黎",bgColor:13154464,fogColor:13154464,fogNear:60,fogFar:250,groundColor:10391166,groundRoughness:.85,sidewalkColor:12891294,roadColor:4866104,buildingColors:[15259848,13943988,13154464,12560536,14469296,13615016],roofColor:8022618,accentColor:13935988,spawnPoint:{x:-30,y:1.7,z:40},ambientIntensity:.7,ambientColor:16773328,sunIntensity:.8,sunColor:16771264,sunPosition:{x:40,y:60,z:20},buildingHeightMin:10,buildingHeightMax:40,buildingWidthMin:6,buildingWidthMax:16,buildingStyle:"haussmann",decorationDensity:.8,parkourDifficulty:.8},hongkong:{name:"香港",bgColor:1710638,fogColor:1710638,fogNear:40,fogFar:200,groundColor:1710634,groundRoughness:.7,sidewalkColor:2763322,roadColor:986911,buildingColors:[2763326,3816014,1710654,4868702,2763342,3816030],roofColor:1710638,accentColor:16739229,spawnPoint:{x:20,y:1.7,z:45},ambientIntensity:.3,ambientColor:4210943,sunIntensity:.3,sunColor:8947967,sunPosition:{x:-30,y:40,z:10},buildingHeightMin:25,buildingHeightMax:105,buildingWidthMin:5,buildingWidthMax:14,buildingStyle:"neon",decorationDensity:.9,parkourDifficulty:1.3},dubai:{name:"迪拜",bgColor:16113331,fogColor:16113331,fogNear:100,fogFar:400,groundColor:12759680,groundRoughness:.95,sidewalkColor:13943968,roadColor:3814696,buildingColors:[15790320,14737632,13684944,16777215,15263976,14211288],roofColor:12632256,accentColor:13216110,spawnPoint:{x:0,y:1.7,z:55},ambientIntensity:.8,ambientColor:16775392,sunIntensity:1.2,sunColor:16777200,sunPosition:{x:80,y:100,z:50},buildingHeightMin:30,buildingHeightMax:130,buildingWidthMin:8,buildingWidthMax:20,buildingStyle:"futuristic",decorationDensity:.4,parkourDifficulty:1.1},newyork:{name:"纽约",bgColor:7372944,fogColor:7372944,fogNear:70,fogFar:280,groundColor:4868682,groundRoughness:.85,sidewalkColor:8026746,roadColor:2763306,buildingColors:[5921386,6974074,4868698,8026762,3816010,9079450],roofColor:3816010,accentColor:3066993,spawnPoint:{x:-25,y:1.7,z:50},ambientIntensity:.5,ambientColor:13684960,sunIntensity:.7,sunColor:16773344,sunPosition:{x:60,y:70,z:40},buildingHeightMin:20,buildingHeightMax:90,buildingWidthMin:10,buildingWidthMax:18,buildingStyle:"brownstone",decorationDensity:.7,parkourDifficulty:1}};class $h{constructor(t,e="default"){this.scene=t,this.buildings=[],this.obstacles=[],this.collisionBoxes=[],this.groundY=0,this.mapId=e,this.config=ks[e]||ks.default,this.rooftopPaths=[],this.decorations=[]}getSpawnPoint(){const t=this.config.spawnPoint;return new R(t.x,t.y,t.z)}setMap(t){this.mapId=t,this.config=ks[t]||ks.default}static getAvailableMaps(){return Object.entries(ks).map(([t,e])=>({id:t,name:e.name}))}build(){this.createGround(),this.createRoads(),this.createBuildings(),this.createObstacles(),this.createParkourRoute(),this.createMapSpecificElements(),this.createDecorations(),this.createRooftopPaths()}clear(){[...this.buildings,...this.obstacles,...this.rooftopPaths,...this.decorations].forEach(i=>{i.parent&&i.parent.remove(i),i.geometry&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material.forEach(s=>s.dispose()):i.material.dispose())}),this.buildings=[],this.obstacles=[],this.collisionBoxes=[],this.rooftopPaths=[],this.decorations=[];const e=[];this.scene.traverse(i=>{i!==this.scene&&!(i instanceof vr)&&!(i instanceof Tl)&&e.push(i)}),e.forEach(i=>{i.parent&&i.parent.remove(i)})}createGround(){const t=new st(new cn(500,500),new Rt({color:this.config.groundColor,roughness:this.config.groundRoughness,metalness:.1}));t.rotation.x=-Math.PI/2,t.position.y=this.groundY,t.receiveShadow=!0,this.scene.add(t),this.scene.add(new hM(500,100,5592405,4473924).translateY(.01)),this.scene.fog=new dr(this.config.fogColor,this.config.fogNear,this.config.fogFar),this.scene.background=new Kt(this.config.bgColor),this.scene.add(new Kd(this.config.ambientColor,this.config.ambientIntensity));const e=new Zd(this.config.sunColor,this.config.sunIntensity);e.position.set(this.config.sunPosition.x,this.config.sunPosition.y,this.config.sunPosition.z),e.castShadow=!0,e.shadow.mapSize.width=2048,e.shadow.mapSize.height=2048,e.shadow.camera.near=.5,e.shadow.camera.far=500,e.shadow.camera.left=-150,e.shadow.camera.right=150,e.shadow.camera.top=150,e.shadow.camera.bottom=-150,this.scene.add(e)}createRoads(){const t=new Rt({color:this.config.roadColor,roughness:.8}),e=new Rt({color:this.config.sidewalkColor,roughness:.75}),i=new st(new cn(15,500),t);i.rotation.x=-Math.PI/2,i.position.y=.02,this.scene.add(i);for(const o of[9,-9]){const l=new st(new cn(3,500),e);l.rotation.x=-Math.PI/2,l.position.set(o,.025,0),this.scene.add(l)}const s=this.mapId==="hongkong"?16777215:16776960,r=new le({color:s});for(let o=-240;o<250;o+=8){const l=new st(new Bt(.3,.05,4),r);l.position.set(0,.03,o),this.scene.add(l)}const a=new st(new cn(500,15),t);a.rotation.x=-Math.PI/2,a.position.y=.02,this.scene.add(a);for(const o of[9,-9]){const l=new st(new cn(500,3),e);l.rotation.x=-Math.PI/2,l.position.set(0,.025,o),this.scene.add(l)}}createBuildings(){const t=new le({color:16769126}),e=new Rt({color:8947848,roughness:.7,metalness:.3});for(let i=0;i<4;i++){const s=i%2===0?1:-1,r=i<2?1:-1;for(let a=0;a<8;a++)for(let o=0;o<8;o++)if(Math.random()>.2){const l=this.getBuildingDimensions(),c=s*(25+a*25+Math.random()*5),h=r*(25+o*25+Math.random()*5);if(Math.abs(c)<10&&Math.abs(h)<10)continue;const u=this.config.buildingColors[Math.floor(Math.random()*this.config.buildingColors.length)],d=new Rt({color:u,roughness:.7,metalness:.3}),f=Math.random();f<.15?this.createLShapedBuilding(c,h,l,d,t,e):f<.25?this.createTShapedBuilding(c,h,l,d,t,e):f<.4?this.createSteppedBuilding(c,h,l,d,t,e):this.createBoxBuilding(c,h,l,d,t,e)}}}createBoxBuilding(t,e,i,s,r,a){const{width:o,depth:l,height:c}=i,h=new st(new Bt(o,c,l),s);h.position.set(t,c/2+this.groundY,e),h.castShadow=!0,h.receiveShadow=!0,this.scene.add(h),this.buildings.push(h),this.collisionBoxes.push({mesh:h,minX:t-o/2,maxX:t+o/2,minY:this.groundY,maxY:this.groundY+c,minZ:e-l/2,maxZ:e+l/2,width:o,height:c,depth:l}),this.addWindows(t,u=>u,e,o,c,l,r),this.addRooftopDetails(t,c,e,o,l),this.addFireEscapes(t,c,e,o,l),this.addBalconies(t,c,e,o,l,a)}createLShapedBuilding(t,e,i,s,r,a){const{width:o,depth:l,height:c}=i,h=o,u=l,d=c,f=o*.5,v=l*.5,_=c*(.7+Math.random()*.3),m=new st(new Bt(h,d,u),s);m.position.set(t-f/2,d/2+this.groundY,e),m.castShadow=!0,m.receiveShadow=!0,this.scene.add(m),this.buildings.push(m),this.collisionBoxes.push({mesh:m,minX:t-f/2-h/2,maxX:t-f/2+h/2,minY:this.groundY,maxY:this.groundY+d,minZ:e-u/2,maxZ:e+u/2,width:h,height:d,depth:u});const p=new st(new Bt(f,_,v),s);p.position.set(t+h/2-f/2,_/2+this.groundY,e+u/2-v/2),p.castShadow=!0,p.receiveShadow=!0,this.scene.add(p),this.buildings.push(p),this.collisionBoxes.push({mesh:p,minX:t+h/2-f,maxX:t+h/2,minY:this.groundY,maxY:this.groundY+_,minZ:e+u/2-v,maxZ:e+u/2,width:f,height:_,depth:v}),this.addWindows(t-f/2,y=>y,e,h,d,u,r),this.addRooftopDetails(t-f/2,d,e,h,u),this.addBalconies(t-f/2,d,e,h,u,a)}createTShapedBuilding(t,e,i,s,r,a){const{width:o,depth:l,height:c}=i,h=o*.4,u=l*.5,d=c,f=o,v=l,_=c*(.6+Math.random()*.3),m=new st(new Bt(h,d,u),s);m.position.set(t,d/2+this.groundY,e),m.castShadow=!0,m.receiveShadow=!0,this.scene.add(m),this.buildings.push(m),this.collisionBoxes.push({mesh:m,minX:t-h/2,maxX:t+h/2,minY:this.groundY,maxY:this.groundY+d,minZ:e-u/2,maxZ:e+u/2,width:h,height:d,depth:u});const p=new st(new Bt(f,_,v*.4),s);p.position.set(t,_/2+this.groundY,e-u/2+v*.2),p.castShadow=!0,p.receiveShadow=!0,this.scene.add(p),this.buildings.push(p),this.collisionBoxes.push({mesh:p,minX:t-f/2,maxX:t+f/2,minY:this.groundY,maxY:this.groundY+_,minZ:e-u/2-v*.2,maxZ:e-u/2+v*.2,width:f,height:_,depth:v*.4}),this.addWindows(t,y=>y,e,h,d,u,r),this.addRooftopDetails(t,d,e,h,u)}createSteppedBuilding(t,e,i,s,r,a){const{width:o,depth:l,height:c}=i,h=2+Math.floor(Math.random()*2),u=c/h,d=.15;for(let f=0;f<h;f++){const v=o*(1-f*d),_=l*(1-f*d),m=this.groundY+f*u,p=t+(f%2===0?0:(o-v)*.3),y=new st(new Bt(v,u,_),s);if(y.position.set(p,m+u/2,e),y.castShadow=!0,y.receiveShadow=!0,this.scene.add(y),this.buildings.push(y),this.collisionBoxes.push({mesh:y,minX:p-v/2,maxX:p+v/2,minY:m,maxY:m+u,minZ:e-_/2,maxZ:e+_/2,width:v,height:u,depth:_}),this.addWindows(p,M=>M,e,v,u,_,r),f<h-1){const M=o*(1-(f+1)*d),S=v-M,L=m+u;if(S>1){const w=new Rt({color:6710886,roughness:.8}),C=new st(new Bt(S,.3,_*.3),w);C.position.set(p-v/2+S/2,L+.15,e+_/2-_*.15),C.castShadow=!0,this.scene.add(C),this.buildings.push(C),this.collisionBoxes.push({mesh:C,minX:p-v/2,maxX:p-v/2+S,minY:L,maxY:L+.3,minZ:e+_/2-_*.3,maxZ:e+_/2,width:S,height:.3,depth:_*.3})}}}this.addRooftopDetails(t,c,e,o*(1-(h-1)*d),l*(1-(h-1)*d))}addRooftopDetails(t,e,i,s,r){const a=new Rt({color:this.config.roofColor,roughness:.8,metalness:.2}),o=new Rt({color:5921370,roughness:.6,metalness:.4}),l=new Rt({color:4885567,roughness:.9}),c=this.groundY+e;if(Math.random()>.4){const h=t-s/2+2+Math.random()*Math.max(s-4,1),u=i-r/2+2+Math.random()*Math.max(r-4,1),d=new st(new Bt(1.5,2,1.5),o);d.position.set(h,c+1,u),d.castShadow=!0,this.scene.add(d),this.buildings.push(d),this.collisionBoxes.push({mesh:d,minX:h-.75,maxX:h+.75,minY:c,maxY:c+2,minZ:u-.75,maxZ:u+.75,width:1.5,height:2,depth:1.5})}if(Math.random()>.5){const h=1+Math.floor(Math.random()*3);for(let u=0;u<h;u++){const d=t-s/2+1+Math.random()*Math.max(s-2,1),f=i-r/2+1+Math.random()*Math.max(r-2,1),v=new st(new Bt(1.2,.8,.8),o);v.position.set(d,c+.4,f),v.castShadow=!0,this.scene.add(v),this.buildings.push(v),this.collisionBoxes.push({mesh:v,minX:d-.6,maxX:d+.6,minY:c,maxY:c+.8,minZ:f-.4,maxZ:f+.4,width:1.2,height:.8,depth:.8})}}if(this.mapId==="newyork"&&Math.random()>.3){const h=new st(new Bt(s*.4,.3,r*.4),l);h.position.set(t,c+.15,i),h.castShadow=!0,this.scene.add(h)}Math.random()>.6&&this.addRoof(t,e,i,s,r,a)}addFireEscapes(t,e,i,s,r){if(e<20||Math.random()>.5)return;const a=new Rt({color:3815994,roughness:.6,metalness:.5}),o=Math.random()>.5?1:-1,l=Math.floor(e/6);for(let c=2;c<l;c++){const h=this.groundY+c*6,u=new st(new Bt(1.5,.1,r*.15),a);if(u.position.set(t+o*(s/2+.75),h,i),u.castShadow=!0,this.scene.add(u),this.buildings.push(u),this.collisionBoxes.push({mesh:u,minX:t+o*s/2,maxX:t+o*(s/2+1.5),minY:h-.05,maxY:h+.15,minZ:i-r*.075,maxZ:i+r*.075,width:1.5,height:.2,depth:r*.15}),c>2){const d=new st(new Bt(.1,1,r*.15),a);d.position.set(t+o*(s/2+1.45),h+.5,i),this.scene.add(d)}}}addBalconies(t,e,i,s,r,a){if(this.mapId==="dubai"||this.mapId==="hongkong")return;const o=Math.floor(e/5),l=Math.min(o,3+Math.floor(Math.random()*3));for(let c=0;c<l;c++){const h=2+Math.floor(Math.random()*Math.max(o-2,1)),u=this.groundY+h*5,d=Math.random()>.5?1:-1,f=new st(new Bt(s*.3,.2,1.5),a);f.position.set(t+d*(s/2+s*.15),u,i),f.castShadow=!0,this.scene.add(f),this.buildings.push(f),this.collisionBoxes.push({mesh:f,minX:t+d*s/2,maxX:t+d*(s/2+s*.3),minY:u-.1,maxY:u+.2,minZ:i-.75,maxZ:i+.75,width:s*.3,height:.3,depth:1.5});const v=new st(new Bt(s*.3,.8,.05),a);v.position.set(t+d*(s/2+s*.15),u+.5,i+.7),this.scene.add(v)}}getBuildingDimensions(){const t=this.config;return{width:t.buildingWidthMin+Math.random()*(t.buildingWidthMax-t.buildingWidthMin),depth:t.buildingWidthMin+Math.random()*(t.buildingWidthMax-t.buildingWidthMin),height:t.buildingHeightMin+Math.random()*(t.buildingHeightMax-t.buildingHeightMin)}}addWindows(t,e,i,s,r,a,o){const l=Math.floor(r/4),c=Math.floor(s/3);for(let h=1;h<l;h++)for(let u=0;u<c;u++)if(Math.random()>.3){const d=h*4,f=t-s/2+1.5+u*3,v=this.mapId==="hongkong"&&Math.random()>.5?16739229:16769126,_=this.mapId==="hongkong"?new le({color:v}):o,m=new st(new Bt(1.5,2,.1),_);m.position.set(f,d,i+a/2+.05),this.scene.add(m);const p=m.clone();p.position.set(f,d,i-a/2-.05),this.scene.add(p)}}addRoof(t,e,i,s,r,a){const o=5+Math.random()*10;if(this.mapId==="dubai"){const l=new st(new Rn(s*.15,o*2,8),a);l.position.set(t,e+o,i),l.castShadow=!0,this.scene.add(l),this.buildings.push(l),this.collisionBoxes.push({mesh:l,minX:t-s*.15,maxX:t+s*.15,minY:this.groundY+e,maxY:this.groundY+e+o*2,minZ:i-s*.15,maxZ:i+s*.15,width:s*.3,height:o*2,depth:s*.3})}else{const l=new st(new Bt(s*.5,o,r*.5),a);l.position.set(t,e+o/2,i),l.castShadow=!0,this.scene.add(l),this.buildings.push(l),this.collisionBoxes.push({mesh:l,minX:t-s*.25,maxX:t+s*.25,minY:this.groundY+e,maxY:this.groundY+e+o,minZ:i-r*.25,maxZ:i+r*.25,width:s*.5,height:o,depth:r*.5})}}createParkourRoute(){const t=new Rt({color:this.config.accentColor,roughness:.5,metalness:.5});this.getParkourPlatforms().forEach(e=>{const i=new st(new Bt(e.w,e.h,e.d),t);i.position.set(e.x,e.y+e.h/2,e.z),i.castShadow=!0,i.receiveShadow=!0,this.scene.add(i),this.buildings.push(i),this.collisionBoxes.push({mesh:i,minX:e.x-e.w/2,maxX:e.x+e.w/2,minY:e.y,maxY:e.y+e.h,minZ:e.z-e.d/2,maxZ:e.z+e.d/2,width:e.w,height:e.h,depth:e.d})})}getParkourPlatforms(){switch(this.mapId){case"paris":return[{x:-30,z:-25,w:10,h:2.5,d:8,y:2.5},{x:-22,z:-45,w:8,h:2,d:8,y:5},{x:-15,z:-60,w:10,h:2,d:10,y:3},{x:-25,z:-80,w:12,h:3,d:10,y:6},{x:-10,z:-100,w:8,h:2,d:8,y:8},{x:-20,z:-120,w:10,h:2,d:10,y:5},{x:-5,z:-140,w:14,h:2.5,d:14,y:10},{x:-15,z:-160,w:8,h:3,d:8,y:14},{x:0,z:-180,w:12,h:2,d:12,y:8},{x:-10,z:-200,w:10,h:2,d:10,y:18},{x:5,z:-210,w:6,h:2,d:6,y:25},{x:-5,z:-225,w:8,h:2,d:8,y:22}];case"hongkong":return[{x:20,z:-25,w:8,h:2,d:6,y:3},{x:25,z:-45,w:6,h:2,d:6,y:8},{x:30,z:-60,w:5,h:2,d:5,y:15},{x:22,z:-80,w:7,h:2,d:7,y:12},{x:35,z:-95,w:5,h:2,d:5,y:22},{x:28,z:-110,w:6,h:2,d:6,y:18},{x:40,z:-130,w:5,h:2,d:5,y:28},{x:30,z:-150,w:4,h:2,d:4,y:35},{x:20,z:-170,w:6,h:2,d:6,y:25},{x:35,z:-190,w:5,h:2,d:5,y:40},{x:25,z:-210,w:4,h:2,d:4,y:48},{x:40,z:-230,w:3,h:2,d:3,y:55}];case"dubai":return[{x:0,z:-30,w:14,h:3.5,d:14,y:4},{x:12,z:-55,w:10,h:3,d:10,y:9},{x:-8,z:-75,w:12,h:3,d:12,y:7},{x:18,z:-95,w:8,h:3,d:8,y:14},{x:5,z:-115,w:14,h:3.5,d:14,y:11},{x:-12,z:-135,w:10,h:4,d:10,y:18},{x:10,z:-155,w:8,h:3,d:8,y:24},{x:0,z:-175,w:16,h:3,d:16,y:16},{x:-8,z:-195,w:10,h:4,d:10,y:28},{x:5,z:-215,w:6,h:3,d:6,y:35},{x:-5,z:-235,w:8,h:3,d:8,y:42}];case"newyork":return[{x:-25,z:-25,w:10,h:3,d:10,y:3},{x:-18,z:-45,w:8,h:2,d:8,y:8},{x:-30,z:-60,w:10,h:3,d:10,y:6},{x:-20,z:-80,w:8,h:2,d:8,y:14},{x:-35,z:-100,w:12,h:3,d:12,y:10},{x:-25,z:-120,w:8,h:3,d:8,y:18},{x:-15,z:-140,w:10,h:2,d:10,y:14},{x:-30,z:-160,w:8,h:3,d:8,y:22},{x:-20,z:-180,w:12,h:3,d:12,y:16},{x:-35,z:-200,w:6,h:2,d:6,y:28},{x:-25,z:-220,w:8,h:3,d:8,y:24}];default:return[{x:0,z:-30,w:12,h:3,d:12,y:3},{x:8,z:-50,w:10,h:2,d:10,y:6},{x:-5,z:-70,w:12,h:3,d:12,y:4},{x:15,z:-90,w:8,h:4,d:8,y:8},{x:0,z:-110,w:15,h:3,d:15,y:5},{x:-10,z:-130,w:10,h:5,d:10,y:10},{x:5,z:-150,w:12,h:3,d:12,y:7},{x:0,z:-170,w:20,h:2,d:20,y:12}]}}createMapSpecificElements(){switch(this.mapId){case"paris":this.createParisElements();break;case"hongkong":this.createHongKongElements();break;case"dubai":this.createDubaiElements();break;case"newyork":this.createNewYorkElements();break}}createParisElements(){this.createEiffelTower(),this.createNotreDameArea(),this.createSeineBridge()}createEiffelTower(){const t=new Rt({color:9139029,roughness:.6,metalness:.4}),e=14,i=70;for(let l=0;l<4;l++){const c=new st(new Bt(2,i*.6,2),t),h=l*Math.PI/2+Math.PI/4;c.position.set(Math.cos(h)*e*.4,i*.3,Math.sin(h)*e*.4-200),c.castShadow=!0,this.scene.add(c),this.buildings.push(c)}const s=new Rt({color:9139029,roughness:.5,metalness:.5});[{y:i*.3,w:12,d:12},{y:i*.6,w:10,d:10},{y:i*.85,w:6,d:6}].forEach(l=>{const c=new st(new Bt(l.w,1,l.d),s);c.position.set(0,l.y,-200),c.castShadow=!0,this.scene.add(c),this.buildings.push(c),this.collisionBoxes.push({mesh:c,minX:-l.w/2,maxX:l.w/2,minY:l.y,maxY:l.y+1,minZ:-200-l.d/2,maxZ:-200+l.d/2,width:l.w,height:1,depth:l.d})});const a=new st(new Rn(1.5,i*.2,4),t);a.position.set(0,i,-200),a.castShadow=!0,this.scene.add(a),this.buildings.push(a);const o=new di(16768324,3,30);o.position.set(0,i+5,-200),this.scene.add(o)}createNotreDameArea(){const t=new Rt({color:11575440,roughness:.8,metalness:.1}),e=-60,i=-60,s=new st(new Bt(20,18,12),t);s.position.set(e,9,i),s.castShadow=!0,this.scene.add(s),this.buildings.push(s),this.collisionBoxes.push({mesh:s,minX:e-10,maxX:e+10,minY:0,maxY:18,minZ:i-6,maxZ:i+6,width:20,height:18,depth:12});const r=new Bt(4,30,4);for(const o of[-6,6]){const l=new st(r.clone(),t);l.position.set(e+o,15,i),l.castShadow=!0,this.scene.add(l),this.buildings.push(l),this.collisionBoxes.push({mesh:l,minX:e+o-2,maxX:e+o+2,minY:0,maxY:30,minZ:i-2,maxZ:i+2,width:4,height:30,depth:4})}const a=new st(new Rn(6,12,4),new Rt({color:4876874,roughness:.7}));a.position.set(e,24,i),a.rotation.y=Math.PI/4,a.castShadow=!0,this.scene.add(a),this.buildings.push(a)}createSeineBridge(){const t=new Rt({color:10522752,roughness:.6,metalness:.3}),e=new Rt({color:2775690,roughness:.3,metalness:.5}),i=new st(new cn(30,200),e);i.rotation.x=-Math.PI/2,i.position.set(50,.01,-100),this.scene.add(i);const s=new st(new Bt(10,1.5,30),t);s.position.set(50,5,-100),s.castShadow=!0,s.receiveShadow=!0,this.scene.add(s),this.buildings.push(s),this.collisionBoxes.push({mesh:s,minX:45,maxX:55,minY:4.25,maxY:5.75,minZ:-115,maxZ:-85,width:10,height:1.5,depth:30});for(let a=0;a<4;a++){const o=new st(new Hi(3,.4,8,12,Math.PI),t);o.position.set(50,4.5,-115+a*10),o.rotation.y=Math.PI/2,o.rotation.z=Math.PI,this.scene.add(o)}const r=new Rt({color:9075306,roughness:.7});for(const a of[45.5,54.5]){const o=new st(new Bt(.3,1.5,30),r);o.position.set(a,6,-100),this.scene.add(o)}}createHongKongElements(){this.createNeonSigns(),this.createBambooScaffolding(),this.createRooftopWaterTowers()}createNeonSigns(){const t=[16739229,65535,16711935,65280,16776960,16729156,4500223];for(let e=0;e<20;e++){const i=t[Math.floor(Math.random()*t.length)],s=new le({color:i}),r=(Math.random()-.5)*160,a=5+Math.random()*35,o=(Math.random()-.5)*200,l=new st(new Bt(3+Math.random()*6,1+Math.random()*2.5,.3),s);l.position.set(r,a,o),this.scene.add(l);const c=new di(i,3,18);c.position.set(r,a,o+(Math.random()>.5?1:-1)),this.scene.add(c)}for(let e=0;e<8;e++){const i=t[Math.floor(Math.random()*t.length)],s=(Math.random()-.5)*120,r=8+Math.random()*25,a=(Math.random()-.5)*180,o=new st(new Bt(1.5,4+Math.random()*4,.2),new le({color:i}));o.position.set(s,r,a),this.scene.add(o);const l=new di(i,2,12);l.position.set(s,r,a+1),this.scene.add(l)}}createBambooScaffolding(){const t=new Rt({color:9141564,roughness:.9});[{x:-45,z:-50,height:30},{x:55,z:-120,height:40},{x:-60,z:-170,height:25}].forEach(i=>{const s=Math.floor(i.height/4);for(let r=0;r<s;r++){const a=r*4,o=5,l=3,c=new st(new Bt(o,.2,l),t);c.position.set(i.x,a+2,i.z),c.castShadow=!0,this.scene.add(c),this.buildings.push(c),this.collisionBoxes.push({mesh:c,minX:i.x-o/2,maxX:i.x+o/2,minY:a+1.9,maxY:a+2.2,minZ:i.z-l/2,maxZ:i.z+l/2,width:o,height:.3,depth:l});for(const[h,u]of[[i.x-o/2+.3,i.z-l/2+.3],[i.x+o/2-.3,i.z+l/2-.3]]){const d=new st(new Ze(.1,.1,4,6),t);d.position.set(h,a,u),this.scene.add(d)}}})}createRooftopWaterTowers(){const t=new Rt({color:5925450,roughness:.7}),e=new Rt({color:6969914,roughness:.8});for(let i=0;i<6;i++){const s=(Math.random()-.5)*150,r=(Math.random()-.5)*200,a=30+Math.random()*50;for(const[l,c]of[[s-1,r-1],[s+1,r+1]]){const h=new st(new Ze(.15,.15,4,6),e);h.position.set(l,a+2,c),this.scene.add(h)}const o=new st(new Ze(1.5,1.5,2.5,8),t);o.position.set(s,a+5.25,r),o.castShadow=!0,this.scene.add(o),this.buildings.push(o),this.collisionBoxes.push({mesh:o,minX:s-1.5,maxX:s+1.5,minY:a+4,maxY:a+6.5,minZ:r-1.5,maxZ:r+1.5,width:3,height:2.5,depth:3})}}createDubaiElements(){this.createBurjKhalifa(),this.createPalmIsland(),this.createDesertDunes()}createBurjKhalifa(){const t=new Rt({color:12632256,roughness:.2,metalness:.8}),e=120,i=new st(new Rn(8,e,6),t);i.position.set(0,e/2,-200),i.castShadow=!0,this.scene.add(i),this.buildings.push(i),this.collisionBoxes.push({mesh:i,minX:-8,maxX:8,minY:0,maxY:e,minZ:-208,maxZ:-192,width:16,height:e,depth:16});const s=new Rt({color:13216110,roughness:.4,metalness:.6});[{y:35,w:12,d:12},{y:65,w:8,d:8},{y:95,w:5,d:5},{y:110,w:3,d:3}].forEach(l=>{const c=new st(new Bt(l.w,1,l.d),s);c.position.set(0,l.y+.5,-200),c.castShadow=!0,c.receiveShadow=!0,this.scene.add(c),this.buildings.push(c),this.collisionBoxes.push({mesh:c,minX:-l.w/2,maxX:l.w/2,minY:l.y,maxY:l.y+1,minZ:-200-l.d/2,maxZ:-200+l.d/2,width:l.w,height:1,depth:l.d})});const a=new st(new Rn(.5,15,8),new Rt({color:14737632,roughness:.1,metalness:.9}));a.position.set(0,e+7.5,-200),a.castShadow=!0,this.scene.add(a),this.buildings.push(a);const o=new di(16777164,4,40);o.position.set(0,e+15,-200),this.scene.add(o)}createPalmIsland(){const t=new Rt({color:13943952,roughness:.95}),e=new Rt({color:1739434,roughness:.2,metalness:.5}),i=new Rt({color:12560504,roughness:.7,metalness:.2}),s=new st(new Il(40,32),e);s.rotation.x=-Math.PI/2,s.position.set(80,.01,-150),this.scene.add(s);const r=new st(new Bt(5,.5,25),t);r.position.set(80,.1,-150),this.scene.add(r);const a=new st(new Bt(3,1,25),i);a.position.set(80,.5,-150),a.castShadow=!0,a.receiveShadow=!0,this.scene.add(a),this.buildings.push(a),this.collisionBoxes.push({mesh:a,minX:78.5,maxX:81.5,minY:0,maxY:1,minZ:-162.5,maxZ:-137.5,width:3,height:1,depth:25});for(const o of[-.8,-.4,0,.4,.8]){const l=new st(new Bt(4,.3,15),t);l.position.set(80+Math.sin(o)*10,.15,-155+Math.cos(o)*5),l.rotation.y=o,this.scene.add(l);const c=new st(new Bt(2,.8,12),i);c.position.set(80+Math.sin(o)*10,.4,-155+Math.cos(o)*5),c.rotation.y=o,c.castShadow=!0,this.scene.add(c),this.buildings.push(c)}}createDesertDunes(){const t=new Rt({color:13940856,roughness:.95});[{x:-80,z:-80,s:8},{x:-90,z:-120,s:6},{x:-75,z:-160,s:10},{x:-100,z:-200,s:7},{x:-85,z:-40,s:5}].forEach(i=>{const s=new st(new ke(i.s,12,8,0,Math.PI*2,0,Math.PI/2),t);s.position.set(i.x,0,i.z),s.scale.y=.4,s.castShadow=!0,s.receiveShadow=!0,this.scene.add(s),this.buildings.push(s),this.collisionBoxes.push({mesh:s,minX:i.x-i.s,maxX:i.x+i.s,minY:0,maxY:i.s*.4,minZ:i.z-i.s,maxZ:i.z+i.s,width:i.s*2,height:i.s*.4,depth:i.s*2})})}createNewYorkElements(){this.createBrooklynBridge(),this.createCentralPark(),this.createEmpireStatePlatform()}createBrooklynBridge(){const t=new Rt({color:12632256,roughness:.5,metalness:.6}),e=new Rt({color:10526880,roughness:.4,metalness:.7}),i=70,s=new st(new Bt(10,1.5,i),t);s.position.set(40,15,-80),s.castShadow=!0,s.receiveShadow=!0,this.scene.add(s),this.buildings.push(s),this.collisionBoxes.push({mesh:s,minX:35,maxX:45,minY:14.25,maxY:15.75,minZ:-115,maxZ:-45,width:10,height:1.5,depth:i});const r=new Bt(3,25,3);for(const a of[-115,-45]){const o=new st(r.clone(),t);o.position.set(40,27.5,a),o.castShadow=!0,this.scene.add(o),this.buildings.push(o),this.collisionBoxes.push({mesh:o,minX:38.5,maxX:41.5,minY:15,maxY:40,minZ:a-1.5,maxZ:a+1.5,width:3,height:25,depth:3})}for(let a=0;a<8;a++){const o=a/7,l=-115+o*i,c=Math.sin(o*Math.PI)*8;for(const h of[-5,5]){const u=new st(new Ze(.08,.08,12,6),e);u.position.set(40+h,20+c/2,l),u.rotation.z=h>0?-.3:.3,this.scene.add(u)}}for(let a=0;a<12;a++){const o=a/11,l=-110+o*60,c=Math.sin(o*Math.PI)*6;for(const h of[-5,5]){const u=new st(new Ze(.05,.05,c+5,4),e);u.position.set(40+h,17.5+c/2,l),this.scene.add(u)}}}createCentralPark(){const t=new Rt({color:3832378,roughness:.9}),e=new Rt({color:5913114,roughness:.9}),i=new Rt({color:2779690,roughness:.8}),s=new st(new cn(40,80),t);s.rotation.x=-Math.PI/2,s.position.set(-50,.05,-120),this.scene.add(s);const r=new st(new cn(3,80),new Rt({color:9075306,roughness:.8}));r.rotation.x=-Math.PI/2,r.position.set(-50,.06,-120),this.scene.add(r);for(let o=0;o<15;o++){const l=-65+Math.random()*30,c=-155+Math.random()*70,h=4+Math.random()*6,u=new st(new Ze(.3,.4,h,6),e);u.position.set(l,h/2,c),u.castShadow=!0,this.scene.add(u),this.buildings.push(u);const d=new st(new ke(2+Math.random()*1.5,8,6),i);d.position.set(l,h+1,c),d.castShadow=!0,this.scene.add(d),this.collisionBoxes.push({mesh:u,minX:l-.5,maxX:l+.5,minY:0,maxY:h,minZ:c-.5,maxZ:c+.5,width:1,height:h,depth:1})}const a=new Rt({color:9075306,roughness:.8});for(let o=0;o<5;o++){const l=-60+Math.random()*20,c=-150+Math.random()*60,h=new st(new Bt(2,.8,.5),a);h.position.set(l,.4,c),h.castShadow=!0,this.scene.add(h),this.decorations.push(h),this.collisionBoxes.push({mesh:h,minX:l-1,maxX:l+1,minY:0,maxY:.8,minZ:c-.25,maxZ:c+.25,width:2,height:.8,depth:.5})}}createEmpireStatePlatform(){const t=new Rt({color:8026762,roughness:.5,metalness:.5}),e=80,i=50,s=-160,r=new st(new Bt(14,e,14),t);r.position.set(i,e/2,s),r.castShadow=!0,r.receiveShadow=!0,this.scene.add(r),this.buildings.push(r),this.collisionBoxes.push({mesh:r,minX:i-7,maxX:i+7,minY:0,maxY:e,minZ:s-7,maxZ:s+7,width:14,height:e,depth:14});const a=new Rt({color:6974074,roughness:.5,metalness:.5});[{y:0,w:18,d:18,h:5},{y:5,w:16,d:16,h:15},{y:20,w:14,d:14,h:20},{y:40,w:12,d:12,h:20},{y:60,w:10,d:10,h:20}].forEach(d=>{const f=new st(new Bt(d.w,d.h,d.d),a);f.position.set(i,d.y+d.h/2,s),f.castShadow=!0,this.scene.add(f),this.buildings.push(f)});const l=new Rt({color:13216110,roughness:.4,metalness:.6}),c=new st(new Bt(12,1,12),l);c.position.set(i,e-10,s),c.castShadow=!0,c.receiveShadow=!0,this.scene.add(c),this.buildings.push(c),this.collisionBoxes.push({mesh:c,minX:i-6,maxX:i+6,minY:e-10,maxY:e-9,minZ:s-6,maxZ:s+6,width:12,height:1,depth:12});const h=new st(new Rn(1,15,8),t);h.position.set(i,e+7.5,s),h.castShadow=!0,this.scene.add(h),this.buildings.push(h);const u=new di(16777215,3,30);u.position.set(i,e+15,s),this.scene.add(u)}createDecorations(){const t=this.config.decorationDensity,e=[13369344,204,13421568,52224,16777215,3355443,16737792],i=d=>new Rt({color:d,roughness:.5,metalness:.3}),s=new Rt({color:9075306,roughness:.8}),r=new Rt({color:4868682,roughness:.6,metalness:.4}),a=new Rt({color:5921370,roughness:.7}),o=new le({color:16772812}),l=Math.floor(20*t);for(let d=0;d<l;d++){const f=e[Math.floor(Math.random()*e.length)],v=Math.random()>.5;let _,m,p,y;v?(_=(Math.random()-.5)*6,m=(Math.random()-.5)*400,p=2,y=4):(_=(Math.random()-.5)*400,m=(Math.random()-.5)*6,p=4,y=2);const M=new st(new Bt(p,1.2,y),i(f));M.position.set(_,.6,m),M.castShadow=!0,this.scene.add(M),this.decorations.push(M),this.collisionBoxes.push({mesh:M,minX:_-p/2,maxX:_+p/2,minY:0,maxY:1.2,minZ:m-y/2,maxZ:m+y/2,width:p,height:1.2,depth:y})}const c=Math.floor(12*t);for(let d=0;d<c;d++){const v=(Math.random()>.5?1:-1)*(8+Math.random()*2),_=(Math.random()-.5)*300,m=new st(new Bt(2,.8,.6),s);m.position.set(v,.4,_),m.castShadow=!0,this.scene.add(m),this.decorations.push(m),this.collisionBoxes.push({mesh:m,minX:v-1,maxX:v+1,minY:0,maxY:.8,minZ:_-.3,maxZ:_+.3,width:2,height:.8,depth:.6})}const h=Math.floor(16*t);for(let d=0;d<h;d++){const v=(Math.random()>.5?1:-1)*(9+Math.random()),_=(Math.random()-.5)*300,m=new st(new Ze(.1,.1,5,6),r);m.position.set(v,2.5,_),this.scene.add(m),this.decorations.push(m);const p=new st(new ke(.3,6,4),o);p.position.set(v,5.2,_),this.scene.add(p),this.decorations.push(p);const y=new di(16772812,1,15);y.position.set(v,5.2,_),this.scene.add(y)}const u=Math.floor(10*t);for(let d=0;d<u;d++){const v=(Math.random()>.5?1:-1)*(8+Math.random()*3),_=(Math.random()-.5)*300,m=new st(new Ze(.3,.3,.8,8),a);m.position.set(v,.4,_),m.castShadow=!0,this.scene.add(m),this.decorations.push(m),this.collisionBoxes.push({mesh:m,minX:v-.3,maxX:v+.3,minY:0,maxY:.8,minZ:_-.3,maxZ:_+.3,width:.6,height:.8,depth:.6})}}createRooftopPaths(){const t=this.collisionBoxes.filter(s=>s.maxY-s.minY>25);if(t.length<2)return;const e=new Rt({color:5921386,roughness:.6,metalness:.4}),i=Math.min(t.length-1,8);for(let s=0;s<i;s++){const r=t[s],a=t[s+1];if(!a)break;const o=Math.sqrt((r.minX-a.minX)**2+(r.minZ-a.minZ)**2);if(o>60||o<5)continue;const l=(r.minX+r.maxX)/2,c=(r.minZ+r.maxZ)/2,h=(a.minX+a.maxX)/2,u=(a.minZ+a.maxZ)/2,d=Math.max(r.maxY,a.maxY)+.5,f=(l+h)/2,v=(c+u)/2,_=o*.8,m=Math.atan2(h-l,u-c),p=new st(new Bt(2,.3,_),e);p.position.set(f,d,v),p.rotation.y=m,p.castShadow=!0,p.receiveShadow=!0,this.scene.add(p),this.rooftopPaths.push(p),this.collisionBoxes.push({mesh:p,minX:f-1,maxX:f+1,minY:d-.15,maxY:d+.15,minZ:v-_/2,maxZ:v+_/2,width:2,height:.3,depth:_});const y=new Rt({color:4868698,roughness:.7});for(const M of[-.9,.9]){const S=new st(new Bt(.1,1,_),y);S.position.set(f+Math.cos(m+Math.PI/2)*M,d+.5,v+Math.sin(m+Math.PI/2)*M),S.rotation.y=m,this.scene.add(S),this.rooftopPaths.push(S)}}}createObstacles(){const t=new Rt({color:15158332,roughness:.6,metalness:.4});[{x:-20,z:20},{x:25,z:-15},{x:-15,z:-25},{x:30,z:40},{x:-35,z:50}].forEach(r=>{const a=new st(new Bt(3,2,8),t);a.position.set(r.x,1,r.z),a.castShadow=!0,this.scene.add(a),this.obstacles.push(a),this.collisionBoxes.push({mesh:a,minX:r.x-1.5,maxX:r.x+1.5,minY:0,maxY:2,minZ:r.z-4,maxZ:r.z+4,width:3,height:2,depth:8})});const i=new Rt({color:16749824,roughness:.7});[{x:5,z:30},{x:-8,z:-10},{x:12,z:-40}].forEach(r=>{const a=new st(new Rn(1,3,8),i);a.position.set(r.x,1.5,r.z),a.castShadow=!0,this.scene.add(a),this.obstacles.push(a),this.collisionBoxes.push({mesh:a,minX:r.x-1,maxX:r.x+1,minY:0,maxY:3,minZ:r.z-1,maxZ:r.z+1,width:2,height:3,depth:2})})}getCollisionBoxes(){return this.collisionBoxes}getGroundY(){return this.groundY}checkPlatformCollision(t,e,i){let s=!1,r=this.groundY;for(const a of this.collisionBoxes){const o=t.x,l=t.z,c=t.y,h=o+e>a.minX&&o-e<a.maxX,u=l+e>a.minZ&&l-e<a.maxZ;h&&u&&c>=a.minY-.5&&c<=a.maxY+2&&c<=a.maxY+1&&c>=a.maxY-2&&a.maxY>r&&(r=a.maxY,s=!0)}return{onGround:s,groundY:r}}checkWallCollision(t,e,i){const s=t.clone().add(e);for(const r of this.collisionBoxes){if(s.y>r.maxY+1||s.y+1.7<r.minY)continue;const a=s.x+i>r.minX&&s.x-i<r.maxX,o=s.z+i>r.minZ&&s.z-i<r.maxZ;if(a&&o){const l=Math.min(s.x+i-r.minX,r.maxX-(s.x-i)),c=Math.min(s.z+i-r.minZ,r.maxZ-(s.z-i));l<c?s.x<(r.minX+r.maxX)/2?(e.x=-Math.abs(e.x)*.3,s.x=r.minX-i-.01):(e.x=Math.abs(e.x)*.3,s.x=r.maxX+i+.01):s.z<(r.minZ+r.maxZ)/2?(e.z=-Math.abs(e.z)*.3,s.z=r.minZ-i-.01):(e.z=Math.abs(e.z)*.3,s.z=r.maxZ+i+.01)}}return{position:s,velocity:e}}}class uM{constructor(t,e){this.scene=t,this.camera=e,this.position=new R(0,1.7,50),this.velocity=new R(0,0,0),this.acceleration=new R(0,0,0),this.radius=.5,this.height=1.7,this.baseSpeed=12,this.speed=12,this.jumpForce=10,this.gravity=-25,this.groundY=0,this.isGrounded=!0,this.isJumping=!1,this.isRolling=!1,this.isClimbing=!1,this.rollTimer=0,this.rollDuration=.5,this.isWallRunning=!1,this.wallRunSide=0,this.wallRunTimer=0,this.wallRunMaxDuration=1.5,this.wallRunNormal=new R,this.wallRunEntrySpeed=0,this.isCatLeaping=!1,this.catLeapTarget=null,this.isKongVaulting=!1,this.kongVaultTimer=0,this.kongVaultDuration=.4,this.isPrecisionJumping=!1,this.precisionJumpTarget=null,this.precisionJumpLockTimer=0,this.isSpeedDescending=!1,this.speedDescendWall=null,this.speedDescendSliding=!1,this.isLandingRolling=!1,this.landingRollTimer=0,this.landingRollDuration=.4,this.isCatGrabbing=!1,this.catGrabLedge=null,this.catGrabStamina=100,this.catGrabMaxStamina=100,this.catGrabDrainRate=15,this.hasDoubleJumped=!1,this.canDoubleJump=!1,this.inertia=.92,this.airInertia=.98,this.momentumInertia=.96,this.currentMomentum=0,this.maxMomentum=1.5,this.momentumDecayRate=.3,this.momentumGainRate=.8,this.landingVelocityThreshold=8,this.hardLandingThreshold=15,this.landingRollMinVelocity=12,this.wallRunGravityScale=.3,this.wallRunSpeedDecay=.98,this.wallRunMinSpeed=6,this.catLeapChainBonus=1.2,this.comboActionWindow=2e3,this.vaultHeightThreshold=2.5,this.vaultMaxObstacleHeight=3,this.moveDirection=new R,this.cameraAngle=0,this.cameraPitch=.3,this.cameraDistance=10,this.cameraHeight=5,this.flowScore=0,this.consecutiveActions=0,this.lastActionTime=0,this.comboActions=new Set,this.skillEffects={},this.wallRunCooldown=0,this.kongVaultCooldown=0,this.precisionCooldown=0,this.landingImpactVelocity=0,this.isLanding=!1,this.landingTimer=0,this.landingDuration=.15,this.wallRunJumpBoost=1.3,this.catLeapChainWindow=0,this.catLeapChainDuration=.5,this.trailParticles=[],this.trailTimer=0,this.trailInterval=.05,this.trailMaxCount=30,this.createMesh(),this.setupCamera()}setSkillEffects(t){this.skillEffects=t||{},t&&(t.jumpForceBonus&&(this.jumpForce=10+t.jumpForceBonus),t.wallRunDuration&&(this.wallRunMaxDuration=t.wallRunDuration),t.canDoubleJump&&(this.canDoubleJump=!0),t.rollDurationBonus&&(this.rollDuration=.5+t.rollDurationBonus),t.speedBonus&&(this.speed=this.baseSpeed*(1+t.speedBonus)),t.descentSpeed&&(this.skillEffects.descentSpeed=t.descentSpeed),t.catLeapRange&&(this.skillEffects.catLeapRange=t.catLeapRange),t.precisionBonus&&(this.skillEffects.precisionBonus=t.precisionBonus),t.vaultSpeedBonus&&(this.skillEffects.vaultSpeedBonus=t.vaultSpeedBonus),t.flowSpeedBonus&&(this.skillEffects.flowSpeedBonus=t.flowSpeedBonus),t.airControlBonus&&(this.skillEffects.airControlBonus=t.airControlBonus),t.comboScoreMultiplier&&(this.skillEffects.comboScoreMultiplier=t.comboScoreMultiplier),t.momentumRetention&&(this.skillEffects.momentumRetention=t.momentumRetention),t.airComboBonus&&(this.skillEffects.airComboBonus=t.airComboBonus),t.fallDamageReduction!==void 0&&(this.skillEffects.fallDamageReduction=t.fallDamageReduction),t.rollSpeedBonus&&(this.skillEffects.rollSpeedBonus=t.rollSpeedBonus),t.wallRunJumpBonus&&(this.wallRunJumpBoost=1.3+t.wallRunJumpBonus))}createMesh(){const t=new Rt({color:3447003,roughness:.5,metalness:.3}),e=new Rt({color:16108455,roughness:.8});this.group=new Fn;const i=new st(new Un(.35,.8,4,8),t);i.position.y=1,i.castShadow=!0,this.group.add(i);const s=new st(new ke(.25,16,16),e);s.position.y=1.7,s.castShadow=!0,this.group.add(s);const r=new le({color:0}),a=new st(new ke(.05,8,8),r);a.position.set(-.1,1.75,.2),this.group.add(a);const o=new st(new ke(.05,8,8),r);o.position.set(.1,1.75,.2),this.group.add(o);const l=new Rt({color:2719929,roughness:.5});this.leftArm=new st(new Un(.1,.6,4,8),l),this.leftArm.position.set(-.5,1,0),this.leftArm.rotation.z=.2,this.leftArm.castShadow=!0,this.group.add(this.leftArm),this.rightArm=new st(new Un(.1,.6,4,8),l),this.rightArm.position.set(.5,1,0),this.rightArm.rotation.z=-.2,this.rightArm.castShadow=!0,this.group.add(this.rightArm);const c=new Rt({color:2899536,roughness:.6});this.leftLeg=new st(new Un(.12,.6,4,8),c),this.leftLeg.position.set(-.2,.3,0),this.leftLeg.castShadow=!0,this.group.add(this.leftLeg),this.rightLeg=new st(new Un(.12,.6,4,8),c),this.rightLeg.position.set(.2,.3,0),this.rightLeg.castShadow=!0,this.group.add(this.rightLeg),this.group.position.copy(this.position),this.scene.add(this.group),this.runTime=0}setupCamera(){this.camera.position.set(0,5,60),this.camera.lookAt(this.position)}update(t,e,i){return this._tempCollisionBoxes=i.getCollisionBoxes(),this.updateTimers(t),this.updateRoll(t),this.updateLandingRoll(t),this.updateKongVault(t),this.updateWallRun(t),this.updateSpeedDescend(t),this.updateCatGrab(t,e),this.updateLanding(t),this.updateMomentum(t),!this.isWallRunning&&!this.isKongVaulting&&!this.isCatGrabbing&&!this.isSpeedDescending&&this.applyMovement(t,e),this.applyGravity(t),this.handleJumpInput(e,i),this.handleActionInput(e,i),this.applyWallCollision(i,t),!this.isKongVaulting&&!this.isCatGrabbing&&!this.isSpeedDescending&&(this.position.y+=this.velocity.y*t),this.applyGroundCheck(i),this.checkClimb(i),this.checkWallRun(i,e),this.checkKongVault(i,e),this.checkCatGrab(i),this.checkSpeedDescend(i,e),this.checkCatLeap(i,e),this.updateTrail(t),this.updateVisuals(t),this.updateCamera(t),this.position.y<-50?(this.respawn(),{fell:!0}):{fell:!1}}updateTimers(t){this.wallRunCooldown>0&&(this.wallRunCooldown-=t),this.kongVaultCooldown>0&&(this.kongVaultCooldown-=t),this.precisionCooldown>0&&(this.precisionCooldown-=t),this.catLeapChainWindow>0&&(this.catLeapChainWindow-=t)}updateMomentum(t){const e=new gt(this.velocity.x,this.velocity.z).length(),i=Math.min(e/this.speed,this.maxMomentum);if(e>this.speed*.5&&this.isGrounded)this.currentMomentum=Qc.lerp(this.currentMomentum,i,t*this.momentumGainRate*3);else{const r=this.isGrounded?this.momentumDecayRate:this.momentumDecayRate*.5;this.currentMomentum=Qc.lerp(this.currentMomentum,i,t*r*3)}const s=this.skillEffects.momentumRetention||0;s>0&&!this.isGrounded&&(this.currentMomentum=Math.max(this.currentMomentum,s*this.maxMomentum))}updateRoll(t){this.isRolling&&(this.rollTimer-=t,this.rollTimer<=0?(this.isRolling=!1,this.height=1.7,this.group.scale.y=1):(this.height=.8,this.group.scale.y=.5))}updateLandingRoll(t){if(this.isLandingRolling)if(this.landingRollTimer-=t,this.landingRollTimer<=0)this.isLandingRolling=!1,this.height=1.7,this.group.scale.y=1;else{this.height=.8,this.group.scale.y=.5;const e=this.speed*(1+(this.skillEffects.rollSpeedBonus||0))*1.3,i=new R(-Math.sin(this.group.rotation.y),0,-Math.cos(this.group.rotation.y));this.velocity.x=i.x*e,this.velocity.z=i.z*e}}updateKongVault(t){this.isKongVaulting&&(this.kongVaultTimer-=t,this.kongVaultTimer<=0?(this.isKongVaulting=!1,this.height=1.7,this.group.scale.y=1):(this.height=.8,this.group.scale.y=.5))}updateWallRun(t){if(!this.isWallRunning)return;if(this.wallRunTimer-=t,this.wallRunTimer<=0||this.isGrounded){this.endWallRun();return}const e=new R(-Math.sin(this.cameraAngle),0,-Math.cos(this.cameraAngle)),i=new R().crossVectors(this.wallRunNormal,new R(0,1,0)).normalize();e.dot(i)<0&&i.negate();const r=(1-this.wallRunTimer/this.wallRunMaxDuration)*3,a=Math.max((this.wallRunEntrySpeed||this.speed)*1.2*Math.pow(this.wallRunSpeedDecay,t*60),this.wallRunMinSpeed);this.velocity.x=i.x*a,this.velocity.z=i.z*a,this.velocity.y=2-r*this.wallRunGravityScale;const o=2;this.position.x+=this.wallRunNormal.x*o*t*.5,this.position.z+=this.wallRunNormal.z*o*t*.5;const l=this._tempCollisionBoxes||[];let c=!1;for(const h of l){const u=[{normal:new R(1,0,0),minAx:h.minX,maxAx:h.maxX,minAz:h.minZ,maxAz:h.maxZ},{normal:new R(-1,0,0),minAx:h.minX,maxAx:h.maxX,minAz:h.minZ,maxAz:h.maxZ},{normal:new R(0,0,1),minAx:h.minX,maxAx:h.maxX,minAz:h.minZ,maxAz:h.maxZ},{normal:new R(0,0,-1),minAx:h.minX,maxAx:h.maxX,minAz:h.minZ,maxAz:h.maxZ}];for(const d of u){const f=this.getDistToWallSide(d);if(f<2&&f>0){c=!0;break}}if(c)break}c||this.endWallRun()}endWallRun(){this.isWallRunning=!1,this.wallRunCooldown=.3,this.velocity.y=3}updateSpeedDescend(t){if(!this.isSpeedDescending)return;const e=this.skillEffects.descentSpeed||12;this.velocity.y=-e,this.velocity.x*=.95,this.velocity.z*=.95}updateCatGrab(t,e){if(this.isCatGrabbing){if(this.velocity.set(0,0,0),this.catGrabStamina-=this.catGrabDrainRate*t,this.catGrabStamina<=0){this.isCatGrabbing=!1,this.velocity.y=-3;return}(e.Space||e.KeyW||e.ArrowUp)&&(this.isCatGrabbing=!1,this.velocity.y=this.jumpForce*.8,this.catLeapChainWindow=this.catLeapChainDuration,this.addFlowAction("catgrab_climb")),(e.KeyS||e.ArrowDown)&&(this.isCatGrabbing=!1,this.velocity.y=-2)}}updateLanding(t){this.isLanding&&(this.landingTimer-=t,this.landingTimer<=0&&(this.isLanding=!1))}applyMovement(t,e){const i=new R,s=new R(-Math.sin(this.cameraAngle),0,-Math.cos(this.cameraAngle)),r=new R(Math.cos(this.cameraAngle),0,-Math.sin(this.cameraAngle));(e.KeyW||e.ArrowUp)&&i.add(s),(e.KeyS||e.ArrowDown)&&i.sub(s),(e.KeyD||e.ArrowRight)&&i.add(r),(e.KeyA||e.ArrowLeft)&&i.sub(r);const a=this.skillEffects.flowSpeedBonus||0,o=1+(this.comboActions.size>2?a*.5:0),l=1+this.currentMomentum*.2;if(i.length()>0){i.normalize();const c=this.speed*o*l*(this.isRolling?1.5:1)*(this.isLandingRolling?1.3:1),h=this.isGrounded?1:.4+(this.skillEffects.airControlBonus||0);this.velocity.x+=(i.x*c-this.velocity.x)*h*t*8,this.velocity.z+=(i.z*c-this.velocity.z)*h*t*8;const u=Math.atan2(i.x,i.z);if(this.group.rotation.y=this.lerpAngle(this.group.rotation.y,u,t*10),this.isGrounded&&!this.isRolling&&!this.isLandingRolling){this.runTime+=t*8*(1+this.currentMomentum*.5);const d=Math.sin(this.runTime)*.5,f=Math.sin(this.runTime+Math.PI)*.6;this.leftLeg.rotation.x=d,this.rightLeg.rotation.x=-d,this.leftArm.rotation.x=f,this.rightArm.rotation.x=-f}}else{const c=this.isGrounded?this.inertia:this.airInertia,h=Math.pow(c,t*60);this.velocity.x*=h,this.velocity.z*=h;const u=Math.pow(.9,t*60);this.leftLeg.rotation.x*=u,this.rightLeg.rotation.x*=u,this.leftArm.rotation.x*=u,this.rightArm.rotation.x*=u}}applyGravity(t){if(this.isClimbing){this.velocity.y=5;return}if(this.isWallRunning||this.isCatGrabbing||this.isSpeedDescending)return;const e=this.velocity.y<0?1.3:1;this.velocity.y+=this.gravity*t*e}handleJumpInput(t,e){if(t.Space||t.KeyK){if(this.isGrounded&&!this.isJumping&&!this.isRolling){this.jump();return}if(this.isWallRunning){this.wallRunJump();return}if(this.isCatGrabbing){this.isCatGrabbing=!1,this.velocity.y=this.jumpForce*.8,this.catLeapChainWindow=this.catLeapChainDuration,this.addFlowAction("catgrab_jump");return}!this.isGrounded&&!this.hasDoubleJumped&&this.canDoubleJump&&this.doubleJump()}}handleActionInput(t,e){(t.ShiftLeft||t.KeyL)&&this.isGrounded&&!this.isRolling&&!this.isLandingRolling&&this.roll(),t.KeyE&&this.isGrounded&&!this.isPrecisionJumping&&this.precisionCooldown<=0&&this.precisionJump()}jump(){this.isJumping=!0,this.isGrounded=!1,this.velocity.y=this.jumpForce,this.hasDoubleJumped=!1,this.addFlowAction("jump")}doubleJump(){this.hasDoubleJumped=!0,this.velocity.y=this.jumpForce*.75,this.addFlowAction("doublejump")}wallRunJump(){this.isWallRunning=!1,this.wallRunCooldown=.3;const t=this.wallRunJumpBoost*(1+this.currentMomentum*.3);this.velocity.y=this.jumpForce*.9*t,this.velocity.x+=this.wallRunNormal.x*8,this.velocity.z+=this.wallRunNormal.z*8,this.addFlowAction("wallrunjump")}roll(){this.isRolling=!0,this.rollTimer=this.rollDuration,this.addFlowAction("roll")}precisionJump(){this.isPrecisionJumping=!0,this.precisionCooldown=.8;const e=1+(this.skillEffects.precisionBonus||0)+this.currentMomentum*.3,i=new R(-Math.sin(this.group.rotation.y),0,-Math.cos(this.group.rotation.y));this.velocity.x=i.x*this.speed*e,this.velocity.z=i.z*this.speed*e,this.velocity.y=this.jumpForce*1.1,this.isGrounded=!1,this.addFlowAction("precision"),setTimeout(()=>{this.isPrecisionJumping=!1},600)}landingRoll(){this.isLandingRolling=!0,this.landingRollTimer=this.landingRollDuration,this.addFlowAction("landingroll")}startKongVault(){this.isKongVaulting=!0,this.kongVaultTimer=this.kongVaultDuration,this.kongVaultCooldown=.5,this.velocity.y=6;const t=new R(-Math.sin(this.group.rotation.y),0,-Math.cos(this.group.rotation.y)),e=this.speed*(1.5+(this.skillEffects.vaultSpeedBonus||0))*(1+this.currentMomentum*.2);this.velocity.x=t.x*e,this.velocity.z=t.z*e,this.addFlowAction("kongvault")}startCatGrab(t){this.isCatGrabbing=!0,this.catGrabLedge=t,this.catGrabStamina=this.catGrabMaxStamina,this.velocity.set(0,0,0),t&&(this.position.y=t.maxY+.2,this.position.x=t.minX>this.position.x?t.minX-.3:t.maxX+.3)}startSpeedDescend(){this.isSpeedDescending=!0,this.addFlowAction("speeddescend")}startCatLeap(t){this.isCatLeaping=!0,this.catLeapTarget=t;const e=t.clone().sub(this.position).normalize(),i=1+(this.skillEffects.catLeapRange||0)+this.currentMomentum*.3,s=this.catLeapChainWindow>0?this.catLeapChainBonus:1;this.velocity.x=e.x*this.speed*i*s,this.velocity.z=e.z*this.speed*i*s,this.velocity.y=this.jumpForce*.6*s,this.isGrounded=!1,this.catLeapChainWindow=this.catLeapChainDuration,this.addFlowAction("catleap"),s>1&&this.addFlowAction("chain_catleap"),setTimeout(()=>{this.isCatLeaping=!1},800)}applyWallCollision(t,e){if(this.isKongVaulting)return;const i=new R(this.velocity.x*e,0,this.velocity.z*e),s=t.checkWallCollision(this.position,i,this.radius);this.position.x=s.position.x,this.position.z=s.position.z,e>0&&(this.velocity.x=s.velocity.x/e,this.velocity.z=s.velocity.z/e)}applyGroundCheck(t){const e=t.checkPlatformCollision(this.position,this.radius,this.height);if(this.groundY=e.groundY,this.position.y<=this.groundY+this.height*.1){const i=this.velocity.y;if(this.landingImpactVelocity=Math.abs(i),this.position.y=this.groundY,this.velocity.y=0,!this.isGrounded){const s=new gt(this.velocity.x,this.velocity.z).length();if(i<-this.hardLandingThreshold){this.isLanding=!0,this.landingTimer=this.landingDuration*1.5;const a=.5;this.velocity.x*=a,this.velocity.z*=a,this.currentMomentum*=.3}else i<-this.landingVelocityThreshold&&(this.isLanding=!0,this.landingTimer=this.landingDuration);if(i<-this.landingRollMinVelocity&&s>this.speed*.5&&!this.isLandingRolling&&!this.isRolling&&this.skillEffects.fallDamageReduction!==void 0){this.landingRoll();const o=1+(this.skillEffects.rollSpeedBonus||0);this.velocity.x*=o,this.velocity.z*=o,this.currentMomentum=Math.min(this.currentMomentum*1.2,this.maxMomentum)}this.isLanding&&!this.isLandingRolling&&i<-this.landingVelocityThreshold&&(this.currentMomentum*=.7),this.isSpeedDescending=!1}this.isGrounded=!0,this.isJumping=!1,this.hasDoubleJumped=!1,this.isPrecisionJumping=!1}else this.isGrounded=!1}checkClimb(t){if(this.isGrounded||this.velocity.y>=0||this.isWallRunning||this.isCatGrabbing)return;const e=t.getCollisionBoxes();for(const i of e){const r=Math.sqrt(Math.pow(this.position.x-(i.minX+i.maxX)/2,2)+Math.pow(this.position.z-(i.minZ+i.maxZ)/2,2))<i.width/2+this.radius+1,a=this.position.y<i.maxY-.5,o=this.position.y>i.minY+1;if(r&&a&&o&&this.velocity.y<-2){this.isClimbing=!0,this.velocity.y=0,this.addFlowAction("climb");break}}}checkWallRun(t,e){if(this.isGrounded||this.isWallRunning||this.isCatGrabbing||this.wallRunCooldown>0||!e.KeyQ)return;const i=t.getCollisionBoxes();new R(-Math.sin(this.cameraAngle),0,-Math.cos(this.cameraAngle));for(const s of i){if(this.position.y<s.minY||this.position.y>s.maxY)continue;const r=[{normal:new R(1,0,0),minAx:s.minX,maxAx:s.maxX,minAz:s.minZ,maxAz:s.maxZ},{normal:new R(-1,0,0),minAx:s.minX,maxAx:s.maxX,minAz:s.minZ,maxAz:s.maxZ},{normal:new R(0,0,1),minAx:s.minX,maxAx:s.maxX,minAz:s.minZ,maxAz:s.maxZ},{normal:new R(0,0,-1),minAx:s.minX,maxAx:s.maxX,minAz:s.minZ,maxAz:s.maxZ}];for(const a of r){const o=this.getDistToWallSide(a);if(o<1.2&&o>0){this.isWallRunning=!0,this.wallRunNormal=a.normal.clone(),this.wallRunTimer=this.wallRunMaxDuration,this.wallRunEntrySpeed=new gt(this.velocity.x,this.velocity.z).length(),this.velocity.y=4,this.addFlowAction("wallrun");return}}}}getDistToWallSide(t){const e=this.position.x,i=this.position.z;return Math.abs(t.normal.x)>0?i<t.minAz||i>t.maxAz?1/0:Math.abs(e-(t.normal.x>0?t.minAx:t.maxAx)):Math.abs(t.normal.z)>0?e<t.minAx||e>t.maxAx?1/0:Math.abs(i-(t.normal.z>0?t.minAz:t.maxAz)):1/0}checkKongVault(t,e){if(!e.KeyV||this.isKongVaulting||!this.isGrounded||this.kongVaultCooldown>0)return;const i=t.getCollisionBoxes(),s=new R(-Math.sin(this.group.rotation.y),0,-Math.cos(this.group.rotation.y)),r=this.position.clone().add(s.clone().multiplyScalar(2));for(const a of i)if(r.x>a.minX&&r.x<a.maxX&&r.z>a.minZ&&r.z<a.maxZ&&this.position.y>=a.minY-.5&&this.position.y<=a.minY+2.5&&a.height<3){this.startKongVault();return}}checkCatGrab(t){if(this.isCatGrabbing||this.isGrounded||this.isWallRunning||this.velocity.y>0)return;const e=t.getCollisionBoxes();for(const i of e){if(Math.abs(this.position.y-i.maxY)>1.5)continue;const r=Math.abs(this.position.x-i.minX)<1.5||Math.abs(this.position.x-i.maxX)<1.5,a=Math.abs(this.position.z-i.minZ)<1.5||Math.abs(this.position.z-i.maxZ)<1.5,o=this.position.x>i.minX-1&&this.position.x<i.maxX+1,l=this.position.z>i.minZ-1&&this.position.z<i.maxZ+1;if(r&&l||a&&o){this.startCatGrab(i);return}}}checkSpeedDescend(t,e){if(!e.KeyC||this.isGrounded||this.isSpeedDescending)return;const i=t.getCollisionBoxes();for(const s of i){const r=Math.abs(this.position.x-(s.minX+s.maxX)/2),a=Math.abs(this.position.z-(s.minZ+s.maxZ)/2),o=r<s.width/2+this.radius+.5&&a<s.depth/2+.5,l=this.position.y>s.minY+2&&this.position.y<s.maxY;if(o&&l){this.startSpeedDescend();return}}}checkCatLeap(t,e){if(!e.KeyF||this.isCatLeaping||this.isGrounded||this.catLeapChainWindow<=0&&!this.isCatGrabbing)return;const i=t.getCollisionBoxes(),s=new R(-Math.sin(this.cameraAngle),0,-Math.cos(this.cameraAngle)),r=this.position.clone().add(s.clone().multiplyScalar(4));for(const a of i)if(r.x>a.minX-1&&r.x<a.maxX+1&&r.z>a.minZ-1&&r.z<a.maxZ+1){const o=new R((a.minX+a.maxX)/2,a.maxY+1,(a.minZ+a.maxZ)/2);this.startCatLeap(o);return}}updateTrail(t){if(this.trailTimer-=t,this.trailTimer<=0&&(this.isWallRunning||this.isKongVaulting||this.isLandingRolling||this.currentMomentum>.8)){this.trailTimer=this.trailInterval;const e=new ke(.1,4,4),i=new le({color:this.isWallRunning?3447003:this.isKongVaulting?10181046:16766720,transparent:!0,opacity:.6}),s=new st(e,i);if(s.position.copy(this.position),s.position.y+=.5,s.userData.life=.5,this.scene.add(s),this.trailParticles.push(s),this.trailParticles.length>this.trailMaxCount){const r=this.trailParticles.shift();this.scene.remove(r),r.geometry.dispose(),r.material.dispose()}}for(let e=this.trailParticles.length-1;e>=0;e--){const i=this.trailParticles[e];i.userData.life-=t,i.material.opacity=Math.max(0,i.userData.life),i.scale.setScalar(i.userData.life),i.userData.life<=0&&(this.scene.remove(i),i.geometry.dispose(),i.material.dispose(),this.trailParticles.splice(e,1))}}updateVisuals(t){if(this.group.position.copy(this.position),!this.isRolling&&!this.isLandingRolling&&!this.isKongVaulting&&(this.group.position.y+=this.height*.5),this.isWallRunning?(this.group.rotation.z=this.wallRunSide*.3,this.leftLeg.rotation.x=.5,this.rightLeg.rotation.x=-.5):this.group.rotation.z=0,this.isCatGrabbing?(this.leftArm.rotation.x=-1.5,this.rightArm.rotation.x=-1.5,this.group.scale.y=.85):!this.isRolling&&!this.isLandingRolling&&!this.isKongVaulting&&(this.group.scale.y=1),this.isLanding&&!this.isLandingRolling){const e=this.landingTimer/this.landingDuration;this.group.scale.y=.85+.15*(1-e)}this.isKongVaulting?(this.group.rotation.x=-.5,this.leftArm.rotation.x=-2,this.rightArm.rotation.x=-2):!this.isRolling&&!this.isLandingRolling&&(this.group.rotation.x=0)}addFlowAction(t){const e=Date.now();this.comboActions.add(t);const i={jump:50,roll:30,climb:80,collect:100,checkpoint:200,doublejump:75,wallrun:120,wallrunjump:150,landingroll:100,kongvault:150,precision:200,catleap:180,chain_catleap:250,catgrab_jump:130,catgrab_climb:100,speeddescend:90},s=e-this.lastActionTime,r=i[t]||10;if(s<this.comboActionWindow){this.consecutiveActions++;const a=this.skillEffects.comboScoreMultiplier||1,o=1+this.currentMomentum*.5,l=1+Math.min(this.consecutiveActions*.1,2),c=!this.isGrounded&&this.skillEffects.airComboBonus?1+this.skillEffects.airComboBonus:1;this.flowScore+=Math.floor(r*a*o*l*c)}else this.consecutiveActions=1,this.comboActions.clear(),this.comboActions.add(t),this.flowScore+=r;this.lastActionTime=e,setTimeout(()=>{this.comboActions.delete(t)},this.comboActionWindow)}getFlowScore(){const t=this.flowScore;return this.flowScore=0,t}updateCamera(t){const e=this.position.x+Math.sin(this.cameraAngle)*this.cameraDistance,i=this.position.y+this.cameraHeight+this.cameraPitch*5,s=this.position.z+Math.cos(this.cameraAngle)*this.cameraDistance,r=this.isWallRunning?6:this.isKongVaulting?8:5;this.camera.position.lerp(new R(e,i,s),t*r);const a=new R(this.position.x,this.position.y+this.height*.7,this.position.z);this.camera.lookAt(a)}rotateCamera(t,e){this.cameraAngle+=t*.003,this.cameraPitch=Math.max(-.8,Math.min(.8,this.cameraPitch+e*.003))}lerpAngle(t,e,i){const r=(e-t+Math.PI)%(Math.PI*2)-Math.PI;return t+r*i}respawn(){this.position.set(0,5,50),this.velocity.set(0,0,0),this.resetActionStates()}resetActionStates(){this.isWallRunning=!1,this.isCatLeaping=!1,this.isKongVaulting=!1,this.isPrecisionJumping=!1,this.isSpeedDescending=!1,this.isLandingRolling=!1,this.isCatGrabbing=!1,this.isRolling=!1,this.isClimbing=!1,this.isJumping=!1,this.isLanding=!1,this.hasDoubleJumped=!1,this.height=1.7,this.group.scale.y=1,this.group.rotation.x=0,this.group.rotation.z=0,this.wallRunCooldown=0,this.kongVaultCooldown=0,this.precisionCooldown=0,this.catLeapChainWindow=0,this.currentMomentum=0,this.catGrabStamina=this.catGrabMaxStamina}getPosition(){return this.position.clone()}getSpeed(){return new gt(this.velocity.x,this.velocity.z).length()}getState(){return{position:this.position.clone(),velocity:this.velocity.clone(),isGrounded:this.isGrounded,isJumping:this.isJumping,isRolling:this.isRolling,isClimbing:this.isClimbing,isWallRunning:this.isWallRunning,isCatGrabbing:this.isCatGrabbing,isKongVaulting:this.isKongVaulting,isPrecisionJumping:this.isPrecisionJumping,isSpeedDescending:this.isSpeedDescending,isLandingRolling:this.isLandingRolling,isLanding:this.isLanding,speed:this.getSpeed(),flowScore:this.flowScore,consecutiveActions:this.consecutiveActions,comboActions:[...this.comboActions],momentum:this.currentMomentum,catGrabStamina:this.catGrabStamina/this.catGrabMaxStamina}}}class dM{constructor(t){this.scene=t,this.collectibles=[],this.collectedCount=0,this.totalCount=0}createRouteMarkers(){const t=[{x:0,z:40,y:2},{x:5,z:20,y:3},{x:-3,z:0,y:5},{x:8,z:-20,y:4},{x:0,z:-30,y:5},{x:8,z:-50,y:8},{x:-5,z:-70,y:6},{x:15,z:-90,y:10},{x:0,z:-110,y:7},{x:-10,z:-130,y:12},{x:5,z:-150,y:9},{x:0,z:-170,y:14},{x:20,z:30,y:2},{x:-20,z:-30,y:2},{x:30,z:-50,y:2},{x:-30,z:50,y:2}];t.forEach((e,i)=>{this.createMarker(e.x,e.y,e.z,i)}),this.totalCount=t.length}createMarker(t,e,i,s){const r=new Fn,a=new Hi(1,.15,8,16),o=new Rt({color:16766720,emissive:16753920,emissiveIntensity:.5,metalness:.8,roughness:.2}),l=new st(a,o);l.rotation.x=Math.PI/2,r.add(l);const c=new Hi(.6,.08,8,16),h=new le({color:16776960,transparent:!0,opacity:.7}),u=new st(c,h);u.rotation.x=Math.PI/2,r.add(u);const d=new di(16766720,1,10);r.add(d),r.position.set(t,e,i),r.userData={index:s,type:"marker",collected:!1,baseY:e,rotationSpeed:2,bobSpeed:2,bobAmplitude:.5},this.scene.add(r),this.collectibles.push(r)}createCheckpoints(){const t=[{x:0,z:0,y:0,label:"起点"},{x:0,z:-60,y:0,label:"中点"},{x:0,z:-170,y:12,label:"终点"}];this.checkpoints=[],t.forEach((e,i)=>{const s=new Fn,r=new Ze(.2,.2,8,8),a=new Rt({color:i===2?16739179:5164484,metalness:.6,roughness:.4}),o=new st(r,a);o.position.y=4,s.add(o);const l=new cn(3,2),c=new le({color:i===2?16729156:4521796,side:_n}),h=new st(l,c);h.position.set(1.5,6.5,0),s.add(h);const u=new ke(.5,16,16),d=new le({color:i===2?16711680:65280,transparent:!0,opacity:.8}),f=new st(u,d);f.position.y=8.5,s.add(f),s.position.set(e.x,e.y,e.z),s.userData={index:i,type:"checkpoint",label:e.label,passed:!1,beacon:f},this.scene.add(s),this.checkpoints.push(s)})}update(t,e){const i=Date.now()*.001;return this.collectibles.forEach(s=>{s.userData.collected||(s.rotation.y+=s.userData.rotationSpeed*t,s.position.y=s.userData.baseY+Math.sin(i*s.userData.bobSpeed)*s.userData.bobAmplitude)}),this.checkpoints&&this.checkpoints.forEach(s=>{s.userData.beacon&&s.userData.beacon.scale.setScalar(1+Math.sin(i*3)*.3)}),this.checkCollisions(e)}checkCollisions(t){let e=!1;return this.collectibles.forEach(i=>{if(i.userData.collected)return;t.distanceTo(i.position)<2&&(i.userData.collected=!0,this.collectedCount++,e=!0,this.collectEffect(i.position),this.scene.remove(i))}),{collected:e,count:this.collectedCount,total:this.totalCount}}collectEffect(t){const i=new Fn;for(let r=0;r<20;r++){const a=new ke(.1,4,4),o=new le({color:16766720,transparent:!0,opacity:1}),l=new st(a,o),c=Math.random()*Math.PI*2,h=2+Math.random()*3;l.userData={velocity:new R(Math.cos(c)*h,2+Math.random()*3,Math.sin(c)*h),life:1},l.position.copy(t),i.add(l)}i.userData={isEffect:!0,life:1},this.scene.add(i);const s=()=>{i.parent&&(i.userData.life-=.02,i.children.forEach(r=>{r.userData.velocity.y-=.1,r.position.add(r.userData.velocity.clone().multiplyScalar(.02)),r.material.opacity=i.userData.life}),i.userData.life>0?requestAnimationFrame(s):this.scene.remove(i))};s()}checkCheckpoints(t){if(!this.checkpoints)return{passed:!1,checkpoint:null};for(let e=0;e<this.checkpoints.length;e++){const i=this.checkpoints[e];if(i.userData.passed)continue;if(new gt(t.x-i.position.x,t.z-i.position.z).length()<5&&Math.abs(t.y-i.position.y)<10)return i.userData.passed=!0,{passed:!0,checkpoint:i.userData,index:e,isLast:e===this.checkpoints.length-1}}return{passed:!1,checkpoint:null}}getProgress(){return{collected:this.collectedCount,total:this.totalCount,percentage:this.totalCount>0?this.collectedCount/this.totalCount*100:0}}reset(){this.collectibles.forEach(t=>this.scene.remove(t)),this.checkpoints&&this.checkpoints.forEach(t=>this.scene.remove(t)),this.collectibles=[],this.checkpoints=[],this.collectedCount=0,this.totalCount=0}}class fM{constructor(){this.reset()}reset(){this.startTime=0,this.elapsedTime=0,this.isRunning=!1,this.totalScore=0,this.timeScore=0,this.flowScore=0,this.collectibleScore=0,this.flowCombo=0,this.maxFlowCombo=0,this.lastActionTime=0,this.collectiblesCollected=0,this.totalCollectibles=0,this.checkpointsPassed=0,this.totalCheckpoints=0,this.jumps=0,this.rolls=0,this.climbs=0,this.falls=0,this.fallPenalty=0,this.perfectRun=!0}start(){this.startTime=Date.now(),this.isRunning=!0}pause(){this.isRunning&&(this.elapsedTime+=Date.now()-this.startTime,this.isRunning=!1)}resume(){this.isRunning||(this.startTime=Date.now(),this.isRunning=!0)}stop(){this.isRunning&&(this.elapsedTime+=Date.now()-this.startTime,this.isRunning=!1)}getTime(){return this.isRunning?this.elapsedTime+(Date.now()-this.startTime):this.elapsedTime}getFormattedTime(){const t=this.getTime(),e=Math.floor(t/6e4),i=Math.floor(t%6e4/1e3),s=Math.floor(t%1e3/10);return`${e.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}addFlowAction(t){const e=Date.now();e-this.lastActionTime<1500?this.flowCombo++:this.flowCombo=1,this.maxFlowCombo=Math.max(this.maxFlowCombo,this.flowCombo),this.lastActionTime=e;const r=({jump:50,roll:30,climb:80,collect:100,checkpoint:200}[t]||10)*(1+this.flowCombo*.1);switch(this.flowScore+=Math.floor(r),t){case"jump":this.jumps++;break;case"roll":this.rolls++;break;case"climb":this.climbs++;break}}addCollectible(){this.collectiblesCollected++,this.collectibleScore+=100,this.addFlowAction("collect")}passCheckpoint(){this.checkpointsPassed++,this.addFlowAction("checkpoint")}registerFall(){this.falls++,this.flowCombo=0,this.fallPenalty+=200,this.perfectRun=!1}calculateFinalScore(){this.stop();const t=this.getTime()/1e3,e=Math.max(0,Math.floor((300-t)*10));this.timeScore=e;const i=this.totalCollectibles>0?Math.floor(this.collectiblesCollected/this.totalCollectibles*500):0;return this.totalScore=Math.max(0,this.timeScore+this.flowScore+this.collectibleScore+i+(this.perfectRun?500:0)-this.fallPenalty),{totalScore:this.totalScore,timeScore:this.timeScore,flowScore:this.flowScore,collectibleScore:this.collectibleScore,collectibleBonus:i,perfectBonus:this.perfectRun?500:0,fallPenalty:this.fallPenalty,time:this.getFormattedTime(),timeSeconds:t,flowCombo:this.maxFlowCombo,collectiblesCollected:this.collectiblesCollected,totalCollectibles:this.totalCollectibles,checkpointsPassed:this.checkpointsPassed,totalCheckpoints:this.totalCheckpoints,jumps:this.jumps,rolls:this.rolls,climbs:this.climbs,falls:this.falls,perfectRun:this.perfectRun,grade:this.calculateGrade()}}calculateGrade(){const t=this.totalScore;return t>=5e3?{grade:"S",color:"#ffd700"}:t>=4e3?{grade:"A",color:"#c0392b"}:t>=3e3?{grade:"B",color:"#e67e22"}:t>=2e3?{grade:"C",color:"#f1c40f"}:t>=1e3?{grade:"D",color:"#3498db"}:{grade:"F",color:"#7f8c8d"}}getCurrentScore(){return{total:Math.max(0,this.flowScore+this.collectibleScore-this.fallPenalty),flow:this.flowScore,collectible:this.collectibleScore,fallPenalty:this.fallPenalty,combo:this.flowCombo,maxCombo:this.maxFlowCombo,time:this.getFormattedTime(),collectiblesCollected:this.collectiblesCollected,totalCollectibles:this.totalCollectibles}}setTotalCollectibles(t){this.totalCollectibles=t}setTotalCheckpoints(t){this.totalCheckpoints=t}}class pM{constructor(){this.skillPoints=0,this.unlockedSkills=new Set,this.skillLevels={},this.defineSkills()}defineSkills(){this.skills={sprintBoost:{id:"sprintBoost",name:"Sprint Boost",description:"Increase base speed",maxLevel:3,icon:"🏃",branch:"movement",requires:[],effect:t=>({speedBonus:t*.15})},jumpForce:{id:"jumpForce",name:"Jump Force",description:"Increase jump height",maxLevel:3,icon:"⬆",branch:"movement",requires:[],effect:t=>({jumpForceBonus:t*.8})},doubleJump:{id:"doubleJump",name:"Double Jump",description:"Unlock double jump in mid-air",maxLevel:1,icon:"🕊",branch:"movement",requires:["jumpForce"],effect:t=>({canDoubleJump:t>0})},airControl:{id:"airControl",name:"Air Control",description:"Better air movement control",maxLevel:3,icon:"🌀",branch:"movement",requires:["jumpForce"],effect:t=>({airControlBonus:t*.15})},slide:{id:"slide",name:"Slide",description:"Slide under obstacles",maxLevel:2,icon:"🛷",branch:"movement",requires:["sprintBoost"],effect:t=>({slideDistance:1+t*.5,slideSpeedBonus:t*.2})},rollMastery:{id:"rollMastery",name:"Roll Mastery",description:"Longer rolls, less recovery time",maxLevel:3,icon:"🔄",branch:"acrobatics",requires:[],effect:t=>({rollSpeedBonus:t*.2,rollDurationBonus:t*.1})},landingRoll:{id:"landingRoll",name:"Landing Roll",description:"Auto landing roll from heights",maxLevel:2,icon:"💨",branch:"acrobatics",requires:["rollMastery"],effect:t=>({fallDamageReduction:t*.3})},wallRun:{id:"wallRun",name:"Wall Run",description:"Run along walls for longer durations",maxLevel:3,icon:"🧱",branch:"acrobatics",requires:[],effect:t=>({wallRunDuration:.5+t*.5})},speedDescent:{id:"speedDescent",name:"Speed Descent",description:"Faster wall descent",maxLevel:2,icon:"⬇",branch:"acrobatics",requires:["wallRun"],effect:t=>({descentSpeed:8+t*4})},balance:{id:"balance",name:"Balance",description:"Better precision on narrow surfaces",maxLevel:2,icon:"⚖",branch:"acrobatics",requires:["landingRoll"],effect:t=>({balanceBonus:t*.25,narrowSurfaceSpeed:t*.15})},kongVault:{id:"kongVault",name:"Kong Vault",description:"Vault over obstacles while maintaining speed",maxLevel:2,icon:"🦘",branch:"advanced",requires:["sprintBoost","rollMastery"],effect:t=>({vaultSpeedBonus:t*.3})},catLeap:{id:"catLeap",name:"Cat Leap",description:"Grab distant edges",maxLevel:2,icon:"🐱",branch:"advanced",requires:["jumpForce","airControl"],effect:t=>({catLeapRange:1+t*.5})},precisionJump:{id:"precisionJump",name:"Precision Jump",description:"Precise landings on small targets",maxLevel:2,icon:"🎯",branch:"advanced",requires:["doubleJump"],effect:t=>({precisionBonus:t*.2})},wallRunJumpBoost:{id:"wallRunJumpBoost",name:"Wall Run Jump Boost",description:"Stronger jump off walls during wall run",maxLevel:2,icon:"🚀",branch:"advanced",requires:["wallRun"],effect:t=>({wallRunJumpBonus:t*.35})},catGrabStamina:{id:"catGrabStamina",name:"Cat Grab Stamina",description:"Hold ledges longer",maxLevel:2,icon:"💪",branch:"advanced",requires:["catLeap"],effect:t=>({ledgeHangDuration:2+t*2})},flowState:{id:"flowState",name:"Flow State",description:"Speed increases with combos",maxLevel:3,icon:"⚡",branch:"combo",requires:["kongVault","wallRun"],effect:t=>({flowSpeedBonus:t*.1})},comboMaster:{id:"comboMaster",name:"Combo Master",description:"Combo score multiplier",maxLevel:2,icon:"🔥",branch:"combo",requires:["flowState"],effect:t=>({comboScoreMultiplier:1+t*.25})},chainVault:{id:"chainVault",name:"Chain Vault",description:"Chain multiple vaults together",maxLevel:1,icon:"🔗",branch:"combo",requires:["kongVault","flowState"],effect:t=>({canChainVault:t>0})},momentumKeeper:{id:"momentumKeeper",name:"Momentum Keeper",description:"Maintain speed through actions",maxLevel:2,icon:"🌀",branch:"combo",requires:["flowState"],effect:t=>({momentumRetention:t*.2})},aerialist:{id:"aerialist",name:"Aerialist",description:"Enhanced air combos",maxLevel:2,icon:"🦅",branch:"combo",requires:["airControl","comboMaster"],effect:t=>({airComboBonus:t*.3})}}}canUnlock(t){const e=this.skills[t];if(!e||this.unlockedSkills.has(t)&&this.getSkillLevel(t)>=e.maxLevel||this.skillPoints<=0)return!1;for(const i of e.requires)if(!this.unlockedSkills.has(i))return!1;return!0}unlock(t){return this.canUnlock(t)?(this.skillPoints--,this.unlockedSkills.has(t)?this.skillLevels[t]++:(this.unlockedSkills.add(t),this.skillLevels[t]=1),!0):!1}getSkillLevel(t){return this.skillLevels[t]||0}getSkillCost(t){return 1}getEffects(){const t={};for(const e of this.unlockedSkills){const i=this.skills[e],s=this.getSkillLevel(e),r=i.effect(s);Object.assign(t,r)}return t}getTotalEffects(){const t={};for(const e of this.unlockedSkills){const i=this.skills[e],s=this.getSkillLevel(e),r=i.effect(s);for(const[a,o]of Object.entries(r))typeof o=="number"&&typeof t[a]=="number"?t[a]+=o:t[a]=o}return t}addSkillPoints(t){this.skillPoints+=t}getState(){return{skillPoints:this.skillPoints,unlockedSkills:[...this.unlockedSkills],skillLevels:{...this.skillLevels},effects:this.getEffects()}}resetBranch(t){const e=Object.values(this.skills).filter(s=>s.branch===t).map(s=>s.id);let i=0;for(const s of e)this.unlockedSkills.has(s)&&(i+=this.getSkillLevel(s),this.unlockedSkills.delete(s),delete this.skillLevels[s]);this.skillPoints+=i}getBranchSkills(t){return Object.values(this.skills).filter(e=>e.branch===t)}}const Qh="parkour_city_leaderboard",Gs=["ParkourPro","UrbanNinja","SkyRider","FreeRunner","WallCrawler","RooftopAce","NeonDash","SwiftStep","GravityZero","EchoRunner"],Da=["paris","hongkong","dubai","newyork","default"],tu=["speed boost","low gravity","double jumps","no sliding","fog mode"],$r=["default","neon","shadow","cyber","flame","ice","stealth","phantom"];class mM{constructor(){const t=this.load();this.entries=t.entries||[],this.ghosts=t.ghosts||{},this.bestRoutes=t.bestRoutes||{},this.weeklyChallenge=t.weeklyChallenge||null,this.currentRace=null}load(){try{const t=localStorage.getItem(Qh);return t?JSON.parse(t):{entries:this.generateDefaultEntries(),ghosts:{},bestRoutes:{}}}catch{return{entries:this.generateDefaultEntries(),ghosts:{},bestRoutes:{}}}}save(){try{localStorage.setItem(Qh,JSON.stringify({entries:this.entries,ghosts:this.ghosts,bestRoutes:this.bestRoutes,weeklyChallenge:this.weeklyChallenge}))}catch{}}generateDefaultEntries(){const t=[];for(const e of Da)for(let i=0;i<Gs.length;i++){const s=45+i*12+Math.floor(Math.random()*8),r=Math.max(500,5e3-i*400+Math.floor(Math.random()*300)),a=i<1?"S":i<3?"A":i<6?"B":i<8?"C":"D";t.push({name:Gs[i],mapId:e,score:r,time:s,grade:a,date:Date.now()-(i+1)*864e5,character:$r[i%$r.length],routeHash:this._hashRoute(e+r+s)})}return t}addEntry(t){const e={...t,date:t.date||Date.now(),character:t.character||"default",routeHash:t.routeHash||this._hashRoute(t.mapId+t.score+t.time)};this.entries.push(e),this.save()}getEntries(t,e=20){return this.entries.filter(i=>i.mapId===t).sort((i,s)=>s.score-i.score).slice(0,e)}getRank(t,e){const i=this.entries.filter(r=>r.mapId===t).sort((r,a)=>a.score-r.score),s=i.findIndex(r=>r.score<=e);return s===-1?i.length+1:s+1}getBestTime(t){const e=this.entries.filter(i=>i.mapId===t);return e.length===0?null:e.reduce((i,s)=>s.time<i.time?s:i)}getPlayerBestEntry(t,e){const i=this.entries.filter(s=>s.name===t&&s.mapId===e);return i.length===0?null:i.reduce((s,r)=>r.score>s.score?r:s)}formatTime(t){const e=Math.floor(t/60),i=Math.floor(t%60),s=Math.floor(t%1*100);return`${e.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}saveGhostData(t,e){const i=this.ghosts[t];(!i||e.length<i.length)&&(this.ghosts[t]=e,this.save())}getGhostData(t){return this.ghosts[t]||null}_generateAIGhost(t,e){const i=[],s=e*1e3,r=50,a=Math.floor(s/r),o=t.split("").reduce((l,c)=>l+c.charCodeAt(0),0);for(let l=0;l<=a;l++){const c=l*r/1e3,h=l/a,u=-50+h*200+Math.sin(o+h*6)*15,d=2+Math.abs(Math.sin(o+h*12))*8,f=-50+h*200+Math.cos(o+h*4)*10;i.push({x:u,y:d,z:f,t:c})}return i}saveBestRoute(t,e){const i=this.bestRoutes[t];(!i||e.time<i.time)&&(this.bestRoutes[t]=e,this.save())}getBestRoute(t){return this.bestRoutes[t]||null}generateOnlineOpponent(t){const e=this.getBestTime(t),i=e?e.time:60,s=(Math.random()-.5)*20,r=Math.max(20,i+s),a=Math.max(500,Math.floor(5e3*(60/r)+Math.random()*500)),o=a>=4500?"S":a>=3500?"A":a>=2500?"B":a>=1500?"C":"D";return{name:Gs[Math.floor(Math.random()*Gs.length)],mapId:t,score:a,time:r,grade:o,date:Date.now(),character:$r[Math.floor(Math.random()*$r.length)],routeHash:this._hashRoute(t+a+r),ghostFrames:this._generateAIGhost(t,r)}}startOnlineRace(t,e=4){const i=[],s=Math.min(e-1,Gs.length),r=new Set;for(let a=0;a<s;a++){let o;do o=this.generateOnlineOpponent(t);while(r.has(o.name));r.add(o.name),i.push(o)}return this.currentRace={mapId:t,startTime:Date.now(),opponents:i,playerFinished:!1,playerEntry:null,finished:!1},this.currentRace}getRaceResults(){if(!this.currentRace)return null;const t=[...this.currentRace.opponents];return this.currentRace.playerEntry&&t.push({...this.currentRace.playerEntry,isPlayer:!0}),t.sort((e,i)=>i.score-e.score),t.map((e,i)=>({...e,rank:i+1}))}finishRaceAsPlayer(t){this.currentRace&&(this.currentRace.playerEntry=t,this.currentRace.playerFinished=!0,this.currentRace.finished=!0,this.addEntry(t),t.ghostFrames&&this.saveGhostData(this.currentRace.mapId,t.ghostFrames))}getWeeklyChallenge(){if(this.weeklyChallenge&&this.weeklyChallenge.deadline>Date.now())return this.weeklyChallenge;const t=Date.now(),e=t-t%6048e5,i=Math.floor(e/6048e5%Da.length),s=Math.floor(e/6048e5%tu.length);return this.weeklyChallenge={mapId:Da[i],modifier:tu[s],deadline:e+6048e5,completed:!1,bestScore:0},this.save(),this.weeklyChallenge}isWeeklyChallengeCompleted(){return this.weeklyChallenge?this.weeklyChallenge.completed&&this.weeklyChallenge.deadline>Date.now():!1}completeWeeklyChallenge(t){(!this.weeklyChallenge||this.weeklyChallenge.deadline<=Date.now())&&this.getWeeklyChallenge(),this.weeklyChallenge.completed=!0,t>this.weeklyChallenge.bestScore&&(this.weeklyChallenge.bestScore=t),this.save()}_hashRoute(t){let e=0;for(let i=0;i<t.length;i++)e=(e<<5)-e+t.charCodeAt(i),e|=0;return Math.abs(e).toString(16).padStart(8,"0")}}const eu="parkour_city_routes",Hs={waypoint:65416,checkpoint:16739179,start:4491519,finish:16766720,action:11158783};class gM{constructor(t,e){this.scene=t,this.cityBuilder=e,this.waypoints=[],this.checkpoints=[],this.isEditing=!1,this.selectedWaypoint=null,this.routeMeshes=[],this.previewMesh=null,this.ghostPreview=null,this.routes={},this.currentRouteName=null,this.playbackGhostMesh=null,this.isPlaying=!1,this.playbackProgress=0,this.playbackSpeed=1,this._dashOffset=0,this._dashLine=null,this._arrowMeshes=[],this._labelSprites=[],this._heightIndicators=[],this._animFrameId=null}createRoute(t){return this.routes[t]?null:(this.routes[t]={name:t,waypoints:[],checkpoints:[]},this.currentRouteName||(this.currentRouteName=t),this.routes[t])}switchRoute(t){return this.routes[t]?(this._saveCurrentRouteState(),this.currentRouteName=t,this._loadRouteState(t),this.updateRouteVisuals(),!0):!1}deleteRoute(t){if(!this.routes[t]||Object.keys(this.routes).length<=1)return!1;if(delete this.routes[t],this.currentRouteName===t){const e=Object.keys(this.routes);this.currentRouteName=e[0]||null,this.currentRouteName?this._loadRouteState(this.currentRouteName):(this.waypoints=[],this.checkpoints=[]),this.updateRouteVisuals()}return!0}getRouteNames(){return Object.keys(this.routes)}duplicateRoute(t,e){if(!this.routes[t]||this.routes[e])return!1;const i=this.routes[t];this.routes[e]={name:e,waypoints:i.waypoints.map(r=>({id:Date.now()+Math.random(),position:r.position.clone(),type:r.type,index:r.index,action:r.action||null})),checkpoints:[]};const s=this.routes[e];return s.waypoints.forEach(r=>{r.type==="checkpoint"&&s.checkpoints.push(r)}),!0}_saveCurrentRouteState(){if(!this.currentRouteName||!this.routes[this.currentRouteName])return;const t=this.routes[this.currentRouteName];t.waypoints=this.waypoints.map(e=>({id:e.id,position:e.position.clone(),type:e.type,index:e.index,action:e.action||null})),t.checkpoints=[],t.waypoints.forEach(e=>{e.type==="checkpoint"&&t.checkpoints.push(e)})}_loadRouteState(t){const e=this.routes[t];e&&(this.waypoints=e.waypoints.map(i=>({id:i.id,position:i.position.clone(),type:i.type,index:i.index,action:i.action||null})),this.checkpoints=[],this.waypoints.forEach(i=>{i.type==="checkpoint"&&this.checkpoints.push(i)}))}enable(){this.isEditing=!0,this.createPreviewMesh(),Object.keys(this.routes).length===0?(this.createRoute("default"),this.currentRouteName="default"):this.currentRouteName&&this._loadRouteState(this.currentRouteName),this.updateRouteVisuals()}disable(){this.isEditing=!1,this.stopPlayback(),this.clearRouteVisuals(),this.previewMesh&&(this.scene.remove(this.previewMesh),this.previewMesh=null),this.ghostPreview&&(this.scene.remove(this.ghostPreview),this.ghostPreview=null)}createPreviewMesh(){const t=new ke(.5,16,16),e=new le({color:65416,transparent:!0,opacity:.6});this.previewMesh=new st(t,e),this.previewMesh.visible=!1,this.scene.add(this.previewMesh);const i=new Ze(.3,.3,2,8),s=new le({color:5164484,transparent:!0,opacity:.4});this.ghostPreview=new st(i,s),this.ghostPreview.visible=!1,this.scene.add(this.ghostPreview)}addWaypoint(t,e="waypoint",i=null){const s={id:Date.now()+Math.random(),position:t.clone(),type:e,index:this.waypoints.length,action:e==="action"?i||"vault":null};return this.waypoints.push(s),e==="checkpoint"&&this.checkpoints.push(s),this._syncRoute(),this.updateRouteVisuals(),s}addCheckpoint(t){return this.addWaypoint(t,"checkpoint")}removeWaypoint(t){if(t>=0&&t<this.waypoints.length){const e=this.waypoints.splice(t,1)[0];if(e.type==="checkpoint"){const i=this.checkpoints.indexOf(e);i!==-1&&this.checkpoints.splice(i,1)}this.waypoints.forEach((i,s)=>i.index=s),this._syncRoute(),this.updateRouteVisuals()}}moveWaypoint(t,e){t>=0&&t<this.waypoints.length&&(this.waypoints[t].position.copy(e),this._syncRoute(),this.updateRouteVisuals())}insertWaypoint(t,e,i="waypoint",s=null){if(t<0||t>this.waypoints.length)return null;const r={id:Date.now()+Math.random(),position:e.clone(),type:i,index:t,action:i==="action"?s||"vault":null};return this.waypoints.splice(t,0,r),this.waypoints.forEach((a,o)=>a.index=o),i==="checkpoint"&&this.checkpoints.push(r),this._syncRoute(),this.updateRouteVisuals(),r}_syncRoute(){if(!this.currentRouteName||!this.routes[this.currentRouteName])return;const t=this.routes[this.currentRouteName];t.waypoints=this.waypoints.map(e=>({id:e.id,position:e.position.clone(),type:e.type,index:e.index,action:e.action||null})),t.checkpoints=[],t.waypoints.forEach(e=>{e.type==="checkpoint"&&t.checkpoints.push(e)})}clearRouteVisuals(){this.routeMeshes.forEach(t=>this.scene.remove(t)),this.routeMeshes=[],this._arrowMeshes.forEach(t=>this.scene.remove(t)),this._arrowMeshes=[],this._labelSprites.forEach(t=>this.scene.remove(t)),this._labelSprites=[],this._heightIndicators.forEach(t=>this.scene.remove(t)),this._heightIndicators=[],this._dashLine&&(this.scene.remove(this._dashLine),this._dashLine=null),this._animFrameId&&(cancelAnimationFrame(this._animFrameId),this._animFrameId=null)}updateRouteVisuals(){if(this.clearRouteVisuals(),!(this.waypoints.length<1)){this._createHeightIndicators(),this._createAnimatedRouteLine(),this._createDirectionArrows(),this._createDistanceLabels();for(let t=0;t<this.waypoints.length;t++){const e=this.waypoints[t],i=Hs[e.type]||Hs.waypoint,s=new ke(.4,12,12),r=new le({color:i,transparent:!0,opacity:.8}),a=new st(s,r);if(a.position.copy(e.position),this.scene.add(a),this.routeMeshes.push(a),e.type==="checkpoint"){const o=new Ze(.1,.1,5,8),l=new le({color:16729156}),c=new st(o,l);c.position.copy(e.position),c.position.y+=2.5,this.scene.add(c),this.routeMeshes.push(c)}if(e.type==="start"){const o=new Hi(.7,.1,8,24),l=new le({color:Hs.start}),c=new st(o,l);c.position.copy(e.position),c.position.y+=1.5,c.rotation.x=Math.PI/2,this.scene.add(c),this.routeMeshes.push(c)}if(e.type==="finish"){const o=new Hi(.7,.15,8,24),l=new le({color:Hs.finish}),c=new st(o,l);c.position.copy(e.position),c.position.y+=1.5,c.rotation.x=Math.PI/2,this.scene.add(c),this.routeMeshes.push(c)}if(e.type==="action"){const o=new Io(.5),l=new le({color:Hs.action,transparent:!0,opacity:.9}),c=new st(o,l);c.position.copy(e.position),c.position.y+=1.2,this.scene.add(c),this.routeMeshes.push(c)}if(this.selectedWaypoint!==null&&this.selectedWaypoint===t){const o=new Nl(.6,.8,24),l=new le({color:16777215,side:_n,transparent:!0,opacity:.7}),c=new st(o,l);c.position.copy(e.position),c.position.y+=.1,c.rotation.x=-Math.PI/2,this.scene.add(c),this.routeMeshes.push(c)}}this._startDashAnimation()}}_createHeightIndicators(){for(let t=0;t<this.waypoints.length;t++){const e=this.waypoints[t],i=this._getGroundY(e.position);if(e.position.y-i>1){const s=new Te().setFromPoints([new R(e.position.x,i,e.position.z),e.position.clone()]),r=new qh({color:11184810,dashSize:.3,gapSize:.2,transparent:!0,opacity:.5}),a=new el(s,r);a.computeLineDistances(),this.scene.add(a),this._heightIndicators.push(a)}}}_getGroundY(t){return this.cityBuilder&&typeof this.cityBuilder.getGroundHeight=="function"?this.cityBuilder.getGroundHeight(t.x,t.z):0}_createAnimatedRouteLine(){if(this.waypoints.length<2)return;const t=this.waypoints.map(s=>s.position.clone()),e=new Te().setFromPoints(t),i=new qh({color:65416,dashSize:.6,gapSize:.4,transparent:!0,opacity:.6});this._dashLine=new el(e,i),this._dashLine.computeLineDistances(),this.scene.add(this._dashLine)}_startDashAnimation(){this._animFrameId&&cancelAnimationFrame(this._animFrameId);const t=()=>{this._dashLine&&(this._dashOffset-=.02,this._dashLine.material.dashOffset=this._dashOffset,this._animFrameId=requestAnimationFrame(t))};t()}_createDirectionArrows(){for(let t=0;t<this.waypoints.length-1;t++){const e=this.waypoints[t].position,i=this.waypoints[t+1].position,s=new R().addVectors(e,i).multiplyScalar(.5),r=new R().subVectors(i,e).normalize(),a=.8,o=new Rn(.25,a,6),l=new le({color:65416,transparent:!0,opacity:.7}),c=new st(o,l);c.position.copy(s),c.quaternion.setFromUnitVectors(new R(0,1,0),r),this.scene.add(c),this._arrowMeshes.push(c)}}_createDistanceLabels(){for(let t=0;t<this.waypoints.length-1;t++){const e=this.waypoints[t].position,i=this.waypoints[t+1].position,s=new R().addVectors(e,i).multiplyScalar(.5),r=e.distanceTo(i),a=document.createElement("canvas");a.width=128,a.height=48;const o=a.getContext("2d");o.fillStyle="rgba(0,0,0,0.6)",o.fillRect(0,0,128,48),o.fillStyle="#ffffff",o.font="bold 22px monospace",o.textAlign="center",o.textBaseline="middle",o.fillText(r.toFixed(1)+"m",64,24);const l=new nl(a),c=new vo({map:l,transparent:!0,opacity:.8}),h=new tl(c);h.position.copy(s),h.position.y+=1,h.scale.set(2,.75,1),this.scene.add(h),this._labelSprites.push(h)}}updatePreview(t,e=!0){if(!this.isEditing||!this.previewMesh)return;let i=t.clone();e&&(i.x=Math.round(i.x/2)*2,i.z=Math.round(i.z/2)*2),this.previewMesh.position.copy(i),this.previewMesh.visible=!0,this.ghostPreview&&(this.ghostPreview.position.copy(i),this.ghostPreview.position.y+=1,this.ghostPreview.visible=!0)}saveRoutes(){this._saveCurrentRouteState();const t={};for(const e of Object.keys(this.routes)){const i=this.routes[e];t[e]={name:i.name,waypoints:i.waypoints.map(s=>({position:{x:s.position.x,y:s.position.y,z:s.position.z},type:s.type,index:s.index,action:s.action||null}))}}try{return localStorage.setItem(eu,JSON.stringify(t)),!0}catch{return!1}}loadRoutes(){try{const t=localStorage.getItem(eu);if(!t)return!1;const e=JSON.parse(t);this.routes={};for(const s of Object.keys(e)){const r=e[s];this.routes[s]={name:r.name,waypoints:r.waypoints.map((a,o)=>({id:Date.now()+o+Math.random(),position:new R(a.position.x,a.position.y,a.position.z),type:a.type,index:a.index,action:a.action||null})),checkpoints:[]},this.routes[s].waypoints.forEach(a=>{a.type==="checkpoint"&&this.routes[s].checkpoints.push(a)})}const i=Object.keys(this.routes);return i.length>0&&(this.currentRouteName=i[0],this._loadRouteState(this.currentRouteName),this.updateRouteVisuals()),!0}catch{return!1}}exportRoute(t){const e=this.routes[t];return e?JSON.stringify({name:e.name,waypoints:e.waypoints.map(i=>({position:{x:i.position.x,y:i.position.y,z:i.position.z},type:i.type,index:i.index,action:i.action||null}))}):null}importRoute(t){try{const e=JSON.parse(t);if(!e.name||!e.waypoints)return!1;const i=e.name;return this.routes[i]={name:i,waypoints:e.waypoints.map((s,r)=>({id:Date.now()+r+Math.random(),position:new R(s.position.x,s.position.y,s.position.z),type:s.type,index:s.index,action:s.action||null})),checkpoints:[]},this.routes[i].waypoints.forEach(s=>{s.type==="checkpoint"&&this.routes[i].checkpoints.push(s)}),!0}catch{return!1}}startPlayback(){if(!(this.waypoints.length<2)){if(this.isPlaying=!0,this.playbackProgress=0,!this.playbackGhostMesh){const t=new Ze(.3,.3,1.6,8),e=new le({color:5164484,transparent:!0,opacity:.5});this.playbackGhostMesh=new st(t,e);const i=new ke(.25,8,8),s=new le({color:5164484,transparent:!0,opacity:.6}),r=new st(i,s);r.position.y=1.05,this.playbackGhostMesh.add(r)}this.playbackGhostMesh.position.copy(this.waypoints[0].position),this.playbackGhostMesh.visible=!0,this.scene.add(this.playbackGhostMesh)}}stopPlayback(){this.isPlaying=!1,this.playbackProgress=0,this.playbackGhostMesh&&(this.playbackGhostMesh.visible=!1,this.scene.remove(this.playbackGhostMesh))}updatePlayback(t){if(!this.isPlaying||this.waypoints.length<2)return;const e=this._getTotalPathLength();if(e<=0)return;const i=5*this.playbackSpeed/e;if(this.playbackProgress+=i*t,this.playbackProgress>=1){this.playbackProgress=1,this.stopPlayback();return}const s=this._getPositionAlongRoute(this.playbackProgress);if(s&&this.playbackGhostMesh&&(this.playbackGhostMesh.position.copy(s),this.playbackProgress<1)){const r=Math.min(this.playbackProgress+.01,1),a=this._getPositionAlongRoute(r);if(a){const o=new R().subVectors(a,s);o.length()>.01&&(o.normalize(),this.playbackGhostMesh.lookAt(this.playbackGhostMesh.position.x+o.x,this.playbackGhostMesh.position.y+o.y,this.playbackGhostMesh.position.z+o.z))}}}_getPositionAlongRoute(t){if(this.waypoints.length<2)return null;const e=Math.max(0,Math.min(1,t)),i=this._getTotalPathLength();if(i<=0)return this.waypoints[0].position.clone();const s=e*i;let r=0;for(let a=0;a<this.waypoints.length-1;a++){const o=this.waypoints[a].position.distanceTo(this.waypoints[a+1].position);if(r+o>=s){const l=o>0?(s-r)/o:0;return new R().lerpVectors(this.waypoints[a].position,this.waypoints[a+1].position,l)}r+=o}return this.waypoints[this.waypoints.length-1].position.clone()}_getTotalPathLength(){let t=0;for(let e=0;e<this.waypoints.length-1;e++)t+=this.waypoints[e].position.distanceTo(this.waypoints[e+1].position);return t}validateRoute(){const t=this.waypoints.some(s=>s.type==="start"),e=this.waypoints.some(s=>s.type==="finish"),i=[];return t||i.push("Route missing a start waypoint"),e||i.push("Route missing a finish waypoint"),this.waypoints.length<2&&i.push("Route needs at least 2 waypoints"),{valid:i.length===0,errors:i}}getRouteLength(){return this._getTotalPathLength()}getRouteDifficulty(){if(this.waypoints.length<2)return 0;let t=0,e=0,i=0;for(let h=0;h<this.waypoints.length-1;h++){const u=this.waypoints[h].position.distanceTo(this.waypoints[h+1].position);t+=u,i=Math.max(i,u);const d=Math.abs(this.waypoints[h+1].position.y-this.waypoints[h].position.y);e+=d}const s=this.waypoints.filter(h=>h.type==="action").length,r=Math.min(t/200,5),a=Math.min(i/15,5),o=Math.min(e/50,5),l=Math.min(s*.5,5),c=r*.3+a*.3+o*.2+l*.2;return Math.round(c*2)/2}getRouteData(){return{waypoints:this.waypoints.map(t=>({position:{x:t.position.x,y:t.position.y,z:t.position.z},type:t.type,index:t.index,action:t.action||null})),checkpointCount:this.checkpoints.length}}loadRouteData(t){this.waypoints=[],this.checkpoints=[],!(!t||!t.waypoints)&&(t.waypoints.forEach((e,i)=>{const s={id:Date.now()+i,position:new R(e.position.x,e.position.y,e.position.z),type:e.type,index:i,action:e.action||null};this.waypoints.push(s),e.type==="checkpoint"&&this.checkpoints.push(s)}),this._syncRoute(),this.updateRouteVisuals())}clear(){this.waypoints=[],this.checkpoints=[],this._syncRoute(),this.clearRouteVisuals()}getState(){return{isEditing:this.isEditing,waypointCount:this.waypoints.length,checkpointCount:this.checkpoints.length,selectedWaypoint:this.selectedWaypoint,currentRouteName:this.currentRouteName,routeNames:this.getRouteNames(),isPlaying:this.isPlaying,playbackProgress:this.playbackProgress,playbackSpeed:this.playbackSpeed}}}class _M{constructor(t){this.container=t,this.isRunning=!1,this.isPaused=!1,this.gameState="menu",this.gameMode="race",this.currentMapId="default",this.keys={},this.mouseDown=!1,this.lastMouseX=0,this.lastMouseY=0,this.onStateChange=null,this.onScoreUpdate=null,this.skillTree=new pM,this.leaderboard=new mM,this.ghostMesh=null,this.ghostData=null,this.ghostFrameIndex=0,this.ghostFrameTimer=0,this.ghostRecording=[],this.ghostRecordInterval=.05,this.ghostRecordTimer=0,this.freeRoamDiscoveries=new Set,this.freeRoamTotalSecrets=0,this.freeRoamExploreTimer=0,this.freeRoamExploreRadius=5,this.exploredAreas=[],this.freeRoamSecrets=[],this.freeRoamSecretMeshes=[],this.collectedSecrets=new Set,this.showFreeRoamStats=!1,this.freeRoamScore=0,this.freeRoamDistanceTraveled=0,this.freeRoamLastPosition=null,this.freeRoamHeightsReached=new Set,this.onlineRaceActive=!1,this.onlineRaceOpponents=[],this.onlineRaceResults=null,this.onlineRaceOpponentMeshes=[],this.onlineRaceStartTime=0,this.onlineRacePosition=1,this.weeklyChallengeActive=!1,this.currentWeeklyChallenge=null,this.init()}init(){this.scene=new Vy,this.scene.background=new Kt(8900331),this.scene.fog=new dr(8900331,80,250),this.camera=new rn(70,this.container.clientWidth/this.container.clientHeight,.1,1e3),this.renderer=new Gd({antialias:!0}),this.renderer.setSize(this.container.clientWidth,this.container.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=cd,this.container.appendChild(this.renderer.domElement),this.setupLighting(),this.cityBuilder=new $h(this.scene,this.currentMapId),this.cityBuilder.build(),this.player=new uM(this.scene,this.camera),this.applySkillEffects(),this.collectiblesSystem=new dM(this.scene),this.collectiblesSystem.createRouteMarkers(),this.collectiblesSystem.createCheckpoints(),this.scoreSystem=new fM,this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount),this.scoreSystem.setTotalCheckpoints(3),this.routeEditor=new gM(this.scene,this.cityBuilder),this.routeEditor.loadRoutes(),this.clock=new cM,this.setupEventListeners(),this.loadFreeRoamProgress(),this.animate=this.animate.bind(this)}applySkillEffects(){const t=this.skillTree.getEffects();this.player.setSkillEffects(t)}setupLighting(){const t=new Kd(16777215,.6);this.scene.add(t),this.ambientLight=t;const e=new Zd(16777215,.9);e.position.set(50,100,50),e.castShadow=!0,e.shadow.mapSize.width=2048,e.shadow.mapSize.height=2048,e.shadow.camera.near=.5,e.shadow.camera.far=300,e.shadow.camera.left=-150,e.shadow.camera.right=150,e.shadow.camera.top=150,e.shadow.camera.bottom=-150,this.scene.add(e),this.directionalLight=e;const i=new oM(8900331,3825466,.4);this.scene.add(i)}updateLighting(){const t=this.cityBuilder.config;this.ambientLight&&(this.ambientLight.intensity=t.ambientIntensity||.6),this.directionalLight&&(this.directionalLight.intensity=t.sunIntensity||.9),t.bgColor!==void 0&&(this.scene.background=new Kt(t.bgColor));const e=t.fogNear||80,i=t.fogFar||250;this.scene.fog=new dr(t.fogColor||t.bgColor||8900331,e,i)}setupEventListeners(){window.addEventListener("keydown",t=>{if(this.keys[t.code]=!0,t.code==="Escape"&&(this.gameState==="playing"?this.pauseGame():this.gameState==="paused"&&this.resumeGame()),t.code==="KeyR"&&this.gameState==="finished"&&this.restartGame(),this.routeEditor.isEditing){const e=this.player.getPosition();if(t.code==="KeyN"&&this.routeEditor.addWaypoint(e),t.code==="KeyM"&&this.routeEditor.addCheckpoint(e),t.code==="KeyB"&&this.routeEditor.addWaypoint(e,"start"),t.code==="KeyG"&&this.routeEditor.addWaypoint(e,"finish"),t.code==="KeyX"){const i=["vault","jump","roll","wallrun","catleap"],s=i[Math.floor(Math.random()*i.length)];this.routeEditor.addWaypoint(e,"action",s)}t.code==="KeyZ"&&this.routeEditor.waypoints.length>0&&this.routeEditor.removeWaypoint(this.routeEditor.waypoints.length-1),t.code==="KeyP"&&(this.routeEditor.isPlaying?this.routeEditor.stopPlayback():this.routeEditor.startPlayback()),t.code==="KeyS"&&(t.preventDefault(),this.routeEditor.saveRoutes()&&console.log("路线已保存")),t.code==="KeyL"&&(t.preventDefault(),this.routeEditor.loadRoutes())}t.code==="KeyTab"&&this.gameState==="playing"&&this.gameMode==="free"&&(t.preventDefault(),this.showFreeRoamStats=!this.showFreeRoamStats)}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1}),this.renderer.domElement.addEventListener("mousedown",t=>{this.mouseDown=!0,this.lastMouseX=t.clientX,this.lastMouseY=t.clientY}),window.addEventListener("mouseup",()=>{this.mouseDown=!1}),window.addEventListener("mousemove",t=>{if(this.mouseDown&&this.gameState==="playing"){const e=t.clientX-this.lastMouseX,i=t.clientY-this.lastMouseY;this.player.rotateCamera(e,i),this.lastMouseX=t.clientX,this.lastMouseY=t.clientY}}),window.addEventListener("resize",()=>{this.camera.aspect=this.container.clientWidth/this.container.clientHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.container.clientWidth,this.container.clientHeight)}),this.renderer.domElement.addEventListener("contextmenu",t=>{t.preventDefault()})}changeMap(t){this.currentMapId=t,this.cityBuilder.clear(),this.cityBuilder.setMap(t),this.cityBuilder.build(),this.updateLighting(),this.collectiblesSystem.reset(),this.collectiblesSystem.createRouteMarkers(),this.collectiblesSystem.createCheckpoints(),this.player.respawn();const e=this.cityBuilder.getSpawnPoint();this.player.position.copy(e),this.scoreSystem.reset(),this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount),this.scoreSystem.setTotalCheckpoints(3),this.ghostData=this.leaderboard.getGhostData(t),this.ghostFrameIndex=0,this.ghostFrameTimer=0,this.clearFreeRoamSecrets(),this.createFreeRoamSecrets(),this.loadFreeRoamProgress()}setGameMode(t){this.gameMode=t}startGame(){var t,e;this.gameState="playing",this.isRunning=!0,this.clock.start(),this.scoreSystem.start(),this.ghostRecording=[],this.ghostRecordTimer=0,this.gameMode==="editor"&&this.routeEditor.enable(),this.gameMode==="free"&&(this.freeRoamExploreTimer=0,this.clearFreeRoamSecrets(),this.createFreeRoamSecrets()),this.gameMode==="race"&&this.onlineRaceActive&&(this.onlineRaceActive=!0),this.ghostData=this.leaderboard.getGhostData(this.currentMapId),this.ghostFrameIndex=0,this.ghostFrameTimer=0,this.createGhostMesh(),this.onStateChange&&this.onStateChange(this.gameState),(e=(t=this.renderer.domElement).requestPointerLock)==null||e.call(t),this.animate()}startOnlineRace(t=4){this.onlineRaceActive=!0,this.onlineRaceOpponents=[],this.onlineRaceResults=null,this.onlineRaceOpponentMeshes=[],this.leaderboard.startOnlineRace(this.currentMapId,t),this.gameMode="race",this.startGame(),setTimeout(()=>{this.createOnlineRaceOpponents()},100)}createOnlineRaceOpponents(){const t=this.leaderboard.currentRace;if(!t)return;const e=[15158332,3447003,3066993,15965202,10181046,1752220];t.opponents.forEach((i,s)=>{const r=new Un(.35,.8,4,8),a=new Rt({color:e[s%e.length],roughness:.5,metalness:.3,transparent:!0,opacity:.85}),o=new st(r,a);o.position.y=1;const l=new ke(.25,16,16),c=new Rt({color:16108455,roughness:.8}),h=new st(l,c);h.position.y=1.7;const u=document.createElement("canvas");u.width=256,u.height=64;const d=u.getContext("2d");d.fillStyle="rgba(0,0,0,0.7)",d.fillRect(0,0,256,64),d.fillStyle="#ffffff",d.font="bold 28px Arial",d.textAlign="center",d.textBaseline="middle",d.fillText(i.name,128,32);const f=new nl(u),v=new vo({map:f,transparent:!0}),_=new tl(v);_.position.y=2.8,_.scale.set(3,.75,1);const m=new Fn;m.add(o),m.add(h),m.add(_);const p=this.cityBuilder.getSpawnPoint();m.position.set(p.x+(s-t.opponents.length/2)*2,p.y,p.z+5),m.castShadow=!0,m.userData={opponentIdx:s,ghostFrames:i.ghostFrames,currentFrame:0,frameTimer:0},this.scene.add(m),this.onlineRaceOpponentMeshes.push(m),this.onlineRaceOpponents.push({...i,mesh:m,progress:0,finished:!1,finishTime:null})})}updateOnlineRaceOpponents(t){if(!this.onlineRaceActive)return;const e=this.scoreSystem.getTime()/1e3;this.onlineRaceOpponents.forEach((i,s)=>{if(i.finished)return;const r=this.onlineRaceOpponentMeshes[s];if(!r||!i.ghostFrames)return;r.userData.frameTimer+=t;const a=.05;for(;r.userData.frameTimer>=a&&r.userData.currentFrame<i.ghostFrames.length-1;)r.userData.currentFrame++,r.userData.frameTimer-=a;const o=i.ghostFrames[r.userData.currentFrame];if(o&&(r.position.set(o.x,o.y,o.z),i.progress=r.userData.currentFrame/i.ghostFrames.length,i.ghostFrames&&o.t>=i.time&&!i.finished&&(i.finished=!0,i.finishTime=e)),r.userData.currentFrame<i.ghostFrames.length-1){const l=i.ghostFrames[r.userData.currentFrame+1];if(l){const c=new R(l.x-o.x,0,l.z-o.z);c.length()>.01&&(c.normalize(),r.rotation.y=Math.atan2(c.x,c.z))}}}),this.updateRacePosition()}updateRacePosition(){const e=[{isPlayer:!0,progress:this.player.getPosition().z<0?Math.abs(this.player.getPosition().z)/200:0}];this.onlineRaceOpponents.forEach(s=>{e.push({isPlayer:!1,progress:s.progress,finished:s.finished})}),e.sort((s,r)=>r.progress-s.progress);const i=e.findIndex(s=>s.isPlayer);this.onlineRacePosition=i+1}clearOnlineRaceOpponents(){this.onlineRaceOpponentMeshes.forEach(t=>{this.scene.remove(t),t.traverse&&t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())})}),this.onlineRaceOpponentMeshes=[],this.onlineRaceOpponents=[]}getOnlineRacePosition(){return{position:this.onlineRacePosition,total:this.onlineRaceOpponents.length+1}}startWeeklyChallenge(){this.currentWeeklyChallenge=this.leaderboard.getWeeklyChallenge(),this.currentWeeklyChallenge||(this.leaderboard.generateWeeklyChallenge(),this.currentWeeklyChallenge=this.leaderboard.getWeeklyChallenge()),this.weeklyChallengeActive=!0,this.onlineRaceActive=!1,this.currentMapId=this.currentWeeklyChallenge.mapId,this.changeMap(this.currentWeeklyChallenge.mapId),this.gameMode="race",this.startGame(),setTimeout(()=>{this.createWeeklyChallengeOpponents()},100)}createWeeklyChallengeOpponents(){if(!this.currentWeeklyChallenge)return;const t=[15158332,3447003,3066993,15965202,10181046];this.currentWeeklyChallenge.topRuns.forEach((i,s)=>{if(s>=3)return;const r=new Un(.35,.8,4,8),a=new Rt({color:t[s%t.length],roughness:.5,metalness:.3,transparent:!0,opacity:.85}),o=new st(r,a);o.position.y=1;const l=new ke(.25,16,16),c=new Rt({color:16108455,roughness:.8}),h=new st(l,c);h.position.y=1.7;const u=document.createElement("canvas");u.width=256,u.height=64;const d=u.getContext("2d");d.fillStyle="rgba(0,0,0,0.7)",d.fillRect(0,0,256,64),d.fillStyle="#ffd700",d.font="bold 28px Arial",d.textAlign="center",d.textBaseline="middle";const f=["🥇","🥈","🥉"][s]||"";d.fillText(`${f} ${i.playerName}`,128,32);const v=new nl(u),_=new vo({map:v,transparent:!0}),m=new tl(_);m.position.y=2.8,m.scale.set(4,1,1);const p=new Fn;p.add(o),p.add(h),p.add(m);const y=this.cityBuilder.getSpawnPoint();p.position.set(y.x+(s-1.5)*2,y.y,y.z+5),p.castShadow=!0,p.userData={opponentIdx:s,ghostFrames:i.ghostFrames||[],currentFrame:0,frameTimer:0},this.scene.add(p),this.onlineRaceOpponentMeshes.push(p),this.onlineRaceOpponents.push({name:i.playerName,time:i.time,mesh:p,progress:0,finished:!1,finishTime:null,ghostFrames:i.ghostFrames||[]})})}getWeeklyChallenge(){return this.currentWeeklyChallenge||this.leaderboard.getWeeklyChallenge()}submitWeeklyChallengeResult(t){this.currentWeeklyChallenge&&(this.leaderboard.submitWeeklyRun({playerName:"Player",mapId:this.currentMapId,time:t.timeSeconds,score:t.totalScore,ghostFrames:this.ghostRecording}),this.weeklyChallengeActive=!1)}createGhostMesh(){if(this.ghostMesh&&this.scene.remove(this.ghostMesh),!this.ghostData||this.ghostData.length===0){this.ghostMesh=null;return}const t=new Un(.35,.8,4,8),e=new le({color:5164484,transparent:!0,opacity:.3,wireframe:!0});this.ghostMesh=new st(t,e),this.scene.add(this.ghostMesh)}updateGhost(t){if(!this.ghostMesh||!this.ghostData||this.ghostData.length===0)return;this.ghostFrameTimer+=t;const e=.05;for(;this.ghostFrameTimer>=e&&this.ghostFrameIndex<this.ghostData.length-1;)this.ghostFrameIndex++,this.ghostFrameTimer-=e;const i=this.ghostData[this.ghostFrameIndex];i&&(this.ghostMesh.position.set(i.x,i.y,i.z),this.ghostMesh.visible=!0),this.ghostFrameIndex>=this.ghostData.length-1&&(this.ghostFrameIndex=0,this.ghostFrameTimer=0)}recordGhostFrame(t){if(this.ghostRecordTimer+=t,this.ghostRecordTimer>=this.ghostRecordInterval){this.ghostRecordTimer-=this.ghostRecordInterval;const e=this.player.getPosition(),i=this.scoreSystem.getTime()/1e3;this.ghostRecording.push({x:e.x,y:e.y,z:e.z,t:i})}}pauseGame(){var t;this.gameState="paused",this.scoreSystem.pause(),(t=document.exitPointerLock)==null||t.call(document),this.onStateChange&&this.onStateChange(this.gameState)}resumeGame(){var t,e;this.gameState="playing",this.scoreSystem.resume(),(e=(t=this.renderer.domElement).requestPointerLock)==null||e.call(t),this.onStateChange&&this.onStateChange(this.gameState)}finishGame(){var e;this.gameState="finished",this.isRunning=!1,this.scoreSystem.stop(),(e=document.exitPointerLock)==null||e.call(document),this.routeEditor.isEditing&&this.routeEditor.disable();const t=this.scoreSystem.calculateFinalScore();this.ghostRecording.length>0&&this.leaderboard.saveGhostData(this.currentMapId,this.ghostRecording),this.leaderboard.addEntry({name:"Player",mapId:this.currentMapId,score:t.totalScore,time:t.timeSeconds,grade:t.grade.grade,date:Date.now()}),this.onlineRaceActive&&(this.leaderboard.finishRaceAsPlayer({name:"Player",mapId:this.currentMapId,score:t.totalScore,time:t.timeSeconds,grade:t.grade.grade,isPlayer:!0}),this.onlineRaceResults=this.leaderboard.getRaceResults(),this.onlineRaceActive=!1),this.weeklyChallengeActive&&this.submitWeeklyChallengeResult(t),this.skillTree.addSkillPoints(Math.floor(t.totalScore/500)),this.onStateChange&&this.onStateChange(this.gameState,t)}restartGame(){this.clearOnlineRaceOpponents(),this.player.respawn();const t=this.cityBuilder.getSpawnPoint();this.player.position.copy(t),this.player.resetActionStates(),this.collectiblesSystem.reset(),this.collectiblesSystem.createRouteMarkers(),this.collectiblesSystem.createCheckpoints(),this.scoreSystem.reset(),this.scoreSystem.setTotalCollectibles(this.collectiblesSystem.totalCount),this.scoreSystem.setTotalCheckpoints(3),this.routeEditor.isEditing&&this.routeEditor.clear(),this.ghostRecording=[],this.ghostRecordTimer=0,this.ghostFrameIndex=0,this.ghostFrameTimer=0,this.createGhostMesh(),this.onlineRaceActive&&(this.onlineRacePosition=1,setTimeout(()=>{this.createOnlineRaceOpponents()},100)),this.weeklyChallengeActive&&setTimeout(()=>{this.createWeeklyChallengeOpponents()},100),this.gameState="playing",this.isRunning=!0,this.clock.start(),this.scoreSystem.start(),this.onStateChange&&this.onStateChange(this.gameState),this.animate()}unlockSkill(t){const e=this.skillTree.unlock(t);return e&&this.applySkillEffects(),e}updateFreeRoam(t){if(this.gameMode!=="free")return;this.freeRoamExploreTimer+=t;const e=this.player.getPosition(),i=`${Math.floor(e.x/10)}_${Math.floor(e.z/10)}`;this.freeRoamDiscoveries.has(i)||(this.freeRoamDiscoveries.add(i),this.exploredAreas.push({x:e.x,z:e.z,time:this.freeRoamExploreTimer}),this.saveFreeRoamProgress())}saveFreeRoamProgress(){try{const t={discoveries:[...this.freeRoamDiscoveries],mapId:this.currentMapId};localStorage.setItem("parkour_city_freeroam",JSON.stringify(t))}catch{}}loadFreeRoamProgress(){try{const t=localStorage.getItem("parkour_city_freeroam");if(t){const e=JSON.parse(t);e.mapId===this.currentMapId?this.freeRoamDiscoveries=new Set(e.discoveries||[]):this.freeRoamDiscoveries=new Set}}catch{this.freeRoamDiscoveries=new Set}}createFreeRoamSecrets(){const e=this.cityBuilder.getCollisionBoxes();for(let i=0;i<15;i++){const s=e[Math.floor(Math.random()*e.length)];if(!s)continue;const r={x:(s.minX+s.maxX)/2+(Math.random()-.5)*2,y:s.maxY+2+Math.random()*3,z:(s.minZ+s.maxZ)/2+(Math.random()-.5)*2,id:`secret_${this.currentMapId}_${i}`};this.freeRoamSecrets.push(r);const a=new Io(.5,0),o=new le({color:10181046,transparent:!0,opacity:.8}),l=new st(a,o);l.position.set(r.x,r.y,r.z),l.userData={secretId:r.id,collected:!1,baseY:r.y};const c=new di(10181046,1,8);l.add(c),this.scene.add(l),this.freeRoamSecretMeshes.push(l)}this.freeRoamTotalSecrets=this.freeRoamSecrets.length}clearFreeRoamSecrets(){this.freeRoamSecretMeshes.forEach(t=>{this.scene.remove(t),t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),this.freeRoamSecretMeshes=[],this.freeRoamSecrets=[],this.collectedSecrets=new Set,this.freeRoamScore=0,this.freeRoamDistanceTraveled=0,this.freeRoamHeightsReached=new Set,this.freeRoamLastPosition=null}updateFreeRoamSecrets(t,e){const i=Date.now()*.001;this.freeRoamSecretMeshes.forEach(s=>{if(s.userData.collected)return;s.rotation.y+=t*2,s.position.y=s.userData.baseY+Math.sin(i*2)*.3,Math.sqrt(Math.pow(e.x-s.position.x,2)+Math.pow(e.y-s.position.y,2)+Math.pow(e.z-s.position.z,2))<2&&(s.userData.collected=!0,s.visible=!1,this.collectedSecrets.add(s.userData.secretId),this.freeRoamScore+=500,this.player.addFlowAction("secret_collect"))})}updateFreeRoam(t){if(this.gameMode!=="free")return;this.freeRoamExploreTimer+=t;const e=this.player.getPosition(),i=`${Math.floor(e.x/10)}_${Math.floor(e.z/10)}`;this.freeRoamDiscoveries.has(i)||(this.freeRoamDiscoveries.add(i),this.exploredAreas.push({x:e.x,z:e.z,time:this.freeRoamExploreTimer}),this.freeRoamScore+=100,this.saveFreeRoamProgress());const s=Math.floor(e.y/10);if(s>0&&!this.freeRoamHeightsReached.has(s)&&(this.freeRoamHeightsReached.add(s),this.freeRoamScore+=s*100),this.freeRoamLastPosition){const r=Math.sqrt(Math.pow(e.x-this.freeRoamLastPosition.x,2)+Math.pow(e.z-this.freeRoamLastPosition.z,2));this.freeRoamDistanceTraveled+=r}this.freeRoamLastPosition=e.clone(),this.updateFreeRoamSecrets(t,e)}getFreeRoamStats(){return{areasExplored:this.freeRoamDiscoveries.size,totalAreas:100,percentage:Math.min(100,this.freeRoamDiscoveries.size/100*100),exploreTime:this.freeRoamExploreTimer,secretsCollected:this.collectedSecrets.size,totalSecrets:this.freeRoamTotalSecrets,score:this.freeRoamScore,distanceTraveled:Math.floor(this.freeRoamDistanceTraveled),maxHeight:this.freeRoamHeightsReached.size*10}}animate(){if(!this.isRunning)return;if(requestAnimationFrame(this.animate),this.gameState!=="playing"){this.renderer.render(this.scene,this.camera);return}const t=Math.min(this.clock.getDelta(),.1);if(this.player.update(t,this.keys,this.cityBuilder).fell&&this.scoreSystem.registerFall(),this.collectiblesSystem.update(t,this.player.getPosition()).collected&&(this.scoreSystem.addCollectible(),this.player.addFlowAction("collect")),this.gameMode==="race"){const s=this.collectiblesSystem.checkCheckpoints(this.player.getPosition());if(s.passed&&(this.scoreSystem.passCheckpoint(),this.player.addFlowAction("checkpoint"),s.isLast)){this.finishGame();return}}if(this.recordGhostFrame(t),this.updateGhost(t),this.updateFreeRoam(t),this.updateOnlineRaceOpponents(t),this.routeEditor.isEditing){const s=this.player.getPosition();this.routeEditor.updatePreview(s),this.routeEditor.updatePlayback(t)}if(this.onScoreUpdate){const s=this.scoreSystem.getCurrentScore();this.gameMode==="free"&&(s.freeRoamStats=this.getFreeRoamStats()),this.onlineRaceActive&&(s.onlineRace=!0),this.onScoreUpdate(s)}this.renderer.render(this.scene,this.camera)}getAvailableMaps(){return $h.getAvailableMaps()}getLeaderboard(t){return this.leaderboard.getEntries(t||this.currentMapId)}getWeeklyChallenge(){return this.leaderboard.getWeeklyChallenge()}getOnlineRaceResults(){return this.onlineRaceResults}getSkillTree(){return this.skillTree}getGameState(){return this.gameState}getPlayerState(){return this.player.getState()}getScore(){return this.scoreSystem.getCurrentScore()}getRouteData(){return this.routeEditor.getRouteData()}loadRouteData(t){this.routeEditor.loadRouteData(t)}destroy(){this.isRunning=!1,this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}}const vM=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},xM={class:"game-container"},yM={key:0,class:"game-hud"},MM={class:"hud-top"},SM={class:"hud-item time"},bM={class:"hud-value"},wM={class:"hud-item score"},EM={class:"hud-value"},TM={key:0,class:"hud-item combo"},AM={class:"hud-value combo-value"},RM={key:1,class:"hud-item momentum"},CM={class:"momentum-bar"},PM={class:"hud-left"},LM={class:"hud-item collectibles"},DM={class:"hud-value"},IM={key:0,class:"hud-item online-badge"},UM={key:0,class:"race-position-panel"},NM={class:"race-position-content"},FM={class:"race-position-value"},OM={class:"race-position-number"},BM={class:"race-position-total"},zM={key:1,class:"free-roam-panel"},kM={class:"roam-stat"},GM={class:"roam-bar"},HM={class:"roam-value"},VM={class:"roam-stat"},WM={class:"roam-value"},XM={class:"roam-stat"},YM={class:"roam-value"},qM={class:"roam-stat"},ZM={class:"roam-value"},KM={class:"roam-stat"},jM={class:"roam-value"},JM={class:"roam-stat"},$M={class:"roam-value gold"},QM={class:"player-states"},tS={key:2,class:"stamina-bar"},eS={class:"stamina-fill-container"},nS={key:3,class:"editor-hint"},iS={key:4,class:"editor-panel"},sS={class:"editor-stats"},rS={class:"editor-buttons"},oS={key:0,class:"route-list"},aS={class:"route-list-items"},lS=["onClick"],cS={key:0,class:"route-list-empty"},hS={key:1,class:"menu-overlay start-menu"},uS={class:"menu-content"},dS={class:"menu-buttons"},fS={key:2,class:"menu-overlay"},pS={class:"menu-content wide"},mS={class:"map-grid"},gS=["onClick"],_S={class:"map-name"},vS={class:"menu-buttons horizontal"},xS={key:3,class:"menu-overlay"},yS={class:"menu-content wide"},MS={class:"menu-title"},SS={class:"skill-points"},bS={class:"skill-branches"},wS={class:"branch-title"},ES={class:"skill-list"},TS=["onClick"],AS={class:"skill-icon"},RS={class:"skill-name"},CS={key:0,class:"skill-level"},PS={class:"skill-desc"},LS={class:"menu-buttons horizontal"},DS={key:4,class:"menu-overlay"},IS={class:"menu-content wide"},US={class:"leaderboard-tabs"},NS=["onClick"],FS={class:"leaderboard-list"},OS={class:"player-name"},BS={class:"player-score"},zS={class:"player-time"},kS={class:"player-grade"},GS={key:0,class:"leaderboard-empty"},HS={class:"menu-buttons horizontal"},VS={key:5,class:"menu-overlay"},WS={class:"menu-content"},XS={class:"race-settings"},YS={class:"race-option"},qS={class:"race-count-btns"},ZS={class:"menu-buttons"},KS={key:6,class:"menu-overlay"},jS={class:"menu-content wide"},JS={key:0,class:"weekly-info"},$S={class:"weekly-header"},QS={key:0,class:"weekly-countdown"},tb={class:"weekly-details"},eb={class:"weekly-detail-item"},nb={class:"detail-value"},ib={class:"weekly-detail-item"},sb={class:"detail-value"},rb={class:"weekly-detail-item"},ob={class:"detail-value"},ab={key:0,class:"weekly-best"},lb={class:"best-score"},cb={class:"weekly-leaderboard"},hb={class:"leaderboard-mini"},ub={class:"mini-name"},db={class:"mini-time"},fb={class:"mini-score"},pb={class:"menu-buttons"},mb={key:7,class:"menu-overlay pause-menu"},gb={key:8,class:"menu-overlay finish-menu"},_b={class:"menu-content"},vb={class:"menu-title"},xb={key:0,class:"race-results"},yb={class:"race-rank"},Mb={class:"race-name"},Sb={class:"race-score"},bb={class:"race-time"},wb={class:"race-grade"},Eb={class:"grade-display"},Tb={class:"final-score"},Ab={class:"score-row total"},Rb={class:"score-value"},Cb={class:"score-breakdown"},Pb={class:"score-row"},Lb={class:"score-row"},Db={class:"score-row"},Ib={key:0,class:"score-row"},Ub={key:1,class:"score-row penalty"},Nb={class:"stats-grid"},Fb={class:"stat-item"},Ob={class:"stat-value"},Bb={class:"stat-item"},zb={class:"stat-value"},kb={class:"stat-item"},Gb={class:"stat-value"},Hb={class:"stat-item"},Vb={class:"stat-value"},Wb={__name:"App",setup(n){const t=be(null),e=be("menu"),i=be("race"),s=be(null),r=be(!1),a=be(!1),o=be(!1),l=be(!1),c=be(!1),h=be("default"),u=be("default"),d=be(4),f=be(null),v=be(null),_=be(!1),m=be({waypointCount:0,checkpointCount:0,difficulty:0,length:0}),p=be([]),y=be(null),M=()=>{w&&(f.value=w.getWeeklyChallenge())},S=be({total:0,flow:0,collectible:0,combo:0,maxCombo:0,time:"00:00.00",collectiblesCollected:0,totalCollectibles:0,freeRoamStats:null,onlineRace:!1}),L=be({isGrounded:!0,isJumping:!1,isRolling:!1,isClimbing:!1,isWallRunning:!1,isCatGrabbing:!1,isKongVaulting:!1,isPrecisionJumping:!1,isSpeedDescending:!1,isLandingRolling:!1,isLanding:!1,speed:0,momentum:0,catGrabStamina:1});let w=null;const C=Ws(()=>w?w.getAvailableMaps():[]),G=Ws(()=>w?w.getSkillTree().skillPoints:0),E=Ws(()=>{if(!w)return[];const Mt=w.getSkillTree();return[{name:"movement",label:"🏃 移动"},{name:"acrobatics",label:"🤸 杂技"},{name:"advanced",label:"🔥 高级"},{name:"combo",label:"⚡ 组合"}].map(I=>({...I,skills:Mt.getBranchSkills(I.name).map(N=>({id:N.id,name:N.name,description:N.description,icon:N.icon,maxLevel:N.maxLevel,level:Mt.getSkillLevel(N.id),canUnlock:Mt.canUnlock(N.id)}))}))}),A=Ws(()=>w?w.getLeaderboard(u.value):[]);Ou(()=>{w=new _M(t.value),w.onStateChange=(g,I)=>{e.value=g,g==="finished"&&I&&(s.value=I,v.value=w.getOnlineRaceResults())},w.onScoreUpdate=g=>{S.value={...g}};const Mt=()=>{if(w&&e.value==="playing"){if(L.value=w.getPlayerState(),i.value==="editor"){const g=w.routeEditor;g&&(m.value={waypointCount:g.waypoints.length,checkpointCount:g.checkpoints.length,difficulty:g.getRouteDifficulty(),length:g.getRouteLength()},p.value=g.getRouteNames())}S.value&&S.value.onlineRace?y.value=w.getOnlineRacePosition():y.value=null}requestAnimationFrame(Mt)};Mt()}),_l(()=>{w&&w.destroy()});const K=()=>{w&&(i.value="race",w.setGameMode("race"),w.startGame())},j=()=>{w&&(f.value=w.getWeeklyChallenge()),l.value=!0},ct=()=>{w&&(i.value="free",w.setGameMode("free"),w.startGame())},F=()=>{w&&(i.value="editor",w.setGameMode("editor"),w.startGame())},X=()=>{w&&(l.value=!1,i.value="race",w.startOnlineRace(d.value))},Y=()=>{w&&f.value&&(c.value=!1,w.changeMap(f.value.mapId),i.value="race",w.setGameMode("race"),w.startGame())},et=()=>{w&&w.resumeGame()},J=()=>{v.value=null,w&&w.restartGame()},it=()=>{v.value=null,w&&(w.isRunning=!1,w.gameState="menu",e.value="menu")},ot=()=>{w&&w.changeMap(h.value),r.value=!1},dt=Mt=>{w&&w.unlockSkill(Mt)},ht=()=>{u.value=h.value,o.value=!0},Q=Mt=>{if(!Mt)return"--:--";const g=Math.floor(Mt/60),I=Math.floor(Mt%60);return`${g.toString().padStart(2,"0")}:${I.toString().padStart(2,"0")}`},lt=Mt=>({default:"默认城市",paris:"巴黎",hongkong:"香港",dubai:"迪拜",newyork:"纽约"})[Mt]||Mt,yt=Mt=>{if(!Mt)return"";const g=new Date(Mt);return`${g.getMonth()+1}/${g.getDate()} ${g.getHours()}:${g.getMinutes().toString().padStart(2,"0")}`},Tt=()=>{if(!w)return;const Mt=prompt("请输入路线名称:",`路线_${Date.now()}`);if(Mt){const g=w.routeEditor;g&&(g.createRoute(Mt),g.saveRoutes(),p.value=g.getRouteNames(),alert(`路线 "${Mt}" 已保存！`))}},At=Mt=>{if(!w)return;const g=w.routeEditor;g&&(g.switchRoute(Mt),_.value=!1)},zt=()=>{if(w&&confirm("确定要清空当前路线吗？")){const Mt=w.routeEditor;Mt&&Mt.clear()}},Ht=()=>{if(!w)return;const Mt=w.routeEditor;if(Mt){const g=Mt.getRouteData(),I=JSON.stringify(g,null,2);navigator.clipboard.writeText(I).then(()=>{alert("路线数据已复制到剪贴板！")}).catch(()=>{const N=new Blob([I],{type:"application/json"}),V=URL.createObjectURL(N),B=document.createElement("a");B.href=V,B.download=`route_${Date.now()}.json`,B.click(),URL.revokeObjectURL(V)})}},Pt=()=>{const Mt=prompt("请粘贴路线JSON数据:");if(Mt&&w)try{const g=w.routeEditor;g&&prompt("请输入路线名称:",`导入路线_${Date.now()}`)&&(g.importRoute(Mt),g.saveRoutes(),p.value=g.getRouteNames(),alert("路线导入成功！"))}catch{alert("导入失败：JSON格式错误")}};return(Mt,g)=>{var I,N,V,B,tt,nt,b,x,P,W,O,H,at,rt,ut,ft,wt;return Ot(),kt("div",xM,[D("div",{ref_key:"gameCanvas",ref:t,class:"game-canvas"},null,512),e.value==="playing"?(Ot(),kt("div",yM,[D("div",MM,[D("div",SM,[g[12]||(g[12]=D("span",{class:"hud-label"},"时间",-1)),D("span",bM,Et(S.value.time),1)]),D("div",wM,[g[13]||(g[13]=D("span",{class:"hud-label"},"分数",-1)),D("span",EM,Et(S.value.total),1)]),S.value.combo>1?(Ot(),kt("div",TM,[g[14]||(g[14]=D("span",{class:"hud-label"},"连击",-1)),D("span",AM,"x"+Et(S.value.combo),1)])):ne("",!0),L.value.momentum>.3?(Ot(),kt("div",RM,[g[15]||(g[15]=D("span",{class:"hud-label"},"动能",-1)),D("div",CM,[D("div",{class:"momentum-fill",style:Ui({width:L.value.momentum*100+"%"})},null,4)])])):ne("",!0)]),D("div",PM,[D("div",LM,[g[16]||(g[16]=D("span",{class:"hud-icon"},"⭐",-1)),D("span",DM,Et(S.value.collectiblesCollected)+" / "+Et(S.value.totalCollectibles),1)]),S.value.onlineRace?(Ot(),kt("div",IM,[...g[17]||(g[17]=[D("span",{class:"hud-icon"},"🌐",-1),D("span",{class:"hud-value"},"在线竞速",-1)])])):ne("",!0)]),S.value.onlineRace&&y.value?(Ot(),kt("div",UM,[D("div",NM,[g[18]||(g[18]=D("span",{class:"race-position-label"},"当前排名",-1)),D("span",FM,[D("span",OM,Et(y.value.position),1),D("span",BM," / "+Et(y.value.total),1)])])])):ne("",!0),i.value==="free"&&S.value.freeRoamStats?(Ot(),kt("div",zM,[D("div",kM,[g[19]||(g[19]=D("span",{class:"roam-label"},"探索进度",-1)),D("div",GM,[D("div",{class:"roam-fill",style:Ui({width:S.value.freeRoamStats.percentage+"%"})},null,4)]),D("span",HM,Et(Math.floor(S.value.freeRoamStats.percentage))+"%",1)]),D("div",VM,[g[20]||(g[20]=D("span",{class:"roam-label"},"已探索区域",-1)),D("span",WM,Et(S.value.freeRoamStats.areasExplored)+" / "+Et(S.value.freeRoamStats.totalAreas),1)]),D("div",XM,[g[21]||(g[21]=D("span",{class:"roam-label"},"🔮 秘密收集",-1)),D("span",YM,Et(S.value.freeRoamStats.secretsCollected)+" / "+Et(S.value.freeRoamStats.totalSecrets),1)]),D("div",qM,[g[22]||(g[22]=D("span",{class:"roam-label"},"📏 移动距离",-1)),D("span",ZM,Et(S.value.freeRoamStats.distanceTraveled)+"m",1)]),D("div",KM,[g[23]||(g[23]=D("span",{class:"roam-label"},"🏔 最高高度",-1)),D("span",jM,Et(S.value.freeRoamStats.maxHeight)+"m",1)]),D("div",JM,[g[24]||(g[24]=D("span",{class:"roam-label"},"⭐ 探索分数",-1)),D("span",$M,Et(S.value.freeRoamStats.score),1)])])):ne("",!0),g[29]||(g[29]=wr('<div class="hud-bottom" data-v-261a4dd6><div class="controls-hint" data-v-261a4dd6><span class="key" data-v-261a4dd6>WASD</span> 移动 <span class="key" data-v-261a4dd6>空格</span> 跳跃 <span class="key" data-v-261a4dd6>Shift</span> 翻滚 <span class="key" data-v-261a4dd6>Q</span> 墙壁跑 <span class="key" data-v-261a4dd6>V</span> 金刚跳 <span class="key" data-v-261a4dd6>E</span> 精准跳 <span class="key" data-v-261a4dd6>C</span> 速降 <span class="key" data-v-261a4dd6>F</span> 猫跳 <span class="key" data-v-261a4dd6>鼠标</span> 视角 <span class="key" data-v-261a4dd6>ESC</span> 暂停 </div></div>',1)),D("div",QM,[D("div",{class:ge(["state-badge",{active:L.value.isJumping}])},"跳跃",2),D("div",{class:ge(["state-badge",{active:L.value.isRolling}])},"翻滚",2),D("div",{class:ge(["state-badge",{active:L.value.isClimbing}])},"攀爬",2),D("div",{class:ge(["state-badge",{active:L.value.isLanding}])},"着陆",2),D("div",{class:ge(["state-badge advanced",{active:L.value.isWallRunning}])},"墙壁跑",2),D("div",{class:ge(["state-badge advanced",{active:L.value.isCatGrabbing}])},"反抓",2),D("div",{class:ge(["state-badge advanced",{active:L.value.isKongVaulting}])},"金刚跳",2),D("div",{class:ge(["state-badge advanced",{active:L.value.isPrecisionJumping}])},"精准跳",2),D("div",{class:ge(["state-badge advanced",{active:L.value.isSpeedDescending}])},"速降",2),D("div",{class:ge(["state-badge advanced",{active:L.value.isLandingRolling}])},"落地翻滚",2)]),L.value.isCatGrabbing?(Ot(),kt("div",tS,[g[25]||(g[25]=D("span",{class:"stamina-label"},"抓取体力",-1)),D("div",eS,[D("div",{class:"stamina-fill",style:Ui({width:L.value.catGrabStamina*100+"%"})},null,4)])])):ne("",!0),i.value==="editor"?(Ot(),kt("div",nS,[...g[26]||(g[26]=[wr('<span class="key" data-v-261a4dd6>N</span> 添加路径点 <span class="key" data-v-261a4dd6>M</span> 添加检查点 <span class="key" data-v-261a4dd6>B</span> 添加起点 <span class="key" data-v-261a4dd6>G</span> 添加终点 <span class="key" data-v-261a4dd6>X</span> 添加动作点 <span class="key" data-v-261a4dd6>Z</span> 撤销 <span class="key" data-v-261a4dd6>P</span> 预览路线 <span class="key" data-v-261a4dd6>S</span> 保存路线 <span class="key" data-v-261a4dd6>L</span> 加载路线 ',18)])])):ne("",!0),i.value==="editor"?(Ot(),kt("div",iS,[g[28]||(g[28]=D("div",{class:"editor-title"},"📐 路线编辑器",-1)),D("div",sS,[D("span",null,"路径点: "+Et(m.value.waypointCount),1),D("span",null,"检查点: "+Et(m.value.checkpointCount),1),D("span",null,"难度: "+Et(m.value.difficulty.toFixed(1)),1),D("span",null,"长度: "+Et(m.value.length.toFixed(0))+"m",1)]),D("div",rS,[D("button",{class:"editor-btn",onClick:Tt},"💾 保存"),D("button",{class:"editor-btn",onClick:g[0]||(g[0]=k=>_.value=!_.value)},"📂 路线"),D("button",{class:"editor-btn",onClick:Ht},"📤 导出"),D("button",{class:"editor-btn",onClick:Pt},"📥 导入"),D("button",{class:"editor-btn danger",onClick:zt},"🗑 清空")]),_.value?(Ot(),kt("div",oS,[g[27]||(g[27]=D("div",{class:"route-list-title"},"我的路线",-1)),D("div",aS,[(Ot(!0),kt(De,null,ri(p.value,k=>(Ot(),kt("div",{class:"route-list-item",key:k,onClick:bt=>At(k)},Et(k),9,lS))),128))]),p.value.length===0?(Ot(),kt("div",cS," 暂无保存的路线 ")):ne("",!0)])):ne("",!0)])):ne("",!0)])):ne("",!0),e.value==="menu"&&!r.value&&!a.value&&!o.value&&!Mt.showRouteEditor&&!l.value&&!c.value?(Ot(),kt("div",hS,[D("div",uS,[g[30]||(g[30]=D("h1",{class:"game-title"},"跑酷城市",-1)),g[31]||(g[31]=D("p",{class:"game-subtitle"},"Parkour City",-1)),g[32]||(g[32]=D("p",{class:"game-desc"},"在开放城市中自由奔跑，掌握高级跑酷动作，挑战全球排行榜！",-1)),D("div",dS,[D("button",{class:"btn btn-primary",onClick:K}," 🏁 竞速模式 "),D("button",{class:"btn btn-accent",onClick:j}," 🌐 在线竞速 "),D("button",{class:"btn btn-accent",onClick:ct}," 🗺 自由模式 "),D("button",{class:"btn btn-secondary",onClick:g[1]||(g[1]=k=>r.value=!0)}," 🌍 选择地图 "),D("button",{class:"btn btn-secondary",onClick:g[2]||(g[2]=k=>a.value=!0)}," ⚡ 技能树 "),D("button",{class:"btn btn-secondary",onClick:ht}," 🏆 排行榜 "),D("button",{class:"btn btn-secondary",onClick:F}," 📐 路线编辑器 "),D("button",{class:"btn btn-weekly",onClick:g[3]||(g[3]=k=>{M(),c.value=!0})}," 🎯 每周挑战 ")]),g[33]||(g[33]=wr('<div class="instructions" data-v-261a4dd6><h3 data-v-261a4dd6>操作说明</h3><div class="instruction-grid" data-v-261a4dd6><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>W A S D</span><span data-v-261a4dd6>移动</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>空格</span><span data-v-261a4dd6>跳跃</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>Shift</span><span data-v-261a4dd6>翻滚</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>Q</span><span data-v-261a4dd6>墙壁跑</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>V</span><span data-v-261a4dd6>金刚跳</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>E</span><span data-v-261a4dd6>精准跳</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>C</span><span data-v-261a4dd6>速降</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>F</span><span data-v-261a4dd6>猫跳</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>鼠标拖动</span><span data-v-261a4dd6>旋转视角</span></div><div class="instruction-item" data-v-261a4dd6><span class="key-icon" data-v-261a4dd6>Tab</span><span data-v-261a4dd6>自由模式统计</span></div></div></div>',1))])])):ne("",!0),r.value?(Ot(),kt("div",fS,[D("div",pS,[g[34]||(g[34]=D("h2",{class:"menu-title"},"选择地图",-1)),D("div",mS,[(Ot(!0),kt(De,null,ri(C.value,k=>(Ot(),kt("div",{class:ge(["map-card",{selected:h.value===k.id}]),key:k.id,onClick:bt=>h.value=k.id},[D("div",{class:ge(["map-preview","map-"+k.id])},null,2),D("div",_S,Et(k.name),1)],10,gS))),128))]),D("div",vS,[D("button",{class:"btn btn-primary",onClick:ot},"确认"),D("button",{class:"btn btn-secondary",onClick:g[4]||(g[4]=k=>r.value=!1)},"返回")])])])):ne("",!0),a.value?(Ot(),kt("div",xS,[D("div",yS,[D("h2",MS,[g[35]||(g[35]=sd("技能树 ",-1)),D("span",SS,"技能点: "+Et(G.value),1)]),D("div",bS,[(Ot(!0),kt(De,null,ri(E.value,k=>(Ot(),kt("div",{class:"skill-branch",key:k.name},[D("h3",wS,Et(k.label),1),D("div",ES,[(Ot(!0),kt(De,null,ri(k.skills,bt=>(Ot(),kt("div",{class:ge(["skill-item",{unlocked:bt.level>0,available:bt.canUnlock,locked:!bt.canUnlock&&bt.level===0}]),key:bt.id,onClick:It=>dt(bt.id)},[D("span",AS,Et(bt.icon),1),D("span",RS,Et(bt.name),1),bt.maxLevel>1?(Ot(),kt("span",CS,Et(bt.level)+"/"+Et(bt.maxLevel),1)):ne("",!0),D("span",PS,Et(bt.description),1)],10,TS))),128))])]))),128))]),D("div",LS,[D("button",{class:"btn btn-secondary",onClick:g[5]||(g[5]=k=>a.value=!1)},"返回")])])])):ne("",!0),o.value?(Ot(),kt("div",DS,[D("div",IS,[g[37]||(g[37]=D("h2",{class:"menu-title"},"排行榜",-1)),D("div",US,[(Ot(!0),kt(De,null,ri(C.value,k=>(Ot(),kt("button",{class:ge(["tab-btn",{active:u.value===k.id}]),key:k.id,onClick:bt=>u.value=k.id},Et(k.name),11,NS))),128))]),D("div",FS,[g[36]||(g[36]=D("div",{class:"leaderboard-header"},[D("span",null,"排名"),D("span",null,"玩家"),D("span",null,"分数"),D("span",null,"时间"),D("span",null,"评级")],-1)),(Ot(!0),kt(De,null,ri(A.value,(k,bt)=>(Ot(),kt("div",{class:"leaderboard-row",key:bt},[D("span",{class:ge(["rank","rank-"+(bt+1)])},Et(bt+1),3),D("span",OS,Et(k.name),1),D("span",BS,Et(k.score),1),D("span",zS,Et(Q(k.time)),1),D("span",kS,Et(k.grade),1)]))),128)),A.value.length===0?(Ot(),kt("div",GS," 暂无记录，快去挑战吧！ ")):ne("",!0)]),D("div",HS,[D("button",{class:"btn btn-secondary",onClick:g[6]||(g[6]=k=>o.value=!1)},"返回")])])])):ne("",!0),l.value?(Ot(),kt("div",VS,[D("div",WS,[g[39]||(g[39]=D("h2",{class:"menu-title"},"🌐 在线竞速",-1)),g[40]||(g[40]=D("p",{class:"race-desc"},"与全球玩家实时竞速！选择对手数量开始比赛。",-1)),D("div",XS,[D("div",YS,[g[38]||(g[38]=D("span",null,"对手数量",-1)),D("div",qS,[D("button",{class:ge(["count-btn",{active:d.value===2}]),onClick:g[7]||(g[7]=k=>d.value=2)},"2人",2),D("button",{class:ge(["count-btn",{active:d.value===4}]),onClick:g[8]||(g[8]=k=>d.value=4)},"4人",2),D("button",{class:ge(["count-btn",{active:d.value===6}]),onClick:g[9]||(g[9]=k=>d.value=6)},"6人",2)])])]),D("div",ZS,[D("button",{class:"btn btn-primary",onClick:X},"开始竞速"),D("button",{class:"btn btn-secondary",onClick:g[10]||(g[10]=k=>l.value=!1)},"返回")])])])):ne("",!0),c.value?(Ot(),kt("div",KS,[D("div",jS,[g[51]||(g[51]=D("h2",{class:"menu-title"},"🎯 每周挑战",-1)),f.value?(Ot(),kt("div",JS,[D("div",$S,[g[41]||(g[41]=D("div",{class:"weekly-badge"},"WEEKLY",-1)),f.value.timeLeft?(Ot(),kt("div",QS," 剩余: "+Et(f.value.timeLeft),1)):ne("",!0)]),D("div",tb,[D("div",eb,[g[42]||(g[42]=D("span",{class:"detail-icon"},"🗺",-1)),g[43]||(g[43]=D("span",{class:"detail-label"},"地图",-1)),D("span",nb,Et(lt(f.value.mapId)),1)]),D("div",ib,[g[44]||(g[44]=D("span",{class:"detail-icon"},"⚡",-1)),g[45]||(g[45]=D("span",{class:"detail-label"},"特殊规则",-1)),D("span",sb,Et(f.value.modifier),1)]),D("div",rb,[g[46]||(g[46]=D("span",{class:"detail-icon"},"⏰",-1)),g[47]||(g[47]=D("span",{class:"detail-label"},"截止时间",-1)),D("span",ob,Et(yt(f.value.deadline)),1)])]),D("div",{class:ge(["weekly-status",{completed:f.value.completed}])},Et(f.value.completed?"✅ 已完成":"⏳ 进行中"),3),f.value.bestScore>0?(Ot(),kt("div",ab,[g[48]||(g[48]=D("span",{class:"best-label"},"个人最佳",-1)),D("span",lb,Et(f.value.bestScore),1)])):ne("",!0),g[50]||(g[50]=wr('<div class="weekly-reward" data-v-261a4dd6><div class="reward-icon" data-v-261a4dd6>🎁</div><div class="reward-info" data-v-261a4dd6><div class="reward-title" data-v-261a4dd6>挑战奖励</div><div class="reward-desc" data-v-261a4dd6>完成挑战可获得 5 技能点，进入前3名额外获得 10 技能点！</div></div></div>',1)),D("div",cb,[g[49]||(g[49]=D("h3",{class:"leaderboard-subtitle"},"🏆 全球排行榜",-1)),D("div",hb,[(Ot(!0),kt(De,null,ri(f.value.topRuns,(k,bt)=>(Ot(),kt("div",{class:"leaderboard-mini-row",key:bt},[D("span",{class:ge(["mini-rank","rank-"+(bt+1)])},Et(bt+1),3),D("span",ub,Et(k.playerName),1),D("span",db,Et(Q(k.time)),1),D("span",fb,Et(k.score),1)]))),128))])])])):ne("",!0),D("div",pb,[f.value&&!f.value.completed?(Ot(),kt("button",{key:0,class:"btn btn-primary",onClick:Y}," 🚀 接受挑战 ")):ne("",!0),f.value&&f.value.completed?(Ot(),kt("button",{key:1,class:"btn btn-primary",onClick:Y}," 🔄 再次挑战 ")):ne("",!0),D("button",{class:"btn btn-secondary",onClick:g[11]||(g[11]=k=>c.value=!1)},"返回")])])])):ne("",!0),e.value==="paused"?(Ot(),kt("div",mb,[D("div",{class:"menu-content"},[g[52]||(g[52]=D("h2",{class:"menu-title"},"游戏暂停",-1)),D("div",{class:"menu-buttons"},[D("button",{class:"btn btn-primary",onClick:et},"继续游戏"),D("button",{class:"btn btn-secondary",onClick:J},"重新开始"),D("button",{class:"btn btn-secondary",onClick:it},"返回主菜单")]),g[53]||(g[53]=D("p",{class:"pause-hint"},"按 ESC 继续游戏",-1))])])):ne("",!0),e.value==="finished"?(Ot(),kt("div",gb,[D("div",_b,[D("h2",vb,Et(v.value?"🏁 竞速结果":"路线完成！"),1),v.value?(Ot(),kt("div",xb,[(Ot(!0),kt(De,null,ri(v.value,(k,bt)=>(Ot(),kt("div",{class:ge(["race-result-row",{"is-player":k.isPlayer}]),key:bt},[D("span",yb,"#"+Et(k.rank),1),D("span",Mb,Et(k.name),1),D("span",Sb,Et(k.score),1),D("span",bb,Et(Q(k.time)),1),D("span",wb,Et(k.grade),1)],2))),128))])):ne("",!0),v.value?ne("",!0):(Ot(),kt(De,{key:1},[D("div",Eb,[D("div",{class:"grade-letter",style:Ui({color:(N=(I=s.value)==null?void 0:I.grade)==null?void 0:N.color})},Et((B=(V=s.value)==null?void 0:V.grade)==null?void 0:B.grade),5),g[54]||(g[54]=D("div",{class:"grade-label"},"评级",-1))]),D("div",Tb,[D("div",Ab,[g[55]||(g[55]=D("span",null,"总分",-1)),D("span",Rb,Et((tt=s.value)==null?void 0:tt.totalScore),1)]),D("div",Cb,[D("div",Pb,[g[56]||(g[56]=D("span",null,"时间奖励",-1)),D("span",null,"+"+Et((nt=s.value)==null?void 0:nt.timeScore),1)]),D("div",Lb,[g[57]||(g[57]=D("span",null,"流畅度",-1)),D("span",null,"+"+Et((b=s.value)==null?void 0:b.flowScore),1)]),D("div",Db,[g[58]||(g[58]=D("span",null,"收集奖励",-1)),D("span",null,"+"+Et((x=s.value)==null?void 0:x.collectibleBonus),1)]),(P=s.value)!=null&&P.perfectBonus?(Ot(),kt("div",Ib,[g[59]||(g[59]=D("span",null,"完美奖励",-1)),D("span",null,"+"+Et((W=s.value)==null?void 0:W.perfectBonus),1)])):ne("",!0),((O=s.value)==null?void 0:O.fallPenalty)>0?(Ot(),kt("div",Ub,[g[60]||(g[60]=D("span",null,"坠落惩罚",-1)),D("span",null,"-"+Et((H=s.value)==null?void 0:H.fallPenalty),1)])):ne("",!0)])]),D("div",Nb,[D("div",Fb,[D("span",Ob,Et((at=s.value)==null?void 0:at.time),1),g[61]||(g[61]=D("span",{class:"stat-label"},"用时",-1))]),D("div",Bb,[D("span",zb,Et((rt=s.value)==null?void 0:rt.flowCombo),1),g[62]||(g[62]=D("span",{class:"stat-label"},"最大连击",-1))]),D("div",kb,[D("span",Gb,Et((ut=s.value)==null?void 0:ut.collectiblesCollected)+"/"+Et((ft=s.value)==null?void 0:ft.totalCollectibles),1),g[63]||(g[63]=D("span",{class:"stat-label"},"收集",-1))]),D("div",Hb,[D("span",Vb,Et((wt=s.value)==null?void 0:wt.jumps),1),g[64]||(g[64]=D("span",{class:"stat-label"},"跳跃",-1))])])],64)),D("div",{class:"menu-buttons"},[D("button",{class:"btn btn-primary",onClick:J},"再来一次"),D("button",{class:"btn btn-secondary",onClick:it},"主菜单")]),g[65]||(g[65]=D("p",{class:"restart-hint"},"按 R 键快速重玩",-1))])])):ne("",!0)])}}},Xb=vM(Wb,[["__scopeId","data-v-261a4dd6"]]);Sm(Xb).mount("#app");
