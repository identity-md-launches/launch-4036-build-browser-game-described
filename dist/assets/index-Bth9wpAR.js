(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Uv={exports:{}},Vc={},Fv={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wl=Symbol.for("react.element"),sS=Symbol.for("react.portal"),oS=Symbol.for("react.fragment"),aS=Symbol.for("react.strict_mode"),lS=Symbol.for("react.profiler"),uS=Symbol.for("react.provider"),cS=Symbol.for("react.context"),fS=Symbol.for("react.forward_ref"),hS=Symbol.for("react.suspense"),dS=Symbol.for("react.memo"),pS=Symbol.for("react.lazy"),Km=Symbol.iterator;function mS(n){return n===null||typeof n!="object"?null:(n=Km&&n[Km]||n["@@iterator"],typeof n=="function"?n:null)}var Ov={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},kv=Object.assign,Bv={};function Vo(n,e,t){this.props=n,this.context=e,this.refs=Bv,this.updater=t||Ov}Vo.prototype.isReactComponent={};Vo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Vo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function zv(){}zv.prototype=Vo.prototype;function gp(n,e,t){this.props=n,this.context=e,this.refs=Bv,this.updater=t||Ov}var vp=gp.prototype=new zv;vp.constructor=gp;kv(vp,Vo.prototype);vp.isPureReactComponent=!0;var Zm=Array.isArray,Gv=Object.prototype.hasOwnProperty,_p={current:null},Hv={key:!0,ref:!0,__self:!0,__source:!0};function Vv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Gv.call(e,i)&&!Hv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:wl,type:n,key:s,ref:o,props:r,_owner:_p.current}}function gS(n,e){return{$$typeof:wl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function xp(n){return typeof n=="object"&&n!==null&&n.$$typeof===wl}function vS(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Jm=/\/+/g;function df(n,e){return typeof n=="object"&&n!==null&&n.key!=null?vS(""+n.key):e.toString(36)}function Du(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case wl:case sS:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+df(o,0):i,Zm(r)?(t="",n!=null&&(t=n.replace(Jm,"$&/")+"/"),Du(r,e,t,"",function(u){return u})):r!=null&&(xp(r)&&(r=gS(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Jm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Zm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+df(s,a);o+=Du(s,e,t,l,r)}else if(l=mS(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+df(s,a++),o+=Du(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ll(n,e,t){if(n==null)return n;var i=[],r=0;return Du(n,i,"","",function(s){return e.call(t,s,r++)}),i}function _S(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var kn={current:null},Uu={transition:null},xS={ReactCurrentDispatcher:kn,ReactCurrentBatchConfig:Uu,ReactCurrentOwner:_p};function Wv(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:Ll,forEach:function(n,e,t){Ll(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ll(n,function(){e++}),e},toArray:function(n){return Ll(n,function(e){return e})||[]},only:function(n){if(!xp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ot.Component=Vo;ot.Fragment=oS;ot.Profiler=lS;ot.PureComponent=gp;ot.StrictMode=aS;ot.Suspense=hS;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xS;ot.act=Wv;ot.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=kv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=_p.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Gv.call(e,l)&&!Hv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:wl,type:n.type,key:r,ref:s,props:i,_owner:o}};ot.createContext=function(n){return n={$$typeof:cS,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:uS,_context:n},n.Consumer=n};ot.createElement=Vv;ot.createFactory=function(n){var e=Vv.bind(null,n);return e.type=n,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(n){return{$$typeof:fS,render:n}};ot.isValidElement=xp;ot.lazy=function(n){return{$$typeof:pS,_payload:{_status:-1,_result:n},_init:_S}};ot.memo=function(n,e){return{$$typeof:dS,type:n,compare:e===void 0?null:e}};ot.startTransition=function(n){var e=Uu.transition;Uu.transition={};try{n()}finally{Uu.transition=e}};ot.unstable_act=Wv;ot.useCallback=function(n,e){return kn.current.useCallback(n,e)};ot.useContext=function(n){return kn.current.useContext(n)};ot.useDebugValue=function(){};ot.useDeferredValue=function(n){return kn.current.useDeferredValue(n)};ot.useEffect=function(n,e){return kn.current.useEffect(n,e)};ot.useId=function(){return kn.current.useId()};ot.useImperativeHandle=function(n,e,t){return kn.current.useImperativeHandle(n,e,t)};ot.useInsertionEffect=function(n,e){return kn.current.useInsertionEffect(n,e)};ot.useLayoutEffect=function(n,e){return kn.current.useLayoutEffect(n,e)};ot.useMemo=function(n,e){return kn.current.useMemo(n,e)};ot.useReducer=function(n,e,t){return kn.current.useReducer(n,e,t)};ot.useRef=function(n){return kn.current.useRef(n)};ot.useState=function(n){return kn.current.useState(n)};ot.useSyncExternalStore=function(n,e,t){return kn.current.useSyncExternalStore(n,e,t)};ot.useTransition=function(){return kn.current.useTransition()};ot.version="18.3.1";Fv.exports=ot;var Pa=Fv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yS=Pa,SS=Symbol.for("react.element"),MS=Symbol.for("react.fragment"),wS=Object.prototype.hasOwnProperty,ES=yS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,TS={key:!0,ref:!0,__self:!0,__source:!0};function Xv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)wS.call(e,i)&&!TS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:SS,type:n,key:s,ref:o,props:r,_owner:ES.current}}Vc.Fragment=MS;Vc.jsx=Xv;Vc.jsxs=Xv;Uv.exports=Vc;var Yv=Uv.exports;const Fu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},AS="arcade-sdk",bS="arcade-host",qv=2,Eh=/^[a-z][a-z0-9-]{1,23}$/,$v=4096;let Ou={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Fu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Qm=!1,Th=new Set,Ah="",bh=null,La=!1,Rh=null,ya=!1,ku="",Sa=null;function _s(n){window.parent!==window&&window.parent.postMessage({ns:AS,v:qv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==bS||e.v!==qv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Th=new Set(e.owned.filter(t=>typeof t=="string"&&Eh.test(t))),typeof e.saved=="string"&&e.saved.length<=$v&&(Ah=e.saved),ya=e.store===!0,ku=typeof e.coin=="string"&&Eh.test(e.coin)?e.coin:"",Sa==null||Sa(),Sa=null):e.type==="continue"&&La&&bh?(La=!1,bh()):e.type==="pause"&&Rh&&Rh())});function RS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Sa=()=>{window.clearTimeout(t),e()},_s({type:"hello"})})}const gn={ready(){Qm||(Qm=!0,_s({type:"ready"}))},gameplayStart(){La=!1,_s({type:"gameplayStart"})},gameOver(n,e){La=!e,_s({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Ou=n},owns(n){return Th.has(n)},setOwnedForPreview(n){Th=new Set(n.filter(e=>Eh.test(e)))},onContinue(n){bh=n},onPause(n){Rh=n},hasStore(){return ya},hasContinue(){return ya&&ku!==""},openStore(){ya&&_s({type:"store"})},offerContinue(){ya&&ku&&La&&_s({type:"store",item:ku})},loadSaved(){return Ah},save(n){n.length>$v||(Ah=n,_s({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Ou,stats:{...Ou.stats},camera:[...Ou.camera]}),writable:!1,configurable:!1});var Kv={exports:{}},ai={},Zv={exports:{}},Jv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(H,O){var Y=H.length;H.push(O);e:for(;0<Y;){var K=Y-1>>>1,$=H[K];if(0<r($,O))H[K]=O,H[Y]=$,Y=K;else break e}}function t(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var O=H[0],Y=H.pop();if(Y!==O){H[0]=Y;e:for(var K=0,$=H.length,xe=$>>>1;K<xe;){var W=2*(K+1)-1,le=H[W],Se=W+1,ue=H[Se];if(0>r(le,Y))Se<$&&0>r(ue,le)?(H[K]=ue,H[Se]=Y,K=Se):(H[K]=le,H[W]=Y,K=W);else if(Se<$&&0>r(ue,Y))H[K]=ue,H[Se]=Y,K=Se;else break e}}return O}function r(H,O){var Y=H.sortIndex-O.sortIndex;return Y!==0?Y:H.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,m=!1,_=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(H){for(var O=t(u);O!==null;){if(O.callback===null)i(u);else if(O.startTime<=H)i(u),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(u)}}function S(H){if(_=!1,y(H),!m)if(t(l)!==null)m=!0,Z(A);else{var O=t(u);O!==null&&G(S,O.startTime-H)}}function A(H,O){m=!1,_&&(_=!1,d(M),M=-1),p=!0;var Y=f;try{for(y(O),h=t(l);h!==null&&(!(h.expirationTime>O)||H&&!R());){var K=h.callback;if(typeof K=="function"){h.callback=null,f=h.priorityLevel;var $=K(h.expirationTime<=O);O=n.unstable_now(),typeof $=="function"?h.callback=$:h===t(l)&&i(l),y(O)}else i(l);h=t(l)}if(h!==null)var xe=!0;else{var W=t(u);W!==null&&G(S,W.startTime-O),xe=!1}return xe}finally{h=null,f=Y,p=!1}}var T=!1,x=null,M=-1,D=5,P=-1;function R(){return!(n.unstable_now()-P<D)}function I(){if(x!==null){var H=n.unstable_now();P=H;var O=!0;try{O=x(!0,H)}finally{O?z():(T=!1,x=null)}}else T=!1}var z;if(typeof g=="function")z=function(){g(I)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,F=C.port2;C.port1.onmessage=I,z=function(){F.postMessage(null)}}else z=function(){v(I,0)};function Z(H){x=H,T||(T=!0,z())}function G(H,O){M=v(function(){H(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(H){H.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,Z(A))},n.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<H?Math.floor(1e3/H):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(H){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var Y=f;f=O;try{return H()}finally{f=Y}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(H,O){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var Y=f;f=H;try{return O()}finally{f=Y}},n.unstable_scheduleCallback=function(H,O,Y){var K=n.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?K+Y:K):Y=K,H){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=Y+$,H={id:c++,callback:O,priorityLevel:H,startTime:Y,expirationTime:$,sortIndex:-1},Y>K?(H.sortIndex=Y,e(u,H),t(l)===null&&H===t(u)&&(_?(d(M),M=-1):_=!0,G(S,Y-K))):(H.sortIndex=$,e(l,H),m||p||(m=!0,Z(A))),H},n.unstable_shouldYield=R,n.unstable_wrapCallback=function(H){var O=f;return function(){var Y=f;f=O;try{return H.apply(this,arguments)}finally{f=Y}}}})(Jv);Zv.exports=Jv;var CS=Zv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var PS=Pa,oi=CS;function Te(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Qv=new Set,Ya={};function ks(n,e){Ro(n,e),Ro(n+"Capture",e)}function Ro(n,e){for(Ya[n]=e,n=0;n<e.length;n++)Qv.add(e[n])}var Er=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ch=Object.prototype.hasOwnProperty,LS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,jm={},e0={};function IS(n){return Ch.call(e0,n)?!0:Ch.call(jm,n)?!1:LS.test(n)?e0[n]=!0:(jm[n]=!0,!1)}function NS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function DS(n,e,t,i){if(e===null||typeof e>"u"||NS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var dn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){dn[n]=new Bn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];dn[e]=new Bn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){dn[n]=new Bn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){dn[n]=new Bn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){dn[n]=new Bn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){dn[n]=new Bn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){dn[n]=new Bn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){dn[n]=new Bn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){dn[n]=new Bn(n,5,!1,n.toLowerCase(),null,!1,!1)});var yp=/[\-:]([a-z])/g;function Sp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(yp,Sp);dn[e]=new Bn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(yp,Sp);dn[e]=new Bn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(yp,Sp);dn[e]=new Bn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){dn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!1,!1)});dn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){dn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Mp(n,e,t,i){var r=dn.hasOwnProperty(e)?dn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(DS(e,t,r,i)&&(t=null),i||r===null?IS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Rr=PS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Il=Symbol.for("react.element"),oo=Symbol.for("react.portal"),ao=Symbol.for("react.fragment"),wp=Symbol.for("react.strict_mode"),Ph=Symbol.for("react.profiler"),jv=Symbol.for("react.provider"),e_=Symbol.for("react.context"),Ep=Symbol.for("react.forward_ref"),Lh=Symbol.for("react.suspense"),Ih=Symbol.for("react.suspense_list"),Tp=Symbol.for("react.memo"),Or=Symbol.for("react.lazy"),t_=Symbol.for("react.offscreen"),t0=Symbol.iterator;function Zo(n){return n===null||typeof n!="object"?null:(n=t0&&n[t0]||n["@@iterator"],typeof n=="function"?n:null)}var Ft=Object.assign,pf;function Ma(n){if(pf===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);pf=e&&e[1]||""}return`
`+pf+n}var mf=!1;function gf(n,e){if(!n||mf)return"";mf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{mf=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ma(n):""}function US(n){switch(n.tag){case 5:return Ma(n.type);case 16:return Ma("Lazy");case 13:return Ma("Suspense");case 19:return Ma("SuspenseList");case 0:case 2:case 15:return n=gf(n.type,!1),n;case 11:return n=gf(n.type.render,!1),n;case 1:return n=gf(n.type,!0),n;default:return""}}function Nh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ao:return"Fragment";case oo:return"Portal";case Ph:return"Profiler";case wp:return"StrictMode";case Lh:return"Suspense";case Ih:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case e_:return(n.displayName||"Context")+".Consumer";case jv:return(n._context.displayName||"Context")+".Provider";case Ep:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Tp:return e=n.displayName||null,e!==null?e:Nh(n.type)||"Memo";case Or:e=n._payload,n=n._init;try{return Nh(n(e))}catch{}}return null}function FS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Nh(e);case 8:return e===wp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function rs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function n_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function OS(n){var e=n_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Nl(n){n._valueTracker||(n._valueTracker=OS(n))}function i_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=n_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function oc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Dh(n,e){var t=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function n0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=rs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function r_(n,e){e=e.checked,e!=null&&Mp(n,"checked",e,!1)}function Uh(n,e){r_(n,e);var t=rs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Fh(n,e.type,t):e.hasOwnProperty("defaultValue")&&Fh(n,e.type,rs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function i0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Fh(n,e,t){(e!=="number"||oc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var wa=Array.isArray;function yo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+rs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Oh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Te(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function r0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Te(92));if(wa(t)){if(1<t.length)throw Error(Te(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:rs(t)}}function s_(n,e){var t=rs(e.value),i=rs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function s0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function o_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?o_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Dl,a_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Dl=Dl||document.createElement("div"),Dl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Dl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function qa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ia={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kS=["Webkit","ms","Moz","O"];Object.keys(Ia).forEach(function(n){kS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ia[e]=Ia[n]})});function l_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ia.hasOwnProperty(n)&&Ia[n]?(""+e).trim():e+"px"}function u_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=l_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var BS=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Bh(n,e){if(e){if(BS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Te(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Te(62))}}function zh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gh=null;function Ap(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Hh=null,So=null,Mo=null;function o0(n){if(n=Al(n)){if(typeof Hh!="function")throw Error(Te(280));var e=n.stateNode;e&&(e=$c(e),Hh(n.stateNode,n.type,e))}}function c_(n){So?Mo?Mo.push(n):Mo=[n]:So=n}function f_(){if(So){var n=So,e=Mo;if(Mo=So=null,o0(n),e)for(n=0;n<e.length;n++)o0(e[n])}}function h_(n,e){return n(e)}function d_(){}var vf=!1;function p_(n,e,t){if(vf)return n(e,t);vf=!0;try{return h_(n,e,t)}finally{vf=!1,(So!==null||Mo!==null)&&(d_(),f_())}}function $a(n,e){var t=n.stateNode;if(t===null)return null;var i=$c(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Te(231,e,typeof t));return t}var Vh=!1;if(Er)try{var Jo={};Object.defineProperty(Jo,"passive",{get:function(){Vh=!0}}),window.addEventListener("test",Jo,Jo),window.removeEventListener("test",Jo,Jo)}catch{Vh=!1}function zS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Na=!1,ac=null,lc=!1,Wh=null,GS={onError:function(n){Na=!0,ac=n}};function HS(n,e,t,i,r,s,o,a,l){Na=!1,ac=null,zS.apply(GS,arguments)}function VS(n,e,t,i,r,s,o,a,l){if(HS.apply(this,arguments),Na){if(Na){var u=ac;Na=!1,ac=null}else throw Error(Te(198));lc||(lc=!0,Wh=u)}}function Bs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function m_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function a0(n){if(Bs(n)!==n)throw Error(Te(188))}function WS(n){var e=n.alternate;if(!e){if(e=Bs(n),e===null)throw Error(Te(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return a0(r),n;if(s===i)return a0(r),e;s=s.sibling}throw Error(Te(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Te(189))}}if(t.alternate!==i)throw Error(Te(190))}if(t.tag!==3)throw Error(Te(188));return t.stateNode.current===t?n:e}function g_(n){return n=WS(n),n!==null?v_(n):null}function v_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=v_(n);if(e!==null)return e;n=n.sibling}return null}var __=oi.unstable_scheduleCallback,l0=oi.unstable_cancelCallback,XS=oi.unstable_shouldYield,YS=oi.unstable_requestPaint,Bt=oi.unstable_now,qS=oi.unstable_getCurrentPriorityLevel,bp=oi.unstable_ImmediatePriority,x_=oi.unstable_UserBlockingPriority,uc=oi.unstable_NormalPriority,$S=oi.unstable_LowPriority,y_=oi.unstable_IdlePriority,Wc=null,Ji=null;function KS(n){if(Ji&&typeof Ji.onCommitFiberRoot=="function")try{Ji.onCommitFiberRoot(Wc,n,void 0,(n.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:QS,ZS=Math.log,JS=Math.LN2;function QS(n){return n>>>=0,n===0?32:31-(ZS(n)/JS|0)|0}var Ul=64,Fl=4194304;function Ea(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function cc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ea(a):(s&=o,s!==0&&(i=Ea(s)))}else o=t&~r,o!==0?i=Ea(o):s!==0&&(i=Ea(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ui(e),r=1<<t,i|=n[t],e&=~r;return i}function jS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ui(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=jS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Xh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function S_(){var n=Ul;return Ul<<=1,!(Ul&4194240)&&(Ul=64),n}function _f(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function El(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ui(e),n[e]=t}function tM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ui(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Rp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ui(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var _t=0;function M_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var w_,Cp,E_,T_,A_,Yh=!1,Ol=[],Kr=null,Zr=null,Jr=null,Ka=new Map,Za=new Map,Hr=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function u0(n,e){switch(n){case"focusin":case"focusout":Kr=null;break;case"dragenter":case"dragleave":Zr=null;break;case"mouseover":case"mouseout":Jr=null;break;case"pointerover":case"pointerout":Ka.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Za.delete(e.pointerId)}}function Qo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Al(e),e!==null&&Cp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function iM(n,e,t,i,r){switch(e){case"focusin":return Kr=Qo(Kr,n,e,t,i,r),!0;case"dragenter":return Zr=Qo(Zr,n,e,t,i,r),!0;case"mouseover":return Jr=Qo(Jr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ka.set(s,Qo(Ka.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Za.set(s,Qo(Za.get(s)||null,n,e,t,i,r)),!0}return!1}function b_(n){var e=Ms(n.target);if(e!==null){var t=Bs(e);if(t!==null){if(e=t.tag,e===13){if(e=m_(t),e!==null){n.blockedOn=e,A_(n.priority,function(){E_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Bu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=qh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Gh=i,t.target.dispatchEvent(i),Gh=null}else return e=Al(t),e!==null&&Cp(e),n.blockedOn=t,!1;e.shift()}return!0}function c0(n,e,t){Bu(n)&&t.delete(e)}function rM(){Yh=!1,Kr!==null&&Bu(Kr)&&(Kr=null),Zr!==null&&Bu(Zr)&&(Zr=null),Jr!==null&&Bu(Jr)&&(Jr=null),Ka.forEach(c0),Za.forEach(c0)}function jo(n,e){n.blockedOn===e&&(n.blockedOn=null,Yh||(Yh=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,rM)))}function Ja(n){function e(r){return jo(r,n)}if(0<Ol.length){jo(Ol[0],n);for(var t=1;t<Ol.length;t++){var i=Ol[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Kr!==null&&jo(Kr,n),Zr!==null&&jo(Zr,n),Jr!==null&&jo(Jr,n),Ka.forEach(e),Za.forEach(e),t=0;t<Hr.length;t++)i=Hr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Hr.length&&(t=Hr[0],t.blockedOn===null);)b_(t),t.blockedOn===null&&Hr.shift()}var wo=Rr.ReactCurrentBatchConfig,fc=!0;function sM(n,e,t,i){var r=_t,s=wo.transition;wo.transition=null;try{_t=1,Pp(n,e,t,i)}finally{_t=r,wo.transition=s}}function oM(n,e,t,i){var r=_t,s=wo.transition;wo.transition=null;try{_t=4,Pp(n,e,t,i)}finally{_t=r,wo.transition=s}}function Pp(n,e,t,i){if(fc){var r=qh(n,e,t,i);if(r===null)Rf(n,e,i,hc,t),u0(n,i);else if(iM(r,n,e,t,i))i.stopPropagation();else if(u0(n,i),e&4&&-1<nM.indexOf(n)){for(;r!==null;){var s=Al(r);if(s!==null&&w_(s),s=qh(n,e,t,i),s===null&&Rf(n,e,i,hc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Rf(n,e,i,null,t)}}var hc=null;function qh(n,e,t,i){if(hc=null,n=Ap(i),n=Ms(n),n!==null)if(e=Bs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=m_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return hc=n,null}function R_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qS()){case bp:return 1;case x_:return 4;case uc:case $S:return 16;case y_:return 536870912;default:return 16}default:return 16}}var Xr=null,Lp=null,zu=null;function C_(){if(zu)return zu;var n,e=Lp,t=e.length,i,r="value"in Xr?Xr.value:Xr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return zu=r.slice(n,1<i?1-i:void 0)}function Gu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function kl(){return!0}function f0(){return!1}function li(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?kl:f0,this.isPropagationStopped=f0,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),e}var Wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ip=li(Wo),Tl=Ft({},Wo,{view:0,detail:0}),aM=li(Tl),xf,yf,ea,Xc=Ft({},Tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Np,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ea&&(ea&&n.type==="mousemove"?(xf=n.screenX-ea.screenX,yf=n.screenY-ea.screenY):yf=xf=0,ea=n),xf)},movementY:function(n){return"movementY"in n?n.movementY:yf}}),h0=li(Xc),lM=Ft({},Xc,{dataTransfer:0}),uM=li(lM),cM=Ft({},Tl,{relatedTarget:0}),Sf=li(cM),fM=Ft({},Wo,{animationName:0,elapsedTime:0,pseudoElement:0}),hM=li(fM),dM=Ft({},Wo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),pM=li(dM),mM=Ft({},Wo,{data:0}),d0=li(mM),gM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_M={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=_M[n])?!!e[n]:!1}function Np(){return xM}var yM=Ft({},Tl,{key:function(n){if(n.key){var e=gM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Gu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?vM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Np,charCode:function(n){return n.type==="keypress"?Gu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Gu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),SM=li(yM),MM=Ft({},Xc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),p0=li(MM),wM=Ft({},Tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Np}),EM=li(wM),TM=Ft({},Wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),AM=li(TM),bM=Ft({},Xc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),RM=li(bM),CM=[9,13,27,32],Dp=Er&&"CompositionEvent"in window,Da=null;Er&&"documentMode"in document&&(Da=document.documentMode);var PM=Er&&"TextEvent"in window&&!Da,P_=Er&&(!Dp||Da&&8<Da&&11>=Da),m0=" ",g0=!1;function L_(n,e){switch(n){case"keyup":return CM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function I_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var lo=!1;function LM(n,e){switch(n){case"compositionend":return I_(e);case"keypress":return e.which!==32?null:(g0=!0,m0);case"textInput":return n=e.data,n===m0&&g0?null:n;default:return null}}function IM(n,e){if(lo)return n==="compositionend"||!Dp&&L_(n,e)?(n=C_(),zu=Lp=Xr=null,lo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return P_&&e.locale!=="ko"?null:e.data;default:return null}}var NM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function v0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!NM[n.type]:e==="textarea"}function N_(n,e,t,i){c_(i),e=dc(e,"onChange"),0<e.length&&(t=new Ip("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ua=null,Qa=null;function DM(n){W_(n,0)}function Yc(n){var e=fo(n);if(i_(e))return n}function UM(n,e){if(n==="change")return e}var D_=!1;if(Er){var Mf;if(Er){var wf="oninput"in document;if(!wf){var _0=document.createElement("div");_0.setAttribute("oninput","return;"),wf=typeof _0.oninput=="function"}Mf=wf}else Mf=!1;D_=Mf&&(!document.documentMode||9<document.documentMode)}function x0(){Ua&&(Ua.detachEvent("onpropertychange",U_),Qa=Ua=null)}function U_(n){if(n.propertyName==="value"&&Yc(Qa)){var e=[];N_(e,Qa,n,Ap(n)),p_(DM,e)}}function FM(n,e,t){n==="focusin"?(x0(),Ua=e,Qa=t,Ua.attachEvent("onpropertychange",U_)):n==="focusout"&&x0()}function OM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Yc(Qa)}function kM(n,e){if(n==="click")return Yc(e)}function BM(n,e){if(n==="input"||n==="change")return Yc(e)}function zM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Oi=typeof Object.is=="function"?Object.is:zM;function ja(n,e){if(Oi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Ch.call(e,r)||!Oi(n[r],e[r]))return!1}return!0}function y0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function S0(n,e){var t=y0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=y0(t)}}function F_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?F_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function O_(){for(var n=window,e=oc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=oc(n.document)}return e}function Up(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function GM(n){var e=O_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&F_(t.ownerDocument.documentElement,t)){if(i!==null&&Up(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=S0(t,s);var o=S0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var HM=Er&&"documentMode"in document&&11>=document.documentMode,uo=null,$h=null,Fa=null,Kh=!1;function M0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Kh||uo==null||uo!==oc(i)||(i=uo,"selectionStart"in i&&Up(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Fa&&ja(Fa,i)||(Fa=i,i=dc($h,"onSelect"),0<i.length&&(e=new Ip("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=uo)))}function Bl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var co={animationend:Bl("Animation","AnimationEnd"),animationiteration:Bl("Animation","AnimationIteration"),animationstart:Bl("Animation","AnimationStart"),transitionend:Bl("Transition","TransitionEnd")},Ef={},k_={};Er&&(k_=document.createElement("div").style,"AnimationEvent"in window||(delete co.animationend.animation,delete co.animationiteration.animation,delete co.animationstart.animation),"TransitionEvent"in window||delete co.transitionend.transition);function qc(n){if(Ef[n])return Ef[n];if(!co[n])return n;var e=co[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in k_)return Ef[n]=e[t];return n}var B_=qc("animationend"),z_=qc("animationiteration"),G_=qc("animationstart"),H_=qc("transitionend"),V_=new Map,w0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function as(n,e){V_.set(n,e),ks(e,[n])}for(var Tf=0;Tf<w0.length;Tf++){var Af=w0[Tf],VM=Af.toLowerCase(),WM=Af[0].toUpperCase()+Af.slice(1);as(VM,"on"+WM)}as(B_,"onAnimationEnd");as(z_,"onAnimationIteration");as(G_,"onAnimationStart");as("dblclick","onDoubleClick");as("focusin","onFocus");as("focusout","onBlur");as(H_,"onTransitionEnd");Ro("onMouseEnter",["mouseout","mouseover"]);Ro("onMouseLeave",["mouseout","mouseover"]);Ro("onPointerEnter",["pointerout","pointerover"]);Ro("onPointerLeave",["pointerout","pointerover"]);ks("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ks("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ks("onBeforeInput",["compositionend","keypress","textInput","paste"]);ks("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ks("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ks("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),XM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function E0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,VS(i,e,void 0,n),n.currentTarget=null}function W_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;E0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;E0(r,a,u),s=l}}}if(lc)throw n=Wh,lc=!1,Wh=null,n}function At(n,e){var t=e[ed];t===void 0&&(t=e[ed]=new Set);var i=n+"__bubble";t.has(i)||(X_(e,n,2,!1),t.add(i))}function bf(n,e,t){var i=0;e&&(i|=4),X_(t,n,i,e)}var zl="_reactListening"+Math.random().toString(36).slice(2);function el(n){if(!n[zl]){n[zl]=!0,Qv.forEach(function(t){t!=="selectionchange"&&(XM.has(t)||bf(t,!1,n),bf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[zl]||(e[zl]=!0,bf("selectionchange",!1,e))}}function X_(n,e,t,i){switch(R_(e)){case 1:var r=sM;break;case 4:r=oM;break;default:r=Pp}t=r.bind(null,e,t,n),r=void 0,!Vh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Rf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ms(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}p_(function(){var u=s,c=Ap(t),h=[];e:{var f=V_.get(n);if(f!==void 0){var p=Ip,m=n;switch(n){case"keypress":if(Gu(t)===0)break e;case"keydown":case"keyup":p=SM;break;case"focusin":m="focus",p=Sf;break;case"focusout":m="blur",p=Sf;break;case"beforeblur":case"afterblur":p=Sf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=h0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=uM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=EM;break;case B_:case z_:case G_:p=hM;break;case H_:p=AM;break;case"scroll":p=aM;break;case"wheel":p=RM;break;case"copy":case"cut":case"paste":p=pM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=p0}var _=(e&4)!==0,v=!_&&n==="scroll",d=_?f!==null?f+"Capture":null:f;_=[];for(var g=u,y;g!==null;){y=g;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,d!==null&&(S=$a(g,d),S!=null&&_.push(tl(g,S,y)))),v)break;g=g.return}0<_.length&&(f=new p(f,m,null,t,c),h.push({event:f,listeners:_}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Gh&&(m=t.relatedTarget||t.fromElement)&&(Ms(m)||m[Tr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?Ms(m):null,m!==null&&(v=Bs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(_=h0,S="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(_=p0,S="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?f:fo(p),y=m==null?f:fo(m),f=new _(S,g+"leave",p,t,c),f.target=v,f.relatedTarget=y,S=null,Ms(c)===u&&(_=new _(d,g+"enter",m,t,c),_.target=y,_.relatedTarget=v,S=_),v=S,p&&m)t:{for(_=p,d=m,g=0,y=_;y;y=Gs(y))g++;for(y=0,S=d;S;S=Gs(S))y++;for(;0<g-y;)_=Gs(_),g--;for(;0<y-g;)d=Gs(d),y--;for(;g--;){if(_===d||d!==null&&_===d.alternate)break t;_=Gs(_),d=Gs(d)}_=null}else _=null;p!==null&&T0(h,f,p,_,!1),m!==null&&v!==null&&T0(h,v,m,_,!0)}}e:{if(f=u?fo(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var A=UM;else if(v0(f))if(D_)A=BM;else{A=OM;var T=FM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(A=kM);if(A&&(A=A(n,u))){N_(h,A,t,c);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&Fh(f,"number",f.value)}switch(T=u?fo(u):window,n){case"focusin":(v0(T)||T.contentEditable==="true")&&(uo=T,$h=u,Fa=null);break;case"focusout":Fa=$h=uo=null;break;case"mousedown":Kh=!0;break;case"contextmenu":case"mouseup":case"dragend":Kh=!1,M0(h,t,c);break;case"selectionchange":if(HM)break;case"keydown":case"keyup":M0(h,t,c)}var x;if(Dp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else lo?L_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(P_&&t.locale!=="ko"&&(lo||M!=="onCompositionStart"?M==="onCompositionEnd"&&lo&&(x=C_()):(Xr=c,Lp="value"in Xr?Xr.value:Xr.textContent,lo=!0)),T=dc(u,M),0<T.length&&(M=new d0(M,n,null,t,c),h.push({event:M,listeners:T}),x?M.data=x:(x=I_(t),x!==null&&(M.data=x)))),(x=PM?LM(n,t):IM(n,t))&&(u=dc(u,"onBeforeInput"),0<u.length&&(c=new d0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=x))}W_(h,e)})}function tl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function dc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=$a(n,t),s!=null&&i.unshift(tl(n,s,r)),s=$a(n,e),s!=null&&i.push(tl(n,s,r))),n=n.return}return i}function Gs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function T0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=$a(t,s),l!=null&&o.unshift(tl(t,l,a))):r||(l=$a(t,s),l!=null&&o.push(tl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var YM=/\r\n?/g,qM=/\u0000|\uFFFD/g;function A0(n){return(typeof n=="string"?n:""+n).replace(YM,`
`).replace(qM,"")}function Gl(n,e,t){if(e=A0(e),A0(n)!==e&&t)throw Error(Te(425))}function pc(){}var Zh=null,Jh=null;function Qh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var jh=typeof setTimeout=="function"?setTimeout:void 0,$M=typeof clearTimeout=="function"?clearTimeout:void 0,b0=typeof Promise=="function"?Promise:void 0,KM=typeof queueMicrotask=="function"?queueMicrotask:typeof b0<"u"?function(n){return b0.resolve(null).then(n).catch(ZM)}:jh;function ZM(n){setTimeout(function(){throw n})}function Cf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ja(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ja(e)}function Qr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function R0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Xo=Math.random().toString(36).slice(2),$i="__reactFiber$"+Xo,nl="__reactProps$"+Xo,Tr="__reactContainer$"+Xo,ed="__reactEvents$"+Xo,JM="__reactListeners$"+Xo,QM="__reactHandles$"+Xo;function Ms(n){var e=n[$i];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Tr]||t[$i]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=R0(n);n!==null;){if(t=n[$i])return t;n=R0(n)}return e}n=t,t=n.parentNode}return null}function Al(n){return n=n[$i]||n[Tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function fo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Te(33))}function $c(n){return n[nl]||null}var td=[],ho=-1;function ls(n){return{current:n}}function bt(n){0>ho||(n.current=td[ho],td[ho]=null,ho--)}function Et(n,e){ho++,td[ho]=n.current,n.current=e}var ss={},An=ls(ss),Wn=ls(!1),Ps=ss;function Co(n,e){var t=n.type.contextTypes;if(!t)return ss;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(n){return n=n.childContextTypes,n!=null}function mc(){bt(Wn),bt(An)}function C0(n,e,t){if(An.current!==ss)throw Error(Te(168));Et(An,e),Et(Wn,t)}function Y_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Te(108,FS(n)||"Unknown",r));return Ft({},t,i)}function gc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ss,Ps=An.current,Et(An,n),Et(Wn,Wn.current),!0}function P0(n,e,t){var i=n.stateNode;if(!i)throw Error(Te(169));t?(n=Y_(n,e,Ps),i.__reactInternalMemoizedMergedChildContext=n,bt(Wn),bt(An),Et(An,n)):bt(Wn),Et(Wn,t)}var pr=null,Kc=!1,Pf=!1;function q_(n){pr===null?pr=[n]:pr.push(n)}function jM(n){Kc=!0,q_(n)}function us(){if(!Pf&&pr!==null){Pf=!0;var n=0,e=_t;try{var t=pr;for(_t=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}pr=null,Kc=!1}catch(r){throw pr!==null&&(pr=pr.slice(n+1)),__(bp,us),r}finally{_t=e,Pf=!1}}return null}var po=[],mo=0,vc=null,_c=0,di=[],pi=0,Ls=null,gr=1,vr="";function xs(n,e){po[mo++]=_c,po[mo++]=vc,vc=n,_c=e}function $_(n,e,t){di[pi++]=gr,di[pi++]=vr,di[pi++]=Ls,Ls=n;var i=gr;n=vr;var r=32-Ui(i)-1;i&=~(1<<r),t+=1;var s=32-Ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,gr=1<<32-Ui(e)+r|t<<r|i,vr=s+n}else gr=1<<s|t<<r|i,vr=n}function Fp(n){n.return!==null&&(xs(n,1),$_(n,1,0))}function Op(n){for(;n===vc;)vc=po[--mo],po[mo]=null,_c=po[--mo],po[mo]=null;for(;n===Ls;)Ls=di[--pi],di[pi]=null,vr=di[--pi],di[pi]=null,gr=di[--pi],di[pi]=null}var si=null,ri=null,Pt=!1,Pi=null;function K_(n,e){var t=gi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function L0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,si=n,ri=Qr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,si=n,ri=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ls!==null?{id:gr,overflow:vr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=gi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,si=n,ri=null,!0):!1;default:return!1}}function nd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function id(n){if(Pt){var e=ri;if(e){var t=e;if(!L0(n,e)){if(nd(n))throw Error(Te(418));e=Qr(t.nextSibling);var i=si;e&&L0(n,e)?K_(i,t):(n.flags=n.flags&-4097|2,Pt=!1,si=n)}}else{if(nd(n))throw Error(Te(418));n.flags=n.flags&-4097|2,Pt=!1,si=n}}}function I0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;si=n}function Hl(n){if(n!==si)return!1;if(!Pt)return I0(n),Pt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Qh(n.type,n.memoizedProps)),e&&(e=ri)){if(nd(n))throw Z_(),Error(Te(418));for(;e;)K_(n,e),e=Qr(e.nextSibling)}if(I0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Te(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ri=Qr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ri=null}}else ri=si?Qr(n.stateNode.nextSibling):null;return!0}function Z_(){for(var n=ri;n;)n=Qr(n.nextSibling)}function Po(){ri=si=null,Pt=!1}function kp(n){Pi===null?Pi=[n]:Pi.push(n)}var e1=Rr.ReactCurrentBatchConfig;function ta(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Te(309));var i=t.stateNode}if(!i)throw Error(Te(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Te(284));if(!t._owner)throw Error(Te(290,n))}return n}function Vl(n,e){throw n=Object.prototype.toString.call(e),Error(Te(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function N0(n){var e=n._init;return e(n._payload)}function J_(n){function e(d,g){if(n){var y=d.deletions;y===null?(d.deletions=[g],d.flags|=16):y.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=ns(d,g),d.index=0,d.sibling=null,d}function s(d,g,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<g?(d.flags|=2,g):y):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,g,y,S){return g===null||g.tag!==6?(g=Of(y,d.mode,S),g.return=d,g):(g=r(g,y),g.return=d,g)}function l(d,g,y,S){var A=y.type;return A===ao?c(d,g,y.props.children,S,y.key):g!==null&&(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Or&&N0(A)===g.type)?(S=r(g,y.props),S.ref=ta(d,g,y),S.return=d,S):(S=$u(y.type,y.key,y.props,null,d.mode,S),S.ref=ta(d,g,y),S.return=d,S)}function u(d,g,y,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=kf(y,d.mode,S),g.return=d,g):(g=r(g,y.children||[]),g.return=d,g)}function c(d,g,y,S,A){return g===null||g.tag!==7?(g=bs(y,d.mode,S,A),g.return=d,g):(g=r(g,y),g.return=d,g)}function h(d,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Of(""+g,d.mode,y),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Il:return y=$u(g.type,g.key,g.props,null,d.mode,y),y.ref=ta(d,null,g),y.return=d,y;case oo:return g=kf(g,d.mode,y),g.return=d,g;case Or:var S=g._init;return h(d,S(g._payload),y)}if(wa(g)||Zo(g))return g=bs(g,d.mode,y,null),g.return=d,g;Vl(d,g)}return null}function f(d,g,y,S){var A=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return A!==null?null:a(d,g,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Il:return y.key===A?l(d,g,y,S):null;case oo:return y.key===A?u(d,g,y,S):null;case Or:return A=y._init,f(d,g,A(y._payload),S)}if(wa(y)||Zo(y))return A!==null?null:c(d,g,y,S,null);Vl(d,y)}return null}function p(d,g,y,S,A){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(y)||null,a(g,d,""+S,A);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Il:return d=d.get(S.key===null?y:S.key)||null,l(g,d,S,A);case oo:return d=d.get(S.key===null?y:S.key)||null,u(g,d,S,A);case Or:var T=S._init;return p(d,g,y,T(S._payload),A)}if(wa(S)||Zo(S))return d=d.get(y)||null,c(g,d,S,A,null);Vl(g,S)}return null}function m(d,g,y,S){for(var A=null,T=null,x=g,M=g=0,D=null;x!==null&&M<y.length;M++){x.index>M?(D=x,x=null):D=x.sibling;var P=f(d,x,y[M],S);if(P===null){x===null&&(x=D);break}n&&x&&P.alternate===null&&e(d,x),g=s(P,g,M),T===null?A=P:T.sibling=P,T=P,x=D}if(M===y.length)return t(d,x),Pt&&xs(d,M),A;if(x===null){for(;M<y.length;M++)x=h(d,y[M],S),x!==null&&(g=s(x,g,M),T===null?A=x:T.sibling=x,T=x);return Pt&&xs(d,M),A}for(x=i(d,x);M<y.length;M++)D=p(x,d,M,y[M],S),D!==null&&(n&&D.alternate!==null&&x.delete(D.key===null?M:D.key),g=s(D,g,M),T===null?A=D:T.sibling=D,T=D);return n&&x.forEach(function(R){return e(d,R)}),Pt&&xs(d,M),A}function _(d,g,y,S){var A=Zo(y);if(typeof A!="function")throw Error(Te(150));if(y=A.call(y),y==null)throw Error(Te(151));for(var T=A=null,x=g,M=g=0,D=null,P=y.next();x!==null&&!P.done;M++,P=y.next()){x.index>M?(D=x,x=null):D=x.sibling;var R=f(d,x,P.value,S);if(R===null){x===null&&(x=D);break}n&&x&&R.alternate===null&&e(d,x),g=s(R,g,M),T===null?A=R:T.sibling=R,T=R,x=D}if(P.done)return t(d,x),Pt&&xs(d,M),A;if(x===null){for(;!P.done;M++,P=y.next())P=h(d,P.value,S),P!==null&&(g=s(P,g,M),T===null?A=P:T.sibling=P,T=P);return Pt&&xs(d,M),A}for(x=i(d,x);!P.done;M++,P=y.next())P=p(x,d,M,P.value,S),P!==null&&(n&&P.alternate!==null&&x.delete(P.key===null?M:P.key),g=s(P,g,M),T===null?A=P:T.sibling=P,T=P);return n&&x.forEach(function(I){return e(d,I)}),Pt&&xs(d,M),A}function v(d,g,y,S){if(typeof y=="object"&&y!==null&&y.type===ao&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Il:e:{for(var A=y.key,T=g;T!==null;){if(T.key===A){if(A=y.type,A===ao){if(T.tag===7){t(d,T.sibling),g=r(T,y.props.children),g.return=d,d=g;break e}}else if(T.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Or&&N0(A)===T.type){t(d,T.sibling),g=r(T,y.props),g.ref=ta(d,T,y),g.return=d,d=g;break e}t(d,T);break}else e(d,T);T=T.sibling}y.type===ao?(g=bs(y.props.children,d.mode,S,y.key),g.return=d,d=g):(S=$u(y.type,y.key,y.props,null,d.mode,S),S.ref=ta(d,g,y),S.return=d,d=S)}return o(d);case oo:e:{for(T=y.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(d,g.sibling),g=r(g,y.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=kf(y,d.mode,S),g.return=d,d=g}return o(d);case Or:return T=y._init,v(d,g,T(y._payload),S)}if(wa(y))return m(d,g,y,S);if(Zo(y))return _(d,g,y,S);Vl(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,y),g.return=d,d=g):(t(d,g),g=Of(y,d.mode,S),g.return=d,d=g),o(d)):t(d,g)}return v}var Lo=J_(!0),Q_=J_(!1),xc=ls(null),yc=null,go=null,Bp=null;function zp(){Bp=go=yc=null}function Gp(n){var e=xc.current;bt(xc),n._currentValue=e}function rd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Eo(n,e){yc=n,Bp=go=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Hn=!0),n.firstContext=null)}function xi(n){var e=n._currentValue;if(Bp!==n)if(n={context:n,memoizedValue:e,next:null},go===null){if(yc===null)throw Error(Te(308));go=n,yc.dependencies={lanes:0,firstContext:n}}else go=go.next=n;return e}var ws=null;function Hp(n){ws===null?ws=[n]:ws.push(n)}function j_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Hp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ar(n,i)}function Ar(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var kr=!1;function Vp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ex(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function yr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function jr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ar(n,t)}return r=i.interleaved,r===null?(e.next=e,Hp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ar(n,t)}function Hu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Rp(n,t)}}function D0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Sc(n,e,t,i){var r=n.updateQueue;kr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,_=a;switch(f=e,p=t,_.tag){case 1:if(m=_.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=_.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=Ft({},h,f);break e;case 2:kr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ns|=o,n.lanes=o,n.memoizedState=h}}function U0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Te(191,r));r.call(i)}}}var bl={},Qi=ls(bl),il=ls(bl),rl=ls(bl);function Es(n){if(n===bl)throw Error(Te(174));return n}function Wp(n,e){switch(Et(rl,e),Et(il,n),Et(Qi,bl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=kh(e,n)}bt(Qi),Et(Qi,e)}function Io(){bt(Qi),bt(il),bt(rl)}function tx(n){Es(rl.current);var e=Es(Qi.current),t=kh(e,n.type);e!==t&&(Et(il,n),Et(Qi,t))}function Xp(n){il.current===n&&(bt(Qi),bt(il))}var It=ls(0);function Mc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Lf=[];function Yp(){for(var n=0;n<Lf.length;n++)Lf[n]._workInProgressVersionPrimary=null;Lf.length=0}var Vu=Rr.ReactCurrentDispatcher,If=Rr.ReactCurrentBatchConfig,Is=0,Ut=null,$t=null,tn=null,wc=!1,Oa=!1,sl=0,t1=0;function vn(){throw Error(Te(321))}function qp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Oi(n[t],e[t]))return!1;return!0}function $p(n,e,t,i,r,s){if(Is=s,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Vu.current=n===null||n.memoizedState===null?s1:o1,n=t(i,r),Oa){s=0;do{if(Oa=!1,sl=0,25<=s)throw Error(Te(301));s+=1,tn=$t=null,e.updateQueue=null,Vu.current=a1,n=t(i,r)}while(Oa)}if(Vu.current=Ec,e=$t!==null&&$t.next!==null,Is=0,tn=$t=Ut=null,wc=!1,e)throw Error(Te(300));return n}function Kp(){var n=sl!==0;return sl=0,n}function Wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Ut.memoizedState=tn=n:tn=tn.next=n,tn}function yi(){if($t===null){var n=Ut.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var e=tn===null?Ut.memoizedState:tn.next;if(e!==null)tn=e,$t=n;else{if(n===null)throw Error(Te(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},tn===null?Ut.memoizedState=tn=n:tn=tn.next=n}return tn}function ol(n,e){return typeof e=="function"?e(n):e}function Nf(n){var e=yi(),t=e.queue;if(t===null)throw Error(Te(311));t.lastRenderedReducer=n;var i=$t,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Is&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ut.lanes|=c,Ns|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Oi(i,e.memoizedState)||(Hn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ut.lanes|=s,Ns|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Df(n){var e=yi(),t=e.queue;if(t===null)throw Error(Te(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(Hn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function nx(){}function ix(n,e){var t=Ut,i=yi(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,Hn=!0),i=i.queue,Zp(ox.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||tn!==null&&tn.memoizedState.tag&1){if(t.flags|=2048,al(9,sx.bind(null,t,i,r,e),void 0,null),rn===null)throw Error(Te(349));Is&30||rx(t,e,r)}return r}function rx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function sx(n,e,t,i){e.value=t,e.getSnapshot=i,ax(e)&&lx(n)}function ox(n,e,t){return t(function(){ax(e)&&lx(n)})}function ax(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Oi(n,t)}catch{return!0}}function lx(n){var e=Ar(n,1);e!==null&&Fi(e,n,1,-1)}function F0(n){var e=Wi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ol,lastRenderedState:n},e.queue=n,n=n.dispatch=r1.bind(null,Ut,n),[e.memoizedState,n]}function al(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function ux(){return yi().memoizedState}function Wu(n,e,t,i){var r=Wi();Ut.flags|=n,r.memoizedState=al(1|e,t,void 0,i===void 0?null:i)}function Zc(n,e,t,i){var r=yi();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&qp(i,o.deps)){r.memoizedState=al(e,t,s,i);return}}Ut.flags|=n,r.memoizedState=al(1|e,t,s,i)}function O0(n,e){return Wu(8390656,8,n,e)}function Zp(n,e){return Zc(2048,8,n,e)}function cx(n,e){return Zc(4,2,n,e)}function fx(n,e){return Zc(4,4,n,e)}function hx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function dx(n,e,t){return t=t!=null?t.concat([n]):null,Zc(4,4,hx.bind(null,e,n),t)}function Jp(){}function px(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&qp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function mx(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&qp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function gx(n,e,t){return Is&21?(Oi(t,e)||(t=S_(),Ut.lanes|=t,Ns|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=t)}function n1(n,e){var t=_t;_t=t!==0&&4>t?t:4,n(!0);var i=If.transition;If.transition={};try{n(!1),e()}finally{_t=t,If.transition=i}}function vx(){return yi().memoizedState}function i1(n,e,t){var i=ts(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},_x(n))xx(e,t);else if(t=j_(n,e,t,i),t!==null){var r=Un();Fi(t,n,i,r),yx(t,e,i)}}function r1(n,e,t){var i=ts(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(_x(n))xx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var l=e.interleaved;l===null?(r.next=r,Hp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=j_(n,e,r,i),t!==null&&(r=Un(),Fi(t,n,i,r),yx(t,e,i))}}function _x(n){var e=n.alternate;return n===Ut||e!==null&&e===Ut}function xx(n,e){Oa=wc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function yx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Rp(n,t)}}var Ec={readContext:xi,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},s1={readContext:xi,useCallback:function(n,e){return Wi().memoizedState=[n,e===void 0?null:e],n},useContext:xi,useEffect:O0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Wu(4194308,4,hx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Wu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Wu(4,2,n,e)},useMemo:function(n,e){var t=Wi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Wi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=i1.bind(null,Ut,n),[i.memoizedState,n]},useRef:function(n){var e=Wi();return n={current:n},e.memoizedState=n},useState:F0,useDebugValue:Jp,useDeferredValue:function(n){return Wi().memoizedState=n},useTransition:function(){var n=F0(!1),e=n[0];return n=n1.bind(null,n[1]),Wi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ut,r=Wi();if(Pt){if(t===void 0)throw Error(Te(407));t=t()}else{if(t=e(),rn===null)throw Error(Te(349));Is&30||rx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,O0(ox.bind(null,i,s,n),[n]),i.flags|=2048,al(9,sx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Wi(),e=rn.identifierPrefix;if(Pt){var t=vr,i=gr;t=(i&~(1<<32-Ui(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=sl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=t1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},o1={readContext:xi,useCallback:px,useContext:xi,useEffect:Zp,useImperativeHandle:dx,useInsertionEffect:cx,useLayoutEffect:fx,useMemo:mx,useReducer:Nf,useRef:ux,useState:function(){return Nf(ol)},useDebugValue:Jp,useDeferredValue:function(n){var e=yi();return gx(e,$t.memoizedState,n)},useTransition:function(){var n=Nf(ol)[0],e=yi().memoizedState;return[n,e]},useMutableSource:nx,useSyncExternalStore:ix,useId:vx,unstable_isNewReconciler:!1},a1={readContext:xi,useCallback:px,useContext:xi,useEffect:Zp,useImperativeHandle:dx,useInsertionEffect:cx,useLayoutEffect:fx,useMemo:mx,useReducer:Df,useRef:ux,useState:function(){return Df(ol)},useDebugValue:Jp,useDeferredValue:function(n){var e=yi();return $t===null?e.memoizedState=n:gx(e,$t.memoizedState,n)},useTransition:function(){var n=Df(ol)[0],e=yi().memoizedState;return[n,e]},useMutableSource:nx,useSyncExternalStore:ix,useId:vx,unstable_isNewReconciler:!1};function Ri(n,e){if(n&&n.defaultProps){e=Ft({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function sd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ft({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Jc={isMounted:function(n){return(n=n._reactInternals)?Bs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Un(),r=ts(n),s=yr(i,r);s.payload=e,t!=null&&(s.callback=t),e=jr(n,s,r),e!==null&&(Fi(e,n,r,i),Hu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Un(),r=ts(n),s=yr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=jr(n,s,r),e!==null&&(Fi(e,n,r,i),Hu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Un(),i=ts(n),r=yr(t,i);r.tag=2,e!=null&&(r.callback=e),e=jr(n,r,i),e!==null&&(Fi(e,n,i,t),Hu(e,n,i))}};function k0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ja(t,i)||!ja(r,s):!0}function Sx(n,e,t){var i=!1,r=ss,s=e.contextType;return typeof s=="object"&&s!==null?s=xi(s):(r=Xn(e)?Ps:An.current,i=e.contextTypes,s=(i=i!=null)?Co(n,r):ss),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Jc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function B0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Jc.enqueueReplaceState(e,e.state,null)}function od(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Vp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=xi(s):(s=Xn(e)?Ps:An.current,r.context=Co(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(sd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Jc.enqueueReplaceState(r,r.state,null),Sc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function No(n,e){try{var t="",i=e;do t+=US(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Uf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function ad(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var l1=typeof WeakMap=="function"?WeakMap:Map;function Mx(n,e,t){t=yr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ac||(Ac=!0,vd=i),ad(n,e)},t}function wx(n,e,t){t=yr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){ad(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){ad(n,e),typeof i!="function"&&(es===null?es=new Set([this]):es.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function z0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new l1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=M1.bind(null,n,e,t),e.then(n,n))}function G0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function H0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=yr(-1,1),e.tag=2,jr(t,e,1))),t.lanes|=1),n)}var u1=Rr.ReactCurrentOwner,Hn=!1;function Nn(n,e,t,i){e.child=n===null?Q_(e,null,t,i):Lo(e,n.child,t,i)}function V0(n,e,t,i,r){t=t.render;var s=e.ref;return Eo(e,r),i=$p(n,e,t,i,s,r),t=Kp(),n!==null&&!Hn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,br(n,e,r)):(Pt&&t&&Fp(e),e.flags|=1,Nn(n,e,i,r),e.child)}function W0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!sm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Ex(n,e,s,i,r)):(n=$u(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:ja,t(o,i)&&n.ref===e.ref)return br(n,e,r)}return e.flags|=1,n=ns(s,i),n.ref=e.ref,n.return=e,e.child=n}function Ex(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ja(s,i)&&n.ref===e.ref)if(Hn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Hn=!0);else return e.lanes=n.lanes,br(n,e,r)}return ld(n,e,t,i,r)}function Tx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(_o,Qn),Qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Et(_o,Qn),Qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Et(_o,Qn),Qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Et(_o,Qn),Qn|=i;return Nn(n,e,r,t),e.child}function Ax(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ld(n,e,t,i,r){var s=Xn(t)?Ps:An.current;return s=Co(e,s),Eo(e,r),t=$p(n,e,t,i,s,r),i=Kp(),n!==null&&!Hn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,br(n,e,r)):(Pt&&i&&Fp(e),e.flags|=1,Nn(n,e,t,r),e.child)}function X0(n,e,t,i,r){if(Xn(t)){var s=!0;gc(e)}else s=!1;if(Eo(e,r),e.stateNode===null)Xu(n,e),Sx(e,t,i),od(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=xi(u):(u=Xn(t)?Ps:An.current,u=Co(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&B0(e,o,i,u),kr=!1;var f=e.memoizedState;o.state=f,Sc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Wn.current||kr?(typeof c=="function"&&(sd(e,t,c,i),l=e.memoizedState),(a=kr||k0(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,ex(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ri(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=xi(l):(l=Xn(t)?Ps:An.current,l=Co(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&B0(e,o,i,l),kr=!1,f=e.memoizedState,o.state=f,Sc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Wn.current||kr?(typeof p=="function"&&(sd(e,t,p,i),m=e.memoizedState),(u=kr||k0(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return ud(n,e,t,i,s,r)}function ud(n,e,t,i,r,s){Ax(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&P0(e,t,!1),br(n,e,s);i=e.stateNode,u1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Lo(e,n.child,null,s),e.child=Lo(e,null,a,s)):Nn(n,e,a,s),e.memoizedState=i.state,r&&P0(e,t,!0),e.child}function bx(n){var e=n.stateNode;e.pendingContext?C0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&C0(n,e.context,!1),Wp(n,e.containerInfo)}function Y0(n,e,t,i,r){return Po(),kp(r),e.flags|=256,Nn(n,e,t,i),e.child}var cd={dehydrated:null,treeContext:null,retryLane:0};function fd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Rx(n,e,t){var i=e.pendingProps,r=It.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Et(It,r&1),n===null)return id(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=ef(o,i,0,null),n=bs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=fd(t),e.memoizedState=cd,n):Qp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return c1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ns(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ns(a,s):(s=bs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?fd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=cd,i}return s=n.child,n=s.sibling,i=ns(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Qp(n,e){return e=ef({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Wl(n,e,t,i){return i!==null&&kp(i),Lo(e,n.child,null,t),n=Qp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function c1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Uf(Error(Te(422))),Wl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ef({mode:"visible",children:i.children},r,0,null),s=bs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Lo(e,n.child,null,o),e.child.memoizedState=fd(o),e.memoizedState=cd,s);if(!(e.mode&1))return Wl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Te(419)),i=Uf(s,i,void 0),Wl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Hn||a){if(i=rn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ar(n,r),Fi(i,n,r,-1))}return rm(),i=Uf(Error(Te(421))),Wl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=w1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ri=Qr(r.nextSibling),si=e,Pt=!0,Pi=null,n!==null&&(di[pi++]=gr,di[pi++]=vr,di[pi++]=Ls,gr=n.id,vr=n.overflow,Ls=e),e=Qp(e,i.children),e.flags|=4096,e)}function q0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),rd(n.return,e,t)}function Ff(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Cx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(n,e,i.children,t),i=It.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&q0(n,t,e);else if(n.tag===19)q0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Et(It,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Mc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Ff(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Mc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Ff(e,!0,t,null,s);break;case"together":Ff(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Xu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function br(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ns|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Te(153));if(e.child!==null){for(n=e.child,t=ns(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ns(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function f1(n,e,t){switch(e.tag){case 3:bx(e),Po();break;case 5:tx(e);break;case 1:Xn(e.type)&&gc(e);break;case 4:Wp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(xc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(It,It.current&1),e.flags|=128,null):t&e.child.childLanes?Rx(n,e,t):(Et(It,It.current&1),n=br(n,e,t),n!==null?n.sibling:null);Et(It,It.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Cx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(It,It.current),i)break;return null;case 22:case 23:return e.lanes=0,Tx(n,e,t)}return br(n,e,t)}var Px,hd,Lx,Ix;Px=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};hd=function(){};Lx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Es(Qi.current);var s=null;switch(t){case"input":r=Dh(n,r),i=Dh(n,i),s=[];break;case"select":r=Ft({},r,{value:void 0}),i=Ft({},i,{value:void 0}),s=[];break;case"textarea":r=Oh(n,r),i=Oh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=pc)}Bh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ya.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ya.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&At("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Ix=function(n,e,t,i){t!==i&&(e.flags|=4)};function na(n,e){if(!Pt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function _n(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function h1(n,e,t){var i=e.pendingProps;switch(Op(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(e),null;case 1:return Xn(e.type)&&mc(),_n(e),null;case 3:return i=e.stateNode,Io(),bt(Wn),bt(An),Yp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Hl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(yd(Pi),Pi=null))),hd(n,e),_n(e),null;case 5:Xp(e);var r=Es(rl.current);if(t=e.type,n!==null&&e.stateNode!=null)Lx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Te(166));return _n(e),null}if(n=Es(Qi.current),Hl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[$i]=e,i[nl]=s,n=(e.mode&1)!==0,t){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<Ta.length;r++)At(Ta[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":n0(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":r0(i,s),At("invalid",i)}Bh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Gl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Gl(i.textContent,a,n),r=["children",""+a]):Ya.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&At("scroll",i)}switch(t){case"input":Nl(i),i0(i,s,!0);break;case"textarea":Nl(i),s0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=pc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=o_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[$i]=e,n[nl]=i,Px(n,e,!1,!1),e.stateNode=n;e:{switch(o=zh(t,i),t){case"dialog":At("cancel",n),At("close",n),r=i;break;case"iframe":case"object":case"embed":At("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ta.length;r++)At(Ta[r],n);r=i;break;case"source":At("error",n),r=i;break;case"img":case"image":case"link":At("error",n),At("load",n),r=i;break;case"details":At("toggle",n),r=i;break;case"input":n0(n,i),r=Dh(n,i),At("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ft({},i,{value:void 0}),At("invalid",n);break;case"textarea":r0(n,i),r=Oh(n,i),At("invalid",n);break;default:r=i}Bh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?u_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&a_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&qa(n,l):typeof l=="number"&&qa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ya.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",n):l!=null&&Mp(n,s,l,o))}switch(t){case"input":Nl(n),i0(n,i,!1);break;case"textarea":Nl(n),s0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+rs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?yo(n,!!i.multiple,s,!1):i.defaultValue!=null&&yo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=pc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _n(e),null;case 6:if(n&&e.stateNode!=null)Ix(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Te(166));if(t=Es(rl.current),Es(Qi.current),Hl(e)){if(i=e.stateNode,t=e.memoizedProps,i[$i]=e,(s=i.nodeValue!==t)&&(n=si,n!==null))switch(n.tag){case 3:Gl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Gl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[$i]=e,e.stateNode=i}return _n(e),null;case 13:if(bt(It),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Pt&&ri!==null&&e.mode&1&&!(e.flags&128))Z_(),Po(),e.flags|=98560,s=!1;else if(s=Hl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Te(317));s[$i]=e}else Po(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_n(e),s=!1}else Pi!==null&&(yd(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||It.current&1?Zt===0&&(Zt=3):rm())),e.updateQueue!==null&&(e.flags|=4),_n(e),null);case 4:return Io(),hd(n,e),n===null&&el(e.stateNode.containerInfo),_n(e),null;case 10:return Gp(e.type._context),_n(e),null;case 17:return Xn(e.type)&&mc(),_n(e),null;case 19:if(bt(It),s=e.memoizedState,s===null)return _n(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)na(s,!1);else{if(Zt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Mc(n),o!==null){for(e.flags|=128,na(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Et(It,It.current&1|2),e.child}n=n.sibling}s.tail!==null&&Bt()>Do&&(e.flags|=128,i=!0,na(s,!1),e.lanes=4194304)}else{if(!i)if(n=Mc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),na(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Pt)return _n(e),null}else 2*Bt()-s.renderingStartTime>Do&&t!==1073741824&&(e.flags|=128,i=!0,na(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,t=It.current,Et(It,i?t&1|2:t&1),e):(_n(e),null);case 22:case 23:return im(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Qn&1073741824&&(_n(e),e.subtreeFlags&6&&(e.flags|=8192)):_n(e),null;case 24:return null;case 25:return null}throw Error(Te(156,e.tag))}function d1(n,e){switch(Op(e),e.tag){case 1:return Xn(e.type)&&mc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Io(),bt(Wn),bt(An),Yp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Xp(e),null;case 13:if(bt(It),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Te(340));Po()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return bt(It),null;case 4:return Io(),null;case 10:return Gp(e.type._context),null;case 22:case 23:return im(),null;case 24:return null;default:return null}}var Xl=!1,Mn=!1,p1=typeof WeakSet=="function"?WeakSet:Set,Be=null;function vo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ot(n,e,i)}else t.current=null}function dd(n,e,t){try{t()}catch(i){Ot(n,e,i)}}var $0=!1;function m1(n,e){if(Zh=fc,n=O_(),Up(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Jh={focusedElem:n,selectionRange:t},fc=!1,Be=e;Be!==null;)if(e=Be,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Be=n;else for(;Be!==null;){e=Be;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var _=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?_:Ri(e.type,_),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Te(163))}}catch(S){Ot(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}return m=$0,$0=!1,m}function ka(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&dd(e,t,s)}r=r.next}while(r!==i)}}function Qc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function pd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Nx(n){var e=n.alternate;e!==null&&(n.alternate=null,Nx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[$i],delete e[nl],delete e[ed],delete e[JM],delete e[QM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Dx(n){return n.tag===5||n.tag===3||n.tag===4}function K0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Dx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function md(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=pc));else if(i!==4&&(n=n.child,n!==null))for(md(n,e,t),n=n.sibling;n!==null;)md(n,e,t),n=n.sibling}function gd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(gd(n,e,t),n=n.sibling;n!==null;)gd(n,e,t),n=n.sibling}var ln=null,Ci=!1;function Pr(n,e,t){for(t=t.child;t!==null;)Ux(n,e,t),t=t.sibling}function Ux(n,e,t){if(Ji&&typeof Ji.onCommitFiberUnmount=="function")try{Ji.onCommitFiberUnmount(Wc,t)}catch{}switch(t.tag){case 5:Mn||vo(t,e);case 6:var i=ln,r=Ci;ln=null,Pr(n,e,t),ln=i,Ci=r,ln!==null&&(Ci?(n=ln,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):ln.removeChild(t.stateNode));break;case 18:ln!==null&&(Ci?(n=ln,t=t.stateNode,n.nodeType===8?Cf(n.parentNode,t):n.nodeType===1&&Cf(n,t),Ja(n)):Cf(ln,t.stateNode));break;case 4:i=ln,r=Ci,ln=t.stateNode.containerInfo,Ci=!0,Pr(n,e,t),ln=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&dd(t,e,o),r=r.next}while(r!==i)}Pr(n,e,t);break;case 1:if(!Mn&&(vo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ot(t,e,a)}Pr(n,e,t);break;case 21:Pr(n,e,t);break;case 22:t.mode&1?(Mn=(i=Mn)||t.memoizedState!==null,Pr(n,e,t),Mn=i):Pr(n,e,t);break;default:Pr(n,e,t)}}function Z0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new p1),e.forEach(function(i){var r=E1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ei(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:ln=a.stateNode,Ci=!1;break e;case 3:ln=a.stateNode.containerInfo,Ci=!0;break e;case 4:ln=a.stateNode.containerInfo,Ci=!0;break e}a=a.return}if(ln===null)throw Error(Te(160));Ux(s,o,r),ln=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ot(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Fx(e,n),e=e.sibling}function Fx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ei(e,n),zi(n),i&4){try{ka(3,n,n.return),Qc(3,n)}catch(_){Ot(n,n.return,_)}try{ka(5,n,n.return)}catch(_){Ot(n,n.return,_)}}break;case 1:Ei(e,n),zi(n),i&512&&t!==null&&vo(t,t.return);break;case 5:if(Ei(e,n),zi(n),i&512&&t!==null&&vo(t,t.return),n.flags&32){var r=n.stateNode;try{qa(r,"")}catch(_){Ot(n,n.return,_)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&r_(r,s),zh(a,o);var u=zh(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?u_(r,h):c==="dangerouslySetInnerHTML"?a_(r,h):c==="children"?qa(r,h):Mp(r,c,h,u)}switch(a){case"input":Uh(r,s);break;case"textarea":s_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?yo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?yo(r,!!s.multiple,s.defaultValue,!0):yo(r,!!s.multiple,s.multiple?[]:"",!1))}r[nl]=s}catch(_){Ot(n,n.return,_)}}break;case 6:if(Ei(e,n),zi(n),i&4){if(n.stateNode===null)throw Error(Te(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(_){Ot(n,n.return,_)}}break;case 3:if(Ei(e,n),zi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ja(e.containerInfo)}catch(_){Ot(n,n.return,_)}break;case 4:Ei(e,n),zi(n);break;case 13:Ei(e,n),zi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(tm=Bt())),i&4&&Z0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Mn=(u=Mn)||c,Ei(e,n),Mn=u):Ei(e,n),zi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Be=n,c=n.child;c!==null;){for(h=Be=c;Be!==null;){switch(f=Be,p=f.child,f.tag){case 0:case 11:case 14:case 15:ka(4,f,f.return);break;case 1:vo(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(_){Ot(i,t,_)}}break;case 5:vo(f,f.return);break;case 22:if(f.memoizedState!==null){Q0(h);continue}}p!==null?(p.return=f,Be=p):Q0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=l_("display",o))}catch(_){Ot(n,n.return,_)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(_){Ot(n,n.return,_)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ei(e,n),zi(n),i&4&&Z0(n);break;case 21:break;default:Ei(e,n),zi(n)}}function zi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Dx(t)){var i=t;break e}t=t.return}throw Error(Te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(qa(r,""),i.flags&=-33);var s=K0(n);gd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=K0(n);md(n,a,o);break;default:throw Error(Te(161))}}catch(l){Ot(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function g1(n,e,t){Be=n,Ox(n)}function Ox(n,e,t){for(var i=(n.mode&1)!==0;Be!==null;){var r=Be,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Xl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Mn;a=Xl;var u=Mn;if(Xl=o,(Mn=l)&&!u)for(Be=r;Be!==null;)o=Be,l=o.child,o.tag===22&&o.memoizedState!==null?j0(r):l!==null?(l.return=o,Be=l):j0(r);for(;s!==null;)Be=s,Ox(s),s=s.sibling;Be=r,Xl=a,Mn=u}J0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Be=s):J0(n)}}function J0(n){for(;Be!==null;){var e=Be;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||Qc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ri(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&U0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}U0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Ja(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Te(163))}Mn||e.flags&512&&pd(e)}catch(f){Ot(e,e.return,f)}}if(e===n){Be=null;break}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}}function Q0(n){for(;Be!==null;){var e=Be;if(e===n){Be=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Be=t;break}Be=e.return}}function j0(n){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Qc(4,e)}catch(l){Ot(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ot(e,r,l)}}var s=e.return;try{pd(e)}catch(l){Ot(e,s,l)}break;case 5:var o=e.return;try{pd(e)}catch(l){Ot(e,o,l)}}}catch(l){Ot(e,e.return,l)}if(e===n){Be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Be=a;break}Be=e.return}}var v1=Math.ceil,Tc=Rr.ReactCurrentDispatcher,jp=Rr.ReactCurrentOwner,_i=Rr.ReactCurrentBatchConfig,pt=0,rn=null,qt=null,hn=0,Qn=0,_o=ls(0),Zt=0,ll=null,Ns=0,jc=0,em=0,Ba=null,zn=null,tm=0,Do=1/0,dr=null,Ac=!1,vd=null,es=null,Yl=!1,Yr=null,bc=0,za=0,_d=null,Yu=-1,qu=0;function Un(){return pt&6?Bt():Yu!==-1?Yu:Yu=Bt()}function ts(n){return n.mode&1?pt&2&&hn!==0?hn&-hn:e1.transition!==null?(qu===0&&(qu=S_()),qu):(n=_t,n!==0||(n=window.event,n=n===void 0?16:R_(n.type)),n):1}function Fi(n,e,t,i){if(50<za)throw za=0,_d=null,Error(Te(185));El(n,t,i),(!(pt&2)||n!==rn)&&(n===rn&&(!(pt&2)&&(jc|=t),Zt===4&&Vr(n,hn)),Yn(n,i),t===1&&pt===0&&!(e.mode&1)&&(Do=Bt()+500,Kc&&us()))}function Yn(n,e){var t=n.callbackNode;eM(n,e);var i=cc(n,n===rn?hn:0);if(i===0)t!==null&&l0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&l0(t),e===1)n.tag===0?jM(eg.bind(null,n)):q_(eg.bind(null,n)),KM(function(){!(pt&6)&&us()}),t=null;else{switch(M_(i)){case 1:t=bp;break;case 4:t=x_;break;case 16:t=uc;break;case 536870912:t=y_;break;default:t=uc}t=Xx(t,kx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function kx(n,e){if(Yu=-1,qu=0,pt&6)throw Error(Te(327));var t=n.callbackNode;if(To()&&n.callbackNode!==t)return null;var i=cc(n,n===rn?hn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Rc(n,i);else{e=i;var r=pt;pt|=2;var s=zx();(rn!==n||hn!==e)&&(dr=null,Do=Bt()+500,As(n,e));do try{y1();break}catch(a){Bx(n,a)}while(!0);zp(),Tc.current=s,pt=r,qt!==null?e=0:(rn=null,hn=0,e=Zt)}if(e!==0){if(e===2&&(r=Xh(n),r!==0&&(i=r,e=xd(n,r))),e===1)throw t=ll,As(n,0),Vr(n,i),Yn(n,Bt()),t;if(e===6)Vr(n,i);else{if(r=n.current.alternate,!(i&30)&&!_1(r)&&(e=Rc(n,i),e===2&&(s=Xh(n),s!==0&&(i=s,e=xd(n,s))),e===1))throw t=ll,As(n,0),Vr(n,i),Yn(n,Bt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Te(345));case 2:ys(n,zn,dr);break;case 3:if(Vr(n,i),(i&130023424)===i&&(e=tm+500-Bt(),10<e)){if(cc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Un(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=jh(ys.bind(null,n,zn,dr),e);break}ys(n,zn,dr);break;case 4:if(Vr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*v1(i/1960))-i,10<i){n.timeoutHandle=jh(ys.bind(null,n,zn,dr),i);break}ys(n,zn,dr);break;case 5:ys(n,zn,dr);break;default:throw Error(Te(329))}}}return Yn(n,Bt()),n.callbackNode===t?kx.bind(null,n):null}function xd(n,e){var t=Ba;return n.current.memoizedState.isDehydrated&&(As(n,e).flags|=256),n=Rc(n,e),n!==2&&(e=zn,zn=t,e!==null&&yd(e)),n}function yd(n){zn===null?zn=n:zn.push.apply(zn,n)}function _1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Vr(n,e){for(e&=~em,e&=~jc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ui(e),i=1<<t;n[t]=-1,e&=~i}}function eg(n){if(pt&6)throw Error(Te(327));To();var e=cc(n,0);if(!(e&1))return Yn(n,Bt()),null;var t=Rc(n,e);if(n.tag!==0&&t===2){var i=Xh(n);i!==0&&(e=i,t=xd(n,i))}if(t===1)throw t=ll,As(n,0),Vr(n,e),Yn(n,Bt()),t;if(t===6)throw Error(Te(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ys(n,zn,dr),Yn(n,Bt()),null}function nm(n,e){var t=pt;pt|=1;try{return n(e)}finally{pt=t,pt===0&&(Do=Bt()+500,Kc&&us())}}function Ds(n){Yr!==null&&Yr.tag===0&&!(pt&6)&&To();var e=pt;pt|=1;var t=_i.transition,i=_t;try{if(_i.transition=null,_t=1,n)return n()}finally{_t=i,_i.transition=t,pt=e,!(pt&6)&&us()}}function im(){Qn=_o.current,bt(_o)}function As(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,$M(t)),qt!==null)for(t=qt.return;t!==null;){var i=t;switch(Op(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&mc();break;case 3:Io(),bt(Wn),bt(An),Yp();break;case 5:Xp(i);break;case 4:Io();break;case 13:bt(It);break;case 19:bt(It);break;case 10:Gp(i.type._context);break;case 22:case 23:im()}t=t.return}if(rn=n,qt=n=ns(n.current,null),hn=Qn=e,Zt=0,ll=null,em=jc=Ns=0,zn=Ba=null,ws!==null){for(e=0;e<ws.length;e++)if(t=ws[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ws=null}return n}function Bx(n,e){do{var t=qt;try{if(zp(),Vu.current=Ec,wc){for(var i=Ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}wc=!1}if(Is=0,tn=$t=Ut=null,Oa=!1,sl=0,jp.current=null,t===null||t.return===null){Zt=1,ll=e,qt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=hn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=G0(o);if(p!==null){p.flags&=-257,H0(p,o,a,s,e),p.mode&1&&z0(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var _=new Set;_.add(l),e.updateQueue=_}else m.add(l);break e}else{if(!(e&1)){z0(s,u,e),rm();break e}l=Error(Te(426))}}else if(Pt&&a.mode&1){var v=G0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),H0(v,o,a,s,e),kp(No(l,a));break e}}s=l=No(l,a),Zt!==4&&(Zt=2),Ba===null?Ba=[s]:Ba.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Mx(s,l,e);D0(s,d);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(es===null||!es.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=wx(s,a,e);D0(s,S);break e}}s=s.return}while(s!==null)}Hx(t)}catch(A){e=A,qt===t&&t!==null&&(qt=t=t.return);continue}break}while(!0)}function zx(){var n=Tc.current;return Tc.current=Ec,n===null?Ec:n}function rm(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),rn===null||!(Ns&268435455)&&!(jc&268435455)||Vr(rn,hn)}function Rc(n,e){var t=pt;pt|=2;var i=zx();(rn!==n||hn!==e)&&(dr=null,As(n,e));do try{x1();break}catch(r){Bx(n,r)}while(!0);if(zp(),pt=t,Tc.current=i,qt!==null)throw Error(Te(261));return rn=null,hn=0,Zt}function x1(){for(;qt!==null;)Gx(qt)}function y1(){for(;qt!==null&&!XS();)Gx(qt)}function Gx(n){var e=Wx(n.alternate,n,Qn);n.memoizedProps=n.pendingProps,e===null?Hx(n):qt=e,jp.current=null}function Hx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=d1(t,e),t!==null){t.flags&=32767,qt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Zt=6,qt=null;return}}else if(t=h1(t,e,Qn),t!==null){qt=t;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=n}while(e!==null);Zt===0&&(Zt=5)}function ys(n,e,t){var i=_t,r=_i.transition;try{_i.transition=null,_t=1,S1(n,e,t,i)}finally{_i.transition=r,_t=i}return null}function S1(n,e,t,i){do To();while(Yr!==null);if(pt&6)throw Error(Te(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Te(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(tM(n,s),n===rn&&(qt=rn=null,hn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Yl||(Yl=!0,Xx(uc,function(){return To(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=_i.transition,_i.transition=null;var o=_t;_t=1;var a=pt;pt|=4,jp.current=null,m1(n,t),Fx(t,n),GM(Jh),fc=!!Zh,Jh=Zh=null,n.current=t,g1(t),YS(),pt=a,_t=o,_i.transition=s}else n.current=t;if(Yl&&(Yl=!1,Yr=n,bc=r),s=n.pendingLanes,s===0&&(es=null),KS(t.stateNode),Yn(n,Bt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ac)throw Ac=!1,n=vd,vd=null,n;return bc&1&&n.tag!==0&&To(),s=n.pendingLanes,s&1?n===_d?za++:(za=0,_d=n):za=0,us(),null}function To(){if(Yr!==null){var n=M_(bc),e=_i.transition,t=_t;try{if(_i.transition=null,_t=16>n?16:n,Yr===null)var i=!1;else{if(n=Yr,Yr=null,bc=0,pt&6)throw Error(Te(331));var r=pt;for(pt|=4,Be=n.current;Be!==null;){var s=Be,o=s.child;if(Be.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Be=u;Be!==null;){var c=Be;switch(c.tag){case 0:case 11:case 15:ka(8,c,s)}var h=c.child;if(h!==null)h.return=c,Be=h;else for(;Be!==null;){c=Be;var f=c.sibling,p=c.return;if(Nx(c),c===u){Be=null;break}if(f!==null){f.return=p,Be=f;break}Be=p}}}var m=s.alternate;if(m!==null){var _=m.child;if(_!==null){m.child=null;do{var v=_.sibling;_.sibling=null,_=v}while(_!==null)}}Be=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Be=o;else e:for(;Be!==null;){if(s=Be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ka(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Be=d;break e}Be=s.return}}var g=n.current;for(Be=g;Be!==null;){o=Be;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Be=y;else e:for(o=g;Be!==null;){if(a=Be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Qc(9,a)}}catch(A){Ot(a,a.return,A)}if(a===o){Be=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Be=S;break e}Be=a.return}}if(pt=r,us(),Ji&&typeof Ji.onPostCommitFiberRoot=="function")try{Ji.onPostCommitFiberRoot(Wc,n)}catch{}i=!0}return i}finally{_t=t,_i.transition=e}}return!1}function tg(n,e,t){e=No(t,e),e=Mx(n,e,1),n=jr(n,e,1),e=Un(),n!==null&&(El(n,1,e),Yn(n,e))}function Ot(n,e,t){if(n.tag===3)tg(n,n,t);else for(;e!==null;){if(e.tag===3){tg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(es===null||!es.has(i))){n=No(t,n),n=wx(e,n,1),e=jr(e,n,1),n=Un(),e!==null&&(El(e,1,n),Yn(e,n));break}}e=e.return}}function M1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Un(),n.pingedLanes|=n.suspendedLanes&t,rn===n&&(hn&t)===t&&(Zt===4||Zt===3&&(hn&130023424)===hn&&500>Bt()-tm?As(n,0):em|=t),Yn(n,e)}function Vx(n,e){e===0&&(n.mode&1?(e=Fl,Fl<<=1,!(Fl&130023424)&&(Fl=4194304)):e=1);var t=Un();n=Ar(n,e),n!==null&&(El(n,e,t),Yn(n,t))}function w1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Vx(n,t)}function E1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Te(314))}i!==null&&i.delete(e),Vx(n,t)}var Wx;Wx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Wn.current)Hn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Hn=!1,f1(n,e,t);Hn=!!(n.flags&131072)}else Hn=!1,Pt&&e.flags&1048576&&$_(e,_c,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Xu(n,e),n=e.pendingProps;var r=Co(e,An.current);Eo(e,t),r=$p(null,e,i,n,r,t);var s=Kp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,gc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Vp(e),r.updater=Jc,e.stateNode=r,r._reactInternals=e,od(e,i,n,t),e=ud(null,e,i,!0,s,t)):(e.tag=0,Pt&&s&&Fp(e),Nn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Xu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=A1(i),n=Ri(i,n),r){case 0:e=ld(null,e,i,n,t);break e;case 1:e=X0(null,e,i,n,t);break e;case 11:e=V0(null,e,i,n,t);break e;case 14:e=W0(null,e,i,Ri(i.type,n),t);break e}throw Error(Te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),ld(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),X0(n,e,i,r,t);case 3:e:{if(bx(e),n===null)throw Error(Te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,ex(n,e),Sc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=No(Error(Te(423)),e),e=Y0(n,e,i,t,r);break e}else if(i!==r){r=No(Error(Te(424)),e),e=Y0(n,e,i,t,r);break e}else for(ri=Qr(e.stateNode.containerInfo.firstChild),si=e,Pt=!0,Pi=null,t=Q_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Po(),i===r){e=br(n,e,t);break e}Nn(n,e,i,t)}e=e.child}return e;case 5:return tx(e),n===null&&id(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Qh(i,r)?o=null:s!==null&&Qh(i,s)&&(e.flags|=32),Ax(n,e),Nn(n,e,o,t),e.child;case 6:return n===null&&id(e),null;case 13:return Rx(n,e,t);case 4:return Wp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Lo(e,null,i,t):Nn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),V0(n,e,i,r,t);case 7:return Nn(n,e,e.pendingProps,t),e.child;case 8:return Nn(n,e,e.pendingProps.children,t),e.child;case 12:return Nn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Et(xc,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!Wn.current){e=br(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=yr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),rd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Te(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),rd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Nn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Eo(e,t),r=xi(r),i=i(r),e.flags|=1,Nn(n,e,i,t),e.child;case 14:return i=e.type,r=Ri(i,e.pendingProps),r=Ri(i.type,r),W0(n,e,i,r,t);case 15:return Ex(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),Xu(n,e),e.tag=1,Xn(i)?(n=!0,gc(e)):n=!1,Eo(e,t),Sx(e,i,r),od(e,i,r,t),ud(null,e,i,!0,n,t);case 19:return Cx(n,e,t);case 22:return Tx(n,e,t)}throw Error(Te(156,e.tag))};function Xx(n,e){return __(n,e)}function T1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(n,e,t,i){return new T1(n,e,t,i)}function sm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function A1(n){if(typeof n=="function")return sm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Ep)return 11;if(n===Tp)return 14}return 2}function ns(n,e){var t=n.alternate;return t===null?(t=gi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function $u(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")sm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case ao:return bs(t.children,r,s,e);case wp:o=8,r|=8;break;case Ph:return n=gi(12,t,e,r|2),n.elementType=Ph,n.lanes=s,n;case Lh:return n=gi(13,t,e,r),n.elementType=Lh,n.lanes=s,n;case Ih:return n=gi(19,t,e,r),n.elementType=Ih,n.lanes=s,n;case t_:return ef(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case jv:o=10;break e;case e_:o=9;break e;case Ep:o=11;break e;case Tp:o=14;break e;case Or:o=16,i=null;break e}throw Error(Te(130,n==null?n:typeof n,""))}return e=gi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function bs(n,e,t,i){return n=gi(7,n,i,e),n.lanes=t,n}function ef(n,e,t,i){return n=gi(22,n,i,e),n.elementType=t_,n.lanes=t,n.stateNode={isHidden:!1},n}function Of(n,e,t){return n=gi(6,n,null,e),n.lanes=t,n}function kf(n,e,t){return e=gi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function b1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=_f(0),this.expirationTimes=_f(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_f(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function om(n,e,t,i,r,s,o,a,l){return n=new b1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=gi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vp(s),n}function R1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:oo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Yx(n){if(!n)return ss;n=n._reactInternals;e:{if(Bs(n)!==n||n.tag!==1)throw Error(Te(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Te(171))}if(n.tag===1){var t=n.type;if(Xn(t))return Y_(n,t,e)}return e}function qx(n,e,t,i,r,s,o,a,l){return n=om(t,i,!0,n,r,s,o,a,l),n.context=Yx(null),t=n.current,i=Un(),r=ts(t),s=yr(i,r),s.callback=e??null,jr(t,s,r),n.current.lanes=r,El(n,r,i),Yn(n,i),n}function tf(n,e,t,i){var r=e.current,s=Un(),o=ts(r);return t=Yx(t),e.context===null?e.context=t:e.pendingContext=t,e=yr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=jr(r,e,o),n!==null&&(Fi(n,r,o,s),Hu(n,r,o)),o}function Cc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function ng(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function am(n,e){ng(n,e),(n=n.alternate)&&ng(n,e)}function C1(){return null}var $x=typeof reportError=="function"?reportError:function(n){console.error(n)};function lm(n){this._internalRoot=n}nf.prototype.render=lm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Te(409));tf(n,e,null,null)};nf.prototype.unmount=lm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ds(function(){tf(null,n,null,null)}),e[Tr]=null}};function nf(n){this._internalRoot=n}nf.prototype.unstable_scheduleHydration=function(n){if(n){var e=T_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Hr.length&&e!==0&&e<Hr[t].priority;t++);Hr.splice(t,0,n),t===0&&b_(n)}};function um(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function rf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function ig(){}function P1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Cc(o);s.call(u)}}var o=qx(e,i,n,0,null,!1,!1,"",ig);return n._reactRootContainer=o,n[Tr]=o.current,el(n.nodeType===8?n.parentNode:n),Ds(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Cc(l);a.call(u)}}var l=om(n,0,!1,null,null,!1,!1,"",ig);return n._reactRootContainer=l,n[Tr]=l.current,el(n.nodeType===8?n.parentNode:n),Ds(function(){tf(e,l,t,i)}),l}function sf(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Cc(o);a.call(l)}}tf(e,o,n,r)}else o=P1(t,e,n,r,i);return Cc(o)}w_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ea(e.pendingLanes);t!==0&&(Rp(e,t|1),Yn(e,Bt()),!(pt&6)&&(Do=Bt()+500,us()))}break;case 13:Ds(function(){var i=Ar(n,1);if(i!==null){var r=Un();Fi(i,n,1,r)}}),am(n,1)}};Cp=function(n){if(n.tag===13){var e=Ar(n,134217728);if(e!==null){var t=Un();Fi(e,n,134217728,t)}am(n,134217728)}};E_=function(n){if(n.tag===13){var e=ts(n),t=Ar(n,e);if(t!==null){var i=Un();Fi(t,n,e,i)}am(n,e)}};T_=function(){return _t};A_=function(n,e){var t=_t;try{return _t=n,e()}finally{_t=t}};Hh=function(n,e,t){switch(e){case"input":if(Uh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=$c(i);if(!r)throw Error(Te(90));i_(i),Uh(i,r)}}}break;case"textarea":s_(n,t);break;case"select":e=t.value,e!=null&&yo(n,!!t.multiple,e,!1)}};h_=nm;d_=Ds;var L1={usingClientEntryPoint:!1,Events:[Al,fo,$c,c_,f_,nm]},ia={findFiberByHostInstance:Ms,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},I1={bundleType:ia.bundleType,version:ia.version,rendererPackageName:ia.rendererPackageName,rendererConfig:ia.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=g_(n),n===null?null:n.stateNode},findFiberByHostInstance:ia.findFiberByHostInstance||C1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{Wc=ql.inject(I1),Ji=ql}catch{}}ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L1;ai.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!um(e))throw Error(Te(200));return R1(n,e,null,t)};ai.createRoot=function(n,e){if(!um(n))throw Error(Te(299));var t=!1,i="",r=$x;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=om(n,1,!1,null,null,t,!1,i,r),n[Tr]=e.current,el(n.nodeType===8?n.parentNode:n),new lm(e)};ai.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Te(188)):(n=Object.keys(n).join(","),Error(Te(268,n)));return n=g_(e),n=n===null?null:n.stateNode,n};ai.flushSync=function(n){return Ds(n)};ai.hydrate=function(n,e,t){if(!rf(e))throw Error(Te(200));return sf(null,n,e,!0,t)};ai.hydrateRoot=function(n,e,t){if(!um(n))throw Error(Te(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=$x;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=qx(e,null,n,1,t??null,r,!1,s,o),n[Tr]=e.current,el(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new nf(e)};ai.render=function(n,e,t){if(!rf(e))throw Error(Te(200));return sf(null,n,e,!1,t)};ai.unmountComponentAtNode=function(n){if(!rf(n))throw Error(Te(40));return n._reactRootContainer?(Ds(function(){sf(null,null,n,!1,function(){n._reactRootContainer=null,n[Tr]=null})}),!0):!1};ai.unstable_batchedUpdates=nm;ai.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!rf(t))throw Error(Te(200));if(n==null||n._reactInternals===void 0)throw Error(Te(38));return sf(n,e,t,!1,i)};ai.version="18.3.1-next-f1338f8080-20240426";function Kx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kx)}catch(n){console.error(n)}}Kx(),Kv.exports=ai;var N1=Kv.exports,Zx,rg=N1;Zx=rg.createRoot,rg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cm="187",D1=0,sg=1,U1=2,Ku=1,Jx=2,Aa=3,Us=0,sn=1,nn=2,Rs=0,Ga=1,Li=2,og=3,ag=4,F1=5,so=100,O1=101,k1=102,B1=103,z1=104,G1=200,H1=201,V1=202,W1=203,Qx=204,jx=205,X1=206,Y1=207,q1=208,$1=209,K1=210,Z1=211,J1=212,Q1=213,j1=214,Sd=0,Md=1,wd=2,ul=3,Ed=4,Td=5,Ad=6,bd=7,of=0,ew=1,tw=2,Sr=0,fm=1,hm=2,dm=3,af=4,pm=5,mm=6,gm=7,ey=300,Uo=301,cl=302,Bf=303,zf=304,fl=1e3,_r=1001,Rd=1002,cn=1003,nw=1004,$l=1005,Vn=1006,Gf=1007,qr=1008,ni=1009,ty=1010,ny=1011,hl=1012,vm=1013,er=1014,Ni=1015,Fn=1016,_m=1017,xm=1018,Fo=1020,iy=35902,ry=35899,sy=1021,oy=1022,Zi=1023,os=1026,$r=1027,ym=1028,Sm=1029,Fs=1030,Mm=1031,wm=1033,Zu=33776,Ju=33777,Qu=33778,ju=33779,Cd=35840,Pd=35841,Ld=35842,Id=35843,Nd=36196,Dd=37492,Ud=37496,Fd=37488,Od=37489,Pc=37490,kd=37491,Bd=37808,zd=37809,Gd=37810,Hd=37811,Vd=37812,Wd=37813,Xd=37814,Yd=37815,qd=37816,$d=37817,Kd=37818,Zd=37819,Jd=37820,Qd=37821,jd=36492,ep=36494,tp=36495,np=36283,ip=36284,Lc=36285,rp=36286,iw=3200,Oo=0,rw=1,Wr="",jn="srgb",Ic="srgb-linear",Nc="linear",gt="srgb",Hf=7680,sw=519,ow=512,aw=513,lw=514,ay=515,uw=516,cw=517,ly=518,uy=519,cy=35044,lg="300 es",Di=2e3,dl=2001;function fw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hw(){const n=Dc("canvas");return n.style.display="block",n}const ug={};function Uc(...n){const e="THREE."+n.shift();console.log(e,...n)}function fy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=fy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=fy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ec(...n){const e=n.join(" ");e in ug||(ug[e]=!0,Qe(...n))}function dw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const pw={[Sd]:Sd,[wd]:Ad,[Ed]:Ed,[ul]:Td,[Md]:Md,[Ad]:wd,[bd]:bd,[Td]:ul};class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=Math.PI/180,Fc=180/Math.PI;function cs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function mw(n,e){return(n%e+e)%e}function Wf(n,e,t){return(1-t)*n+t*e}function gw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hy(n,e){if(e.constructor===Float32Array)return n;const t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dy(n,e){if(e.constructor===Float32Array)return n;const t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Bm=class Bm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bm.prototype.isVector2=!0;let pe=Bm;class nr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],_=s[o+3];if(h!==_||l!==f||u!==p||c!==m){let v=l*f+u*p+c*m+h*_;v<0&&(f=-f,p=-p,m=-m,_=-_,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);d=Math.sin(d*g)/y,a=Math.sin(a*g)/y,l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+_*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+_*a;const g=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=g,u*=g,c*=g,h*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*f,e[t+1]=l*m+c*f+u*h-a*p,e[t+2]=u*m+c*p+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"YZX":this._x=f*c*h+u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h-f*p*m;break;case"XZY":this._x=f*c*h-u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h+f*p*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zm=class zm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xf.copy(this).projectOnVector(e),this.sub(Xf)}reflect(e){return this.sub(Xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zm.prototype.isVector3=!0;let N=zm;const Xf=new N,cg=new nr,Gm=class Gm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],m=i[8],_=r[0],v=r[3],d=r[6],g=r[1],y=r[4],S=r[7],A=r[2],T=r[5],x=r[8];return s[0]=o*_+a*g+l*A,s[3]=o*v+a*y+l*T,s[6]=o*d+a*S+l*x,s[1]=u*_+c*g+h*A,s[4]=u*v+c*y+h*T,s[7]=u*d+c*S+h*x,s[2]=f*_+p*g+m*A,s[5]=f*v+p*y+m*T,s[8]=f*d+p*S+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(r*u-c*i)*_,e[2]=(a*i-r*o)*_,e[3]=f*_,e[4]=(c*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-u*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return ec("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yf.makeScale(e,t)),this}rotate(e){return ec("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yf.makeRotation(-e)),this}translate(e,t){return ec("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gm.prototype.isMatrix3=!0;let et=Gm;const Yf=new et,fg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hg=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vw(){const n={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Ao(r.r),r.g=Ao(r.g),r.b=Ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wr?Nc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ic]:{primaries:e,whitePoint:i,transfer:Nc,toXYZ:fg,fromXYZ:hg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:fg,fromXYZ:hg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),n}const ut=vw();function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Hs;class _w{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hs===void 0&&(Hs=Dc("canvas")),Hs.width=e.width,Hs.height=e.height;const r=Hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mr(t[i]/255)*255):t[i]=Mr(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xw=0;class Em{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xw++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qf(r[o].image)):s.push(qf(r[o]))}else s=qf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function qf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_w.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let yw=0;const $f=new N;class En extends zs{constructor(e=En.DEFAULT_IMAGE,t=En.DEFAULT_MAPPING,i=_r,r=_r,s=Vn,o=qr,a=Zi,l=ni,u=En.DEFAULT_ANISOTROPY,c=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=cs(),this.name="",this.source=new Em(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($f).x}get height(){return this.source.getSize($f).y}get depth(){return this.source.getSize($f).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ey)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fl:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case Rd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fl:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case Rd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=ey;En.DEFAULT_ANISOTROPY=1;const Hm=class Hm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],m=l[9],_=l[2],v=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(p+1)/2,A=(d+1)/2,T=(c+f)/4,x=(h+_)/4,M=(m+v)/4;return y>S&&y>A?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=x/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=M/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=x/s,r=M/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(h-_)*(h-_)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-_)/g,this.z=(f-c)/g,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hm.prototype.isVector4=!0;let Nt=Hm;class Sw extends zs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new En({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Em(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends Sw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class py extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mw extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Hc=class Hc{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,_,v)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,_,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=_,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,m=a*c,_=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=f-_*u,t[9]=-a*l,t[2]=_-f*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,m=u*c,_=u*h;t[0]=f+_*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,m=u*c,_=u*h;t[0]=f-_*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=_-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,m=a*c,_=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+_,t[1]=l*h,t[5]=_*u+f,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,m=a*l,_=a*u;t[0]=l*c,t[4]=_-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*l,p=o*u,m=a*l,_=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+_,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ww,e,Ew)}lookAt(e,t,i){const r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Lr.crossVectors(i,Kn),Lr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Lr.crossVectors(i,Kn)),Lr.normalize(),Kl.crossVectors(Kn,Lr),r[0]=Lr.x,r[4]=Kl.x,r[8]=Kn.x,r[1]=Lr.y,r[5]=Kl.y,r[9]=Kn.y,r[2]=Lr.z,r[6]=Kl.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],m=i[2],_=i[6],v=i[10],d=i[14],g=i[3],y=i[7],S=i[11],A=i[15],T=r[0],x=r[4],M=r[8],D=r[12],P=r[1],R=r[5],I=r[9],z=r[13],C=r[2],F=r[6],Z=r[10],G=r[14],H=r[3],O=r[7],Y=r[11],K=r[15];return s[0]=o*T+a*P+l*C+u*H,s[4]=o*x+a*R+l*F+u*O,s[8]=o*M+a*I+l*Z+u*Y,s[12]=o*D+a*z+l*G+u*K,s[1]=c*T+h*P+f*C+p*H,s[5]=c*x+h*R+f*F+p*O,s[9]=c*M+h*I+f*Z+p*Y,s[13]=c*D+h*z+f*G+p*K,s[2]=m*T+_*P+v*C+d*H,s[6]=m*x+_*R+v*F+d*O,s[10]=m*M+_*I+v*Z+d*Y,s[14]=m*D+_*z+v*G+d*K,s[3]=g*T+y*P+S*C+A*H,s[7]=g*x+y*R+S*F+A*O,s[11]=g*M+y*I+S*Z+A*Y,s[15]=g*D+y*z+S*G+A*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],m=e[3],_=e[7],v=e[11],d=e[15],g=l*p-u*f,y=a*p-u*h,S=a*f-l*h,A=o*p-u*c,T=o*f-l*c,x=o*h-a*c;return t*(_*g-v*y+d*S)-i*(m*g-v*A+d*T)+r*(m*y-_*A+d*x)-s*(m*S-_*T+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],m=e[12],_=e[13],v=e[14],d=e[15],g=t*a-i*o,y=t*l-r*o,S=t*u-s*o,A=i*l-r*a,T=i*u-s*a,x=r*u-s*l,M=c*_-h*m,D=c*v-f*m,P=c*d-p*m,R=h*v-f*_,I=h*d-p*_,z=f*d-p*v,C=g*z-y*I+S*R+A*P-T*D+x*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/C;return e[0]=(a*z-l*I+u*R)*F,e[1]=(r*I-i*z-s*R)*F,e[2]=(_*x-v*T+d*A)*F,e[3]=(f*T-h*x-p*A)*F,e[4]=(l*P-o*z-u*D)*F,e[5]=(t*z-r*P+s*D)*F,e[6]=(v*S-m*x-d*y)*F,e[7]=(c*x-f*S+p*y)*F,e[8]=(o*I-a*P+u*M)*F,e[9]=(i*P-t*I-s*M)*F,e[10]=(m*T-_*S+d*g)*F,e[11]=(h*S-c*T-p*g)*F,e[12]=(a*D-o*R-l*M)*F,e[13]=(t*R-i*D+r*M)*F,e[14]=(_*y-m*A-v*g)*F,e[15]=(c*A-h*y+f*g)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,m=s*h,_=o*c,v=o*h,d=a*h,g=l*u,y=l*c,S=l*h,A=i.x,T=i.y,x=i.z;return r[0]=(1-(_+d))*A,r[1]=(p+S)*A,r[2]=(m-y)*A,r[3]=0,r[4]=(p-S)*T,r[5]=(1-(f+d))*T,r[6]=(v+g)*T,r[7]=0,r[8]=(m+y)*x,r[9]=(v-g)*x,r[10]=(1-(f+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Vs.set(r[0],r[1],r[2]).length();const a=Vs.set(r[4],r[5],r[6]).length(),l=Vs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);const u=1/o,c=1/a,h=1/l;return Ti.elements[0]*=u,Ti.elements[1]*=u,Ti.elements[2]*=u,Ti.elements[4]*=c,Ti.elements[5]*=c,Ti.elements[6]*=c,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Di,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===Di)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===dl)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Di,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===Di)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===dl)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Hc.prototype.isMatrix4=!0;let xt=Hc;const Vs=new N,Ti=new xt,ww=new N(0,0,0),Ew=new N(1,1,1),Lr=new N,Kl=new N,Kn=new N,dg=new xt,pg=new nr;class tr{constructor(e=0,t=0,i=0,r=tr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pg.setFromEuler(this),this.setFromQuaternion(pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tr.DEFAULT_ORDER="XYZ";class my{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tw=0;const mg=new N,Ws=new nr,or=new xt,Zl=new N,ra=new N,Aw=new N,bw=new nr,gg=new N(1,0,0),vg=new N(0,1,0),_g=new N(0,0,1),xg={type:"added"},Rw={type:"removed"},Xs={type:"childadded",child:null},Kf={type:"childremoved",child:null};class Tt extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new N,t=new tr,i=new nr,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new et}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new my,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(gg,e)}rotateY(e){return this.rotateOnAxis(vg,e)}rotateZ(e){return this.rotateOnAxis(_g,e)}translateOnAxis(e,t){return mg.copy(e).applyQuaternion(this.quaternion),this.position.add(mg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gg,e)}translateY(e){return this.translateOnAxis(vg,e)}translateZ(e){return this.translateOnAxis(_g,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zl.copy(e):Zl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(ra,Zl,this.up):or.lookAt(Zl,ra,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Ws.setFromRotationMatrix(or),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xg),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rw),Kf.child=e,this.dispatchEvent(Kf),Kf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xg),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,Aw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,bw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new N(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class wn extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cw={type:"move"};class Zf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),d=this._getHandJoint(u,_);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function Jf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=mw(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Jf(o,s,e+1/3),this.g=Jf(o,s,e),this.b=Jf(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=jn){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){const i=gy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return ut.workingToColorSpace(yn.copy(this),e),Math.round(st(yn.r*255,0,255))*65536+Math.round(st(yn.g*255,0,255))*256+Math.round(st(yn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(yn.copy(this),t);const i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=jn){ut.workingToColorSpace(yn.copy(this),e);const t=yn.r,i=yn.g,r=yn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(Jl);const i=Wf(Ir.h,Jl.h,t),r=Wf(Ir.s,Jl.s,t),s=Wf(Ir.l,Jl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Xe;Xe.NAMES=gy;class Tm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new Tm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Am extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ai=new N,ar=new N,Qf=new N,lr=new N,Ys=new N,qs=new N,yg=new N,jf=new N,eh=new N,th=new N,nh=new Nt,ih=new Nt,rh=new Nt;class mi{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),ar.subVectors(i,t),Qf.subVectors(e,t);const o=Ai.dot(Ai),a=Ai.dot(ar),l=Ai.dot(Qf),u=ar.dot(ar),c=ar.dot(Qf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return nh.setScalar(0),ih.setScalar(0),rh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,i),rh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(nh,s.x),o.addScaledVector(ih,s.y),o.addScaledVector(rh,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),ar.subVectors(e,t),Ai.cross(ar).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ai.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return mi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ys.subVectors(r,i),qs.subVectors(s,i),jf.subVectors(e,i);const l=Ys.dot(jf),u=qs.dot(jf);if(l<=0&&u<=0)return t.copy(i);eh.subVectors(e,r);const c=Ys.dot(eh),h=qs.dot(eh);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ys,o);th.subVectors(e,s);const p=Ys.dot(th),m=qs.dot(th);if(m>=0&&p<=m)return t.copy(s);const _=p*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(qs,a);const v=c*m-p*h;if(v<=0&&h-c>=0&&p-m>=0)return yg.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(yg,a);const d=1/(v+_+f);return o=_*d,a=f*d,t.copy(i).addScaledVector(Ys,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fs{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ql.copy(i.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),jl.subVectors(this.max,sa),$s.subVectors(e.a,sa),Ks.subVectors(e.b,sa),Zs.subVectors(e.c,sa),Nr.subVectors(Ks,$s),Dr.subVectors(Zs,Ks),ps.subVectors($s,Zs);let t=[0,-Nr.z,Nr.y,0,-Dr.z,Dr.y,0,-ps.z,ps.y,Nr.z,0,-Nr.x,Dr.z,0,-Dr.x,ps.z,0,-ps.x,-Nr.y,Nr.x,0,-Dr.y,Dr.x,0,-ps.y,ps.x,0];return!sh(t,$s,Ks,Zs,jl)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,$s,Ks,Zs,jl))?!1:(eu.crossVectors(Nr,Dr),t=[eu.x,eu.y,eu.z],sh(t,$s,Ks,Zs,jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ur=[new N,new N,new N,new N,new N,new N,new N,new N],bi=new N,Ql=new fs,$s=new N,Ks=new N,Zs=new N,Nr=new N,Dr=new N,ps=new N,sa=new N,jl=new N,eu=new N,ms=new N;function sh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ms.fromArray(n,s);const a=r.x*Math.abs(ms.x)+r.y*Math.abs(ms.y)+r.z*Math.abs(ms.z),l=e.dot(ms),u=t.dot(ms),c=i.dot(ms);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Wt=new N,tu=new pe;let Pw=0;class Tn extends zs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cy,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?lf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)tu.fromBufferAttribute(this,t),tu.applyMatrix3(e),this.setXY(t,tu.x,tu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dy(e,this.array)}}class vy extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _y extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Lw=new fs,oa=new N,oh=new N;class Yo{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const t=oa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(oa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(oh)),this.expandByPoint(oa.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Iw=0;const ci=new xt,ah=new Tt,Js=new N,Zn=new fs,aa=new fs,en=new N;class zt extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iw++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fw(e)?_y:vy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Zn.min,aa.min),Zn.expandByPoint(en),en.addVectors(Zn.max,aa.max),Zn.expandByPoint(en)):(Zn.expandByPoint(aa.min),Zn.expandByPoint(aa.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)en.fromBufferAttribute(a,u),l&&(Js.fromBufferAttribute(e,u),en.add(Js)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new N,l[D]=new N;const c=new N,h=new N,f=new N,p=new pe,m=new pe,_=new pe,v=new N,d=new N;function g(D,P,R){u[D]=u[P]=u[R]=1,c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,P),_.fromBufferAttribute(s,R),h.sub(c),f.sub(c),m.sub(p),_.sub(p);const I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(I),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(I),a[D].add(v),a[P].add(v),a[R].add(v),l[D].add(d),l[P].add(d),l[R].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,P=y.length;D<P;++D){const R=y[D],I=R.start,z=R.count;for(let C=I,F=I+z;C<F;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const S=new N,A=new N,T=new N,x=new N;function M(D){T.fromBufferAttribute(r,D),x.copy(T);const P=a[D];S.copy(P),S.sub(T.multiplyScalar(T.dot(P))).normalize(),A.crossVectors(x,P);const I=A.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,P=i.count;D<P;++D)u[D]&&M(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,u=new N,c=new N,h=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*c;for(let d=0;d<c;d++)f[m++]=u[p++]}return new Tn(f,c,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cy,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Sg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Sg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Sg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Cn=new N;class Oc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?lf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Uc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Oc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Uc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hy(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dy(e,this.data.array)}}const lh=new N,Dw=new N,Uw=new et;class Br{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=lh.subVectors(i,t).cross(Dw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(lh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Uw.getNormalMatrix(e),r=this.coplanarPoint(lh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Fw=0;class ir extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fw++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Ga,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qx,this.blendDst=jx,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ul,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hf,this.stencilZFail=Hf,this.stencilZPass=Hf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Br().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xy extends ir{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qs;const la=new N,js=new N,eo=new N,to=new pe,ua=new pe,yy=new xt,nu=new N,ca=new N,iu=new N,Mg=new pe,uh=new pe,wg=new pe;class Ow extends Tt{constructor(e=new xy){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nw(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Oc(i,3,0,!1)),Qs.setAttribute("uv",new Oc(i,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),yy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-eo.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ru(nu.set(-.5,-.5,0),eo,o,js,r,s),ru(ca.set(.5,-.5,0),eo,o,js,r,s),ru(iu.set(.5,.5,0),eo,o,js,r,s),Mg.set(0,0),uh.set(1,0),wg.set(1,1);let a=e.ray.intersectTriangle(nu,ca,iu,!1,la);if(a===null&&(ru(ca.set(-.5,.5,0),eo,o,js,r,s),uh.set(0,1),a=e.ray.intersectTriangle(nu,iu,ca,!1,la),a===null))return;const l=e.ray.origin.distanceTo(la);l<e.near||l>e.far||t.push({distance:l,point:la.clone(),uv:mi.getInterpolation(la,nu,ca,iu,Mg,uh,wg,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ru(n,e,t,i,r,s){to.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ua.x=s*to.x-r*to.y,ua.y=r*to.x+s*to.y):ua.copy(to),n.copy(e),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(yy)}const cr=new N,ch=new N,su=new N,ou=new N;class Sy{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ch.copy(e).add(t).multiplyScalar(.5),su.copy(t).sub(e).normalize(),ou.copy(this.origin).sub(ch);const s=e.distanceTo(t)*.5,o=-this.direction.dot(su),a=ou.dot(this.direction),l=-ou.dot(su),u=ou.lengthSq(),c=Math.abs(1-o*o);let h,f,p,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const _=1/c;h*=_,f*=_,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ch).addScaledVector(su,f),p}intersectSphere(e,t){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);const i=cr.dot(this.direction),r=cr.dot(cr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,_=t.y-o.y,v=t.z-o.z,d=i.x-o.x,g=i.y-o.y,y=i.z-o.z,S=Math.abs(l),A=Math.abs(u),T=Math.abs(c);let x,M,D,P,R,I,z,C,F,Z,G,H;if(S>=A&&S>=T?(D=l,I=h,F=m,H=d,l>=0?(x=u,M=c,P=f,R=p,z=_,C=v,Z=g,G=y):(x=c,M=u,P=p,R=f,z=v,C=_,Z=y,G=g)):A>=T?(D=u,I=f,F=_,H=g,u>=0?(x=c,M=l,P=p,R=h,z=v,C=m,Z=y,G=d):(x=l,M=c,P=h,R=p,z=m,C=v,Z=d,G=y)):(D=c,I=p,F=v,H=y,c>=0?(x=l,M=u,P=h,R=f,z=m,C=_,Z=d,G=g):(x=u,M=l,P=f,R=h,z=_,C=m,Z=g,G=d)),D===0)return null;const O=x/D,Y=M/D,K=1/D,$=P-O*I,xe=R-Y*I,W=z-O*F,le=C-Y*F,Se=Z-O*H,ue=G-Y*H,me=Se*le-ue*W,Ne=$*ue-xe*Se,Je=W*xe-le*$;if(r){if(me<0||Ne<0||Je<0)return null}else if((me<0||Ne<0||Je<0)&&(me>0||Ne>0||Je>0))return null;const ke=me+Ne+Je;if(ke===0)return null;const Ze=K*(me*I+Ne*F+Je*H);return(ke>0?Ze<0:Ze>0)?null:this.at(Ze/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vi extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Eg=new xt,gs=new Sy,au=new Yo,Tg=new N,lu=new N,uu=new N,cu=new N,fh=new N,fu=new N,Ag=new N,hu=new N;class qe extends Tt{constructor(e=new zt,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){fu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(fh.fromBufferAttribute(h,e),o?fu.addScaledVector(fh,c):fu.addScaledVector(fh.sub(t),c))}t.add(fu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),au.copy(i.boundingSphere),au.applyMatrix4(s),gs.copy(e.ray).recast(e.near),!(au.containsPoint(gs.origin)===!1&&(gs.intersectSphere(au,Tg)===null||gs.origin.distanceToSquared(Tg)>(e.far-e.near)**2))&&(Eg.copy(s).invert(),gs.copy(e.ray).applyMatrix4(Eg),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,A=y;S<A;S+=3){const T=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);r=du(this,d,e,i,u,c,h,T,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){const g=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);r=du(this,o,e,i,u,c,h,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,A=y;S<A;S+=3){const T=S,x=S+1,M=S+2;r=du(this,d,e,i,u,c,h,T,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){const g=v,y=v+1,S=v+2;r=du(this,o,e,i,u,c,h,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function kw(n,e,t,i,r,s,o,a){let l;if(e.side===sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Us,a),l===null)return null;hu.copy(a),hu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(hu);return u<t.near||u>t.far?null:{distance:u,point:hu.clone(),object:n}}function du(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,lu),n.getVertexPosition(l,uu),n.getVertexPosition(u,cu);const c=kw(n,e,t,i,lu,uu,cu,Ag);if(c){const h=new N;mi.getBarycoord(Ag,lu,uu,cu,h),r&&(c.uv=mi.getInterpolatedAttribute(r,a,l,u,h,new pe)),s&&(c.uv1=mi.getInterpolatedAttribute(s,a,l,u,h,new pe)),o&&(c.normal=mi.getInterpolatedAttribute(o,a,l,u,h,new N),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new N,materialIndex:0};mi.getNormal(lu,uu,cu,f.normal),c.face=f,c.barycoord=h}return c}class My extends En{constructor(e=null,t=1,i=1,r,s,o,a,l,u=cn,c=cn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bg extends Tn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const no=new xt,Rg=new xt,pu=[],Cg=new fs,Bw=new xt,fa=new qe,ha=new Yo;class kc extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Bw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),Cg.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(Cg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),ha.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),e.ray.intersectsSphere(ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,no),Rg.multiplyMatrices(i,no),fa.matrixWorld=Rg,fa.raycast(e,pu);for(let o=0,a=pu.length;o<a;o++){const l=pu[o];l.instanceId=s,l.object=this,t.push(l)}pu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new My(new Float32Array(r*this.count),r,this.count,ym,Ni));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vs=new Yo,zw=new pe(.5,.5),mu=new N;class pl{constructor(e=new Br,t=new Br,i=new Br,r=new Br,s=new Br,o=new Br){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],_=s[9],v=s[10],d=s[11],g=s[12],y=s[13],S=s[14],A=s[15];if(r[0].setComponents(u-o,p-c,d-m,A-g).normalize(),r[1].setComponents(u+o,p+c,d+m,A+g).normalize(),r[2].setComponents(u+a,p+h,d+_,A+y).normalize(),r[3].setComponents(u-a,p-h,d-_,A-y).normalize(),i)r[4].setComponents(l,f,v,S).normalize(),r[5].setComponents(u-l,p-f,d-v,A-S).normalize();else if(r[4].setComponents(u-l,p-f,d-v,A-S).normalize(),t===Di)r[5].setComponents(u+l,p+f,d+v,A+S).normalize();else if(t===dl)r[5].setComponents(l,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=zw.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(mu.x=r.normal.x>0?e.max.x:e.min.x,mu.y=r.normal.y>0?e.max.y:e.min.y,mu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pg=new xt;class bm{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Pg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new pl),i[r].setFromProjectionMatrix(Pg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new bm().copy(this)}}class wy extends ir{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lg=new xt,sp=new Sy,gu=new Yo,vu=new N;class Gw extends Tt{constructor(e=new zt,t=new wy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gu.copy(i.boundingSphere),gu.applyMatrix4(r),gu.radius+=s,e.ray.intersectsSphere(gu)===!1)return;Lg.copy(r).invert(),sp.copy(e.ray).applyMatrix4(Lg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,_=p;m<_;m++){const v=u.getX(m);vu.fromBufferAttribute(h,v),Ig(vu,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,_=p;m<_;m++)vu.fromBufferAttribute(h,m),Ig(vu,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ig(n,e,t,i,r,s,o){const a=sp.distanceSqToPoint(n);if(a<t){const l=new N;sp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ey extends En{constructor(e=[],t=Uo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hw extends En{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ko extends En{constructor(e,t,i=er,r,s,o,a=cn,l=cn,u,c=os,h=1){if(c!==os&&c!==$r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Em(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ty extends ko{constructor(e,t=er,i=Uo,r,s,o=cn,a=cn,l,u=os){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ay extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ji extends zt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2));function m(_,v,d,g,y,S,A,T,x,M,D){const P=S/x,R=A/M,I=S/2,z=A/2,C=T/2,F=x+1,Z=M+1;let G=0,H=0;const O=new N;for(let Y=0;Y<Z;Y++){const K=Y*R-z;for(let $=0;$<F;$++){const xe=$*P-I;O[_]=xe*g,O[v]=K*y,O[d]=C,u.push(O.x,O.y,O.z),O[_]=0,O[v]=0,O[d]=T>0?1:-1,c.push(O.x,O.y,O.z),h.push($/x),h.push(1-Y/M),G+=1}}for(let Y=0;Y<M;Y++)for(let K=0;K<x;K++){const $=f+K+F*Y,xe=f+K+F*(Y+1),W=f+(K+1)+F*(Y+1),le=f+(K+1)+F*Y;l.push($,xe,le),l.push(xe,W,le),H+=6}a.addGroup(p,H,D),p+=H,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class uf extends zt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new N,c=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends zt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let m=0;const _=[],v=i/2;let d=0;g(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2));function g(){const S=new N,A=new N;let T=0;const x=(t-e)/i;for(let M=0;M<=s;M++){const D=[],P=M/s,R=P*(t-e)+e;for(let I=0;I<=r;I++){const z=I/r,C=z*l+a,F=Math.sin(C),Z=Math.cos(C);A.x=R*F,A.y=-P*i+v,A.z=R*Z,h.push(A.x,A.y,A.z),S.set(F,x,Z).normalize(),f.push(S.x,S.y,S.z),p.push(z,1-P),D.push(m++)}_.push(D)}for(let M=0;M<r;M++)for(let D=0;D<s;D++){const P=_[D][M],R=_[D+1][M],I=_[D+1][M+1],z=_[D][M+1];(e>0||D!==0)&&(c.push(P,R,z),T+=3),(t>0||D!==s-1)&&(c.push(R,I,z),T+=3)}u.addGroup(d,T,0),d+=T}function y(S){const A=m,T=new pe,x=new N;let M=0;const D=S===!0?e:t,P=S===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,v*P,0),f.push(0,P,0),p.push(.5,.5),m++;const R=m;for(let I=0;I<=r;I++){const C=I/r*l+a,F=Math.cos(C),Z=Math.sin(C);x.x=D*Z,x.y=v*P,x.z=D*F,h.push(x.x,x.y,x.z),f.push(0,P,0),T.x=F*.5+.5,T.y=Z*.5*P+.5,p.push(T.x,T.y),m++}for(let I=0;I<r;I++){const z=A+I,C=R+I;S===!0?c.push(C,C+1,z):c.push(C+1,C,z),M+=3}u.addGroup(d,M,S===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rm extends Ct{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Rm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new pe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,l=new xt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new N)}s[0]=new N,o[0]=new N;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(st(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(st(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Cm extends ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vw extends Cm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Ng=new N,Dg=new N,hh=new Pm,dh=new Pm,ph=new Pm;class by extends ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Dg.subVectors(r[0],r[1]).add(r[0]),u=Dg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Ng.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ng),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(c),p);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),hh.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,_,v),dh.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,_,v),ph.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,_,v)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),dh.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),ph.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(hh.calc(l),dh.calc(l),ph.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ug(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Ww(n,e){const t=1-n;return t*t*e}function Xw(n,e){return 2*(1-n)*n*e}function Yw(n,e){return n*n*e}function Ha(n,e,t,i){return Ww(n,e)+Xw(n,t)+Yw(n,i)}function qw(n,e){const t=1-n;return t*t*t*e}function $w(n,e){const t=1-n;return 3*t*t*n*e}function Kw(n,e){return 3*(1-n)*n*n*e}function Zw(n,e){return n*n*n*e}function Va(n,e,t,i,r){return qw(n,e)+$w(n,t)+Kw(n,i)+Zw(n,r)}class Ry extends ki{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Va(e,r.x,s.x,o.x,a.x),Va(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jw extends ki{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Va(e,r.x,s.x,o.x,a.x),Va(e,r.y,s.y,o.y,a.y),Va(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cy extends ki{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qw extends ki{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Py extends ki{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ha(e,r.x,s.x,o.x),Ha(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ly extends ki{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ha(e,r.x,s.x,o.x),Ha(e,r.y,s.y,o.y),Ha(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iy extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Ug(a,l.x,u.x,c.x,h.x),Ug(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new pe().fromArray(r))}return this}}var Bc=Object.freeze({__proto__:null,ArcCurve:Vw,CatmullRomCurve3:by,CubicBezierCurve:Ry,CubicBezierCurve3:Jw,EllipseCurve:Cm,LineCurve:Cy,LineCurve3:Qw,QuadraticBezierCurve:Py,QuadraticBezierCurve3:Ly,SplineCurve:Iy});class jw extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Bc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Bo extends jw{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Cy(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Py(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Ry(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Iy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Cm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Cs extends Bo{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Bo().fromJSON(r))}return this}}function eE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Ny(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=sE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return ml(s,o,t,a,l,u,0),o}function Ny(n,e,t,i,r){let s;if(r===gE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Fg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Fg(o/i|0,n[o],n[o+1],s);return s&&zo(s,s.next)&&(vl(s),s=s.next),s}function Os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zo(t,t.next)||Dt(t.prev,t,t.next)===0)){if(vl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ml(n,e,t,i,r,s,o){if(!n)return;!o&&s&&cE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?nE(n,i,r,s):tE(n)){e.push(l.i,n.i,u.i),vl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=iE(Os(n),e),ml(n,e,t,i,r,s,2)):o===2&&rE(n,e,t,i,r,s):ml(Os(n),e,t,i,r,s,1);break}}}function tE(n){const e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=p&&ba(r,a,s,l,o,u,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function nE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Dt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),m=Math.min(c,h,f),_=Math.max(a,l,u),v=Math.max(c,h,f),d=op(p,m,e,t,i),g=op(_,v,e,t,i);let y=n.prevZ,S=n.nextZ;for(;y&&y.z>=d&&S&&S.z<=g;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&ba(a,c,l,h,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=_&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&ba(a,c,l,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&ba(a,c,l,h,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=g;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&ba(a,c,l,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function iE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!zo(i,r)&&Uy(i,t,t.next,r)&&gl(i,r)&&gl(r,i)&&(e.push(i.i,t.i,r.i),vl(t),vl(t.next),t=n=r),t=t.next}while(t!==n);return Os(t)}function rE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dE(o,a)){let l=Fy(o,a);o=Os(o,o.next),l=Os(l,l.next),ml(o,e,t,i,r,s,0),ml(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function sE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Ny(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(hE(u))}r.sort(oE);for(let s=0;s<r.length;s++)t=aE(r[s],t);return t}function oE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function aE(n,e){const t=lE(n,e);if(!t)return e;const i=Fy(t,n);return Os(i,i.next),Os(t,t.next)}function lE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(zo(n,t))return t;do{if(zo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Dy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);gl(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&uE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function uE(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function cE(n,e,t,i){let r=n;do r.z===0&&(r.z=op(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,fE(r)}function fE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function op(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Dy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ba(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Dy(n,e,t,i,r,s,o,a)}function dE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!pE(n,e)&&(gl(n,e)&&gl(e,n)&&mE(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||zo(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zo(n,e){return n.x===e.x&&n.y===e.y}function Uy(n,e,t,i){const r=xu(Dt(n,e,t)),s=xu(Dt(n,e,i)),o=xu(Dt(t,i,n)),a=xu(Dt(t,i,e));return!!(r!==s&&o!==a||r===0&&_u(n,t,e)||s===0&&_u(n,i,e)||o===0&&_u(t,n,i)||a===0&&_u(t,e,i))}function _u(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xu(n){return n>0?1:n<0?-1:0}function pE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Uy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function gl(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function mE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Fy(n,e){const t=ap(n.i,n.x,n.y),i=ap(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Fg(n,e,t,i){const r=ap(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function vl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ap(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class vE{static triangulate(e,t,i=2){return eE(e,t,i)}}class xo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return xo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Og(e),kg(i,e);let o=e.length;t.forEach(Og);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,kg(i,t[l]);const a=vE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Og(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class is extends zt{constructor(e=new Cs([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:_E;let y,S=!1,A,T,x,M;if(d){y=d.getSpacedPoints(c),S=!0,f=!1;const Q=d.isCatmullRomCurve3?d.closed:!1;A=d.computeFrenetFrames(c,Q),T=new N,x=new N,M=new N}f||(v=0,p=0,m=0,_=0);const D=a.extractPoints(u);let P=D.shape;const R=D.holes;if(!xo.isClockWise(P)){P=P.reverse();for(let Q=0,he=R.length;Q<he;Q++){const ge=R[Q];xo.isClockWise(ge)&&(R[Q]=ge.reverse())}}function z(Q){const ge=10000000000000001e-36;let de=Q[0];for(let _e=1;_e<=Q.length;_e++){const $e=_e%Q.length,Oe=Q[$e],Ke=Oe.x-de.x,je=Oe.y-de.y,rt=Ke*Ke+je*je,k=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(de.x),Math.abs(de.y)),yt=ge*k*k;if(rt<=yt){Q.splice($e,1),_e--;continue}de=Oe}}z(P),R.forEach(z);const C=R.length,F=P;for(let Q=0;Q<C;Q++){const he=R[Q];P=P.concat(he)}function Z(Q,he,ge){return he||dt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(he,ge)}const G=P.length;function H(Q,he,ge){let de,_e,$e;const Oe=Q.x-he.x,Ke=Q.y-he.y,je=ge.x-Q.x,rt=ge.y-Q.y,k=Oe*Oe+Ke*Ke,yt=Oe*rt-Ke*je;if(Math.abs(yt)>Number.EPSILON){const Ye=Math.sqrt(k),ft=Math.sqrt(je*je+rt*rt),V=he.x-Ke/Ye,ve=he.y+Oe/Ye,ae=ge.x-rt/ft,Le=ge.y+je/ft,b=((ae-V)*rt-(Le-ve)*je)/(Oe*rt-Ke*je);de=V+Oe*b-Q.x,_e=ve+Ke*b-Q.y;const w=de*de+_e*_e;if(w<=2)return new pe(de,_e);$e=Math.sqrt(w/2)}else{let Ye=!1;Oe>Number.EPSILON?je>Number.EPSILON&&(Ye=!0):Oe<-Number.EPSILON?je<-Number.EPSILON&&(Ye=!0):Math.sign(Ke)===Math.sign(rt)&&(Ye=!0),Ye?(de=-Ke,_e=Oe,$e=Math.sqrt(k)):(de=Oe,_e=Ke,$e=Math.sqrt(k/2))}return new pe(de/$e,_e/$e)}const O=[];for(let Q=0,he=F.length,ge=he-1,de=Q+1;Q<he;Q++,ge++,de++)ge===he&&(ge=0),de===he&&(de=0),O[Q]=H(F[Q],F[ge],F[de]);const Y=[];let K,$=O.concat();for(let Q=0,he=C;Q<he;Q++){const ge=R[Q];K=[];for(let de=0,_e=ge.length,$e=_e-1,Oe=de+1;de<_e;de++,$e++,Oe++)$e===_e&&($e=0),Oe===_e&&(Oe=0),K[de]=H(ge[de],ge[$e],ge[Oe]);Y.push(K),$=$.concat(K)}let xe;if(v===0)xe=xo.triangulateShape(F,R);else{const Q=[],he=[];for(let ge=0;ge<v;ge++){const de=ge/v,_e=p*Math.cos(de*Math.PI/2),$e=m*Math.sin(de*Math.PI/2)+_;for(let Oe=0,Ke=F.length;Oe<Ke;Oe++){const je=Z(F[Oe],O[Oe],$e);Ne(je.x,je.y,-_e),de===0&&Q.push(je)}for(let Oe=0,Ke=C;Oe<Ke;Oe++){const je=R[Oe];K=Y[Oe];const rt=[];for(let k=0,yt=je.length;k<yt;k++){const Ye=Z(je[k],K[k],$e);Ne(Ye.x,Ye.y,-_e),de===0&&rt.push(Ye)}de===0&&he.push(rt)}}xe=xo.triangulateShape(Q,he)}const W=xe.length,le=m+_;for(let Q=0;Q<G;Q++){const he=f?Z(P[Q],$[Q],le):P[Q];S?(x.copy(A.normals[0]).multiplyScalar(he.x),T.copy(A.binormals[0]).multiplyScalar(he.y),M.copy(y[0]).add(x).add(T),Ne(M.x,M.y,M.z)):Ne(he.x,he.y,0)}for(let Q=1;Q<=c;Q++)for(let he=0;he<G;he++){const ge=f?Z(P[he],$[he],le):P[he];S?(x.copy(A.normals[Q]).multiplyScalar(ge.x),T.copy(A.binormals[Q]).multiplyScalar(ge.y),M.copy(y[Q]).add(x).add(T),Ne(M.x,M.y,M.z)):Ne(ge.x,ge.y,h/c*Q)}for(let Q=v-1;Q>=0;Q--){const he=Q/v,ge=p*Math.cos(he*Math.PI/2),de=m*Math.sin(he*Math.PI/2)+_;for(let _e=0,$e=F.length;_e<$e;_e++){const Oe=Z(F[_e],O[_e],de);Ne(Oe.x,Oe.y,h+ge)}for(let _e=0,$e=R.length;_e<$e;_e++){const Oe=R[_e];K=Y[_e];for(let Ke=0,je=Oe.length;Ke<je;Ke++){const rt=Z(Oe[Ke],K[Ke],de);S?Ne(rt.x,rt.y+y[c-1].y,y[c-1].x+ge):Ne(rt.x,rt.y,h+ge)}}}Se(),ue();function Se(){const Q=r.length/3;if(f){let he=0,ge=G*he;for(let de=0;de<W;de++){const _e=xe[de];Je(_e[2]+ge,_e[1]+ge,_e[0]+ge)}he=c+v*2,ge=G*he;for(let de=0;de<W;de++){const _e=xe[de];Je(_e[0]+ge,_e[1]+ge,_e[2]+ge)}}else{for(let he=0;he<W;he++){const ge=xe[he];Je(ge[2],ge[1],ge[0])}for(let he=0;he<W;he++){const ge=xe[he];Je(ge[0]+G*c,ge[1]+G*c,ge[2]+G*c)}}i.addGroup(Q,r.length/3-Q,0)}function ue(){const Q=r.length/3;let he=0;me(F,he),he+=F.length;for(let ge=0,de=R.length;ge<de;ge++){const _e=R[ge];me(_e,he),he+=_e.length}i.addGroup(Q,r.length/3-Q,1)}function me(Q,he){let ge=Q.length;for(;--ge>=0;){const de=ge;let _e=ge-1;_e<0&&(_e=Q.length-1);for(let $e=0,Oe=c+v*2;$e<Oe;$e++){const Ke=G*$e,je=G*($e+1),rt=he+de+Ke,k=he+_e+Ke,yt=he+_e+je,Ye=he+de+je;ke(rt,k,yt,Ye)}}}function Ne(Q,he,ge){l.push(Q),l.push(he),l.push(ge)}function Je(Q,he,ge){Ze(Q),Ze(he),Ze(ge);const de=r.length/3,_e=g.generateTopUV(i,r,de-3,de-2,de-1);Ue(_e[0]),Ue(_e[1]),Ue(_e[2])}function ke(Q,he,ge,de){Ze(Q),Ze(he),Ze(de),Ze(he),Ze(ge),Ze(de);const _e=r.length/3,$e=g.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);Ue($e[0]),Ue($e[1]),Ue($e[3]),Ue($e[1]),Ue($e[2]),Ue($e[3])}function Ze(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function Ue(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return xE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Bc[r.type]().fromJSON(r)),new is(i,e.options)}}const _E={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],_=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new pe(o,1-l),new pe(u,1-h),new pe(f,1-m),new pe(_,1-d)]:[new pe(a,1-l),new pe(c,1-h),new pe(p,1-m),new pe(v,1-d)]}};function xE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class _l extends zt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new N,f=new pe,p=new N,m=new N,_=new N;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let g=0;g<=t;g++){const y=i+g*c*r,S=Math.sin(y),A=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*S,h.y=e[T].y,h.z=e[T].x*A,o.push(h.x,h.y,h.z),f.x=g/t,f.y=T/(e.length-1),a.push(f.x,f.y);const x=l[3*T+0]*S,M=l[3*T+1],D=l[3*T+0]*A;u.push(x,M,D)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const S=y+g*e.length,A=S,T=S+e.length,x=S+e.length+1,M=S+1;s.push(A,T,M),s.push(x,M,T)}this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _l(e.points,e.segments,e.phiStart,e.phiLength)}}class Kt extends zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],m=[],_=[],v=[];for(let d=0;d<c;d++){const g=d*f-o;for(let y=0;y<u;y++){const S=y*h-s;m.push(S,-g,0),_.push(0,0,1),v.push(y/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const y=g+u*d,S=g+u*(d+1),A=g+1+u*(d+1),T=g+1+u*d;p.push(y,S,T),p.push(S,A,T)}this.setIndex(p),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lm extends zt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const f=(t-e)/r,p=new N,m=new pe;for(let _=0;_<=r;_++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}h+=f}for(let _=0;_<r;_++){const v=_*(i+1);for(let d=0;d<i;d++){const g=d+v,y=g,S=g+i+1,A=g+i+2,T=g+1;a.push(y,S,T),a.push(S,A,T)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kt extends zt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new N,f=new N,p=[],m=[],_=[],v=[];for(let d=0;d<=i;d++){const g=[],y=d/i,S=o+y*a,A=e*Math.cos(S),T=Math.sqrt(e*e-A*A);let x=0;d===0&&o===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const D=M/t,P=r+D*s;h.x=-T*Math.cos(P),h.y=A,h.z=T*Math.sin(P),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),v.push(D+x,1-y),g.push(u++)}c.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const y=c[d][g+1],S=c[d][g],A=c[d+1][g],T=c[d+1][g+1];(d!==0||o>0)&&p.push(y,S,T),(d!==i-1||l<Math.PI)&&p.push(S,A,T)}this.setIndex(p),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ti extends zt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new N,p=new N,m=new N;for(let _=0;_<=i;_++){const v=o+_/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(p,f).normalize(),c.push(m.x,m.y,m.z),h.push(d/r),h.push(_/i)}}for(let _=1;_<=i;_++)for(let v=1;v<=r;v++){const d=(r+1)*_+v-1,g=(r+1)*(_-1)+v-1,y=(r+1)*(_-1)+v,S=(r+1)*_+v;l.push(d,g,S),l.push(g,y,S)}this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class cf extends zt{constructor(e=new Ly(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,u=new pe;let c=new N;const h=[],f=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2));function _(){for(let y=0;y<t;y++)v(y);v(s===!1?t:0),g(),d()}function v(y){c=e.getPointAt(y/t,c);const S=o.normals[y],A=o.binormals[y];for(let T=0;T<=r;T++){const x=T/r*Math.PI*2,M=Math.sin(x),D=-Math.cos(x);l.x=D*S.x+M*A.x,l.y=D*S.y+M*A.y,l.z=D*S.z+M*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let S=1;S<=r;S++){const A=(r+1)*(y-1)+(S-1),T=(r+1)*y+(S-1),x=(r+1)*y+S,M=(r+1)*(y-1)+S;m.push(A,T,M),m.push(T,x,M)}}function g(){for(let y=0;y<=t;y++)for(let S=0;S<=r;S++)u.x=y/t,u.y=S/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new cf(new Bc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Go(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Bg(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Bg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ln(n){const e={};for(let t=0;t<n.length;t++){const i=Go(n[t]);for(const r in i)e[r]=i[r]}return e}function Bg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function yE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const xl={clone:Go,merge:Ln};var SE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ME=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SE,this.fragmentShader=ME,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=yE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ky extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vt extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wE extends ir{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=of,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zg extends ir{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class EE extends ir{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=of,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TE extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AE extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Rl extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class By extends Rl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const mh=new xt,Gg=new N,Hg=new N;class Im{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gg),Hg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===dl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yu=new N,Su=new nr,Gi=new N;class zy extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yu,Su,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,Su,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(yu,Su,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,Su,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ur=new N,Vg=new pe,Wg=new pe;class Gn extends zy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(Vf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Vg,Wg),t.subVectors(Wg,Vg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class bE extends Im{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Fc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class RE extends Rl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new bE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class CE extends Im{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class Gy extends Rl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new CE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nm extends zy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class PE extends Im{constructor(){super(new Nm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zc extends Rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new PE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const io=-90,ro=1;class lp extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(io,ro,e,t);r.layers=this.layers,this.add(r);const s=new Gn(io,ro,e,t);s.layers=this.layers,this.add(s);const o=new Gn(io,ro,e,t);o.layers=this.layers,this.add(o);const a=new Gn(io,ro,e,t);a.layers=this.layers,this.add(a);const l=new Gn(io,ro,e,t);l.layers=this.layers,this.add(l);const u=new Gn(io,ro,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class LE extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class IE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=NE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function NE(){this._document.hidden===!1&&this.reset()}function Xg(n,e,t,i){const r=DE(i);switch(t){case sy:return n*e;case ym:return n*e/r.components*r.byteLength;case Sm:return n*e/r.components*r.byteLength;case Fs:return n*e*2/r.components*r.byteLength;case Mm:return n*e*2/r.components*r.byteLength;case oy:return n*e*3/r.components*r.byteLength;case Zi:return n*e*4/r.components*r.byteLength;case wm:return n*e*4/r.components*r.byteLength;case Zu:case Ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qu:case ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pd:case Id:return Math.max(n,16)*Math.max(e,8)/4;case Cd:case Ld:return Math.max(n,8)*Math.max(e,8)/2;case Nd:case Dd:case Fd:case Od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ud:case Pc:case kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $d:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jd:case ep:case tp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case np:case ip:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lc:case rp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function DE(n){switch(n){case ni:case ty:return{byteLength:1,components:1};case hl:case ny:case Fn:return{byteLength:2,components:1};case _m:case xm:return{byteLength:2,components:4};case er:case vm:case Ni:return{byteLength:4,components:1};case iy:case ry:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cm}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function UE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],_=h[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const _=h[p];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var FE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OE=`#ifdef USE_ALPHAHASH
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
#endif`,kE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HE=`#ifdef USE_AOMAP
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
#endif`,VE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WE=`#ifdef USE_BATCHING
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
#endif`,XE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$E=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KE=`#ifdef USE_IRIDESCENCE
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
#endif`,ZE=`#ifdef USE_BUMPMAP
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
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sT=`#define PI 3.141592653589793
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
} // validated`,oT=`vec3 transformedNormal = objectNormal;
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
#endif`,aT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fT="gl_FragColor = linearToOutputTexel( gl_FragColor );",hT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dT=`#ifdef USE_ENVMAP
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
#endif`,pT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mT=`#ifdef USE_ENVMAP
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
#endif`,gT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vT=`#ifdef USE_ENVMAP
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
#endif`,_T=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ST=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MT=`#ifdef USE_GRADIENTMAP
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
}`,wT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ET=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bT=`#ifdef USE_ENVMAP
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
#endif`,RT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,CT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IT=`PhysicalMaterial material;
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
#endif`,NT=`uniform sampler2D dfgLUT;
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
}`,DT=`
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
#endif`,UT=`#if defined( RE_IndirectDiffuse )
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
#endif`,FT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XT=`#if defined( USE_POINTS_UV )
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
#endif`,YT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$T=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KT=`#if defined( USE_MORPHCOLORS )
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
#endif`,ZT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JT=`#ifdef USE_MORPHTARGETS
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
#endif`,QT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r2=`#ifdef USE_NORMALMAP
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
#endif`,s2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y2=`float getShadowMask() {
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
}`,S2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,w2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E2=`#ifdef USE_SKINNING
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
#endif`,T2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C2=`#ifdef USE_TRANSMISSION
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
#endif`,P2=`#ifdef USE_TRANSMISSION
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
#endif`,L2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F2=`uniform sampler2D t2D;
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
}`,O2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k2=`uniform float backgroundBlurriness;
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`#include <common>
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
}`,H2=`#if DEPTH_PACKING == 3200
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
}`,V2=`#define DISTANCE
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
}`,W2=`#define DISTANCE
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
}`,X2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`uniform float scale;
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
}`,$2=`uniform vec3 diffuse;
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
}`,K2=`#include <common>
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
}`,Z2=`uniform vec3 diffuse;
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
}`,J2=`#define LAMBERT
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
}`,Q2=`#define LAMBERT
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
}`,j2=`#define MATCAP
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
}`,eA=`#define MATCAP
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
}`,tA=`#define NORMAL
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
}`,nA=`#define NORMAL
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
}`,iA=`#define PHONG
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
}`,rA=`#define PHONG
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
}`,sA=`#define STANDARD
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
}`,oA=`#define STANDARD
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
}`,aA=`#define TOON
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
}`,lA=`#define TOON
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
}`,uA=`uniform float size;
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
}`,cA=`uniform vec3 diffuse;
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
}`,fA=`#include <common>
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
}`,hA=`uniform vec3 color;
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
}`,dA=`uniform float rotation;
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
}`,pA=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:FE,alphahash_pars_fragment:OE,alphamap_fragment:kE,alphamap_pars_fragment:BE,alphatest_fragment:zE,alphatest_pars_fragment:GE,aomap_fragment:HE,aomap_pars_fragment:VE,batching_pars_vertex:WE,batching_vertex:XE,begin_vertex:YE,beginnormal_vertex:qE,bsdfs:$E,iridescence_fragment:KE,bumpmap_pars_fragment:ZE,clipping_planes_fragment:JE,clipping_planes_pars_fragment:QE,clipping_planes_pars_vertex:jE,clipping_planes_vertex:eT,color_fragment:tT,color_pars_fragment:nT,color_pars_vertex:iT,color_vertex:rT,common:sT,defaultnormal_vertex:oT,displacementmap_pars_vertex:aT,displacementmap_vertex:lT,emissivemap_fragment:uT,emissivemap_pars_fragment:cT,colorspace_fragment:fT,colorspace_pars_fragment:hT,envmap_fragment:dT,envmap_common_pars_fragment:pT,envmap_pars_fragment:mT,envmap_pars_vertex:gT,envmap_physical_pars_fragment:bT,envmap_vertex:vT,fog_vertex:_T,fog_pars_vertex:xT,fog_fragment:yT,fog_pars_fragment:ST,gradientmap_pars_fragment:MT,lightmap_pars_fragment:wT,lights_lambert_fragment:ET,lights_lambert_pars_fragment:TT,lights_pars_begin:AT,lights_toon_fragment:RT,lights_toon_pars_fragment:CT,lights_phong_fragment:PT,lights_phong_pars_fragment:LT,lights_physical_fragment:IT,lights_physical_pars_fragment:NT,lights_fragment_begin:DT,lights_fragment_maps:UT,lights_fragment_end:FT,lightprobes_pars_fragment:OT,logdepthbuf_fragment:kT,logdepthbuf_pars_fragment:BT,logdepthbuf_pars_vertex:zT,logdepthbuf_vertex:GT,map_fragment:HT,map_pars_fragment:VT,map_particle_fragment:WT,map_particle_pars_fragment:XT,metalnessmap_fragment:YT,metalnessmap_pars_fragment:qT,morphinstance_vertex:$T,morphcolor_vertex:KT,morphnormal_vertex:ZT,morphtarget_pars_vertex:JT,morphtarget_vertex:QT,normal_fragment_begin:jT,normal_fragment_maps:e2,normal_pars_fragment:t2,normal_pars_vertex:n2,normal_vertex:i2,normalmap_pars_fragment:r2,clearcoat_normal_fragment_begin:s2,clearcoat_normal_fragment_maps:o2,clearcoat_pars_fragment:a2,iridescence_pars_fragment:l2,opaque_fragment:u2,packing:c2,premultiplied_alpha_fragment:f2,project_vertex:h2,dithering_fragment:d2,dithering_pars_fragment:p2,roughnessmap_fragment:m2,roughnessmap_pars_fragment:g2,shadowmap_pars_fragment:v2,shadowmap_pars_vertex:_2,shadowmap_vertex:x2,shadowmask_pars_fragment:y2,skinbase_vertex:S2,skinning_pars_vertex:M2,skinning_vertex:w2,skinnormal_vertex:E2,specularmap_fragment:T2,specularmap_pars_fragment:A2,tonemapping_fragment:b2,tonemapping_pars_fragment:R2,transmission_fragment:C2,transmission_pars_fragment:P2,uv_pars_fragment:L2,uv_pars_vertex:I2,uv_vertex:N2,worldpos_vertex:D2,background_vert:U2,background_frag:F2,backgroundCube_vert:O2,backgroundCube_frag:k2,cube_vert:B2,cube_frag:z2,depth_vert:G2,depth_frag:H2,distance_vert:V2,distance_frag:W2,equirect_vert:X2,equirect_frag:Y2,linedashed_vert:q2,linedashed_frag:$2,meshbasic_vert:K2,meshbasic_frag:Z2,meshlambert_vert:J2,meshlambert_frag:Q2,meshmatcap_vert:j2,meshmatcap_frag:eA,meshnormal_vert:tA,meshnormal_frag:nA,meshphong_vert:iA,meshphong_frag:rA,meshphysical_vert:sA,meshphysical_frag:oA,meshtoon_vert:aA,meshtoon_frag:lA,points_vert:uA,points_frag:cA,shadow_vert:fA,shadow_frag:hA,sprite_vert:dA,sprite_frag:pA},De={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},qi={basic:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Ln([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Ln([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Ln([De.points,De.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Ln([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Ln([De.common,De.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Ln([De.sprite,De.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Ln([De.common,De.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Ln([De.lights,De.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};qi.physical={uniforms:Ln([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Mu={r:0,b:0,g:0},mA=new xt,Vy=new et;Vy.set(-1,0,0,0,1,0,0,0,1);function gA(n,e,t,i,r,s){const o=new Xe(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const S=g.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(g){let y=!1;const S=p(g);S===null?v(o,a):S&&S.isColor&&(v(S,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(g,y){const S=p(y);S&&S.isCubeTexture?(u===void 0&&(u=new qe(new ji(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Go(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mA.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Vy),u.material.toneMapped=ut.getTransfer(S.colorSpace)!==gt,(c!==S||h!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new qe(new Kt(2,2),new fn({name:"BackgroundMaterial",uniforms:Go(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==gt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(Mu,Oy(n)),t.buffers.color.setClear(Mu.r,Mu.g,Mu.b,y,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:_,dispose:d}}function vA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(R,I,z,C,F){let Z=!1;const G=h(R,C,z,I);s!==G&&(s=G,u(s.object)),Z=p(R,C,z,F),Z&&m(R,C,z,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(R,I,z,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function u(R){return n.bindVertexArray(R)}function c(R){return n.deleteVertexArray(R)}function h(R,I,z,C){const F=C.wireframe===!0;let Z=i[I.id];Z===void 0&&(Z={},i[I.id]=Z);const G=R.isInstancedMesh===!0?R.id:0;let H=Z[G];H===void 0&&(H={},Z[G]=H);let O=H[z.id];O===void 0&&(O={},H[z.id]=O);let Y=O[F];return Y===void 0&&(Y=f(l()),O[F]=Y),Y}function f(R){const I=[],z=[],C=[];for(let F=0;F<t;F++)I[F]=0,z[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,I,z,C){const F=s.attributes,Z=I.attributes;let G=0;const H=z.getAttributes();for(const O in H)if(H[O].location>=0){const K=F[O];let $=Z[O];if($===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),K===void 0||K.attribute!==$||$&&K.data!==$.data)return!0;G++}return s.attributesNum!==G||s.index!==C}function m(R,I,z,C){const F={},Z=I.attributes;let G=0;const H=z.getAttributes();for(const O in H)if(H[O].location>=0){let K=Z[O];K===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));const $={};$.attribute=K,K&&K.data&&($.data=K.data),F[O]=$,G++}s.attributes=F,s.attributesNum=G,s.index=C}function _(){const R=s.newAttributes;for(let I=0,z=R.length;I<z;I++)R[I]=0}function v(R){d(R,0)}function d(R,I){const z=s.newAttributes,C=s.enabledAttributes,F=s.attributeDivisors;z[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),F[R]!==I&&(n.vertexAttribDivisor(R,I),F[R]=I)}function g(){const R=s.newAttributes,I=s.enabledAttributes;for(let z=0,C=I.length;z<C;z++)I[z]!==R[z]&&(n.disableVertexAttribArray(z),I[z]=0)}function y(R,I,z,C,F,Z,G){G===!0?n.vertexAttribIPointer(R,I,z,F,Z):n.vertexAttribPointer(R,I,z,C,F,Z)}function S(R,I,z,C){_();const F=C.attributes,Z=z.getAttributes(),G=I.defaultAttributeValues;for(const H in Z){const O=Z[H];if(O.location>=0){let Y=F[H];if(Y===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){const K=Y.normalized,$=Y.itemSize,xe=e.get(Y);if(xe===void 0)continue;const W=xe.buffer,le=xe.type,Se=xe.bytesPerElement,ue=le===n.INT||le===n.UNSIGNED_INT||Y.gpuType===vm;if(Y.isInterleavedBufferAttribute){const me=Y.data,Ne=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Je=Y.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ke=0;ke<O.locationSize;ke++)d(O.location+ke,me.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ke=0;ke<O.locationSize;ke++)v(O.location+ke);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ke=0;ke<O.locationSize;ke++)y(O.location+ke,$/O.locationSize,le,K,Ne*Se,(Je+$/O.locationSize*ke)*Se,ue)}else{if(Y.isInstancedBufferAttribute){for(let me=0;me<O.locationSize;me++)d(O.location+me,Y.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let me=0;me<O.locationSize;me++)v(O.location+me);n.bindBuffer(n.ARRAY_BUFFER,W);for(let me=0;me<O.locationSize;me++)y(O.location+me,$/O.locationSize,le,K,$*Se,$/O.locationSize*me*Se,ue)}}else if(G!==void 0){const K=G[H];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(O.location,K);break;case 3:n.vertexAttrib3fv(O.location,K);break;case 4:n.vertexAttrib4fv(O.location,K);break;default:n.vertexAttrib1fv(O.location,K)}}}}g()}function A(){D();for(const R in i){const I=i[R];for(const z in I){const C=I[z];for(const F in C){const Z=C[F];for(const G in Z)c(Z[G].object),delete Z[G];delete C[F]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;const I=i[R.id];for(const z in I){const C=I[z];for(const F in C){const Z=C[F];for(const G in Z)c(Z[G].object),delete Z[G];delete C[F]}}delete i[R.id]}function x(R){for(const I in i){const z=i[I];for(const C in z){const F=z[C];if(F[R.id]===void 0)continue;const Z=F[R.id];for(const G in Z)c(Z[G].object),delete Z[G];delete F[R.id]}}}function M(R){for(const I in i){const z=i[I],C=R.isInstancedMesh===!0?R.id:0,F=z[C];if(F!==void 0){for(const Z in F){const G=F[Z];for(const H in G)c(G[H].object),delete G[H];delete F[Z]}delete z[C],Object.keys(z).length===0&&delete i[I]}}}function D(){P(),o=!0,s!==r&&(s=r,u(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:g}}function _A(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function xA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Zi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const M=x===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ni&&x!==Ni&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Qe("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:S,maxSamples:A,samples:T}}function yA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Br,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,_=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,y=g*4;let S=d.clippingState||null;l.value=S,S=c(m,f,y,p);for(let A=0;A!==y;++A)S[A]=t[A];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,m){const _=h!==null?h.length:0;let v=null;if(_!==0){if(v=l.value,m!==!0||v===null){const d=p+_*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,S=p;y!==_;++y,S+=4)o.copy(h[y]).applyMatrix4(g,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}class Dm extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ey(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ji(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Rs});s.uniforms.tEquirect.value=t;const o=new qe(r,s),a=t.minFilter;return t.minFilter===qr&&(t.minFilter=Vn),new lp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Yg=256,SA=3,MA=20,Wy=256,Xy=16,wA=3,EA=new N,TA=new Xe;class yl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lp(1,10,null),this._boxMesh=new qe(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=EA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(TA));const v=new lp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=_,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yg,gw(e))}_fromTexture(e,t){e.mapping===Uo||e.mapping===cl?this._setSize(e.image.length===0?Yg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=qg(e,!1,!1),i=Math.log2(e)-SA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Uo||e.mapping===cl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$g()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AA(),this._integrationMaterial=bA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Xy);for(let o=0;o<=i;o++){const a=yl.lodToRoughness(o,i);if(o>i-wA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Wy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function qg(n,e,t){return new Dm(n,{minFilter:qr,generateMipmaps:e,type:Fn,colorSpace:Ic,depthBuffer:t})}function Cl(n,e,t){return new fn({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:sn,blending:Rs,depthTest:!1,depthWrite:!1})}function AA(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wy}u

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
	`)}function bA(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xy}},`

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
	`)}function RA(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MA}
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
	`)}function $g(){return Cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kg(){return Cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function CA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Bf||p===zf)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new Dm(m.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",u),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===Bf||p===zf,_=p===Uo||p===cl;if(m||_){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new yl(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const g=f.image;return m&&g&&g.height>0||_&&g&&l(g)?(i===null&&(i=new yl(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function a(f,p){return p===Bf?f.mapping=Uo:p===zf&&(f.mapping=cl),f}function l(f){let p=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function PA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ec("WebGLRenderer: "+i+" extension not supported."),r}}}function LA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function c(m){const _=m.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function h(m){const _=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=_!==null?_.array.length:v.array.length/3-1,y=v.count>=65535?_y:vy,S=new y(Math.ceil(g/3)*6,1),A=S.array;if(_!==null){const x=_.array;d=_.version;for(let M=0,D=0;M<g;M+=3){const P=x[M+0],R=x[M+1],I=x[M+2];A[D++]=P,A[D++]=R,A[D++]=R,A[D++]=I,A[D++]=I,A[D++]=P}}else{d=v.version;for(let x=0,M=0;x<g;x+=3){const D=x+0,P=x+1,R=x+2;A[M++]=D,A[M++]=P,A[M++]=P,A[M++]=R,A[M++]=R,A[M++]=D}}S.version=d;const T=s.get(m);T&&e.remove(T),s.set(m,S)}function f(m){const _=s.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function IA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let _=0;for(let v=0;v<p;v++)_+=f[v];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function NA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function DA(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let P=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",P)};var p=P;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),v===!0&&(S=3);let A=a.attributes.position.count*S,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const x=new Float32Array(A*T*4*h),M=new py(x,A,T,h);M.type=Ni,M.needsUpdate=!0;const D=S*4;for(let R=0;R<h;R++){const I=d[R],z=g[R],C=y[R],F=A*T*4*R;for(let Z=0;Z<I.count;Z++){const G=Z*D;m===!0&&(r.fromBufferAttribute(I,Z),x[F+G+0]=r.x,x[F+G+1]=r.y,x[F+G+2]=r.z,x[F+G+3]=0),_===!0&&(r.fromBufferAttribute(z,Z),x[F+G+4]=r.x,x[F+G+5]=r.y,x[F+G+6]=r.z,x[F+G+7]=0),v===!0&&(r.fromBufferAttribute(C,Z),x[F+G+8]=r.x,x[F+G+9]=r.y,x[F+G+10]=r.z,x[F+G+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new pe(A,T)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function UA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const FA={[fm]:"LINEAR_TONE_MAPPING",[hm]:"REINHARD_TONE_MAPPING",[dm]:"CINEON_TONE_MAPPING",[af]:"ACES_FILMIC_TONE_MAPPING",[mm]:"AGX_TONE_MAPPING",[gm]:"NEUTRAL_TONE_MAPPING",[pm]:"CUSTOM_TONE_MAPPING"};function OA(n,e,t,i,r,s){const o=new On(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new zt;c.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ct([0,2,0,0,2,0],2));const h=new ky({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qe(c,h),p=new Nm(-1,1,1,-1,0,1);let m=null,_=null,v=!1,d,g=null,y=[],S=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<y.length;x++){const M=y[x];M.setSize&&M.setSize(A,T)}},this.setEffects=function(A){y=A,S=y.length>0&&y[0].isRenderPass===!0;const T=o.width,x=o.height;y.length>0&&a===null&&(a=new On(T,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new On(T,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(D=>D.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new ko(T,x),s===!0&&(u.format=$r,u.type=Fo)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let D=0;D<y.length;D++){const P=y[D];P.setSize&&P.setSize(T,x),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(A,T){if(v||A.toneMapping===Sr&&y.length===0)return!1;if(g=T,T!==null){const x=T.width,M=T.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return S===!1&&A.setRenderTarget(o),d=A.toneMapping,A.toneMapping=Sr,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=d,v=!0;let x=o,M=a;for(let D=0;D<y.length;D++){const P=y[D];P.enabled!==!1&&(P.render(A,M,x,T),P.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(m!==A.outputColorSpace||_!==A.toneMapping){m=A.outputColorSpace,_=A.toneMapping,h.defines={},ut.getTransfer(m)===gt&&(h.defines.SRGB_TRANSFER="");const D=FA[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(g),A.render(f,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Yy=new En,qy=new ko(1,1),$y=new Ty(1),Ky=new py,Zy=new Mw,Jy=new Ey,Zg=[],Jg=[],Qg=new Float32Array(16),jg=new Float32Array(9),ev=new Float32Array(4);function qo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Zg[r];if(s===void 0&&(s=new Float32Array(r),Zg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ff(n,e){let t=Jg[e];t===void 0&&(t=new Int32Array(e),Jg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function BA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function zA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function GA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function HA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;ev.set(i),n.uniformMatrix2fv(this.addr,!1,ev),Qt(t,i)}}function VA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;jg.set(i),n.uniformMatrix3fv(this.addr,!1,jg),Qt(t,i)}}function WA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Qg.set(i),n.uniformMatrix4fv(this.addr,!1,Qg),Qt(t,i)}}function XA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function YA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function qA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function $A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function KA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function JA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function QA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function hf(n){return n.version===0&&(n.compareFunction=uy,n.needsUpdate=!0),n}function jA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=hf(qy):s=Yy,t.setTexture2D(e||s,r)}function eb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Zy,r)}function tb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=hf($y):s=Jy,t.setTextureCube(e||s,r)}function nb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ky,r)}function ib(n){switch(n){case 5126:return kA;case 35664:return BA;case 35665:return zA;case 35666:return GA;case 35674:return HA;case 35675:return VA;case 35676:return WA;case 5124:case 35670:return XA;case 35667:case 35671:return YA;case 35668:case 35672:return qA;case 35669:case 35673:return $A;case 5125:return KA;case 36294:return ZA;case 36295:return JA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}function rb(n,e){n.uniform1fv(this.addr,e)}function sb(n,e){const t=qo(e,this.size,2);n.uniform2fv(this.addr,t)}function ob(n,e){const t=qo(e,this.size,3);n.uniform3fv(this.addr,t)}function ab(n,e){const t=qo(e,this.size,4);n.uniform4fv(this.addr,t)}function lb(n,e){const t=qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ub(n,e){const t=qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cb(n,e){const t=qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fb(n,e){n.uniform1iv(this.addr,e)}function hb(n,e){n.uniform2iv(this.addr,e)}function db(n,e){n.uniform3iv(this.addr,e)}function pb(n,e){n.uniform4iv(this.addr,e)}function mb(n,e){n.uniform1uiv(this.addr,e)}function gb(n,e){n.uniform2uiv(this.addr,e)}function vb(n,e){n.uniform3uiv(this.addr,e)}function _b(n,e){n.uniform4uiv(this.addr,e)}function xb(n,e,t){const i=this.cache,r=e.length,s=ff(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=hf(qy):o=Yy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function yb(n,e,t){const i=this.cache,r=e.length,s=ff(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Zy,s[o])}function Sb(n,e,t){const i=this.cache,r=e.length,s=ff(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=hf($y):o=Jy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Mb(n,e,t){const i=this.cache,r=e.length,s=ff(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ky,s[o])}function wb(n){switch(n){case 5126:return rb;case 35664:return sb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return ub;case 35676:return cb;case 5124:case 35670:return fb;case 35667:case 35671:return hb;case 35668:case 35672:return db;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return vb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Mb}}class Eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ib(t.type)}}class Tb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wb(t.type)}}class Ab{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const gh=/(\w+)(\])?(\[|\.)?/g;function tv(n,e){n.seq.push(e),n.map[e.id]=e}function bb(n,e,t){const i=n.name,r=i.length;for(gh.lastIndex=0;;){const s=gh.exec(i),o=gh.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){tv(t,u===void 0?new Eb(a,n,e):new Tb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ab(a),tv(t,h)),t=h}}}class tc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);bb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function nv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Rb=37297;let Cb=0;function Pb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const iv=new et;function Lb(n){ut._getMatrix(iv,ut.workingColorSpace,n);const e=`mat3( ${iv.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Nc:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Pb(n.getShaderSource(e),a)}else return s}function Ib(n,e){const t=Lb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Nb={[fm]:"Linear",[hm]:"Reinhard",[dm]:"Cineon",[af]:"ACESFilmic",[mm]:"AgX",[gm]:"Neutral",[pm]:"Custom"};function Db(n,e){const t=Nb[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wu=new N;function Ub(){ut.getLuminanceCoefficients(wu);const n=wu.x.toFixed(4),e=wu.y.toFixed(4),t=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Ob(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ra(n){return n!==""}function sv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ov(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(n){return n.replace(Bb,zb)}function zb(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return up(t)}const Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function av(n){return n.replace(Gb,Hb)}function Hb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Vb={[Ku]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function Wb(n){return Vb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Xb={[cl]:"ENVMAP_MODE_REFRACTION"};function Yb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qb={[of]:"ENVMAP_BLENDING_MULTIPLY",[ew]:"ENVMAP_BLENDING_MIX",[tw]:"ENVMAP_BLENDING_ADD"};function $b(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qb[n.combine]||"ENVMAP_BLENDING_NONE"}function Kb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Wb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Yb(t),h=$b(t),f=Fb(t),p=Ob(s),m=r.createProgram();let _,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),v.length>0&&(v+=`
`)):(_=[lv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),v=[lv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sr?"#define TONE_MAPPING":"",t.toneMapping!==Sr?it.tonemapping_pars_fragment:"",t.toneMapping!==Sr?Db("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Ib("linearToOutputTexel",t.outputColorSpace),Ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=up(o),o=sv(o,t),o=ov(o,t),a=up(a),a=sv(a,t),a=ov(a,t),o=av(o),a=av(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===lg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+_+o,y=d+v+a,S=nv(r,r.VERTEX_SHADER,g),A=nv(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,A),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(P){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(S)||"",z=r.getShaderInfoLog(A)||"",C=R.trim(),F=I.trim(),Z=z.trim();let G=!0,H=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,A);else{const O=rv(r,S,"vertex"),Y=rv(r,A,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+O+`
`+Y)}else C!==""?Qe("WebGLProgram: Program Info Log:",C):(F===""||Z==="")&&(H=!1);H&&(P.diagnostics={runnable:G,programLog:C,vertexShader:{log:F,prefix:_},fragmentShader:{log:Z,prefix:v}})}r.deleteShader(S),r.deleteShader(A),x=new tc(r,m),M=kb(r,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,Rb)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}let Zb=0;class Jb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Qb(e),t.set(e,i)),i}}class Qb{constructor(e){this.id=Zb++,this.code=e,this.usedTimes=0}}function jb(n){return n===Fs||n===Pc||n===Lc}function eR(n,e,t,i,r,s){const o=new my,a=new Jb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,D,P,R,I){const z=P.fog,C=R.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||F,Z),H=f[x.type];let O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&Qe("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));const Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,K=Y!==void 0?Y.length:0;let $=0;C.morphAttributes.position!==void 0&&($=1),C.morphAttributes.normal!==void 0&&($=2),C.morphAttributes.color!==void 0&&($=3);let xe,W,le,Se;if(H){const Ae=qi[H];xe=Ae.vertexShader,W=Ae.fragmentShader}else{xe=x.vertexShader,W=x.fragmentShader;const Ae=a.getVertexShaderStage(x),nt=a.getFragmentShaderStage(x);a.update(x,Ae,nt),le=Ae.id,Se=nt.id}const ue=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,Je=R.isBatchedMesh===!0,ke=!!x.map,Ze=!!x.matcap,Ue=!!G,Q=Ue&&G.isPMREMTexture===!0,he=!!x.aoMap,ge=!!x.lightMap,de=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,$e=!!x.displacementMap,Oe=!!x.emissiveMap,Ke=!!x.metalnessMap,je=!!x.roughnessMap,rt=x.anisotropy>0,k=x.clearcoat>0,yt=x.diffuseRoughness>0,Ye=x.dispersion>0,ft=x.retroreflectivity>0,V=x.iridescence>0,ve=x.sheen>0,ae=x.transmission>0,Le=rt&&!!x.anisotropyMap,b=k&&!!x.clearcoatMap,w=k&&!!x.clearcoatNormalMap,X=k&&!!x.clearcoatRoughnessMap,ce=yt&&!!x.diffuseRoughnessMap,te=V&&!!x.iridescenceMap,ye=V&&!!x.iridescenceThicknessMap,Re=ve&&!!x.sheenColorMap,re=ve&&!!x.sheenRoughnessMap,oe=!!x.specularMap,we=!!x.specularColorMap,L=!!x.specularIntensityMap,se=ae&&!!x.transmissionMap,ie=ae&&!!x.thicknessMap,be=!!x.gradientMap,Ee=!!x.alphaMap,U=x.alphaTest>0,ee=!!x.alphaHash,fe=!!x.extensions;let q=Sr;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(q=n.toneMapping);const Me=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ze={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:W,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Je,batchingColor:Je&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:Ze,envMap:Ue,envMapMode:Ue&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?Me.length-1:null,envMapSize:Q?Me[0].width:null,aoMap:he,lightMap:ge,bumpMap:de,normalMap:_e,displacementMap:$e,emissiveMap:Oe,normalMapObjectSpace:_e&&x.normalMapType===rw,normalMapTangentSpace:_e&&x.normalMapType===Oo,packedNormalMap:_e&&x.normalMapType===Oo&&jb(x.normalMap.format),metalnessMap:Ke,roughnessMap:je,anisotropy:rt,anisotropyMap:Le,clearcoat:k,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:yt,diffuseRoughnessMap:ce,dispersion:Ye,retroreflection:ft,iridescence:V,iridescenceMap:te,iridescenceThicknessMap:ye,sheen:ve,sheenColorMap:Re,sheenRoughnessMap:re,specularMap:oe,specularColorMap:we,specularIntensityMap:L,transmission:ae,transmissionMap:se,thicknessMap:ie,gradientMap:be,opaque:x.transparent===!1&&x.blending===Ga&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:U,alphaHash:ee,combine:x.combine,mapUv:ke&&p(x.map.channel),aoMapUv:he&&p(x.aoMap.channel),lightMapUv:ge&&p(x.lightMap.channel),bumpMapUv:de&&p(x.bumpMap.channel),normalMapUv:_e&&p(x.normalMap.channel),displacementMapUv:$e&&p(x.displacementMap.channel),emissiveMapUv:Oe&&p(x.emissiveMap.channel),metalnessMapUv:Ke&&p(x.metalnessMap.channel),roughnessMapUv:je&&p(x.roughnessMap.channel),anisotropyMapUv:Le&&p(x.anisotropyMap.channel),clearcoatMapUv:b&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(x.sheenRoughnessMap.channel),specularMapUv:oe&&p(x.specularMap.channel),specularColorMapUv:we&&p(x.specularColorMap.channel),specularIntensityMapUv:L&&p(x.specularIntensityMap.channel),transmissionMapUv:se&&p(x.transmissionMap.channel),thicknessMapUv:ie&&p(x.thicknessMap.channel),alphaMapUv:Ee&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_e||rt),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(ke||Ee),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:$,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&x.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function _(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(v(M,x),d(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function v(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function d(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){const M=f[x.type];let D;if(M){const P=qi[M];D=xl.clone(P.uniforms)}else D=x.uniforms;return D}function y(x,M){let D=c.get(M);return D!==void 0?++D.usedTimes:(D=new Kb(n,M,x,r),u.push(D),c.set(M,D)),D}function S(x){if(--x.usedTimes===0){const M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:g,acquireProgram:y,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:T}}function tR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function nR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function uv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,_,v,d){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:v,group:d},n[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=m,g.materialVariant=o(f),g.groupOrder=_,g.renderOrder=f.renderOrder,g.z=v,g.group=d),e++,g}function l(f,p,m,_,v,d,g){g.reversedDepth===!0&&(v=-v);const y=a(f,p,m,_,v,d);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function u(f,p,m,_,v,d){const g=a(f,p,m,_,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(f,p){t.length>1&&t.sort(f||nR),i.length>1&&i.sort(p||uv),r.length>1&&r.sort(p||uv)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function iR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new cv,n.set(i,[o])):r>=s.length?(o=new cv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function rR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function sR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let oR=0;function aR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lR(n){const e=new rR,t=sR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);const r=new N,s=new xt,o=new xt;function a(u){let c=0,h=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,m=0,_=0,v=0,d=0,g=0,y=0,S=0,A=0,T=0,x=0,M=0,D=0,P=0;u.sort(aR);for(let I=0,z=u.length;I<z;I++){const C=u[I],F=C.color,Z=C.intensity,G=C.distance;let H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fs?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=F.r*Z,h+=F.g*Z,f+=F.b*Z;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],Z);P++}else if(C.isSunLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,K=t.get(C);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=H;const $=Y.getViewportCount();for(let xe=0;xe<$;xe++)i.sunShadowMatrix[_+xe]=Y.getMatrix(xe),i.sunShadowCascade[_+xe]=Y._cascadeData[xe];_+=$,m++}i.sun[p]=O,p++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,K=t.get(C);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[v]=K,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=C.shadow.matrix,A++}i.directional[v]=O,v++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(F).multiplyScalar(Z),O.distance=G,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[g]=O;const Y=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,Y.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[g]=Y.matrix,C.castShadow){const K=t.get(C);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[g]=K,i.spotShadowMap[g]=H,x++}g++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(F).multiplyScalar(Z),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=O,y++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const Y=C.shadow,K=t.get(C);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=C.shadow.matrix,T++}i.point[d]=O,d++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(Z),O.groundColor.copy(C.groundColor).multiplyScalar(Z),i.hemi[S]=O,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==d||R.spotLength!==g||R.rectAreaLength!==y||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=d,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,R.sunLength=p,R.directionalLength=v,R.pointLength=d,R.spotLength=g,R.rectAreaLength=y,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=P,i.version=oR++)}function l(u,c){let h=0,f=0,p=0,m=0,_=0,v=0;const d=c.matrixWorldInverse;for(let g=0,y=u.length;g<y;g++){const S=u[g];if(S.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),h++}else if(S.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(S.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),m++}else if(S.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const A=i.hemi[v];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function fv(n){const e=new lR(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function uR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new fv(n),e.set(r,[a])):s>=o.length?(a=new fv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const cR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fR=`uniform sampler2D shadow_pass;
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
}`,hR=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],dR=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],hv=new xt,da=new N,vh=new N;function pR(n,e,t){let i=new pl;const r=new pe,s=new pe,o=new Nt,a=new TE,l=new AE,u={},c=t.maxTextureSize,h={[Us]:sn,[sn]:Us,[nn]:nn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:cR,fragmentShader:fR}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new zt;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qe(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let d=this.type;this.render=function(T,x,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===Jx&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ku);const D=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Rs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=d!==this.type;z&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=T.length;C<F;C++){const Z=T[C],G=Z.shadow;if(G===void 0){Qe("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const H=G.getFrameExtents();r.multiply(H),s.copy(G.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/H.x),r.x=s.x*H.x,G.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/H.y),r.y=s.y*H.y,G.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=O,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Aa){if(Z.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new On(r.x,r.y,{format:Fs,type:Fn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new ko(r.x,r.y,Ni),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=os,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn}else Z.isPointLight?(G.map=new Dm(r.x),G.map.depthTexture=new Ty(r.x,er)):(G.map=new On(r.x,r.y),G.map.depthTexture=new ko(r.x,r.y,er)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=os,this.type===Ku?(G.map.depthTexture.compareFunction=O?ly:ay,G.map.depthTexture.minFilter=Vn,G.map.depthTexture.magFilter=Vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,M);const K=G.camera.layers.mask&4294967294?G.camera.layers:M.layers;for(let $=0;$<Y;$++){const xe=G.getCamera($);if(Z.isPointLight){const W=G.camera,le=G.matrix,Se=Z.distance||W.far;Se!==W.far&&(W.far=Se,W.updateProjectionMatrix()),da.setFromMatrixPosition(Z.matrixWorld),W.position.copy(da),vh.copy(W.position),vh.add(hR[$]),W.up.copy(dR[$]),W.lookAt(vh),W.updateMatrixWorld(),le.makeTranslation(-da.x,-da.y,-da.z),hv.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hv,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,$),n.clear();else{$===0&&(n.setRenderTarget(G.map),n.clear());const W=G.getViewport($);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),I.viewport(o)}i=G.getFrustum($),S(x,M,xe,Z,K,this.type)}G.isPointLightShadow!==!0&&this.type===Aa&&g(G,M),G.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(D,P,R)};function g(T,x){const M=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new On(r.x,r.y,{format:Fs,type:Fn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,M,p,_,null)}function y(T,x,M,D){let P=null;const R=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)P=R;else if(P=M.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=P.uuid,z=x.uuid;let C=u[I];C===void 0&&(C={},u[I]=C);let F=C[z];F===void 0&&(F=P.clone(),C[z]=F,x.addEventListener("dispose",A)),P=F}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Aa?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:h[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const I=n.properties.get(P);I.light=M}return P}function S(T,x,M,D,P,R){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Aa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const C=e.update(T),F=T.material;if(Array.isArray(F)){const Z=C.groups;for(let G=0,H=Z.length;G<H;G++){const O=Z[G],Y=F[O.materialIndex];if(Y&&Y.visible){const K=y(T,Y,D,R);T.onBeforeShadow(n,T,x,M,C,K,O),n.renderBufferDirect(M,null,C,K,T,O),T.onAfterShadow(n,T,x,M,C,K,O)}}}else if(F.visible){const Z=y(T,F,D,R);T.onBeforeShadow(n,T,x,M,C,Z,null),n.renderBufferDirect(M,null,C,Z,T,null),T.onAfterShadow(n,T,x,M,C,Z,null)}}const z=T.children;for(let C=0,F=z.length;C<F;C++)S(z[C],x,M,D,P,R)}function A(T){T.target.removeEventListener("dispose",A);for(const M in u){const D=u[M],P=T.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function mR(n,e){function t(){let L=!1;const se=new Nt;let ie=null;const be=new Nt(0,0,0,0);return{setMask:function(Ee){ie!==Ee&&!L&&(n.colorMask(Ee,Ee,Ee,Ee),ie=Ee)},setLocked:function(Ee){L=Ee},setClear:function(Ee,U,ee,fe,q){q===!0&&(Ee*=fe,U*=fe,ee*=fe),se.set(Ee,U,ee,fe),be.equals(se)===!1&&(n.clearColor(Ee,U,ee,fe),be.copy(se))},reset:function(){L=!1,ie=null,be.set(-1,0,0,0)}}}function i(){let L=!1,se=!1,ie=null,be=null,Ee=null;return{setReversed:function(U){if(se!==U){const ee=e.get("EXT_clip_control");U?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),se=U;const fe=Ee;Ee=null,this.setClear(fe)}},getReversed:function(){return se},setTest:function(U){U?me(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(U){ie!==U&&!L&&(n.depthMask(U),ie=U)},setFunc:function(U){if(se&&(U=pw[U]),be!==U){switch(U){case Sd:n.depthFunc(n.NEVER);break;case Md:n.depthFunc(n.ALWAYS);break;case wd:n.depthFunc(n.LESS);break;case ul:n.depthFunc(n.LEQUAL);break;case Ed:n.depthFunc(n.EQUAL);break;case Td:n.depthFunc(n.GEQUAL);break;case Ad:n.depthFunc(n.GREATER);break;case bd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=U}},setLocked:function(U){L=U},setClear:function(U){Ee!==U&&(Ee=U,se&&(U=1-U),n.clearDepth(U))},reset:function(){L=!1,ie=null,be=null,Ee=null,se=!1}}}function r(){let L=!1,se=null,ie=null,be=null,Ee=null,U=null,ee=null,fe=null,q=null;return{setTest:function(Me){L||(Me?me(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Me){se!==Me&&!L&&(n.stencilMask(Me),se=Me)},setFunc:function(Me,ze,Ae){(ie!==Me||be!==ze||Ee!==Ae)&&(n.stencilFunc(Me,ze,Ae),ie=Me,be=ze,Ee=Ae)},setOp:function(Me,ze,Ae){(U!==Me||ee!==ze||fe!==Ae)&&(n.stencilOp(Me,ze,Ae),U=Me,ee=ze,fe=Ae)},setLocked:function(Me){L=Me},setClear:function(Me){q!==Me&&(n.clearStencil(Me),q=Me)},reset:function(){L=!1,se=null,ie=null,be=null,Ee=null,U=null,ee=null,fe=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,y=null,S=null,A=null,T=null,x=null,M=new Xe(0,0,0),D=0,P=!1,R=null,I=null,z=null,C=null,F=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,H=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=H>=2);let Y=null,K={};const $=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),W=new Nt().fromArray($),le=new Nt().fromArray(xe);function Se(L,se,ie,be){const Ee=new Uint8Array(4),U=n.createTexture();n.bindTexture(L,U),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<ie;ee++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(se+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return U}const ue={};ue[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(ul),de(!1),_e(sg),me(n.CULL_FACE),he(Rs);function me(L){c[L]!==!0&&(n.enable(L),c[L]=!0)}function Ne(L){c[L]!==!1&&(n.disable(L),c[L]=!1)}function Je(L,se){return f[L]!==se?(n.bindFramebuffer(L,se),f[L]=se,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ke(L,se){let ie=m,be=!1;if(L){ie=p.get(se),ie===void 0&&(ie=[],p.set(se,ie));const Ee=L.textures;if(ie.length!==Ee.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let U=0,ee=Ee.length;U<ee;U++)ie[U]=n.COLOR_ATTACHMENT0+U;ie.length=Ee.length,be=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,be=!0);be&&n.drawBuffers(ie)}function Ze(L){return _!==L?(n.useProgram(L),_=L,!0):!1}const Ue={[so]:n.FUNC_ADD,[O1]:n.FUNC_SUBTRACT,[k1]:n.FUNC_REVERSE_SUBTRACT};Ue[B1]=n.MIN,Ue[z1]=n.MAX;const Q={[G1]:n.ZERO,[H1]:n.ONE,[V1]:n.SRC_COLOR,[Qx]:n.SRC_ALPHA,[K1]:n.SRC_ALPHA_SATURATE,[q1]:n.DST_COLOR,[X1]:n.DST_ALPHA,[W1]:n.ONE_MINUS_SRC_COLOR,[jx]:n.ONE_MINUS_SRC_ALPHA,[$1]:n.ONE_MINUS_DST_COLOR,[Y1]:n.ONE_MINUS_DST_ALPHA,[Z1]:n.CONSTANT_COLOR,[J1]:n.ONE_MINUS_CONSTANT_COLOR,[Q1]:n.CONSTANT_ALPHA,[j1]:n.ONE_MINUS_CONSTANT_ALPHA};function he(L,se,ie,be,Ee,U,ee,fe,q,Me){if(L===Rs){v===!0&&(Ne(n.BLEND),v=!1);return}if(v===!1&&(me(n.BLEND),v=!0),L!==F1){if(L!==d||Me!==P){if((g!==so||A!==so)&&(n.blendEquation(n.FUNC_ADD),g=so,A=so),Me)switch(L){case Ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFunc(n.ONE,n.ONE);break;case og:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ag:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case og:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ag:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",L);break}y=null,S=null,T=null,x=null,M.set(0,0,0),D=0,d=L,P=Me}return}Ee=Ee||se,U=U||ie,ee=ee||be,(se!==g||Ee!==A)&&(n.blendEquationSeparate(Ue[se],Ue[Ee]),g=se,A=Ee),(ie!==y||be!==S||U!==T||ee!==x)&&(n.blendFuncSeparate(Q[ie],Q[be],Q[U],Q[ee]),y=ie,S=be,T=U,x=ee),(fe.equals(M)===!1||q!==D)&&(n.blendColor(fe.r,fe.g,fe.b,q),M.copy(fe),D=q),d=L,P=!1}function ge(L,se){L.side===nn?Ne(n.CULL_FACE):me(n.CULL_FACE);let ie=L.side===sn;se&&(ie=!ie),de(ie),L.blending===Ga&&L.transparent===!1?he(Rs):he(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const be=L.stencilWrite;a.setTest(be),be&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(L){R!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),R=L)}function _e(L){L!==D1?(me(n.CULL_FACE),L!==I&&(L===sg?n.cullFace(n.BACK):L===U1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),I=L}function $e(L){L!==z&&(G&&n.lineWidth(L),z=L)}function Oe(L,se,ie){L?(me(n.POLYGON_OFFSET_FILL),(C!==se||F!==ie)&&(C=se,F=ie,o.getReversed()&&(se=-se,ie=-ie),n.polygonOffset(se,ie))):Ne(n.POLYGON_OFFSET_FILL)}function Ke(L){L?me(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function je(L){L===void 0&&(L=n.TEXTURE0+Z-1),Y!==L&&(n.activeTexture(L),Y=L)}function rt(L,se,ie){ie===void 0&&(Y===null?ie=n.TEXTURE0+Z-1:ie=Y);let be=K[ie];be===void 0&&(be={type:void 0,texture:void 0},K[ie]=be),(be.type!==L||be.texture!==se)&&(Y!==ie&&(n.activeTexture(ie),Y=ie),n.bindTexture(L,se||ue[L]),be.type=L,be.texture=se)}function k(){const L=K[Y];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function ft(){try{n.texSubImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function V(){try{n.texSubImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function ve(){try{n.compressedTexSubImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function Le(){try{n.texStorage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function b(){try{n.texStorage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function w(){try{n.texImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function X(){try{n.texImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function ce(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function te(L,se){h[L]!==se&&(n.pixelStorei(L,se),h[L]=se)}function ye(L){W.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),W.copy(L))}function Re(L){le.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),le.copy(L))}function re(L,se){let ie=u.get(se);ie===void 0&&(ie=new WeakMap,u.set(se,ie));let be=ie.get(L);be===void 0&&(be=n.getUniformBlockIndex(se,L.name),n.uniformBlockBinding(se,be,be),ie.set(L,be))}function oe(L,se,ie){const Ee=u.get(se).get(L);l[Ee]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,ie),l[Ee]=ie)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},Y=null,K={},f={},l={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,y=null,S=null,A=null,T=null,x=null,M=new Xe(0,0,0),D=0,P=!1,R=null,I=null,z=null,C=null,F=null,W.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Ne,bindFramebuffer:Je,drawBuffers:ke,useProgram:Ze,setBlending:he,setMaterial:ge,setFlipSided:de,setCullFace:_e,setLineWidth:$e,setPolygonOffset:Oe,setScissorTest:Ke,activeTexture:je,bindTexture:rt,unbindTexture:k,compressedTexImage2D:yt,compressedTexImage3D:Ye,texImage2D:w,texImage3D:X,pixelStorei:te,getParameter:ce,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:Le,texStorage3D:b,texSubImage2D:ft,texSubImage3D:V,compressedTexSubImage2D:ve,compressedTexSubImage3D:ae,scissor:ye,viewport:Re,reset:we}}function gR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new pe,c=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,_=new FinalizationRegistry(b=>m.delete(b));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,w){return v?new OffscreenCanvas(b,w):Dc("canvas")}function g(b,w,X){let ce=1;const te=Le(b);if((te.width>X||te.height>X)&&(ce=X/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ye=Math.floor(ce*te.width),Re=Math.floor(ce*te.height);f===void 0&&(f=d(ye,Re));const re=w?d(ye,Re):f;return re.width=ye,re.height=Re,re.getContext("2d").drawImage(b,0,0,ye,Re),Qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ye+"x"+Re+")."),re}else return"data"in b&&Qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),b;return b}function y(b){return b.generateMipmaps}function S(b){n.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,w,X,ce,te,ye=!1){if(b!==null){if(n[b]!==void 0)return n[b];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Re;ce&&(Re=e.get("EXT_texture_norm16"),Re||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=w;if(w===n.RED&&(X===n.FLOAT&&(re=n.R32F),X===n.HALF_FLOAT&&(re=n.R16F),X===n.UNSIGNED_BYTE&&(re=n.R8),X===n.UNSIGNED_SHORT&&Re&&(re=Re.R16_EXT),X===n.SHORT&&Re&&(re=Re.R16_SNORM_EXT)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.R8UI),X===n.UNSIGNED_SHORT&&(re=n.R16UI),X===n.UNSIGNED_INT&&(re=n.R32UI),X===n.BYTE&&(re=n.R8I),X===n.SHORT&&(re=n.R16I),X===n.INT&&(re=n.R32I)),w===n.RG&&(X===n.FLOAT&&(re=n.RG32F),X===n.HALF_FLOAT&&(re=n.RG16F),X===n.UNSIGNED_BYTE&&(re=n.RG8),X===n.UNSIGNED_SHORT&&Re&&(re=Re.RG16_EXT),X===n.SHORT&&Re&&(re=Re.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.RG8UI),X===n.UNSIGNED_SHORT&&(re=n.RG16UI),X===n.UNSIGNED_INT&&(re=n.RG32UI),X===n.BYTE&&(re=n.RG8I),X===n.SHORT&&(re=n.RG16I),X===n.INT&&(re=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.RGB8UI),X===n.UNSIGNED_SHORT&&(re=n.RGB16UI),X===n.UNSIGNED_INT&&(re=n.RGB32UI),X===n.BYTE&&(re=n.RGB8I),X===n.SHORT&&(re=n.RGB16I),X===n.INT&&(re=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),X===n.UNSIGNED_INT&&(re=n.RGBA32UI),X===n.BYTE&&(re=n.RGBA8I),X===n.SHORT&&(re=n.RGBA16I),X===n.INT&&(re=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_SHORT&&Re&&(re=Re.RGB16_EXT),X===n.SHORT&&Re&&(re=Re.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),w===n.RGBA){const oe=ye?Nc:ut.getTransfer(te);X===n.FLOAT&&(re=n.RGBA32F),X===n.HALF_FLOAT&&(re=n.RGBA16F),X===n.UNSIGNED_BYTE&&(re=oe===gt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Re&&(re=Re.RGBA16_EXT),X===n.SHORT&&Re&&(re=Re.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(b,w){let X;return b?w===null||w===er||w===Fo?X=n.DEPTH24_STENCIL8:w===Ni?X=n.DEPTH32F_STENCIL8:w===hl&&(X=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===er||w===Fo?X=n.DEPTH_COMPONENT24:w===Ni?X=n.DEPTH_COMPONENT32F:w===hl&&(X=n.DEPTH_COMPONENT16),X}function M(b,w){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==cn&&b.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function D(b){const w=new WeakRef(b);i.get(b).__ref=w,m.add(w),_.register(b,w,w)}function P(b){const w=i.get(b).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function R(b){z(b.target)}function I(b){C(b.target)}function z(b){b.removeEventListener("dispose",R),P(b),Z(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function C(b){b.removeEventListener("dispose",I),P(b),H(b)}function F(){for(const b of m){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):z(w))}m.clear(),h.clear()}function Z(b){const w=i.get(b);if(w.__webglInit===void 0)return;const X=b.source,ce=p.get(X);if(ce){const te=ce[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&G(b),Object.keys(ce).length===0&&p.delete(X)}i.remove(b)}function G(b){const w=i.get(b);n.deleteTexture(w.__webglTexture);const X=b.source,ce=p.get(X);delete ce[w.__cacheKey],o.memory.textures--}function H(b){const w=i.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const X=b.depthTexture;if(X&&X.renderTarget===b&&z(X),b.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ye=0;ye<w.__webglFramebuffer[te].length;ye++)n.deleteFramebuffer(w.__webglFramebuffer[te][ye]);else n.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)n.deleteFramebuffer(w.__webglFramebuffer[te]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ce=b.textures;for(let te=0,ye=ce.length;te<ye;te++){const Re=i.get(ce[te]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(ce[te])}i.remove(b)}let O=0;function Y(){O=0}function K(){return O}function $(b){O=b}function xe(){const b=O;return b>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,b}function W(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function le(b,w){const X=i.get(b);if(b.isVideoTexture&&ve(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&X.__version!==b.version){const ce=b.image;if(ce===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(X,b,w);return}}else b.isExternalTexture&&(X.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function Se(b,w){const X=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&X.__version!==b.version){ge(X,b,w);return}else b.isExternalTexture&&(X.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function ue(b,w){const X=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&X.__version!==b.version){ge(X,b,w);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function me(b,w){const X=i.get(b);if(b.version>0&&X.__version!==b.version){de(X,b,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}const Ne={[fl]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[Rd]:n.MIRRORED_REPEAT},Je={[cn]:n.NEAREST,[nw]:n.NEAREST_MIPMAP_NEAREST,[$l]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[Gf]:n.LINEAR_MIPMAP_NEAREST,[qr]:n.LINEAR_MIPMAP_LINEAR},ke={[ow]:n.NEVER,[uy]:n.ALWAYS,[aw]:n.LESS,[ay]:n.LEQUAL,[lw]:n.EQUAL,[ly]:n.GEQUAL,[uw]:n.GREATER,[cw]:n.NOTEQUAL};function Ze(b,w){if(w.type===Ni&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===Gf||w.magFilter===$l||w.magFilter===qr||w.minFilter===Vn||w.minFilter===Gf||w.minFilter===$l||w.minFilter===qr)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Ne[w.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Ne[w.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Ne[w.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Je[w.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Je[w.minFilter]),w.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==$l&&w.minFilter!==qr||w.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ue(b,w){let X=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",R),D(w));const ce=w.source;let te=p.get(ce);te===void 0&&(te={},p.set(ce,te));const ye=W(w);if(ye!==b.__cacheKey){te[ye]===void 0&&(te[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),te[ye].usedTimes++;const Re=te[b.__cacheKey];Re!==void 0&&(te[b.__cacheKey].usedTimes--,Re.usedTimes===0&&G(w)),b.__cacheKey=ye,b.__webglTexture=te[ye].texture}return X}function Q(b,w,X){return Math.floor(Math.floor(b/X)/w)}function he(b,w,X,ce){const ye=b.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,ce,w.data);else{ye.sort((L,se)=>L.start-se.start);let Re=0;for(let L=1;L<ye.length;L++){const se=ye[Re],ie=ye[L],be=se.start+se.count,Ee=Q(ie.start,w.width,4),U=Q(se.start,w.width,4);ie.start<=be+1&&Ee===U&&Q(ie.start+ie.count-1,w.width,4)===Ee?se.count=Math.max(se.count,ie.start+ie.count-se.start):(++Re,ye[Re]=ie)}ye.length=Re+1;const re=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let L=0,se=ye.length;L<se;L++){const ie=ye[L],be=Math.floor(ie.start/4),Ee=Math.ceil(ie.count/4),U=be%w.width,ee=Math.floor(be/w.width),fe=Ee,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,U,ee,fe,q,X,ce,w.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function ge(b,w,X){let ce=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=n.TEXTURE_3D);const te=Ue(b,w),ye=w.source;t.bindTexture(ce,b.__webglTexture,n.TEXTURE0+X);const Re=i.get(ye);if(ye.version!==Re.__version||te===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const q=ut.getPrimaries(ut.workingColorSpace),Me=w.colorSpace===Wr?null:ut.getPrimaries(w.colorSpace),ze=w.colorSpace===Wr||q===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let oe=g(w.image,!1,r.maxTextureSize);oe=ae(w,oe);const we=s.convert(w.format,w.colorSpace),L=s.convert(w.type);let se=T(w.internalFormat,we,L,w.normalized,w.colorSpace,w.isVideoTexture);Ze(ce,w);let ie;const be=w.mipmaps,Ee=w.isVideoTexture!==!0,U=Re.__version===void 0||te===!0,ee=ye.dataReady,fe=M(w,oe);if(w.isDepthTexture)se=x(w.format===$r,w.type),U&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,se,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,se,oe.width,oe.height,0,we,L,null));else if(w.isDataTexture)if(be.length>0){Ee&&U&&t.texStorage2D(n.TEXTURE_2D,fe,se,be[0].width,be[0].height);for(let q=0,Me=be.length;q<Me;q++)ie=be[q],Ee?ee&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,we,L,ie.data):t.texImage2D(n.TEXTURE_2D,q,se,ie.width,ie.height,0,we,L,ie.data);w.generateMipmaps=!1}else Ee?(U&&t.texStorage2D(n.TEXTURE_2D,fe,se,oe.width,oe.height),ee&&he(w,oe,we,L)):t.texImage2D(n.TEXTURE_2D,0,se,oe.width,oe.height,0,we,L,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ee&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,se,be[0].width,be[0].height,oe.depth);for(let q=0,Me=be.length;q<Me;q++)if(ie=be[q],w.format!==Zi)if(we!==null)if(Ee){if(ee)if(w.layerUpdates.size>0){const ze=Xg(ie.width,ie.height,w.format,w.type);for(const Ae of w.layerUpdates){const nt=ie.data.subarray(Ae*ze/ie.data.BYTES_PER_ELEMENT,(Ae+1)*ze/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Ae,ie.width,ie.height,1,we,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ie.width,ie.height,oe.depth,we,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,se,ie.width,ie.height,oe.depth,0,ie.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ie.width,ie.height,oe.depth,we,L,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,se,ie.width,ie.height,oe.depth,0,we,L,ie.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ee&&U&&t.texStorage2D(n.TEXTURE_2D,fe,se,be[0].width,be[0].height);for(let q=0,Me=be.length;q<Me;q++)ie=be[q],w.format!==Zi?we!==null?Ee?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,we,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,q,se,ie.width,ie.height,0,ie.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?ee&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,we,L,ie.data):t.texImage2D(n.TEXTURE_2D,q,se,ie.width,ie.height,0,we,L,ie.data)}else if(w.isDataArrayTexture)if(Ee){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,se,oe.width,oe.height,oe.depth),ee)if(w.layerUpdates.size>0){const q=Xg(oe.width,oe.height,w.format,w.type);for(const Me of w.layerUpdates){const ze=oe.data.subarray(Me*q/oe.data.BYTES_PER_ELEMENT,(Me+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,oe.width,oe.height,1,we,L,ze)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,L,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,oe.width,oe.height,oe.depth,0,we,L,oe.data);else if(w.isData3DTexture)Ee?(U&&t.texStorage3D(n.TEXTURE_3D,fe,se,oe.width,oe.height,oe.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,L,oe.data)):t.texImage3D(n.TEXTURE_3D,0,se,oe.width,oe.height,oe.depth,0,we,L,oe.data);else if(w.isFramebufferTexture){if(U)if(Ee)t.texStorage2D(n.TEXTURE_2D,fe,se,oe.width,oe.height);else{let q=oe.width,Me=oe.height;for(let ze=0;ze<fe;ze++)t.texImage2D(n.TEXTURE_2D,ze,se,q,Me,0,we,L,null),q>>=1,Me>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),oe.parentNode!==q){q.appendChild(oe),h.add(w),q.onpaint=Me=>{const ze=Me.changedElements;for(const Ae of h)ze.includes(Ae.image)&&(Ae.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const ze=n.RGBA,Ae=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ze,Ae,nt,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Ee&&U){const q=Le(be[0]);t.texStorage2D(n.TEXTURE_2D,fe,se,q.width,q.height)}for(let q=0,Me=be.length;q<Me;q++)ie=be[q],Ee?ee&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,we,L,ie):t.texImage2D(n.TEXTURE_2D,q,se,we,L,ie);w.generateMipmaps=!1}else if(Ee){if(U){const q=Le(oe);t.texStorage2D(n.TEXTURE_2D,fe,se,q.width,q.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,L,oe)}else t.texImage2D(n.TEXTURE_2D,0,se,we,L,oe);y(w)&&w.mipmapsAutoUpdate===!0&&S(ce),Re.__version=ye.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function de(b,w,X){if(w.image.length!==6)return;const ce=Ue(b,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+X);const ye=i.get(te);if(te.version!==ye.__version||ce===!0){t.activeTexture(n.TEXTURE0+X);const Re=ut.getPrimaries(ut.workingColorSpace),re=w.colorSpace===Wr?null:ut.getPrimaries(w.colorSpace),oe=w.colorSpace===Wr||Re===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const we=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,se=[];for(let Ae=0;Ae<6;Ae++)!we&&!L?se[Ae]=g(w.image[Ae],!0,r.maxCubemapSize):se[Ae]=L?w.image[Ae].image:w.image[Ae],se[Ae]=ae(w,se[Ae]);const ie=se[0],be=s.convert(w.format,w.colorSpace),Ee=s.convert(w.type);let U=T(w.internalFormat,be,Ee,w.normalized,w.colorSpace);const ee=w.isVideoTexture!==!0,fe=ye.__version===void 0||ce===!0,q=te.dataReady;let Me=M(w,ie);Ze(n.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(U=x(w.format===$r,w.type),fe)if(ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,ie.width,ie.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,U,ie.width,ie.height,0,be,Ee,null)}else if(we){ee&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,U,ie.width,ie.height);for(let Ae=0;Ae<6;Ae++){ze=se[Ae].mipmaps;for(let nt=0;nt<ze.length;nt++){const Mt=ze[nt];w.format!==Zi?be!==null?ee?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,Mt.width,Mt.height,be,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,U,Mt.width,Mt.height,0,Mt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,Mt.width,Mt.height,be,Ee,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,U,Mt.width,Mt.height,0,be,Ee,Mt.data)}}}else{if(ze=w.mipmaps,ee&&fe){ze.length>0&&Me++;const Ae=Le(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,U,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(L){ee?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,se[Ae].width,se[Ae].height,be,Ee,se[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,U,se[Ae].width,se[Ae].height,0,be,Ee,se[Ae].data);for(let nt=0;nt<ze.length;nt++){const Rt=ze[nt].image[Ae].image;ee?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,Rt.width,Rt.height,be,Ee,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,U,Rt.width,Rt.height,0,be,Ee,Rt.data)}}else{ee?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,be,Ee,se[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,U,be,Ee,se[Ae]);for(let nt=0;nt<ze.length;nt++){const Mt=ze[nt];ee?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,be,Ee,Mt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,U,be,Ee,Mt.image[Ae])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ye.__version=te.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function _e(b,w,X,ce,te,ye){const Re=s.convert(X.format,X.colorSpace),re=s.convert(X.type),oe=T(X.internalFormat,Re,re,X.normalized,X.colorSpace),we=i.get(w),L=i.get(X);if(L.__renderTarget=w,!we.__hasExternalTextures){const se=Math.max(1,w.width>>ye),ie=Math.max(1,w.height>>ye);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ye,oe,se,ie,w.depth,0,Re,re,null):t.texImage2D(te,ye,oe,se,ie,0,Re,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),V(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,te,L.__webglTexture,0,ft(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,te,L.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(b,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,b),w.depthBuffer){const ce=w.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,ye=x(w.stencilBuffer,te),Re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;V(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),ye,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),ye,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ye,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,b)}else{const ce=w.textures;for(let te=0;te<ce.length;te++){const ye=ce[te],Re=s.convert(ye.format,ye.colorSpace),re=s.convert(ye.type),oe=T(ye.internalFormat,Re,re,ye.normalized,ye.colorSpace);V(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),oe,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,oe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(b,w,X){const ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(w.depthTexture);te.__renderTarget=w;const ye=ce?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ye.width!==w.width||ye.height!==w.height)&&(ye.width=w.width,ye.height=w.height,w.depthTexture.needsUpdate=!0),ce?me(w.depthTexture,0):le(w.depthTexture,0);const Re=te.__webglTexture,re=ft(w),oe=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,we=w.depthTexture.format===$r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===os)V(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,oe,Re,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,we,oe,Re,0);else if(w.depthTexture.format===$r)V(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,oe,Re,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,we,oe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(b){const w=i.get(b),X=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const ce=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){const te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ce}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ce=0;ce<6;ce++)Oe(w.__webglFramebuffer[ce],b,ce);else b.texture.mipmaps.length>0?Oe(w.__webglFramebuffer[0],b,0):Oe(w.__webglFramebuffer,b,0);else if(X){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=n.createRenderbuffer(),$e(w.__webglDepthbuffer[ce],b,!1);else{const te=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ye)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$e(w.__webglDepthbuffer,b,!1);else{const te=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(b,w,X){const ce=i.get(b);w!==void 0&&_e(ce.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ke(b)}function rt(b){const w=b.texture,X=i.get(b),ce=i.get(w);b.addEventListener("dispose",I),D(b);const te=b.textures,ye=b.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=w.version,o.memory.textures++),ye){X.__webglFramebuffer=[];for(let re=0;re<6;re++)if(w.mipmaps.length>0){X.__webglFramebuffer[re]=[];for(let oe=0;oe<w.mipmaps.length;oe++)X.__webglFramebuffer[re][oe]=n.createFramebuffer()}else X.__webglFramebuffer[re]=n.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let re=0;re<w.mipmaps.length;re++)X.__webglFramebuffer[re]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Re)for(let re=0,oe=te.length;re<oe;re++){const we=i.get(te[re]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&V(b)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let re=0;re<te.length;re++){const oe=te[re];X.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[re]);const we=s.convert(oe.format,oe.colorSpace),L=s.convert(oe.type),se=T(oe.internalFormat,we,L,oe.normalized,oe.colorSpace,b.isXRRenderTarget===!0),ie=ft(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,se,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,X.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(X.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,w);for(let re=0;re<6;re++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)_e(X.__webglFramebuffer[re][oe],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else _e(X.__webglFramebuffer[re],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);y(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let re=0,oe=te.length;re<oe;re++){const we=te[re],L=i.get(we);let se=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,L.__webglTexture),Ze(se,we),_e(X.__webglFramebuffer,b,we,n.COLOR_ATTACHMENT0+re,se,0),y(we)&&S(se)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(re=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ce.__webglTexture),Ze(re,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)_e(X.__webglFramebuffer[oe],b,w,n.COLOR_ATTACHMENT0,re,oe);else _e(X.__webglFramebuffer,b,w,n.COLOR_ATTACHMENT0,re,0);y(w)?S(re):w.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Ke(b)}function k(b){const w=b.textures;for(let X=0,ce=w.length;X<ce;X++){const te=w[X];if(y(te)&&te.mipmapsAutoUpdate===!0){const ye=A(b),Re=i.get(te).__webglTexture;t.bindTexture(ye,Re),S(ye),t.unbindTexture()}}}const yt=[];function Ye(b){if(b.samples>0){if(V(b)===!1){const w=b.textures,X=b.width,ce=b.height;let te=n.COLOR_BUFFER_BIT;const ye=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(b),re=w.length>1;if(re)for(let we=0;we<w.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<w.length;we++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const L=i.get(w[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,X,ce,0,0,X,ce,te,n.NEAREST),l===!0&&(yt.length=0,yt.push(n.COLOR_ATTACHMENT0+we),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&yt.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<w.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);const L=i.get(w[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const w=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ft(b){return Math.min(r.maxSamples,b.samples)}function V(b){const w=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ve(b){const w=o.render.frame;c.get(b)!==w&&(c.set(b,w),b.update())}function ae(b,w){const X=b.colorSpace,ce=b.format,te=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||X!==Ic&&X!==Wr&&(ut.getTransfer(X)===gt?(ce!==Zi||te!==ni)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",X)),w}function Le(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=xe,this.resetTextureUnits=Y,this.getTextureUnits=K,this.setTextureUnits=$,this.setTexture2D=le,this.setTexture2DArray=Se,this.setTexture3D=ue,this.setTextureCube=me,this.rebindTextures=je,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=V,this.dispose=F}function vR(n,e){function t(i,r=Wr){let s;const o=ut.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===_m)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ry)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ty)return n.BYTE;if(i===ny)return n.SHORT;if(i===hl)return n.UNSIGNED_SHORT;if(i===vm)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===sy)return n.ALPHA;if(i===oy)return n.RGB;if(i===Zi)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===ym)return n.RED;if(i===Sm)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===Mm)return n.RG_INTEGER;if(i===wm)return n.RGBA_INTEGER;if(i===Zu||i===Ju||i===Qu||i===ju)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Zu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ju)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ju)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Zu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ju)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ju)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cd||i===Pd||i===Ld||i===Id)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ld)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nd||i===Dd||i===Ud||i===Fd||i===Od||i===Pc||i===kd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nd||i===Dd)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ud)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fd)return s.COMPRESSED_R11_EAC;if(i===Od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Pc)return s.COMPRESSED_RG11_EAC;if(i===kd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bd||i===zd||i===Gd||i===Hd||i===Vd||i===Wd||i===Xd||i===Yd||i===qd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$d)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jd||i===ep||i===tp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===jd)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ep)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===np||i===ip||i===Lc||i===rp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===np)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ip)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const _R=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xR=`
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

}`;class yR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ay(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new fn({vertexShader:_R,fragmentShader:xR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SR extends zs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",v=new yR,d={},g=t.getContextAttributes();let y=null,S=null;const A=[],T=[],x=new pe;let M=null,D=null;const P=new Gn;P.viewport=new Nt;const R=new Gn;R.viewport=new Nt;const I=[P,R],z=new LE;let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let le=A[W];return le===void 0&&(le=new Zf,A[W]=le),le.getTargetRaySpace()},this.getControllerGrip=function(W){let le=A[W];return le===void 0&&(le=new Zf,A[W]=le),le.getGripSpace()},this.getHand=function(W){let le=A[W];return le===void 0&&(le=new Zf,A[W]=le),le.getHandSpace()};function Z(W){const le=T.indexOf(W.inputSource);if(le===-1)return;const Se=A[le];Se!==void 0&&(Se.update(W.inputSource,W.frame,u||o),Se.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",H);for(let W=0;W<A.length;W++){const le=T[W];le!==null&&(T[W]=null,A[W].disconnect(le))}C=null,F=null,v.reset();for(const W in d)delete d[W];if(e.setRenderTarget(y),p=null,f=null,h=null,r=null,S=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),D!==null){const W=D.camera;W.fov=D.fov,W.zoom=D.zoom,W.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(W){u=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ue=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=g.stencil?$r:os,ue=g.stencil?Fo:er);const Ne={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new On(f.textureWidth,f.textureHeight,{format:Zi,type:ni,depthTexture:new ko(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new On(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(W){for(let le=0;le<W.removed.length;le++){const Se=W.removed[le],ue=T.indexOf(Se);ue>=0&&(T[ue]=null,A[ue].disconnect(Se))}for(let le=0;le<W.added.length;le++){const Se=W.added[le];let ue=T.indexOf(Se);if(ue===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=T.length){T.push(Se),ue=Ne;break}else if(T[Ne]===null){T[Ne]=Se,ue=Ne;break}if(ue===-1)break}const me=A[ue];me&&me.connect(Se)}}function O(W,le){le===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(le.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let le=W.near,Se=W.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),z.near=R.near=P.near=le,z.far=R.far=P.far=Se,(C!==z.near||F!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),C=z.near,F=z.far),z.layers.mask=W.layers.mask|6,P.layers.mask=z.layers.mask&-5,R.layers.mask=z.layers.mask&-3;const ue=W.parent,me=z.cameras;O(z,ue);for(let Ne=0;Ne<me.length;Ne++)O(me[Ne],ue);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&W.isPerspectiveCamera&&(D={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,z,ue)};function Y(W,le,Se){Se===null?W.matrix.copy(le.matrixWorld):(W.matrix.copy(Se.matrixWorld),W.matrix.invert(),W.matrix.multiply(le.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(le.projectionMatrix),W.projectionMatrixInverse.copy(le.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(W){return d[W]};let K=null;function $(W,le){if(c=le.getViewerPose(u||o),m=le,c!==null){const Se=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ue=!1;Se.length!==z.cameras.length&&(z.cameras.length=0,ue=!0);for(let ke=0;ke<Se.length;ke++){const Ze=Se[ke];let Ue=null;if(p!==null)Ue=p.getViewport(Ze);else{const he=h.getViewSubImage(f,Ze);Ue=he.viewport,ke===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let Q=I[ke];Q===void 0&&(Q=new Gn,Q.layers.enable(ke),Q.viewport=new Nt,I[ke]=Q),Q.matrix.fromArray(Ze.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ze.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ke===0&&(z.matrix.copy(Q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ue===!0&&z.cameras.push(Q)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const ke=h.getDepthInformation(Se[0]);ke&&ke.isValid&&ke.texture&&v.init(ke,r.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let ke=0;ke<Se.length;ke++){const Ze=Se[ke].camera;if(Ze){let Ue=d[Ze];Ue||(Ue=new Ay,d[Ze]=Ue);const Q=h.getCameraImage(Ze);Ue.sourceTexture=Q}}}}for(let Se=0;Se<A.length;Se++){const ue=T[Se],me=A[Se];ue!==null&&me!==void 0&&me.update(ue,le,u||o)}K&&K(W,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}const xe=new Hy;xe.setAnimationLoop($),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}}const MR=new xt,Qy=new et;Qy.set(-1,0,0,0,1,0,0,0,1);function wR(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Oy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,y,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),c(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,S)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),_(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,y):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===sn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===sn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),y=g.envMap,S=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(MR.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Qy),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=y*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function _(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ER(n,e,t,i){let r={},s={};function o(g,y){const S=y.program;i.uniformBlockBinding(g,S,r[g.id])}function a(g,y){let S=r[g.id];S===void 0&&(m(g),S=l(g),r[g.id]=S,g.addEventListener("dispose",v));const A=y.program;i.updateUBOMapping(g,A);const T=e.render.frame;s[g.id]!==T&&(u(g),s[g.id]=T)}function l(g){const y=n.createBuffer(),S=g.__size,A=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(g){const y=r[g.id],S=g.uniforms,A=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,x=S.length;T<x;T++){const M=S[T];if(Array.isArray(M))for(let D=0,P=M.length;D<P;D++)c(M[D],T,D,A);else c(M,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,y,S,A){if(f(g,y,S,A)===!0){const T=g.__offset,x=g.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){const P=x[D],R=_(P,!0);h(P,g.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,g.__data)}}function h(g,y,S){typeof g=="number"||typeof g=="boolean"?y[S]=g:g.isMatrix3?(y[S]=g.elements[0],y[S+1]=g.elements[1],y[S+2]=g.elements[2],y[S+3]=0,y[S+4]=g.elements[3],y[S+5]=g.elements[4],y[S+6]=g.elements[5],y[S+7]=0,y[S+8]=g.elements[6],y[S+9]=g.elements[7],y[S+10]=g.elements[8],y[S+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-S),S):g.toArray(y,S)}function f(g,y,S,A){const T=g.value,x=y+"_"+S;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);const M=A[x];let D=!1;for(let P=0;P<T.length;P++)p(T[P],M,P)===!0&&(D=!0);return D}return p(T,A,x)}function p(g,y,S){if(y[S]===void 0)return typeof g=="number"||typeof g=="boolean"?y[S]=g:ArrayBuffer.isView(g)?y[S]=g.slice():y[S]=g.clone(),!0;{const A=y[S];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return y[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(g){const y=g.uniforms;let S=0;const A=16;for(let x=0,M=y.length;x<M;x++){const D=Array.isArray(y[x])?y[x]:[y[x]];for(let P=0,R=D.length;P<R;P++){const I=D[P],z=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(y[x])||Array.isArray(I.value);let F=S;for(let G=0,H=z.length;G<H;G++){const O=z[G],Y=_(O,C),K=S%A,$=K%Y.boundary,xe=K+$;S+=$,xe!==0&&A-xe<Y.storage&&(S+=A-xe),G===0&&(F=S),S+=Y.storage}const Z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Z((S-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}const T=S%A;return T>0&&(S+=A-T),g.__size=S,g.__cache={},this}function _(g,y){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(g){const y=g.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const TR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function AR(){return Hi===null&&(Hi=new My(TR,16,16,Fs,Fn),Hi.name="DFG_LUT",Hi.minFilter=Vn,Hi.magFilter=Vn,Hi.wrapS=_r,Hi.wrapT=_r,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class bR{constructor(e={}){const{canvas:t=hw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=p,v=new Set([wm,Mm,Sm]),d=new Set([ni,er,hl,Fo,_m,xm]),g=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const x=[],M=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let R=!1,I=null,z=null,C=null,F=null;this._outputColorSpace=jn;let Z=0,G=0,H=null,O=-1,Y=null;const K=new Nt,$=new Nt;let xe=null;const W=new Xe(0);let le=0,Se=t.width,ue=t.height,me=1,Ne=null,Je=null;const ke=new Nt(0,0,Se,ue),Ze=new Nt(0,0,Se,ue);let Ue=!1;const Q=new pl,he=new bm;let ge=!1,de=!1;const _e=new xt,$e=new N,Oe=new Nt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function rt(){return H===null?me:1}let k=i;function yt(E,B){return t.getContext(E,B)}let Ye,ft,V,ve,ae,Le,b,w,X,ce,te,ye,Re,re,oe,we,L,se,ie,be,Ee,U,ee;try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cm}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),k===null){const B="webgl2";if(k=yt(B,E),k===null)throw yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(E){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),dt("WebGLRenderer: "+E.message),E}function fe(){Ye=new PA(k),Ye.init(),Ee=new vR(k,Ye),ft=new xA(k,Ye,e,Ee),V=new mR(k,Ye),ft.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),z=k.createFramebuffer(),C=k.createFramebuffer(),F=k.createFramebuffer(),ve=new NA(k),ae=new tR,Le=new gR(k,Ye,V,ae,ft,Ee,ve),b=new CA(P),w=new UE(k),U=new vA(k,w),X=new LA(k,w,ve,U),ce=new UA(k,X,w,U,ve),se=new DA(k,ft,Le),oe=new yA(ae),te=new eR(P,b,Ye,ft,U,oe),ye=new wR(P,ae),Re=new iR,re=new uR(Ye),L=new gA(P,b,V,ce,m,l),we=new pR(P,ce,ft),ee=new ER(k,ve,ft,V),ie=new _A(k,Ye,ve),be=new IA(k,Ye,ve),ve.programs=te.programs,P.capabilities=ft,P.extensions=Ye,P.properties=ae,P.renderLists=Re,P.shadowMap=we,P.state=V,P.info=ve}_!==ni&&(D=new OA(_,t.width,t.height,a,r,s));const q=new SR(P,k);this.xr=q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(E){E!==void 0&&(me=E,this.setSize(Se,ue,!1))},this.getSize=function(E){return E.set(Se,ue)},this.setSize=function(E,B,ne=!0){if(q.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=E,ue=B,t.width=Math.floor(E*me),t.height=Math.floor(B*me),ne===!0&&(t.style.width=E+"px",t.style.height=B+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Se*me,ue*me).floor()},this.setDrawingBufferSize=function(E,B,ne){Se=E,ue=B,me=ne,t.width=Math.floor(E*ne),t.height=Math.floor(B*ne),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===ni){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(ke)},this.setViewport=function(E,B,ne,J){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,B,ne,J),V.viewport(K.copy(ke).multiplyScalar(rt()).round())},this.getScissor=function(E){return E.copy(Ze)},this.setScissor=function(E,B,ne,J){E.isVector4?Ze.set(E.x,E.y,E.z,E.w):Ze.set(E,B,ne,J),V.scissor($.copy(Ze).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){V.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){Ne=E},this.setTransparentSort=function(E){Je=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,ne=!0){let J=0;if(E){let j=!1;if(H!==null){const Pe=H.texture.format;j=v.has(Pe)}if(j){const Pe=H.texture.type,Ge=d.has(Pe),Ce=L.getClearColor(),Fe=L.getClearAlpha(),We=Ce.r,tt=Ce.g,at=Ce.b;Ge?(g[0]=We,g[1]=tt,g[2]=at,g[3]=Fe,k.clearBufferuiv(k.COLOR,0,g)):(y[0]=We,y[1]=tt,y[2]=at,y[3]=Fe,k.clearBufferiv(k.COLOR,0,y))}else J|=k.COLOR_BUFFER_BIT}B&&(J|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),L.dispose(),Re.dispose(),re.dispose(),Le.dispose(),ae.dispose(),b.dispose(),ce.dispose(),X.dispose(),U.dispose(),ee.dispose(),te.dispose(),q.dispose(),q.removeEventListener("sessionstart",rr),q.removeEventListener("sessionend",Bi),Ht.stop()};function Me(E){E.preventDefault(),Uc("WebGLRenderer: Context Lost."),R=!0}function ze(){Uc("WebGLRenderer: Context Restored."),R=!1;const E=ve.autoReset,B=we.enabled,ne=we.autoUpdate,J=we.needsUpdate,j=we.type;fe(),ve.autoReset=E,we.enabled=B,we.autoUpdate=ne,we.needsUpdate=J,we.type=j}function Ae(E){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){const B=E.target;B.removeEventListener("dispose",nt),Mt(B)}function Mt(E){Rt(E),ae.remove(E)}function Rt(E){const B=ae.get(E).programs;B!==void 0&&(B.forEach(function(ne){te.releaseProgram(ne)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,ne,J,j,Pe){B===null&&(B=Ke);const Ge=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ce=nS(E,B,ne,J,j);V.setMaterial(J,Ge);let Fe=ne.index,We=1;if(J.wireframe===!0){if(Fe=X.getWireframeAttribute(ne),Fe===void 0)return;We=2}const tt=ne.drawRange,at=ne.attributes.position;let He=tt.start*We,lt=(tt.start+tt.count)*We;Pe!==null&&(He=Math.max(He,Pe.start*We),lt=Math.min(lt,(Pe.start+Pe.count)*We)),Fe!==null?(He=Math.max(He,0),lt=Math.min(lt,Fe.count)):at!=null&&(He=Math.max(He,0),lt=Math.min(lt,at.count));const Vt=lt-He;if(Vt<0||Vt===1/0)return;U.setup(j,J,Ce,ne,Fe);let wt,St=ie;if(Fe!==null&&(wt=w.get(Fe),St=be,St.setIndex(wt)),j.isMesh)J.wireframe===!0?(V.setLineWidth(J.wireframeLinewidth*rt()),St.setMode(k.LINES)):St.setMode(k.TRIANGLES);else if(j.isLine){let pn=J.linewidth;pn===void 0&&(pn=1),V.setLineWidth(pn*rt()),j.isLineSegments?St.setMode(k.LINES):j.isLineLoop?St.setMode(k.LINE_LOOP):St.setMode(k.LINE_STRIP)}else j.isPoints?St.setMode(k.POINTS):j.isSprite&&St.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))St.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const pn=j._multiDrawStarts,Ve=j._multiDrawCounts,Rn=j._multiDrawCount,mt=Fe?w.get(Fe).bytesPerElement:1,hs=ae.get(J).currentProgram.getUniforms();for(let mn=0;mn<Rn;mn++)hs.setValue(k,"_gl_DrawID",mn),St.render(pn[mn]/mt,Ve[mn])}else if(j.isInstancedMesh)St.renderInstances(He,Vt,j.count);else if(ne.isInstancedBufferGeometry){const pn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,pn);St.renderInstances(He,Vt,Ve)}else St.render(He,Vt)};function Gt(E,B,ne,J){I!==null&&E.isNodeMaterial&&I.setObject(J,E),ge===!0&&oe.setState(E,ne,!1),E.transparent===!0&&E.side===nn&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,Ko(E,B,J),E.side=Us,E.needsUpdate=!0,Ko(E,B,J),E.side=nn):Ko(E,B,J)}this.compile=function(E,B,ne=null){ne===null&&(ne=E),I!==null&&I.renderStart(E,B,ne),T=re.get(ne),T.init(B),M.push(T),ne.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),E!==ne&&E.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),de=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,de),ge===!0&&oe.setGlobalState(this.clippingPlanes,B),I!==null&&we.render(T.state.shadowsArray,ne,B);const J=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Pe=j.material;if(Pe)if(Array.isArray(Pe))for(let Ge=0;Ge<Pe.length;Ge++){const Ce=Pe[Ge];Gt(Ce,ne,B,j),J.add(Ce)}else Gt(Pe,ne,B,j),J.add(Pe)}),T=M.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(E,B,ne=null){const J=this.compile(E,B,ne);return new Promise(j=>{function Pe(){if(J.forEach(function(Ge){const Fe=ae.get(Ge).currentProgram;(Fe===void 0||Fe.isReady())&&J.delete(Ge)}),J.size===0){j(E);return}setTimeout(Pe,10)}Ye.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let bn=null;function qn(E){bn&&bn(E)}function rr(){Ht.stop()}function Bi(){Ht.start()}const Ht=new Hy;Ht.setAnimationLoop(qn),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(E){bn=E,q.setAnimationLoop(E),E===null?Ht.stop():Ht.start()},q.addEventListener("sessionstart",rr),q.addEventListener("sessionend",Bi),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(E,B);const ne=q.enabled===!0&&q.isPresenting===!0,J=D!==null&&(H===null||ne)&&D.begin(P,H);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,B,H),T=re.get(E,M.length),T.init(B),T.state.textureUnits=Le.getTextureUnits(),M.push(T),_e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?he.setFromArrayCamera(B):Q.setFromProjectionMatrix(_e,Di,B.reversedDepth),de=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,de),A=Re.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Ge=P.xr.getDepthSensingMesh();Ge!==null&&$n(Ge,B,-1/0,P.sortObjects)}$n(E,B,0,P.sortObjects),A.finish(),I!==null&&I.updateLights(T.state.lightsArray),P.sortObjects===!0&&A.sort(Ne,Je),je=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,je&&L.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ge===!0&&oe.beginShadows();const j=T.state.shadowsArray;if(we.render(j,E,B),ge===!0&&oe.endShadows(),(J&&D.hasRenderPass())===!1){const Ge=A.opaque,Ce=A.transmissive;if(T.setupLights(),B.isArrayCamera){const Fe=B.cameras;if(Ce.length>0)for(let We=0,tt=Fe.length;We<tt;We++){const at=Fe[We];ui(Ge,Ce,E,at)}je&&L.render(E);for(let We=0,tt=Fe.length;We<tt;We++){const at=Fe[We];Si(A,E,at,at.viewport)}}else Ce.length>0&&ui(Ge,Ce,E,B),je&&L.render(E),Si(A,E,B)}H!==null&&G===0&&(Le.updateMultisampleRenderTarget(H),Le.updateRenderTargetMipmap(H)),J&&D.end(P),E.isScene===!0&&E.onAfterRender(P,E,B),U.resetDefaultState(),O=-1,Y=null,M.pop(),M.length>0?(T=M[M.length-1],Le.setTextureUnits(T.state.textureUnits),ge===!0&&oe.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function $n(E,B,ne,J){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const Ge=B.isArrayCamera?he:Q;if(!E.frustumCulled||E.intersectsFrustum(Ge)){J&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);const Ce=ce.update(E),Fe=E.material;Fe.visible&&A.push(E,Ce,Fe,ne,Oe.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const Ge=B.isArrayCamera?he:Q;if(!E.frustumCulled||E.intersectsFrustum(Ge)){const Ce=ce.update(E),Fe=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Oe.copy(Ce.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Fe)){const We=Ce.groups;for(let tt=0,at=We.length;tt<at;tt++){const He=We[tt],lt=Fe[He.materialIndex];lt&&lt.visible&&A.push(E,Ce,lt,ne,Oe.z,He,B)}}else Fe.visible&&A.push(E,Ce,Fe,ne,Oe.z,null,B)}}}const Pe=E.children;for(let Ge=0,Ce=Pe.length;Ge<Ce;Ge++)$n(Pe[Ge],B,ne,J)}function Si(E,B,ne,J){const{opaque:j,transmissive:Pe,transparent:Ge}=E;T.setupLightsView(ne),ge===!0&&oe.setGlobalState(P.clippingPlanes,ne),J&&V.viewport(K.copy(J)),j.length>0&&Mi(j,B,ne),Pe.length>0&&Mi(Pe,B,ne),Ge.length>0&&Mi(Ge,B,ne),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ui(E,B,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){const He=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new On(1,1,{generateMipmaps:!0,type:He?Fn:ni,minFilter:qr,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Pe=T.state.transmissionRenderTarget[J.id],Ge=J.viewport||K;Pe.setSize(Ge.z*P.transmissionResolutionScale,Ge.w*P.transmissionResolutionScale);const Ce=P.getRenderTarget(),Fe=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(Pe),P.getClearColor(W),le=P.getClearAlpha(),le<1&&P.setClearColor(16777215,.5),P.clear(),je&&L.render(ne);const tt=P.toneMapping;P.toneMapping=Sr;const at=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),ge===!0&&oe.setGlobalState(P.clippingPlanes,J),Mi(E,ne,J),Le.updateMultisampleRenderTarget(Pe),Le.updateRenderTargetMipmap(Pe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let lt=0,Vt=B.length;lt<Vt;lt++){const wt=B[lt],{object:St,geometry:pn,material:Ve,group:Rn}=wt;if(Ve.side===nn&&St.layers.test(J.layers)){const mt=Ve.side;Ve.side=sn,Ve.needsUpdate=!0,Vm(St,ne,J,pn,Ve,Rn),Ve.side=mt,Ve.needsUpdate=!0,He=!0}}He===!0&&(Le.updateMultisampleRenderTarget(Pe),Le.updateRenderTargetMipmap(Pe))}P.setRenderTarget(Ce,Fe,We),P.setClearColor(W,le),at!==void 0&&(J.viewport=at),P.toneMapping=tt}function Mi(E,B,ne){const J=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Pe=E.length;j<Pe;j++){const Ge=E[j],{object:Ce,geometry:Fe,group:We}=Ge;let tt=Ge.material;tt.allowOverride===!0&&J!==null&&(tt=J),Ce.layers.test(ne.layers)&&Vm(Ce,B,ne,Fe,tt,We)}}function Vm(E,B,ne,J,j,Pe){I!==null&&j.isNodeMaterial&&I.setObject(E,j),E.onBeforeRender(P,B,ne,J,j,Pe),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(P,B,ne,J,E,Pe),j.transparent===!0&&j.side===nn&&j.forceSinglePass===!1?(j.side=sn,j.needsUpdate=!0,P.renderBufferDirect(ne,B,J,j,E,Pe),j.side=Us,j.needsUpdate=!0,P.renderBufferDirect(ne,B,J,j,E,Pe),j.side=nn):P.renderBufferDirect(ne,B,J,j,E,Pe),E.onAfterRender(P,B,ne,J,j,Pe)}function Wm(E){let B=0;for(const ne of E)ne.texture!==null&&B++;return B}function Ko(E,B,ne){B.isScene!==!0&&(B=Ke);const J=ae.get(E),j=T.state.lights,Pe=T.state.shadowsArray,Ge=j.state.version,Ce=te.getParameters(E,j.state,Pe,B,ne,T.state.lightProbeGridArray),Fe=te.getProgramCacheKey(Ce);let We=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;const tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=b.get(E.envMap||J.environment,tt),J.envMapRotation=J.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",nt),We=new Map,J.programs=We,J.programVariants=new Map);let at=We.get(Fe);if(at!==void 0){if(J.currentProgram===at&&J.lightsStateVersion===Ge)return Ym(E,Ce),at}else Ce.uniforms=te.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,ne,Ce),E.onBeforeCompile(Ce,P),at=te.acquireProgram(Ce,Fe),We.set(Fe,at),J.uniforms=Ce.uniforms;const He=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=oe.uniform),Ym(E,Ce),J.needsLights=rS(E),J.lightsStateVersion=Ge,J.needsLights&&(He.ambientLightColor.value=j.state.ambient,He.lightProbe.value=j.state.probe,He.sunLights.value=j.state.sun,He.sunLightShadows.value=j.state.sunShadow,He.directionalLights.value=j.state.directional,He.directionalLightShadows.value=j.state.directionalShadow,He.spotLights.value=j.state.spot,He.spotLightShadows.value=j.state.spotShadow,He.rectAreaLights.value=j.state.rectArea,He.ltc_1.value=j.state.rectAreaLTC1,He.ltc_2.value=j.state.rectAreaLTC2,He.pointLights.value=j.state.point,He.pointLightShadows.value=j.state.pointShadow,He.hemisphereLights.value=j.state.hemi,He.sunShadowMatrix.value=j.state.sunShadowMatrix,He.sunShadowCascade.value=j.state.sunShadowCascade,He.directionalShadowMatrix.value=j.state.directionalShadowMatrix,He.spotLightMatrix.value=j.state.spotLightMatrix,He.spotLightMap.value=j.state.spotLightMap,He.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Wm(T.state.lightProbeGridArray),J.currentProgram=at,J.uniformsList=null,at}function tS(E,B,ne,J,j){const Pe=ae.get(E),Ge=Pe.currentProgram.id+","+J+","+j;let Ce=Pe.programVariants.get(Ge);return Ce===void 0?(Ce=Ko(E,B,ne),Pe.programVariants.set(Ge,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=J,Pe.toneMapping=j),Ce}function Xm(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=tc.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Ym(E,B){const ne=ae.get(E);ne.outputColorSpace=B.outputColorSpace,ne.batching=B.batching,ne.batchingColor=B.batchingColor,ne.instancing=B.instancing,ne.instancingColor=B.instancingColor,ne.instancingMorph=B.instancingMorph,ne.skinning=B.skinning,ne.morphTargets=B.morphTargets,ne.morphNormals=B.morphNormals,ne.morphColors=B.morphColors,ne.morphTargetsCount=B.morphTargetsCount,ne.numClippingPlanes=B.numClippingPlanes,ne.numIntersection=B.numClipIntersection,ne.vertexAlphas=B.vertexAlphas,ne.vertexTangents=B.vertexTangents,ne.toneMapping=B.toneMapping}function nS(E,B,ne,J,j){B.isScene!==!0&&(B=Ke),Le.resetTextureUnits();const Pe=B.fog,Ge=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Ce=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ut.workingColorSpace,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,We=b.get(J.envMap||Ge,Fe),tt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,at=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),He=!!ne.morphAttributes.position,lt=!!ne.morphAttributes.normal,Vt=!!ne.morphAttributes.color;let wt=Sr;J.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(wt=P.toneMapping);const St=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,pn=St!==void 0?St.length:0,Ve=ae.get(J),Rn=T.state.lights;if(ge===!0&&(de===!0||E!==Y)){const Lt=E===Y&&J.id===O;oe.setState(J,E,Lt)}let mt=!1,hs=!1;J.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Rn.state.version||j.isBatchedMesh&&Ve.batching===!1||!j.isBatchedMesh&&Ve.batching===!0||j.isBatchedMesh&&Ve.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ve.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ve.instancing===!1||!j.isInstancedMesh&&Ve.instancing===!0||j.isSkinnedMesh&&Ve.skinning===!1||!j.isSkinnedMesh&&Ve.skinning===!0||j.isInstancedMesh&&Ve.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ve.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ve.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ve.instancingMorph===!1&&j.morphTexture!==null||Ve.envMap!==We||J.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==oe.numPlanes||Ve.numIntersection!==oe.numIntersection)||Ve.vertexAlphas!==tt||Ve.vertexTangents!==at||Ve.morphTargets!==He||Ve.morphNormals!==lt||Ve.morphColors!==Vt||Ve.morphTargetsCount!==pn||Ve.numLightProbeGrids!==Wm(T.state.lightProbeGridArray)?mt=!0:(Ve.outputColorSpace!==Ce||Ve.toneMapping!==wt)&&(hs=!0):(mt=!0,Ve.__version=J.version);let mn=Ve.currentProgram;(mt===!0||hs===!0)&&(mn=hs===!0?tS(J,B,j,Ce,wt):Ko(J,B,j),I&&J.isNodeMaterial&&I.onUpdateProgram(J,mn,Ve));let Pl=!1,Cr=!1,ds=!1;const ht=mn.getUniforms(),an=Ve.uniforms;if(V.useProgram(mn.program)&&(Pl=!0,Cr=!0,ds=!0),J.id!==O&&(O=J.id,Cr=!0),Pl||Y!==E){V.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(k,"projectionMatrix",E.projectionMatrix),ht.setValue(k,"viewMatrix",E.matrixWorldInverse);const jt=ht.map.cameraPosition;jt!==void 0&&jt.setValue(k,$e.setFromMatrixPosition(E.matrixWorld)),ft.logarithmicDepthBuffer&&ht.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ht.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,Cr=!0,ds=!0)}if(Ve.needsLights&&(Rn.state.sunShadowMap.length>0&&ht.setValue(k,"sunShadowMap",Rn.state.sunShadowMap,Le),Rn.state.directionalShadowMap.length>0&&ht.setValue(k,"directionalShadowMap",Rn.state.directionalShadowMap,Le),Rn.state.spotShadowMap.length>0&&ht.setValue(k,"spotShadowMap",Rn.state.spotShadowMap,Le),Rn.state.pointShadowMap.length>0&&ht.setValue(k,"pointShadowMap",Rn.state.pointShadowMap,Le)),j.isSkinnedMesh){ht.setOptional(k,j,"bindMatrix"),ht.setOptional(k,j,"bindMatrixInverse");const Lt=j.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(k,"boneTexture",Lt.boneTexture,Le))}j.isBatchedMesh&&(ht.setOptional(k,j,"batchingTexture"),ht.setValue(k,"batchingTexture",j._matricesTexture,Le),ht.setOptional(k,j,"batchingIdTexture"),ht.setValue(k,"batchingIdTexture",j._indirectTexture,Le),ht.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&ht.setValue(k,"batchingColorTexture",j._colorsTexture,Le));const wi=ne.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&se.update(j,ne,mn),(Cr||Ve.receiveShadow!==j.receiveShadow)&&(Ve.receiveShadow=j.receiveShadow,ht.setValue(k,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(an.envMapIntensity.value=B.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=AR()),Cr){if(ht.setValue(k,"toneMappingExposure",P.toneMappingExposure),Ve.needsLights&&iS(an,ds),Pe&&J.fog===!0&&ye.refreshFogUniforms(an,Pe),ye.refreshMaterialUniforms(an,J,me,ue,T.state.transmissionRenderTarget[E.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Lt=S;let jt=0;for(const sr of T.state.lightProbeGridArray)sr.texture!==null&&(Lt.textures[jt]=sr.texture,Lt.min[jt]=sr.boundingBox.min,Lt.max[jt]=sr.boundingBox.max,Lt.resolution[jt]=sr.resolution,jt++);for(const sr in Lt)Lt[sr].length=jt;an.probesSH.value=Lt.textures,an.probesMin.value=Lt.min,an.probesMax.value=Lt.max,an.probesResolution.value=Lt.resolution}tc.upload(k,Xm(Ve),an,Le)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(tc.upload(k,Xm(Ve),an,Le),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ht.setValue(k,"center",j.center),ht.setValue(k,"modelViewMatrix",j.modelViewMatrix),ht.setValue(k,"normalMatrix",j.normalMatrix),ht.setValue(k,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){const Lt=J.uniformsGroups;for(let jt=0,sr=Lt.length;jt<sr;jt++){const $m=Lt[jt];ee.update($m,mn),ee.bind($m,mn)}}return mn}function iS(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function rS(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,B,ne){const J=ae.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ae.get(E.texture).__webglTexture=B,ae.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const ne=ae.get(E);ne.__webglFramebuffer=B,ne.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,ne=0){H=E,Z=B,G=ne;let J=null,j=!1,Pe=!1;if(E){const Ce=ae.get(E);if(Ce.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(k.FRAMEBUFFER,Ce.__webglFramebuffer),K.copy(E.viewport),$.copy(E.scissor),xe=E.scissorTest,V.viewport(K),V.scissor($),V.setScissorTest(xe),O=-1;return}else if(Ce.__webglFramebuffer===void 0)Le.setupRenderTarget(E);else if(Ce.__hasExternalTextures)Le.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const tt=E.depthTexture;if(Ce.__boundDepthTexture!==tt){if(tt!==null&&ae.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(E)}}const Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Pe=!0);const We=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[B])?J=We[B][ne]:J=We[B],j=!0):E.samples>0&&Le.useMultisampledRTT(E)===!1?J=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?J=We[ne]:J=We,K.copy(E.viewport),$.copy(E.scissor),xe=E.scissorTest}else K.copy(ke).multiplyScalar(me).floor(),$.copy(Ze).multiplyScalar(me).floor(),xe=Ue;if(ne!==0&&(J=z),V.bindFramebuffer(k.FRAMEBUFFER,J)&&V.drawBuffers(E,J),V.viewport(K),V.scissor($),V.setScissorTest(xe),j){const Ce=ae.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,ne)}else if(Pe){const Ce=B;for(let Fe=0;Fe<E.textures.length;Fe++){const We=ae.get(E.textures[Fe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Fe,We.__webglTexture,ne,Ce)}}else if(E!==null&&ne!==0){const Ce=ae.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ce.__webglTexture,ne)}O=-1};function qm(E){const B=ae.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=ft.textureFormatReadable(E.format),B.__typeReadable=ft.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,ne,J,j,Pe,Ge,Ce=0){if(!(E&&E.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){V.bindFramebuffer(k.FRAMEBUFFER,Fe);try{const We=E.textures[Ce],tt=We.format,at=We.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce);const He=qm(We);if(He.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-J&&ne>=0&&ne<=E.height-j&&k.readPixels(B,ne,J,j,Ee.convert(tt),Ee.convert(at),Pe)}finally{const We=H!==null?ae.get(H).__webglFramebuffer:null;V.bindFramebuffer(k.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,B,ne,J,j,Pe,Ge,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(B>=0&&B<=E.width-J&&ne>=0&&ne<=E.height-j){V.bindFramebuffer(k.FRAMEBUFFER,Fe);const We=E.textures[Ce],tt=We.format,at=We.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce);const He=qm(We);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,lt),k.bufferData(k.PIXEL_PACK_BUFFER,Pe.byteLength,k.STREAM_READ),k.readPixels(B,ne,J,j,Ee.convert(tt),Ee.convert(at),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Vt=H!==null?ae.get(H).__webglFramebuffer:null;V.bindFramebuffer(k.FRAMEBUFFER,Vt);const wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await dw(k,wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Pe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(lt),k.deleteSync(wt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,ne=0){const J=Math.pow(2,-ne),j=Math.floor(E.image.width*J),Pe=Math.floor(E.image.height*J),Ge=B!==null?B.x:0,Ce=B!==null?B.y:0;Le.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,ne,0,0,Ge,Ce,j,Pe),V.unbindTexture()},this.copyTextureToTexture=function(E,B,ne=null,J=null,j=0,Pe=0){let Ge,Ce,Fe,We,tt,at,He,lt,Vt;const wt=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(ne!==null)Ge=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,We=ne.min.x,tt=ne.min.y,at=ne.isBox3?ne.min.z:0;else{const ht=Math.pow(2,-j);Ge=Math.floor(wt.width*ht),Ce=Math.floor(wt.height*ht),E.isDataArrayTexture?Fe=wt.depth:E.isData3DTexture?Fe=Math.floor(wt.depth*ht):Fe=1,We=0,tt=0,at=0}J!==null?(He=J.x,lt=J.y,Vt=J.z):(He=0,lt=0,Vt=0);const St=Ee.convert(B.format),pn=Ee.convert(B.type);let Ve;B.isData3DTexture?(Le.setTexture3D(B,0),Ve=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Le.setTexture2DArray(B,0),Ve=k.TEXTURE_2D_ARRAY):(Le.setTexture2D(B,0),Ve=k.TEXTURE_2D),V.activeTexture(k.TEXTURE0),V.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),V.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),V.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);const Rn=V.getParameter(k.UNPACK_ROW_LENGTH),mt=V.getParameter(k.UNPACK_IMAGE_HEIGHT),hs=V.getParameter(k.UNPACK_SKIP_PIXELS),mn=V.getParameter(k.UNPACK_SKIP_ROWS),Pl=V.getParameter(k.UNPACK_SKIP_IMAGES);V.pixelStorei(k.UNPACK_ROW_LENGTH,wt.width),V.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt.height),V.pixelStorei(k.UNPACK_SKIP_PIXELS,We),V.pixelStorei(k.UNPACK_SKIP_ROWS,tt),V.pixelStorei(k.UNPACK_SKIP_IMAGES,at);const Cr=E.isDataArrayTexture||E.isData3DTexture,ds=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const ht=ae.get(E),an=ae.get(B),wi=ae.get(ht.__renderTarget),Lt=ae.get(an.__renderTarget);V.bindFramebuffer(k.READ_FRAMEBUFFER,wi.__webglFramebuffer),V.bindFramebuffer(k.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let jt=0;jt<Fe;jt++)Cr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,j,at+jt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.get(B).__webglTexture,Pe,Vt+jt)),k.blitFramebuffer(We,tt,We+Ge,tt+Ce,He,lt,He+Ge,lt+Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);V.bindFramebuffer(k.READ_FRAMEBUFFER,null),V.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||ae.has(E)){const ht=ae.get(E),an=ae.get(B);V.bindFramebuffer(k.READ_FRAMEBUFFER,C),V.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let wi=0;wi<Fe;wi++)Cr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ht.__webglTexture,j,at+wi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,j),ds?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,Pe,Vt+wi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,Pe),j!==0?k.blitFramebuffer(We,tt,We+Ge,tt+Ce,He,lt,He+Ge,lt+Ce,k.COLOR_BUFFER_BIT,k.NEAREST):ds?k.copyTexSubImage3D(Ve,Pe,He,lt,Vt+wi,We,tt,Ge,Ce):k.copyTexSubImage2D(Ve,Pe,He,lt,We,tt,Ge,Ce);V.bindFramebuffer(k.READ_FRAMEBUFFER,null),V.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ds?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ve,Pe,He,lt,Vt,Ge,Ce,Fe,St,pn,wt.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ve,Pe,He,lt,Vt,Ge,Ce,Fe,St,wt.data):k.texSubImage3D(Ve,Pe,He,lt,Vt,Ge,Ce,Fe,St,pn,wt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Pe,He,lt,Ge,Ce,St,pn,wt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Pe,He,lt,wt.width,wt.height,St,wt.data):k.texSubImage2D(k.TEXTURE_2D,Pe,He,lt,Ge,Ce,St,pn,wt);V.pixelStorei(k.UNPACK_ROW_LENGTH,Rn),V.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt),V.pixelStorei(k.UNPACK_SKIP_PIXELS,hs),V.pixelStorei(k.UNPACK_SKIP_ROWS,mn),V.pixelStorei(k.UNPACK_SKIP_IMAGES,Pl),Pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ve),V.unbindTexture()},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&Le.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Le.setTextureCube(E,0):E.isData3DTexture?Le.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Le.setTexture2DArray(E,0):Le.setTexture2D(E,0),V.unbindTexture()},this.resetState=function(){Z=0,G=0,H=null,V.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function RR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=dv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let _=0;_<o[c].length;++_)p.push(o[c][_][f]);const m=dv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function dv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Tn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let m=0;m<t;m++){const _=c.getComponent(f,m);a.setComponent(f+h,m,_)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}class ei{constructor(){this.parts=[],this.placer=new Tt}add(e,t=0,i=0,r=0,s=0,o=0,a=0,l=1,u=l,c=l){this.placer.position.set(t,i,r),this.placer.rotation.set(s,o,a),this.placer.scale.set(l,u,c),this.placer.updateMatrix();const h=e.index?e.toNonIndexed():e.clone();return h.applyMatrix4(this.placer.matrix),this.parts.push(h),this}geometry(){const e=RR(this.parts,!1);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){const i=new qe(this.geometry(),e);return i.castShadow=t,i.receiveShadow=!0,i}}function fi(n,e){const t=n.getAttribute("position").count,i=new Float32Array(t*3);for(let r=0;r<t;r+=1)e.toArray(i,r*3);return n.setAttribute("color",new Tn(i,3)),n}function Ii(n,e,t,i,r){const s=new Cs,o=Math.PI*2/e,a=Math.min(.075,n*.14),l=(m,_,v=!1)=>{v?s.moveTo(Math.cos(_)*m,Math.sin(_)*m):s.lineTo(Math.cos(_)*m,Math.sin(_)*m)};for(let m=0;m<e;m+=1){const _=m*o;l(n-a,_-o*.3,m===0),l(n+a*.75,_-o*.15),l(n+a,_-o*.1),l(n+a,_+o*.1),l(n+a*.75,_+o*.15),l(n-a,_+o*.3)}s.closePath();const u=m=>{const _=new Bo;m(_),s.holes.push(_)},c=r*1.18,h=n-a-n*.11,f=(m,_,v,d)=>u(g=>{g.absarc(0,0,_,v,d,!1),g.absarc(0,0,m,d,v,!0),g.closePath()});if(i==="round"||i==="many"){const m=i==="round"?6:9,_=(c+h)/2,v=Math.min((h-c)/2,Math.sin(Math.PI/m)*_*.8);for(let d=0;d<m;d+=1){const g=d/m*Math.PI*2;u(y=>y.absarc(Math.cos(g)*_,Math.sin(g)*_,v,0,Math.PI*2,!0))}}else if(i==="wedge")for(let m=0;m<5;m+=1){const _=m/5*Math.PI*2;f(c,h,_+.13,_+Math.PI*.4-.13)}else if(i==="slot")for(let m=0;m<12;m+=1){const _=m/12*Math.PI*2;f(c,h,_+.1,_+Math.PI/6-.1)}else for(let m=0;m<3;m+=1){const _=m/3*Math.PI*2;f(c+.03,h,_+.24,_+Math.PI*.66-.24)}const p=new is(s,{depth:t,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:1,curveSegments:10});return p.translate(0,0,-t/2),p}function nc(n){const e=new Cs,t=48;for(let s=0;s<=t;s+=1){const o=s/t*Math.PI*2,a=n*(.36+.64*Math.pow(Math.abs(Math.cos(o)),.85)),l=Math.cos(o)*a,u=Math.sin(o)*a*1.15;s===0?e.moveTo(l,u):e.lineTo(l,u)}for(const s of[-1,1]){const o=new Bo;o.absellipse(s*n*.6,0,n*.21,n*.25,0,Math.PI*2,!0),e.holes.push(o)}const i=new is(e,{depth:.07,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:14}),r=new ei;return r.add(i,0,0,.36),r.add(new Ct(n*.17,n*.17,.4,16),0,0,.2,Math.PI/2),r.add(new ti(n*.19,.03,8,20),0,0,.12),r.add(new kt(n*.17,14,10),0,0,.47),r.geometry()}class CR{constructor(e,t,i){this.inner=e,this.outer=t,this.width=i,this.geometry=new zt,this.points=190,this.shown=-1;const r=this.points*2;this.position=new Tn(new Float32Array(r*3),3),this.normal=new Tn(new Float32Array(r*3),3);const s=new Float32Array(r*2),o=[];for(let a=0;a<this.points;a+=1)if(s[a*4]=a/12,s[a*4+1]=0,s[a*4+2]=a/12,s[a*4+3]=1,a>0){const l=a*2;o.push(l-2,l,l-1,l-1,l,l+1)}this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("normal",this.normal),this.geometry.setAttribute("uv",new Tn(s,2)),this.geometry.setIndex(o),this.set(0)}set(e){if(Math.abs(e-this.shown)<.002)return;this.shown=e;const t=4.5+e*3.5,i=.42+e*1.9;for(let r=0;r<this.points;r+=1){const s=r/(this.points-1),o=this.inner+(this.outer-this.inner)*(e*Math.pow(s,i)+(1-e)*Math.pow(s,.42)),a=(s-1)*t*Math.PI*2,l=Math.cos(a),u=Math.sin(a);this.position.setXYZ(r*2,l*o,u*o,-this.width/2),this.position.setXYZ(r*2+1,l*o,u*o,this.width/2),this.normal.setXYZ(r*2,l*.8,u*.8,.6),this.normal.setXYZ(r*2+1,l*.8,u*.8,.6)}this.position.needsUpdate=!0,this.normal.needsUpdate=!0,this.geometry.computeBoundingSphere()}}const wr=0,zr=1,Ss=2,Um=3,bo=4,Dn=[{name:"Lap gear",does:"Slow laps",piece:"The grand parade",pieceLine:"Every fish falls in line.",metal:14264654,enamel:"#1f6f78",pace:.62,drain:1},{name:"Ring gear",does:"Round in rings",piece:"The carousel",pieceLine:"Wheels within wheels.",metal:13663310,enamel:"#a8442a",pace:1.05,drain:1.1},{name:"Eight gear",does:"Figure of eight",piece:"The endless ribbon",pieceLine:"One loop for all twelve.",metal:11451595,enamel:"#2f4f93",pace:.8,drain:1.1},{name:"Swift gear",does:"Fast laps",piece:"The whirlpool",pieceLine:"Hold on to the glass.",metal:14728535,enamel:"#b98212",pace:1.75,drain:1.6},{name:"Tumble gear",does:"Upside down",piece:"The world turned over",pieceLine:"Even the tune is upside down.",metal:11636676,enamel:"#6a3a86",pace:.66,drain:1}],fr=3,Sl=1,PR=[80,95,80],pv=12,LR=.23,IR=.05,NR=.62,Eu=()=>({level:0,drive:0,angle:0,stroke:0,rest:0,jolt:0,gear:wr,next:wr,swap:1}),DR=n=>{const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};class UR{constructor(){this.springs=[Eu(),Eu(),Eu()],this.matched=-1,this.together=0}reset(e,t){this.springs.forEach((i,r)=>{const s=e[r];Object.assign(i,Eu()),i.gear=s,i.next=s,i.level=t,i.drive=t>0?1:0}),this.matched=-1,this.together=0}swapGear(e,t){const i=this.springs[e];return i.swap<.5?!1:(i.next=t??(i.gear+1)%Dn.length,i.swap=i.swap<1?1-i.swap:0,!0)}update(e,t,i,r){this.springs.forEach((u,c)=>{if(u.jolt=Math.max(0,u.jolt-e*4),u.rest=Math.max(0,u.rest-e),t===c&&u.stroke<=0&&u.rest<=0&&(u.level>=.985?(u.jolt=1,u.rest=.55,r({kind:"tight",column:c})):(u.stroke=1,r({kind:"stroke",column:c,level:u.level}))),u.stroke>0){const f=Math.min(u.stroke,e/LR);u.stroke-=f,u.stroke<=1e-6&&(u.stroke=0,u.rest=IR),u.angle-=f*Math.PI;const p=u.level;u.level=Math.min(1,u.level+f/pv),p<.985&&u.level>=.985&&(u.level=1,r({kind:"full",column:c}))}else if(!i&&u.level>0){const f=Math.min(u.level,e*Dn[u.gear].drain*(.45+.55*u.drive)/PR[c]);u.level-=f,u.angle+=f*pv*Math.PI,u.level<=0&&(u.level=0,r({kind:"stopped",column:c}))}const h=u.level>0?.24+.76*DR(u.level/.34):0;if(u.drive+=(h-u.drive)*(1-Math.exp(-e*(h>u.drive?3.2:1.3))),h===0&&u.drive<.004&&(u.drive=0),u.swap<1){const f=u.swap;u.swap=Math.min(1,u.swap+e/NR),f<.5&&u.swap>=.5&&(u.gear=u.next),u.swap>=1&&r({kind:"seated",column:c})}});const[s,o,a]=this.springs,l=s.gear===o.gear&&o.gear===a.gear&&this.springs.every(u=>u.level>0&&u.drive>.3&&u.swap>=1);this.together=l?this.together+e:0,this.matched=this.together>.5?s.gear:-1}}const Jn={left:-3.15,right:3.15,floor:1.82,top:4.86,back:-.72,front:1.02},Ki=[-2.2,0,2.2],Gr=3.4,Ml=[{count:4,length:.72,lane:2.72},{count:3,length:1,lane:3.5},{count:5,length:.62,lane:4.3}],mv=Ml.map(n=>n.count),cp=Ml.reduce((n,e)=>n+e.count,0),mr=Math.PI*2,pa=new N,Tu=new N,Vi=new N,ma=new N,ga=new nr,Au=new nr,_h=new N(1,0,0),xh=new N(0,1,0),FR=new N(0,0,1);function OR(n,e,t,i,r,s){const o=Ml[e].lane,a=e===1?-1:1;if(n===wr||n===bo){const u=a*(r+t/i*(n===bo?mr:mr*.8));return s.set(Math.cos(u)*2.55,o+Math.sin(u*2+t)*(n===bo?.3:.14),.16+Math.sin(u)*(.56+e*.07))}if(n===zr){const u=a*(r+t/i*mr),c=.98+(e===1?.1:0);return s.set(Ki[e]*.97+Math.cos(u)*c,Gr+.02+Math.sin(u)*c*.86,.2+Math.sin(u)*.6)}if(n===Ss){const u=r+t/i*mr;return s.set(Math.sin(u)*2.5*a,o+Math.sin(u*2)*.46,.16+Math.cos(u)*.74)}const l=a*(r-t*.42);return s.set(Math.cos(l)*2.75,o+Math.sin(l*3)*.2,.14+Math.sin(l)*.72)}function kR(n,e,t,i){const r=e/cp;if(n===wr){const a=t+r*mr;return i.set(Math.cos(a)*2.7,3.35+Math.sin(a*2)*.62,.15+Math.sin(a)*.74)}if(n===zr){const a=e%3===0,l=a?4:8,u=a?e/3:e-Math.floor(e/3)-1,c=(a?-1.25:1)*t+u/l*mr,h=a?.86:1.9;return i.set(Math.cos(c)*h*1.12,3.36+Math.sin(c)*h*.7,.18+Math.sin(c)*(a?.4:.7))}if(n===Ss){const a=t+r*mr;return i.set(Math.sin(a)*2.75,3.36+Math.sin(a*2)*1.02,.15+Math.cos(a)*.76)}if(n===Um){const a=t+r*mr*2,l=.45+r*1.75;return i.set(Math.cos(a)*l,2.1+r*2.5,.15+Math.sin(a)*Math.min(.78,l*.6))}const s=t+r*mr,o=e%2===0?1:-1;return i.set(Math.cos(s*o)*2.6,3.36+o*.62+Math.sin(s*3)*.24,.15+Math.sin(s*o)*.72)}class BR{constructor(){this.fish=[],this.phase=[0,1.4,3.1],this.whole=0,this.curious=-1,Ml.forEach((e,t)=>{for(let i=0;i<e.count;i+=1){const r=this.fish.length,s=r*5%cp;this.fish.push({shoal:t,place:i,index:r,length:e.length,pos:new N,vel:new N,turn:new nr,over:0,awake:0,fear:0,beat:r*1.7,effort:0,bed:new N(-2.8+s/(cp-1)*5.6,Jn.floor+e.length*.14,r%2===0?.74:-.2),lean:(r%2===0?1:-1)*(.9+r%3*.12)})}}),this.settle()}settle(){for(const e of this.fish)e.pos.copy(e.bed),e.vel.set(0,0,0),e.awake=0,e.fear=0,e.over=0,e.effort=0,e.turn.setFromAxisAngle(xh,e.index*2.1).multiply(Au.setFromAxisAngle(_h,e.lean));this.curious=-1}scatter(e,t){let i=0;for(const r of this.fish){Vi.set(r.pos.x-e,(r.pos.y-t)*.8,r.pos.z-1.35);const s=Vi.length(),o=Math.max(.35,1.25-s*.2);Vi.normalize(),Math.abs(Vi.x)<.35&&(Vi.x+=r.index%2===0?.6:-.6);const a=(1.6+4.6*r.awake)*o;r.vel.addScaledVector(Vi,a),r.fear=Math.max(r.fear,(.5+1.5*r.awake)*Math.min(1.1,o+.2)),r.awake>.3&&(i+=1)}return this.curious=-1,i}update(e,t,i,r){t.forEach((s,o)=>{this.phase[o]+=e*s.drive*Dn[s.gear].pace}),i>=0&&(this.whole+=e*Dn[i].pace*Math.min(t[0].drive,t[1].drive,t[2].drive)),this.pickCurious(r,t);for(const s of this.fish){const o=t[s.shoal],a=Math.min(1,o.drive/.2);s.awake+=(a-s.awake)*(1-Math.exp(-e*(a>s.awake?2.4:.75))),s.fear=Math.max(0,s.fear-e);const l=i>=0?this.whole:this.phase[s.shoal],u=Dn[o.gear].pace*o.drive,c=(_,v)=>i>=0?kR(i,s.index,_,v):OR(o.gear,s.shoal,s.place,Ml[s.shoal].count,_,v);c(l,pa),c(l+.05,Tu).sub(pa).multiplyScalar(u/.05),s.index===this.curious&&r&&(pa.set(r.x+(s.pos.x<r.x?-1:1)*s.length*.42,r.y,.98),Tu.set(0,0,0));const h=1-s.awake;pa.lerp(s.bed,h*h*(3-2*h)),Tu.multiplyScalar(s.awake);const f=s.fear>0?.1:1,p=(2.2+u*4.4)*f;ma.copy(pa).sub(s.pos).multiplyScalar(p);const m=s.fear>0?1.7:2*Math.sqrt(2.2+u*4.4);ma.addScaledVector(s.vel,-m).addScaledVector(Tu,m*f),this.keepApart(s),ma.clampLength(0,11),s.vel.addScaledVector(ma,e),s.vel.clampLength(0,7),s.pos.addScaledVector(s.vel,e),this.keepIn(s),this.face(s,e,t,i)}}pickCurious(e,t){if(!e){this.curious=-1;return}if(this.curious>=0){const r=this.fish[this.curious];if(r.fear<=0&&t[r.shoal].drive>.3)return;this.curious=-1}let i=1e9;for(const r of this.fish){if(r.fear>0||r.awake<.6)continue;const s=Math.hypot(r.pos.x-e.x,r.pos.y-e.y);s<i&&(i=s,this.curious=r.index)}}keepApart(e){for(const t of this.fish){if(t===e)continue;Vi.copy(e.pos).sub(t.pos),Vi.y*=1.35;const i=(e.length+t.length)*.42,r=Vi.length();r>=i||r<1e-4||ma.addScaledVector(Vi,(i-r)/(i*r)*7*Math.max(.15,e.awake))}}keepIn(e){const{pos:t,vel:i}=e,r=e.length*.42,s=e.length*.18;t.x<Jn.left+r&&(t.x=Jn.left+r,i.x=Math.abs(i.x)*.5),t.x>Jn.right-r&&(t.x=Jn.right-r,i.x=-Math.abs(i.x)*.5),t.y<Jn.floor+s*.6&&(t.y=Jn.floor+s*.6,i.y=Math.abs(i.y)*.4),t.y>Jn.top-s&&(t.y=Jn.top-s,i.y=-Math.abs(i.y)*.4),t.z<Jn.back&&(t.z=Jn.back,i.z=Math.abs(i.z)*.4),t.z>Jn.front&&(t.z=Jn.front,i.z=-Math.abs(i.z)*.4)}face(e,t,i,r){const s=e.vel.length(),a=(r>=0?r:i[e.shoal].gear)===bo&&e.awake>.25?1:0;e.over+=(a-e.over)*(1-Math.exp(-t*2.6));const l=e.awake;if(s>.09){const c=Math.atan2(-e.vel.z,e.vel.x),h=Math.max(-.95,Math.min(.95,Math.asin(Math.max(-1,Math.min(1,e.vel.y/s)))))*Math.min(1,s*1.6)*(.35+.65*l);ga.setFromAxisAngle(xh,c).multiply(Au.setFromAxisAngle(FR,h));const f=e.over*Math.PI+(1-l)*e.lean;ga.multiply(Au.setFromAxisAngle(_h,f)),e.turn.slerp(ga,1-Math.exp(-t*(3+Math.min(9,s*3.4))))}else l<.4&&(ga.setFromAxisAngle(xh,e.index*2.1).multiply(Au.setFromAxisAngle(_h,e.lean)),e.turn.slerp(ga,1-Math.exp(-t*.8)));const u=l*Math.min(1,.3+s*.3)+(e.fear>0?.35:0);e.effort+=(u-e.effort)*(1-Math.exp(-t*6)),e.beat+=t*(3.2*l+s*5.2+(e.fear>0?8:0))*(.62/e.length)}}const zR=[{enamel:13125932,trim:14725216,eye:16761707,tall:.3,thick:.17,belly:.62,fin:1.05},{enamel:14722362,trim:16176265,eye:10482404,tall:.27,thick:.19,belly:.55,fin:1},{enamel:3119764,trim:14725216,eye:16769696,tall:.19,thick:.12,belly:.7,fin:.8}],Gc=[0,.4,.64,.84,1],bu=4,Xi=(n,e)=>n.tall*(Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(e,n.belly)*.97+.015)),.8)+.05);function Ru(n){const e=new Cs;n.forEach(([i,r],s)=>{s===0?e.moveTo(i,r):e.lineTo(i,r)}),e.closePath();const t=new is(e,{depth:.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:1});return t.translate(0,0,-.006),t}function GR(n,e,t){const i=[];for(let o=9;o>=0;o-=1){const a=o/9,l=e+(t-e)*a;i.push(new pe(Math.max(1e-4,Xi(n,l)*(.95+.11*a)),-(l-e)))}const s=new _l(i,22);return s.rotateZ(-Math.PI/2),s.scale(1,1,n.thick/n.tall),s.computeVertexNormals(),s}function HR(n,e){const t=new Xe(n.enamel),i=new Xe(n.trim),r=new Xe(4863008),s=new ei,o=Gc[e],a=Gc[e+1],l=n.thick/n.tall;s.add(fi(GR(n,o,a),e%2===0?t:t.clone().lerp(i,.32)));const u=Xi(n,a)*1.06;s.add(fi(new ti(u,.012,6,28),i),-(a-o),0,0,0,Math.PI/2,0,l,1,1);const c=n.fin;if(e===0){s.add(fi(new kt(Xi(n,.03)*.85,12,8),i),-.012,0,0,0,0,0,1,1,l);for(const h of[-1,1]){const f=Xi(n,.17)*l*.86*h;s.add(fi(new ti(.045,.014,8,18),i),-.15,.03,f,0,h*.45,0);const p=Ru([[0,0],[-.06,.03],[-.26*c,-.05],[-.24*c,-.1],[-.15*c,-.12],[-.03,-.05]]);s.add(fi(p,i),-.28,-Xi(n,.3)*.34,Xi(n,.3)*l*.84*h,h*.75,h*.36,.1)}}else if(e===1){s.add(fi(Ru([[.12,-.02],[.02,.17*c],[-.05,.13*c],[-.1,.18*c],[-.15,.1*c],[-.2,.12*c],[-.21,-.03]]),i),-.02,Xi(n,.5)*.92,0);const h=Xi(n,.52)*l;s.add(fi(Ii(.07,10,.02,"round",.02),r),-.12,0,h*1.02),s.add(fi(nc(.1),i),-.12,0,h*.9,0,0,.5,.55),s.add(fi(Ii(.07,10,.02,"round",.02),r),-.12,0,-h*1.02)}else if(e===2)s.add(fi(Ru([[.05,.02],[-.1,-.13*c],[-.17,-.11*c],[-.15,.02]]),i),0,-Xi(n,.72)*.86,0);else{const h=Ru([[.05,.03],[-.1,.14*c],[-.27,.27*c],[-.22,.13*c],[-.25,.1*c],[-.19,.02],[-.25,-.08*c],[-.22,-.12*c],[-.27,-.25*c],[-.1,-.13*c],[.05,-.03]]);s.add(fi(h,i),-(a-o)*.8,0,0);for(const f of[-.55,0,.55])s.add(fi(new Ct(.006,.01,.2,6),r),-(a-o)-.08,Math.sin(f)*.09,0,0,0,Math.PI/2+f)}return s.geometry()}class VR{constructor(e){this.group=new wn,this.bodies=[],this.eyes=[],this.eyeMaterials=[],this.root=new Tt,this.links=[],e.map.repeat.set(2.5,1.4),e.bump.repeat.set(2.5,1.4),this.material=new vt({vertexColors:!0,map:e.map,bumpMap:e.bump,bumpScale:1.1,metalness:.5,roughness:.32,side:nn,envMapIntensity:1.25});let t=this.root;for(let i=0;i<bu;i+=1){const r=new Tt;r.position.x=i===0?.5:-(Gc[i]-Gc[i-1]),t.add(r),this.links.push(r),t=r}zR.forEach((i,r)=>{const s=[];for(let c=0;c<bu;c+=1){const h=new kc(HR(i,c),this.material,mv[r]);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,s.push(h),this.group.add(h)}this.bodies.push(s);const o=new vt({color:1708554,emissive:i.eye,emissiveIntensity:.7,roughness:.08,metalness:.1,bumpMap:e.bump,bumpScale:.05}),a=i.thick/i.tall,l=new ei;for(const c of[-1,1])l.add(new kt(.037,14,10),-.15,.03,Xi(i,.17)*a*.88*c);const u=new kc(l.geometry(),o,mv[r]);u.frustumCulled=!1,this.eyes.push(u),this.eyeMaterials.push(o),this.group.add(u)})}update(e,t,i){for(const r of e){this.root.position.copy(r.pos),this.root.quaternion.copy(r.turn),this.root.scale.setScalar(r.length);const s=.05+r.effort*.26;for(let a=0;a<bu;a+=1)this.links[a].rotation.y=Math.sin(r.beat-a*.85)*s*(a===0?.35:.65+a*.32)*Math.min(1,r.effort*5);this.root.updateMatrixWorld(!0);const o=this.bodies[r.shoal];for(let a=0;a<bu;a+=1)o[a].setMatrixAt(r.place,this.links[a].matrixWorld);this.eyes[r.shoal].setMatrixAt(r.place,this.links[0].matrixWorld)}this.bodies.forEach(r=>r.forEach(s=>{s.instanceMatrix.needsUpdate=!0})),this.eyes.forEach((r,s)=>{r.instanceMatrix.needsUpdate=!0,this.eyeMaterials[s].emissiveIntensity=(.12+.88*Math.min(1,t[s].drive*2))*(.7+i*1.6)})}}const va={left:-4.15,right:4.15,bottom:-.3,top:7},gv=1.7,WR=5.1,vv=3.35;function _v(n){const{width:e,height:t,inset:i,free:r,shape:s}=n;return s==="upright"?{left:i.left+6,right:e-i.right-6,top:Math.max(r.top,i.top)+8,bottom:r.bottom-6}:s==="short"?{left:i.left,right:(n.actions?n.actions.left:e-i.right)-6,top:i.top+2,bottom:t-i.bottom-2}:{left:i.left+10,right:(n.actions?n.actions.left:e-i.right)-10,top:i.top+6,bottom:t-i.bottom-88}}function XR(n){const{width:e,height:t,shape:i}=n;if(i==="upright")return{left:10,right:e-10,top:6,bottom:t*.27};const r=Math.min(460,e*.62)+Math.max(16,Math.min(64,e*.05));return e-r>260?{left:r+10,right:e-8,top:6,bottom:t-20}:{left:0,right:e,top:0,bottom:t}}class YR{constructor(){this.camera=new Gn(30,16/9,.5,80),this.distance=16,this.scale=80,this.frame={left:0,top:0,right:0,bottom:0},this.swayX=0,this.swayY=0,this.set=!1}update(e,t,i,r,s){const{width:o,height:a}=t,l=this.set?1-Math.exp(-e*5):1;this.set=!0,this.frame.left+=(i.left-this.frame.left)*l,this.frame.right+=(i.right-this.frame.right)*l,this.frame.top+=(i.top-this.frame.top)*l,this.frame.bottom+=(i.bottom-this.frame.bottom)*l,this.swayX+=(r-this.swayX)*(1-Math.exp(-e*2.5)),this.swayY+=(s-this.swayY)*(1-Math.exp(-e*2.5));const u=va.top-va.bottom,c=va.right-va.left,h=Math.max(60,this.frame.right-this.frame.left),f=Math.max(60,this.frame.bottom-this.frame.top);this.scale=Math.min(h/c,f/u),this.distance=a/(2*Math.tan(this.camera.fov*Math.PI/360)*this.scale);const p=h-c*this.scale,m=t.shape==="short"&&t.actions?p*.42:0,_=(this.frame.left+this.frame.right)/2+m,v=this.frame.bottom-(f-u*this.scale)/2-(vv-va.bottom)*this.scale;this.camera.position.set(this.swayX*1.5,WR+this.swayY*.6,gv+this.distance),this.camera.lookAt(0,vv,gv),this.camera.setViewOffset(o,a,o/2-_,a/2-v,o,a),this.camera.updateMatrixWorld()}snap(){this.set=!1}}class qR{constructor(){this.found=new Set,this.all=3+Dn.length*2+2}reset(){this.found.clear()}find(e){return this.found.has(e)?!1:(this.found.add(e),!0)}has(e){return this.found.has(e)}get pieces(){return Dn.reduce((e,t,i)=>e+(this.found.has(`piece${i}`)?1:0),0)}get progress(){return Math.min(1,this.found.size/this.all)}line(e){const t=e.filter(i=>i.level<=0).length;return e[Sl].level<=0?"Wind the middle key":!this.has("key0")||!this.has("key2")?"Wind the other keys":this.has("swap")?this.has("tap")?t>0?t===1?"A spring has run down":"Two springs have run down":this.pieces<Dn.length?this.pieces<2?"Try three matching gears":`Matching gears seen: ${this.pieces} of ${Dn.length}`:"":"Tap the glass":"Swap a gear behind the glass"}}const xv="600 15px system-ui, -apple-system, Segoe UI, sans-serif",yv="500 13px system-ui, -apple-system, Segoe UI, sans-serif";class $R{constructor(e){this.canvas=e,this.shown=0,this.last={title:"",hint:""}}clear(){const e=this.canvas.getContext("2d");e&&e.clearRect(0,0,this.canvas.width,this.canvas.height),this.shown=0}draw(e,t,i,r,s,o){const a=this.canvas.getContext("2d");if(!a||(a.clearRect(0,0,this.canvas.width,this.canvas.height),o&&(this.last=o),this.shown+=((o?1:0)-this.shown)*(1-Math.exp(-e*14)),this.shown<.03))return;const{free:l}=t,{title:u,hint:c}=this.last;a.font=xv;let h=a.measureText(u).width;a.font=yv,c&&(h=Math.max(h,a.measureText(c).width));const f=Math.ceil(h)+24,p=c?46:30,m=8;if(l.right-l.left<f+m*2||l.bottom-l.top<p+m*2)return;let _=i-f/2,v=r-s-p-8;v<l.top+m&&(v=r+s+8),_=Math.min(l.right-m-f,Math.max(l.left+m,_)),v=Math.min(l.bottom-m-p,Math.max(l.top+m,v)),a.save(),a.globalAlpha=this.shown,a.fillStyle="rgba(24, 15, 9, 0.86)",a.beginPath(),a.roundRect(_,v,f,p,8),a.fill(),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#fff1d6",a.font=xv,a.fillText(u,_+f/2,v+16),c&&(a.fillStyle="#e2c796",a.font=yv,a.fillText(c,_+f/2,v+33)),a.restore()}}const ic={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $o{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const KR=new Nm(-1,1,1,-1,0,1);class ZR extends zt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const JR=new ZR;class Fm{constructor(e){this._mesh=new qe(JR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class jy extends $o{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xl.clone(e.uniforms),this.material=new fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sv extends $o{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class QR extends $o{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jy(ic),this.copyPass.material.blending=Rs,this.timer=new IE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sv!==void 0&&(o instanceof Sv?i=!0:o instanceof QR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Cu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class eC extends $o{constructor(){super(),this.isOutputPass=!0,this.uniforms=xl.clone(Cu.uniforms),this.material=new ky({name:Cu.name,uniforms:this.uniforms,vertexShader:Cu.vertexShader,fragmentShader:Cu.fragmentShader}),this._fsQuad=new Fm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===af?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tC extends $o{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const nC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ho extends $o{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new On(s,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new On(s,o,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new On(s,o,{type:Fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=nC;this.highPassUniforms=xl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xl.clone(ic.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:ic.vertexShader,fragmentShader:ic.fragmentShader,premultipliedAlpha:!0,blending:Li,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new vi,this._fsQuad=new Fm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new pe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ho.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ho.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new fn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new fn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Ho.BlurDirectionX=new pe(1,0);Ho.BlurDirectionY=new pe(0,1);const iC=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,rC=`
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  vec4 at = texture2D(tDiffuse, vUv);
  vec3 c = at.rgb;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c += mix(vec3(-0.006, 0.004, 0.016), vec3(0.016, 0.004, -0.014), smoothstep(0.08, 0.7, l));
  c = mix(vec3(l), c, 1.08);
  vec2 q = (vUv - 0.5) * vec2(1.0, 0.92);
  c *= 1.0 - smoothstep(0.32, 0.86, length(q)) * 0.5;
  gl_FragColor = vec4(c, at.a);
}`;class sC{constructor(e,t,i){this.kit=e,this.scene=t,this.camera=i,this.composer=null,this.size=new pe,this.made=""}render(e){if(this.kit.quality==="low"){e.render(this.scene,this.camera);return}if(e.getDrawingBufferSize(this.size),!this.composer){const i=new On(this.size.x,this.size.y,{type:Fn,samples:4});this.composer=new jR(e,i),this.composer.addPass(new tC(this.scene,this.camera)),this.composer.addPass(new Ho(new pe(this.size.x/2,this.size.y/2),.25,.55,1.05)),this.composer.addPass(new eC),this.composer.addPass(new jy(new fn({uniforms:{tDiffuse:{value:null}},vertexShader:iC,fragmentShader:rC})))}const t=`${this.size.x}x${this.size.y}`;t!==this.made&&(this.made=t,this.composer.setSize(this.size.x,this.size.y)),this.composer.render()}}const _a=new N;function hi(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;_a.copy(e),_a[i]=0,_a.normalize();const u=.5*o/(o+a),c=1-_a.angleTo(n)/l;return Math.sign(_a[t])===1?c*u:a/(o+a)+u+u*(1-c)}class In extends ji{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new N,u=new N,c=new N(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,_=new N,v=.5/o;for(let d=0,g=0;d<h.length;d+=3,g+=2)switch(l.fromArray(h,d),u.copy(l),u.x-=Math.sign(u.x)*v,u.y-=Math.sign(u.y)*v,u.z-=Math.sign(u.z)*v,u.normalize(),h[d+0]=c.x*Math.sign(l.x)+u.x*s,h[d+1]=c.y*Math.sign(l.y)+u.y*s,h[d+2]=c.z*Math.sign(l.z)+u.z*s,f[d+0]=u.x,f[d+1]=u.y,f[d+2]=u.z,Math.floor(d/m)){case 0:_.set(1,0,0),p[g+0]=hi(_,u,"z","y",s,i),p[g+1]=1-hi(_,u,"y","z",s,t);break;case 1:_.set(-1,0,0),p[g+0]=1-hi(_,u,"z","y",s,i),p[g+1]=1-hi(_,u,"y","z",s,t);break;case 2:_.set(0,1,0),p[g+0]=1-hi(_,u,"x","z",s,e),p[g+1]=hi(_,u,"z","x",s,i);break;case 3:_.set(0,-1,0),p[g+0]=1-hi(_,u,"x","z",s,e),p[g+1]=1-hi(_,u,"z","x",s,i);break;case 4:_.set(0,0,1),p[g+0]=1-hi(_,u,"x","y",s,e),p[g+1]=1-hi(_,u,"y","x",s,t);break;case 5:_.set(0,0,-1),p[g+0]=hi(_,u,"x","y",s,e),p[g+1]=1-hi(_,u,"y","x",s,t);break}}static fromJSON(e){return new In(e.width,e.height,e.depth,e.segments,e.radius)}}const fp=-99,Xt=fp,un=[0,2,4],hp=[1,3,5],Ts=[3,5,7],ii=[-3,-1,1],Wa=[-2,0,2],Xa={melody:[4,2,4,7,Xt,4,3,1,3,6,Xt,3,1,3,6,8,Xt,6,7,4,2,4,Xt,Xt,4,2,4,7,Xt,9,10,9,7,5,Xt,7,8,5,3,6,4,8,7,4,2,7,Xt,Xt],chords:[un,un,ii,ii,ii,ii,un,un,un,un,Ts,Ts,hp,ii,un,un],canon:0,tempo:138},oC={melody:[5,7,9,10,Xt,7,9,8,7,8,Xt,6,5,7,9,12,10,Xt,11,9,7,8,Xt,11,9,7,5,10,7,5,9,7,4,8,6,4,7,5,3,8,6,4,7,9,7,7,Xt,Xt],chords:[Wa,Ts,un,ii,Wa,Ts,un,ii,Wa,Ts,un,ii,Ts,ii,un,un],canon:0,tempo:122},aC={melody:[4,Xt,2,5,4,2,3,5,8,8,6,4,9,7,4,7,5,Xt,8,Xt,5,6,8,11],chords:[un,Wa,hp,ii,un,Wa,hp,ii],canon:4,tempo:146},lC={...Xa,melody:Xa.melody.map(n=>n===Xt?Xt:11-n),chords:Xa.chords.map(n=>n===un?un:n===ii?Ts:ii),tempo:118},uC={...Xa,tempo:196},dp=[Xa,aC,oC,uC,lC],cC=[0,2,4,5,7,9,11],fC=523.25;function Fr(n){const e=Math.floor(n/7);return fC*Math.pow(2,e+cC[n-e*7]/12)}const hC=.09;function dC(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=6,i.connect(t);const r=e.createGain();r.connect(i);const o=e.createBuffer(2,Math.floor(e.sampleRate*1.9),e.sampleRate);for(let R=0;R<2;R+=1){const I=o.getChannelData(R);let z=0;for(let C=0;C<I.length;C+=1){const F=C/I.length;z+=(Math.random()*2-1-z)*(.75-.6*F),I[C]=z*Math.pow(1-F,3.4)}}const a=e.createConvolver();a.buffer=o;const l=e.createGain();l.gain.value=.5,a.connect(l).connect(i);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=u.getChannelData(0);for(let R=0;R<c.length;R+=1)c[R]=Math.random()*2-1;const h=e.createGain();h.gain.value=.9;const f=e.createBiquadFilter();f.type="peaking",f.frequency.value=780,f.Q.value=.9,f.gain.value=4,h.connect(f).connect(r);const p=e.createGain();p.gain.value=.55,f.connect(p).connect(a);const m=(R,I,z)=>{const C=e.createBufferSource();C.buffer=u,C.loop=!0;const F=e.createBiquadFilter();F.type=R,F.frequency.value=I,F.Q.value=z;const Z=e.createGain();return Z.gain.value=0,C.connect(F).connect(Z).connect(r),C.start(),{gain:Z,filter:F}},_=m("lowpass",260,.6),v=m("bandpass",620,2.4),d=(R,I,z,C,F,Z,G,H=r)=>{if(I>16e3)return;const O=e.createOscillator(),Y=e.createGain();if(O.type=R,O.frequency.setValueAtTime(I,C),z!==I&&O.frequency.exponentialRampToValueAtTime(Math.max(20,z),C+F),Y.gain.setValueAtTime(1e-4,C),Y.gain.exponentialRampToValueAtTime(Z,C+.004),Y.gain.exponentialRampToValueAtTime(1e-4,C+F),O.connect(Y).connect(H),G>0){const K=e.createGain();K.gain.value=G,Y.connect(K).connect(a)}O.start(C),O.stop(C+F+.03)},g=(R,I,z,C,F,Z,G,H=1)=>{const O=e.createBufferSource();O.buffer=u;const Y=e.createBiquadFilter();Y.type=R,Y.Q.value=H,Y.frequency.setValueAtTime(I,C),z!==I&&Y.frequency.exponentialRampToValueAtTime(z,C+F);const K=e.createGain();if(K.gain.setValueAtTime(1e-4,C),K.gain.exponentialRampToValueAtTime(Z,C+Math.min(.01,F*.2)),K.gain.exponentialRampToValueAtTime(1e-4,C+F),O.connect(Y).connect(K).connect(r),G>0){const $=e.createGain();$.gain.value=G,K.connect($).connect(a)}O.start(C,Math.random()*1.2),O.stop(C+F+.03)},y=(R,I,z)=>{const C=Math.min(2.6,1.1+500/R);d("sine",R,R,I,C,z,0,h),d("sine",R*2.003,R*2.003,I,C*.45,z*.22,0,h),d("sine",R*5.41,R*5.41,I,.16,z*.13,0,h)};let S=0,A=0,T=2,x=0;const M=()=>e.currentTime+.004,D=[.89,.72,1.06],P=R=>{const I=M(),z=420+700*(1-R)+Math.random()*120;d("sine",z,z*1.7,I,.07+R*.05,.022+R*.02,.4)};return{update(R,I,z,C){if(x+=R,e.state!=="running")return;const F=e.currentTime,Z=I[Sl],G=Math.max(I[0].drive,Z.drive,I[2].drive);_.gain.gain.setTargetAtTime(.05+.02*Math.sin(x*.41)+G*.02,F,.4),v.gain.gain.setTargetAtTime(G*.012*z,F,.2),v.filter.frequency.setTargetAtTime(380+G*420,F,.2),h.gain.setTargetAtTime(.9*z,F,.3);const H=dp[Z.gear];if(Z.drive>.02){const O=H.tempo/60*Z.drive,Y=S;S+=O*R;const K=H.chords.length;for(let $=Math.ceil(Y*2);$<S*2;$+=1){const xe=F+hC+($/2-Y)/O,W=$%2===0,le=Math.floor($/2),Se=Math.floor(le/3)%K,ue=le%3,me=H.chords[Se];if(W){const Ne=H.melody[Se*3+ue];if(Ne!==fp&&(y(Fr(Ne),xe,ue===0?.17:.13),C(Ne)),H.canon>0&&le>=H.canon*3){const Je=(le-H.canon*3)%(K*3),ke=H.melody[Je];ke!==fp&&(y(Fr(ke-7),xe,.08),C(ke-7))}if(I[0].drive>.05){const Je=Math.min(1,I[0].drive*1.4);ue===0?y(Fr(me[0]-14),xe,.15*Je):(y(Fr(me[1]-7),xe,.05*Je),y(Fr(me[2]-7),xe,.05*Je))}}if(I[2].drive>.05&&(!W||ue>0)){const Ne=$%6,Je=me[[0,1,2,1,2,1][Ne]]+(me[0]<0?14:7)+(Ne===4?7:0);y(Fr(Je),xe,.034*Math.min(1,I[2].drive*1.4))}}}A-=R*G,A<=0&&G>.03&&(A=.36,g("bandpass",2900,2900,F+.01,.018,.035*z,.2,5)),T-=R,T<=0&&(T=1.2+Math.random()*4,P(.35+Math.random()*.4))},stroke(R,I){const z=M(),C=D[R]*(1+I*.55);for(let F=0;F<4;F+=1){const Z=z+F*.05;g("bandpass",2300*C,1700*C,Z,.026,.26+F*.03,.15,3),d("triangle",330*C,210*C,Z,.035,.1,.1)}d("sawtooth",62*C,70*C,z,.24,.022+I*.03,0)},full(R){const I=M();d("sine",660*D[R],660*D[R],I,1.2,.1,.8),d("sine",990*D[R],990*D[R],I+.07,1.4,.08,.8),g("lowpass",700,200,I,.09,.5,.2)},tight(){const R=M();g("lowpass",520,160,R,.08,.5,.2),d("triangle",150,118,R,.11,.18,.1),d("sine",1340,1290,R+.02,.3,.025,.4)},stopped(R){const I=M();d("sine",210*D[R],120*D[R],I,.5,.12,.5),g("bandpass",900,500,I,.06,.2,.3,2),g("bandpass",700,400,I+.17,.06,.12,.3,2)},lift(){const R=M();g("bandpass",1500,3400,R,.13,.13,.3,2),d("triangle",420,760,R,.1,.07,.3)},seat(){const R=M();g("bandpass",1900,900,R,.05,.4,.4,2);for(const[I,z]of[[1,.11],[2.76,.06],[5.4,.03]])d("sine",392*I,392*I,R,.9/I+.1,z,.7)},tap(R){const I=1+R*.03,z=M();for(const[C,F]of[[0,.34],[.09,.22]])d("sine",1180*I,1120*I,z+C,.12,F*.5,.5),d("sine",2670*I,2600*I,z+C,.06,F*.3,.5),g("bandpass",1500*I,900,z+C,.035,F,.3,1.5),d("sine",190,110,z+C,.12,F*.7,.1)},knock(){g("lowpass",420,140,M(),.08,.45,.2),d("sine",140,80,M(),.1,.2,.1)},lamp(R){g("bandpass",R?2600:1900,R?2600:1500,M(),.022,.5,.2,2),d("triangle",R?520:390,R?480:300,M(),.05,.14,.2)},piece(){const R=M();[0,2,4,7,9,11,14].forEach((I,z)=>d("sine",Fr(I),Fr(I),R+z*.075,1.9,.075,1))},bubble:P,scatter(){const R=M();g("bandpass",420,1300,R,.5,.2,.3,.9);for(let I=0;I<7;I+=1){const z=500+Math.random()*900;d("sine",z,z*1.6,R+.05+Math.random()*.45,.08,.03,.4)}}}}function pC(n,e){return dp[n].tempo/60/(dp[n].chords.length*3)*Math.PI*2*e}function Om(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function on(n,e,t,i,r,s,o=!0){const a=n.canvas2d(e,t),l=a.getContext("2d",{willReadFrequently:!0});l&&s(l,e,t,Om(i));const u=new Hw(a);return r&&(u.colorSpace=jn),o&&(u.wrapS=fl,u.wrapT=fl),u.anisotropy=8,u}const Yt=(n,e=1)=>{const t=Math.round(Math.min(255,Math.max(0,n)));return`rgba(${t},${t},${t},${e})`};function xr(n,e,t,i,r,s,o){for(let a=0;a<r;a+=1){const l=i()*e,u=i()*t,c=s*(.4+i()),h=o(i());for(const f of[-e,0,e])for(const p of[-t,0,t]){if(l+f+c<0||l+f-c>e||u+p+c<0||u+p-c>t)continue;const m=n.createRadialGradient(l+f,u+p,0,l+f,u+p,c);m.addColorStop(0,h),m.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=m,n.fillRect(l+f-c,u+p-c,c*2,c*2)}}}function mC(n){const e=on(n,512,512,11,!0,(r,s,o,a)=>{r.fillStyle="#efe9df",r.fillRect(0,0,s,o),xr(r,s,o,a,60,70,l=>l<.6?"rgba(88,58,28,0.16)":"rgba(255,250,235,0.2)"),xr(r,s,o,a,26,22,()=>"rgba(52,84,70,0.16)");for(let l=0;l<1500;l+=1)r.fillStyle=a()<.5?"rgba(60,40,20,0.07)":"rgba(255,255,255,0.09)",r.fillRect(a()*s,a()*o,30+a()*170,1)}),t=on(n,512,512,12,!1,(r,s,o,a)=>{r.fillStyle=Yt(128),r.fillRect(0,0,s,o),xr(r,s,o,a,50,40,l=>Yt(l*255,.12));for(let l=0;l<1800;l+=1)r.fillStyle=Yt(a()*255,.12),r.fillRect(a()*s,a()*o,20+a()*150,1)}),i=on(n,256,256,13,!1,(r,s,o,a)=>{r.fillStyle=Yt(150),r.fillRect(0,0,s,o),xr(r,s,o,a,70,34,l=>Yt(l<.5?70:240,.22))});return{map:e,bump:t,rough:i}}function eS(n,e,t,i){const r=(l,u,c,h,f)=>{for(let p=0;p<420;p+=1){const m=h()*c,_=3+h()*9,v=1+Math.floor(h()*2),d=h()*Math.PI*2;l.strokeStyle=f(h()),l.lineWidth=.6+h()*2.4;for(const g of[-c,0,c]){l.beginPath();for(let y=0;y<=u;y+=16)l.lineTo(y,m+g+Math.sin(y/u*Math.PI*2*v+d)*_);l.stroke()}}},s=on(n,1024,512,e,!0,(l,u,c,h)=>{l.fillStyle=i,l.fillRect(0,0,u,c),l.globalAlpha=.35,r(l,u,c,h,()=>t),l.globalAlpha=1,xr(l,u,c,h,26,160,f=>f<.6?"rgba(20,8,2,0.22)":"rgba(255,190,120,0.08)")}),o=on(n,1024,512,e,!1,(l,u,c,h)=>{l.fillStyle=Yt(140),l.fillRect(0,0,u,c),l.globalAlpha=.3,r(l,u,c,h,()=>Yt(40))}),a=on(n,256,256,e+1,!1,(l,u,c,h)=>{l.fillStyle=Yt(150),l.fillRect(0,0,u,c),xr(l,u,c,h,60,40,f=>Yt(f<.5?90:220,.3))});return{map:s,bump:o,rough:a}}function gC(n){const e=t=>(i,r,s,o)=>{i.fillStyle=t?Yt(90):"#ffffff",i.fillRect(0,0,r,s);const a=8,l=r/a;for(let u=a+1;u>=-1;u-=1)for(let c=-1;c<=a;c+=1){const h=(c+(u%2+2)%2*.5)*l,f=u*l,p=i.createRadialGradient(h,f,l*.1,h,f,l*.72);if(t)p.addColorStop(0,Yt(200)),p.addColorStop(.86,Yt(150)),p.addColorStop(1,Yt(20));else{const m=236+o()*19;p.addColorStop(0,Yt(m)),p.addColorStop(.8,Yt(m-14)),p.addColorStop(1,Yt(120))}i.fillStyle=p,i.beginPath(),i.arc(h,f,l*.72,0,Math.PI*2),i.fill(),i.fillStyle=t?Yt(255):"rgba(255,240,205,0.9)",i.beginPath(),i.arc(h,f+l*.42,l*.08,0,Math.PI*2),i.fill()}};return{map:on(n,256,256,21,!0,e(!1)),bump:on(n,256,256,21,!1,e(!0))}}function vC(n){const e=t=>(i,r,s,o)=>{i.fillStyle=t?Yt(110):"#a98b5c",i.fillRect(0,0,r,s),xr(i,r,s,o,40,50,a=>t?Yt(a*255,.25):`rgba(${a<.5?"70,48,22":"240,214,160"},0.2)`);for(let a=0;a<5200;a+=1){const l=o();i.fillStyle=t?Yt(l*255,.7):l<.12?"#f3d58b":l<.2?"#4f8d8f":l<.3?"#8a4a2c":`rgba(${l<.65?"96,72,40":"226,200,150"},0.6)`,i.beginPath(),i.arc(o()*r,o()*s,.8+o()*2,0,Math.PI*2),i.fill()}};return{map:on(n,512,512,31,!0,e(!1)),bump:on(n,512,512,31,!1,e(!0))}}function _C(n,e,t){return on(n,256,256,41+e,!0,(i,r)=>{const s=r/2;i.fillStyle="#e8c67a",i.fillRect(0,0,r,r),i.fillStyle=t,i.beginPath(),i.arc(s,s,s*.9,0,Math.PI*2),i.fill();const o=i.createLinearGradient(0,0,0,r);o.addColorStop(0,"rgba(255,255,255,0.22)"),o.addColorStop(.55,"rgba(255,255,255,0)"),i.fillStyle=o,i.beginPath(),i.arc(s,s,s*.9,0,Math.PI*2),i.fill(),i.strokeStyle="#fff3d6",i.fillStyle="#fff3d6",i.lineWidth=15,i.lineCap="round",i.lineJoin="round";const a=(l,u,c)=>{i.beginPath(),i.ellipse(l,u,c,c*.55,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(l-c*.7,u),i.lineTo(l-c*1.6,u-c*.6),i.lineTo(l-c*1.6,u+c*.6),i.closePath(),i.fill()};if(e===0)i.beginPath(),i.ellipse(s,s,72,34,0,.5,Math.PI*1.85),i.stroke(),i.beginPath(),i.moveTo(s+40,s-50),i.lineTo(s+78,s-14),i.lineTo(s+30,s-6),i.fill();else if(e===1)for(const l of[68,34])i.beginPath(),i.arc(s,s,l,0,Math.PI*2),i.stroke();else if(e===2){i.beginPath();for(let l=0;l<=64;l+=1){const u=l/64*Math.PI*2;i.lineTo(s+Math.sin(u)*78,s+Math.sin(u*2)*40)}i.closePath(),i.stroke()}else if(e===3)for(const l of[-50,0,50])i.beginPath(),i.moveTo(s+l-22,s-50),i.lineTo(s+l+22,s),i.lineTo(s+l-22,s+50),i.stroke();else a(s+14,s-34,40),i.save(),i.globalAlpha=.55,a(s+14,s+44,40),i.restore(),i.fillStyle=t,i.beginPath(),i.arc(s+32,s-26,6,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(s+32,s+36,6,0,Math.PI*2),i.fill()},!1)}function xC(n){return on(n,1024,512,51,!0,(e,t,i,r)=>{e.fillStyle="#1a0f09",e.fillRect(0,0,t,i);const s=["#5e2a1c","#33442f","#24364a","#6b4c22","#472236","#7a6540","#2d2a28","#1f4a4a"],o=4,a=i/o;for(let l=0;l<o;l+=1){let u=0;const c=(l+1)*a-12;for(;u<t;){if(r()<.05){u+=20+r()*40;continue}const h=9+r()*20,f=a*(.6+r()*.24);e.fillStyle=s[Math.floor(r()*s.length)],e.fillRect(u,c-f,h-1,f),e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(u+h-4,c-f,3,f),e.fillStyle="rgba(232,190,110,0.55)",r()<.7&&(e.fillRect(u+2,c-f*.84,h-5,2),e.fillRect(u+2,c-f*.2,h-5,2)),u+=h}e.fillStyle="#3d2413",e.fillRect(0,c,t,12),e.fillStyle="rgba(255,200,130,0.12)",e.fillRect(0,c,t,2)}for(let l=0;l<5;l+=1)e.fillStyle="#2f1b0e",e.fillRect(l/4*t-9,0,18,i);e.globalAlpha=.16;for(let l=0;l<14;l+=1){const u=l/14*Math.PI*2;e.drawImage(e.canvas,Math.cos(u)*3.4,Math.sin(u)*3.4)}})}function Mv(n){return on(n,128,128,61,!0,(e,t)=>{const i=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.36)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)},!1)}function yC(n){return on(n,512,384,71,!0,(e,t,i,r)=>{e.fillStyle="#d9c69c",e.fillRect(0,0,t,i),xr(e,t,i,r,30,80,s=>s<.5?"rgba(120,80,30,0.14)":"rgba(255,245,210,0.2)"),e.strokeStyle="rgba(60,40,26,0.8)",e.lineWidth=2,e.beginPath(),e.ellipse(220,170,120,62,0,0,Math.PI*2),e.stroke();for(const s of[150,200,250,300])e.beginPath(),e.ellipse(s,170,10,50-Math.abs(s-215)*.32,0,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(338,170),e.lineTo(420,110),e.lineTo(402,170),e.lineTo(420,230),e.closePath(),e.stroke(),e.beginPath(),e.arc(136,154,10,0,Math.PI*2),e.stroke();for(const[s,o,a]of[[90,310,34],[152,322,22],[430,310,40]]){e.beginPath(),e.arc(s,o,a,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(s,o,a*.3,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const u=l/12*Math.PI*2;e.beginPath(),e.moveTo(s+Math.cos(u)*a,o+Math.sin(u)*a),e.lineTo(s+Math.cos(u)*(a+6),o+Math.sin(u)*(a+6)),e.stroke()}}e.lineWidth=1.4;for(let s=0;s<7;s+=1){e.beginPath();for(let o=210;o<370-s%3*24;o+=5)e.lineTo(o,288+s*11+r()*4);e.stroke()}},!1)}function SC(n){return on(n,256,384,81,!0,(e,t,i,r)=>{const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#22406e"),s.addColorStop(1,"#0f1e3a"),e.fillStyle=s,e.fillRect(0,0,t,i),xr(e,t,i,r,12,60,()=>"rgba(140,180,230,0.12)");const o=e.createRadialGradient(170,100,4,170,100,70);o.addColorStop(0,"rgba(240,246,255,1)"),o.addColorStop(.32,"rgba(225,236,255,0.9)"),o.addColorStop(.42,"rgba(160,190,240,0.3)"),o.addColorStop(1,"rgba(160,190,240,0)"),e.fillStyle=o,e.fillRect(0,0,t,i),e.fillStyle="#0a0705";for(const a of[0,t/2-6,t-12])e.fillRect(a,0,12,i);for(const a of[0,i/3-5,i/3*2-5,i-12])e.fillRect(0,a,t,12)},!1)}const Sn=.82,pp=1.86,rc=1.42,MC=[13125932,14722362,3119764],wC=["round","wedge","crescent","slot","many"],hr=22,yh=-1.16;function EC(n,e,t,i){const r=new wn,s=(V,ve=0,ae=0,Le=0)=>(V.position.set(ve,ae,Le),r.add(V),V),o=new vt({map:t.map,bumpMap:t.bump,bumpScale:1.2,roughnessMap:t.rough,roughness:.72,metalness:0,color:11038536}),a=new vt({map:t.map,bumpMap:t.bump,color:2759186,roughness:.95,side:sn}),l=[-1.1,1.1],u=new Cs;u.moveTo(-3.86,.2),u.lineTo(3.86,.2),u.lineTo(3.86,1.44),u.lineTo(-3.86,1.44),u.closePath();for(const V of l){const ve=new Bo;ve.absellipse(V,Sn,.52,.44,0,Math.PI*2,!0),u.holes.push(ve)}const c=new is(u,{depth:.16,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:36}),h=c.getAttribute("uv");for(let V=0;V<h.count;V+=1)h.setXY(V,h.getX(V)*.16,h.getY(V)*.3);const f=new ei;f.add(c,0,0,1.56),f.add(new In(7.72,1.24,.3,2,.04),0,Sn,-1.6);for(const V of[-3.71,3.71])f.add(new In(.3,1.24,3.1,2,.04),V,Sn,0);f.add(new In(7.98,.16,3.72,3,.06),0,.2,0),f.add(new In(7.98,.14,3.72,3,.06),0,1.45,0),r.add(f.mesh(o));const p=new qe(new ji(7.4,1.2,1.2),a);p.receiveShadow=!0,s(p,0,Sn,1);const m=new ei;for(const V of[-3.5,3.5])for(const ve of[-1.4,1.4])m.add(new kt(.17,18,12),V,.09,ve,0,0,0,1.25,.7,1.25);m.add(new In(7.36,.12,.13,2,.04),0,1.58,1.42),m.add(new In(7.36,.12,.13,2,.04),0,1.58,-1.42);for(const V of[-3.58,3.58])m.add(new In(.13,.12,2.9,2,.04),V,1.58,0);for(const V of[-1.42,1.42])m.add(new In(7.4,.13,.16,2,.05),0,5.22,V),m.add(new Ct(.04,.04,7.2,10),0,5.35,V,0,0,Math.PI/2);for(const V of[-3.6,3.6]){m.add(new In(.16,.13,2.9,2,.05),V,5.22,0),m.add(new Ct(.04,.04,2.8,10),V,5.35,0,Math.PI/2);for(const ve of[-1.42,1.42]){m.add(new Ct(.075,.075,3.7,16),V,3.38,ve);for(const ae of[1.72,1.8,3.4,5.02,5.1])m.add(new ti(.085,.026,8,18),V,ae,ve,Math.PI/2);m.add(new Ct(.12,.09,.12,16),V,5.4,ve),m.add(new kt(.13,18,14),V,5.57,ve),m.add(new Rm(.045,.14,12),V,5.74,ve)}}m.add(Ii(.3,16,.06,"round",.1),0,5.38,1.46),m.add(new kt(.09,14,10),0,5.38,1.5);for(const V of[-1,1])for(let ve=0;ve<3;ve+=1)m.add(new ti(.17-ve*.04,.028,8,20,Math.PI),V*(.5+ve*.27),5.32,1.46);for(const V of l){m.add(new ti(.5,.042,10,48),V,Sn,1.75,0,0,0,1.06,.9,1);for(let ve=0;ve<6;ve+=1){const ae=ve/6*Math.PI*2;m.add(new kt(.03,8,6),V+Math.cos(ae)*.62,Sn+Math.sin(ae)*.54,1.74,0,0,0,1,1,.5)}}for(const V of Ki){m.add(new Ct(.2,.26,.1,28),V,Sn,1.78,Math.PI/2);for(let ve=0;ve<4;ve+=1){const ae=Math.PI/4+ve/4*Math.PI*2;m.add(new kt(.026,8,6),V+Math.cos(ae)*.36,Sn+Math.sin(ae)*.36,1.76,0,0,0,1,1,.6)}}for(const V of[-3.55,3.55])for(const ve of[.44,1.2])m.add(new kt(.045,10,8),V,ve,1.74,0,0,0,1,1,.5);r.add(m.mesh(e));const _=[nc(.4),nc(.47),nc(.4)],v=[],d=Ki.map((V,ve)=>{const ae=new qe(new Ct(.44,.44,.05,40),new vt({color:MC[ve],bumpMap:i.bump,bumpScale:.3,roughness:.28,metalness:.25}));ae.rotation.x=Math.PI/2,ae.receiveShadow=!0,s(ae,V,Sn,1.75);const Le=e.clone();Le.emissive.setHex(16757850),Le.emissiveIntensity=0,v.push(Le);const b=new qe(_[ve],Le);return b.castShadow=!0,s(b,V,Sn,pp-.06)}),g=new CR(.07,.4,.26),y=new vt({color:10466505,metalness:.95,roughness:.24,side:nn,bumpMap:i.bump,bumpScale:.2,envMapIntensity:1.7}),S=new qe(g.geometry,y);s(S,l[0],Sn,1.34);const A=new ei;A.add(new Ct(.06,.06,.5,14),0,0,0,Math.PI/2),A.add(Ii(.47,30,.05,"slot",.1),0,0,-.24);const T=s(A.mesh(e),l[0],Sn,1.34),x=new ei;x.add(new Ct(.2,.2,.86,30),0,0,0,0,0,Math.PI/2),x.add(Ii(.25,18,.05,"round",.06),-.45,0,0,0,Math.PI/2);const M=Om(5);for(let V=0;V<90;V+=1){const ve=M()*Math.PI*2;x.add(new kt(.012,5,4),-.36+Math.floor(M()*hr)*(.72/(hr-1)),Math.sin(ve)*.205,Math.cos(ve)*.205)}const D=s(x.mesh(e),l[1],Sn+.1,1.24),P=new vt({color:13227231,metalness:.95,roughness:.25,bumpMap:i.bump,bumpScale:.2,envMapIntensity:1.6}),R=new kc(new ji(.022,.3,.014).translate(0,.15,0),P,hr);s(R,l[1],Sn-.3,1.5),s(new ei().add(new In(.88,.1,.1,2,.02)).mesh(e),l[1],Sn-.32,1.5);const I=new Float32Array(hr),z=new Tt,C=vC(n);C.map.repeat.set(3,1.3),C.bump.repeat.set(3,1.3);const F=new Kt(7.1,2.8,60,20),Z=F.getAttribute("position");for(let V=0;V<Z.count;V+=1){const ve=Z.getX(V),ae=Z.getY(V);Z.setZ(V,.05*Math.sin(ve*2.1+ae)+.04*Math.sin(ae*3.7-ve*1.3)+Math.max(0,ae-.3)*.12)}F.computeVertexNormals();const G=new qe(F,new vt({map:C.map,bumpMap:C.bump,bumpScale:2,roughness:.92}));G.rotation.x=-Math.PI/2,G.receiveShadow=!0,s(G,0,1.68,0);const H=new Cs;H.moveTo(-3.55,1.6),H.lineTo(3.55,1.6),H.lineTo(3.55,5.18),H.lineTo(-3.55,5.18),H.closePath();for(const V of Ki){const ve=new Bo;ve.absarc(V,Gr,1.02,0,Math.PI*2,!0),H.holes.push(ve)}const O=new vt({color:2910824,map:i.map,bumpMap:i.bump,bumpScale:2.2,roughnessMap:i.rough,roughness:.85,metalness:.45}),Y=new is(H,{depth:.06,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:48}),K=Y.getAttribute("uv");for(let V=0;V<K.count;V+=1)K.setXY(V,K.getX(V)*.24,K.getY(V)*.24);const $=new qe(Y,O);$.receiveShadow=!0,s($,0,0,-1.36);const xe=new qe(new ji(7.1,3.6,.7),new vt({color:1056799,map:i.map,roughness:.9,metalness:.3,side:sn}));s(xe,0,3.4,-1.72);const W=new ei;for(const V of Ki){W.add(new ti(1.03,.03,8,64),V,Gr,-1.29),W.add(new Ct(.035,.035,.62,10),V,1.95,-1.2),W.add(new Ct(.07,.07,.12,14),V,2.24,-1.24,Math.PI/2);for(let ve=0;ve<8;ve+=1){const ae=Math.PI/8+ve/8*Math.PI*2;W.add(new kt(.032,8,6),V+Math.cos(ae)*1.13,Gr+Math.sin(ae)*1.13,-1.29,0,0,0,1,1,.5)}}for(let V=0;V<15;V+=1)W.add(new kt(.035,8,6),-3.36+V*.48,4.98,-1.28,0,0,0,1,1,.5);r.add(W.mesh(e));const le=wC.map(V=>Ii(.9,26,.1,V,.36)),Se=Dn.map(V=>new vt({color:V.metal,map:i.map,bumpMap:i.bump,bumpScale:.9,roughnessMap:i.rough,roughness:.5,metalness:.85,envMapIntensity:1.5,emissive:V.metal,emissiveIntensity:.05})),ue=new uf(.36,40),me=Dn.map((V,ve)=>{const ae=_C(n,ve,V.enamel);return new vt({map:ae,emissiveMap:ae,emissive:16777215,emissiveIntensity:.3,roughness:.25,metalness:.1})}),Ne=Ii(.27,9,.09,"round",.05),Je=Ki.map(V=>{const ve=s(new wn,V,Gr,yh),ae=new qe(le[0],Se[0]);ae.castShadow=!0,ae.receiveShadow=!0;const Le=new qe(ue,me[0]);Le.position.z=.115;const b=new qe(new ti(.37,.03,8,40),e);b.position.z=.1;const w=new qe(new Ct(.37,.4,.12,36),e);w.rotation.x=Math.PI/2,w.position.z=.05,ve.add(ae,w,Le,b);const X=new qe(Ne,e);X.castShadow=!0,s(X,V,Gr-1.17,yh);const ce=new vt({color:3811860,emissive:16761962,emissiveIntensity:0,roughness:.4,metalness:.5,bumpMap:i.bump}),te=new qe(new ti(1.03,.045,8,64),ce);return s(te,V,Gr,-1.25),{holder:ve,wheel:ae,face:Le,pinion:X,lit:ce,angle:0,shown:-1}}),ke=[],Ze=new vt({color:5216892,map:i.map,bumpMap:i.bump,bumpScale:1,roughness:.5,metalness:.65,side:nn}),Ue=new vt({color:13201727,map:i.map,bumpMap:i.bump,bumpScale:.6,roughness:.38,metalness:.85,envMapIntensity:1.4});class Q extends ki{constructor(ve,ae,Le){super(),this.tall=ve,this.radius=ae,this.turns=Le}getPoint(ve,ae=new N){const Le=ve*this.turns*Math.PI*2,b=this.radius*(1-ve*.72);return ae.set(Math.cos(Le)*b,ve*this.tall,Math.sin(Le)*b)}}const he=(V,ve)=>{const ae=new ei;ae.add(new Ct(.012,.028,V,8),0,V/2,0);const Le=new Cs;Le.moveTo(0,0),Le.quadraticCurveTo(.17,.09,.34,.03),Le.quadraticCurveTo(.19,-.06,0,0);const b=new is(Le,{depth:.012,bevelEnabled:!1,curveSegments:6});for(let w=0;w<ve;w+=1){const X=.16+w/ve*(V-.16);ae.add(b,0,X,0,0,w*2.4,.5,1.15-w/ve*.5)}return ae.add(new kt(.035,10,8),0,V+.02,0),ae.geometry()};[[-3.05,-.75,1.5,0],[-2.72,-.95,1.05,1],[3.02,-.8,1.3,0],[2.7,-.95,1.7,1],[-3.12,.55,.7,1],[3.1,.65,.62,0],[1.12,-1,.75,0],[-1.1,-1,.62,1]].forEach(([V,ve,ae,Le],b)=>{const w=Le===0?new qe(he(ae,Math.round(ae*8)),Ze):new qe(new cf(new Q(ae,.15,ae*6.5),Math.round(ae*90),.018,6),Ue);w.castShadow=!0,w.receiveShadow=!0,s(w,V,1.66,ve),ke.push({thing:w,way:.05+b%3*.02,shift:b*1.3})});const de=()=>{const V=new kt(.42,44,14,0,Math.PI*2,0,Math.PI/2),ve=V.getAttribute("position");for(let ae=0;ae<ve.count;ae+=1){const Le=ve.getX(ae),b=ve.getZ(ae),w=Math.atan2(Le,b+.44),X=1+.07*Math.cos(w*22);ve.setXYZ(ae,Le*1.18*X,ve.getY(ae)*.62*X,b*.92*X)}return V.computeVertexNormals(),V},_e=new vt({color:15124904,map:i.map,bumpMap:i.bump,bumpScale:.5,roughness:.3,metalness:.6,side:nn,envMapIntensity:1.3}),$e=s(new wn,0,1.72,.42),Oe=new qe(de(),_e);Oe.rotation.x=Math.PI,Oe.scale.y=.6;const Ke=new wn;Ke.position.z=-.36;const je=new qe(de(),_e);je.position.z=.36,je.castShadow=!0,Ke.add(je);const rt=new vt({color:16774370,emissive:16767392,emissiveIntensity:0,roughness:.16,metalness:.1,bumpMap:i.bump,bumpScale:.05}),k=new qe(new kt(.15,24,18),rt);k.position.set(0,.06,.06);const yt=new Gy(16766880,0,5,2);yt.position.set(0,.4,.25),$e.add(Oe,Ke,k,yt);let Ye=0;const ft={group:r,open:0,pluck(V){const ve=Math.round((V+17)/34*(hr-1));I[Math.min(hr-1,Math.max(0,ve))]=1},update(V,ve,ae,Le,b,w){ae.springs.forEach((te,ye)=>{const Re=Math.sin(te.jolt*Math.PI*5)*te.jolt*.1,re=1-te.stroke,oe=te.stroke>0?(re*re*(3-2*re)-re)*Math.PI:0;d[ye].rotation.z=te.angle-oe-Re,d[ye].position.z=pp-.06-(te.stroke>0?.03:0);const we=Le===ye?.16:0;v[ye].emissiveIntensity+=(we-v[ye].emissiveIntensity)*Math.min(1,V*12);const L=Je[ye];L.shown!==te.gear&&(L.shown=te.gear,L.wheel.geometry=le[te.gear],L.wheel.material=Se[te.gear],L.face.material=me[te.gear]);const se=ye===Sl?-1:1;L.angle+=V*te.drive*(.5+Dn[te.gear].pace*.75)*se;const ie=Math.abs(te.swap*2-1),be=ie*ie*(3-2*ie);L.holder.position.z=yh-(1-be)*.72,L.holder.scale.setScalar(.72+.28*be),L.wheel.rotation.z=L.angle+(1-be)*2.4*se,L.pinion.rotation.z=-L.angle*(26/9)+Math.PI/9;const Ee=Le===ye+3?1.5:0;L.lit.emissiveIntensity+=(Ee-L.lit.emissiveIntensity)*Math.min(1,V*12)}),me.forEach(te=>{te.emissiveIntensity=.3+b*.45});const X=ae.springs[Sl];g.set(X.level),S.rotation.z=-X.angle*.5,T.rotation.z=-X.angle*.5,D.rotation.x+=pC(X.gear,X.drive)*V*1.6;for(let te=0;te<hr;te+=1)I[te]=Math.max(0,I[te]-V*4),z.position.set(-.4+te/(hr-1)*.8,0,0),z.rotation.set(-.42+Math.sin(ve*90)*I[te]*.1+I[te]*.3,0,0),z.scale.set(1,1.2-te/hr*.45,1),z.updateMatrix(),R.setMatrixAt(te,z.matrix);R.instanceMatrix.needsUpdate=!0;const ce=w?.4:1;for(const te of ke)te.thing.rotation.z=Math.sin(ve*.9+te.shift)*te.way*ce,te.thing.rotation.x=Math.cos(ve*.7+te.shift)*te.way*.6*ce;Ye+=(ft.open-Ye)*(1-Math.exp(-V*2.2)),Ke.rotation.x=-Ye*1.05-Math.sin(ve*1.3)*.02*(1-Ye),rt.emissiveIntensity=Ye*.7,yt.intensity=Ye*2.2}};return ft}const Yi=new N(-2.7,6.3,2.7),wv=215,Ev=1.5;function TC(n){const e=new Am,t=new kt(20,24,14),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const u=Math.min(1,Math.max(0,i.getY(l)/40+.5));r[l*3]=.17+u*.34,r[l*3+1]=.115+u*.235,r[l*3+2]=.075+u*.18}t.setAttribute("color",new Tn(r,3)),e.add(new qe(t,new vi({side:sn,vertexColors:!0})));const s=(l,u,c,h,f,p,m,_)=>{const v=new vi({side:nn});v.color.setRGB(p,m,_);const d=new qe(new Kt(h,f),v);d.position.set(l,u,c),d.lookAt(0,0,0),e.add(d)};s(-7,11,6,6,5,9,6,3.1),s(13,5,5,4,8,.9,1.5,2.9),s(2,7,14,12,3.2,3.6,2.7,1.8),s(5,1.5,15,3,5,1.6,1.1,.7),s(-13,2,9,3,8,1.1,.7,.4);const o=new yl(n.renderer),a=o.fromScene(e,.035).texture;return o.dispose(),a}function AC(n,e,t){const i=new wn,r=(Q,he=0,ge=0,de=0)=>(Q.position.set(he,ge,de),i.add(Q),Q),s=Q=>(Q.castShadow=!0,Q.receiveShadow=!0,Q),o=eS(n,101,"#4a2412","#8a5230");for(const Q of[o.map,o.bump,o.rough])Q.repeat.set(5,15);const a=new qe(new Kt(60,72),new vt({map:o.map,bumpMap:o.bump,bumpScale:.6,roughnessMap:o.rough,roughness:.6,metalness:.02,color:12159592}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,r(a,0,0,24);const l=s(new qe(new In(9.6,.05,5.6,2,.02),new vt({color:2113594,bumpMap:t.rough,bumpScale:1.6,roughness:.78})));r(l,0,.02,.5);const u=xC(n);u.repeat.set(3,1.6);const c=new qe(new Kt(64,26),new vt({map:u,roughness:.95,color:10126708,emissiveMap:u,emissive:16756848,emissiveIntensity:.16}));r(c,0,8,-12);const h=new vi({map:SC(n),color:10466520});r(new qe(new Kt(6,9),h),10.2,7.6,-11.9);const f=new wn;i.add(f);const p=new N(-5.5,0,-.9),m=new by([p.clone().setY(.3),new N(-5.6,3,-.8),new N(-5.3,6.2,-.2),new N(-4.5,7.6,1.1),new N(-3.6,7.5,2.5),Yi.clone().add(new N(-.27,.56,.28))]),_=new ei;_.add(new cf(m,70,.075,12),0,0,0),_.add(new Ct(.8,.95,.16,40),p.x,.1,p.z),_.add(new Ct(.42,.74,.14,40),p.x,.24,p.z),_.add(new Ct(.13,.22,.34,24),p.x,.42,p.z),_.add(new kt(.15,18,12),-5.42,5.6,-.42),f.add(s(_.mesh(e)));const v=new wn;v.position.copy(Yi);const d=new N(.5,1.6,-.3);v.quaternion.setFromUnitVectors(new N(0,-1,0),d.clone().sub(Yi).normalize()),v.quaternion.slerp(new nr,.12),f.add(v);const g=[[.13,.52],[.2,.5],[.3,.42],[.62,.24],[.86,.02],[.92,-.16],[.93,-.2]].map(([Q,he])=>new pe(Q,he)),y=new vt({color:1335626,bumpMap:t.bump,bumpScale:.25,roughness:.2,metalness:.15,envMapIntensity:1.3,emissive:2787932,emissiveIntensity:.1}),S=new qe(new _l(g.slice().reverse(),48),y);S.castShadow=!1;const A=new vi({color:16761466,side:sn}),T=new Xe(1.15,.78,.42),x=new qe(new _l(g.slice().reverse(),48),A);x.scale.setScalar(.975);const M=new qe(new ti(.93,.028,10,60),e);M.rotation.x=Math.PI/2,M.position.y=-.2;const D=new qe(new Ct(.11,.17,.24,22),e);D.position.y=.58;const P=new vi({color:16777215}),R=new Xe(2.6,2,1.3),I=new Xe(.05,.045,.04),z=new qe(new kt(.2,20,14),P);z.position.y=-.02,v.add(S,x,M,D,z);const C=new Ow(new xy({map:Mv(n),color:16758629,transparent:!0,opacity:.2,blending:Li,depthWrite:!1}));C.scale.setScalar(3.6),r(C,Yi.x+.2,Yi.y-.45,Yi.z-.4);const F=new RE(16766882,wv,40,.96,.7,2);F.position.copy(Yi),F.target.position.copy(d),F.castShadow=!0;const Z=n.quality==="high"?2048:1024;F.shadow.mapSize.set(Z,Z),F.shadow.camera.near=1,F.shadow.camera.far=22,F.shadow.bias=-6e-4,F.shadow.normalBias=.025,F.shadow.radius=4,i.add(F,F.target);const G=new zc(16761996,Ev);G.position.set(-2,7.5,8),i.add(G);const H=new zc(9417983,.6);H.position.set(8,7,3),i.add(H);const O=new By(10467032,3810324,.4);i.add(O);const Y=[7220002,2834268,3820076];let K=.02;Y.forEach((Q,he)=>{const ge=.32+he%2*.1,de=2.5-he*.24,_e=new ei;_e.add(new In(de,.05,1.8-he*.1,2,.02),0,ge/2,0),_e.add(new In(de,.05,1.8-he*.1,2,.02),0,-ge/2,0),_e.add(new Ct(ge/2+.02,ge/2+.02,de,18,1,!1,0,Math.PI),0,0,.88-he*.05,0,Math.PI,Math.PI/2,1,1,.4);const $e=s(_e.mesh(new vt({color:Q,bumpMap:t.rough,bumpScale:1,roughness:.66}))),Oe=s(new qe(new ji(de-.12,ge-.03,1.66-he*.1),new vt({color:14272672,map:t.map,bumpMap:t.bump,roughness:.9}))),Ke=new wn;Ke.add($e,Oe),Ke.rotation.y=[-.16,.12,-.05][he],K+=ge/2+.03,r(Ke,6.1,K,-.2),K+=ge/2+.03});const $=new ei;$.add(Ii(.62,22,.1,"wedge",.12),-5.55,.07,2.5,-Math.PI/2),$.add(Ii(.4,16,.09,"round",.1),-4.9,.17,2.95,-Math.PI/2+.12,.1),$.add(Ii(.27,12,.08,"round",.07),-5.95,.06,3.35,-Math.PI/2),$.add(Ii(.5,20,.1,"crescent",.12),6.05,K+.05,-.1,-Math.PI/2),$.add(new Ct(.32,.27,.72,28,1,!0),5.1,.36,2.7),$.add(new ti(.32,.03,8,30),5.1,.72,2.7,Math.PI/2);for(const[Q,he,ge,de]of[[5,2.65,.16,1.5],[5.2,2.75,-.2,1.3],[5.12,2.6,-.05,1.7]])$.add(new Ct(.022,.03,de,8),Q,de/2+.06,he,.08,0,ge);const xe=e.clone();xe.side=nn,i.add(s($.mesh(xe)));const W=new qe(new Kt(2.9,2.15,14,10),new vt({map:yC(n),bumpMap:t.rough,bumpScale:.4,roughness:.9,side:nn})),le=W.geometry.getAttribute("position");for(let Q=0;Q<le.count;Q+=1)le.setZ(Q,.02+Math.pow(Math.abs(le.getX(Q))/1.45,4)*.16);W.geometry.computeVertexNormals(),W.rotation.set(-Math.PI/2,0,.32),r(s(W),3,.03,4.4);const Se=n.quality==="low"?40:110,ue=new Float32Array(Se*3),me=(Q,he)=>{const ge=Math.sin(Q*127.1+he*311.7)*43758.5;return ge-Math.floor(ge)};for(let Q=0;Q<Se;Q+=1)ue[Q*3]=-5+me(Q,1)*9,ue[Q*3+1]=1+me(Q,2)*6,ue[Q*3+2]=1.8+me(Q,3)*4;const Ne=new zt,Je=new Tn(ue,3);Ne.setAttribute("position",Je);const ke=new wy({map:Mv(n),color:16768168,size:.05,transparent:!0,opacity:.4,blending:Li,depthWrite:!1}),Ze=new Gw(Ne,ke);Ze.frustumCulled=!1,i.add(Ze);let Ue=1;return{group:i,update(Q,he,ge,de){if(Ue+=(ge-Ue)*(1-Math.exp(-Q*11)),F.intensity=wv*Ue,G.intensity=Ev*Ue+.05,H.intensity=.6+(1-Ue)*.7,O.intensity=.4-(1-Ue)*.1,P.color.copy(I).lerp(R,Ue),A.color.copy(I).lerp(T,Ue),y.emissiveIntensity=.1*Ue+(de?.5:0),C.material.opacity=.2*Ue,c.material.emissiveIntensity=.03+.13*Ue,ke.opacity=.4*Ue,!n.reducedMotion){for(let _e=0;_e<Se;_e+=1)ue[_e*3+1]+=Q*.03*(.4+me(_e,4)),ue[_e*3]+=Math.sin(he*.3+_e)*Q*.03,ue[_e*3+1]>7&&(ue[_e*3+1]=1);Je.needsUpdate=!0}}}}const Sh=6,sc=7,Ca=-1,bC=`
uniform vec2 uSize;
varying vec2 vAt;
void main() {
  vAt = position.xy * 2.0;
  vec4 at = projectionMatrix * modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  at.xy += position.xy * uSize * at.w;
  gl_Position = at;
}`,RC=`
uniform float uFill;
uniform float uGrip;
uniform float uPixel;
uniform vec3 uColor;
varying vec2 vAt;
float band(float r, float at, float wide) { return 1.0 - smoothstep(wide, wide + uPixel, abs(r - at)); }
void main() {
  float r = length(vAt);
  float at = mix(0.74, 0.66, uGrip);
  float turn = fract(atan(vAt.x, vAt.y) / 6.2831853 + 1.0);
  float shown = uFill < 0.0 ? 1.0 : step(turn, uFill);
  float ring = band(r, at, 0.032);
  float dark = band(r, at, 0.085);
  float dot = uFill < 0.0 ? 1.0 - smoothstep(0.1, 0.1 + uPixel, r) : 0.0;
  vec3 color = mix(vec3(0.03, 0.02, 0.01), mix(vec3(0.32, 0.27, 0.2), uColor, shown), max(ring, dot));
  float alpha = max(max(ring, dot), dark * 0.6);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(color, alpha);
}`,xa=new N,Pu=new N;class CC{constructor(e){this.camera=e,this.x=0,this.y=0,this.focus=1,this.still=0,this.spots=[],this.held=1,this.stepIn=0,this.quiet=0,this.age=0,this.grip=0,this.uniforms={uSize:{value:new pe},uFill:{value:-1},uGrip:{value:0},uPixel:{value:.05},uColor:{value:new Xe(1,.86,.6)}},this.ndcX=0,this.ndcY=0;const t=(r,s,o,a)=>this.spots.push({at:new N(r,s,o),reach:a,x:0,y:0});for(const r of Ki)t(r,Sn,pp+.35,.6);for(const r of Ki)t(r,Gr,-1.05,.62);t(Yi.x,Yi.y,Yi.z,.95);const i=new fn({uniforms:this.uniforms,vertexShader:bC,fragmentShader:RC,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new qe(new Kt(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=50,this.mesh.visible=!1}reset(){this.held=1,this.focus=1,this.still=0,this.stepIn=0,this.age=0}project(e){for(const t of this.spots)xa.copy(t.at).project(this.camera),t.x=(xa.x*.5+.5)*e.width,t.y=(.5-xa.y*.5)*e.height}update(e,t,i,r,s){this.project(i);const{width:o,height:a,inset:l}=i,u=t.look.x,c=t.look.y,h=t.device==="keyboard"?420:t.device==="touch"?235:Math.min(320,o*.24);this.age+=e;const f=Math.hypot(u,c)*h,p=this.age>.45&&f>.004&&!(t.device==="keyboard"&&f>260),m=this.x,_=this.y;s>=0?this.held=s:p?(this.held=-1,this.x+=u*h,this.y-=c*h,this.quiet=0):this.quiet+=e;const v=Math.hypot(t.move.x,t.move.y);if(v<.45?this.stepIn=0:s<0&&(this.stepIn-=e,this.stepIn<=0&&(this.stepIn=this.stepIn<-.5||this.held===-2?.2:.34,this.step(t.move.x/v,-t.move.y/v))),this.held<0&&t.device!=="keyboard"&&this.quiet>.12){const g=this.under(r,1.25);g>=0&&(this.held=g)}if(this.held>=0){const g=this.spots[this.held],y=1-Math.exp(-e*20);this.x+=(g.x-this.x)*y,this.y+=(g.y-this.y)*y}this.x=Math.min(o-l.right-14,Math.max(l.left+14,this.x)),this.y=Math.min(a-l.bottom-14,Math.max(l.top+14,this.y)),this.still=Math.hypot(this.x-m,this.y-_)>.8?0:this.still+e;const d=this.held>=0?this.held:this.under(r,1);if(d>=0)this.focus=d;else{const g=this.onGlass();this.focus=g.x>-3.5&&g.x<3.5&&g.y>1.62&&g.y<5.15?sc:Ca}}under(e,t){let i=1,r=-1;return this.spots.forEach((s,o)=>{const a=Math.max(24,s.reach*e)*t,l=Math.hypot(s.x-this.x,s.y-this.y)/a;l<i&&(i=l,r=o)}),r}step(e,t){let i=1e9,r=-1;this.spots.forEach((s,o)=>{if(o===this.held)return;const a=s.x-this.x,l=s.y-this.y,u=a*e+l*t;if(u<12)return;const c=Math.abs(a*t-l*e);if(c>u*1.9)return;const h=u+c*2.2;h<i&&(i=h,r=o)}),r>=0&&(this.held=r)}onGlass(){Pu.set(this.ndcX,this.ndcY,.5).unproject(this.camera).sub(this.camera.position);const e=(rc-this.camera.position.z)/Pu.z;return{x:this.camera.position.x+Pu.x*e,y:this.camera.position.y+Pu.y*e}}draw(e,t,i,r,s,o){this.ndcX=this.x/t.width*2-1,this.ndcY=1-this.y/t.height*2;const a=r>=0?Math.max(54,i*1.5):34,l=this.uniforms.uSize.value.x*t.width*.5,u=l>0?l+(a-l)*(1-Math.exp(-e*16)):a;this.uniforms.uSize.value.set(u*2/t.width,u*2/t.height),this.uniforms.uPixel.value=3/u,this.uniforms.uFill.value=r,this.grip+=((s?1:0)-this.grip)*(1-Math.exp(-e*22)),this.uniforms.uGrip.value=this.grip,this.uniforms.uColor.value.setHex(o),this.mesh.visible=!0,xa.set(this.ndcX,this.ndcY,.9).unproject(this.camera),this.mesh.position.copy(xa)}place(e){this.project(e),this.held>=0&&(this.x=this.spots[this.held].x,this.y=this.spots[this.held].y),this.ndcX=this.x/e.width*2-1,this.ndcY=1-this.y/e.height*2}}const Tv=`
varying vec2 vAt;
void main() {
  vAt = uv * vec2(7.0, 3.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Av=`
uniform float uTime;
uniform float uStrength;
uniform vec3 uColor;
varying vec2 vAt;
void main() {
  vec2 p = mod(vAt * 3.4, 6.28318) - 250.0;
  vec2 i = p;
  float c = 1.0;
  for (int n = 0; n < 4; n++) {
    float t = uTime * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + t) / 0.006), p.y / (cos(i.y + t) / 0.006)));
  }
  c = 1.17 - pow(c / 4.0, 1.4);
  float light = pow(abs(c), 8.0);
  vec2 q = vAt / vec2(7.0, 3.0);
  float edge = smoothstep(0.0, 0.12, q.x) * smoothstep(0.0, 0.12, 1.0 - q.x) * smoothstep(0.0, 0.2, q.y) * smoothstep(0.0, 0.2, 1.0 - q.y);
  gl_FragColor = vec4(uColor * clamp(light, 0.0, 1.4) * uStrength * edge, 1.0);
}`,bv=11;class PC{constructor(e){this.kit=e,this.group=new wn,this.uniforms={uTime:{value:0},uStrength:{value:.3},uColor:{value:new Xe(.72,.95,.86)}},this.wallUniforms={uTime:this.uniforms.uTime,uStrength:{value:.1},uColor:this.uniforms.uColor},this.caustics=[],this.shafts=[],this.bubbles=[],this.ripples=[],this.placer=new Tt,this.rng=Om(77);const t=(p,m,_,v)=>{const d=new qe(new Kt(7.12,3.34),new vi({color:p,transparent:!0,opacity:m,depthWrite:!1}));d.position.set(0,3.28,_),d.renderOrder=v,this.group.add(d)};t(936526,.12,-.98,1),t(2067084,.1,1.2,4);const i=new fn({uniforms:this.uniforms,vertexShader:Tv,fragmentShader:Av,transparent:!0,blending:Li,depthWrite:!1}),r=new qe(new Kt(7.1,2.8),i);r.rotation.x=-Math.PI/2,r.position.set(0,1.8,0);const s=new fn({uniforms:this.wallUniforms,vertexShader:Tv,fragmentShader:Av,transparent:!0,blending:Li,depthWrite:!1}),o=new qe(new Kt(7.1,3.2),s);o.position.set(0,3.3,-1.02),this.caustics.push(r,o),this.inner=new Gy(16771529,bv,9,1.6),this.inner.position.set(.4,4.8,1.3),this.group.add(this.inner);for(const p of this.caustics)p.renderOrder=2,this.group.add(p);const a=on(e,64,256,91,!0,(p,m,_)=>{const v=p.createLinearGradient(0,0,m,0);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.5,"rgba(255,255,255,1)"),v.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=v,p.fillRect(0,0,m,_),p.globalCompositeOperation="destination-in";const d=p.createLinearGradient(0,0,0,_);d.addColorStop(0,"rgba(255,255,255,1)"),d.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=d,p.fillRect(0,0,m,_)},!1);this.shaftMaterial=new vi({map:a,color:16769198,transparent:!0,opacity:.1,blending:Li,depthWrite:!1,side:nn});for(let p=0;p<6;p+=1){const m=new qe(new Kt(.7+p%3*.35,3.3),this.shaftMaterial);m.position.set(-2.4+p*.95,3.25,-.5+p%2*.7),m.rotation.z=.2,m.renderOrder=3,this.shafts.push(m),this.group.add(m)}this.skin=on(e,256,256,92,!1,(p,m,_,v)=>{p.fillStyle="#808080",p.fillRect(0,0,m,_);for(let d=0;d<90;d+=1){const g=v()*m,y=v()*_,S=14+v()*34;for(const A of[-m,0,m])for(const T of[-_,0,_]){const x=p.createRadialGradient(g+A,y+T,0,g+A,y+T,S);x.addColorStop(0,d%2===0?"rgba(255,255,255,0.3)":"rgba(0,0,0,0.3)"),x.addColorStop(1,"rgba(128,128,128,0)"),p.fillStyle=x,p.fillRect(g+A-S,y+T-S,S*2,S*2)}}}),this.skin.repeat.set(3,1.2),this.surface=new qe(new Kt(7.1,2.8),new vt({color:5220004,bumpMap:this.skin,bumpScale:3,roughness:.08,metalness:.35,transparent:!0,opacity:.6,side:nn,depthWrite:!1})),this.surface.rotation.x=-Math.PI/2,this.surface.position.y=4.98,this.surface.renderOrder=5,this.group.add(this.surface);const l=new vt({color:0,roughness:.05,metalness:0,bumpMap:this.skin,bumpScale:.12,transparent:!0,blending:Li,depthWrite:!1,envMapIntensity:1.1}),u=new qe(new Kt(7.14,3.6),l);u.position.set(0,3.42,rc-.03),u.renderOrder=8,this.group.add(u);for(const p of[-3.56,3.56]){const m=new qe(new Kt(2.8,3.6),l);m.rotation.y=p<0?-Math.PI/2:Math.PI/2,m.position.set(p,3.42,0),m.renderOrder=8,this.group.add(m)}const c=on(e,256,128,93,!0,(p,m,_)=>{for(const[v,d,g]of[[60,26,.5],[100,9,.32],[205,16,.26]]){const y=p.createLinearGradient(v-d,0,v+d,0);y.addColorStop(0,"rgba(255,255,255,0)"),y.addColorStop(.5,`rgba(255,255,255,${g})`),y.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=y,p.beginPath(),p.moveTo(v-d+26,0),p.lineTo(v+d+26,0),p.lineTo(v+d-26,_),p.lineTo(v-d-26,_),p.fill()}},!1),h=new qe(new Kt(7.14,3.6),new vi({map:c,color:16771528,transparent:!0,opacity:.09,blending:Li,depthWrite:!1}));h.position.set(0,3.42,rc-.01),h.renderOrder=9,this.group.add(h);const f=e.quality==="low"?26:60;for(let p=0;p<f;p+=1){const m={x:0,y:0,z:0,size:0,shift:this.rng()*7,rise:1};this.place(m,1.75+this.rng()*3.2),this.bubbles.push(m)}this.bubbleMesh=new kc(new kt(1,10,8),new vt({color:13496040,roughness:.05,metalness:.2,transparent:!0,opacity:.42,bumpMap:this.skin,bumpScale:.1,envMapIntensity:2,depthWrite:!1}),f),this.bubbleMesh.frustumCulled=!1,this.bubbleMesh.renderOrder=3,this.group.add(this.bubbleMesh);for(let p=0;p<6;p+=1){const m=new vi({color:16773328,transparent:!0,opacity:0,blending:Li,depthWrite:!1}),_=new qe(new Lm(.93,1,56),m);_.visible=!1,_.renderOrder=10,this.ripples.push({mesh:_,material:m,age:9}),this.group.add(_)}}place(e,t){const i=Math.floor(this.rng()*4);e.x=i<3?[-1.75,1.6,2.85][i]+(this.rng()-.5)*.18:(this.rng()-.5)*6,e.z=i<3?[-.85,-.6,.3][i]+(this.rng()-.5)*.18:-.9+this.rng()*1.8,e.y=t,e.size=.012+Math.pow(this.rng(),2)*.034,e.rise=.5+this.rng()*.4}tap(e,t){const i=[0,.09];for(const r of i){const s=this.ripples.reduce((o,a)=>a.age>o.age?a:o);s.age=-r,s.mesh.position.set(e,t,rc+.02)}for(let r=0;r<7;r+=1){const s=this.bubbles[Math.floor(this.rng()*this.bubbles.length)];s.x=e+(this.rng()-.5)*.7,s.y=Math.min(4.8,Math.max(1.8,t+(this.rng()-.5)*.7)),s.z=.9+this.rng()*.3}}update(e,t,i,r,s,o){const a=this.kit.quality==="low";for(const u of this.caustics)u.visible=!a;const l=this.kit.reducedMotion?.35:1;this.uniforms.uTime.value+=e*(.35+i*.35)*l,this.uniforms.uStrength.value=.3*(1-o*.8),this.wallUniforms.uStrength.value=.075*(1-o*.8),this.inner.intensity=bv*(1-o*.9),this.shaftMaterial.opacity=.17*(1-o),this.shafts.forEach((u,c)=>{u.scale.x=.8+.35*Math.sin(t*(.3+c*.07)*l+c*2)}),this.skin.offset.set(t*.012,t*.02),this.surface.position.y=4.98+Math.sin(t*.8)*.006,this.bubbles.forEach((u,c)=>{const h=u.rise*(.35+i*.55)*(1-2*r);if(u.y+=h*e,u.y>4.95&&this.place(u,r>.5?4.9:1.72),u.y<1.7&&this.place(u,r>.5?4.9:1.74),s>.02){const f=e*2.2*s,p=u.x*Math.cos(f)-u.z*2.6*Math.sin(f);u.z=u.x*Math.sin(f)/2.6+u.z*Math.cos(f),u.x=Math.max(-3.3,Math.min(3.3,p)),u.z=Math.max(-1,Math.min(1.1,u.z))}this.placer.position.set(u.x+Math.sin(t*2.3+u.shift)*.035,u.y,u.z),this.placer.scale.setScalar(u.size),this.placer.updateMatrix(),this.bubbleMesh.setMatrixAt(c,this.placer.matrix)}),this.bubbleMesh.instanceMatrix.needsUpdate=!0;for(const u of this.ripples){u.age+=e;const c=u.age/.62;u.mesh.visible=c>=0&&c<1,u.mesh.visible&&(u.mesh.scale.setScalar(.08+.85*(1-Math.pow(1-c,2.4))),u.material.opacity=.75*Math.pow(1-c,1.6))}}}const Rv=["Copper spring","Main spring","Teal spring"],Cv=["Copper","Main","Teal"],LC=[16751211,16765562,8380630],Lu=[[zr,wr,Ss],[Ss,zr,Um],[zr,zr,zr],[bo,wr,zr],[Ss,Ss,Ss]],Pv=11;function IC(n){const e=new Am;e.background=new Xe(722693);const t=new Tm(1379335,24,62);e.fog=t,e.environment=TC(n),e.environmentIntensity=.95;const i=mC(n),r=new vt({color:14197322,map:i.map,bumpMap:i.bump,bumpScale:.7,roughnessMap:i.rough,roughness:.48,metalness:.92,envMapIntensity:1.3}),s=eS(n,103,"#1d0c05","#7c4426"),o=AC(n,r,i),a=EC(n,r,s,i),l=new PC(n),u=new VR(gC(n));e.add(o.group,a.group,l.group,u.group);const c=new UR,h=new BR,f=new qR,p=dC(n),m=new YR,_=new CC(m.camera);e.add(_.mesh);const v=new $R(n.hud.canvas),d=new sC(n,e,m.camera);let g=0,y=!1,S=!0,A=0,T=-1,x=-1,M=3,D=0,P=Pv,R=0,I=0,z=0,C=0,F=Ca;c.reset(Lu[0],.8);const Z=$=>{$.kind==="stroke"?(p.stroke($.column,$.level),$.level>.12&&f.find(`key${$.column}`)):$.kind==="full"?(p.full($.column),f.find(`key${$.column}`)):$.kind==="tight"?p.tight():$.kind==="seated"?y&&p.seat():(p.stopped($.column),$.column===Sl&&y&&n.hud.say("The main spring has run down.",4))},G=($,xe)=>{const W={x:Math.max(-3.4,Math.min(3.4,$)),y:Math.max(1.75,Math.min(5,xe))};A+=1,p.tap(W.x),l.tap(W.x,W.y);const le=h.scatter(W.x,W.y);le>0&&p.scatter(),le>0&&f.find("tap")},H=$=>{c.swapGear($)&&(p.lift(),f.find("swap"))},O=($,xe,W)=>{const le=c.matched,Se=S?0:1;h.update($,c.springs,le,W),u.update(h.fish,c.springs,Se),a.open=le>=0?1:0,a.update($,g,c,xe,Se,n.reducedMotion);const ue=(c.springs[0].drive+c.springs[1].drive+c.springs[2].drive)/3;R+=((le===bo?1:0)-R)*(1-Math.exp(-$*2)),I+=((le===Um?1:0)-I)*(1-Math.exp(-$*1.5)),l.update($,g,ue,R,I,Se),o.update($,g,S?1:0,xe===Sh),z+=(Se-z)*(1-Math.exp(-$*8)),e.environmentIntensity=.95-.62*z,t.near=m.distance+9,t.far=m.distance+46},Y=($,xe)=>{if($>=0&&$<fr)return c.springs[$].level>=.985?{title:Rv[$],hint:"Wound tight"}:{title:Rv[$],hint:x===$?"Winding":xe==="touch"?"Hold Press to wind":xe==="gamepad"?"Hold the right trigger to wind":"Hold the mouse button to wind"};if($<fr*2&&$>=fr){const W=Dn[c.springs[$-fr].next];return{title:W.name,hint:`${W.does}. Press to swap`}}return $===Sh?{title:"Reading lamp",hint:S?"Press to put it out":"Press to light it"}:$===sc&&M>0?{title:"The glass",hint:"Press to tap it"}:null},K={scene:e,camera:m.camera,start(){y=!0,c.reset([wr,wr,wr],0),h.settle(),f.reset(),_.reset(),g=0,S=!0,A=0,T=-1,x=-1,M=3,Cv.forEach((xe,W)=>n.hud.meter(`spring${W}`,xe,0)),n.hud.objective(f.line(c.springs));const $=n.hud.layout();m.update(1,$,_v($),0,0),_.place($)},update($,xe){g+=$;const W=n.hud.layout(),le=W.width/2,Se=n.reducedMotion?0:1;m.update($,W,_v(W),(_.x-le)/le*.7*Se,(W.height/2-_.y)/W.height*Se),_.update($,xe,W,m.scale,x),_.place(W);const ue=_.focus,me=_.onGlass();if(xe.pressed("primary")&&(ue>=fr&&ue<fr*2?H(ue-fr):ue===Sh?(S=!S,p.lamp(S),f.find("lamp")):ue===sc?(G(me.x,me.y),M-=1):ue===Ca&&p.knock()),x=xe.held("primary")&&ue>=0&&ue<fr?ue:-1,xe.pressed("secondary")&&G(me.x,me.y),xe.pressed("use")){let Ue=0;Ki.forEach((Q,he)=>{Math.abs(Q-me.x)<Math.abs(Ki[Ue]-me.x)&&(Ue=he)}),H(Ue)}c.update($,x,!1,Z),c.springs.forEach(Ue=>{Ue.drive>.3&&Ue.swap>=1&&f.find(`gear${Ue.gear}`)}),c.matched!==T&&(T=c.matched,T>=0&&(p.piece(),f.find(`piece${T}`),n.hud.say(`${Dn[T].piece}. ${Dn[T].pieceLine}`,5))),p.update($,c.springs,1,Ue=>a.pluck(Ue));const Ne=ue===sc&&_.still>1.6?me:null;O($,ue,Ne),c.springs.forEach((Ue,Q)=>n.hud.meter(`spring${Q}`,Cv[Q],Ue.level)),n.hud.objective(f.line(c.springs));const Je=ue>=0&&ue<fr,ke=Je?Math.max(27,m.scale*.75):17;_.draw($,W,m.scale,Je?c.springs[ue].level:-1,xe.held("primary"),Je?LC[ue]:16769712),(ue!==F||xe.pressed("primary")||xe.pressed("use"))&&(F=ue,C=0),C=_.still<.1?Math.min(C,1.5):C+$;const Ze=Je&&c.springs[ue].level<.25;v.draw($,W,_.x,_.y,ke,Ze||C<3?Y(ue,xe.device):null)},idle($){y&&(y=!1,S=!0,c.reset(Lu[D],.8),v.clear(),_.mesh.visible=!1),g+=$,P-=$,P<=0&&(P=Pv,D=(D+1)%Lu.length,Lu[D].forEach((le,Se)=>{c.springs[Se].gear!==le&&c.swapGear(Se,le)}));const xe=n.hud.layout(),W=n.reducedMotion?0:Math.sin(g*.16)*.55;m.update($,xe,XR(xe),W,0),c.update($,-1,!0,Z),p.update($,c.springs,.4,le=>a.pluck(le)),O($,Ca,null)},render($){d.render($)},resize(){m.snap()},snapshot(){const[$,xe,W]=c.springs;return{score:0,progress:f.progress,health:1,stats:{copperSpring:$.level,mainSpring:xe.level,tealSpring:W.level,leftGear:$.gear,middleGear:xe.gear,rightGear:W.gear,setPiece:c.matched,setPiecesFound:f.pieces,fishSwimming:h.fish.filter(le=>le.awake>.5).length,fishFrightened:h.fish.filter(le=>le.fear>0).length,musicSpeed:xe.drive,taps:A,lamp:S?1:0,pointerOn:_.focus,pointerX:Math.round(_.x),pointerY:Math.round(_.y)}}}};return O(.016,Ca,null),m.camera.updateProjectionMatrix(),K}const NC={title:"Clockwork Aquarium",tagline:"Wind it up and watch it swim.",briefing:"Wind the three keys to wake the fish and start the music box. Swap the gears behind the glass to change how they swim. There is no score and no ending.",theme:{accent:"#d8a24a",ink:"#fff1d6",surface:"#1a100a"},actions:{primary:"Press",secondary:"Tap glass",use:"Swap gear"},setup:IC},DC=["primary","secondary","jump","dash","use"],Lv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Iv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Iu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},UC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Mh=56,FC=.16;class OC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Mh);this.stickVector={x:s/a*(l/Mh),y:-o/a*(l/Mh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Iu[m]&&a.add(Iu[m]);for(const m of this.tapped)Iu[m]&&a.add(Iu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const _=A=>Math.abs(m.axes[A]??0)>FC?m.axes[A]:0,v=_(0),d=_(1),g=_(2),y=_(3);let S=v!==0||d!==0||g!==0||y!==0;i+=v,r-=d,s+=g*2.6*e,o-=y*1.8*e;for(const[A,T]of Object.entries(UC))(f=m.buttons[Number(A)])!=null&&f.pressed&&(a.add(T),S=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const kC=[],wh={items:kC},Nv=wh==null?void 0:wh.items,km=(Array.isArray(Nv)?Nv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),BC=new Set(km.map(n=>n.id)),Dv=km.some(n=>n.kind==="coin"),Nu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},zC={low:1,medium:1.5,high:2},GC={low:1e6,medium:16e5,high:16e5},mp=new Set,Pn=n=>(n&&mp.size<4e3&&mp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...mp],writable:!1,configurable:!1});function Ie(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function HC(n,e){var Ee;await RS();let t={...Nu},i={},r=0;try{const U=JSON.parse(gn.loadSaved()||"{}");if(U&&typeof U=="object"){const ee=U.settings||{};t={volume:typeof ee.volume=="number"?Math.min(1,Math.max(0,ee.volume)):Nu.volume,sensitivity:typeof ee.sensitivity=="number"?Math.min(3,Math.max(.2,ee.sensitivity)):Nu.sensitivity,invertY:ee.invertY===!0,quality:["low","medium","high"].includes(ee.quality)?ee.quality:Nu.quality,reducedMotion:typeof ee.reducedMotion=="boolean"?ee.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>gn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ie("canvas",{id:"toki-view",tabindex:0}),c=Ie("canvas",{id:"toki-hud-canvas"}),h=Ie("div",{class:"toki-objective"}),f=Ie("div",{class:"toki-meters"}),p=Ie("div",{class:"toki-counters"}),m=Ie("div",{class:"toki-say",role:"status"}),_=Ie("div",{class:"toki-crosshair",hidden:!0}),v=Ie("div",{class:"toki-say-room"},[m]),d=Ie("div",{id:"toki-hud"},[h,f,p,v,_]),g=Ie("div",{class:"toki-safe"}),y=Ie("div",{class:"toki-stick",hidden:!0},[Ie("div",{class:"toki-knob"})]),S=Ie("div",{class:"toki-touch-buttons",hidden:!0}),A=Ie("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>je()}),T=Ie("div",{id:"toki-screen",hidden:!0}),x=Ie("div",{id:"toki-shell"},[u,c,d,y,S,A,T,g]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const M=new bR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=Jx,M.toneMapping=af,M.info.autoReset=!1;let D=1,P=0,R=!1;const I=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ee=Math.sqrt(GC[t.quality]/U),fe=Math.min(window.devicePixelRatio||1,zC[t.quality],ee)*D;Math.abs(fe-M.getPixelRatio())>.01&&M.setPixelRatio(fe)};I();const z=new AudioContext,C=z.createGain(),F=z.createAnalyser();F.fftSize=512,C.gain.value=t.volume,C.connect(F),F.connect(z.destination);const Z=new Float32Array(F.fftSize);let G=0;const H=new Map,O=new Map;let Y=0,K=null,$=!1;const xe=[],W=()=>{const U=x.getBoundingClientRect(),ee=e.clientWidth||1,fe=e.clientHeight||1,q=ui=>{const Mi=ui.getBoundingClientRect();return Mi.width<1||Mi.height<1?null:Object.freeze({left:Math.floor(Mi.left-U.left),top:Math.floor(Mi.top-U.top),right:Math.ceil(Mi.right-U.left),bottom:Math.ceil(Mi.bottom-U.top)})},Me=window.getComputedStyle(g),ze=ui=>Math.max(0,Math.round(parseFloat(ui)||0)),Ae=Object.freeze({top:ze(Me.paddingTop),right:ze(Me.paddingRight),bottom:ze(Me.paddingBottom),left:ze(Me.paddingLeft)}),nt=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),Mt=q(h),Rt=q(f),Gt=q(p),bn=q(v),qn=q(S),rr=q(A);let Bi=Ae.left,Ht=Ae.top,$n=ee-Ae.right,Si=fe-Ae.bottom;for(const ui of[Mt,rr,Gt,Rt,bn])ui&&(ui.top+ui.bottom<fe?Ht=Math.max(Ht,ui.bottom):Si=Math.min(Si,ui.top));return qn&&qn.top<Si&&qn.bottom>Ht&&((qn.left-Bi)*(Si-Ht)>=($n-Bi)*(qn.top-Ht)?$n=Math.min($n,qn.left):Si=qn.top),$n=Math.max(Bi,$n),Si=Math.max(Ht,Si),Object.freeze({width:ee,height:fe,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!A.hidden,inset:Ae,objective:Mt,meters:Rt,counters:Gt,say:bn,actions:qn,pause:rr,free:Object.freeze({left:Bi,top:Ht,right:$n,bottom:Si})})},le={layout(){return K??(K=W())},onLayout(U){typeof U=="function"&&xe.length<8&&xe.push(U)},objective(U){h.textContent!==U&&(K=null),h.textContent=Pn(U),h.hidden=!U},meter(U,ee,fe){let q=H.get(U);if(fe===null){q==null||q.row.remove(),H.delete(U),K=null;return}if(!q){K=null;const Me=Ie("div",{class:"toki-meter-fill"}),ze=Ie("div",{class:"toki-meter"},[Ie("span",{text:Pn(ee)}),Ie("div",{class:"toki-meter-track"},[Me])]);f.append(ze),q={row:ze,fill:Me},H.set(U,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(U,ee,fe){let q=O.get(U);if(fe===null){q==null||q.row.remove(),O.delete(U),K=null;return}if(!q){K=null;const Me=Ie("strong"),ze=Ie("div",{class:"toki-counter"},[Ie("span",{text:Pn(ee)}),Me]);p.append(ze),q={row:ze,value:Me},O.set(U,q)}q.value.textContent!==fe&&((q.value.textContent||"").length!==fe.length&&(K=null),q.value.textContent=Pn(fe))},say(U,ee=4){m.textContent=Pn(U),m.hidden=!U,K=null,window.clearTimeout(Y),U&&(Y=window.setTimeout(()=>{m.hidden=!0,K=null},ee*1e3))},crosshair(U){_.hidden=!U},canvas:c},Se=()=>{var U;le.objective("");for(const ee of[...H.keys()])le.meter(ee,"",null);for(const ee of[...O.keys()])le.counter(ee,"",null);le.say(""),le.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let ue=a?"preview":"title",me=!1,Ne={title:"",reason:"",results:[],newBest:!1};const Je=(U,ee)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,ee):"",ke={renderer:M,audio:{ctx:z,out:C},hud:le,owns:U=>BC.has(U)&&gn.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,ee){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(U))),fe.height=Math.max(1,Math.min(4096,Math.floor(ee))),fe},end(U){if(ue!=="playing")return;ue="ended",me=!!(U!=null&&U.won),Ue.releaseAll(),ge();const ee=Math.max(0,Math.floor(de.snapshot().score||0)),fe=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Me=>({label:Je(Me==null?void 0:Me.label,24),value:Je(Me==null?void 0:Me.value,24)})).filter(Me=>Me.label&&Me.value),q=ee>r;q&&(r=ee,s()),Ne={title:Je(U==null?void 0:U.title,40),reason:Je(U==null?void 0:U.reason,160),results:fe,newBest:q},gn.gameOver(ee,me),ce("ended")},store:{get:U=>i[U],set(U,ee){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof ee=="string"?ee.slice(0,120):ee,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);gn.setOwnedForPreview(U),d.hidden=!0;const ee=new Am;ee.background=new Xe(1645345),ee.add(new By(14673663,2105898,1.1));const fe=new zc(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,ee.add(fe);const q=new zc(10467327,1.2);q.position.set(-4,2,-3),ee.add(q);const Me=new qe(new uf(1.6,48),new vt({color:2369070,roughness:.9}));Me.rotation.x=-Math.PI/2,Me.receiveShadow=!0,ee.add(Me);const ze=n.preview?n.preview(ke,U):new wn,Ae=new fs().setFromObject(ze),nt=Ae.getSize(new N),Mt=Ae.getCenter(new N),Rt=1.5/Math.max(nt.x,nt.y,nt.z,.001),Gt=new wn;ze.position.sub(Mt),Gt.add(ze),Gt.scale.setScalar(Rt),Gt.position.y=nt.y*Rt/2+.02,ee.add(Gt);const bn=new Gn(38,1,.1,50);bn.position.set(2.1,1.5,2.6),bn.lookAt(0,.7,0);const qn=()=>{const Ht=e.clientWidth||1,$n=e.clientHeight||1;M.setSize(Ht,$n,!1),bn.aspect=Ht/$n,bn.updateProjectionMatrix()};new ResizeObserver(qn).observe(e),qn();let rr=0;const Bi=Ht=>{l||(Gt.rotation.y=Ht*6e-4),M.info.reset(),M.render(ee,bn),rr+=1,gn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:rr,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:Fu,audioPeak:0,camera:[bn.position.x,bn.position.y,bn.position.z],yaw:0,pitch:0,device:"keyboard"}),rr===3&&gn.ready(),window.requestAnimationFrame(Bi)};window.requestAnimationFrame(Bi);return}const Ze=DC.filter(U=>typeof n.actions[U]=="string"),Ue=new OC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ue==="playing"?je():ue==="paused"&&Ye==="pause"&&rt()},onTouch:()=>{ft=!0,V()},onStick:U=>{y.hidden=!U,U&&(y.style.left=`${U.x}px`,y.style.top=`${U.y}px`,y.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Ze){const ee=Ie("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Pn(n.actions[U])}),fe=q=>Me=>{Me.preventDefault(),Ue.setTouchAction(U,q)};ee.addEventListener("pointerdown",fe(!0));for(const q of["pointerup","pointercancel","pointerleave"])ee.addEventListener(q,fe(!1));S.append(ee)}let Q=!1;const he=()=>{var U;if(Ue.device==="keyboard")try{const ee=u.requestPointerLock();(U=ee==null?void 0:ee.catch)==null||U.call(ee,()=>{})}catch{}},ge=()=>{document.pointerLockElement&&document.exitPointerLock(),Q=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Q=!0:Q&&ue==="playing"&&(Q=!1,je())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue==="playing"&&je()}),u.addEventListener("pointerdown",U=>{window.focus(),ue==="playing"&&U.pointerType==="mouse"&&he()});const de=n.setup(ke),_e={};for(const U of n.options||[])_e[U.id]=((Ee=U.choices[0])==null?void 0:Ee.id)??"";let $e=0,Oe=0;const Ke=()=>{Se(),Ue.releaseAll(),de.start({..._e}),$e=0,Oe=0,G=0,ue="playing",ce(null),z.resume(),gn.gameplayStart(),he(),R=!1,P=0},je=()=>{ue==="playing"&&(ue="paused",Ue.releaseAll(),ge(),z.suspend(),ce("pause"))},rt=()=>{ue==="paused"&&(ue="playing",ce(null),z.resume(),he())},k=()=>{Se(),ue="title",z.resume(),ce("title")};gn.onPause(()=>je()),gn.onContinue(()=>{ue!=="ended"||me||!Dv||!de.resume||(Ue.releaseAll(),de.resume(),ue="playing",ce(null),z.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Ye!=="title"&&Ye!=="ended"&&Ye!=="pause"||(U.preventDefault(),Ye==="pause"?rt():Ke())});const yt=U=>{var ee;U&&(window.parent===window||(ee=navigator.userActivation)!=null&&ee.hasBeenActive)&&U.focus({preventScroll:!0})};let Ye=null,ft=!1;function V(){const U=ft&&Ye===null;S.hidden===U&&(K=null,$=!0),S.hidden=!U,A.hidden=!U}let ve="title";const ae=(U,ee,fe,q=!1)=>Ie("button",{id:U,type:"button",class:q?"toki-button toki-primary":"toki-button",text:ee,onclick:fe}),Le=(U,ee,fe,q)=>Ie("div",{class:"toki-field"},[Ie("span",{class:"toki-label",text:U}),Ie("div",{class:"toki-segmented",role:"group","aria-label":U},ee.map(Me=>Ie("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===Me.id),text:Me.label,onclick:()=>{q(Me.id),ce(Ye)}})))]),b=(U,ee,fe,q,Me,ze)=>{const Ae=Ie("input",{type:"range",min:ee,max:fe,step:q,value:Me,"aria-label":U,oninput:()=>{ze(Number(Ae.value)),s()}});return Ie("label",{class:"toki-field"},[Ie("span",{class:"toki-label",text:U}),Ae])},w=(U,ee,fe)=>{const q=Ie("input",{type:"checkbox","aria-label":U,oninput:()=>{fe(q.checked),s()}});return q.checked=ee,Ie("label",{class:"toki-field toki-toggle"},[Ie("span",{class:"toki-label",text:U}),q])},X=()=>km.length>0&&gn.hasStore()?ae("toki-store","Store",()=>gn.openStore()):null;function ce(U){if(Ye=U,V(),T.hidden=U===null,T.dataset.screen=U??"",d.hidden=ue!=="playing"&&ue!=="paused",K=null,U===null){T.replaceChildren(),yt(u);return}let ee;if(U==="title")ee=Ie("div",{class:"toki-panel toki-title"},[Ie("h1",{text:Pn(n.title)}),Ie("p",{class:"toki-tagline",text:Pn(n.tagline)}),Ie("p",{class:"toki-briefing",text:Pn(n.briefing)}),...(n.options||[]).map(fe=>Le(Pn(fe.label),fe.choices.map(q=>({id:q.id,label:Pn(q.label)})),()=>_e[fe.id],q=>{_e[fe.id]=q})),Ie("div",{class:"toki-row"},[ae("toki-play","Play",Ke,!0),X(),ae("toki-settings","Settings",()=>{ve="title",ce("settings")}),ae("toki-controls","Controls",()=>{ve="title",ce("controls")})])]);else if(U==="pause")ee=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Paused"}),Ie("div",{class:"toki-column"},[ae("toki-resume","Resume",rt,!0),X(),ae("toki-settings","Settings",()=>{ve="pause",ce("settings")}),ae("toki-controls","Controls",()=>{ve="pause",ce("controls")}),ae("toki-restart","Restart",Ke),ae("toki-title","Quit to title",k)])]);else if(U==="ended"){const fe=Math.max(0,Math.floor(de.snapshot().score||0)),q=Me=>Me.toLocaleString("en-US");ee=Ie("div",{class:`toki-panel toki-ended ${me?"toki-won":"toki-lost"}`},[Ie("p",{class:"toki-tagline",text:me?"Run complete":"Run over"}),Ie("h2",{text:Pn(Ne.title)||(me?"You made it":"Not this time")}),Ne.reason?Ie("p",{class:"toki-briefing",text:Pn(Ne.reason)}):null,Ie("div",{class:"toki-scoreline"},[Ie("div",{class:"toki-score"},[Ie("span",{class:"toki-label",text:"Score"}),Ie("strong",{text:q(fe)})]),Ie("div",{class:"toki-score toki-best"},[Ie("span",{class:"toki-label",text:Ne.newBest?"New best":"Best"}),Ie("strong",{text:q(Math.max(r,fe))})])]),Ne.results.length?Ie("dl",{class:"toki-results"},Ne.results.flatMap(Me=>[Ie("dt",{text:Pn(Me.label)}),Ie("dd",{text:Pn(Me.value)})])):null,Ie("div",{class:"toki-row"},[ae("toki-again","Play again",Ke,!0),!me&&Dv&&de.resume&&gn.hasContinue()?ae("toki-continue","Continue",()=>gn.offerContinue()):null,X(),ae("toki-title","Title",k)])])}else if(U==="settings")ee=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Settings"}),b("Volume",0,1,.05,t.volume,fe=>{t.volume=fe,C.gain.value=fe}),b("Look sensitivity",.2,3,.1,t.sensitivity,fe=>{t.sensitivity=fe}),w("Invert look up and down",t.invertY,fe=>{t.invertY=fe}),Le("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,fe=>{t.quality=fe,M.shadowMap.enabled=fe!=="low",D=1,R=!1,P=0,I(),s()}),w("Reduce motion",t.reducedMotion,fe=>{t.reducedMotion=fe}),Ie("div",{class:"toki-row"},[ae("toki-back","Back",()=>ce(ve),!0)])]);else{const fe=[["Move",Lv[0][1],"Left stick"],["Look",Lv[1][1],"Right stick"],...Ze.map(q=>[n.actions[q],Iv[q].keyboard,Iv[q].controller]),["Pause","Esc or P","Start"]];ee=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Controls"}),Ie("table",{class:"toki-table"},[Ie("thead",{},[Ie("tr",{},[Ie("th",{text:""}),Ie("th",{text:"Keyboard and mouse"}),Ie("th",{text:"Controller"})])]),Ie("tbody",{},fe.map(([q,Me,ze])=>Ie("tr",{},[Ie("th",{text:q}),Ie("td",{text:Me}),Ie("td",{text:ze})])))]),Ie("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ie("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ie("div",{class:"toki-row"},[ae("toki-back","Back",()=>ce(ve),!0)])])}T.replaceChildren(ee),T.scrollTop=0,yt(ee.querySelector(".toki-primary"))}const te=()=>{var fe;const U=e.clientWidth||1,ee=e.clientHeight||1;I(),M.setSize(U,ee,!1),de.camera.aspect=U/ee,de.camera.updateProjectionMatrix(),c.width=U,c.height=ee,K=null,$=!0,(fe=de.resize)==null||fe.call(de,U,ee)};new ResizeObserver(te).observe(e),te();const ye=new N,Re=new N;let re=Fu;const oe=()=>{const U=de.scene,ee={...Fu,environment:U.environment!==null,fog:U.fog!==null,post:typeof de.render=="function"};return U.traverseVisible(fe=>{if(fe instanceof Rl){ee.lights+=1,fe.castShadow&&(ee.shadowLights+=1);return}if(!(fe instanceof qe))return;ee.meshes+=1,fe.castShadow&&(ee.casters+=1);const q=Array.isArray(fe.material)?fe.material[0]:fe.material;q&&(q instanceof vt?(ee.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(ee.textured+=1),(q.bumpMap||q.normalMap)&&(ee.relief+=1),(ee.environment||q.envMap)&&(ee.reflecting+=1)):q instanceof EE||q instanceof wE||q instanceof zg?(ee.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(ee.textured+=1),(q.bumpMap||q.normalMap)&&(ee.relief+=1),!(q instanceof zg)&&q.envMap&&(ee.reflecting+=1)):q instanceof vi?ee.unlit+=1:ee.custom+=1)}),ee},we=[];let L=performance.now(),se=0,ie=0;const be=U=>{var Mt;const ee=(U-L)/1e3;L=U;const fe=Math.min(Math.max(ee,0),1/20);if(ie+=1,$){$=!1;const Rt=le.layout();for(const Gt of xe)Gt(Rt)}ue==="playing"?(Ue.beginFrame(fe),de.update(fe,Ue),$e+=1,Oe+=fe):(ue==="title"||ue==="ended")&&((Mt=de.idle)==null||Mt.call(de,fe)),M.info.reset(),de.render?de.render(M):M.render(de.scene,de.camera);const q=ee>.25;ue!=="paused"&&!q&&(we.push(ee),we.length>90&&we.shift());const Me=we.reduce((Rt,Gt)=>Rt+Gt,0)/Math.max(1,we.length),ze=Me>0?1/Me:0;if(ie%6===0&&z.state==="running"){F.getFloatTimeDomainData(Z);let Rt=0;for(let Gt=0;Gt<Z.length;Gt+=1)Rt+=Z[Gt]*Z[Gt];G=Math.max(G,Math.sqrt(Rt/Z.length))}if(q)se=0;else if(ue!=="paused"&&we.length>=45&&!R){if(P>0)ze<P*1.1&&(R=!0,D=1,I(),we.length=0),P=0,se=0;else if(se=ze<50?se+ee:0,se>1.5&&D>.5){const Rt=D===1;Rt&&(P=ze),D=Math.max(.5,D*(Rt?.7:.85)),I(),se=0,we.length=0}}(ie===2||ie%60===0)&&(re=oe());const Ae=de.snapshot();de.camera.getWorldPosition(Re),de.camera.getWorldDirection(ye);const nt={phase:ue,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:$e,runSeconds:Oe,fps:ze,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:re,audioPeak:G,camera:[Re.x,Re.y,Re.z],yaw:Math.atan2(ye.x,ye.z),pitch:Math.asin(Math.max(-1,Math.min(1,ye.y))),device:Ue.device};gn.report(nt),ie===2&&gn.ready(),window.requestAnimationFrame(be)};ce("title"),window.requestAnimationFrame(be)}function VC(){const n=Pa.useRef(null),e=Pa.useRef(!1);return Pa.useEffect(()=>{e.current||!n.current||(e.current=!0,HC(NC,n.current))},[]),Yv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Zx(document.getElementById("root")).render(Yv.jsx(VC,{}));
