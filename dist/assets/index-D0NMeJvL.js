(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Jv={exports:{}},Zc={},Qv={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pl=Symbol.for("react.element"),SS=Symbol.for("react.portal"),MS=Symbol.for("react.fragment"),wS=Symbol.for("react.strict_mode"),ES=Symbol.for("react.profiler"),TS=Symbol.for("react.provider"),AS=Symbol.for("react.context"),bS=Symbol.for("react.forward_ref"),RS=Symbol.for("react.suspense"),CS=Symbol.for("react.memo"),PS=Symbol.for("react.lazy"),l0=Symbol.iterator;function LS(n){return n===null||typeof n!="object"?null:(n=l0&&n[l0]||n["@@iterator"],typeof n=="function"?n:null)}var jv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},e_=Object.assign,t_={};function $o(n,e,t){this.props=n,this.context=e,this.refs=t_,this.updater=t||jv}$o.prototype.isReactComponent={};$o.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};$o.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function n_(){}n_.prototype=$o.prototype;function Ep(n,e,t){this.props=n,this.context=e,this.refs=t_,this.updater=t||jv}var Tp=Ep.prototype=new n_;Tp.constructor=Ep;e_(Tp,$o.prototype);Tp.isPureReactComponent=!0;var u0=Array.isArray,i_=Object.prototype.hasOwnProperty,Ap={current:null},r_={key:!0,ref:!0,__self:!0,__source:!0};function s_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)i_.call(e,i)&&!r_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Pl,type:n,key:s,ref:o,props:r,_owner:Ap.current}}function IS(n,e){return{$$typeof:Pl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function bp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Pl}function NS(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var c0=/\/+/g;function xh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?NS(""+n.key):e.toString(36)}function Hu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Pl:case SS:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+xh(o,0):i,u0(r)?(t="",n!=null&&(t=n.replace(c0,"$&/")+"/"),Hu(r,e,t,"",function(u){return u})):r!=null&&(bp(r)&&(r=IS(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(c0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",u0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+xh(s,a);o+=Hu(s,e,t,l,r)}else if(l=LS(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+xh(s,a++),o+=Hu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function kl(n,e,t){if(n==null)return n;var i=[],r=0;return Hu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function DS(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var kn={current:null},Vu={transition:null},US={ReactCurrentDispatcher:kn,ReactCurrentBatchConfig:Vu,ReactCurrentOwner:Ap};function o_(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:kl,forEach:function(n,e,t){kl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return kl(n,function(){e++}),e},toArray:function(n){return kl(n,function(e){return e})||[]},only:function(n){if(!bp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ot.Component=$o;ot.Fragment=MS;ot.Profiler=ES;ot.PureComponent=Ep;ot.StrictMode=wS;ot.Suspense=RS;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=US;ot.act=o_;ot.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=e_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Ap.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)i_.call(e,l)&&!r_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Pl,type:n.type,key:r,ref:s,props:i,_owner:o}};ot.createContext=function(n){return n={$$typeof:AS,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:TS,_context:n},n.Consumer=n};ot.createElement=s_;ot.createFactory=function(n){var e=s_.bind(null,n);return e.type=n,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(n){return{$$typeof:bS,render:n}};ot.isValidElement=bp;ot.lazy=function(n){return{$$typeof:PS,_payload:{_status:-1,_result:n},_init:DS}};ot.memo=function(n,e){return{$$typeof:CS,type:n,compare:e===void 0?null:e}};ot.startTransition=function(n){var e=Vu.transition;Vu.transition={};try{n()}finally{Vu.transition=e}};ot.unstable_act=o_;ot.useCallback=function(n,e){return kn.current.useCallback(n,e)};ot.useContext=function(n){return kn.current.useContext(n)};ot.useDebugValue=function(){};ot.useDeferredValue=function(n){return kn.current.useDeferredValue(n)};ot.useEffect=function(n,e){return kn.current.useEffect(n,e)};ot.useId=function(){return kn.current.useId()};ot.useImperativeHandle=function(n,e,t){return kn.current.useImperativeHandle(n,e,t)};ot.useInsertionEffect=function(n,e){return kn.current.useInsertionEffect(n,e)};ot.useLayoutEffect=function(n,e){return kn.current.useLayoutEffect(n,e)};ot.useMemo=function(n,e){return kn.current.useMemo(n,e)};ot.useReducer=function(n,e,t){return kn.current.useReducer(n,e,t)};ot.useRef=function(n){return kn.current.useRef(n)};ot.useState=function(n){return kn.current.useState(n)};ot.useSyncExternalStore=function(n,e,t){return kn.current.useSyncExternalStore(n,e,t)};ot.useTransition=function(){return kn.current.useTransition()};ot.version="18.3.1";Qv.exports=ot;var Fa=Qv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var FS=Fa,OS=Symbol.for("react.element"),kS=Symbol.for("react.fragment"),BS=Object.prototype.hasOwnProperty,zS=FS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,GS={key:!0,ref:!0,__self:!0,__source:!0};function a_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)BS.call(e,i)&&!GS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:OS,type:n,key:s,ref:o,props:r,_owner:zS.current}}Zc.Fragment=kS;Zc.jsx=a_;Zc.jsxs=a_;Jv.exports=Zc;var l_=Jv.exports;const Wu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},HS="arcade-sdk",VS="arcade-host",u_=2,Pf=/^[a-z][a-z0-9-]{1,23}$/,c_=4096;let Xu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Wu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},h0=!1,Lf=new Set,If="",Nf=null,Oa=!1,Df=null,Ta=!1,Yu="",Aa=null;function Ss(n){window.parent!==window&&window.parent.postMessage({ns:HS,v:u_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==VS||e.v!==u_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Lf=new Set(e.owned.filter(t=>typeof t=="string"&&Pf.test(t))),typeof e.saved=="string"&&e.saved.length<=c_&&(If=e.saved),Ta=e.store===!0,Yu=typeof e.coin=="string"&&Pf.test(e.coin)?e.coin:"",Aa==null||Aa(),Aa=null):e.type==="continue"&&Oa&&Nf?(Oa=!1,Nf()):e.type==="pause"&&Df&&Df())});function WS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Aa=()=>{window.clearTimeout(t),e()},Ss({type:"hello"})})}const _n={ready(){h0||(h0=!0,Ss({type:"ready"}))},gameplayStart(){Oa=!1,Ss({type:"gameplayStart"})},gameOver(n,e){Oa=!e,Ss({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Xu=n},owns(n){return Lf.has(n)},setOwnedForPreview(n){Lf=new Set(n.filter(e=>Pf.test(e)))},onContinue(n){Nf=n},onPause(n){Df=n},hasStore(){return Ta},hasContinue(){return Ta&&Yu!==""},openStore(){Ta&&Ss({type:"store"})},offerContinue(){Ta&&Yu&&Oa&&Ss({type:"store",item:Yu})},loadSaved(){return If},save(n){n.length>c_||(If=n,Ss({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Xu,stats:{...Xu.stats},camera:[...Xu.camera]}),writable:!1,configurable:!1});var h_={exports:{}},ui={},f_={exports:{}},d_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(V,k){var X=V.length;V.push(k);e:for(;0<X;){var q=X-1>>>1,fe=V[q];if(0<r(fe,k))V[q]=k,V[X]=fe,X=q;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var k=V[0],X=V.pop();if(X!==k){V[0]=X;e:for(var q=0,fe=V.length,Pe=fe>>>1;q<Pe;){var ee=2*(q+1)-1,W=V[ee],ue=ee+1,ae=V[ue];if(0>r(W,X))ue<fe&&0>r(ae,W)?(V[q]=ae,V[ue]=X,q=ue):(V[q]=W,V[ee]=X,q=ee);else if(ue<fe&&0>r(ae,X))V[q]=ae,V[ue]=X,q=ue;else break e}}return k}function r(V,k){var X=V.sortIndex-k.sortIndex;return X!==0?X:V.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,m=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(V){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=V)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function S(V){if(x=!1,y(V),!m)if(t(l)!==null)m=!0,$(b);else{var k=t(u);k!==null&&H(S,k.startTime-V)}}function b(V,k){m=!1,x&&(x=!1,d(w),w=-1),p=!0;var X=f;try{for(y(k),h=t(l);h!==null&&(!(h.expirationTime>k)||V&&!R());){var q=h.callback;if(typeof q=="function"){h.callback=null,f=h.priorityLevel;var fe=q(h.expirationTime<=k);k=n.unstable_now(),typeof fe=="function"?h.callback=fe:h===t(l)&&i(l),y(k)}else i(l);h=t(l)}if(h!==null)var Pe=!0;else{var ee=t(u);ee!==null&&H(S,ee.startTime-k),Pe=!1}return Pe}finally{h=null,f=X,p=!1}}var A=!1,_=null,w=-1,D=5,P=-1;function R(){return!(n.unstable_now()-P<D)}function L(){if(_!==null){var V=n.unstable_now();P=V;var k=!0;try{k=_(!0,V)}finally{k?G():(A=!1,_=null)}}else A=!1}var G;if(typeof g=="function")G=function(){g(L)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,F=C.port2;C.port1.onmessage=L,G=function(){F.postMessage(null)}}else G=function(){v(L,0)};function $(V){_=V,A||(A=!0,G())}function H(V,k){w=v(function(){V(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,$(b))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(V){switch(f){case 1:case 2:case 3:var k=3;break;default:k=f}var X=f;f=k;try{return V()}finally{f=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,k){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var X=f;f=V;try{return k()}finally{f=X}},n.unstable_scheduleCallback=function(V,k,X){var q=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?q+X:q):X=q,V){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=X+fe,V={id:c++,callback:k,priorityLevel:V,startTime:X,expirationTime:fe,sortIndex:-1},X>q?(V.sortIndex=X,e(u,V),t(l)===null&&V===t(u)&&(x?(d(w),w=-1):x=!0,H(S,X-q))):(V.sortIndex=fe,e(l,V),m||p||(m=!0,$(b))),V},n.unstable_shouldYield=R,n.unstable_wrapCallback=function(V){var k=f;return function(){var X=f;f=k;try{return V.apply(this,arguments)}finally{f=X}}}})(d_);f_.exports=d_;var XS=f_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var YS=Fa,li=XS;function Me(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p_=new Set,el={};function Gs(n,e){Io(n,e),Io(n+"Capture",e)}function Io(n,e){for(el[n]=e,n=0;n<e.length;n++)p_.add(e[n])}var br=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uf=Object.prototype.hasOwnProperty,qS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,f0={},d0={};function $S(n){return Uf.call(d0,n)?!0:Uf.call(f0,n)?!1:qS.test(n)?d0[n]=!0:(f0[n]=!0,!1)}function KS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function ZS(n,e,t,i){if(e===null||typeof e>"u"||KS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){mn[n]=new Bn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];mn[e]=new Bn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){mn[n]=new Bn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){mn[n]=new Bn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){mn[n]=new Bn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){mn[n]=new Bn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){mn[n]=new Bn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){mn[n]=new Bn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){mn[n]=new Bn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Rp=/[\-:]([a-z])/g;function Cp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Rp,Cp);mn[e]=new Bn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Rp,Cp);mn[e]=new Bn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Rp,Cp);mn[e]=new Bn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){mn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!1,!1)});mn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){mn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Pp(n,e,t,i){var r=mn.hasOwnProperty(e)?mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ZS(e,t,r,i)&&(t=null),i||r===null?$S(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Lr=YS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Bl=Symbol.for("react.element"),co=Symbol.for("react.portal"),ho=Symbol.for("react.fragment"),Lp=Symbol.for("react.strict_mode"),Ff=Symbol.for("react.profiler"),m_=Symbol.for("react.provider"),g_=Symbol.for("react.context"),Ip=Symbol.for("react.forward_ref"),Of=Symbol.for("react.suspense"),kf=Symbol.for("react.suspense_list"),Np=Symbol.for("react.memo"),Hr=Symbol.for("react.lazy"),v_=Symbol.for("react.offscreen"),p0=Symbol.iterator;function ta(n){return n===null||typeof n!="object"?null:(n=p0&&n[p0]||n["@@iterator"],typeof n=="function"?n:null)}var Ft=Object.assign,yh;function ba(n){if(yh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);yh=e&&e[1]||""}return`
`+yh+n}var Sh=!1;function Mh(n,e){if(!n||Sh)return"";Sh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Sh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ba(n):""}function JS(n){switch(n.tag){case 5:return ba(n.type);case 16:return ba("Lazy");case 13:return ba("Suspense");case 19:return ba("SuspenseList");case 0:case 2:case 15:return n=Mh(n.type,!1),n;case 11:return n=Mh(n.type.render,!1),n;case 1:return n=Mh(n.type,!0),n;default:return""}}function Bf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ho:return"Fragment";case co:return"Portal";case Ff:return"Profiler";case Lp:return"StrictMode";case Of:return"Suspense";case kf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case g_:return(n.displayName||"Context")+".Consumer";case m_:return(n._context.displayName||"Context")+".Provider";case Ip:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Np:return e=n.displayName||null,e!==null?e:Bf(n.type)||"Memo";case Hr:e=n._payload,n=n._init;try{return Bf(n(e))}catch{}}return null}function QS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Bf(e);case 8:return e===Lp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ls(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function __(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jS(n){var e=__(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function zl(n){n._valueTracker||(n._valueTracker=jS(n))}function x_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=__(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function dc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function zf(n,e){var t=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function m0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ls(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function y_(n,e){e=e.checked,e!=null&&Pp(n,"checked",e,!1)}function Gf(n,e){y_(n,e);var t=ls(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Hf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Hf(n,e.type,ls(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function g0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Hf(n,e,t){(e!=="number"||dc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ra=Array.isArray;function Eo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ls(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Vf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function v0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Me(92));if(Ra(t)){if(1<t.length)throw Error(Me(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ls(t)}}function S_(n,e){var t=ls(e.value),i=ls(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function _0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function M_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Wf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?M_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Gl,w_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Gl=Gl||document.createElement("div"),Gl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Gl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function tl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ka={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eM=["Webkit","ms","Moz","O"];Object.keys(ka).forEach(function(n){eM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ka[e]=ka[n]})});function E_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ka.hasOwnProperty(n)&&ka[n]?(""+e).trim():e+"px"}function T_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=E_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var tM=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Xf(n,e){if(e){if(tM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function Yf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qf=null;function Dp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var $f=null,To=null,Ao=null;function x0(n){if(n=Nl(n)){if(typeof $f!="function")throw Error(Me(280));var e=n.stateNode;e&&(e=th(e),$f(n.stateNode,n.type,e))}}function A_(n){To?Ao?Ao.push(n):Ao=[n]:To=n}function b_(){if(To){var n=To,e=Ao;if(Ao=To=null,x0(n),e)for(n=0;n<e.length;n++)x0(e[n])}}function R_(n,e){return n(e)}function C_(){}var wh=!1;function P_(n,e,t){if(wh)return n(e,t);wh=!0;try{return R_(n,e,t)}finally{wh=!1,(To!==null||Ao!==null)&&(C_(),b_())}}function nl(n,e){var t=n.stateNode;if(t===null)return null;var i=th(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Me(231,e,typeof t));return t}var Kf=!1;if(br)try{var na={};Object.defineProperty(na,"passive",{get:function(){Kf=!0}}),window.addEventListener("test",na,na),window.removeEventListener("test",na,na)}catch{Kf=!1}function nM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Ba=!1,pc=null,mc=!1,Zf=null,iM={onError:function(n){Ba=!0,pc=n}};function rM(n,e,t,i,r,s,o,a,l){Ba=!1,pc=null,nM.apply(iM,arguments)}function sM(n,e,t,i,r,s,o,a,l){if(rM.apply(this,arguments),Ba){if(Ba){var u=pc;Ba=!1,pc=null}else throw Error(Me(198));mc||(mc=!0,Zf=u)}}function Hs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function L_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function y0(n){if(Hs(n)!==n)throw Error(Me(188))}function oM(n){var e=n.alternate;if(!e){if(e=Hs(n),e===null)throw Error(Me(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return y0(r),n;if(s===i)return y0(r),e;s=s.sibling}throw Error(Me(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Me(189))}}if(t.alternate!==i)throw Error(Me(190))}if(t.tag!==3)throw Error(Me(188));return t.stateNode.current===t?n:e}function I_(n){return n=oM(n),n!==null?N_(n):null}function N_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=N_(n);if(e!==null)return e;n=n.sibling}return null}var D_=li.unstable_scheduleCallback,S0=li.unstable_cancelCallback,aM=li.unstable_shouldYield,lM=li.unstable_requestPaint,Gt=li.unstable_now,uM=li.unstable_getCurrentPriorityLevel,Up=li.unstable_ImmediatePriority,U_=li.unstable_UserBlockingPriority,gc=li.unstable_NormalPriority,cM=li.unstable_LowPriority,F_=li.unstable_IdlePriority,Jc=null,ji=null;function hM(n){if(ji&&typeof ji.onCommitFiberRoot=="function")try{ji.onCommitFiberRoot(Jc,n,void 0,(n.current.flags&128)===128)}catch{}}var Oi=Math.clz32?Math.clz32:pM,fM=Math.log,dM=Math.LN2;function pM(n){return n>>>=0,n===0?32:31-(fM(n)/dM|0)|0}var Hl=64,Vl=4194304;function Ca(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function vc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ca(a):(s&=o,s!==0&&(i=Ca(s)))}else o=t&~r,o!==0?i=Ca(o):s!==0&&(i=Ca(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Oi(e),r=1<<t,i|=n[t],e&=~r;return i}function mM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Oi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=mM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Jf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function O_(){var n=Hl;return Hl<<=1,!(Hl&4194240)&&(Hl=64),n}function Eh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ll(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Oi(e),n[e]=t}function vM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Oi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Fp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Oi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var _t=0;function k_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var B_,Op,z_,G_,H_,Qf=!1,Wl=[],jr=null,es=null,ts=null,il=new Map,rl=new Map,Yr=[],_M="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function M0(n,e){switch(n){case"focusin":case"focusout":jr=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":il.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":rl.delete(e.pointerId)}}function ia(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Nl(e),e!==null&&Op(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function xM(n,e,t,i,r){switch(e){case"focusin":return jr=ia(jr,n,e,t,i,r),!0;case"dragenter":return es=ia(es,n,e,t,i,r),!0;case"mouseover":return ts=ia(ts,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return il.set(s,ia(il.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,rl.set(s,ia(rl.get(s)||null,n,e,t,i,r)),!0}return!1}function V_(n){var e=Ts(n.target);if(e!==null){var t=Hs(e);if(t!==null){if(e=t.tag,e===13){if(e=L_(t),e!==null){n.blockedOn=e,H_(n.priority,function(){z_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function qu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=jf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);qf=i,t.target.dispatchEvent(i),qf=null}else return e=Nl(t),e!==null&&Op(e),n.blockedOn=t,!1;e.shift()}return!0}function w0(n,e,t){qu(n)&&t.delete(e)}function yM(){Qf=!1,jr!==null&&qu(jr)&&(jr=null),es!==null&&qu(es)&&(es=null),ts!==null&&qu(ts)&&(ts=null),il.forEach(w0),rl.forEach(w0)}function ra(n,e){n.blockedOn===e&&(n.blockedOn=null,Qf||(Qf=!0,li.unstable_scheduleCallback(li.unstable_NormalPriority,yM)))}function sl(n){function e(r){return ra(r,n)}if(0<Wl.length){ra(Wl[0],n);for(var t=1;t<Wl.length;t++){var i=Wl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(jr!==null&&ra(jr,n),es!==null&&ra(es,n),ts!==null&&ra(ts,n),il.forEach(e),rl.forEach(e),t=0;t<Yr.length;t++)i=Yr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Yr.length&&(t=Yr[0],t.blockedOn===null);)V_(t),t.blockedOn===null&&Yr.shift()}var bo=Lr.ReactCurrentBatchConfig,_c=!0;function SM(n,e,t,i){var r=_t,s=bo.transition;bo.transition=null;try{_t=1,kp(n,e,t,i)}finally{_t=r,bo.transition=s}}function MM(n,e,t,i){var r=_t,s=bo.transition;bo.transition=null;try{_t=4,kp(n,e,t,i)}finally{_t=r,bo.transition=s}}function kp(n,e,t,i){if(_c){var r=jf(n,e,t,i);if(r===null)Dh(n,e,i,xc,t),M0(n,i);else if(xM(r,n,e,t,i))i.stopPropagation();else if(M0(n,i),e&4&&-1<_M.indexOf(n)){for(;r!==null;){var s=Nl(r);if(s!==null&&B_(s),s=jf(n,e,t,i),s===null&&Dh(n,e,i,xc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Dh(n,e,i,null,t)}}var xc=null;function jf(n,e,t,i){if(xc=null,n=Dp(i),n=Ts(n),n!==null)if(e=Hs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=L_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return xc=n,null}function W_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uM()){case Up:return 1;case U_:return 4;case gc:case cM:return 16;case F_:return 536870912;default:return 16}default:return 16}}var Kr=null,Bp=null,$u=null;function X_(){if($u)return $u;var n,e=Bp,t=e.length,i,r="value"in Kr?Kr.value:Kr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return $u=r.slice(n,1<i?1-i:void 0)}function Ku(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Xl(){return!0}function E0(){return!1}function ci(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xl:E0,this.isPropagationStopped=E0,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Xl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Xl)},persist:function(){},isPersistent:Xl}),e}var Ko={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zp=ci(Ko),Il=Ft({},Ko,{view:0,detail:0}),wM=ci(Il),Th,Ah,sa,Qc=Ft({},Il,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==sa&&(sa&&n.type==="mousemove"?(Th=n.screenX-sa.screenX,Ah=n.screenY-sa.screenY):Ah=Th=0,sa=n),Th)},movementY:function(n){return"movementY"in n?n.movementY:Ah}}),T0=ci(Qc),EM=Ft({},Qc,{dataTransfer:0}),TM=ci(EM),AM=Ft({},Il,{relatedTarget:0}),bh=ci(AM),bM=Ft({},Ko,{animationName:0,elapsedTime:0,pseudoElement:0}),RM=ci(bM),CM=Ft({},Ko,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),PM=ci(CM),LM=Ft({},Ko,{data:0}),A0=ci(LM),IM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},DM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function UM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=DM[n])?!!e[n]:!1}function Gp(){return UM}var FM=Ft({},Il,{key:function(n){if(n.key){var e=IM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ku(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?NM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gp,charCode:function(n){return n.type==="keypress"?Ku(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ku(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),OM=ci(FM),kM=Ft({},Qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),b0=ci(kM),BM=Ft({},Il,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gp}),zM=ci(BM),GM=Ft({},Ko,{propertyName:0,elapsedTime:0,pseudoElement:0}),HM=ci(GM),VM=Ft({},Qc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),WM=ci(VM),XM=[9,13,27,32],Hp=br&&"CompositionEvent"in window,za=null;br&&"documentMode"in document&&(za=document.documentMode);var YM=br&&"TextEvent"in window&&!za,Y_=br&&(!Hp||za&&8<za&&11>=za),R0=" ",C0=!1;function q_(n,e){switch(n){case"keyup":return XM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var fo=!1;function qM(n,e){switch(n){case"compositionend":return $_(e);case"keypress":return e.which!==32?null:(C0=!0,R0);case"textInput":return n=e.data,n===R0&&C0?null:n;default:return null}}function $M(n,e){if(fo)return n==="compositionend"||!Hp&&q_(n,e)?(n=X_(),$u=Bp=Kr=null,fo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Y_&&e.locale!=="ko"?null:e.data;default:return null}}var KM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function P0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!KM[n.type]:e==="textarea"}function K_(n,e,t,i){A_(i),e=yc(e,"onChange"),0<e.length&&(t=new zp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ga=null,ol=null;function ZM(n){ox(n,0)}function jc(n){var e=go(n);if(x_(e))return n}function JM(n,e){if(n==="change")return e}var Z_=!1;if(br){var Rh;if(br){var Ch="oninput"in document;if(!Ch){var L0=document.createElement("div");L0.setAttribute("oninput","return;"),Ch=typeof L0.oninput=="function"}Rh=Ch}else Rh=!1;Z_=Rh&&(!document.documentMode||9<document.documentMode)}function I0(){Ga&&(Ga.detachEvent("onpropertychange",J_),ol=Ga=null)}function J_(n){if(n.propertyName==="value"&&jc(ol)){var e=[];K_(e,ol,n,Dp(n)),P_(ZM,e)}}function QM(n,e,t){n==="focusin"?(I0(),Ga=e,ol=t,Ga.attachEvent("onpropertychange",J_)):n==="focusout"&&I0()}function jM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return jc(ol)}function e1(n,e){if(n==="click")return jc(e)}function t1(n,e){if(n==="input"||n==="change")return jc(e)}function n1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Bi=typeof Object.is=="function"?Object.is:n1;function al(n,e){if(Bi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Uf.call(e,r)||!Bi(n[r],e[r]))return!1}return!0}function N0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function D0(n,e){var t=N0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=N0(t)}}function Q_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Q_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function j_(){for(var n=window,e=dc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=dc(n.document)}return e}function Vp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function i1(n){var e=j_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Q_(t.ownerDocument.documentElement,t)){if(i!==null&&Vp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=D0(t,s);var o=D0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var r1=br&&"documentMode"in document&&11>=document.documentMode,po=null,ed=null,Ha=null,td=!1;function U0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;td||po==null||po!==dc(i)||(i=po,"selectionStart"in i&&Vp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ha&&al(Ha,i)||(Ha=i,i=yc(ed,"onSelect"),0<i.length&&(e=new zp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=po)))}function Yl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var mo={animationend:Yl("Animation","AnimationEnd"),animationiteration:Yl("Animation","AnimationIteration"),animationstart:Yl("Animation","AnimationStart"),transitionend:Yl("Transition","TransitionEnd")},Ph={},ex={};br&&(ex=document.createElement("div").style,"AnimationEvent"in window||(delete mo.animationend.animation,delete mo.animationiteration.animation,delete mo.animationstart.animation),"TransitionEvent"in window||delete mo.transitionend.transition);function eh(n){if(Ph[n])return Ph[n];if(!mo[n])return n;var e=mo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in ex)return Ph[n]=e[t];return n}var tx=eh("animationend"),nx=eh("animationiteration"),ix=eh("animationstart"),rx=eh("transitionend"),sx=new Map,F0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hs(n,e){sx.set(n,e),Gs(e,[n])}for(var Lh=0;Lh<F0.length;Lh++){var Ih=F0[Lh],s1=Ih.toLowerCase(),o1=Ih[0].toUpperCase()+Ih.slice(1);hs(s1,"on"+o1)}hs(tx,"onAnimationEnd");hs(nx,"onAnimationIteration");hs(ix,"onAnimationStart");hs("dblclick","onDoubleClick");hs("focusin","onFocus");hs("focusout","onBlur");hs(rx,"onTransitionEnd");Io("onMouseEnter",["mouseout","mouseover"]);Io("onMouseLeave",["mouseout","mouseover"]);Io("onPointerEnter",["pointerout","pointerover"]);Io("onPointerLeave",["pointerout","pointerover"]);Gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),a1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pa));function O0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,sM(i,e,void 0,n),n.currentTarget=null}function ox(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;O0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;O0(r,a,u),s=l}}}if(mc)throw n=Zf,mc=!1,Zf=null,n}function At(n,e){var t=e[od];t===void 0&&(t=e[od]=new Set);var i=n+"__bubble";t.has(i)||(ax(e,n,2,!1),t.add(i))}function Nh(n,e,t){var i=0;e&&(i|=4),ax(t,n,i,e)}var ql="_reactListening"+Math.random().toString(36).slice(2);function ll(n){if(!n[ql]){n[ql]=!0,p_.forEach(function(t){t!=="selectionchange"&&(a1.has(t)||Nh(t,!1,n),Nh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ql]||(e[ql]=!0,Nh("selectionchange",!1,e))}}function ax(n,e,t,i){switch(W_(e)){case 1:var r=SM;break;case 4:r=MM;break;default:r=kp}t=r.bind(null,e,t,n),r=void 0,!Kf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Dh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ts(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}P_(function(){var u=s,c=Dp(t),h=[];e:{var f=sx.get(n);if(f!==void 0){var p=zp,m=n;switch(n){case"keypress":if(Ku(t)===0)break e;case"keydown":case"keyup":p=OM;break;case"focusin":m="focus",p=bh;break;case"focusout":m="blur",p=bh;break;case"beforeblur":case"afterblur":p=bh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=T0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=TM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=zM;break;case tx:case nx:case ix:p=RM;break;case rx:p=HM;break;case"scroll":p=wM;break;case"wheel":p=WM;break;case"copy":case"cut":case"paste":p=PM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=b0}var x=(e&4)!==0,v=!x&&n==="scroll",d=x?f!==null?f+"Capture":null:f;x=[];for(var g=u,y;g!==null;){y=g;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,d!==null&&(S=nl(g,d),S!=null&&x.push(ul(g,S,y)))),v)break;g=g.return}0<x.length&&(f=new p(f,m,null,t,c),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==qf&&(m=t.relatedTarget||t.fromElement)&&(Ts(m)||m[Rr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?Ts(m):null,m!==null&&(v=Hs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(x=T0,S="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(x=b0,S="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?f:go(p),y=m==null?f:go(m),f=new x(S,g+"leave",p,t,c),f.target=v,f.relatedTarget=y,S=null,Ts(c)===u&&(x=new x(d,g+"enter",m,t,c),x.target=y,x.relatedTarget=v,S=x),v=S,p&&m)t:{for(x=p,d=m,g=0,y=x;y;y=Ws(y))g++;for(y=0,S=d;S;S=Ws(S))y++;for(;0<g-y;)x=Ws(x),g--;for(;0<y-g;)d=Ws(d),y--;for(;g--;){if(x===d||d!==null&&x===d.alternate)break t;x=Ws(x),d=Ws(d)}x=null}else x=null;p!==null&&k0(h,f,p,x,!1),m!==null&&v!==null&&k0(h,v,m,x,!0)}}e:{if(f=u?go(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var b=JM;else if(P0(f))if(Z_)b=t1;else{b=jM;var A=QM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(b=e1);if(b&&(b=b(n,u))){K_(h,b,t,c);break e}A&&A(n,f,u),n==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&Hf(f,"number",f.value)}switch(A=u?go(u):window,n){case"focusin":(P0(A)||A.contentEditable==="true")&&(po=A,ed=u,Ha=null);break;case"focusout":Ha=ed=po=null;break;case"mousedown":td=!0;break;case"contextmenu":case"mouseup":case"dragend":td=!1,U0(h,t,c);break;case"selectionchange":if(r1)break;case"keydown":case"keyup":U0(h,t,c)}var _;if(Hp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else fo?q_(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(Y_&&t.locale!=="ko"&&(fo||w!=="onCompositionStart"?w==="onCompositionEnd"&&fo&&(_=X_()):(Kr=c,Bp="value"in Kr?Kr.value:Kr.textContent,fo=!0)),A=yc(u,w),0<A.length&&(w=new A0(w,n,null,t,c),h.push({event:w,listeners:A}),_?w.data=_:(_=$_(t),_!==null&&(w.data=_)))),(_=YM?qM(n,t):$M(n,t))&&(u=yc(u,"onBeforeInput"),0<u.length&&(c=new A0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}ox(h,e)})}function ul(n,e,t){return{instance:n,listener:e,currentTarget:t}}function yc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=nl(n,t),s!=null&&i.unshift(ul(n,s,r)),s=nl(n,e),s!=null&&i.push(ul(n,s,r))),n=n.return}return i}function Ws(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function k0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=nl(t,s),l!=null&&o.unshift(ul(t,l,a))):r||(l=nl(t,s),l!=null&&o.push(ul(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var l1=/\r\n?/g,u1=/\u0000|\uFFFD/g;function B0(n){return(typeof n=="string"?n:""+n).replace(l1,`
`).replace(u1,"")}function $l(n,e,t){if(e=B0(e),B0(n)!==e&&t)throw Error(Me(425))}function Sc(){}var nd=null,id=null;function rd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var sd=typeof setTimeout=="function"?setTimeout:void 0,c1=typeof clearTimeout=="function"?clearTimeout:void 0,z0=typeof Promise=="function"?Promise:void 0,h1=typeof queueMicrotask=="function"?queueMicrotask:typeof z0<"u"?function(n){return z0.resolve(null).then(n).catch(f1)}:sd;function f1(n){setTimeout(function(){throw n})}function Uh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),sl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);sl(e)}function ns(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function G0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Zo=Math.random().toString(36).slice(2),Zi="__reactFiber$"+Zo,cl="__reactProps$"+Zo,Rr="__reactContainer$"+Zo,od="__reactEvents$"+Zo,d1="__reactListeners$"+Zo,p1="__reactHandles$"+Zo;function Ts(n){var e=n[Zi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Rr]||t[Zi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=G0(n);n!==null;){if(t=n[Zi])return t;n=G0(n)}return e}n=t,t=n.parentNode}return null}function Nl(n){return n=n[Zi]||n[Rr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function go(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Me(33))}function th(n){return n[cl]||null}var ad=[],vo=-1;function fs(n){return{current:n}}function bt(n){0>vo||(n.current=ad[vo],ad[vo]=null,vo--)}function Et(n,e){vo++,ad[vo]=n.current,n.current=e}var us={},bn=fs(us),Wn=fs(!1),Ns=us;function No(n,e){var t=n.type.contextTypes;if(!t)return us;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(n){return n=n.childContextTypes,n!=null}function Mc(){bt(Wn),bt(bn)}function H0(n,e,t){if(bn.current!==us)throw Error(Me(168));Et(bn,e),Et(Wn,t)}function lx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,QS(n)||"Unknown",r));return Ft({},t,i)}function wc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||us,Ns=bn.current,Et(bn,n),Et(Wn,Wn.current),!0}function V0(n,e,t){var i=n.stateNode;if(!i)throw Error(Me(169));t?(n=lx(n,e,Ns),i.__reactInternalMemoizedMergedChildContext=n,bt(Wn),bt(bn),Et(bn,n)):bt(Wn),Et(Wn,t)}var gr=null,nh=!1,Fh=!1;function ux(n){gr===null?gr=[n]:gr.push(n)}function m1(n){nh=!0,ux(n)}function ds(){if(!Fh&&gr!==null){Fh=!0;var n=0,e=_t;try{var t=gr;for(_t=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}gr=null,nh=!1}catch(r){throw gr!==null&&(gr=gr.slice(n+1)),D_(Up,ds),r}finally{_t=e,Fh=!1}}return null}var _o=[],xo=0,Ec=null,Tc=0,pi=[],mi=0,Ds=null,xr=1,yr="";function Ms(n,e){_o[xo++]=Tc,_o[xo++]=Ec,Ec=n,Tc=e}function cx(n,e,t){pi[mi++]=xr,pi[mi++]=yr,pi[mi++]=Ds,Ds=n;var i=xr;n=yr;var r=32-Oi(i)-1;i&=~(1<<r),t+=1;var s=32-Oi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,xr=1<<32-Oi(e)+r|t<<r|i,yr=s+n}else xr=1<<s|t<<r|i,yr=n}function Wp(n){n.return!==null&&(Ms(n,1),cx(n,1,0))}function Xp(n){for(;n===Ec;)Ec=_o[--xo],_o[xo]=null,Tc=_o[--xo],_o[xo]=null;for(;n===Ds;)Ds=pi[--mi],pi[mi]=null,yr=pi[--mi],pi[mi]=null,xr=pi[--mi],pi[mi]=null}var ai=null,oi=null,Pt=!1,Ni=null;function hx(n,e){var t=vi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function W0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ai=n,oi=ns(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ai=n,oi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ds!==null?{id:xr,overflow:yr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=vi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ai=n,oi=null,!0):!1;default:return!1}}function ld(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ud(n){if(Pt){var e=oi;if(e){var t=e;if(!W0(n,e)){if(ld(n))throw Error(Me(418));e=ns(t.nextSibling);var i=ai;e&&W0(n,e)?hx(i,t):(n.flags=n.flags&-4097|2,Pt=!1,ai=n)}}else{if(ld(n))throw Error(Me(418));n.flags=n.flags&-4097|2,Pt=!1,ai=n}}}function X0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ai=n}function Kl(n){if(n!==ai)return!1;if(!Pt)return X0(n),Pt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!rd(n.type,n.memoizedProps)),e&&(e=oi)){if(ld(n))throw fx(),Error(Me(418));for(;e;)hx(n,e),e=ns(e.nextSibling)}if(X0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Me(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){oi=ns(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}oi=null}}else oi=ai?ns(n.stateNode.nextSibling):null;return!0}function fx(){for(var n=oi;n;)n=ns(n.nextSibling)}function Do(){oi=ai=null,Pt=!1}function Yp(n){Ni===null?Ni=[n]:Ni.push(n)}var g1=Lr.ReactCurrentBatchConfig;function oa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Me(309));var i=t.stateNode}if(!i)throw Error(Me(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Me(284));if(!t._owner)throw Error(Me(290,n))}return n}function Zl(n,e){throw n=Object.prototype.toString.call(e),Error(Me(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Y0(n){var e=n._init;return e(n._payload)}function dx(n){function e(d,g){if(n){var y=d.deletions;y===null?(d.deletions=[g],d.flags|=16):y.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=os(d,g),d.index=0,d.sibling=null,d}function s(d,g,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<g?(d.flags|=2,g):y):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,g,y,S){return g===null||g.tag!==6?(g=Vh(y,d.mode,S),g.return=d,g):(g=r(g,y),g.return=d,g)}function l(d,g,y,S){var b=y.type;return b===ho?c(d,g,y.props.children,S,y.key):g!==null&&(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Hr&&Y0(b)===g.type)?(S=r(g,y.props),S.ref=oa(d,g,y),S.return=d,S):(S=nc(y.type,y.key,y.props,null,d.mode,S),S.ref=oa(d,g,y),S.return=d,S)}function u(d,g,y,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=Wh(y,d.mode,S),g.return=d,g):(g=r(g,y.children||[]),g.return=d,g)}function c(d,g,y,S,b){return g===null||g.tag!==7?(g=Ps(y,d.mode,S,b),g.return=d,g):(g=r(g,y),g.return=d,g)}function h(d,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Vh(""+g,d.mode,y),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Bl:return y=nc(g.type,g.key,g.props,null,d.mode,y),y.ref=oa(d,null,g),y.return=d,y;case co:return g=Wh(g,d.mode,y),g.return=d,g;case Hr:var S=g._init;return h(d,S(g._payload),y)}if(Ra(g)||ta(g))return g=Ps(g,d.mode,y,null),g.return=d,g;Zl(d,g)}return null}function f(d,g,y,S){var b=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return b!==null?null:a(d,g,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Bl:return y.key===b?l(d,g,y,S):null;case co:return y.key===b?u(d,g,y,S):null;case Hr:return b=y._init,f(d,g,b(y._payload),S)}if(Ra(y)||ta(y))return b!==null?null:c(d,g,y,S,null);Zl(d,y)}return null}function p(d,g,y,S,b){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(y)||null,a(g,d,""+S,b);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Bl:return d=d.get(S.key===null?y:S.key)||null,l(g,d,S,b);case co:return d=d.get(S.key===null?y:S.key)||null,u(g,d,S,b);case Hr:var A=S._init;return p(d,g,y,A(S._payload),b)}if(Ra(S)||ta(S))return d=d.get(y)||null,c(g,d,S,b,null);Zl(g,S)}return null}function m(d,g,y,S){for(var b=null,A=null,_=g,w=g=0,D=null;_!==null&&w<y.length;w++){_.index>w?(D=_,_=null):D=_.sibling;var P=f(d,_,y[w],S);if(P===null){_===null&&(_=D);break}n&&_&&P.alternate===null&&e(d,_),g=s(P,g,w),A===null?b=P:A.sibling=P,A=P,_=D}if(w===y.length)return t(d,_),Pt&&Ms(d,w),b;if(_===null){for(;w<y.length;w++)_=h(d,y[w],S),_!==null&&(g=s(_,g,w),A===null?b=_:A.sibling=_,A=_);return Pt&&Ms(d,w),b}for(_=i(d,_);w<y.length;w++)D=p(_,d,w,y[w],S),D!==null&&(n&&D.alternate!==null&&_.delete(D.key===null?w:D.key),g=s(D,g,w),A===null?b=D:A.sibling=D,A=D);return n&&_.forEach(function(R){return e(d,R)}),Pt&&Ms(d,w),b}function x(d,g,y,S){var b=ta(y);if(typeof b!="function")throw Error(Me(150));if(y=b.call(y),y==null)throw Error(Me(151));for(var A=b=null,_=g,w=g=0,D=null,P=y.next();_!==null&&!P.done;w++,P=y.next()){_.index>w?(D=_,_=null):D=_.sibling;var R=f(d,_,P.value,S);if(R===null){_===null&&(_=D);break}n&&_&&R.alternate===null&&e(d,_),g=s(R,g,w),A===null?b=R:A.sibling=R,A=R,_=D}if(P.done)return t(d,_),Pt&&Ms(d,w),b;if(_===null){for(;!P.done;w++,P=y.next())P=h(d,P.value,S),P!==null&&(g=s(P,g,w),A===null?b=P:A.sibling=P,A=P);return Pt&&Ms(d,w),b}for(_=i(d,_);!P.done;w++,P=y.next())P=p(_,d,w,P.value,S),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?w:P.key),g=s(P,g,w),A===null?b=P:A.sibling=P,A=P);return n&&_.forEach(function(L){return e(d,L)}),Pt&&Ms(d,w),b}function v(d,g,y,S){if(typeof y=="object"&&y!==null&&y.type===ho&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Bl:e:{for(var b=y.key,A=g;A!==null;){if(A.key===b){if(b=y.type,b===ho){if(A.tag===7){t(d,A.sibling),g=r(A,y.props.children),g.return=d,d=g;break e}}else if(A.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Hr&&Y0(b)===A.type){t(d,A.sibling),g=r(A,y.props),g.ref=oa(d,A,y),g.return=d,d=g;break e}t(d,A);break}else e(d,A);A=A.sibling}y.type===ho?(g=Ps(y.props.children,d.mode,S,y.key),g.return=d,d=g):(S=nc(y.type,y.key,y.props,null,d.mode,S),S.ref=oa(d,g,y),S.return=d,d=S)}return o(d);case co:e:{for(A=y.key;g!==null;){if(g.key===A)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(d,g.sibling),g=r(g,y.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=Wh(y,d.mode,S),g.return=d,d=g}return o(d);case Hr:return A=y._init,v(d,g,A(y._payload),S)}if(Ra(y))return m(d,g,y,S);if(ta(y))return x(d,g,y,S);Zl(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,y),g.return=d,d=g):(t(d,g),g=Vh(y,d.mode,S),g.return=d,d=g),o(d)):t(d,g)}return v}var Uo=dx(!0),px=dx(!1),Ac=fs(null),bc=null,yo=null,qp=null;function $p(){qp=yo=bc=null}function Kp(n){var e=Ac.current;bt(Ac),n._currentValue=e}function cd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ro(n,e){bc=n,qp=yo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Hn=!0),n.firstContext=null)}function yi(n){var e=n._currentValue;if(qp!==n)if(n={context:n,memoizedValue:e,next:null},yo===null){if(bc===null)throw Error(Me(308));yo=n,bc.dependencies={lanes:0,firstContext:n}}else yo=yo.next=n;return e}var As=null;function Zp(n){As===null?As=[n]:As.push(n)}function mx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Zp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Cr(n,i)}function Cr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Vr=!1;function Jp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Er(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function is(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Cr(n,t)}return r=i.interleaved,r===null?(e.next=e,Zp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Cr(n,t)}function Zu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Fp(n,t)}}function q0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Rc(n,e,t,i){var r=n.updateQueue;Vr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(f=e,p=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=Ft({},h,f);break e;case 2:Vr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Fs|=o,n.lanes=o,n.memoizedState=h}}function $0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var Dl={},er=fs(Dl),hl=fs(Dl),fl=fs(Dl);function bs(n){if(n===Dl)throw Error(Me(174));return n}function Qp(n,e){switch(Et(fl,e),Et(hl,n),Et(er,Dl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Wf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Wf(e,n)}bt(er),Et(er,e)}function Fo(){bt(er),bt(hl),bt(fl)}function vx(n){bs(fl.current);var e=bs(er.current),t=Wf(e,n.type);e!==t&&(Et(hl,n),Et(er,t))}function jp(n){hl.current===n&&(bt(er),bt(hl))}var It=fs(0);function Cc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Oh=[];function em(){for(var n=0;n<Oh.length;n++)Oh[n]._workInProgressVersionPrimary=null;Oh.length=0}var Ju=Lr.ReactCurrentDispatcher,kh=Lr.ReactCurrentBatchConfig,Us=0,Ut=null,Kt=null,rn=null,Pc=!1,Va=!1,dl=0,v1=0;function xn(){throw Error(Me(321))}function tm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Bi(n[t],e[t]))return!1;return!0}function nm(n,e,t,i,r,s){if(Us=s,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ju.current=n===null||n.memoizedState===null?S1:M1,n=t(i,r),Va){s=0;do{if(Va=!1,dl=0,25<=s)throw Error(Me(301));s+=1,rn=Kt=null,e.updateQueue=null,Ju.current=w1,n=t(i,r)}while(Va)}if(Ju.current=Lc,e=Kt!==null&&Kt.next!==null,Us=0,rn=Kt=Ut=null,Pc=!1,e)throw Error(Me(300));return n}function im(){var n=dl!==0;return dl=0,n}function Yi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ut.memoizedState=rn=n:rn=rn.next=n,rn}function Si(){if(Kt===null){var n=Ut.alternate;n=n!==null?n.memoizedState:null}else n=Kt.next;var e=rn===null?Ut.memoizedState:rn.next;if(e!==null)rn=e,Kt=n;else{if(n===null)throw Error(Me(310));Kt=n,n={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},rn===null?Ut.memoizedState=rn=n:rn=rn.next=n}return rn}function pl(n,e){return typeof e=="function"?e(n):e}function Bh(n){var e=Si(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=Kt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Us&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ut.lanes|=c,Fs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Bi(i,e.memoizedState)||(Hn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ut.lanes|=s,Fs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function zh(n){var e=Si(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Bi(s,e.memoizedState)||(Hn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function _x(){}function xx(n,e){var t=Ut,i=Si(),r=e(),s=!Bi(i.memoizedState,r);if(s&&(i.memoizedState=r,Hn=!0),i=i.queue,rm(Mx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(t.flags|=2048,ml(9,Sx.bind(null,t,i,r,e),void 0,null),an===null)throw Error(Me(349));Us&30||yx(t,e,r)}return r}function yx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Sx(n,e,t,i){e.value=t,e.getSnapshot=i,wx(e)&&Ex(n)}function Mx(n,e,t){return t(function(){wx(e)&&Ex(n)})}function wx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Bi(n,t)}catch{return!0}}function Ex(n){var e=Cr(n,1);e!==null&&ki(e,n,1,-1)}function K0(n){var e=Yi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:pl,lastRenderedState:n},e.queue=n,n=n.dispatch=y1.bind(null,Ut,n),[e.memoizedState,n]}function ml(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Tx(){return Si().memoizedState}function Qu(n,e,t,i){var r=Yi();Ut.flags|=n,r.memoizedState=ml(1|e,t,void 0,i===void 0?null:i)}function ih(n,e,t,i){var r=Si();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var o=Kt.memoizedState;if(s=o.destroy,i!==null&&tm(i,o.deps)){r.memoizedState=ml(e,t,s,i);return}}Ut.flags|=n,r.memoizedState=ml(1|e,t,s,i)}function Z0(n,e){return Qu(8390656,8,n,e)}function rm(n,e){return ih(2048,8,n,e)}function Ax(n,e){return ih(4,2,n,e)}function bx(n,e){return ih(4,4,n,e)}function Rx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Cx(n,e,t){return t=t!=null?t.concat([n]):null,ih(4,4,Rx.bind(null,e,n),t)}function sm(){}function Px(n,e){var t=Si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&tm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Lx(n,e){var t=Si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&tm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Ix(n,e,t){return Us&21?(Bi(t,e)||(t=O_(),Ut.lanes|=t,Fs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=t)}function _1(n,e){var t=_t;_t=t!==0&&4>t?t:4,n(!0);var i=kh.transition;kh.transition={};try{n(!1),e()}finally{_t=t,kh.transition=i}}function Nx(){return Si().memoizedState}function x1(n,e,t){var i=ss(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Dx(n))Ux(e,t);else if(t=mx(n,e,t,i),t!==null){var r=Un();ki(t,n,i,r),Fx(t,e,i)}}function y1(n,e,t){var i=ss(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Dx(n))Ux(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Bi(a,o)){var l=e.interleaved;l===null?(r.next=r,Zp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=mx(n,e,r,i),t!==null&&(r=Un(),ki(t,n,i,r),Fx(t,e,i))}}function Dx(n){var e=n.alternate;return n===Ut||e!==null&&e===Ut}function Ux(n,e){Va=Pc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Fx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Fp(n,t)}}var Lc={readContext:yi,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},S1={readContext:yi,useCallback:function(n,e){return Yi().memoizedState=[n,e===void 0?null:e],n},useContext:yi,useEffect:Z0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Qu(4194308,4,Rx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Qu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Qu(4,2,n,e)},useMemo:function(n,e){var t=Yi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Yi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=x1.bind(null,Ut,n),[i.memoizedState,n]},useRef:function(n){var e=Yi();return n={current:n},e.memoizedState=n},useState:K0,useDebugValue:sm,useDeferredValue:function(n){return Yi().memoizedState=n},useTransition:function(){var n=K0(!1),e=n[0];return n=_1.bind(null,n[1]),Yi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ut,r=Yi();if(Pt){if(t===void 0)throw Error(Me(407));t=t()}else{if(t=e(),an===null)throw Error(Me(349));Us&30||yx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Z0(Mx.bind(null,i,s,n),[n]),i.flags|=2048,ml(9,Sx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Yi(),e=an.identifierPrefix;if(Pt){var t=yr,i=xr;t=(i&~(1<<32-Oi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=dl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=v1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},M1={readContext:yi,useCallback:Px,useContext:yi,useEffect:rm,useImperativeHandle:Cx,useInsertionEffect:Ax,useLayoutEffect:bx,useMemo:Lx,useReducer:Bh,useRef:Tx,useState:function(){return Bh(pl)},useDebugValue:sm,useDeferredValue:function(n){var e=Si();return Ix(e,Kt.memoizedState,n)},useTransition:function(){var n=Bh(pl)[0],e=Si().memoizedState;return[n,e]},useMutableSource:_x,useSyncExternalStore:xx,useId:Nx,unstable_isNewReconciler:!1},w1={readContext:yi,useCallback:Px,useContext:yi,useEffect:rm,useImperativeHandle:Cx,useInsertionEffect:Ax,useLayoutEffect:bx,useMemo:Lx,useReducer:zh,useRef:Tx,useState:function(){return zh(pl)},useDebugValue:sm,useDeferredValue:function(n){var e=Si();return Kt===null?e.memoizedState=n:Ix(e,Kt.memoizedState,n)},useTransition:function(){var n=zh(pl)[0],e=Si().memoizedState;return[n,e]},useMutableSource:_x,useSyncExternalStore:xx,useId:Nx,unstable_isNewReconciler:!1};function Li(n,e){if(n&&n.defaultProps){e=Ft({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function hd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ft({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var rh={isMounted:function(n){return(n=n._reactInternals)?Hs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Un(),r=ss(n),s=Er(i,r);s.payload=e,t!=null&&(s.callback=t),e=is(n,s,r),e!==null&&(ki(e,n,r,i),Zu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Un(),r=ss(n),s=Er(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=is(n,s,r),e!==null&&(ki(e,n,r,i),Zu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Un(),i=ss(n),r=Er(t,i);r.tag=2,e!=null&&(r.callback=e),e=is(n,r,i),e!==null&&(ki(e,n,i,t),Zu(e,n,i))}};function J0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!al(t,i)||!al(r,s):!0}function Ox(n,e,t){var i=!1,r=us,s=e.contextType;return typeof s=="object"&&s!==null?s=yi(s):(r=Xn(e)?Ns:bn.current,i=e.contextTypes,s=(i=i!=null)?No(n,r):us),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=rh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Q0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&rh.enqueueReplaceState(e,e.state,null)}function fd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Jp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=yi(s):(s=Xn(e)?Ns:bn.current,r.context=No(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(hd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&rh.enqueueReplaceState(r,r.state,null),Rc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Oo(n,e){try{var t="",i=e;do t+=JS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Gh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function dd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var E1=typeof WeakMap=="function"?WeakMap:Map;function kx(n,e,t){t=Er(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Nc||(Nc=!0,wd=i),dd(n,e)},t}function Bx(n,e,t){t=Er(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){dd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){dd(n,e),typeof i!="function"&&(rs===null?rs=new Set([this]):rs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function j0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new E1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=k1.bind(null,n,e,t),e.then(n,n))}function eg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function tg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Er(-1,1),e.tag=2,is(t,e,1))),t.lanes|=1),n)}var T1=Lr.ReactCurrentOwner,Hn=!1;function Dn(n,e,t,i){e.child=n===null?px(e,null,t,i):Uo(e,n.child,t,i)}function ng(n,e,t,i,r){t=t.render;var s=e.ref;return Ro(e,r),i=nm(n,e,t,i,s,r),t=im(),n!==null&&!Hn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Pr(n,e,r)):(Pt&&t&&Wp(e),e.flags|=1,Dn(n,e,i,r),e.child)}function ig(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!dm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,zx(n,e,s,i,r)):(n=nc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:al,t(o,i)&&n.ref===e.ref)return Pr(n,e,r)}return e.flags|=1,n=os(s,i),n.ref=e.ref,n.return=e,e.child=n}function zx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(al(s,i)&&n.ref===e.ref)if(Hn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Hn=!0);else return e.lanes=n.lanes,Pr(n,e,r)}return pd(n,e,t,i,r)}function Gx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(Mo,Qn),Qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Et(Mo,Qn),Qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Et(Mo,Qn),Qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Et(Mo,Qn),Qn|=i;return Dn(n,e,r,t),e.child}function Hx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function pd(n,e,t,i,r){var s=Xn(t)?Ns:bn.current;return s=No(e,s),Ro(e,r),t=nm(n,e,t,i,s,r),i=im(),n!==null&&!Hn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Pr(n,e,r)):(Pt&&i&&Wp(e),e.flags|=1,Dn(n,e,t,r),e.child)}function rg(n,e,t,i,r){if(Xn(t)){var s=!0;wc(e)}else s=!1;if(Ro(e,r),e.stateNode===null)ju(n,e),Ox(e,t,i),fd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=yi(u):(u=Xn(t)?Ns:bn.current,u=No(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Q0(e,o,i,u),Vr=!1;var f=e.memoizedState;o.state=f,Rc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Wn.current||Vr?(typeof c=="function"&&(hd(e,t,c,i),l=e.memoizedState),(a=Vr||J0(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,gx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Li(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=yi(l):(l=Xn(t)?Ns:bn.current,l=No(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&Q0(e,o,i,l),Vr=!1,f=e.memoizedState,o.state=f,Rc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Wn.current||Vr?(typeof p=="function"&&(hd(e,t,p,i),m=e.memoizedState),(u=Vr||J0(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return md(n,e,t,i,s,r)}function md(n,e,t,i,r,s){Hx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&V0(e,t,!1),Pr(n,e,s);i=e.stateNode,T1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Uo(e,n.child,null,s),e.child=Uo(e,null,a,s)):Dn(n,e,a,s),e.memoizedState=i.state,r&&V0(e,t,!0),e.child}function Vx(n){var e=n.stateNode;e.pendingContext?H0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&H0(n,e.context,!1),Qp(n,e.containerInfo)}function sg(n,e,t,i,r){return Do(),Yp(r),e.flags|=256,Dn(n,e,t,i),e.child}var gd={dehydrated:null,treeContext:null,retryLane:0};function vd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Wx(n,e,t){var i=e.pendingProps,r=It.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Et(It,r&1),n===null)return ud(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=ah(o,i,0,null),n=Ps(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=vd(t),e.memoizedState=gd,n):om(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return A1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=os(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=os(a,s):(s=Ps(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?vd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=gd,i}return s=n.child,n=s.sibling,i=os(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function om(n,e){return e=ah({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Jl(n,e,t,i){return i!==null&&Yp(i),Uo(e,n.child,null,t),n=om(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function A1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Gh(Error(Me(422))),Jl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ah({mode:"visible",children:i.children},r,0,null),s=Ps(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Uo(e,n.child,null,o),e.child.memoizedState=vd(o),e.memoizedState=gd,s);if(!(e.mode&1))return Jl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Me(419)),i=Gh(s,i,void 0),Jl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Hn||a){if(i=an,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Cr(n,r),ki(i,n,r,-1))}return fm(),i=Gh(Error(Me(421))),Jl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=B1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,oi=ns(r.nextSibling),ai=e,Pt=!0,Ni=null,n!==null&&(pi[mi++]=xr,pi[mi++]=yr,pi[mi++]=Ds,xr=n.id,yr=n.overflow,Ds=e),e=om(e,i.children),e.flags|=4096,e)}function og(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),cd(n.return,e,t)}function Hh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Xx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Dn(n,e,i.children,t),i=It.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&og(n,t,e);else if(n.tag===19)og(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Et(It,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Cc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Hh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Cc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Hh(e,!0,t,null,s);break;case"together":Hh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ju(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Pr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Fs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Me(153));if(e.child!==null){for(n=e.child,t=os(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=os(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function b1(n,e,t){switch(e.tag){case 3:Vx(e),Do();break;case 5:vx(e);break;case 1:Xn(e.type)&&wc(e);break;case 4:Qp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(Ac,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(It,It.current&1),e.flags|=128,null):t&e.child.childLanes?Wx(n,e,t):(Et(It,It.current&1),n=Pr(n,e,t),n!==null?n.sibling:null);Et(It,It.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Xx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(It,It.current),i)break;return null;case 22:case 23:return e.lanes=0,Gx(n,e,t)}return Pr(n,e,t)}var Yx,_d,qx,$x;Yx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};_d=function(){};qx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,bs(er.current);var s=null;switch(t){case"input":r=zf(n,r),i=zf(n,i),s=[];break;case"select":r=Ft({},r,{value:void 0}),i=Ft({},i,{value:void 0}),s=[];break;case"textarea":r=Vf(n,r),i=Vf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Sc)}Xf(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(el.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(el.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&At("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};$x=function(n,e,t,i){t!==i&&(e.flags|=4)};function aa(n,e){if(!Pt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function yn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function R1(n,e,t){var i=e.pendingProps;switch(Xp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Xn(e.type)&&Mc(),yn(e),null;case 3:return i=e.stateNode,Fo(),bt(Wn),bt(bn),em(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Kl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ni!==null&&(Ad(Ni),Ni=null))),_d(n,e),yn(e),null;case 5:jp(e);var r=bs(fl.current);if(t=e.type,n!==null&&e.stateNode!=null)qx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return yn(e),null}if(n=bs(er.current),Kl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Zi]=e,i[cl]=s,n=(e.mode&1)!==0,t){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<Pa.length;r++)At(Pa[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":m0(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":v0(i,s),At("invalid",i)}Xf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&$l(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&$l(i.textContent,a,n),r=["children",""+a]):el.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&At("scroll",i)}switch(t){case"input":zl(i),g0(i,s,!0);break;case"textarea":zl(i),_0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Sc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=M_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Zi]=e,n[cl]=i,Yx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Yf(t,i),t){case"dialog":At("cancel",n),At("close",n),r=i;break;case"iframe":case"object":case"embed":At("load",n),r=i;break;case"video":case"audio":for(r=0;r<Pa.length;r++)At(Pa[r],n);r=i;break;case"source":At("error",n),r=i;break;case"img":case"image":case"link":At("error",n),At("load",n),r=i;break;case"details":At("toggle",n),r=i;break;case"input":m0(n,i),r=zf(n,i),At("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ft({},i,{value:void 0}),At("invalid",n);break;case"textarea":v0(n,i),r=Vf(n,i),At("invalid",n);break;default:r=i}Xf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?T_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&w_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&tl(n,l):typeof l=="number"&&tl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(el.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",n):l!=null&&Pp(n,s,l,o))}switch(t){case"input":zl(n),g0(n,i,!1);break;case"textarea":zl(n),_0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ls(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Eo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Eo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Sc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(n&&e.stateNode!=null)$x(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(t=bs(fl.current),bs(er.current),Kl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Zi]=e,(s=i.nodeValue!==t)&&(n=ai,n!==null))switch(n.tag){case 3:$l(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&$l(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Zi]=e,e.stateNode=i}return yn(e),null;case 13:if(bt(It),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Pt&&oi!==null&&e.mode&1&&!(e.flags&128))fx(),Do(),e.flags|=98560,s=!1;else if(s=Kl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[Zi]=e}else Do(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),s=!1}else Ni!==null&&(Ad(Ni),Ni=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||It.current&1?Jt===0&&(Jt=3):fm())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return Fo(),_d(n,e),n===null&&ll(e.stateNode.containerInfo),yn(e),null;case 10:return Kp(e.type._context),yn(e),null;case 17:return Xn(e.type)&&Mc(),yn(e),null;case 19:if(bt(It),s=e.memoizedState,s===null)return yn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)aa(s,!1);else{if(Jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Cc(n),o!==null){for(e.flags|=128,aa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Et(It,It.current&1|2),e.child}n=n.sibling}s.tail!==null&&Gt()>ko&&(e.flags|=128,i=!0,aa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Cc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),aa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Pt)return yn(e),null}else 2*Gt()-s.renderingStartTime>ko&&t!==1073741824&&(e.flags|=128,i=!0,aa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,t=It.current,Et(It,i?t&1|2:t&1),e):(yn(e),null);case 22:case 23:return hm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Qn&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function C1(n,e){switch(Xp(e),e.tag){case 1:return Xn(e.type)&&Mc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Fo(),bt(Wn),bt(bn),em(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return jp(e),null;case 13:if(bt(It),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Do()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return bt(It),null;case 4:return Fo(),null;case 10:return Kp(e.type._context),null;case 22:case 23:return hm(),null;case 24:return null;default:return null}}var Ql=!1,En=!1,P1=typeof WeakSet=="function"?WeakSet:Set,ke=null;function So(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ot(n,e,i)}else t.current=null}function xd(n,e,t){try{t()}catch(i){Ot(n,e,i)}}var ag=!1;function L1(n,e){if(nd=_c,n=j_(),Vp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(id={focusedElem:n,selectionRange:t},_c=!1,ke=e;ke!==null;)if(e=ke,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ke=n;else for(;ke!==null;){e=ke;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:Li(e.type,x),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(S){Ot(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}return m=ag,ag=!1,m}function Wa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&xd(e,t,s)}r=r.next}while(r!==i)}}function sh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function yd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Kx(n){var e=n.alternate;e!==null&&(n.alternate=null,Kx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Zi],delete e[cl],delete e[od],delete e[d1],delete e[p1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Zx(n){return n.tag===5||n.tag===3||n.tag===4}function lg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Zx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Sd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Sc));else if(i!==4&&(n=n.child,n!==null))for(Sd(n,e,t),n=n.sibling;n!==null;)Sd(n,e,t),n=n.sibling}function Md(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Md(n,e,t),n=n.sibling;n!==null;)Md(n,e,t),n=n.sibling}var hn=null,Ii=!1;function Dr(n,e,t){for(t=t.child;t!==null;)Jx(n,e,t),t=t.sibling}function Jx(n,e,t){if(ji&&typeof ji.onCommitFiberUnmount=="function")try{ji.onCommitFiberUnmount(Jc,t)}catch{}switch(t.tag){case 5:En||So(t,e);case 6:var i=hn,r=Ii;hn=null,Dr(n,e,t),hn=i,Ii=r,hn!==null&&(Ii?(n=hn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):hn.removeChild(t.stateNode));break;case 18:hn!==null&&(Ii?(n=hn,t=t.stateNode,n.nodeType===8?Uh(n.parentNode,t):n.nodeType===1&&Uh(n,t),sl(n)):Uh(hn,t.stateNode));break;case 4:i=hn,r=Ii,hn=t.stateNode.containerInfo,Ii=!0,Dr(n,e,t),hn=i,Ii=r;break;case 0:case 11:case 14:case 15:if(!En&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&xd(t,e,o),r=r.next}while(r!==i)}Dr(n,e,t);break;case 1:if(!En&&(So(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ot(t,e,a)}Dr(n,e,t);break;case 21:Dr(n,e,t);break;case 22:t.mode&1?(En=(i=En)||t.memoizedState!==null,Dr(n,e,t),En=i):Dr(n,e,t);break;default:Dr(n,e,t)}}function ug(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new P1),e.forEach(function(i){var r=z1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ti(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:hn=a.stateNode,Ii=!1;break e;case 3:hn=a.stateNode.containerInfo,Ii=!0;break e;case 4:hn=a.stateNode.containerInfo,Ii=!0;break e}a=a.return}if(hn===null)throw Error(Me(160));Jx(s,o,r),hn=null,Ii=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ot(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Qx(e,n),e=e.sibling}function Qx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ti(e,n),Hi(n),i&4){try{Wa(3,n,n.return),sh(3,n)}catch(x){Ot(n,n.return,x)}try{Wa(5,n,n.return)}catch(x){Ot(n,n.return,x)}}break;case 1:Ti(e,n),Hi(n),i&512&&t!==null&&So(t,t.return);break;case 5:if(Ti(e,n),Hi(n),i&512&&t!==null&&So(t,t.return),n.flags&32){var r=n.stateNode;try{tl(r,"")}catch(x){Ot(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&y_(r,s),Yf(a,o);var u=Yf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?T_(r,h):c==="dangerouslySetInnerHTML"?w_(r,h):c==="children"?tl(r,h):Pp(r,c,h,u)}switch(a){case"input":Gf(r,s);break;case"textarea":S_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Eo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Eo(r,!!s.multiple,s.defaultValue,!0):Eo(r,!!s.multiple,s.multiple?[]:"",!1))}r[cl]=s}catch(x){Ot(n,n.return,x)}}break;case 6:if(Ti(e,n),Hi(n),i&4){if(n.stateNode===null)throw Error(Me(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Ot(n,n.return,x)}}break;case 3:if(Ti(e,n),Hi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{sl(e.containerInfo)}catch(x){Ot(n,n.return,x)}break;case 4:Ti(e,n),Hi(n);break;case 13:Ti(e,n),Hi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(um=Gt())),i&4&&ug(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(En=(u=En)||c,Ti(e,n),En=u):Ti(e,n),Hi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(ke=n,c=n.child;c!==null;){for(h=ke=c;ke!==null;){switch(f=ke,p=f.child,f.tag){case 0:case 11:case 14:case 15:Wa(4,f,f.return);break;case 1:So(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){Ot(i,t,x)}}break;case 5:So(f,f.return);break;case 22:if(f.memoizedState!==null){hg(h);continue}}p!==null?(p.return=f,ke=p):hg(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=E_("display",o))}catch(x){Ot(n,n.return,x)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){Ot(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ti(e,n),Hi(n),i&4&&ug(n);break;case 21:break;default:Ti(e,n),Hi(n)}}function Hi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Zx(t)){var i=t;break e}t=t.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(tl(r,""),i.flags&=-33);var s=lg(n);Md(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=lg(n);Sd(n,a,o);break;default:throw Error(Me(161))}}catch(l){Ot(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function I1(n,e,t){ke=n,jx(n)}function jx(n,e,t){for(var i=(n.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ql;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||En;a=Ql;var u=En;if(Ql=o,(En=l)&&!u)for(ke=r;ke!==null;)o=ke,l=o.child,o.tag===22&&o.memoizedState!==null?fg(r):l!==null?(l.return=o,ke=l):fg(r);for(;s!==null;)ke=s,jx(s),s=s.sibling;ke=r,Ql=a,En=u}cg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):cg(n)}}function cg(n){for(;ke!==null;){var e=ke;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:En||sh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!En)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Li(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&$0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}$0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&sl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}En||e.flags&512&&yd(e)}catch(f){Ot(e,e.return,f)}}if(e===n){ke=null;break}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}}function hg(n){for(;ke!==null;){var e=ke;if(e===n){ke=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ke=t;break}ke=e.return}}function fg(n){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{sh(4,e)}catch(l){Ot(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ot(e,r,l)}}var s=e.return;try{yd(e)}catch(l){Ot(e,s,l)}break;case 5:var o=e.return;try{yd(e)}catch(l){Ot(e,o,l)}}}catch(l){Ot(e,e.return,l)}if(e===n){ke=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ke=a;break}ke=e.return}}var N1=Math.ceil,Ic=Lr.ReactCurrentDispatcher,am=Lr.ReactCurrentOwner,xi=Lr.ReactCurrentBatchConfig,pt=0,an=null,$t=null,pn=0,Qn=0,Mo=fs(0),Jt=0,gl=null,Fs=0,oh=0,lm=0,Xa=null,zn=null,um=0,ko=1/0,mr=null,Nc=!1,wd=null,rs=null,jl=!1,Zr=null,Dc=0,Ya=0,Ed=null,ec=-1,tc=0;function Un(){return pt&6?Gt():ec!==-1?ec:ec=Gt()}function ss(n){return n.mode&1?pt&2&&pn!==0?pn&-pn:g1.transition!==null?(tc===0&&(tc=O_()),tc):(n=_t,n!==0||(n=window.event,n=n===void 0?16:W_(n.type)),n):1}function ki(n,e,t,i){if(50<Ya)throw Ya=0,Ed=null,Error(Me(185));Ll(n,t,i),(!(pt&2)||n!==an)&&(n===an&&(!(pt&2)&&(oh|=t),Jt===4&&qr(n,pn)),Yn(n,i),t===1&&pt===0&&!(e.mode&1)&&(ko=Gt()+500,nh&&ds()))}function Yn(n,e){var t=n.callbackNode;gM(n,e);var i=vc(n,n===an?pn:0);if(i===0)t!==null&&S0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&S0(t),e===1)n.tag===0?m1(dg.bind(null,n)):ux(dg.bind(null,n)),h1(function(){!(pt&6)&&ds()}),t=null;else{switch(k_(i)){case 1:t=Up;break;case 4:t=U_;break;case 16:t=gc;break;case 536870912:t=F_;break;default:t=gc}t=ay(t,ey.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ey(n,e){if(ec=-1,tc=0,pt&6)throw Error(Me(327));var t=n.callbackNode;if(Co()&&n.callbackNode!==t)return null;var i=vc(n,n===an?pn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Uc(n,i);else{e=i;var r=pt;pt|=2;var s=ny();(an!==n||pn!==e)&&(mr=null,ko=Gt()+500,Cs(n,e));do try{F1();break}catch(a){ty(n,a)}while(!0);$p(),Ic.current=s,pt=r,$t!==null?e=0:(an=null,pn=0,e=Jt)}if(e!==0){if(e===2&&(r=Jf(n),r!==0&&(i=r,e=Td(n,r))),e===1)throw t=gl,Cs(n,0),qr(n,i),Yn(n,Gt()),t;if(e===6)qr(n,i);else{if(r=n.current.alternate,!(i&30)&&!D1(r)&&(e=Uc(n,i),e===2&&(s=Jf(n),s!==0&&(i=s,e=Td(n,s))),e===1))throw t=gl,Cs(n,0),qr(n,i),Yn(n,Gt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:ws(n,zn,mr);break;case 3:if(qr(n,i),(i&130023424)===i&&(e=um+500-Gt(),10<e)){if(vc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Un(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=sd(ws.bind(null,n,zn,mr),e);break}ws(n,zn,mr);break;case 4:if(qr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Oi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*N1(i/1960))-i,10<i){n.timeoutHandle=sd(ws.bind(null,n,zn,mr),i);break}ws(n,zn,mr);break;case 5:ws(n,zn,mr);break;default:throw Error(Me(329))}}}return Yn(n,Gt()),n.callbackNode===t?ey.bind(null,n):null}function Td(n,e){var t=Xa;return n.current.memoizedState.isDehydrated&&(Cs(n,e).flags|=256),n=Uc(n,e),n!==2&&(e=zn,zn=t,e!==null&&Ad(e)),n}function Ad(n){zn===null?zn=n:zn.push.apply(zn,n)}function D1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Bi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function qr(n,e){for(e&=~lm,e&=~oh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Oi(e),i=1<<t;n[t]=-1,e&=~i}}function dg(n){if(pt&6)throw Error(Me(327));Co();var e=vc(n,0);if(!(e&1))return Yn(n,Gt()),null;var t=Uc(n,e);if(n.tag!==0&&t===2){var i=Jf(n);i!==0&&(e=i,t=Td(n,i))}if(t===1)throw t=gl,Cs(n,0),qr(n,e),Yn(n,Gt()),t;if(t===6)throw Error(Me(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ws(n,zn,mr),Yn(n,Gt()),null}function cm(n,e){var t=pt;pt|=1;try{return n(e)}finally{pt=t,pt===0&&(ko=Gt()+500,nh&&ds())}}function Os(n){Zr!==null&&Zr.tag===0&&!(pt&6)&&Co();var e=pt;pt|=1;var t=xi.transition,i=_t;try{if(xi.transition=null,_t=1,n)return n()}finally{_t=i,xi.transition=t,pt=e,!(pt&6)&&ds()}}function hm(){Qn=Mo.current,bt(Mo)}function Cs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,c1(t)),$t!==null)for(t=$t.return;t!==null;){var i=t;switch(Xp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Mc();break;case 3:Fo(),bt(Wn),bt(bn),em();break;case 5:jp(i);break;case 4:Fo();break;case 13:bt(It);break;case 19:bt(It);break;case 10:Kp(i.type._context);break;case 22:case 23:hm()}t=t.return}if(an=n,$t=n=os(n.current,null),pn=Qn=e,Jt=0,gl=null,lm=oh=Fs=0,zn=Xa=null,As!==null){for(e=0;e<As.length;e++)if(t=As[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}As=null}return n}function ty(n,e){do{var t=$t;try{if($p(),Ju.current=Lc,Pc){for(var i=Ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Pc=!1}if(Us=0,rn=Kt=Ut=null,Va=!1,dl=0,am.current=null,t===null||t.return===null){Jt=1,gl=e,$t=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=pn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=eg(o);if(p!==null){p.flags&=-257,tg(p,o,a,s,e),p.mode&1&&j0(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){j0(s,u,e),fm();break e}l=Error(Me(426))}}else if(Pt&&a.mode&1){var v=eg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),tg(v,o,a,s,e),Yp(Oo(l,a));break e}}s=l=Oo(l,a),Jt!==4&&(Jt=2),Xa===null?Xa=[s]:Xa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=kx(s,l,e);q0(s,d);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(rs===null||!rs.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Bx(s,a,e);q0(s,S);break e}}s=s.return}while(s!==null)}ry(t)}catch(b){e=b,$t===t&&t!==null&&($t=t=t.return);continue}break}while(!0)}function ny(){var n=Ic.current;return Ic.current=Lc,n===null?Lc:n}function fm(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),an===null||!(Fs&268435455)&&!(oh&268435455)||qr(an,pn)}function Uc(n,e){var t=pt;pt|=2;var i=ny();(an!==n||pn!==e)&&(mr=null,Cs(n,e));do try{U1();break}catch(r){ty(n,r)}while(!0);if($p(),pt=t,Ic.current=i,$t!==null)throw Error(Me(261));return an=null,pn=0,Jt}function U1(){for(;$t!==null;)iy($t)}function F1(){for(;$t!==null&&!aM();)iy($t)}function iy(n){var e=oy(n.alternate,n,Qn);n.memoizedProps=n.pendingProps,e===null?ry(n):$t=e,am.current=null}function ry(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=C1(t,e),t!==null){t.flags&=32767,$t=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Jt=6,$t=null;return}}else if(t=R1(t,e,Qn),t!==null){$t=t;return}if(e=e.sibling,e!==null){$t=e;return}$t=e=n}while(e!==null);Jt===0&&(Jt=5)}function ws(n,e,t){var i=_t,r=xi.transition;try{xi.transition=null,_t=1,O1(n,e,t,i)}finally{xi.transition=r,_t=i}return null}function O1(n,e,t,i){do Co();while(Zr!==null);if(pt&6)throw Error(Me(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Me(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(vM(n,s),n===an&&($t=an=null,pn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||jl||(jl=!0,ay(gc,function(){return Co(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=xi.transition,xi.transition=null;var o=_t;_t=1;var a=pt;pt|=4,am.current=null,L1(n,t),Qx(t,n),i1(id),_c=!!nd,id=nd=null,n.current=t,I1(t),lM(),pt=a,_t=o,xi.transition=s}else n.current=t;if(jl&&(jl=!1,Zr=n,Dc=r),s=n.pendingLanes,s===0&&(rs=null),hM(t.stateNode),Yn(n,Gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Nc)throw Nc=!1,n=wd,wd=null,n;return Dc&1&&n.tag!==0&&Co(),s=n.pendingLanes,s&1?n===Ed?Ya++:(Ya=0,Ed=n):Ya=0,ds(),null}function Co(){if(Zr!==null){var n=k_(Dc),e=xi.transition,t=_t;try{if(xi.transition=null,_t=16>n?16:n,Zr===null)var i=!1;else{if(n=Zr,Zr=null,Dc=0,pt&6)throw Error(Me(331));var r=pt;for(pt|=4,ke=n.current;ke!==null;){var s=ke,o=s.child;if(ke.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(ke=u;ke!==null;){var c=ke;switch(c.tag){case 0:case 11:case 15:Wa(8,c,s)}var h=c.child;if(h!==null)h.return=c,ke=h;else for(;ke!==null;){c=ke;var f=c.sibling,p=c.return;if(Kx(c),c===u){ke=null;break}if(f!==null){f.return=p,ke=f;break}ke=p}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}ke=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ke=o;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Wa(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ke=d;break e}ke=s.return}}var g=n.current;for(ke=g;ke!==null;){o=ke;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,ke=y;else e:for(o=g;ke!==null;){if(a=ke,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:sh(9,a)}}catch(b){Ot(a,a.return,b)}if(a===o){ke=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,ke=S;break e}ke=a.return}}if(pt=r,ds(),ji&&typeof ji.onPostCommitFiberRoot=="function")try{ji.onPostCommitFiberRoot(Jc,n)}catch{}i=!0}return i}finally{_t=t,xi.transition=e}}return!1}function pg(n,e,t){e=Oo(t,e),e=kx(n,e,1),n=is(n,e,1),e=Un(),n!==null&&(Ll(n,1,e),Yn(n,e))}function Ot(n,e,t){if(n.tag===3)pg(n,n,t);else for(;e!==null;){if(e.tag===3){pg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(rs===null||!rs.has(i))){n=Oo(t,n),n=Bx(e,n,1),e=is(e,n,1),n=Un(),e!==null&&(Ll(e,1,n),Yn(e,n));break}}e=e.return}}function k1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Un(),n.pingedLanes|=n.suspendedLanes&t,an===n&&(pn&t)===t&&(Jt===4||Jt===3&&(pn&130023424)===pn&&500>Gt()-um?Cs(n,0):lm|=t),Yn(n,e)}function sy(n,e){e===0&&(n.mode&1?(e=Vl,Vl<<=1,!(Vl&130023424)&&(Vl=4194304)):e=1);var t=Un();n=Cr(n,e),n!==null&&(Ll(n,e,t),Yn(n,t))}function B1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),sy(n,t)}function z1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),sy(n,t)}var oy;oy=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Wn.current)Hn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Hn=!1,b1(n,e,t);Hn=!!(n.flags&131072)}else Hn=!1,Pt&&e.flags&1048576&&cx(e,Tc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ju(n,e),n=e.pendingProps;var r=No(e,bn.current);Ro(e,t),r=nm(null,e,i,n,r,t);var s=im();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,wc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Jp(e),r.updater=rh,e.stateNode=r,r._reactInternals=e,fd(e,i,n,t),e=md(null,e,i,!0,s,t)):(e.tag=0,Pt&&s&&Wp(e),Dn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(ju(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=H1(i),n=Li(i,n),r){case 0:e=pd(null,e,i,n,t);break e;case 1:e=rg(null,e,i,n,t);break e;case 11:e=ng(null,e,i,n,t);break e;case 14:e=ig(null,e,i,Li(i.type,n),t);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),pd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),rg(n,e,i,r,t);case 3:e:{if(Vx(e),n===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,gx(n,e),Rc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Oo(Error(Me(423)),e),e=sg(n,e,i,t,r);break e}else if(i!==r){r=Oo(Error(Me(424)),e),e=sg(n,e,i,t,r);break e}else for(oi=ns(e.stateNode.containerInfo.firstChild),ai=e,Pt=!0,Ni=null,t=px(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Do(),i===r){e=Pr(n,e,t);break e}Dn(n,e,i,t)}e=e.child}return e;case 5:return vx(e),n===null&&ud(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,rd(i,r)?o=null:s!==null&&rd(i,s)&&(e.flags|=32),Hx(n,e),Dn(n,e,o,t),e.child;case 6:return n===null&&ud(e),null;case 13:return Wx(n,e,t);case 4:return Qp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Uo(e,null,i,t):Dn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),ng(n,e,i,r,t);case 7:return Dn(n,e,e.pendingProps,t),e.child;case 8:return Dn(n,e,e.pendingProps.children,t),e.child;case 12:return Dn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Et(Ac,i._currentValue),i._currentValue=o,s!==null)if(Bi(s.value,o)){if(s.children===r.children&&!Wn.current){e=Pr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Er(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),cd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Me(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),cd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Dn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ro(e,t),r=yi(r),i=i(r),e.flags|=1,Dn(n,e,i,t),e.child;case 14:return i=e.type,r=Li(i,e.pendingProps),r=Li(i.type,r),ig(n,e,i,r,t);case 15:return zx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),ju(n,e),e.tag=1,Xn(i)?(n=!0,wc(e)):n=!1,Ro(e,t),Ox(e,i,r),fd(e,i,r,t),md(null,e,i,!0,n,t);case 19:return Xx(n,e,t);case 22:return Gx(n,e,t)}throw Error(Me(156,e.tag))};function ay(n,e){return D_(n,e)}function G1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,e,t,i){return new G1(n,e,t,i)}function dm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function H1(n){if(typeof n=="function")return dm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Ip)return 11;if(n===Np)return 14}return 2}function os(n,e){var t=n.alternate;return t===null?(t=vi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function nc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")dm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case ho:return Ps(t.children,r,s,e);case Lp:o=8,r|=8;break;case Ff:return n=vi(12,t,e,r|2),n.elementType=Ff,n.lanes=s,n;case Of:return n=vi(13,t,e,r),n.elementType=Of,n.lanes=s,n;case kf:return n=vi(19,t,e,r),n.elementType=kf,n.lanes=s,n;case v_:return ah(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case m_:o=10;break e;case g_:o=9;break e;case Ip:o=11;break e;case Np:o=14;break e;case Hr:o=16,i=null;break e}throw Error(Me(130,n==null?n:typeof n,""))}return e=vi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ps(n,e,t,i){return n=vi(7,n,i,e),n.lanes=t,n}function ah(n,e,t,i){return n=vi(22,n,i,e),n.elementType=v_,n.lanes=t,n.stateNode={isHidden:!1},n}function Vh(n,e,t){return n=vi(6,n,null,e),n.lanes=t,n}function Wh(n,e,t){return e=vi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function V1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Eh(0),this.expirationTimes=Eh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function pm(n,e,t,i,r,s,o,a,l){return n=new V1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=vi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Jp(s),n}function W1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:co,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ly(n){if(!n)return us;n=n._reactInternals;e:{if(Hs(n)!==n||n.tag!==1)throw Error(Me(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(n.tag===1){var t=n.type;if(Xn(t))return lx(n,t,e)}return e}function uy(n,e,t,i,r,s,o,a,l){return n=pm(t,i,!0,n,r,s,o,a,l),n.context=ly(null),t=n.current,i=Un(),r=ss(t),s=Er(i,r),s.callback=e??null,is(t,s,r),n.current.lanes=r,Ll(n,r,i),Yn(n,i),n}function lh(n,e,t,i){var r=e.current,s=Un(),o=ss(r);return t=ly(t),e.context===null?e.context=t:e.pendingContext=t,e=Er(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=is(r,e,o),n!==null&&(ki(n,r,o,s),Zu(n,r,o)),o}function Fc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function mg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function mm(n,e){mg(n,e),(n=n.alternate)&&mg(n,e)}function X1(){return null}var cy=typeof reportError=="function"?reportError:function(n){console.error(n)};function gm(n){this._internalRoot=n}uh.prototype.render=gm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Me(409));lh(n,e,null,null)};uh.prototype.unmount=gm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Os(function(){lh(null,n,null,null)}),e[Rr]=null}};function uh(n){this._internalRoot=n}uh.prototype.unstable_scheduleHydration=function(n){if(n){var e=G_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Yr.length&&e!==0&&e<Yr[t].priority;t++);Yr.splice(t,0,n),t===0&&V_(n)}};function vm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ch(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function gg(){}function Y1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Fc(o);s.call(u)}}var o=uy(e,i,n,0,null,!1,!1,"",gg);return n._reactRootContainer=o,n[Rr]=o.current,ll(n.nodeType===8?n.parentNode:n),Os(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Fc(l);a.call(u)}}var l=pm(n,0,!1,null,null,!1,!1,"",gg);return n._reactRootContainer=l,n[Rr]=l.current,ll(n.nodeType===8?n.parentNode:n),Os(function(){lh(e,l,t,i)}),l}function hh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Fc(o);a.call(l)}}lh(e,o,n,r)}else o=Y1(t,e,n,r,i);return Fc(o)}B_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ca(e.pendingLanes);t!==0&&(Fp(e,t|1),Yn(e,Gt()),!(pt&6)&&(ko=Gt()+500,ds()))}break;case 13:Os(function(){var i=Cr(n,1);if(i!==null){var r=Un();ki(i,n,1,r)}}),mm(n,1)}};Op=function(n){if(n.tag===13){var e=Cr(n,134217728);if(e!==null){var t=Un();ki(e,n,134217728,t)}mm(n,134217728)}};z_=function(n){if(n.tag===13){var e=ss(n),t=Cr(n,e);if(t!==null){var i=Un();ki(t,n,e,i)}mm(n,e)}};G_=function(){return _t};H_=function(n,e){var t=_t;try{return _t=n,e()}finally{_t=t}};$f=function(n,e,t){switch(e){case"input":if(Gf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=th(i);if(!r)throw Error(Me(90));x_(i),Gf(i,r)}}}break;case"textarea":S_(n,t);break;case"select":e=t.value,e!=null&&Eo(n,!!t.multiple,e,!1)}};R_=cm;C_=Os;var q1={usingClientEntryPoint:!1,Events:[Nl,go,th,A_,b_,cm]},la={findFiberByHostInstance:Ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$1={bundleType:la.bundleType,version:la.version,rendererPackageName:la.rendererPackageName,rendererConfig:la.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=I_(n),n===null?null:n.stateNode},findFiberByHostInstance:la.findFiberByHostInstance||X1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!eu.isDisabled&&eu.supportsFiber)try{Jc=eu.inject($1),ji=eu}catch{}}ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q1;ui.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vm(e))throw Error(Me(200));return W1(n,e,null,t)};ui.createRoot=function(n,e){if(!vm(n))throw Error(Me(299));var t=!1,i="",r=cy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=pm(n,1,!1,null,null,t,!1,i,r),n[Rr]=e.current,ll(n.nodeType===8?n.parentNode:n),new gm(e)};ui.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Me(188)):(n=Object.keys(n).join(","),Error(Me(268,n)));return n=I_(e),n=n===null?null:n.stateNode,n};ui.flushSync=function(n){return Os(n)};ui.hydrate=function(n,e,t){if(!ch(e))throw Error(Me(200));return hh(null,n,e,!0,t)};ui.hydrateRoot=function(n,e,t){if(!vm(n))throw Error(Me(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=cy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=uy(e,null,n,1,t??null,r,!1,s,o),n[Rr]=e.current,ll(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new uh(e)};ui.render=function(n,e,t){if(!ch(e))throw Error(Me(200));return hh(null,n,e,!1,t)};ui.unmountComponentAtNode=function(n){if(!ch(n))throw Error(Me(40));return n._reactRootContainer?(Os(function(){hh(null,null,n,!1,function(){n._reactRootContainer=null,n[Rr]=null})}),!0):!1};ui.unstable_batchedUpdates=cm;ui.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ch(t))throw Error(Me(200));if(n==null||n._reactInternals===void 0)throw Error(Me(38));return hh(n,e,t,!1,i)};ui.version="18.3.1-next-f1338f8080-20240426";function hy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hy)}catch(n){console.error(n)}}hy(),h_.exports=ui;var K1=h_.exports,fy,vg=K1;fy=vg.createRoot,vg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _m="187",Z1=0,_g=1,J1=2,ic=1,dy=2,La=3,ks=0,ln=1,sn=2,Ls=0,qa=1,jn=2,xg=3,yg=4,Q1=5,uo=100,j1=101,ew=102,tw=103,nw=104,iw=200,rw=201,sw=202,ow=203,py=204,my=205,aw=206,lw=207,uw=208,cw=209,hw=210,fw=211,dw=212,pw=213,mw=214,bd=0,Rd=1,Cd=2,vl=3,Pd=4,Ld=5,Id=6,Nd=7,fh=0,gw=1,vw=2,Tr=0,xm=1,ym=2,Sm=3,dh=4,Mm=5,wm=6,Em=7,gy=300,Bo=301,_l=302,Xh=303,Yh=304,xl=1e3,Sr=1001,Dd=1002,dn=1003,_w=1004,tu=1005,Vn=1006,qh=1007,Jr=1008,ii=1009,vy=1010,_y=1011,yl=1012,Tm=1013,nr=1014,Ui=1015,Fn=1016,Am=1017,bm=1018,zo=1020,xy=35902,yy=35899,Sy=1021,My=1022,Ji=1023,cs=1026,Qr=1027,Rm=1028,Cm=1029,Bs=1030,Pm=1031,Lm=1033,rc=33776,sc=33777,oc=33778,ac=33779,Ud=35840,Fd=35841,Od=35842,kd=35843,Bd=36196,zd=37492,Gd=37496,Hd=37488,Vd=37489,Oc=37490,Wd=37491,Xd=37808,Yd=37809,qd=37810,$d=37811,Kd=37812,Zd=37813,Jd=37814,Qd=37815,jd=37816,ep=37817,tp=37818,np=37819,ip=37820,rp=37821,sp=36492,op=36494,ap=36495,lp=36283,up=36284,kc=36285,cp=36286,xw=3200,Go=0,yw=1,$r="",ei="srgb",Bc="srgb-linear",zc="linear",gt="srgb",$h=7680,Sw=519,Mw=512,ww=513,Ew=514,wy=515,Tw=516,Aw=517,Ey=518,Ty=519,Ay=35044,Sg="300 es",Fi=2e3,Sl=2001;function bw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rw(){const n=Gc("canvas");return n.style.display="block",n}const Mg={};function Hc(...n){const e="THREE."+n.shift();console.log(e,...n)}function by(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=by(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=by(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function lc(...n){const e=n.join(" ");e in Mg||(Mg[e]=!0,Je(...n))}function Cw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Pw={[bd]:bd,[Cd]:Id,[Pd]:Pd,[vl]:Ld,[Rd]:Rd,[Id]:Cd,[Nd]:Nd,[Ld]:vl};class Vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wg=1234567;const $a=Math.PI/180,Ho=180/Math.PI;function Ir(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Im(n,e){return(n%e+e)%e}function Lw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Iw(n,e,t){return n!==e?(t-n)/(e-n):0}function Ka(n,e,t){return(1-t)*n+t*e}function Nw(n,e,t,i){return Ka(n,e,1-Math.exp(-t*i))}function Dw(n,e=1){return e-Math.abs(Im(n,e*2)-e)}function Uw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ow(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kw(n,e){return n+Math.random()*(e-n)}function Bw(n){return n*(.5-Math.random())}function zw(n){n!==void 0&&(wg=n);let e=wg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gw(n){return n*$a}function Hw(n){return n*Ho}function Vw(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ww(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ry(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xw(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*h,l*f,a*u);break;case"YZY":n.set(l*f,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*f,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*p,a*u);break;case"YXY":n.set(l*p,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*p,a*c,a*u);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ph(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(n,e){if(e.constructor===Float32Array)return n;const t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Dm(n,e){if(e.constructor===Float32Array)return n;const t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Eg={DEG2RAD:$a,RAD2DEG:Ho,generateUUID:Ir,clamp:rt,euclideanModulo:Im,mapLinear:Lw,inverseLerp:Iw,lerp:Ka,damp:Nw,pingpong:Dw,smoothstep:Uw,smootherstep:Fw,randInt:Ow,randFloat:kw,randFloatSpread:Bw,seededRandom:zw,degToRad:Gw,radToDeg:Hw,isPowerOfTwo:Vw,ceilPowerOfTwo:Ww,floorPowerOfTwo:Ry,setQuaternionFromProperEuler:Xw,normalize:Dm,denormalize:Nm},Qm=class Qm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qm.prototype.isVector2=!0;let ve=Qm;class rr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||l!==f||u!==p||c!==m){let v=l*f+u*p+c*m+h*x;v<0&&(f=-f,p=-p,m=-m,x=-x,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);d=Math.sin(d*g)/y,a=Math.sin(a*g)/y,l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a;const g=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=g,u*=g,c*=g,h*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*f,e[t+1]=l*m+c*f+u*h-a*p,e[t+2]=u*m+c*p+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"YZX":this._x=f*c*h+u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h-f*p*m;break;case"XZY":this._x=f*c*h-u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h+f*p*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const jm=class jm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kh.copy(this).projectOnVector(e),this.sub(Kh)}reflect(e){return this.sub(Kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jm.prototype.isVector3=!0;let I=jm;const Kh=new I,Tg=new rr,e0=class e0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],m=i[8],x=r[0],v=r[3],d=r[6],g=r[1],y=r[4],S=r[7],b=r[2],A=r[5],_=r[8];return s[0]=o*x+a*g+l*b,s[3]=o*v+a*y+l*A,s[6]=o*d+a*S+l*_,s[1]=u*x+c*g+h*b,s[4]=u*v+c*y+h*A,s[7]=u*d+c*S+h*_,s[2]=f*x+p*g+m*b,s[5]=f*v+p*y+m*A,s[8]=f*d+p*S+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return lc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(e,t)),this}rotate(e){return lc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-e)),this}translate(e,t){return lc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};e0.prototype.isMatrix3=!0;let je=e0;const Zh=new je,Ag=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bg=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yw(){const n={enabled:!0,workingColorSpace:Bc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Po(r.r),r.g=Po(r.g),r.b=Po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$r?zc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bc]:{primaries:e,whitePoint:i,transfer:zc,toXYZ:Ag,fromXYZ:bg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Ag,fromXYZ:bg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),n}const ut=Yw();function Ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xs;class qw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xs===void 0&&(Xs=Gc("canvas")),Xs.width=e.width,Xs.height=e.height;const r=Xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ar(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ar(t[i]/255)*255):t[i]=Ar(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $w=0;class Um{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$w++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Jh(r[o].image)):s.push(Jh(r[o]))}else s=Jh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Kw=0;const Qh=new I;class An extends Vs{constructor(e=An.DEFAULT_IMAGE,t=An.DEFAULT_MAPPING,i=Sr,r=Sr,s=Vn,o=Jr,a=Ji,l=ii,u=An.DEFAULT_ANISOTROPY,c=$r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=Ir(),this.name="",this.source=new Um(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xl:e.x=e.x-Math.floor(e.x);break;case Sr:e.x=e.x<0?0:1;break;case Dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xl:e.y=e.y-Math.floor(e.y);break;case Sr:e.y=e.y<0?0:1;break;case Dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=gy;An.DEFAULT_ANISOTROPY=1;const t0=class t0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],m=l[9],x=l[2],v=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(p+1)/2,b=(d+1)/2,A=(c+f)/4,_=(h+x)/4,w=(m+v)/4;return y>S&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=_/i):S>b?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=w/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=_/s,r=w/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(h-x)*(h-x)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-x)/g,this.z=(f-c)/g,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};t0.prototype.isVector4=!0;let Nt=t0;class Zw extends Vs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Um(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends Zw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Cy extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jw extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Kc=class Kc{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,v)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=f-x*u,t[9]=-a*l,t[2]=x-f*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f+x*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+x,t[1]=l*h,t[5]=x*u+f,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=x-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+x,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qw,e,jw)}lookAt(e,t,i){const r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ur.crossVectors(i,Kn),Ur.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ur.crossVectors(i,Kn)),Ur.normalize(),nu.crossVectors(Kn,Ur),r[0]=Ur.x,r[4]=nu.x,r[8]=Kn.x,r[1]=Ur.y,r[5]=nu.y,r[9]=Kn.y,r[2]=Ur.z,r[6]=nu.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],m=i[2],x=i[6],v=i[10],d=i[14],g=i[3],y=i[7],S=i[11],b=i[15],A=r[0],_=r[4],w=r[8],D=r[12],P=r[1],R=r[5],L=r[9],G=r[13],C=r[2],F=r[6],$=r[10],H=r[14],V=r[3],k=r[7],X=r[11],q=r[15];return s[0]=o*A+a*P+l*C+u*V,s[4]=o*_+a*R+l*F+u*k,s[8]=o*w+a*L+l*$+u*X,s[12]=o*D+a*G+l*H+u*q,s[1]=c*A+h*P+f*C+p*V,s[5]=c*_+h*R+f*F+p*k,s[9]=c*w+h*L+f*$+p*X,s[13]=c*D+h*G+f*H+p*q,s[2]=m*A+x*P+v*C+d*V,s[6]=m*_+x*R+v*F+d*k,s[10]=m*w+x*L+v*$+d*X,s[14]=m*D+x*G+v*H+d*q,s[3]=g*A+y*P+S*C+b*V,s[7]=g*_+y*R+S*F+b*k,s[11]=g*w+y*L+S*$+b*X,s[15]=g*D+y*G+S*H+b*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],m=e[3],x=e[7],v=e[11],d=e[15],g=l*p-u*f,y=a*p-u*h,S=a*f-l*h,b=o*p-u*c,A=o*f-l*c,_=o*h-a*c;return t*(x*g-v*y+d*S)-i*(m*g-v*b+d*A)+r*(m*y-x*b+d*_)-s*(m*S-x*A+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],m=e[12],x=e[13],v=e[14],d=e[15],g=t*a-i*o,y=t*l-r*o,S=t*u-s*o,b=i*l-r*a,A=i*u-s*a,_=r*u-s*l,w=c*x-h*m,D=c*v-f*m,P=c*d-p*m,R=h*v-f*x,L=h*d-p*x,G=f*d-p*v,C=g*G-y*L+S*R+b*P-A*D+_*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/C;return e[0]=(a*G-l*L+u*R)*F,e[1]=(r*L-i*G-s*R)*F,e[2]=(x*_-v*A+d*b)*F,e[3]=(f*A-h*_-p*b)*F,e[4]=(l*P-o*G-u*D)*F,e[5]=(t*G-r*P+s*D)*F,e[6]=(v*S-m*_-d*y)*F,e[7]=(c*_-f*S+p*y)*F,e[8]=(o*L-a*P+u*w)*F,e[9]=(i*P-t*L-s*w)*F,e[10]=(m*A-x*S+d*g)*F,e[11]=(h*S-c*A-p*g)*F,e[12]=(a*D-o*R-l*w)*F,e[13]=(t*R-i*D+r*w)*F,e[14]=(x*y-m*b-v*g)*F,e[15]=(c*b-h*y+f*g)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,m=s*h,x=o*c,v=o*h,d=a*h,g=l*u,y=l*c,S=l*h,b=i.x,A=i.y,_=i.z;return r[0]=(1-(x+d))*b,r[1]=(p+S)*b,r[2]=(m-y)*b,r[3]=0,r[4]=(p-S)*A,r[5]=(1-(f+d))*A,r[6]=(v+g)*A,r[7]=0,r[8]=(m+y)*_,r[9]=(v-g)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ys.set(r[0],r[1],r[2]).length();const a=Ys.set(r[4],r[5],r[6]).length(),l=Ys.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ai.copy(this);const u=1/o,c=1/a,h=1/l;return Ai.elements[0]*=u,Ai.elements[1]*=u,Ai.elements[2]*=u,Ai.elements[4]*=c,Ai.elements[5]*=c,Ai.elements[6]*=c,Ai.elements[8]*=h,Ai.elements[9]*=h,Ai.elements[10]*=h,t.setFromRotationMatrix(Ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Fi,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Fi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Sl)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Fi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Fi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Sl)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Kc.prototype.isMatrix4=!0;let xt=Kc;const Ys=new I,Ai=new xt,Qw=new I(0,0,0),jw=new I(1,1,1),Ur=new I,nu=new I,Kn=new I,Rg=new xt,Cg=new rr;class ir{constructor(e=0,t=0,i=0,r=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cg.setFromEuler(this),this.setFromQuaternion(Cg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class Py{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let eE=0;const Pg=new I,qs=new rr,lr=new xt,iu=new I,ua=new I,tE=new I,nE=new rr,Lg=new I(1,0,0),Ig=new I(0,1,0),Ng=new I(0,0,1),Dg={type:"added"},iE={type:"removed"},$s={type:"childadded",child:null},jh={type:"childremoved",child:null};class Tt extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new I,t=new ir,i=new rr,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new je}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Py,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Lg,e)}rotateY(e){return this.rotateOnAxis(Ig,e)}rotateZ(e){return this.rotateOnAxis(Ng,e)}translateOnAxis(e,t){return Pg.copy(e).applyQuaternion(this.quaternion),this.position.add(Pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lg,e)}translateY(e){return this.translateOnAxis(Ig,e)}translateZ(e){return this.translateOnAxis(Ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?iu.copy(e):iu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(ua,iu,this.up):lr.lookAt(iu,ua,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),qs.setFromRotationMatrix(lr),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dg),$s.child=e,this.dispatchEvent($s),$s.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iE),jh.child=e,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dg),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,tE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,nE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new I(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Tn extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rE={type:"move"};class ef{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),d=this._getHandJoint(u,x);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ly={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},ru={h:0,s:0,l:0};function tf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=Im(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=tf(o,s,e+1/3),this.g=tf(o,s,e),this.b=tf(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const i=Ly[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return ut.workingToColorSpace(Mn.copy(this),e),Math.round(rt(Mn.r*255,0,255))*65536+Math.round(rt(Mn.g*255,0,255))*256+Math.round(rt(Mn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Mn.copy(this),t);const i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ei){ut.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,i=Mn.g,r=Mn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(ru);const i=Ka(Fr.h,ru.h,t),r=Ka(Fr.s,ru.s,t),s=Ka(Fr.l,ru.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Ve;Ve.NAMES=Ly;class Fm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new Fm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Om extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bi=new I,ur=new I,nf=new I,cr=new I,Ks=new I,Zs=new I,Ug=new I,rf=new I,sf=new I,of=new I,af=new Nt,lf=new Nt,uf=new Nt;class gi{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bi.subVectors(e,t),r.cross(bi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bi.subVectors(r,t),ur.subVectors(i,t),nf.subVectors(e,t);const o=bi.dot(bi),a=bi.dot(ur),l=bi.dot(nf),u=ur.dot(ur),c=ur.dot(nf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(o,cr.y),l.addScaledVector(a,cr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return af.setScalar(0),lf.setScalar(0),uf.setScalar(0),af.fromBufferAttribute(e,t),lf.fromBufferAttribute(e,i),uf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(af,s.x),o.addScaledVector(lf,s.y),o.addScaledVector(uf,s.z),o}static isFrontFacing(e,t,i,r){return bi.subVectors(i,t),ur.subVectors(e,t),bi.cross(ur).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),bi.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return gi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ks.subVectors(r,i),Zs.subVectors(s,i),rf.subVectors(e,i);const l=Ks.dot(rf),u=Zs.dot(rf);if(l<=0&&u<=0)return t.copy(i);sf.subVectors(e,r);const c=Ks.dot(sf),h=Zs.dot(sf);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ks,o);of.subVectors(e,s);const p=Ks.dot(of),m=Zs.dot(of);if(m>=0&&p<=m)return t.copy(s);const x=p*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Zs,a);const v=c*m-p*h;if(v<=0&&h-c>=0&&p-m>=0)return Ug.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(Ug,a);const d=1/(v+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Ks,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ps{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),su.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),su.copy(i.boundingBox)),su.applyMatrix4(e.matrixWorld),this.union(su)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),ou.subVectors(this.max,ca),Js.subVectors(e.a,ca),Qs.subVectors(e.b,ca),js.subVectors(e.c,ca),Or.subVectors(Qs,Js),kr.subVectors(js,Qs),vs.subVectors(Js,js);let t=[0,-Or.z,Or.y,0,-kr.z,kr.y,0,-vs.z,vs.y,Or.z,0,-Or.x,kr.z,0,-kr.x,vs.z,0,-vs.x,-Or.y,Or.x,0,-kr.y,kr.x,0,-vs.y,vs.x,0];return!cf(t,Js,Qs,js,ou)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,Js,Qs,js,ou))?!1:(au.crossVectors(Or,kr),t=[au.x,au.y,au.z],cf(t,Js,Qs,js,ou))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hr=[new I,new I,new I,new I,new I,new I,new I,new I],Ri=new I,su=new ps,Js=new I,Qs=new I,js=new I,Or=new I,kr=new I,vs=new I,ca=new I,ou=new I,au=new I,_s=new I;function cf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){_s.fromArray(n,s);const a=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),l=e.dot(_s),u=t.dot(_s),c=i.dot(_s);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Xt=new I,lu=new ve;let sE=0;class Qt extends Vs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ay,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lu.fromBufferAttribute(this,t),lu.applyMatrix3(e),this.setXY(t,lu.x,lu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dm(e,this.array)}}class Iy extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ny extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const oE=new ps,ha=new I,hf=new I;class Jo{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):oE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);const t=ha.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(hf)),this.expandByPoint(ha.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aE=0;const fi=new xt,ff=new Tt,eo=new I,Zn=new ps,fa=new ps,nn=new I;class Bt extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bw(e)?Ny:Iy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return ff.lookAt(e),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Zn.min,fa.min),Zn.expandByPoint(nn),nn.addVectors(Zn.max,fa.max),Zn.expandByPoint(nn)):(Zn.expandByPoint(fa.min),Zn.expandByPoint(fa.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)nn.fromBufferAttribute(a,u),l&&(eo.fromBufferAttribute(e,u),nn.add(eo)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new I,l[D]=new I;const c=new I,h=new I,f=new I,p=new ve,m=new ve,x=new ve,v=new I,d=new I;function g(D,P,R){u[D]=u[P]=u[R]=1,c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,P),x.fromBufferAttribute(s,R),h.sub(c),f.sub(c),m.sub(p),x.sub(p);const L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(L),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(L),a[D].add(v),a[P].add(v),a[R].add(v),l[D].add(d),l[P].add(d),l[R].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,P=y.length;D<P;++D){const R=y[D],L=R.start,G=R.count;for(let C=L,F=L+G;C<F;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const S=new I,b=new I,A=new I,_=new I;function w(D){A.fromBufferAttribute(r,D),_.copy(A);const P=a[D];S.copy(P),S.sub(A.multiplyScalar(A.dot(P))).normalize(),b.crossVectors(_,P);const L=b.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,L)}for(let D=0,P=i.count;D<P;++D)u[D]&&w(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new I,s=new I,o=new I,a=new I,l=new I,u=new I,c=new I,h=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),x=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*c;for(let d=0;d<c;d++)f[m++]=u[p++]}return new Qt(f,c,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ay,this.updateRanges=[],this.version=0,this.uuid=Ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Fg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Fg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Fg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ir()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Pn=new I;class Vc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Hc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dm(e,this.data.array)}}const df=new I,uE=new I,cE=new je;class Wr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=df.subVectors(i,t).cross(uE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(df),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cE.getNormalMatrix(e),r=this.coplanarPoint(df).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hE=0;class sr extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hE++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=qa,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=py,this.blendDst=my,this.blendEquation=uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$h,this.stencilZFail=$h,this.stencilZPass=$h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class km extends sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let to;const da=new I,no=new I,io=new I,ro=new ve,pa=new ve,Dy=new xt,uu=new I,ma=new I,cu=new I,Og=new ve,pf=new ve,kg=new ve;class Uy extends Tt{constructor(e=new km){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lE(t,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Vc(i,3,0,!1)),to.setAttribute("uv",new Vc(i,2,3,!1))}this.geometry=to,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Dy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;hu(uu.set(-.5,-.5,0),io,o,no,r,s),hu(ma.set(.5,-.5,0),io,o,no,r,s),hu(cu.set(.5,.5,0),io,o,no,r,s),Og.set(0,0),pf.set(1,0),kg.set(1,1);let a=e.ray.intersectTriangle(uu,ma,cu,!1,da);if(a===null&&(hu(ma.set(-.5,.5,0),io,o,no,r,s),pf.set(0,1),a=e.ray.intersectTriangle(uu,cu,ma,!1,da),a===null))return;const l=e.ray.origin.distanceTo(da);l<e.near||l>e.far||t.push({distance:l,point:da.clone(),uv:gi.getInterpolation(da,uu,ma,cu,Og,pf,kg,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function hu(n,e,t,i,r,s){ro.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(pa.x=s*ro.x-r*ro.y,pa.y=r*ro.x+s*ro.y):pa.copy(ro),n.copy(e),n.x+=pa.x,n.y+=pa.y,n.applyMatrix4(Dy)}const fr=new I,mf=new I,fu=new I,du=new I;class Fy{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mf.copy(e).add(t).multiplyScalar(.5),fu.copy(t).sub(e).normalize(),du.copy(this.origin).sub(mf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(fu),a=du.dot(this.direction),l=-du.dot(fu),u=du.lengthSq(),c=Math.abs(1-o*o);let h,f,p,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const x=1/c;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(mf).addScaledVector(fu,f),p}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,v=t.z-o.z,d=i.x-o.x,g=i.y-o.y,y=i.z-o.z,S=Math.abs(l),b=Math.abs(u),A=Math.abs(c);let _,w,D,P,R,L,G,C,F,$,H,V;if(S>=b&&S>=A?(D=l,L=h,F=m,V=d,l>=0?(_=u,w=c,P=f,R=p,G=x,C=v,$=g,H=y):(_=c,w=u,P=p,R=f,G=v,C=x,$=y,H=g)):b>=A?(D=u,L=f,F=x,V=g,u>=0?(_=c,w=l,P=p,R=h,G=v,C=m,$=y,H=d):(_=l,w=c,P=h,R=p,G=m,C=v,$=d,H=y)):(D=c,L=p,F=v,V=y,c>=0?(_=l,w=u,P=h,R=f,G=m,C=x,$=d,H=g):(_=u,w=l,P=f,R=h,G=x,C=m,$=g,H=d)),D===0)return null;const k=_/D,X=w/D,q=1/D,fe=P-k*L,Pe=R-X*L,ee=G-k*F,W=C-X*F,ue=$-k*V,ae=H-X*V,le=ue*W-ae*ee,Ee=fe*ae-Pe*ue,Ue=ee*Pe-W*fe;if(r){if(le<0||Ee<0||Ue<0)return null}else if((le<0||Ee<0||Ue<0)&&(le>0||Ee>0||Ue>0))return null;const Ne=le+Ee+Ue;if(Ne===0)return null;const Ke=q*(le*L+Ee*F+Ue*V);return(Ne>0?Ke<0:Ke>0)?null:this.at(Ke/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _i extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bg=new xt,xs=new Fy,pu=new Jo,zg=new I,mu=new I,gu=new I,vu=new I,gf=new I,_u=new I,Gg=new I,xu=new I;class Xe extends Tt{constructor(e=new Bt,t=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){_u.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(gf.fromBufferAttribute(h,e),o?_u.addScaledVector(gf,c):_u.addScaledVector(gf.sub(t),c))}t.add(_u)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pu.copy(i.boundingSphere),pu.applyMatrix4(s),xs.copy(e.ray).recast(e.near),!(pu.containsPoint(xs.origin)===!1&&(xs.intersectSphere(pu,zg)===null||xs.origin.distanceToSquared(zg)>(e.far-e.near)**2))&&(Bg.copy(s).invert(),xs.copy(e.ray).applyMatrix4(Bg),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,b=y;S<b;S+=3){const A=a.getX(S),_=a.getX(S+1),w=a.getX(S+2);r=yu(this,d,e,i,u,c,h,A,_,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=m,d=x;v<d;v+=3){const g=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);r=yu(this,o,e,i,u,c,h,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,b=y;S<b;S+=3){const A=S,_=S+1,w=S+2;r=yu(this,d,e,i,u,c,h,A,_,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=m,d=x;v<d;v+=3){const g=v,y=v+1,S=v+2;r=yu(this,o,e,i,u,c,h,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function fE(n,e,t,i,r,s,o,a){let l;if(e.side===ln?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ks,a),l===null)return null;xu.copy(a),xu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(xu);return u<t.near||u>t.far?null:{distance:u,point:xu.clone(),object:n}}function yu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,mu),n.getVertexPosition(l,gu),n.getVertexPosition(u,vu);const c=fE(n,e,t,i,mu,gu,vu,Gg);if(c){const h=new I;gi.getBarycoord(Gg,mu,gu,vu,h),r&&(c.uv=gi.getInterpolatedAttribute(r,a,l,u,h,new ve)),s&&(c.uv1=gi.getInterpolatedAttribute(s,a,l,u,h,new ve)),o&&(c.normal=gi.getInterpolatedAttribute(o,a,l,u,h,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new I,materialIndex:0};gi.getNormal(mu,gu,vu,f.normal),c.face=f,c.barycoord=h}return c}class Oy extends An{constructor(e=null,t=1,i=1,r,s,o,a,l,u=dn,c=dn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hg extends Qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const so=new xt,Vg=new xt,Su=[],Wg=new ps,dE=new xt,ga=new Xe,va=new Jo;class Wc extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),Wg.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(Wg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),va.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,so),Vg.multiplyMatrices(i,so),ga.matrixWorld=Vg,ga.raycast(e,Su);for(let o=0,a=Su.length;o<a;o++){const l=Su[o];l.instanceId=s,l.object=this,t.push(l)}Su.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oy(new Float32Array(r*this.count),r,this.count,Rm,Ui));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ys=new Jo,pE=new ve(.5,.5),Mu=new I;class Ml{constructor(e=new Wr,t=new Wr,i=new Wr,r=new Wr,s=new Wr,o=new Wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],x=s[9],v=s[10],d=s[11],g=s[12],y=s[13],S=s[14],b=s[15];if(r[0].setComponents(u-o,p-c,d-m,b-g).normalize(),r[1].setComponents(u+o,p+c,d+m,b+g).normalize(),r[2].setComponents(u+a,p+h,d+x,b+y).normalize(),r[3].setComponents(u-a,p-h,d-x,b-y).normalize(),i)r[4].setComponents(l,f,v,S).normalize(),r[5].setComponents(u-l,p-f,d-v,b-S).normalize();else if(r[4].setComponents(u-l,p-f,d-v,b-S).normalize(),t===Fi)r[5].setComponents(u+l,p+f,d+v,b+S).normalize();else if(t===Sl)r[5].setComponents(l,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);const t=pE.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Mu.x=r.normal.x>0?e.max.x:e.min.x,Mu.y=r.normal.y>0?e.max.y:e.min.y,Mu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xg=new xt;class Bm{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Xg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ml),i[r].setFromProjectionMatrix(Xg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ml),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Bm().copy(this)}}class zm extends sr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yg=new xt,hp=new Fy,wu=new Jo,Eu=new I;class ky extends Tt{constructor(e=new Bt,t=new zm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wu.copy(i.boundingSphere),wu.applyMatrix4(r),wu.radius+=s,e.ray.intersectsSphere(wu)===!1)return;Yg.copy(r).invert(),hp.copy(e.ray).applyMatrix4(Yg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,x=p;m<x;m++){const v=u.getX(m);Eu.fromBufferAttribute(h,v),qg(Eu,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,x=p;m<x;m++)Eu.fromBufferAttribute(h,m),qg(Eu,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qg(n,e,t,i,r,s,o){const a=hp.distanceSqToPoint(n);if(a<t){const l=new I;hp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class By extends An{constructor(e=[],t=Bo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mE extends An{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vo extends An{constructor(e,t,i=nr,r,s,o,a=dn,l=dn,u,c=cs,h=1){if(c!==cs&&c!==Qr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Um(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zy extends Vo{constructor(e,t=nr,i=Bo,r,s,o=dn,a=dn,l,u=cs){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gy extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class tr extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2));function m(x,v,d,g,y,S,b,A,_,w,D){const P=S/_,R=b/w,L=S/2,G=b/2,C=A/2,F=_+1,$=w+1;let H=0,V=0;const k=new I;for(let X=0;X<$;X++){const q=X*R-G;for(let fe=0;fe<F;fe++){const Pe=fe*P-L;k[x]=Pe*g,k[v]=q*y,k[d]=C,u.push(k.x,k.y,k.z),k[x]=0,k[v]=0,k[d]=A>0?1:-1,c.push(k.x,k.y,k.z),h.push(fe/_),h.push(1-X/w),H+=1}}for(let X=0;X<w;X++)for(let q=0;q<_;q++){const fe=f+q+F*X,Pe=f+q+F*(X+1),ee=f+(q+1)+F*(X+1),W=f+(q+1)+F*X;l.push(fe,Pe,W),l.push(Pe,ee,W),V+=6}a.addGroup(p,V,D),p+=V,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class mh extends Bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new I,c=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let m=0;const x=[],v=i/2;let d=0;g(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2));function g(){const S=new I,b=new I;let A=0;const _=(t-e)/i;for(let w=0;w<=s;w++){const D=[],P=w/s,R=P*(t-e)+e;for(let L=0;L<=r;L++){const G=L/r,C=G*l+a,F=Math.sin(C),$=Math.cos(C);b.x=R*F,b.y=-P*i+v,b.z=R*$,h.push(b.x,b.y,b.z),S.set(F,_,$).normalize(),f.push(S.x,S.y,S.z),p.push(G,1-P),D.push(m++)}x.push(D)}for(let w=0;w<r;w++)for(let D=0;D<s;D++){const P=x[D][w],R=x[D+1][w],L=x[D+1][w+1],G=x[D][w+1];(e>0||D!==0)&&(c.push(P,R,G),A+=3),(t>0||D!==s-1)&&(c.push(R,L,G),A+=3)}u.addGroup(d,A,0),d+=A}function y(S){const b=m,A=new ve,_=new I;let w=0;const D=S===!0?e:t,P=S===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,v*P,0),f.push(0,P,0),p.push(.5,.5),m++;const R=m;for(let L=0;L<=r;L++){const C=L/r*l+a,F=Math.cos(C),$=Math.sin(C);_.x=D*$,_.y=v*P,_.z=D*F,h.push(_.x,_.y,_.z),f.push(0,P,0),A.x=F*.5+.5,A.y=$*.5*P+.5,p.push(A.x,A.y),m++}for(let L=0;L<r;L++){const G=b+L,C=R+L;S===!0?c.push(C,C+1,G):c.push(C+1,C,G),w+=3}u.addGroup(d,w,S===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gm extends Ct{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ve:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,r=[],s=[],o=[],a=new I,l=new xt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(rt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(rt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hm extends zi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gE extends Hm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const $g=new I,Kg=new I,vf=new Vm,_f=new Vm,xf=new Vm;class Hy extends zi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Kg.subVectors(r[0],r[1]).add(r[0]),u=Kg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:($g.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=$g),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(c),p);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),vf.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,x,v),_f.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,x,v),xf.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,x,v)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),_f.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),xf.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(vf.calc(l),_f.calc(l),xf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function vE(n,e){const t=1-n;return t*t*e}function _E(n,e){return 2*(1-n)*n*e}function xE(n,e){return n*n*e}function Za(n,e,t,i){return vE(n,e)+_E(n,t)+xE(n,i)}function yE(n,e){const t=1-n;return t*t*t*e}function SE(n,e){const t=1-n;return 3*t*t*n*e}function ME(n,e){return 3*(1-n)*n*n*e}function wE(n,e){return n*n*n*e}function Ja(n,e,t,i,r){return yE(n,e)+SE(n,t)+ME(n,i)+wE(n,r)}class Vy extends zi{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ja(e,r.x,s.x,o.x,a.x),Ja(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class EE extends zi{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ja(e,r.x,s.x,o.x,a.x),Ja(e,r.y,s.y,o.y,a.y),Ja(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wy extends zi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class TE extends zi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xy extends zi{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Za(e,r.x,s.x,o.x),Za(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yy extends zi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Za(e,r.x,s.x,o.x),Za(e,r.y,s.y,o.y),Za(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qy extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Zg(a,l.x,u.x,c.x,h.x),Zg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ve().fromArray(r))}return this}}var Xc=Object.freeze({__proto__:null,ArcCurve:gE,CatmullRomCurve3:Hy,CubicBezierCurve:Vy,CubicBezierCurve3:EE,EllipseCurve:Hm,LineCurve:Wy,LineCurve3:TE,QuadraticBezierCurve:Xy,QuadraticBezierCurve3:Yy,SplineCurve:qy});class AE extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Xc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Wo extends AE{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Wy(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Xy(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Vy(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new qy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Hm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Is extends Wo{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Wo().fromJSON(r))}return this}}function bE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=$y(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=IE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return wl(s,o,t,a,l,u,0),o}function $y(n,e,t,i,r){let s;if(r===VE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Jg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Jg(o/i|0,n[o],n[o+1],s);return s&&Xo(s,s.next)&&(Tl(s),s=s.next),s}function zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xo(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Tl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&OE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?CE(n,i,r,s):RE(n)){e.push(l.i,n.i,u.i),Tl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=PE(zs(n),e),wl(n,e,t,i,r,s,2)):o===2&&LE(n,e,t,i,r,s):wl(zs(n),e,t,i,r,s,1);break}}}function RE(n){const e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=p&&Ia(r,a,s,l,o,u,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function CE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Dt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),m=Math.min(c,h,f),x=Math.max(a,l,u),v=Math.max(c,h,f),d=fp(p,m,e,t,i),g=fp(x,v,e,t,i);let y=n.prevZ,S=n.nextZ;for(;y&&y.z>=d&&S&&S.z<=g;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Ia(a,c,l,h,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=x&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&Ia(a,c,l,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Ia(a,c,l,h,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=g;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&Ia(a,c,l,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function PE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Xo(i,r)&&Zy(i,t,t.next,r)&&El(i,r)&&El(r,i)&&(e.push(i.i,t.i,r.i),Tl(t),Tl(t.next),t=n=r),t=t.next}while(t!==n);return zs(t)}function LE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zE(o,a)){let l=Jy(o,a);o=zs(o,o.next),l=zs(l,l.next),wl(o,e,t,i,r,s,0),wl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function IE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=$y(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(BE(u))}r.sort(NE);for(let s=0;s<r.length;s++)t=DE(r[s],t);return t}function NE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function DE(n,e){const t=UE(n,e);if(!t)return e;const i=Jy(t,n);return zs(i,i.next),zs(t,t.next)}function UE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Xo(n,t))return t;do{if(Xo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ky(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);El(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&FE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function FE(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function OE(n,e,t,i){let r=n;do r.z===0&&(r.z=fp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,kE(r)}function kE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function fp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function BE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ky(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ia(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Ky(n,e,t,i,r,s,o,a)}function zE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!GE(n,e)&&(El(n,e)&&El(e,n)&&HE(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Xo(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xo(n,e){return n.x===e.x&&n.y===e.y}function Zy(n,e,t,i){const r=Au(Dt(n,e,t)),s=Au(Dt(n,e,i)),o=Au(Dt(t,i,n)),a=Au(Dt(t,i,e));return!!(r!==s&&o!==a||r===0&&Tu(n,t,e)||s===0&&Tu(n,i,e)||o===0&&Tu(t,n,i)||a===0&&Tu(t,e,i))}function Tu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Au(n){return n>0?1:n<0?-1:0}function GE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Zy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function El(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function HE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Jy(n,e){const t=dp(n.i,n.x,n.y),i=dp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Jg(n,e,t,i){const r=dp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Tl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function VE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class WE{static triangulate(e,t,i=2){return bE(e,t,i)}}class wo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return wo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Qg(e),jg(i,e);let o=e.length;t.forEach(Qg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,jg(i,t[l]);const a=WE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Qg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function jg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class as extends Bt{constructor(e=new Is([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:XE;let y,S=!1,b,A,_,w;if(d){y=d.getSpacedPoints(c),S=!0,f=!1;const Q=d.isCatmullRomCurve3?d.closed:!1;b=d.computeFrenetFrames(c,Q),A=new I,_=new I,w=new I}f||(v=0,p=0,m=0,x=0);const D=a.extractPoints(u);let P=D.shape;const R=D.holes;if(!wo.isClockWise(P)){P=P.reverse();for(let Q=0,me=R.length;Q<me;Q++){const ce=R[Q];wo.isClockWise(ce)&&(R[Q]=ce.reverse())}}function G(Q){const ce=10000000000000001e-36;let de=Q[0];for(let xe=1;xe<=Q.length;xe++){const qe=xe%Q.length,Oe=Q[qe],Ze=Oe.x-de.x,Qe=Oe.y-de.y,tt=Ze*Ze+Qe*Qe,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(de.x),Math.abs(de.y)),St=ce*B*B;if(tt<=St){Q.splice(qe,1),xe--;continue}de=Oe}}G(P),R.forEach(G);const C=R.length,F=P;for(let Q=0;Q<C;Q++){const me=R[Q];P=P.concat(me)}function $(Q,me,ce){return me||dt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(me,ce)}const H=P.length;function V(Q,me,ce){let de,xe,qe;const Oe=Q.x-me.x,Ze=Q.y-me.y,Qe=ce.x-Q.x,tt=ce.y-Q.y,B=Oe*Oe+Ze*Ze,St=Oe*tt-Ze*Qe;if(Math.abs(St)>Number.EPSILON){const $e=Math.sqrt(B),st=Math.sqrt(Qe*Qe+tt*tt),Te=me.x-Ze/$e,ht=me.y+Oe/$e,De=ce.x-tt/st,Ye=ce.y+Qe/st,E=((De-Te)*tt-(Ye-ht)*Qe)/(Oe*tt-Ze*Qe);de=Te+Oe*E-Q.x,xe=ht+Ze*E-Q.y;const M=de*de+xe*xe;if(M<=2)return new ve(de,xe);qe=Math.sqrt(M/2)}else{let $e=!1;Oe>Number.EPSILON?Qe>Number.EPSILON&&($e=!0):Oe<-Number.EPSILON?Qe<-Number.EPSILON&&($e=!0):Math.sign(Ze)===Math.sign(tt)&&($e=!0),$e?(de=-Ze,xe=Oe,qe=Math.sqrt(B)):(de=Oe,xe=Ze,qe=Math.sqrt(B/2))}return new ve(de/qe,xe/qe)}const k=[];for(let Q=0,me=F.length,ce=me-1,de=Q+1;Q<me;Q++,ce++,de++)ce===me&&(ce=0),de===me&&(de=0),k[Q]=V(F[Q],F[ce],F[de]);const X=[];let q,fe=k.concat();for(let Q=0,me=C;Q<me;Q++){const ce=R[Q];q=[];for(let de=0,xe=ce.length,qe=xe-1,Oe=de+1;de<xe;de++,qe++,Oe++)qe===xe&&(qe=0),Oe===xe&&(Oe=0),q[de]=V(ce[de],ce[qe],ce[Oe]);X.push(q),fe=fe.concat(q)}let Pe;if(v===0)Pe=wo.triangulateShape(F,R);else{const Q=[],me=[];for(let ce=0;ce<v;ce++){const de=ce/v,xe=p*Math.cos(de*Math.PI/2),qe=m*Math.sin(de*Math.PI/2)+x;for(let Oe=0,Ze=F.length;Oe<Ze;Oe++){const Qe=$(F[Oe],k[Oe],qe);Ee(Qe.x,Qe.y,-xe),de===0&&Q.push(Qe)}for(let Oe=0,Ze=C;Oe<Ze;Oe++){const Qe=R[Oe];q=X[Oe];const tt=[];for(let B=0,St=Qe.length;B<St;B++){const $e=$(Qe[B],q[B],qe);Ee($e.x,$e.y,-xe),de===0&&tt.push($e)}de===0&&me.push(tt)}}Pe=wo.triangulateShape(Q,me)}const ee=Pe.length,W=m+x;for(let Q=0;Q<H;Q++){const me=f?$(P[Q],fe[Q],W):P[Q];S?(_.copy(b.normals[0]).multiplyScalar(me.x),A.copy(b.binormals[0]).multiplyScalar(me.y),w.copy(y[0]).add(_).add(A),Ee(w.x,w.y,w.z)):Ee(me.x,me.y,0)}for(let Q=1;Q<=c;Q++)for(let me=0;me<H;me++){const ce=f?$(P[me],fe[me],W):P[me];S?(_.copy(b.normals[Q]).multiplyScalar(ce.x),A.copy(b.binormals[Q]).multiplyScalar(ce.y),w.copy(y[Q]).add(_).add(A),Ee(w.x,w.y,w.z)):Ee(ce.x,ce.y,h/c*Q)}for(let Q=v-1;Q>=0;Q--){const me=Q/v,ce=p*Math.cos(me*Math.PI/2),de=m*Math.sin(me*Math.PI/2)+x;for(let xe=0,qe=F.length;xe<qe;xe++){const Oe=$(F[xe],k[xe],de);Ee(Oe.x,Oe.y,h+ce)}for(let xe=0,qe=R.length;xe<qe;xe++){const Oe=R[xe];q=X[xe];for(let Ze=0,Qe=Oe.length;Ze<Qe;Ze++){const tt=$(Oe[Ze],q[Ze],de);S?Ee(tt.x,tt.y+y[c-1].y,y[c-1].x+ce):Ee(tt.x,tt.y,h+ce)}}}ue(),ae();function ue(){const Q=r.length/3;if(f){let me=0,ce=H*me;for(let de=0;de<ee;de++){const xe=Pe[de];Ue(xe[2]+ce,xe[1]+ce,xe[0]+ce)}me=c+v*2,ce=H*me;for(let de=0;de<ee;de++){const xe=Pe[de];Ue(xe[0]+ce,xe[1]+ce,xe[2]+ce)}}else{for(let me=0;me<ee;me++){const ce=Pe[me];Ue(ce[2],ce[1],ce[0])}for(let me=0;me<ee;me++){const ce=Pe[me];Ue(ce[0]+H*c,ce[1]+H*c,ce[2]+H*c)}}i.addGroup(Q,r.length/3-Q,0)}function ae(){const Q=r.length/3;let me=0;le(F,me),me+=F.length;for(let ce=0,de=R.length;ce<de;ce++){const xe=R[ce];le(xe,me),me+=xe.length}i.addGroup(Q,r.length/3-Q,1)}function le(Q,me){let ce=Q.length;for(;--ce>=0;){const de=ce;let xe=ce-1;xe<0&&(xe=Q.length-1);for(let qe=0,Oe=c+v*2;qe<Oe;qe++){const Ze=H*qe,Qe=H*(qe+1),tt=me+de+Ze,B=me+xe+Ze,St=me+xe+Qe,$e=me+de+Qe;Ne(tt,B,St,$e)}}}function Ee(Q,me,ce){l.push(Q),l.push(me),l.push(ce)}function Ue(Q,me,ce){Ke(Q),Ke(me),Ke(ce);const de=r.length/3,xe=g.generateTopUV(i,r,de-3,de-2,de-1);Fe(xe[0]),Fe(xe[1]),Fe(xe[2])}function Ne(Q,me,ce,de){Ke(Q),Ke(me),Ke(de),Ke(me),Ke(ce),Ke(de);const xe=r.length/3,qe=g.generateSideWallUV(i,r,xe-6,xe-3,xe-2,xe-1);Fe(qe[0]),Fe(qe[1]),Fe(qe[3]),Fe(qe[1]),Fe(qe[2]),Fe(qe[3])}function Ke(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function Fe(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return YE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Xc[r.type]().fromJSON(r)),new as(i,e.options)}}const XE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ve(s,o),new ve(a,l),new ve(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],x=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new ve(o,1-l),new ve(u,1-h),new ve(f,1-m),new ve(x,1-d)]:[new ve(a,1-l),new ve(c,1-h),new ve(p,1-m),new ve(v,1-d)]}};function YE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Al extends Bt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new I,f=new ve,p=new I,m=new I,x=new I;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let g=0;g<=t;g++){const y=i+g*c*r,S=Math.sin(y),b=Math.cos(y);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*S,h.y=e[A].y,h.z=e[A].x*b,o.push(h.x,h.y,h.z),f.x=g/t,f.y=A/(e.length-1),a.push(f.x,f.y);const _=l[3*A+0]*S,w=l[3*A+1],D=l[3*A+0]*b;u.push(_,w,D)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const S=y+g*e.length,b=S,A=S+e.length,_=S+e.length+1,w=S+1;s.push(b,A,w),s.push(_,w,A)}this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Al(e.points,e.segments,e.phiStart,e.phiLength)}}class Zt extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],m=[],x=[],v=[];for(let d=0;d<c;d++){const g=d*f-o;for(let y=0;y<u;y++){const S=y*h-s;m.push(S,-g,0),x.push(0,0,1),v.push(y/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const y=g+u*d,S=g+u*(d+1),b=g+1+u*(d+1),A=g+1+u*d;p.push(y,S,A),p.push(S,b,A)}this.setIndex(p),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wm extends Bt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const f=(t-e)/r,p=new I,m=new ve;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}h+=f}for(let x=0;x<r;x++){const v=x*(i+1);for(let d=0;d<i;d++){const g=d+v,y=g,S=g+i+1,b=g+i+2,A=g+1;a.push(y,S,A),a.push(S,b,A)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zt extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new I,f=new I,p=[],m=[],x=[],v=[];for(let d=0;d<=i;d++){const g=[],y=d/i,S=o+y*a,b=e*Math.cos(S),A=Math.sqrt(e*e-b*b);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const D=w/t,P=r+D*s;h.x=-A*Math.cos(P),h.y=b,h.z=A*Math.sin(P),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),v.push(D+_,1-y),g.push(u++)}c.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const y=c[d][g+1],S=c[d][g],b=c[d+1][g],A=c[d+1][g+1];(d!==0||o>0)&&p.push(y,S,A),(d!==i-1||l<Math.PI)&&p.push(S,b,A)}this.setIndex(p),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ni extends Bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new I,p=new I,m=new I;for(let x=0;x<=i;x++){const v=o+x/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(p,f).normalize(),c.push(m.x,m.y,m.z),h.push(d/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const d=(r+1)*x+v-1,g=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,S=(r+1)*x+v;l.push(d,g,S),l.push(g,y,S)}this.setIndex(l),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class gh extends Bt{constructor(e=new Yy(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,u=new ve;let c=new I;const h=[],f=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2));function x(){for(let y=0;y<t;y++)v(y);v(s===!1?t:0),g(),d()}function v(y){c=e.getPointAt(y/t,c);const S=o.normals[y],b=o.binormals[y];for(let A=0;A<=r;A++){const _=A/r*Math.PI*2,w=Math.sin(_),D=-Math.cos(_);l.x=D*S.x+w*b.x,l.y=D*S.y+w*b.y,l.z=D*S.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let S=1;S<=r;S++){const b=(r+1)*(y-1)+(S-1),A=(r+1)*y+(S-1),_=(r+1)*y+S,w=(r+1)*(y-1)+S;m.push(b,A,w),m.push(A,_,w)}}function g(){for(let y=0;y<=t;y++)for(let S=0;S<=r;S++)u.x=y/t,u.y=S/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new gh(new Xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Yo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(ev(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ev(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=Yo(n[t]);for(const r in i)e[r]=i[r]}return e}function ev(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const bl={clone:Yo,merge:In};var $E=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,KE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$E,this.fragmentShader=KE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yo(e.uniforms),this.uniformsGroups=qE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(r.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class jy extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vt extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ZE extends sr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=fh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tv extends sr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ve(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class JE extends sr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=fh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class QE extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jE extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ul extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class eS extends Ul{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const yf=new xt,nv=new I,iv=new I;class Xm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ml,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nv.setFromMatrixPosition(e.matrixWorld),t.position.copy(nv),iv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Sl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bu=new I,Ru=new rr,Vi=new I;class tS extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bu,Ru,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Ru,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bu,Ru,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Ru,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Br=new I,rv=new ve,sv=new ve;class Gn extends tS{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,rv,sv),t.subVectors(sv,rv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class eT extends Xm{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Ho*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class tT extends Ul{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new eT}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class nT extends Xm{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class nS extends Ul{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new nT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ym extends tS{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class iT extends Xm{constructor(){super(new Ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yc extends Ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new iT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const oo=-90,ao=1;class pp extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(oo,ao,e,t);r.layers=this.layers,this.add(r);const s=new Gn(oo,ao,e,t);s.layers=this.layers,this.add(s);const o=new Gn(oo,ao,e,t);o.layers=this.layers,this.add(o);const a=new Gn(oo,ao,e,t);a.layers=this.layers,this.add(a);const l=new Gn(oo,ao,e,t);l.layers=this.layers,this.add(l);const u=new Gn(oo,ao,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class rT extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class sT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=oT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function oT(){this._document.hidden===!1&&this.reset()}function ov(n,e,t,i){const r=aT(i);switch(t){case Sy:return n*e;case Rm:return n*e/r.components*r.byteLength;case Cm:return n*e/r.components*r.byteLength;case Bs:return n*e*2/r.components*r.byteLength;case Pm:return n*e*2/r.components*r.byteLength;case My:return n*e*3/r.components*r.byteLength;case Ji:return n*e*4/r.components*r.byteLength;case Lm:return n*e*4/r.components*r.byteLength;case rc:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:case kd:return Math.max(n,16)*Math.max(e,8)/4;case Ud:case Od:return Math.max(n,8)*Math.max(e,8)/2;case Bd:case zd:case Hd:case Vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gd:case Oc:case Wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $d:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ep:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case np:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ip:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sp:case op:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lp:case up:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kc:case cp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aT(n){switch(n){case ii:case vy:return{byteLength:1,components:1};case yl:case _y:case Fn:return{byteLength:2,components:1};case Am:case bm:return{byteLength:2,components:4};case nr:case Tm:case Ui:return{byteLength:4,components:1};case xy:case yy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_m}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_m);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iS(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lT(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const x=h[p];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var uT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cT=`#ifdef USE_ALPHAHASH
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
#endif`,hT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mT=`#ifdef USE_AOMAP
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
#endif`,gT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vT=`#ifdef USE_BATCHING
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
#endif`,_T=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ST=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MT=`#ifdef USE_IRIDESCENCE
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
#endif`,wT=`#ifdef USE_BUMPMAP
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
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,LT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,IT=`#define PI 3.141592653589793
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
} // validated`,NT=`vec3 transformedNormal = objectNormal;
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
#endif`,DT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kT="gl_FragColor = linearToOutputTexel( gl_FragColor );",BT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zT=`#ifdef USE_ENVMAP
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
#endif`,GT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,VT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WT=`#ifdef USE_ENVMAP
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
#endif`,XT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KT=`#ifdef USE_GRADIENTMAP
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
}`,ZT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,QT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s2=`PhysicalMaterial material;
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
#endif`,o2=`uniform sampler2D dfgLUT;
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
}`,a2=`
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
#endif`,l2=`#if defined( RE_IndirectDiffuse )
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
#endif`,u2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,h2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_2=`#if defined( USE_POINTS_UV )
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
#endif`,x2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M2=`#if defined( USE_MORPHCOLORS )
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
#endif`,w2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E2=`#ifdef USE_MORPHTARGETS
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
#endif`,T2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L2=`#ifdef USE_NORMALMAP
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
#endif`,I2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q2=`float getShadowMask() {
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
}`,$2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,Z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J2=`#ifdef USE_SKINNING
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
#endif`,Q2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nA=`#ifdef USE_TRANSMISSION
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
#endif`,iA=`#ifdef USE_TRANSMISSION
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
#endif`,rA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uA=`uniform sampler2D t2D;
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
}`,cA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hA=`uniform float backgroundBlurriness;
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pA=`#include <common>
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
}`,mA=`#if DEPTH_PACKING == 3200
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
}`,gA=`#define DISTANCE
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
}`,vA=`#define DISTANCE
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
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yA=`uniform float scale;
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
}`,SA=`uniform vec3 diffuse;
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
}`,MA=`#include <common>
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
}`,wA=`uniform vec3 diffuse;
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
}`,EA=`#define LAMBERT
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
}`,TA=`#define LAMBERT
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
}`,AA=`#define MATCAP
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
}`,bA=`#define MATCAP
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
}`,RA=`#define NORMAL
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
}`,CA=`#define NORMAL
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
}`,PA=`#define PHONG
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
}`,LA=`#define PHONG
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
}`,IA=`#define STANDARD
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
}`,NA=`#define STANDARD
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
}`,DA=`#define TOON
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
}`,UA=`#define TOON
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
}`,FA=`uniform float size;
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
}`,OA=`uniform vec3 diffuse;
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
}`,kA=`#include <common>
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
}`,BA=`uniform vec3 color;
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
}`,zA=`uniform float rotation;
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
}`,GA=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:uT,alphahash_pars_fragment:cT,alphamap_fragment:hT,alphamap_pars_fragment:fT,alphatest_fragment:dT,alphatest_pars_fragment:pT,aomap_fragment:mT,aomap_pars_fragment:gT,batching_pars_vertex:vT,batching_vertex:_T,begin_vertex:xT,beginnormal_vertex:yT,bsdfs:ST,iridescence_fragment:MT,bumpmap_pars_fragment:wT,clipping_planes_fragment:ET,clipping_planes_pars_fragment:TT,clipping_planes_pars_vertex:AT,clipping_planes_vertex:bT,color_fragment:RT,color_pars_fragment:CT,color_pars_vertex:PT,color_vertex:LT,common:IT,defaultnormal_vertex:NT,displacementmap_pars_vertex:DT,displacementmap_vertex:UT,emissivemap_fragment:FT,emissivemap_pars_fragment:OT,colorspace_fragment:kT,colorspace_pars_fragment:BT,envmap_fragment:zT,envmap_common_pars_fragment:GT,envmap_pars_fragment:HT,envmap_pars_vertex:VT,envmap_physical_pars_fragment:e2,envmap_vertex:WT,fog_vertex:XT,fog_pars_vertex:YT,fog_fragment:qT,fog_pars_fragment:$T,gradientmap_pars_fragment:KT,lightmap_pars_fragment:ZT,lights_lambert_fragment:JT,lights_lambert_pars_fragment:QT,lights_pars_begin:jT,lights_toon_fragment:t2,lights_toon_pars_fragment:n2,lights_phong_fragment:i2,lights_phong_pars_fragment:r2,lights_physical_fragment:s2,lights_physical_pars_fragment:o2,lights_fragment_begin:a2,lights_fragment_maps:l2,lights_fragment_end:u2,lightprobes_pars_fragment:c2,logdepthbuf_fragment:h2,logdepthbuf_pars_fragment:f2,logdepthbuf_pars_vertex:d2,logdepthbuf_vertex:p2,map_fragment:m2,map_pars_fragment:g2,map_particle_fragment:v2,map_particle_pars_fragment:_2,metalnessmap_fragment:x2,metalnessmap_pars_fragment:y2,morphinstance_vertex:S2,morphcolor_vertex:M2,morphnormal_vertex:w2,morphtarget_pars_vertex:E2,morphtarget_vertex:T2,normal_fragment_begin:A2,normal_fragment_maps:b2,normal_pars_fragment:R2,normal_pars_vertex:C2,normal_vertex:P2,normalmap_pars_fragment:L2,clearcoat_normal_fragment_begin:I2,clearcoat_normal_fragment_maps:N2,clearcoat_pars_fragment:D2,iridescence_pars_fragment:U2,opaque_fragment:F2,packing:O2,premultiplied_alpha_fragment:k2,project_vertex:B2,dithering_fragment:z2,dithering_pars_fragment:G2,roughnessmap_fragment:H2,roughnessmap_pars_fragment:V2,shadowmap_pars_fragment:W2,shadowmap_pars_vertex:X2,shadowmap_vertex:Y2,shadowmask_pars_fragment:q2,skinbase_vertex:$2,skinning_pars_vertex:K2,skinning_vertex:Z2,skinnormal_vertex:J2,specularmap_fragment:Q2,specularmap_pars_fragment:j2,tonemapping_fragment:eA,tonemapping_pars_fragment:tA,transmission_fragment:nA,transmission_pars_fragment:iA,uv_pars_fragment:rA,uv_pars_vertex:sA,uv_vertex:oA,worldpos_vertex:aA,background_vert:lA,background_frag:uA,backgroundCube_vert:cA,backgroundCube_frag:hA,cube_vert:fA,cube_frag:dA,depth_vert:pA,depth_frag:mA,distance_vert:gA,distance_frag:vA,equirect_vert:_A,equirect_frag:xA,linedashed_vert:yA,linedashed_frag:SA,meshbasic_vert:MA,meshbasic_frag:wA,meshlambert_vert:EA,meshlambert_frag:TA,meshmatcap_vert:AA,meshmatcap_frag:bA,meshnormal_vert:RA,meshnormal_frag:CA,meshphong_vert:PA,meshphong_frag:LA,meshphysical_vert:IA,meshphysical_frag:NA,meshtoon_vert:DA,meshtoon_frag:UA,points_vert:FA,points_frag:OA,shadow_vert:kA,shadow_frag:BA,sprite_vert:zA,sprite_frag:GA},Le={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ki={basic:{uniforms:In([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:In([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:In([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:In([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:In([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:In([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:In([Le.points,Le.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:In([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:In([Le.common,Le.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:In([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:In([Le.sprite,Le.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:In([Le.common,Le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:In([Le.lights,Le.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ki.physical={uniforms:In([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Cu={r:0,b:0,g:0},HA=new xt,rS=new je;rS.set(-1,0,0,0,1,0,0,0,1);function VA(n,e,t,i,r,s){const o=new Ve(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const S=g.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(g){let y=!1;const S=p(g);S===null?v(o,a):S&&S.isColor&&(v(S,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(g,y){const S=p(y);S&&S.isCubeTexture?(u===void 0&&(u=new Xe(new tr(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Yo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(HA.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(rS),u.material.toneMapped=ut.getTransfer(S.colorSpace)!==gt,(c!==S||h!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Xe(new Zt(2,2),new on({name:"BackgroundMaterial",uniforms:Yo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==gt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(Cu,Qy(n)),t.buffers.color.setClear(Cu.r,Cu.g,Cu.b,y,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:x,dispose:d}}function WA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(R,L,G,C,F){let $=!1;const H=h(R,C,G,L);s!==H&&(s=H,u(s.object)),$=p(R,C,G,F),$&&m(R,C,G,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(R,L,G,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function u(R){return n.bindVertexArray(R)}function c(R){return n.deleteVertexArray(R)}function h(R,L,G,C){const F=C.wireframe===!0;let $=i[L.id];$===void 0&&($={},i[L.id]=$);const H=R.isInstancedMesh===!0?R.id:0;let V=$[H];V===void 0&&(V={},$[H]=V);let k=V[G.id];k===void 0&&(k={},V[G.id]=k);let X=k[F];return X===void 0&&(X=f(l()),k[F]=X),X}function f(R){const L=[],G=[],C=[];for(let F=0;F<t;F++)L[F]=0,G[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,L,G,C){const F=s.attributes,$=L.attributes;let H=0;const V=G.getAttributes();for(const k in V)if(V[k].location>=0){const q=F[k];let fe=$[k];if(fe===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),q===void 0||q.attribute!==fe||fe&&q.data!==fe.data)return!0;H++}return s.attributesNum!==H||s.index!==C}function m(R,L,G,C){const F={},$=L.attributes;let H=0;const V=G.getAttributes();for(const k in V)if(V[k].location>=0){let q=$[k];q===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));const fe={};fe.attribute=q,q&&q.data&&(fe.data=q.data),F[k]=fe,H++}s.attributes=F,s.attributesNum=H,s.index=C}function x(){const R=s.newAttributes;for(let L=0,G=R.length;L<G;L++)R[L]=0}function v(R){d(R,0)}function d(R,L){const G=s.newAttributes,C=s.enabledAttributes,F=s.attributeDivisors;G[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),F[R]!==L&&(n.vertexAttribDivisor(R,L),F[R]=L)}function g(){const R=s.newAttributes,L=s.enabledAttributes;for(let G=0,C=L.length;G<C;G++)L[G]!==R[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function y(R,L,G,C,F,$,H){H===!0?n.vertexAttribIPointer(R,L,G,F,$):n.vertexAttribPointer(R,L,G,C,F,$)}function S(R,L,G,C){x();const F=C.attributes,$=G.getAttributes(),H=L.defaultAttributeValues;for(const V in $){const k=$[V];if(k.location>=0){let X=F[V];if(X===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){const q=X.normalized,fe=X.itemSize,Pe=e.get(X);if(Pe===void 0)continue;const ee=Pe.buffer,W=Pe.type,ue=Pe.bytesPerElement,ae=W===n.INT||W===n.UNSIGNED_INT||X.gpuType===Tm;if(X.isInterleavedBufferAttribute){const le=X.data,Ee=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Ue=X.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ne=0;Ne<k.locationSize;Ne++)d(k.location+Ne,le.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ne=0;Ne<k.locationSize;Ne++)v(k.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ne=0;Ne<k.locationSize;Ne++)y(k.location+Ne,fe/k.locationSize,W,q,Ee*ue,(Ue+fe/k.locationSize*Ne)*ue,ae)}else{if(X.isInstancedBufferAttribute){for(let le=0;le<k.locationSize;le++)d(k.location+le,X.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let le=0;le<k.locationSize;le++)v(k.location+le);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let le=0;le<k.locationSize;le++)y(k.location+le,fe/k.locationSize,W,q,fe*ue,fe/k.locationSize*le*ue,ae)}}else if(H!==void 0){const q=H[V];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(k.location,q);break;case 3:n.vertexAttrib3fv(k.location,q);break;case 4:n.vertexAttrib4fv(k.location,q);break;default:n.vertexAttrib1fv(k.location,q)}}}}g()}function b(){D();for(const R in i){const L=i[R];for(const G in L){const C=L[G];for(const F in C){const $=C[F];for(const H in $)c($[H].object),delete $[H];delete C[F]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;const L=i[R.id];for(const G in L){const C=L[G];for(const F in C){const $=C[F];for(const H in $)c($[H].object),delete $[H];delete C[F]}}delete i[R.id]}function _(R){for(const L in i){const G=i[L];for(const C in G){const F=G[C];if(F[R.id]===void 0)continue;const $=F[R.id];for(const H in $)c($[H].object),delete $[H];delete F[R.id]}}}function w(R){for(const L in i){const G=i[L],C=R.isInstancedMesh===!0?R.id:0,F=G[C];if(F!==void 0){for(const $ in F){const H=F[$];for(const V in H)c(H[V].object),delete H[V];delete F[$]}delete G[C],Object.keys(G).length===0&&delete i[L]}}}function D(){P(),o=!0,s!==r&&(s=r,u(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:v,disableUnusedAttributes:g}}function XA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function YA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Ji&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Ui&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:S,maxSamples:b,samples:A}}function qA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Wr,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,x=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,y=g*4;let S=d.clippingState||null;l.value=S,S=c(m,f,y,p);for(let b=0;b!==y;++b)S[b]=t[b];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,m){const x=h!==null?h.length:0;let v=null;if(x!==0){if(v=l.value,m!==!0||v===null){const d=p+x*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,S=p;y!==x;++y,S+=4)o.copy(h[y]).applyMatrix4(g,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class qm extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new By(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tr(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:Yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ls});s.uniforms.tEquirect.value=t;const o=new Xe(r,s),a=t.minFilter;return t.minFilter===Jr&&(t.minFilter=Vn),new pp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const av=256,$A=3,KA=20,sS=256,oS=16,ZA=3,JA=new I,QA=new Ve;class Rl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pp(1,10,null),this._boxMesh=new Xe(new tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=JA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(QA));const v=new pp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(av,Ry(e))}_fromTexture(e,t){e.mapping===Bo||e.mapping===_l?this._setSize(e.image.length===0?av:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=lv(e,!1,!1),i=Math.log2(e)-$A;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bo||e.mapping===_l?(this._cubemapMaterial===null&&(this._cubemapMaterial=cv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jA(),this._integrationMaterial=eb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/oS);for(let o=0;o<=i;o++){const a=Rl.lodToRoughness(o,i);if(o>i-ZA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(sS*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function lv(n,e,t){return new qm(n,{minFilter:Jr,generateMipmaps:e,type:Fn,colorSpace:Bc,depthBuffer:t})}function Fl(n,e,t){return new on({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:ln,blending:Ls,depthTest:!1,depthWrite:!1})}function jA(){return Fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sS}u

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
	`)}function eb(){return Fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oS}},`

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
	`)}function tb(){return Fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${KA}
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
	`)}function uv(){return Fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cv(){return Fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Xh||p===Yh)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new qm(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===Xh||p===Yh,x=p===Bo||p===_l;if(m||x){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Rl(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const g=f.image;return m&&g&&g.height>0||x&&g&&l(g)?(i===null&&(i=new Rl(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function a(f,p){return p===Xh?f.mapping=Bo:p===Yh&&(f.mapping=_l),f}function l(f){let p=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ib(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&lc("WebGLRenderer: "+i+" extension not supported."),r}}}function rb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function c(m){const x=m.attributes;for(const v in x)e.update(x[v],n.ARRAY_BUFFER)}function h(m){const x=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=x!==null?x.array.length:v.array.length/3-1,y=v.count>=65535?Ny:Iy,S=new y(Math.ceil(g/3)*6,1),b=S.array;if(x!==null){const _=x.array;d=x.version;for(let w=0,D=0;w<g;w+=3){const P=_[w+0],R=_[w+1],L=_[w+2];b[D++]=P,b[D++]=R,b[D++]=R,b[D++]=L,b[D++]=L,b[D++]=P}}else{d=v.version;for(let _=0,w=0;_<g;_+=3){const D=_+0,P=_+1,R=_+2;b[w++]=D,b[w++]=P,b[w++]=P,b[w++]=R,b[w++]=R,b[w++]=D}}S.version=d;const A=s.get(m);A&&e.remove(A),s.set(m,S)}function f(m){const x=s.get(m);if(x){const v=m.index;v!==null&&x.version<v.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function sb(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let x=0;for(let v=0;v<p;v++)x+=f[v];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function ob(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ab(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let P=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",P)};var p=P;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const _=new Float32Array(b*A*4*h),w=new Cy(_,b,A,h);w.type=Ui,w.needsUpdate=!0;const D=S*4;for(let R=0;R<h;R++){const L=d[R],G=g[R],C=y[R],F=b*A*4*R;for(let $=0;$<L.count;$++){const H=$*D;m===!0&&(r.fromBufferAttribute(L,$),_[F+H+0]=r.x,_[F+H+1]=r.y,_[F+H+2]=r.z,_[F+H+3]=0),x===!0&&(r.fromBufferAttribute(G,$),_[F+H+4]=r.x,_[F+H+5]=r.y,_[F+H+6]=r.z,_[F+H+7]=0),v===!0&&(r.fromBufferAttribute(C,$),_[F+H+8]=r.x,_[F+H+9]=r.y,_[F+H+10]=r.z,_[F+H+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new ve(b,A)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function lb(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const ub={[xm]:"LINEAR_TONE_MAPPING",[ym]:"REINHARD_TONE_MAPPING",[Sm]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[wm]:"AGX_TONE_MAPPING",[Em]:"NEUTRAL_TONE_MAPPING",[Mm]:"CUSTOM_TONE_MAPPING"};function cb(n,e,t,i,r,s){const o=new On(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Bt;c.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ct([0,2,0,0,2,0],2));const h=new jy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(c,h),p=new Ym(-1,1,1,-1,0,1);let m=null,x=null,v=!1,d,g=null,y=[],S=!1;this.setSize=function(b,A){o.setSize(b,A),a!==null&&a.setSize(b,A),l!==null&&l.setSize(b,A);for(let _=0;_<y.length;_++){const w=y[_];w.setSize&&w.setSize(b,A)}},this.setEffects=function(b){y=b,S=y.length>0&&y[0].isRenderPass===!0;const A=o.width,_=o.height;y.length>0&&a===null&&(a=new On(A,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new On(A,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&y.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new Vo(A,_),s===!0&&(u.format=Qr,u.type=zo)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<y.length;D++){const P=y[D];P.setSize&&P.setSize(A,_),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(b,A){if(v||b.toneMapping===Tr&&y.length===0)return!1;if(g=A,A!==null){const _=A.width,w=A.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return S===!1&&b.setRenderTarget(o),d=b.toneMapping,b.toneMapping=Tr,!0},this.hasRenderPass=function(){return S},this.end=function(b,A){b.toneMapping=d,v=!0;let _=o,w=a;for(let D=0;D<y.length;D++){const P=y[D];P.enabled!==!1&&(P.render(b,w,_,A),P.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,h.defines={},ut.getTransfer(m)===gt&&(h.defines.SRGB_TRANSFER="");const D=ub[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(g),b.render(f,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const aS=new An,lS=new Vo(1,1),uS=new zy(1),cS=new Cy,hS=new Jw,fS=new By,hv=[],fv=[],dv=new Float32Array(16),pv=new Float32Array(9),mv=new Float32Array(4);function Qo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=hv[r];if(s===void 0&&(s=new Float32Array(r),hv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vh(n,e){let t=fv[e];t===void 0&&(t=new Int32Array(e),fv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function mb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;mv.set(i),n.uniformMatrix2fv(this.addr,!1,mv),en(t,i)}}function gb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;pv.set(i),n.uniformMatrix3fv(this.addr,!1,pv),en(t,i)}}function vb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;dv.set(i),n.uniformMatrix4fv(this.addr,!1,dv),en(t,i)}}function _b(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Mb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function _h(n){return n.version===0&&(n.compareFunction=Ty,n.needsUpdate=!0),n}function Ab(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=_h(lS):s=aS,t.setTexture2D(e||s,r)}function bb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hS,r)}function Rb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=_h(uS):s=fS,t.setTextureCube(e||s,r)}function Cb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cS,r)}function Pb(n){switch(n){case 5126:return hb;case 35664:return fb;case 35665:return db;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return vb;case 5124:case 35670:return _b;case 35667:case 35671:return xb;case 35668:case 35672:return yb;case 35669:case 35673:return Sb;case 5125:return Mb;case 36294:return wb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}function Lb(n,e){n.uniform1fv(this.addr,e)}function Ib(n,e){const t=Qo(e,this.size,2);n.uniform2fv(this.addr,t)}function Nb(n,e){const t=Qo(e,this.size,3);n.uniform3fv(this.addr,t)}function Db(n,e){const t=Qo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ub(n,e){const t=Qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fb(n,e){const t=Qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ob(n,e){const t=Qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kb(n,e){n.uniform1iv(this.addr,e)}function Bb(n,e){n.uniform2iv(this.addr,e)}function zb(n,e){n.uniform3iv(this.addr,e)}function Gb(n,e){n.uniform4iv(this.addr,e)}function Hb(n,e){n.uniform1uiv(this.addr,e)}function Vb(n,e){n.uniform2uiv(this.addr,e)}function Wb(n,e){n.uniform3uiv(this.addr,e)}function Xb(n,e){n.uniform4uiv(this.addr,e)}function Yb(n,e,t){const i=this.cache,r=e.length,s=vh(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=_h(lS):o=aS;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function qb(n,e,t){const i=this.cache,r=e.length,s=vh(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hS,s[o])}function $b(n,e,t){const i=this.cache,r=e.length,s=vh(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=_h(uS):o=fS;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Kb(n,e,t){const i=this.cache,r=e.length,s=vh(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cS,s[o])}function Zb(n){switch(n){case 5126:return Lb;case 35664:return Ib;case 35665:return Nb;case 35666:return Db;case 35674:return Ub;case 35675:return Fb;case 35676:return Ob;case 5124:case 35670:return kb;case 35667:case 35671:return Bb;case 35668:case 35672:return zb;case 35669:case 35673:return Gb;case 5125:return Hb;case 36294:return Vb;case 36295:return Wb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Kb}}class Jb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pb(t.type)}}class Qb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zb(t.type)}}class jb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Sf=/(\w+)(\])?(\[|\.)?/g;function gv(n,e){n.seq.push(e),n.map[e.id]=e}function eR(n,e,t){const i=n.name,r=i.length;for(Sf.lastIndex=0;;){const s=Sf.exec(i),o=Sf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){gv(t,u===void 0?new Jb(a,n,e):new Qb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new jb(a),gv(t,h)),t=h}}}class uc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);eR(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function vv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const tR=37297;let nR=0;function iR(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const _v=new je;function rR(n){ut._getMatrix(_v,ut.workingColorSpace,n);const e=`mat3( ${_v.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case zc:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+iR(n.getShaderSource(e),a)}else return s}function sR(n,e){const t=rR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const oR={[xm]:"Linear",[ym]:"Reinhard",[Sm]:"Cineon",[dh]:"ACESFilmic",[wm]:"AgX",[Em]:"Neutral",[Mm]:"Custom"};function aR(n,e){const t=oR[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pu=new I;function lR(){ut.getLuminanceCoefficients(Pu);const n=Pu.x.toFixed(4),e=Pu.y.toFixed(4),t=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function cR(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hR(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Na(n){return n!==""}function yv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fR=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(n){return n.replace(fR,dR)}function dR(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mp(t)}const pR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mv(n){return n.replace(pR,mR)}function mR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const gR={[ic]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function vR(n){return gR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _R={[_l]:"ENVMAP_MODE_REFRACTION"};function xR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_R[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yR={[fh]:"ENVMAP_BLENDING_MULTIPLY",[gw]:"ENVMAP_BLENDING_MIX",[vw]:"ENVMAP_BLENDING_ADD"};function SR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yR[n.combine]||"ENVMAP_BLENDING_NONE"}function MR(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=vR(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=xR(t),h=SR(t),f=uR(t),p=cR(s),m=r.createProgram();let x,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Na).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Na).join(`
`),v.length>0&&(v+=`
`)):(x=[wv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),v=[wv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?it.tonemapping_pars_fragment:"",t.toneMapping!==Tr?aR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,sR("linearToOutputTexel",t.outputColorSpace),lR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),o=mp(o),o=yv(o,t),o=Sv(o,t),a=mp(a),a=yv(a,t),a=Sv(a,t),o=Mv(o),a=Mv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===Sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+x+o,y=d+v+a,S=vv(r,r.VERTEX_SHADER,g),b=vv(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,b),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(P){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(m)||"",L=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(b)||"",C=R.trim(),F=L.trim(),$=G.trim();let H=!0,V=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,b);else{const k=xv(r,S,"vertex"),X=xv(r,b,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+k+`
`+X)}else C!==""?Je("WebGLProgram: Program Info Log:",C):(F===""||$==="")&&(V=!1);V&&(P.diagnostics={runnable:H,programLog:C,vertexShader:{log:F,prefix:x},fragmentShader:{log:$,prefix:v}})}r.deleteShader(S),r.deleteShader(b),_=new uc(r,m),w=hR(r,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,tR)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nR++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}let wR=0;class ER{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new TR(e),t.set(e,i)),i}}class TR{constructor(e){this.id=wR++,this.code=e,this.usedTimes=0}}function AR(n){return n===Bs||n===Oc||n===kc}function bR(n,e,t,i,r,s){const o=new Py,a=new ER,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,D,P,R,L){const G=P.fog,C=R.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||F,$),V=f[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=X!==void 0?X.length:0;let fe=0;C.morphAttributes.position!==void 0&&(fe=1),C.morphAttributes.normal!==void 0&&(fe=2),C.morphAttributes.color!==void 0&&(fe=3);let Pe,ee,W,ue;if(V){const we=Ki[V];Pe=we.vertexShader,ee=we.fragmentShader}else{Pe=_.vertexShader,ee=_.fragmentShader;const we=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,we,nt),W=we.id,ue=nt.id}const ae=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),Ee=R.isInstancedMesh===!0,Ue=R.isBatchedMesh===!0,Ne=!!_.map,Ke=!!_.matcap,Fe=!!H,Q=Fe&&H.isPMREMTexture===!0,me=!!_.aoMap,ce=!!_.lightMap,de=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,qe=!!_.displacementMap,Oe=!!_.emissiveMap,Ze=!!_.metalnessMap,Qe=!!_.roughnessMap,tt=_.anisotropy>0,B=_.clearcoat>0,St=_.diffuseRoughness>0,$e=_.dispersion>0,st=_.retroreflectivity>0,Te=_.iridescence>0,ht=_.sheen>0,De=_.transmission>0,Ye=tt&&!!_.anisotropyMap,E=B&&!!_.clearcoatMap,M=B&&!!_.clearcoatNormalMap,O=B&&!!_.clearcoatRoughnessMap,re=St&&!!_.diffuseRoughnessMap,ne=Te&&!!_.iridescenceMap,pe=Te&&!!_.iridescenceThicknessMap,ye=ht&&!!_.sheenColorMap,se=ht&&!!_.sheenRoughnessMap,K=!!_.specularMap,ge=!!_.specularColorMap,N=!!_.specularIntensityMap,oe=De&&!!_.transmissionMap,ie=De&&!!_.thicknessMap,Ae=!!_.gradientMap,_e=!!_.alphaMap,U=_.alphaTest>0,J=!!_.alphaHash,he=!!_.extensions;let Y=Tr;_.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Y=n.toneMapping);const Se=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Be={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:ee,defines:_.defines,customVertexShaderID:W,customFragmentShaderID:ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Ue,batchingColor:Ue&&R._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&R.instanceColor!==null,instancingMorph:Ee&&R.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:Ke,envMap:Fe,envMapMode:Fe&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?Se.length-1:null,envMapSize:Q?Se[0].width:null,aoMap:me,lightMap:ce,bumpMap:de,normalMap:xe,displacementMap:qe,emissiveMap:Oe,normalMapObjectSpace:xe&&_.normalMapType===yw,normalMapTangentSpace:xe&&_.normalMapType===Go,packedNormalMap:xe&&_.normalMapType===Go&&AR(_.normalMap.format),metalnessMap:Ze,roughnessMap:Qe,anisotropy:tt,anisotropyMap:Ye,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:St,diffuseRoughnessMap:re,dispersion:$e,retroreflection:st,iridescence:Te,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:ht,sheenColorMap:ye,sheenRoughnessMap:se,specularMap:K,specularColorMap:ge,specularIntensityMap:N,transmission:De,transmissionMap:oe,thicknessMap:ie,gradientMap:Ae,opaque:_.transparent===!1&&_.blending===qa&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:U,alphaHash:J,combine:_.combine,mapUv:Ne&&p(_.map.channel),aoMapUv:me&&p(_.aoMap.channel),lightMapUv:ce&&p(_.lightMap.channel),bumpMapUv:de&&p(_.bumpMap.channel),normalMapUv:xe&&p(_.normalMap.channel),displacementMapUv:qe&&p(_.displacementMap.channel),emissiveMapUv:Oe&&p(_.emissiveMap.channel),metalnessMapUv:Ze&&p(_.metalnessMap.channel),roughnessMapUv:Qe&&p(_.roughnessMap.channel),anisotropyMapUv:Ye&&p(_.anisotropyMap.channel),clearcoatMapUv:E&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:K&&p(_.specularMap.channel),specularColorMapUv:ge&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:oe&&p(_.transmissionMap.channel),thicknessMapUv:ie&&p(_.thicknessMap.channel),alphaMapUv:_e&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xe||tt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Ne||_e),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===gt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(v(w,_),d(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function v(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function d(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const w=f[_.type];let D;if(w){const P=Ki[w];D=bl.clone(P.uniforms)}else D=_.uniforms;return D}function y(_,w){let D=c.get(w);return D!==void 0?++D.usedTimes:(D=new MR(n,w,_,r),u.push(D),c.set(w,D)),D}function S(_){if(--_.usedTimes===0){const w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:g,acquireProgram:y,releaseProgram:S,releaseShaderCache:b,programs:u,dispose:A}}function RR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function CR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,x,v,d){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:v,group:d},n[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=m,g.materialVariant=o(f),g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=v,g.group=d),e++,g}function l(f,p,m,x,v,d,g){g.reversedDepth===!0&&(v=-v);const y=a(f,p,m,x,v,d);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function u(f,p,m,x,v,d){const g=a(f,p,m,x,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(f,p){t.length>1&&t.sort(f||CR),i.length>1&&i.sort(p||Ev),r.length>1&&r.sort(p||Ev)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function PR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Tv,n.set(i,[o])):r>=s.length?(o=new Tv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function LR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ve};break;case"SpotLight":t={position:new I,direction:new I,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function IR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let NR=0;function DR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function UR(n){const e=new LR,t=IR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,s=new xt,o=new xt;function a(u){let c=0,h=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,m=0,x=0,v=0,d=0,g=0,y=0,S=0,b=0,A=0,_=0,w=0,D=0,P=0;u.sort(DR);for(let L=0,G=u.length;L<G;L++){const C=u[L],F=C.color,$=C.intensity,H=C.distance;let V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Bs?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=F.r*$,h+=F.g*$,f+=F.b*$;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],$);P++}else if(C.isSunLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,q=t.get(C);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=V;const fe=X.getViewportCount();for(let Pe=0;Pe<fe;Pe++)i.sunShadowMatrix[x+Pe]=X.getMatrix(Pe),i.sunShadowCascade[x+Pe]=X._cascadeData[Pe];x+=fe,m++}i.sun[p]=k,p++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,q=t.get(C);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[v]=q,i.directionalShadowMap[v]=V,i.directionalShadowMatrix[v]=C.shadow.matrix,b++}i.directional[v]=k,v++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(F).multiplyScalar($),k.distance=H,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[g]=k;const X=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,X.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[g]=X.matrix,C.castShadow){const q=t.get(C);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=V,_++}g++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(F).multiplyScalar($),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=k,y++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const X=C.shadow,q=t.get(C);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=C.shadow.matrix,A++}i.point[d]=k,d++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar($),k.groundColor.copy(C.groundColor).multiplyScalar($),i.hemi[S]=k,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==d||R.spotLength!==g||R.rectAreaLength!==y||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==b||R.numPointShadows!==A||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=d,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,R.sunLength=p,R.directionalLength=v,R.pointLength=d,R.spotLength=g,R.rectAreaLength=y,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=b,R.numPointShadows=A,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=P,i.version=NR++)}function l(u,c){let h=0,f=0,p=0,m=0,x=0,v=0;const d=c.matrixWorldInverse;for(let g=0,y=u.length;g<y;g++){const S=u[g];if(S.isSunLight){const b=i.sun[h];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(d),h++}else if(S.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),f++}else if(S.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),m++}else if(S.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Av(n){const e=new UR(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function FR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Av(n),e.set(r,[a])):s>=o.length?(a=new Av(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const OR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kR=`uniform sampler2D shadow_pass;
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
}`,BR=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],zR=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],bv=new xt,_a=new I,Mf=new I;function GR(n,e,t){let i=new Ml;const r=new ve,s=new ve,o=new Nt,a=new QE,l=new jE,u={},c=t.maxTextureSize,h={[ks]:ln,[ln]:ks,[sn]:sn},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:OR,fragmentShader:kR}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Bt;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Xe(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let d=this.type;this.render=function(A,_,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===dy&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ic);const D=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ls),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const G=d!==this.type;G&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=A.length;C<F;C++){const $=A[C],H=$.shadow;if(H===void 0){Je("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const V=H.getFrameExtents();r.multiply(V),s.copy(H.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/V.x),r.x=s.x*V.x,H.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/V.y),r.y=s.y*V.y,H.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||G===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===La){if($.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new On(r.x,r.y,{format:Bs,type:Fn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new Vo(r.x,r.y,Ui),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=cs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn}else $.isPointLight?(H.map=new qm(r.x),H.map.depthTexture=new zy(r.x,nr)):(H.map=new On(r.x,r.y),H.map.depthTexture=new Vo(r.x,r.y,nr)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=cs,this.type===ic?(H.map.depthTexture.compareFunction=k?Ey:wy,H.map.depthTexture.minFilter=Vn,H.map.depthTexture.magFilter=Vn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,w);const q=H.camera.layers.mask&4294967294?H.camera.layers:w.layers;for(let fe=0;fe<X;fe++){const Pe=H.getCamera(fe);if($.isPointLight){const ee=H.camera,W=H.matrix,ue=$.distance||ee.far;ue!==ee.far&&(ee.far=ue,ee.updateProjectionMatrix()),_a.setFromMatrixPosition($.matrixWorld),ee.position.copy(_a),Mf.copy(ee.position),Mf.add(BR[fe]),ee.up.copy(zR[fe]),ee.lookAt(Mf),ee.updateMatrixWorld(),W.makeTranslation(-_a.x,-_a.y,-_a.z),bv.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bv,ee.coordinateSystem,ee.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(H.map),n.clear());const ee=H.getViewport(fe);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),L.viewport(o)}i=H.getFrustum(fe),S(_,w,Pe,$,q,this.type)}H.isPointLightShadow!==!0&&this.type===La&&g(H,w),H.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(D,P,R)};function g(A,_){const w=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new On(r.x,r.y,{format:Bs,type:Fn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,w,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,w,p,x,null)}function y(A,_,w,D){let P=null;const R=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)P=R;else if(P=w.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=P.uuid,G=_.uuid;let C=u[L];C===void 0&&(C={},u[L]=C);let F=C[G];F===void 0&&(F=P.clone(),C[G]=F,_.addEventListener("dispose",b)),P=F}if(P.visible=_.visible,P.wireframe=_.wireframe,D===La?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:h[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=n.properties.get(P);L.light=w}return P}function S(A,_,w,D,P,R){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===La)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const C=e.update(A),F=A.material;if(Array.isArray(F)){const $=C.groups;for(let H=0,V=$.length;H<V;H++){const k=$[H],X=F[k.materialIndex];if(X&&X.visible){const q=y(A,X,D,R);A.onBeforeShadow(n,A,_,w,C,q,k),n.renderBufferDirect(w,null,C,q,A,k),A.onAfterShadow(n,A,_,w,C,q,k)}}}else if(F.visible){const $=y(A,F,D,R);A.onBeforeShadow(n,A,_,w,C,$,null),n.renderBufferDirect(w,null,C,$,A,null),A.onAfterShadow(n,A,_,w,C,$,null)}}const G=A.children;for(let C=0,F=G.length;C<F;C++)S(G[C],_,w,D,P,R)}function b(A){A.target.removeEventListener("dispose",b);for(const w in u){const D=u[w],P=A.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function HR(n,e){function t(){let N=!1;const oe=new Nt;let ie=null;const Ae=new Nt(0,0,0,0);return{setMask:function(_e){ie!==_e&&!N&&(n.colorMask(_e,_e,_e,_e),ie=_e)},setLocked:function(_e){N=_e},setClear:function(_e,U,J,he,Y){Y===!0&&(_e*=he,U*=he,J*=he),oe.set(_e,U,J,he),Ae.equals(oe)===!1&&(n.clearColor(_e,U,J,he),Ae.copy(oe))},reset:function(){N=!1,ie=null,Ae.set(-1,0,0,0)}}}function i(){let N=!1,oe=!1,ie=null,Ae=null,_e=null;return{setReversed:function(U){if(oe!==U){const J=e.get("EXT_clip_control");U?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),oe=U;const he=_e;_e=null,this.setClear(he)}},getReversed:function(){return oe},setTest:function(U){U?le(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(U){ie!==U&&!N&&(n.depthMask(U),ie=U)},setFunc:function(U){if(oe&&(U=Pw[U]),Ae!==U){switch(U){case bd:n.depthFunc(n.NEVER);break;case Rd:n.depthFunc(n.ALWAYS);break;case Cd:n.depthFunc(n.LESS);break;case vl:n.depthFunc(n.LEQUAL);break;case Pd:n.depthFunc(n.EQUAL);break;case Ld:n.depthFunc(n.GEQUAL);break;case Id:n.depthFunc(n.GREATER);break;case Nd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=U}},setLocked:function(U){N=U},setClear:function(U){_e!==U&&(_e=U,oe&&(U=1-U),n.clearDepth(U))},reset:function(){N=!1,ie=null,Ae=null,_e=null,oe=!1}}}function r(){let N=!1,oe=null,ie=null,Ae=null,_e=null,U=null,J=null,he=null,Y=null;return{setTest:function(Se){N||(Se?le(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(Se){oe!==Se&&!N&&(n.stencilMask(Se),oe=Se)},setFunc:function(Se,Be,we){(ie!==Se||Ae!==Be||_e!==we)&&(n.stencilFunc(Se,Be,we),ie=Se,Ae=Be,_e=we)},setOp:function(Se,Be,we){(U!==Se||J!==Be||he!==we)&&(n.stencilOp(Se,Be,we),U=Se,J=Be,he=we)},setLocked:function(Se){N=Se},setClear:function(Se){Y!==Se&&(n.clearStencil(Se),Y=Se)},reset:function(){N=!1,oe=null,ie=null,Ae=null,_e=null,U=null,J=null,he=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,m=[],x=null,v=!1,d=null,g=null,y=null,S=null,b=null,A=null,_=null,w=new Ve(0,0,0),D=0,P=!1,R=null,L=null,G=null,C=null,F=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,V=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=V>=2);let X=null,q={};const fe=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),ee=new Nt().fromArray(fe),W=new Nt().fromArray(Pe);function ue(N,oe,ie,Ae){const _e=new Uint8Array(4),U=n.createTexture();n.bindTexture(N,U),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ie;J++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(oe+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return U}const ae={};ae[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(n.DEPTH_TEST),o.setFunc(vl),de(!1),xe(_g),le(n.CULL_FACE),me(Ls);function le(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function Ee(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Ue(N,oe){return f[N]!==oe?(n.bindFramebuffer(N,oe),f[N]=oe,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=oe),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ne(N,oe){let ie=m,Ae=!1;if(N){ie=p.get(oe),ie===void 0&&(ie=[],p.set(oe,ie));const _e=N.textures;if(ie.length!==_e.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let U=0,J=_e.length;U<J;U++)ie[U]=n.COLOR_ATTACHMENT0+U;ie.length=_e.length,Ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ie)}function Ke(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Fe={[uo]:n.FUNC_ADD,[j1]:n.FUNC_SUBTRACT,[ew]:n.FUNC_REVERSE_SUBTRACT};Fe[tw]=n.MIN,Fe[nw]=n.MAX;const Q={[iw]:n.ZERO,[rw]:n.ONE,[sw]:n.SRC_COLOR,[py]:n.SRC_ALPHA,[hw]:n.SRC_ALPHA_SATURATE,[uw]:n.DST_COLOR,[aw]:n.DST_ALPHA,[ow]:n.ONE_MINUS_SRC_COLOR,[my]:n.ONE_MINUS_SRC_ALPHA,[cw]:n.ONE_MINUS_DST_COLOR,[lw]:n.ONE_MINUS_DST_ALPHA,[fw]:n.CONSTANT_COLOR,[dw]:n.ONE_MINUS_CONSTANT_COLOR,[pw]:n.CONSTANT_ALPHA,[mw]:n.ONE_MINUS_CONSTANT_ALPHA};function me(N,oe,ie,Ae,_e,U,J,he,Y,Se){if(N===Ls){v===!0&&(Ee(n.BLEND),v=!1);return}if(v===!1&&(le(n.BLEND),v=!0),N!==Q1){if(N!==d||Se!==P){if((g!==uo||b!==uo)&&(n.blendEquation(n.FUNC_ADD),g=uo,b=uo),Se)switch(N){case qa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFunc(n.ONE,n.ONE);break;case xg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",N);break}else switch(N){case qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xg:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yg:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",N);break}y=null,S=null,A=null,_=null,w.set(0,0,0),D=0,d=N,P=Se}return}_e=_e||oe,U=U||ie,J=J||Ae,(oe!==g||_e!==b)&&(n.blendEquationSeparate(Fe[oe],Fe[_e]),g=oe,b=_e),(ie!==y||Ae!==S||U!==A||J!==_)&&(n.blendFuncSeparate(Q[ie],Q[Ae],Q[U],Q[J]),y=ie,S=Ae,A=U,_=J),(he.equals(w)===!1||Y!==D)&&(n.blendColor(he.r,he.g,he.b,Y),w.copy(he),D=Y),d=N,P=!1}function ce(N,oe){N.side===sn?Ee(n.CULL_FACE):le(n.CULL_FACE);let ie=N.side===ln;oe&&(ie=!ie),de(ie),N.blending===qa&&N.transparent===!1?me(Ls):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ae=N.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function xe(N){N!==Z1?(le(n.CULL_FACE),N!==L&&(N===_g?n.cullFace(n.BACK):N===J1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),L=N}function qe(N){N!==G&&(H&&n.lineWidth(N),G=N)}function Oe(N,oe,ie){N?(le(n.POLYGON_OFFSET_FILL),(C!==oe||F!==ie)&&(C=oe,F=ie,o.getReversed()&&(oe=-oe,ie=-ie),n.polygonOffset(oe,ie))):Ee(n.POLYGON_OFFSET_FILL)}function Ze(N){N?le(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function Qe(N){N===void 0&&(N=n.TEXTURE0+$-1),X!==N&&(n.activeTexture(N),X=N)}function tt(N,oe,ie){ie===void 0&&(X===null?ie=n.TEXTURE0+$-1:ie=X);let Ae=q[ie];Ae===void 0&&(Ae={type:void 0,texture:void 0},q[ie]=Ae),(Ae.type!==N||Ae.texture!==oe)&&(X!==ie&&(n.activeTexture(ie),X=ie),n.bindTexture(N,oe||ae[N]),Ae.type=N,Ae.texture=oe)}function B(){const N=q[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function St(){try{n.compressedTexImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function st(){try{n.texSubImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function Te(){try{n.texSubImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function Ye(){try{n.texStorage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function O(){try{n.texImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function re(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function ne(N,oe){h[N]!==oe&&(n.pixelStorei(N,oe),h[N]=oe)}function pe(N){ee.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ee.copy(N))}function ye(N){W.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),W.copy(N))}function se(N,oe){let ie=u.get(oe);ie===void 0&&(ie=new WeakMap,u.set(oe,ie));let Ae=ie.get(N);Ae===void 0&&(Ae=n.getUniformBlockIndex(oe,N.name),n.uniformBlockBinding(oe,Ae,Ae),ie.set(N,Ae))}function K(N,oe,ie){const _e=u.get(oe).get(N);l[_e]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,ie),l[_e]=ie)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},X=null,q={},f={},l={},p=new WeakMap,m=[],x=null,v=!1,d=null,g=null,y=null,S=null,b=null,A=null,_=null,w=new Ve(0,0,0),D=0,P=!1,R=null,L=null,G=null,C=null,F=null,ee.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:Ee,bindFramebuffer:Ue,drawBuffers:Ne,useProgram:Ke,setBlending:me,setMaterial:ce,setFlipSided:de,setCullFace:xe,setLineWidth:qe,setPolygonOffset:Oe,setScissorTest:Ze,activeTexture:Qe,bindTexture:tt,unbindTexture:B,compressedTexImage2D:St,compressedTexImage3D:$e,texImage2D:M,texImage3D:O,pixelStorei:ne,getParameter:re,updateUBOMapping:se,uniformBlockBinding:K,texStorage2D:Ye,texStorage3D:E,texSubImage2D:st,texSubImage3D:Te,compressedTexSubImage2D:ht,compressedTexSubImage3D:De,scissor:pe,viewport:ye,reset:ge}}function VR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ve,c=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,x=new FinalizationRegistry(E=>m.delete(E));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,M){return v?new OffscreenCanvas(E,M):Gc("canvas")}function g(E,M,O){let re=1;const ne=Ye(E);if((ne.width>O||ne.height>O)&&(re=O/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const pe=Math.floor(re*ne.width),ye=Math.floor(re*ne.height);f===void 0&&(f=d(pe,ye));const se=M?d(pe,ye):f;return se.width=pe,se.height=ye,se.getContext("2d").drawImage(E,0,0,pe,ye),Je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+ye+")."),se}else return"data"in E&&Je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function y(E){return E.generateMipmaps}function S(E){n.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(E,M,O,re,ne,pe=!1){if(E!==null){if(n[E]!==void 0)return n[E];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;re&&(ye=e.get("EXT_texture_norm16"),ye||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===n.RED&&(O===n.FLOAT&&(se=n.R32F),O===n.HALF_FLOAT&&(se=n.R16F),O===n.UNSIGNED_BYTE&&(se=n.R8),O===n.UNSIGNED_SHORT&&ye&&(se=ye.R16_EXT),O===n.SHORT&&ye&&(se=ye.R16_SNORM_EXT)),M===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(se=n.R8UI),O===n.UNSIGNED_SHORT&&(se=n.R16UI),O===n.UNSIGNED_INT&&(se=n.R32UI),O===n.BYTE&&(se=n.R8I),O===n.SHORT&&(se=n.R16I),O===n.INT&&(se=n.R32I)),M===n.RG&&(O===n.FLOAT&&(se=n.RG32F),O===n.HALF_FLOAT&&(se=n.RG16F),O===n.UNSIGNED_BYTE&&(se=n.RG8),O===n.UNSIGNED_SHORT&&ye&&(se=ye.RG16_EXT),O===n.SHORT&&ye&&(se=ye.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(se=n.RG8UI),O===n.UNSIGNED_SHORT&&(se=n.RG16UI),O===n.UNSIGNED_INT&&(se=n.RG32UI),O===n.BYTE&&(se=n.RG8I),O===n.SHORT&&(se=n.RG16I),O===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(se=n.RGB8UI),O===n.UNSIGNED_SHORT&&(se=n.RGB16UI),O===n.UNSIGNED_INT&&(se=n.RGB32UI),O===n.BYTE&&(se=n.RGB8I),O===n.SHORT&&(se=n.RGB16I),O===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),O===n.UNSIGNED_INT&&(se=n.RGBA32UI),O===n.BYTE&&(se=n.RGBA8I),O===n.SHORT&&(se=n.RGBA16I),O===n.INT&&(se=n.RGBA32I)),M===n.RGB&&(O===n.UNSIGNED_SHORT&&ye&&(se=ye.RGB16_EXT),O===n.SHORT&&ye&&(se=ye.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),M===n.RGBA){const K=pe?zc:ut.getTransfer(ne);O===n.FLOAT&&(se=n.RGBA32F),O===n.HALF_FLOAT&&(se=n.RGBA16F),O===n.UNSIGNED_BYTE&&(se=K===gt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ye&&(se=ye.RGBA16_EXT),O===n.SHORT&&ye&&(se=ye.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(E,M){let O;return E?M===null||M===nr||M===zo?O=n.DEPTH24_STENCIL8:M===Ui?O=n.DEPTH32F_STENCIL8:M===yl&&(O=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===nr||M===zo?O=n.DEPTH_COMPONENT24:M===Ui?O=n.DEPTH_COMPONENT32F:M===yl&&(O=n.DEPTH_COMPONENT16),O}function w(E,M){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==dn&&E.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function D(E){const M=new WeakRef(E);i.get(E).__ref=M,m.add(M),x.register(E,M,M)}function P(E){const M=i.get(E).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function R(E){G(E.target)}function L(E){C(E.target)}function G(E){E.removeEventListener("dispose",R),P(E),$(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&h.delete(E)}function C(E){E.removeEventListener("dispose",L),P(E),V(E)}function F(){for(const E of m){const M=E.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):G(M))}m.clear(),h.clear()}function $(E){const M=i.get(E);if(M.__webglInit===void 0)return;const O=E.source,re=p.get(O);if(re){const ne=re[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(E),Object.keys(re).length===0&&p.delete(O)}i.remove(E)}function H(E){const M=i.get(E);n.deleteTexture(M.__webglTexture);const O=E.source,re=p.get(O);delete re[M.__cacheKey],o.memory.textures--}function V(E){const M=i.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();const O=E.depthTexture;if(O&&O.renderTarget===E&&G(O),E.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let pe=0;pe<M.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(M.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[ne]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const re=E.textures;for(let ne=0,pe=re.length;ne<pe;ne++){const ye=i.get(re[ne]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(re[ne])}i.remove(E)}let k=0;function X(){k=0}function q(){return k}function fe(E){k=E}function Pe(){const E=k;return E>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,E}function ee(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function W(E,M){const O=i.get(E);if(E.isVideoTexture&&ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const re=E.image;if(re===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(O,E,M);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+M)}function ue(E,M){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ce(O,E,M);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+M)}function ae(E,M){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ce(O,E,M);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+M)}function le(E,M){const O=i.get(E);if(E.version>0&&O.__version!==E.version){de(O,E,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+M)}const Ee={[xl]:n.REPEAT,[Sr]:n.CLAMP_TO_EDGE,[Dd]:n.MIRRORED_REPEAT},Ue={[dn]:n.NEAREST,[_w]:n.NEAREST_MIPMAP_NEAREST,[tu]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[qh]:n.LINEAR_MIPMAP_NEAREST,[Jr]:n.LINEAR_MIPMAP_LINEAR},Ne={[Mw]:n.NEVER,[Ty]:n.ALWAYS,[ww]:n.LESS,[wy]:n.LEQUAL,[Ew]:n.EQUAL,[Ey]:n.GEQUAL,[Tw]:n.GREATER,[Aw]:n.NOTEQUAL};function Ke(E,M){if(M.type===Ui&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===qh||M.magFilter===tu||M.magFilter===Jr||M.minFilter===Vn||M.minFilter===qh||M.minFilter===tu||M.minFilter===Jr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Ee[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ee[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ee[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ue[M.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ue[M.minFilter]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==tu&&M.minFilter!==Jr||M.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Fe(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",R),D(M));const re=M.source;let ne=p.get(re);ne===void 0&&(ne={},p.set(re,ne));const pe=ee(M);if(pe!==E.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ne[pe].usedTimes++;const ye=ne[E.__cacheKey];ye!==void 0&&(ne[E.__cacheKey].usedTimes--,ye.usedTimes===0&&H(M)),E.__cacheKey=pe,E.__webglTexture=ne[pe].texture}return O}function Q(E,M,O){return Math.floor(Math.floor(E/O)/M)}function me(E,M,O,re){const pe=E.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,O,re,M.data);else{pe.sort((N,oe)=>N.start-oe.start);let ye=0;for(let N=1;N<pe.length;N++){const oe=pe[ye],ie=pe[N],Ae=oe.start+oe.count,_e=Q(ie.start,M.width,4),U=Q(oe.start,M.width,4);ie.start<=Ae+1&&_e===U&&Q(ie.start+ie.count-1,M.width,4)===_e?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++ye,pe[ye]=ie)}pe.length=ye+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,oe=pe.length;N<oe;N++){const ie=pe[N],Ae=Math.floor(ie.start/4),_e=Math.ceil(ie.count/4),U=Ae%M.width,J=Math.floor(Ae/M.width),he=_e,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,U,J,he,Y,O,re,M.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function ce(E,M,O){let re=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=n.TEXTURE_3D);const ne=Fe(E,M),pe=M.source;t.bindTexture(re,E.__webglTexture,n.TEXTURE0+O);const ye=i.get(pe);if(pe.version!==ye.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const Y=ut.getPrimaries(ut.workingColorSpace),Se=M.colorSpace===$r?null:ut.getPrimaries(M.colorSpace),Be=M.colorSpace===$r||Y===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let K=g(M.image,!1,r.maxTextureSize);K=De(M,K);const ge=s.convert(M.format,M.colorSpace),N=s.convert(M.type);let oe=A(M.internalFormat,ge,N,M.normalized,M.colorSpace,M.isVideoTexture);Ke(re,M);let ie;const Ae=M.mipmaps,_e=M.isVideoTexture!==!0,U=ye.__version===void 0||ne===!0,J=pe.dataReady,he=w(M,K);if(M.isDepthTexture)oe=_(M.format===Qr,M.type),U&&(_e?t.texStorage2D(n.TEXTURE_2D,1,oe,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,oe,K.width,K.height,0,ge,N,null));else if(M.isDataTexture)if(Ae.length>0){_e&&U&&t.texStorage2D(n.TEXTURE_2D,he,oe,Ae[0].width,Ae[0].height);for(let Y=0,Se=Ae.length;Y<Se;Y++)ie=Ae[Y],_e?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ie.width,ie.height,ge,N,ie.data):t.texImage2D(n.TEXTURE_2D,Y,oe,ie.width,ie.height,0,ge,N,ie.data);M.generateMipmaps=!1}else _e?(U&&t.texStorage2D(n.TEXTURE_2D,he,oe,K.width,K.height),J&&me(M,K,ge,N)):t.texImage2D(n.TEXTURE_2D,0,oe,K.width,K.height,0,ge,N,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_e&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,oe,Ae[0].width,Ae[0].height,K.depth);for(let Y=0,Se=Ae.length;Y<Se;Y++)if(ie=Ae[Y],M.format!==Ji)if(ge!==null)if(_e){if(J)if(M.layerUpdates.size>0){const Be=ov(ie.width,ie.height,M.format,M.type);for(const we of M.layerUpdates){const nt=ie.data.subarray(we*Be/ie.data.BYTES_PER_ELEMENT,(we+1)*Be/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,we,ie.width,ie.height,1,ge,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ie.width,ie.height,K.depth,ge,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,oe,ie.width,ie.height,K.depth,0,ie.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ie.width,ie.height,K.depth,ge,N,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,oe,ie.width,ie.height,K.depth,0,ge,N,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_e&&U&&t.texStorage2D(n.TEXTURE_2D,he,oe,Ae[0].width,Ae[0].height);for(let Y=0,Se=Ae.length;Y<Se;Y++)ie=Ae[Y],M.format!==Ji?ge!==null?_e?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ie.width,ie.height,ge,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,oe,ie.width,ie.height,0,ie.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ie.width,ie.height,ge,N,ie.data):t.texImage2D(n.TEXTURE_2D,Y,oe,ie.width,ie.height,0,ge,N,ie.data)}else if(M.isDataArrayTexture)if(_e){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,oe,K.width,K.height,K.depth),J)if(M.layerUpdates.size>0){const Y=ov(K.width,K.height,M.format,M.type);for(const Se of M.layerUpdates){const Be=K.data.subarray(Se*Y/K.data.BYTES_PER_ELEMENT,(Se+1)*Y/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,K.width,K.height,1,ge,N,Be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ge,N,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,K.width,K.height,K.depth,0,ge,N,K.data);else if(M.isData3DTexture)_e?(U&&t.texStorage3D(n.TEXTURE_3D,he,oe,K.width,K.height,K.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ge,N,K.data)):t.texImage3D(n.TEXTURE_3D,0,oe,K.width,K.height,K.depth,0,ge,N,K.data);else if(M.isFramebufferTexture){if(U)if(_e)t.texStorage2D(n.TEXTURE_2D,he,oe,K.width,K.height);else{let Y=K.width,Se=K.height;for(let Be=0;Be<he;Be++)t.texImage2D(n.TEXTURE_2D,Be,oe,Y,Se,0,ge,N,null),Y>>=1,Se>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),K.parentNode!==Y){Y.appendChild(K),h.add(M),Y.onpaint=Se=>{const Be=Se.changedElements;for(const we of h)Be.includes(we.image)&&(we.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{const Be=n.RGBA,we=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,we,nt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(_e&&U){const Y=Ye(Ae[0]);t.texStorage2D(n.TEXTURE_2D,he,oe,Y.width,Y.height)}for(let Y=0,Se=Ae.length;Y<Se;Y++)ie=Ae[Y],_e?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ge,N,ie):t.texImage2D(n.TEXTURE_2D,Y,oe,ge,N,ie);M.generateMipmaps=!1}else if(_e){if(U){const Y=Ye(K);t.texStorage2D(n.TEXTURE_2D,he,oe,Y.width,Y.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,N,K)}else t.texImage2D(n.TEXTURE_2D,0,oe,ge,N,K);y(M)&&M.mipmapsAutoUpdate===!0&&S(re),ye.__version=pe.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function de(E,M,O){if(M.image.length!==6)return;const re=Fe(E,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);const pe=i.get(ne);if(ne.version!==pe.__version||re===!0){t.activeTexture(n.TEXTURE0+O);const ye=ut.getPrimaries(ut.workingColorSpace),se=M.colorSpace===$r?null:ut.getPrimaries(M.colorSpace),K=M.colorSpace===$r||ye===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ge=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,oe=[];for(let we=0;we<6;we++)!ge&&!N?oe[we]=g(M.image[we],!0,r.maxCubemapSize):oe[we]=N?M.image[we].image:M.image[we],oe[we]=De(M,oe[we]);const ie=oe[0],Ae=s.convert(M.format,M.colorSpace),_e=s.convert(M.type);let U=A(M.internalFormat,Ae,_e,M.normalized,M.colorSpace);const J=M.isVideoTexture!==!0,he=pe.__version===void 0||re===!0,Y=ne.dataReady;let Se=w(M,ie);Ke(n.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(U=_(M.format===Qr,M.type),he)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,ie.width,ie.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,U,ie.width,ie.height,0,Ae,_e,null)}else if(ge){J&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,U,ie.width,ie.height);for(let we=0;we<6;we++){Be=oe[we].mipmaps;for(let nt=0;nt<Be.length;nt++){const Mt=Be[nt];M.format!==Ji?Ae!==null?J?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Mt.width,Mt.height,Ae,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,U,Mt.width,Mt.height,0,Mt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Mt.width,Mt.height,Ae,_e,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,U,Mt.width,Mt.height,0,Ae,_e,Mt.data)}}}else{if(Be=M.mipmaps,J&&he){Be.length>0&&Se++;const we=Ye(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,U,we.width,we.height)}for(let we=0;we<6;we++)if(N){J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,oe[we].width,oe[we].height,Ae,_e,oe[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,U,oe[we].width,oe[we].height,0,Ae,_e,oe[we].data);for(let nt=0;nt<Be.length;nt++){const Rt=Be[nt].image[we].image;J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,Rt.width,Rt.height,Ae,_e,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,U,Rt.width,Rt.height,0,Ae,_e,Rt.data)}}else{J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ae,_e,oe[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,U,Ae,_e,oe[we]);for(let nt=0;nt<Be.length;nt++){const Mt=Be[nt];J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,Ae,_e,Mt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,U,Ae,_e,Mt.image[we])}}}y(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),pe.__version=ne.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function xe(E,M,O,re,ne,pe){const ye=s.convert(O.format,O.colorSpace),se=s.convert(O.type),K=A(O.internalFormat,ye,se,O.normalized,O.colorSpace),ge=i.get(M),N=i.get(O);if(N.__renderTarget=M,!ge.__hasExternalTextures){const oe=Math.max(1,M.width>>pe),ie=Math.max(1,M.height>>pe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,K,oe,ie,M.depth,0,ye,se,null):t.texImage2D(ne,pe,K,oe,ie,0,ye,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Te(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,N.__webglTexture,0,st(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,N.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(E,M,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){const re=M.depthTexture,ne=re&&re.isDepthTexture?re.type:null,pe=_(M.stencilBuffer,ne),ye=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(M),pe,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(M),pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,pe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,E)}else{const re=M.textures;for(let ne=0;ne<re.length;ne++){const pe=re[ne],ye=s.convert(pe.format,pe.colorSpace),se=s.convert(pe.type),K=A(pe.internalFormat,ye,se,pe.normalized,pe.colorSpace);Te(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(M),K,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(M),K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(E,M,O){const re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(M.depthTexture);ne.__renderTarget=M;const pe=re?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||pe.width!==M.width||pe.height!==M.height)&&(pe.width=M.width,pe.height=M.height,M.depthTexture.needsUpdate=!0),re?le(M.depthTexture,0):W(M.depthTexture,0);const ye=ne.__webglTexture,se=st(M),K=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ge=M.depthTexture.format===Qr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===cs)Te(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,K,ye,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ge,K,ye,0);else if(M.depthTexture.format===Qr)Te(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,K,ye,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ge,K,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(E){const M=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const re=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=re}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let re=0;re<6;re++)Oe(M.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?Oe(M.__webglFramebuffer[0],E,0):Oe(M.__webglFramebuffer,E,0);else if(O){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=n.createRenderbuffer(),qe(M.__webglDepthbuffer[re],E,!1);else{const ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),qe(M.__webglDepthbuffer,E,!1);else{const ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(E,M,O){const re=i.get(E);M!==void 0&&xe(re.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ze(E)}function tt(E){const M=E.texture,O=i.get(E),re=i.get(M);E.addEventListener("dispose",L),D(E);const ne=E.textures,pe=E.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=M.version,o.memory.textures++),pe){O.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){O.__webglFramebuffer[se]=[];for(let K=0;K<M.mipmaps.length;K++)O.__webglFramebuffer[se][K]=n.createFramebuffer()}else O.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)O.__webglFramebuffer[se]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ye)for(let se=0,K=ne.length;se<K;se++){const ge=i.get(ne[se]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Te(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let se=0;se<ne.length;se++){const K=ne[se];O.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[se]);const ge=s.convert(K.format,K.colorSpace),N=s.convert(K.type),oe=A(K.internalFormat,ge,N,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),ie=st(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,oe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,O.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)xe(O.__webglFramebuffer[se][K],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,K);else xe(O.__webglFramebuffer[se],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let se=0,K=ne.length;se<K;se++){const ge=ne[se],N=i.get(ge);let oe=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,N.__webglTexture),Ke(oe,ge),xe(O.__webglFramebuffer,E,ge,n.COLOR_ATTACHMENT0+se,oe,0),y(ge)&&S(oe)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,re.__webglTexture),Ke(se,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)xe(O.__webglFramebuffer[K],E,M,n.COLOR_ATTACHMENT0,se,K);else xe(O.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,se,0);y(M)?S(se):M.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Ze(E)}function B(E){const M=E.textures;for(let O=0,re=M.length;O<re;O++){const ne=M[O];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const pe=b(E),ye=i.get(ne).__webglTexture;t.bindTexture(pe,ye),S(pe),t.unbindTexture()}}}const St=[];function $e(E){if(E.samples>0){if(Te(E)===!1){const M=E.textures,O=E.width,re=E.height;let ne=n.COLOR_BUFFER_BIT;const pe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(E),se=M.length>1;if(se)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);const N=i.get(M[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,O,re,0,0,O,re,ne,n.NEAREST),l===!0&&(St.length=0,St.push(n.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&St.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);const N=i.get(M[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function st(E){return Math.min(r.maxSamples,E.samples)}function Te(E){const M=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(E){const M=o.render.frame;c.get(E)!==M&&(c.set(E,M),E.update())}function De(E,M){const O=E.colorSpace,re=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Bc&&O!==$r&&(ut.getTransfer(O)===gt?(re!==Ji||ne!==ii)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",O)),M}function Ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(u.width=E.naturalWidth||E.width,u.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(u.width=E.displayWidth,u.height=E.displayHeight):(u.width=E.width,u.height=E.height),u}this.allocateTextureUnit=Pe,this.resetTextureUnits=X,this.getTextureUnits=q,this.setTextureUnits=fe,this.setTexture2D=W,this.setTexture2DArray=ue,this.setTexture3D=ae,this.setTextureCube=le,this.rebindTextures=Qe,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Te,this.dispose=F}function WR(n,e){function t(i,r=$r){let s;const o=ut.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===Am)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vy)return n.BYTE;if(i===_y)return n.SHORT;if(i===yl)return n.UNSIGNED_SHORT;if(i===Tm)return n.INT;if(i===nr)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Sy)return n.ALPHA;if(i===My)return n.RGB;if(i===Ji)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===Rm)return n.RED;if(i===Cm)return n.RED_INTEGER;if(i===Bs)return n.RG;if(i===Pm)return n.RG_INTEGER;if(i===Lm)return n.RGBA_INTEGER;if(i===rc||i===sc||i===oc||i===ac)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===rc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===rc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ud||i===Fd||i===Od||i===kd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Od)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bd||i===zd||i===Gd||i===Hd||i===Vd||i===Oc||i===Wd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bd||i===zd)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hd)return s.COMPRESSED_R11_EAC;if(i===Vd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Oc)return s.COMPRESSED_RG11_EAC;if(i===Wd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xd||i===Yd||i===qd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep||i===tp||i===np||i===ip||i===rp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$d)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ep)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tp)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===np)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ip)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rp)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sp||i===op||i===ap)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sp)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===op)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ap)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lp||i===up||i===kc||i===cp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===lp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===up)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const XR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YR=`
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

}`;class qR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Gy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new on({vertexShader:XR,fragmentShader:YR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $R extends Vs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",v=new qR,d={},g=t.getContextAttributes();let y=null,S=null;const b=[],A=[],_=new ve;let w=null,D=null;const P=new Gn;P.viewport=new Nt;const R=new Gn;R.viewport=new Nt;const L=[P,R],G=new rT;let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let W=b[ee];return W===void 0&&(W=new ef,b[ee]=W),W.getTargetRaySpace()},this.getControllerGrip=function(ee){let W=b[ee];return W===void 0&&(W=new ef,b[ee]=W),W.getGripSpace()},this.getHand=function(ee){let W=b[ee];return W===void 0&&(W=new ef,b[ee]=W),W.getHandSpace()};function $(ee){const W=A.indexOf(ee.inputSource);if(W===-1)return;const ue=b[W];ue!==void 0&&(ue.update(ee.inputSource,ee.frame,u||o),ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function H(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",V);for(let ee=0;ee<b.length;ee++){const W=A[ee];W!==null&&(A[ee]=null,b[ee].disconnect(W))}C=null,F=null,v.reset();for(const ee in d)delete d[ee];if(e.setRenderTarget(y),p=null,f=null,h=null,r=null,S=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),D!==null){const ee=D.camera;ee.fov=D.fov,ee.zoom=D.zoom,ee.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ee){u=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",H),r.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ae=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=g.stencil?Qr:cs,ae=g.stencil?zo:nr);const Ee={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ee),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new On(f.textureWidth,f.textureHeight,{format:Ji,type:ii,depthTexture:new Vo(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new On(p.framebufferWidth,p.framebufferHeight,{format:Ji,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(ee){for(let W=0;W<ee.removed.length;W++){const ue=ee.removed[W],ae=A.indexOf(ue);ae>=0&&(A[ae]=null,b[ae].disconnect(ue))}for(let W=0;W<ee.added.length;W++){const ue=ee.added[W];let ae=A.indexOf(ue);if(ae===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=A.length){A.push(ue),ae=Ee;break}else if(A[Ee]===null){A[Ee]=ue,ae=Ee;break}if(ae===-1)break}const le=b[ae];le&&le.connect(ue)}}function k(ee,W){W===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(W.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let W=ee.near,ue=ee.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),G.near=R.near=P.near=W,G.far=R.far=P.far=ue,(C!==G.near||F!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),C=G.near,F=G.far),G.layers.mask=ee.layers.mask|6,P.layers.mask=G.layers.mask&-5,R.layers.mask=G.layers.mask&-3;const ae=ee.parent,le=G.cameras;k(G,ae);for(let Ee=0;Ee<le.length;Ee++)k(le[Ee],ae);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&ee.isPerspectiveCamera&&(D={camera:ee,fov:ee.fov,zoom:ee.zoom}),X(ee,G,ae)};function X(ee,W,ue){ue===null?ee.matrix.copy(W.matrixWorld):(ee.matrix.copy(ue.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(W.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(W.projectionMatrix),ee.projectionMatrixInverse.copy(W.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ho*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(ee){return d[ee]};let q=null;function fe(ee,W){if(c=W.getViewerPose(u||o),m=W,c!==null){const ue=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ae=!1;ue.length!==G.cameras.length&&(G.cameras.length=0,ae=!0);for(let Ne=0;Ne<ue.length;Ne++){const Ke=ue[Ne];let Fe=null;if(p!==null)Fe=p.getViewport(Ke);else{const me=h.getViewSubImage(f,Ke);Fe=me.viewport,Ne===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let Q=L[Ne];Q===void 0&&(Q=new Gn,Q.layers.enable(Ne),Q.viewport=new Nt,L[Ne]=Q),Q.matrix.fromArray(Ke.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ke.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ne===0&&(G.matrix.copy(Q.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ae===!0&&G.cameras.push(Q)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Ne=h.getDepthInformation(ue[0]);Ne&&Ne.isValid&&Ne.texture&&v.init(Ne,r.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<ue.length;Ne++){const Ke=ue[Ne].camera;if(Ke){let Fe=d[Ke];Fe||(Fe=new Gy,d[Ke]=Fe);const Q=h.getCameraImage(Ke);Fe.sourceTexture=Q}}}}for(let ue=0;ue<b.length;ue++){const ae=A[ue],le=b[ue];ae!==null&&le!==void 0&&le.update(ae,W,u||o)}q&&q(ee,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null}const Pe=new iS;Pe.setAnimationLoop(fe),this.setAnimationLoop=function(ee){q=ee},this.dispose=function(){}}}const KR=new xt,dS=new je;dS.set(-1,0,0,0,1,0,0,0,1);function ZR(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Qy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,y,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),c(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,S)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),x(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,y):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===ln&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===ln&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),y=g.envMap,S=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(KR.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(dS),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=y*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function x(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function JR(n,e,t,i){let r={},s={};function o(g,y){const S=y.program;i.uniformBlockBinding(g,S,r[g.id])}function a(g,y){let S=r[g.id];S===void 0&&(m(g),S=l(g),r[g.id]=S,g.addEventListener("dispose",v));const b=y.program;i.updateUBOMapping(g,b);const A=e.render.frame;s[g.id]!==A&&(u(g),s[g.id]=A)}function l(g){const y=n.createBuffer(),S=g.__size,b=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(g){const y=r[g.id],S=g.uniforms,b=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,_=S.length;A<_;A++){const w=S[A];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)c(w[D],A,D,b);else c(w,A,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,y,S,b){if(f(g,y,S,b)===!0){const A=g.__offset,_=g.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){const P=_[D],R=x(P,!0);h(P,g.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,g.__data)}}function h(g,y,S){typeof g=="number"||typeof g=="boolean"?y[S]=g:g.isMatrix3?(y[S]=g.elements[0],y[S+1]=g.elements[1],y[S+2]=g.elements[2],y[S+3]=0,y[S+4]=g.elements[3],y[S+5]=g.elements[4],y[S+6]=g.elements[5],y[S+7]=0,y[S+8]=g.elements[6],y[S+9]=g.elements[7],y[S+10]=g.elements[8],y[S+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-S),S):g.toArray(y,S)}function f(g,y,S,b){const A=g.value,_=y+"_"+S;if(Array.isArray(A)){b[_]===void 0&&(b[_]=[]);const w=b[_];let D=!1;for(let P=0;P<A.length;P++)p(A[P],w,P)===!0&&(D=!0);return D}return p(A,b,_)}function p(g,y,S){if(y[S]===void 0)return typeof g=="number"||typeof g=="boolean"?y[S]=g:ArrayBuffer.isView(g)?y[S]=g.slice():y[S]=g.clone(),!0;{const b=y[S];if(typeof g=="number"||typeof g=="boolean"){if(b!==g)return y[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(b.equals(g)===!1)return b.copy(g),!0}}return!1}function m(g){const y=g.uniforms;let S=0;const b=16;for(let _=0,w=y.length;_<w;_++){const D=Array.isArray(y[_])?y[_]:[y[_]];for(let P=0,R=D.length;P<R;P++){const L=D[P],G=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(y[_])||Array.isArray(L.value);let F=S;for(let H=0,V=G.length;H<V;H++){const k=G[H],X=x(k,C),q=S%b,fe=q%X.boundary,Pe=q+fe;S+=fe,Pe!==0&&b-Pe<X.storage&&(S+=b-Pe),H===0&&(F=S),S+=X.storage}const $=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new $((S-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}const A=S%b;return A>0&&(S+=b-A),g.__size=S,g.__cache={},this}function x(g,y){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(g){const y=g.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const QR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function jR(){return Wi===null&&(Wi=new Oy(QR,16,16,Bs,Fn),Wi.name="DFG_LUT",Wi.minFilter=Vn,Wi.magFilter=Vn,Wi.wrapS=Sr,Wi.wrapT=Sr,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class e3{constructor(e={}){const{canvas:t=Rw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=p,v=new Set([Lm,Pm,Cm]),d=new Set([ii,nr,yl,zo,Am,bm]),g=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let b=null,A=null;const _=[],w=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let R=!1,L=null,G=null,C=null,F=null;this._outputColorSpace=ei;let $=0,H=0,V=null,k=-1,X=null;const q=new Nt,fe=new Nt;let Pe=null;const ee=new Ve(0);let W=0,ue=t.width,ae=t.height,le=1,Ee=null,Ue=null;const Ne=new Nt(0,0,ue,ae),Ke=new Nt(0,0,ue,ae);let Fe=!1;const Q=new Ml,me=new Bm;let ce=!1,de=!1;const xe=new xt,qe=new I,Oe=new Nt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function tt(){return V===null?le:1}let B=i;function St(T,z){return t.getContext(T,z)}let $e,st,Te,ht,De,Ye,E,M,O,re,ne,pe,ye,se,K,ge,N,oe,ie,Ae,_e,U,J;try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_m}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",we,!1),B===null){const z="webgl2";if(B=St(z,T),B===null)throw St(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(T){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),dt("WebGLRenderer: "+T.message),T}function he(){$e=new ib(B),$e.init(),_e=new WR(B,$e),st=new YA(B,$e,e,_e),Te=new HR(B,$e),st.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),G=B.createFramebuffer(),C=B.createFramebuffer(),F=B.createFramebuffer(),ht=new ob(B),De=new RR,Ye=new VR(B,$e,Te,De,st,_e,ht),E=new nb(P),M=new lT(B),U=new WA(B,M),O=new rb(B,M,ht,U),re=new lb(B,O,M,U,ht),oe=new ab(B,st,Ye),K=new qA(De),ne=new bR(P,E,$e,st,U,K),pe=new ZR(P,De),ye=new PR,se=new FR($e),N=new VA(P,E,Te,re,m,l),ge=new GR(P,re,st),J=new JR(B,ht,st,Te),ie=new XA(B,$e,ht),Ae=new sb(B,$e,ht),ht.programs=ne.programs,P.capabilities=st,P.extensions=$e,P.properties=De,P.renderLists=ye,P.shadowMap=ge,P.state=Te,P.info=ht}x!==ii&&(D=new cb(x,t.width,t.height,a,r,s));const Y=new $R(P,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=$e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=$e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(ue,ae,!1))},this.getSize=function(T){return T.set(ue,ae)},this.setSize=function(T,z,te=!0){if(Y.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=T,ae=z,t.width=Math.floor(T*le),t.height=Math.floor(z*le),te===!0&&(t.style.width=T+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(ue*le,ae*le).floor()},this.setDrawingBufferSize=function(T,z,te){ue=T,ae=z,le=te,t.width=Math.floor(T*te),t.height=Math.floor(z*te),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===ii){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(q)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,z,te,Z){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,z,te,Z),Te.viewport(q.copy(Ne).multiplyScalar(tt()).round())},this.getScissor=function(T){return T.copy(Ke)},this.setScissor=function(T,z,te,Z){T.isVector4?Ke.set(T.x,T.y,T.z,T.w):Ke.set(T,z,te,Z),Te.scissor(fe.copy(Ke).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(T){Te.setScissorTest(Fe=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){Ue=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,te=!0){let Z=0;if(T){let j=!1;if(V!==null){const Re=V.texture.format;j=v.has(Re)}if(j){const Re=V.texture.type,ze=d.has(Re),be=N.getClearColor(),Ie=N.getClearAlpha(),We=be.r,et=be.g,at=be.b;ze?(g[0]=We,g[1]=et,g[2]=at,g[3]=Ie,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=We,y[1]=et,y[2]=at,y[3]=Ie,B.clearBufferiv(B.COLOR,0,y))}else Z|=B.COLOR_BUFFER_BIT}z&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),ye.dispose(),se.dispose(),Ye.dispose(),De.dispose(),E.dispose(),re.dispose(),O.dispose(),U.dispose(),J.dispose(),ne.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",or),Y.removeEventListener("sessionend",Gi),Vt.stop()};function Se(T){T.preventDefault(),Hc("WebGLRenderer: Context Lost."),R=!0}function Be(){Hc("WebGLRenderer: Context Restored."),R=!1;const T=ht.autoReset,z=ge.enabled,te=ge.autoUpdate,Z=ge.needsUpdate,j=ge.type;he(),ht.autoReset=T,ge.enabled=z,ge.autoUpdate=te,ge.needsUpdate=Z,ge.type=j}function we(T){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){const z=T.target;z.removeEventListener("dispose",nt),Mt(z)}function Mt(T){Rt(T),De.remove(T)}function Rt(T){const z=De.get(T).programs;z!==void 0&&(z.forEach(function(te){ne.releaseProgram(te)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,te,Z,j,Re){z===null&&(z=Ze);const ze=j.isMesh&&j.matrixWorld.determinantAffine()<0,be=_S(T,z,te,Z,j);Te.setMaterial(Z,ze);let Ie=te.index,We=1;if(Z.wireframe===!0){if(Ie=O.getWireframeAttribute(te),Ie===void 0)return;We=2}const et=te.drawRange,at=te.attributes.position;let Ge=et.start*We,lt=(et.start+et.count)*We;Re!==null&&(Ge=Math.max(Ge,Re.start*We),lt=Math.min(lt,(Re.start+Re.count)*We)),Ie!==null?(Ge=Math.max(Ge,0),lt=Math.min(lt,Ie.count)):at!=null&&(Ge=Math.max(Ge,0),lt=Math.min(lt,at.count));const Wt=lt-Ge;if(Wt<0||Wt===1/0)return;U.setup(j,Z,be,te,Ie);let wt,yt=ie;if(Ie!==null&&(wt=M.get(Ie),yt=Ae,yt.setIndex(wt)),j.isMesh)Z.wireframe===!0?(Te.setLineWidth(Z.wireframeLinewidth*tt()),yt.setMode(B.LINES)):yt.setMode(B.TRIANGLES);else if(j.isLine){let gn=Z.linewidth;gn===void 0&&(gn=1),Te.setLineWidth(gn*tt()),j.isLineSegments?yt.setMode(B.LINES):j.isLineLoop?yt.setMode(B.LINE_LOOP):yt.setMode(B.LINE_STRIP)}else j.isPoints?yt.setMode(B.POINTS):j.isSprite&&yt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if($e.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const gn=j._multiDrawStarts,He=j._multiDrawCounts,Cn=j._multiDrawCount,mt=Ie?M.get(Ie).bytesPerElement:1,ms=De.get(Z).currentProgram.getUniforms();for(let vn=0;vn<Cn;vn++)ms.setValue(B,"_gl_DrawID",vn),yt.render(gn[vn]/mt,He[vn])}else if(j.isInstancedMesh)yt.renderInstances(Ge,Wt,j.count);else if(te.isInstancedBufferGeometry){const gn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,He=Math.min(te.instanceCount,gn);yt.renderInstances(Ge,Wt,He)}else yt.render(Ge,Wt)};function Ht(T,z,te,Z){L!==null&&T.isNodeMaterial&&L.setObject(Z,T),ce===!0&&K.setState(T,te,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,ea(T,z,Z),T.side=ks,T.needsUpdate=!0,ea(T,z,Z),T.side=sn):ea(T,z,Z)}this.compile=function(T,z,te=null){te===null&&(te=T),L!==null&&L.renderStart(T,z,te),A=se.get(te),A.init(z),w.push(A),te.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),T!==te&&T.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),de=this.localClippingEnabled,ce=K.init(this.clippingPlanes,de),ce===!0&&K.setGlobalState(this.clippingPlanes,z),L!==null&&ge.render(A.state.shadowsArray,te,z);const Z=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Re=j.material;if(Re)if(Array.isArray(Re))for(let ze=0;ze<Re.length;ze++){const be=Re[ze];Ht(be,te,z,j),Z.add(be)}else Ht(Re,te,z,j),Z.add(Re)}),A=w.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(T,z,te=null){const Z=this.compile(T,z,te);return new Promise(j=>{function Re(){if(Z.forEach(function(ze){const Ie=De.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(ze)}),Z.size===0){j(T);return}setTimeout(Re,10)}$e.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Rn=null;function qn(T){Rn&&Rn(T)}function or(){Vt.stop()}function Gi(){Vt.start()}const Vt=new iS;Vt.setAnimationLoop(qn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(T){Rn=T,Y.setAnimationLoop(T),T===null?Vt.stop():Vt.start()},Y.addEventListener("sessionstart",or),Y.addEventListener("sessionend",Gi),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(T,z);const te=Y.enabled===!0&&Y.isPresenting===!0,Z=D!==null&&(V===null||te)&&D.begin(P,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(z),z=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,z,V),A=se.get(T,w.length),A.init(z),A.state.textureUnits=Ye.getTextureUnits(),w.push(A),xe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?me.setFromArrayCamera(z):Q.setFromProjectionMatrix(xe,Fi,z.reversedDepth),de=this.localClippingEnabled,ce=K.init(this.clippingPlanes,de),b=ye.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const ze=P.xr.getDepthSensingMesh();ze!==null&&$n(ze,z,-1/0,P.sortObjects)}$n(T,z,0,P.sortObjects),b.finish(),L!==null&&L.updateLights(A.state.lightsArray),P.sortObjects===!0&&b.sort(Ee,Ue),Qe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Qe&&N.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&K.beginShadows();const j=A.state.shadowsArray;if(ge.render(j,T,z),ce===!0&&K.endShadows(),(Z&&D.hasRenderPass())===!1){const ze=b.opaque,be=b.transmissive;if(A.setupLights(),z.isArrayCamera){const Ie=z.cameras;if(be.length>0)for(let We=0,et=Ie.length;We<et;We++){const at=Ie[We];hi(ze,be,T,at)}Qe&&N.render(T);for(let We=0,et=Ie.length;We<et;We++){const at=Ie[We];Mi(b,T,at,at.viewport)}}else be.length>0&&hi(ze,be,T,z),Qe&&N.render(T),Mi(b,T,z)}V!==null&&H===0&&(Ye.updateMultisampleRenderTarget(V),Ye.updateRenderTargetMipmap(V)),Z&&D.end(P),T.isScene===!0&&T.onAfterRender(P,T,z),U.resetDefaultState(),k=-1,X=null,w.pop(),w.length>0?(A=w[w.length-1],Ye.setTextureUnits(A.state.textureUnits),ce===!0&&K.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,L!==null&&L.renderEnd()};function $n(T,z,te,Z){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const ze=z.isArrayCamera?me:Q;if(!T.frustumCulled||T.intersectsFrustum(ze)){Z&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);const be=re.update(T),Ie=T.material;Ie.visible&&b.push(T,be,Ie,te,Oe.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){const ze=z.isArrayCamera?me:Q;if(!T.frustumCulled||T.intersectsFrustum(ze)){const be=re.update(T),Ie=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Oe.copy(be.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(Ie)){const We=be.groups;for(let et=0,at=We.length;et<at;et++){const Ge=We[et],lt=Ie[Ge.materialIndex];lt&&lt.visible&&b.push(T,be,lt,te,Oe.z,Ge,z)}}else Ie.visible&&b.push(T,be,Ie,te,Oe.z,null,z)}}}const Re=T.children;for(let ze=0,be=Re.length;ze<be;ze++)$n(Re[ze],z,te,Z)}function Mi(T,z,te,Z){const{opaque:j,transmissive:Re,transparent:ze}=T;A.setupLightsView(te),ce===!0&&K.setGlobalState(P.clippingPlanes,te),Z&&Te.viewport(q.copy(Z)),j.length>0&&wi(j,z,te),Re.length>0&&wi(Re,z,te),ze.length>0&&wi(ze,z,te),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function hi(T,z,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Z.id]===void 0){const Ge=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Z.id]=new On(1,1,{generateMipmaps:!0,type:Ge?Fn:ii,minFilter:Jr,samples:Math.max(4,st.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Re=A.state.transmissionRenderTarget[Z.id],ze=Z.viewport||q;Re.setSize(ze.z*P.transmissionResolutionScale,ze.w*P.transmissionResolutionScale);const be=P.getRenderTarget(),Ie=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(ee),W=P.getClearAlpha(),W<1&&P.setClearColor(16777215,.5),P.clear(),Qe&&N.render(te);const et=P.toneMapping;P.toneMapping=Tr;const at=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),A.setupLightsView(Z),ce===!0&&K.setGlobalState(P.clippingPlanes,Z),wi(T,te,Z),Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let lt=0,Wt=z.length;lt<Wt;lt++){const wt=z[lt],{object:yt,geometry:gn,material:He,group:Cn}=wt;if(He.side===sn&&yt.layers.test(Z.layers)){const mt=He.side;He.side=ln,He.needsUpdate=!0,n0(yt,te,Z,gn,He,Cn),He.side=mt,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re))}P.setRenderTarget(be,Ie,We),P.setClearColor(ee,W),at!==void 0&&(Z.viewport=at),P.toneMapping=et}function wi(T,z,te){const Z=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Re=T.length;j<Re;j++){const ze=T[j],{object:be,geometry:Ie,group:We}=ze;let et=ze.material;et.allowOverride===!0&&Z!==null&&(et=Z),be.layers.test(te.layers)&&n0(be,z,te,Ie,et,We)}}function n0(T,z,te,Z,j,Re){L!==null&&j.isNodeMaterial&&L.setObject(T,j),T.onBeforeRender(P,z,te,Z,j,Re),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(P,z,te,Z,T,Re),j.transparent===!0&&j.side===sn&&j.forceSinglePass===!1?(j.side=ln,j.needsUpdate=!0,P.renderBufferDirect(te,z,Z,j,T,Re),j.side=ks,j.needsUpdate=!0,P.renderBufferDirect(te,z,Z,j,T,Re),j.side=sn):P.renderBufferDirect(te,z,Z,j,T,Re),T.onAfterRender(P,z,te,Z,j,Re)}function i0(T){let z=0;for(const te of T)te.texture!==null&&z++;return z}function ea(T,z,te){z.isScene!==!0&&(z=Ze);const Z=De.get(T),j=A.state.lights,Re=A.state.shadowsArray,ze=j.state.version,be=ne.getParameters(T,j.state,Re,z,te,A.state.lightProbeGridArray),Ie=ne.getProgramCacheKey(be);let We=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;const et=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=E.get(T.envMap||Z.environment,et),Z.envMapRotation=Z.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",nt),We=new Map,Z.programs=We,Z.programVariants=new Map);let at=We.get(Ie);if(at!==void 0){if(Z.currentProgram===at&&Z.lightsStateVersion===ze)return s0(T,be),at}else be.uniforms=ne.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,te,be),T.onBeforeCompile(be,P),at=ne.acquireProgram(be,Ie),We.set(Ie,at),Z.uniforms=be.uniforms;const Ge=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=K.uniform),s0(T,be),Z.needsLights=yS(T),Z.lightsStateVersion=ze,Z.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.sunLights.value=j.state.sun,Ge.sunLightShadows.value=j.state.sunShadow,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.sunShadowMatrix.value=j.state.sunShadowMatrix,Ge.sunShadowCascade.value=j.state.sunShadowCascade,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=i0(A.state.lightProbeGridArray),Z.currentProgram=at,Z.uniformsList=null,at}function vS(T,z,te,Z,j){const Re=De.get(T),ze=Re.currentProgram.id+","+Z+","+j;let be=Re.programVariants.get(ze);return be===void 0?(be=ea(T,z,te),Re.programVariants.set(ze,be)):(Re.currentProgram=be,Re.uniformsList=null,Re.outputColorSpace=Z,Re.toneMapping=j),be}function r0(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=uc.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function s0(T,z){const te=De.get(T);te.outputColorSpace=z.outputColorSpace,te.batching=z.batching,te.batchingColor=z.batchingColor,te.instancing=z.instancing,te.instancingColor=z.instancingColor,te.instancingMorph=z.instancingMorph,te.skinning=z.skinning,te.morphTargets=z.morphTargets,te.morphNormals=z.morphNormals,te.morphColors=z.morphColors,te.morphTargetsCount=z.morphTargetsCount,te.numClippingPlanes=z.numClippingPlanes,te.numIntersection=z.numClipIntersection,te.vertexAlphas=z.vertexAlphas,te.vertexTangents=z.vertexTangents,te.toneMapping=z.toneMapping}function _S(T,z,te,Z,j){z.isScene!==!0&&(z=Ze),Ye.resetTextureUnits();const Re=z.fog,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,be=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ut.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,We=E.get(Z.envMap||ze,Ie),et=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,at=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!te.morphAttributes.position,lt=!!te.morphAttributes.normal,Wt=!!te.morphAttributes.color;let wt=Tr;Z.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(wt=P.toneMapping);const yt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gn=yt!==void 0?yt.length:0,He=De.get(Z),Cn=A.state.lights;if(ce===!0&&(de===!0||T!==X)){const Lt=T===X&&Z.id===k;K.setState(Z,T,Lt)}let mt=!1,ms=!1;Z.version===He.__version?He.needsLights&&He.lightsStateVersion!==Cn.state.version||j.isBatchedMesh&&He.batching===!1||!j.isBatchedMesh&&He.batching===!0||j.isBatchedMesh&&He.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&He.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&He.instancing===!1||!j.isInstancedMesh&&He.instancing===!0||j.isSkinnedMesh&&He.skinning===!1||!j.isSkinnedMesh&&He.skinning===!0||j.isInstancedMesh&&He.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&He.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&He.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&He.instancingMorph===!1&&j.morphTexture!==null||He.envMap!==We||Z.fog===!0&&He.fog!==Re||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==K.numPlanes||He.numIntersection!==K.numIntersection)||He.vertexAlphas!==et||He.vertexTangents!==at||He.morphTargets!==Ge||He.morphNormals!==lt||He.morphColors!==Wt||He.morphTargetsCount!==gn||He.numLightProbeGrids!==i0(A.state.lightProbeGridArray)?mt=!0:(He.outputColorSpace!==be||He.toneMapping!==wt)&&(ms=!0):(mt=!0,He.__version=Z.version);let vn=He.currentProgram;(mt===!0||ms===!0)&&(vn=ms===!0?vS(Z,z,j,be,wt):ea(Z,z,j),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,vn,He));let Ol=!1,Nr=!1,gs=!1;const ft=vn.getUniforms(),cn=He.uniforms;if(Te.useProgram(vn.program)&&(Ol=!0,Nr=!0,gs=!0),Z.id!==k&&(k=Z.id,Nr=!0),Ol||X!==T){Te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(B,"projectionMatrix",T.projectionMatrix),ft.setValue(B,"viewMatrix",T.matrixWorldInverse);const tn=ft.map.cameraPosition;tn!==void 0&&tn.setValue(B,qe.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ft.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,Nr=!0,gs=!0)}if(He.needsLights&&(Cn.state.sunShadowMap.length>0&&ft.setValue(B,"sunShadowMap",Cn.state.sunShadowMap,Ye),Cn.state.directionalShadowMap.length>0&&ft.setValue(B,"directionalShadowMap",Cn.state.directionalShadowMap,Ye),Cn.state.spotShadowMap.length>0&&ft.setValue(B,"spotShadowMap",Cn.state.spotShadowMap,Ye),Cn.state.pointShadowMap.length>0&&ft.setValue(B,"pointShadowMap",Cn.state.pointShadowMap,Ye)),j.isSkinnedMesh){ft.setOptional(B,j,"bindMatrix"),ft.setOptional(B,j,"bindMatrixInverse");const Lt=j.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(B,"boneTexture",Lt.boneTexture,Ye))}j.isBatchedMesh&&(ft.setOptional(B,j,"batchingTexture"),ft.setValue(B,"batchingTexture",j._matricesTexture,Ye),ft.setOptional(B,j,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",j._indirectTexture,Ye),ft.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",j._colorsTexture,Ye));const Ei=te.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&oe.update(j,te,vn),(Nr||He.receiveShadow!==j.receiveShadow)&&(He.receiveShadow=j.receiveShadow,ft.setValue(B,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=jR()),Nr){if(ft.setValue(B,"toneMappingExposure",P.toneMappingExposure),He.needsLights&&xS(cn,gs),Re&&Z.fog===!0&&pe.refreshFogUniforms(cn,Re),pe.refreshMaterialUniforms(cn,Z,le,ae,A.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){const Lt=S;let tn=0;for(const ar of A.state.lightProbeGridArray)ar.texture!==null&&(Lt.textures[tn]=ar.texture,Lt.min[tn]=ar.boundingBox.min,Lt.max[tn]=ar.boundingBox.max,Lt.resolution[tn]=ar.resolution,tn++);for(const ar in Lt)Lt[ar].length=tn;cn.probesSH.value=Lt.textures,cn.probesMin.value=Lt.min,cn.probesMax.value=Lt.max,cn.probesResolution.value=Lt.resolution}uc.upload(B,r0(He),cn,Ye)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(uc.upload(B,r0(He),cn,Ye),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ft.setValue(B,"center",j.center),ft.setValue(B,"modelViewMatrix",j.modelViewMatrix),ft.setValue(B,"normalMatrix",j.normalMatrix),ft.setValue(B,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){const Lt=Z.uniformsGroups;for(let tn=0,ar=Lt.length;tn<ar;tn++){const a0=Lt[tn];J.update(a0,vn),J.bind(a0,vn)}}return vn}function xS(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function yS(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,z,te){const Z=De.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=z,De.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const te=De.get(T);te.__webglFramebuffer=z,te.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,te=0){V=T,$=z,H=te;let Z=null,j=!1,Re=!1;if(T){const be=De.get(T);if(be.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),q.copy(T.viewport),fe.copy(T.scissor),Pe=T.scissorTest,Te.viewport(q),Te.scissor(fe),Te.setScissorTest(Pe),k=-1;return}else if(be.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(be.__hasExternalTextures)Ye.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const et=T.depthTexture;if(be.__boundDepthTexture!==et){if(et!==null&&De.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}const Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Re=!0);const We=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[z])?Z=We[z][te]:Z=We[z],j=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?Z=De.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[te]:Z=We,q.copy(T.viewport),fe.copy(T.scissor),Pe=T.scissorTest}else q.copy(Ne).multiplyScalar(le).floor(),fe.copy(Ke).multiplyScalar(le).floor(),Pe=Fe;if(te!==0&&(Z=G),Te.bindFramebuffer(B.FRAMEBUFFER,Z)&&Te.drawBuffers(T,Z),Te.viewport(q),Te.scissor(fe),Te.setScissorTest(Pe),j){const be=De.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,te)}else if(Re){const be=z;for(let Ie=0;Ie<T.textures.length;Ie++){const We=De.get(T.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,We.__webglTexture,te,be)}}else if(T!==null&&te!==0){const be=De.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,te)}k=-1};function o0(T){const z=De.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=st.textureFormatReadable(T.format),z.__typeReadable=st.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,te,Z,j,Re,ze,be=0){if(!(T&&T.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Te.bindFramebuffer(B.FRAMEBUFFER,Ie);try{const We=T.textures[be],et=We.format,at=We.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);const Ge=o0(We);if(Ge.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Z&&te>=0&&te<=T.height-j&&B.readPixels(z,te,Z,j,_e.convert(et),_e.convert(at),Re)}finally{const We=V!==null?De.get(V).__webglFramebuffer:null;Te.bindFramebuffer(B.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,z,te,Z,j,Re,ze,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(z>=0&&z<=T.width-Z&&te>=0&&te<=T.height-j){Te.bindFramebuffer(B.FRAMEBUFFER,Ie);const We=T.textures[be],et=We.format,at=We.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);const Ge=o0(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(z,te,Z,j,_e.convert(et),_e.convert(at),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Wt=V!==null?De.get(V).__webglFramebuffer:null;Te.bindFramebuffer(B.FRAMEBUFFER,Wt);const wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cw(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(lt),B.deleteSync(wt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,te=0){const Z=Math.pow(2,-te),j=Math.floor(T.image.width*Z),Re=Math.floor(T.image.height*Z),ze=z!==null?z.x:0,be=z!==null?z.y:0;Ye.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,ze,be,j,Re),Te.unbindTexture()},this.copyTextureToTexture=function(T,z,te=null,Z=null,j=0,Re=0){let ze,be,Ie,We,et,at,Ge,lt,Wt;const wt=T.isCompressedTexture?T.mipmaps[Re]:T.image;if(te!==null)ze=te.max.x-te.min.x,be=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,We=te.min.x,et=te.min.y,at=te.isBox3?te.min.z:0;else{const ft=Math.pow(2,-j);ze=Math.floor(wt.width*ft),be=Math.floor(wt.height*ft),T.isDataArrayTexture?Ie=wt.depth:T.isData3DTexture?Ie=Math.floor(wt.depth*ft):Ie=1,We=0,et=0,at=0}Z!==null?(Ge=Z.x,lt=Z.y,Wt=Z.z):(Ge=0,lt=0,Wt=0);const yt=_e.convert(z.format),gn=_e.convert(z.type);let He;z.isData3DTexture?(Ye.setTexture3D(z,0),He=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ye.setTexture2DArray(z,0),He=B.TEXTURE_2D_ARRAY):(Ye.setTexture2D(z,0),He=B.TEXTURE_2D),Te.activeTexture(B.TEXTURE0),Te.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),Te.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Te.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const Cn=Te.getParameter(B.UNPACK_ROW_LENGTH),mt=Te.getParameter(B.UNPACK_IMAGE_HEIGHT),ms=Te.getParameter(B.UNPACK_SKIP_PIXELS),vn=Te.getParameter(B.UNPACK_SKIP_ROWS),Ol=Te.getParameter(B.UNPACK_SKIP_IMAGES);Te.pixelStorei(B.UNPACK_ROW_LENGTH,wt.width),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt.height),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,We),Te.pixelStorei(B.UNPACK_SKIP_ROWS,et),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,at);const Nr=T.isDataArrayTexture||T.isData3DTexture,gs=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const ft=De.get(T),cn=De.get(z),Ei=De.get(ft.__renderTarget),Lt=De.get(cn.__renderTarget);Te.bindFramebuffer(B.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let tn=0;tn<Ie;tn++)Nr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(T).__webglTexture,j,at+tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(z).__webglTexture,Re,Wt+tn)),B.blitFramebuffer(We,et,We+ze,et+be,Ge,lt,Ge+ze,lt+be,B.DEPTH_BUFFER_BIT,B.NEAREST);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||De.has(T)){const ft=De.get(T),cn=De.get(z);Te.bindFramebuffer(B.READ_FRAMEBUFFER,C),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Ei=0;Ei<Ie;Ei++)Nr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,j,at+Ei):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,j),gs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,Re,Wt+Ei):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,Re),j!==0?B.blitFramebuffer(We,et,We+ze,et+be,Ge,lt,Ge+ze,lt+be,B.COLOR_BUFFER_BIT,B.NEAREST):gs?B.copyTexSubImage3D(He,Re,Ge,lt,Wt+Ei,We,et,ze,be):B.copyTexSubImage2D(He,Re,Ge,lt,We,et,ze,be);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(He,Re,Ge,lt,Wt,ze,be,Ie,yt,gn,wt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(He,Re,Ge,lt,Wt,ze,be,Ie,yt,wt.data):B.texSubImage3D(He,Re,Ge,lt,Wt,ze,be,Ie,yt,gn,wt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,Ge,lt,ze,be,yt,gn,wt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,Ge,lt,wt.width,wt.height,yt,wt.data):B.texSubImage2D(B.TEXTURE_2D,Re,Ge,lt,ze,be,yt,gn,wt);Te.pixelStorei(B.UNPACK_ROW_LENGTH,Cn),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,ms),Te.pixelStorei(B.UNPACK_SKIP_ROWS,vn),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Ol),Re===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(He),Te.unbindTexture()},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){$=0,H=0,V=null,Te.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function t3(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Rv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<o[c].length;++x)p.push(o[c][x][f]);const m=Rv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Rv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Qt(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let m=0;m<t;m++){const x=c.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}class ti{constructor(){this.parts=[],this.placer=new Tt}add(e,t=0,i=0,r=0,s=0,o=0,a=0,l=1,u=l,c=l){this.placer.position.set(t,i,r),this.placer.rotation.set(s,o,a),this.placer.scale.set(l,u,c),this.placer.updateMatrix();const h=e.index?e.toNonIndexed():e.clone();return h.applyMatrix4(this.placer.matrix),this.parts.push(h),this}geometry(){const e=t3(this.parts,!1);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){const i=new Xe(this.geometry(),e);return i.castShadow=t,i.receiveShadow=!0,i}}function Ci(n,e){const t=n.getAttribute("position").count,i=new Float32Array(t*3);for(let r=0;r<t;r+=1)e.toArray(i,r*3);return n.setAttribute("color",new Qt(i,3)),n}function Di(n,e,t,i,r){const s=new Is,o=Math.PI*2/e,a=Math.min(.075,n*.14),l=(m,x,v=!1)=>{v?s.moveTo(Math.cos(x)*m,Math.sin(x)*m):s.lineTo(Math.cos(x)*m,Math.sin(x)*m)};for(let m=0;m<e;m+=1){const x=m*o;l(n-a,x-o*.3,m===0),l(n+a*.75,x-o*.15),l(n+a,x-o*.1),l(n+a,x+o*.1),l(n+a*.75,x+o*.15),l(n-a,x+o*.3)}s.closePath();const u=m=>{const x=new Wo;m(x),s.holes.push(x)},c=r*1.18,h=n-a-n*.11,f=(m,x,v,d)=>u(g=>{g.absarc(0,0,x,v,d,!1),g.absarc(0,0,m,d,v,!0),g.closePath()});if(i==="round"||i==="many"){const m=i==="round"?6:9,x=(c+h)/2,v=Math.min((h-c)/2,Math.sin(Math.PI/m)*x*.8);for(let d=0;d<m;d+=1){const g=d/m*Math.PI*2;u(y=>y.absarc(Math.cos(g)*x,Math.sin(g)*x,v,0,Math.PI*2,!0))}}else if(i==="wedge")for(let m=0;m<5;m+=1){const x=m/5*Math.PI*2;f(c,h,x+.13,x+Math.PI*.4-.13)}else if(i==="slot")for(let m=0;m<12;m+=1){const x=m/12*Math.PI*2;f(c,h,x+.1,x+Math.PI/6-.1)}else for(let m=0;m<3;m+=1){const x=m/3*Math.PI*2;f(c+.03,h,x+.24,x+Math.PI*.66-.24)}const p=new as(s,{depth:t,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:1,curveSegments:10});return p.translate(0,0,-t/2),p}function cc(n){const e=new Is,t=48;for(let s=0;s<=t;s+=1){const o=s/t*Math.PI*2,a=n*(.36+.64*Math.pow(Math.abs(Math.cos(o)),.85)),l=Math.cos(o)*a,u=Math.sin(o)*a*1.15;s===0?e.moveTo(l,u):e.lineTo(l,u)}for(const s of[-1,1]){const o=new Wo;o.absellipse(s*n*.6,0,n*.21,n*.25,0,Math.PI*2,!0),e.holes.push(o)}const i=new as(e,{depth:.07,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:14}),r=new ti;return r.add(i,0,0,.36),r.add(new Ct(n*.17,n*.17,.4,16),0,0,.2,Math.PI/2),r.add(new ni(n*.19,.03,8,20),0,0,.12),r.add(new zt(n*.17,14,10),0,0,.47),r.geometry()}class n3{constructor(e,t,i){this.inner=e,this.outer=t,this.width=i,this.geometry=new Bt,this.points=190,this.shown=-1;const r=this.points*2;this.position=new Qt(new Float32Array(r*3),3),this.normal=new Qt(new Float32Array(r*3),3);const s=new Float32Array(r*2),o=[];for(let a=0;a<this.points;a+=1)if(s[a*4]=a/12,s[a*4+1]=0,s[a*4+2]=a/12,s[a*4+3]=1,a>0){const l=a*2;o.push(l-2,l,l-1,l-1,l,l+1)}this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("normal",this.normal),this.geometry.setAttribute("uv",new Qt(s,2)),this.geometry.setIndex(o),this.set(0)}set(e){if(Math.abs(e-this.shown)<.002)return;this.shown=e;const t=4.5+e*3.5,i=.42+e*1.9;for(let r=0;r<this.points;r+=1){const s=r/(this.points-1),o=this.inner+(this.outer-this.inner)*(e*Math.pow(s,i)+(1-e)*Math.pow(s,.42)),a=(s-1)*t*Math.PI*2,l=Math.cos(a),u=Math.sin(a);this.position.setXYZ(r*2,l*o,u*o,-this.width/2),this.position.setXYZ(r*2+1,l*o,u*o,this.width/2),this.normal.setXYZ(r*2,l*.8,u*.8,.6),this.normal.setXYZ(r*2+1,l*.8,u*.8,.6)}this.position.needsUpdate=!0,this.normal.needsUpdate=!0,this.geometry.computeBoundingSphere()}}const Qi=0,Xr=1,Es=2,$m=3,Lo=4,kt=[{name:"Lap gear",does:"Slow laps",way:"laps",swims:"swim slow laps",piece:"The grand parade",pieceLine:"Every fish falls in line.",metal:14264654,enamel:"#1f6f78",pace:.62,drain:1},{name:"Ring gear",does:"Round in rings",way:"rings",swims:"swim in rings",piece:"The carousel",pieceLine:"Wheels within wheels.",metal:13663310,enamel:"#a8442a",pace:1.05,drain:1.1},{name:"Eight gear",does:"Figure of eight",way:"eights",swims:"swim a figure of eight",piece:"The endless ribbon",pieceLine:"One loop for all twelve.",metal:11451595,enamel:"#2f4f93",pace:.8,drain:1.1},{name:"Swift gear",does:"Fast laps",way:"fast",swims:"swim faster",piece:"The whirlpool",pieceLine:"Hold on to the glass.",metal:14728535,enamel:"#b98212",pace:1.75,drain:1.6},{name:"Tumble gear",does:"Upside down",way:"flipped",swims:"swim upside down",piece:"The world turned over",pieceLine:"Even the tune is upside down.",metal:11636676,enamel:"#6a3a86",pace:.66,drain:1}],Pi=3,Mr=1,i3=[80,95,80],Cv=12,r3=.23,s3=.05,o3=.62,Lu=()=>({level:0,drive:0,angle:0,stroke:0,rest:0,jolt:0,gear:Qi,next:Qi,swap:1}),a3=n=>{const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};class l3{constructor(){this.springs=[Lu(),Lu(),Lu()],this.matched=-1,this.together=0}reset(e,t){this.springs.forEach((i,r)=>{const s=e[r];Object.assign(i,Lu()),i.gear=s,i.next=s,i.level=t,i.drive=t>0?1:0}),this.matched=-1,this.together=0}swapGear(e,t){const i=this.springs[e];if(i.swap<.5){i.next=t??(i.next+1)%kt.length;return}i.next=t??(i.gear+1)%kt.length,i.swap=i.swap<1?1-i.swap:0}update(e,t,i,r){this.springs.forEach((u,c)=>{if(u.jolt=Math.max(0,u.jolt-e*4),u.rest=Math.max(0,u.rest-e),t===c&&u.stroke<=0&&u.rest<=0&&(u.level>=.985?(u.jolt=1,u.rest=.55,r({kind:"tight",column:c})):(u.stroke=1,r({kind:"stroke",column:c,level:u.level}))),u.stroke>0){const f=Math.min(u.stroke,e/r3);u.stroke-=f,u.stroke<=1e-6&&(u.stroke=0,u.rest=s3),u.angle-=f*Math.PI;const p=u.level;u.level=Math.min(1,u.level+f/Cv),p<.985&&u.level>=.985&&(u.level=1,r({kind:"full",column:c}))}else if(!i&&u.level>0){const f=Math.min(u.level,e*kt[u.gear].drain*(.45+.55*u.drive)/i3[c]);u.level-=f,u.angle+=f*Cv*Math.PI,u.level<=0&&(u.level=0,r({kind:"stopped",column:c}))}const h=u.level>0?.24+.76*a3(u.level/.34):0;if(u.drive+=(h-u.drive)*(1-Math.exp(-e*(h>u.drive?3.2:1.3))),h===0&&u.drive<.004&&(u.drive=0),u.swap<1){const f=u.swap;u.swap=Math.min(1,u.swap+e/o3),f<.5&&u.swap>=.5&&(u.gear=u.next),u.swap>=1&&r({kind:"seated",column:c})}});const[s,o,a]=this.springs,l=s.gear===o.gear&&o.gear===a.gear&&this.springs.every(u=>u.level>0&&u.drive>.3&&u.swap>=1);this.together=l?this.together+e:0,this.matched=this.together>.5?s.gear:-1}}const Jn={left:-3.15,right:3.15,floor:1.82,top:4.86,back:-.72,front:1.02},ri=[-2.2,0,2.2],vr=3.4,Cl=[{count:4,length:.72,lane:2.72},{count:3,length:1,lane:3.5},{count:5,length:.62,lane:4.3}],Pv=Cl.map(n=>n.count),gp=Cl.reduce((n,e)=>n+e.count,0),_r=Math.PI*2,xa=new I,lo=new I,Xi=new I,ya=new I,Sa=new rr,Iu=new rr,Nu=new I(1,0,0),wf=new I(0,1,0),u3=new I(0,0,1);function c3(n,e,t,i,r,s){const o=Cl[e].lane,a=e===1?-1:1;if(n===Qi||n===Lo){const u=a*(r+t/i*(n===Lo?_r:_r*.8));return s.set(Math.cos(u)*2.55,o+Math.sin(u*2+t)*(n===Lo?.3:.14),.16+Math.sin(u)*(.56+e*.07))}if(n===Xr){const u=a*(r+t/i*_r),c=.98+(e===1?.1:0);return s.set(ri[e]*.97+Math.cos(u)*c,vr+.02+Math.sin(u)*c*.86,.2+Math.sin(u)*.6)}if(n===Es){const u=r+t/i*_r;return s.set(Math.sin(u)*2.5*a,o+Math.sin(u*2)*.46,.16+Math.cos(u)*.74)}const l=a*(r-t*.42);return s.set(Math.cos(l)*2.75,o+Math.sin(l*3)*.2,.14+Math.sin(l)*.72)}function h3(n,e,t,i){const r=e/gp;if(n===Qi){const a=t+r*_r;return i.set(Math.cos(a)*2.7,3.35+Math.sin(a*2)*.62,.15+Math.sin(a)*.74)}if(n===Xr){const a=e%3===0,l=a?4:8,u=a?e/3:e-Math.floor(e/3)-1,c=(a?-1.25:1)*t+u/l*_r,h=a?.86:1.9;return i.set(Math.cos(c)*h*1.12,3.36+Math.sin(c)*h*.7,.18+Math.sin(c)*(a?.4:.7))}if(n===Es){const a=t+r*_r;return i.set(Math.sin(a)*2.75,3.36+Math.sin(a*2)*1.02,.15+Math.cos(a)*.76)}if(n===$m){const a=t+r*_r*2,l=.45+r*1.75;return i.set(Math.cos(a)*l,2.1+r*2.5,.15+Math.sin(a)*Math.min(.78,l*.6))}const s=t+r*_r,o=e%2===0?1:-1;return i.set(Math.cos(s*o)*2.6,3.36+o*.62+Math.sin(s*3)*.24,.15+Math.sin(s*o)*.72)}class f3{constructor(){this.fish=[],this.phase=[0,1.4,3.1],this.whole=0,this.curious=-1,Cl.forEach((e,t)=>{for(let i=0;i<e.count;i+=1){const r=this.fish.length,s=r*5%gp;this.fish.push({shoal:t,place:i,index:r,length:e.length,pos:new I,vel:new I,turn:new rr,over:0,awake:0,fear:0,beat:r*1.7,effort:0,bed:new I(-2.8+s/(gp-1)*5.6,Jn.floor+e.length*.14,r%2===0?.74:-.2),lean:(r%2===0?1:-1)*(.9+r%3*.12)})}}),this.settle()}settle(){for(const e of this.fish)e.pos.copy(e.bed),e.vel.set(0,0,0),e.awake=0,e.fear=0,e.over=0,e.effort=0,e.turn.setFromAxisAngle(wf,e.index*2.1).multiply(Iu.setFromAxisAngle(Nu,e.lean));this.curious=-1}nudge(e,t){for(const i of this.fish)i.shoal!==e||i.fear>0||(lo.copy(Nu).applyQuaternion(i.turn),i.vel.addScaledVector(lo,t*(.4+.6*i.awake)),i.vel.y+=t*.8*(1-i.awake),i.effort=Math.max(i.effort,Math.min(1,.3+t*.5)))}scatter(e,t){let i=0;for(const r of this.fish){Xi.set(r.pos.x-e,(r.pos.y-t)*.8,r.pos.z-1.35);const s=Xi.length(),o=Math.max(.35,1.25-s*.2);Xi.normalize(),Math.abs(Xi.x)<.35&&(Xi.x+=r.index%2===0?.6:-.6);const a=(1.6+4.6*r.awake)*o;r.vel.addScaledVector(Xi,a),r.fear=Math.max(r.fear,(.5+1.5*r.awake)*Math.min(1.1,o+.2)),r.awake>.3&&(i+=1)}return this.curious=-1,i}update(e,t,i,r){t.forEach((s,o)=>{this.phase[o]+=e*s.drive*kt[s.gear].pace}),i>=0&&(this.whole+=e*kt[i].pace*Math.min(t[0].drive,t[1].drive,t[2].drive)),this.pickCurious(r,t);for(const s of this.fish){const o=t[s.shoal],a=Math.min(1,o.drive/.2);s.awake+=(a-s.awake)*(1-Math.exp(-e*(a>s.awake?2.4:.75))),s.fear=Math.max(0,s.fear-e);const l=i>=0?this.whole:this.phase[s.shoal],u=kt[o.gear].pace*o.drive,c=(x,v)=>i>=0?h3(i,s.index,x,v):c3(o.gear,s.shoal,s.place,Cl[s.shoal].count,x,v);c(l,xa),c(l+.05,lo).sub(xa).multiplyScalar(u/.05),s.index===this.curious&&r&&(xa.set(r.x+(s.pos.x<r.x?-1:1)*s.length*.42,r.y,.98),lo.set(0,0,0));const h=1-s.awake;xa.lerp(s.bed,h*h*(3-2*h)),lo.multiplyScalar(s.awake);const f=s.fear>0?.1:1,p=(2.2+u*4.4)*f;ya.copy(xa).sub(s.pos).multiplyScalar(p);const m=s.fear>0?1.7:2*Math.sqrt(2.2+u*4.4);ya.addScaledVector(s.vel,-m).addScaledVector(lo,m*f),this.keepApart(s),ya.clampLength(0,11),s.vel.addScaledVector(ya,e),s.vel.clampLength(0,7),s.pos.addScaledVector(s.vel,e),this.keepIn(s),this.face(s,e,t,i)}}pickCurious(e,t){if(!e){this.curious=-1;return}if(this.curious>=0){const r=this.fish[this.curious];if(r.fear<=0&&t[r.shoal].drive>.3)return;this.curious=-1}let i=1e9;for(const r of this.fish){if(r.fear>0||r.awake<.6)continue;const s=Math.hypot(r.pos.x-e.x,r.pos.y-e.y);s<i&&(i=s,this.curious=r.index)}}keepApart(e){for(const t of this.fish){if(t===e)continue;Xi.copy(e.pos).sub(t.pos),Xi.y*=1.35;const i=(e.length+t.length)*.42,r=Xi.length();r>=i||r<1e-4||ya.addScaledVector(Xi,(i-r)/(i*r)*7*Math.max(.15,e.awake))}}keepIn(e){const{pos:t,vel:i}=e,r=e.length*.42,s=e.length*.18;t.x<Jn.left+r&&(t.x=Jn.left+r,i.x=Math.abs(i.x)*.5),t.x>Jn.right-r&&(t.x=Jn.right-r,i.x=-Math.abs(i.x)*.5),t.y<Jn.floor+s*.6&&(t.y=Jn.floor+s*.6,i.y=Math.abs(i.y)*.4),t.y>Jn.top-s&&(t.y=Jn.top-s,i.y=-Math.abs(i.y)*.4),t.z<Jn.back&&(t.z=Jn.back,i.z=Math.abs(i.z)*.4),t.z>Jn.front&&(t.z=Jn.front,i.z=-Math.abs(i.z)*.4)}face(e,t,i,r){const s=e.vel.length(),a=(r>=0?r:i[e.shoal].gear)===Lo&&e.awake>.25?1:0;e.over+=(a-e.over)*(1-Math.exp(-t*2.6));const l=e.awake;if(s>.09){const c=Math.atan2(-e.vel.z,e.vel.x),h=Math.max(-.95,Math.min(.95,Math.asin(Math.max(-1,Math.min(1,e.vel.y/s)))))*Math.min(1,s*1.6)*(.35+.65*l);Sa.setFromAxisAngle(wf,c).multiply(Iu.setFromAxisAngle(u3,h));const f=e.over*Math.PI+(1-l)*e.lean;Sa.multiply(Iu.setFromAxisAngle(Nu,f)),e.turn.slerp(Sa,1-Math.exp(-t*(3+Math.min(9,s*3.4))))}else l<.4&&(Sa.setFromAxisAngle(wf,e.index*2.1).multiply(Iu.setFromAxisAngle(Nu,e.lean)),e.turn.slerp(Sa,1-Math.exp(-t*.8)));const u=l*Math.min(1,.3+s*.3)+(e.fear>0?.35:0);e.effort+=(u-e.effort)*(1-Math.exp(-t*6)),e.beat+=t*(3.2*l+s*5.2+(e.fear>0?8:0))*(.62/e.length)}}const d3=[{enamel:13125932,trim:14725216,eye:16761707,tall:.3,thick:.17,belly:.62,fin:1.05},{enamel:14722362,trim:16176265,eye:10482404,tall:.27,thick:.19,belly:.55,fin:1},{enamel:3119764,trim:14725216,eye:16769696,tall:.19,thick:.12,belly:.7,fin:.8}],qc=[0,.4,.64,.84,1],Du=4,qi=(n,e)=>n.tall*(Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(e,n.belly)*.97+.015)),.8)+.05);function Uu(n){const e=new Is;n.forEach(([i,r],s)=>{s===0?e.moveTo(i,r):e.lineTo(i,r)}),e.closePath();const t=new as(e,{depth:.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:1});return t.translate(0,0,-.006),t}function p3(n,e,t){const i=[];for(let o=9;o>=0;o-=1){const a=o/9,l=e+(t-e)*a;i.push(new ve(Math.max(1e-4,qi(n,l)*(.95+.11*a)),-(l-e)))}const s=new Al(i,22);return s.rotateZ(-Math.PI/2),s.scale(1,1,n.thick/n.tall),s.computeVertexNormals(),s}const m3=new Ve(16048824);function g3(n,e,t){const i=n.getAttribute("position"),r=new Float32Array(i.count*3),s=new Ve;for(let o=0;o<i.count;o+=1){const a=i.getY(o)/t;s.copy(e).multiplyScalar(1-.62*Eg.smoothstep(a,.3,.8)),s.lerp(m3,.92*Eg.smoothstep(-a,.18,.42)).toArray(r,o*3)}return n.setAttribute("color",new Qt(r,3)),n}function v3(n,e){const t=new Ve(n.enamel),i=new Ve(n.trim),r=new Ve(4863008),s=new ti,o=qc[e],a=qc[e+1],l=n.thick/n.tall;s.add(g3(p3(n,o,a),e%2===0?t:t.clone().lerp(i,.2),n.tall));const u=qi(n,a)*1.06;s.add(Ci(new ni(u,.012,6,28),i),-(a-o),0,0,0,Math.PI/2,0,l,1,1);const c=n.fin;if(e===0){s.add(Ci(new zt(qi(n,.03)*.85,12,8),i),-.012,0,0,0,0,0,1,1,l);for(const h of[-1,1]){const f=qi(n,.17)*l*.86*h;s.add(Ci(new ni(.045,.014,8,18),i),-.15,.03,f,0,h*.45,0);const p=Uu([[0,0],[-.06,.03],[-.26*c,-.05],[-.24*c,-.1],[-.15*c,-.12],[-.03,-.05]]);s.add(Ci(p,i),-.28,-qi(n,.3)*.34,qi(n,.3)*l*.84*h,h*.75,h*.36,.1)}}else if(e===1){s.add(Ci(Uu([[.14,-.02],[.03,.23*c],[-.04,.17*c],[-.1,.25*c],[-.15,.14*c],[-.21,.17*c],[-.22,-.03]]),i),-.02,qi(n,.5)*.92,0);const h=qi(n,.52)*l;s.add(Ci(Di(.07,10,.02,"round",.02),r),-.12,0,h*1.02),s.add(Ci(cc(.1),i),-.12,0,h*.9,0,0,.5,.55),s.add(Ci(Di(.07,10,.02,"round",.02),r),-.12,0,-h*1.02)}else if(e===2)s.add(Ci(Uu([[.05,.02],[-.1,-.13*c],[-.17,-.11*c],[-.15,.02]]),i),0,-qi(n,.72)*.86,0);else{const h=Uu([[.05,.03],[-.1,.14*c],[-.27,.27*c],[-.22,.13*c],[-.25,.1*c],[-.19,.02],[-.25,-.08*c],[-.22,-.12*c],[-.27,-.25*c],[-.1,-.13*c],[.05,-.03]]);s.add(Ci(h,i),-(a-o)*.8,0,0);for(const f of[-.55,0,.55])s.add(Ci(new Ct(.006,.01,.2,6),r),-(a-o)-.08,Math.sin(f)*.09,0,0,0,Math.PI/2+f)}return s.geometry()}class _3{constructor(e){this.group=new Tn,this.bodies=[],this.eyes=[],this.eyeMaterials=[],this.root=new Tt,this.links=[],e.map.repeat.set(2.5,1.4),e.bump.repeat.set(2.5,1.4),this.material=new vt({vertexColors:!0,map:e.map,bumpMap:e.bump,bumpScale:1.1,metalness:.5,roughness:.32,side:sn,envMapIntensity:1.25});let t=this.root;for(let i=0;i<Du;i+=1){const r=new Tt;r.position.x=i===0?.5:-(qc[i]-qc[i-1]),t.add(r),this.links.push(r),t=r}d3.forEach((i,r)=>{const s=[];for(let c=0;c<Du;c+=1){const h=new Wc(v3(i,c),this.material,Pv[r]);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,s.push(h),this.group.add(h)}this.bodies.push(s);const o=new vt({color:1708554,emissive:i.eye,emissiveIntensity:.7,roughness:.08,metalness:.1,bumpMap:e.bump,bumpScale:.05}),a=i.thick/i.tall,l=new ti;for(const c of[-1,1])l.add(new zt(.037,14,10),-.15,.03,qi(i,.17)*a*.88*c);const u=new Wc(l.geometry(),o,Pv[r]);u.frustumCulled=!1,this.eyes.push(u),this.eyeMaterials.push(o),this.group.add(u)})}update(e,t,i){for(const r of e){this.root.position.copy(r.pos),this.root.quaternion.copy(r.turn),this.root.scale.setScalar(r.length);const s=.05+r.effort*.26;for(let a=0;a<Du;a+=1)this.links[a].rotation.y=Math.sin(r.beat-a*.85)*s*(a===0?.35:.65+a*.32)*Math.min(1,r.effort*5);this.root.updateMatrixWorld(!0);const o=this.bodies[r.shoal];for(let a=0;a<Du;a+=1)o[a].setMatrixAt(r.place,this.links[a].matrixWorld);this.eyes[r.shoal].setMatrixAt(r.place,this.links[0].matrixWorld)}this.bodies.forEach(r=>r.forEach(s=>{s.instanceMatrix.needsUpdate=!0})),this.eyes.forEach((r,s)=>{r.instanceMatrix.needsUpdate=!0;const o=Math.min(1,e.reduce((a,l)=>l.shoal===s?Math.max(a,l.fear):a,0));this.eyeMaterials[s].emissiveIntensity=(.12+.88*Math.min(1,t[s].drive*2))*(.7+i*1.6)*(1+o*1.4)})}}const Ma={left:-4.15,right:4.15,bottom:-.3,top:7},Lv=1.7,x3=5.1,Iv=3.35;function Nv(n){const{width:e,height:t,inset:i,free:r,shape:s}=n;return s==="upright"?{left:i.left+6,right:e-i.right-6,top:Math.max(r.top,i.top)+8,bottom:r.bottom-6}:s==="short"?{left:i.left,right:(n.actions?n.actions.left:e-i.right)-6,top:i.top+2,bottom:n.meters?n.meters.top:t-i.bottom-2}:{left:i.left+10,right:(n.actions?n.actions.left:e-i.right)-10,top:i.top+6,bottom:t-i.bottom-88}}function y3(n){const{width:e,height:t,shape:i}=n;if(i==="upright")return{left:10,right:e-10,top:6,bottom:t*.27};const r=Math.min(460,e*.62)+Math.max(16,Math.min(64,e*.05));return e-r>260?{left:r+10,right:e-8,top:6,bottom:t-20}:{left:0,right:e,top:0,bottom:t}}class S3{constructor(){this.camera=new Gn(30,16/9,.5,80),this.distance=16,this.scale=80,this.frame={left:0,top:0,right:0,bottom:0},this.swayX=0,this.swayY=0,this.set=!1}update(e,t,i,r,s){const{width:o,height:a}=t,l=this.set?1-Math.exp(-e*5):1;this.set=!0,this.frame.left+=(i.left-this.frame.left)*l,this.frame.right+=(i.right-this.frame.right)*l,this.frame.top+=(i.top-this.frame.top)*l,this.frame.bottom+=(i.bottom-this.frame.bottom)*l,this.swayX+=(r-this.swayX)*(1-Math.exp(-e*2.5)),this.swayY+=(s-this.swayY)*(1-Math.exp(-e*2.5));const u=Ma.top-Ma.bottom,c=Ma.right-Ma.left,h=Math.max(60,this.frame.right-this.frame.left),f=Math.max(60,this.frame.bottom-this.frame.top);this.scale=Math.min(h/c,f/u),this.distance=a/(2*Math.tan(this.camera.fov*Math.PI/360)*this.scale);const p=h-c*this.scale,m=t.shape==="short"&&t.actions?p*.46:0,x=(this.frame.left+this.frame.right)/2+m,v=this.frame.bottom-(f-u*this.scale)/2-(Iv-Ma.bottom)*this.scale;this.camera.position.set(this.swayX*1.5,x3+this.swayY*.6,Lv+this.distance),this.camera.lookAt(0,Iv,Lv),this.camera.setViewOffset(o,a,o/2-x,a/2-v,o,a),this.camera.updateMatrixWorld()}snap(){this.set=!1}}const pS=.22,M3=["copper","main","teal"];class w3{constructor(){this.found=new Set,this.all=3+kt.length*2+3}reset(){this.found.clear()}find(e){return this.found.has(e)?!1:(this.found.add(e),!0)}has(e){return this.found.has(e)}get pieces(){return kt.reduce((e,t,i)=>e+(this.found.has(`piece${i}`)?1:0),0)}get progress(){return Math.min(1,this.found.size/this.all)}line(e){if(e[Mr].level<=0)return"Wind the middle key";if(!this.has("key0")||!this.has("key2"))return"Wind the other keys";if(!this.has("swap"))return"Swap a gear behind the glass";if(!this.has("tap"))return"Tap the glass";const t=e.findIndex(i=>i.level<=0);return t>=0?`Wind the ${M3[t]} key`:e[Mr].level<pS?"Main spring is running down":this.pieces<kt.length?this.pieces<2?"Match all three gears":`Match all three gears: ${this.pieces} of ${kt.length} seen`:this.has("lamp")?"Wind, swap and watch":"Put out the lamp"}}function Km(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function un(n,e,t,i,r,s,o=!0){const a=n.canvas2d(e,t),l=a.getContext("2d",{willReadFrequently:!0});l&&s(l,e,t,Km(i));const u=new mE(a);return r&&(u.colorSpace=ei),o&&(u.wrapS=xl,u.wrapT=xl),u.anisotropy=8,u}const qt=(n,e=1)=>{const t=Math.round(Math.min(255,Math.max(0,n)));return`rgba(${t},${t},${t},${e})`};function wr(n,e,t,i,r,s,o){for(let a=0;a<r;a+=1){const l=i()*e,u=i()*t,c=s*(.4+i()),h=o(i());for(const f of[-e,0,e])for(const p of[-t,0,t]){if(l+f+c<0||l+f-c>e||u+p+c<0||u+p-c>t)continue;const m=n.createRadialGradient(l+f,u+p,0,l+f,u+p,c);m.addColorStop(0,h),m.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=m,n.fillRect(l+f-c,u+p-c,c*2,c*2)}}}function E3(n){const e=un(n,512,512,11,!0,(r,s,o,a)=>{r.fillStyle="#efe9df",r.fillRect(0,0,s,o),wr(r,s,o,a,60,70,l=>l<.6?"rgba(88,58,28,0.16)":"rgba(255,250,235,0.2)"),wr(r,s,o,a,26,22,()=>"rgba(52,84,70,0.16)");for(let l=0;l<1500;l+=1)r.fillStyle=a()<.5?"rgba(60,40,20,0.07)":"rgba(255,255,255,0.09)",r.fillRect(a()*s,a()*o,30+a()*170,1)}),t=un(n,512,512,12,!1,(r,s,o,a)=>{r.fillStyle=qt(128),r.fillRect(0,0,s,o),wr(r,s,o,a,50,40,l=>qt(l*255,.12));for(let l=0;l<1800;l+=1)r.fillStyle=qt(a()*255,.12),r.fillRect(a()*s,a()*o,20+a()*150,1)}),i=un(n,256,256,13,!1,(r,s,o,a)=>{r.fillStyle=qt(150),r.fillRect(0,0,s,o),wr(r,s,o,a,70,34,l=>qt(l<.5?70:240,.22))});return{map:e,bump:t,rough:i}}function mS(n,e,t,i){const r=(l,u,c,h,f)=>{for(let p=0;p<420;p+=1){const m=h()*c,x=3+h()*9,v=1+Math.floor(h()*2),d=h()*Math.PI*2;l.strokeStyle=f(h()),l.lineWidth=.6+h()*2.4;for(const g of[-c,0,c]){l.beginPath();for(let y=0;y<=u;y+=16)l.lineTo(y,m+g+Math.sin(y/u*Math.PI*2*v+d)*x);l.stroke()}}},s=un(n,1024,512,e,!0,(l,u,c,h)=>{l.fillStyle=i,l.fillRect(0,0,u,c),l.globalAlpha=.35,r(l,u,c,h,()=>t),l.globalAlpha=1,wr(l,u,c,h,26,160,f=>f<.6?"rgba(20,8,2,0.22)":"rgba(255,190,120,0.08)")}),o=un(n,1024,512,e,!1,(l,u,c,h)=>{l.fillStyle=qt(140),l.fillRect(0,0,u,c),l.globalAlpha=.3,r(l,u,c,h,()=>qt(40))}),a=un(n,256,256,e+1,!1,(l,u,c,h)=>{l.fillStyle=qt(150),l.fillRect(0,0,u,c),wr(l,u,c,h,60,40,f=>qt(f<.5?90:220,.3))});return{map:s,bump:o,rough:a}}function T3(n){const e=t=>(i,r,s,o)=>{i.fillStyle=t?qt(90):"#ffffff",i.fillRect(0,0,r,s);const a=8,l=r/a;for(let u=a+1;u>=-1;u-=1)for(let c=-1;c<=a;c+=1){const h=(c+(u%2+2)%2*.5)*l,f=u*l,p=i.createRadialGradient(h,f,l*.1,h,f,l*.72);if(t)p.addColorStop(0,qt(200)),p.addColorStop(.86,qt(150)),p.addColorStop(1,qt(20));else{const m=236+o()*19;p.addColorStop(0,qt(m)),p.addColorStop(.8,qt(m-14)),p.addColorStop(1,qt(120))}i.fillStyle=p,i.beginPath(),i.arc(h,f,l*.72,0,Math.PI*2),i.fill(),i.fillStyle=t?qt(255):"rgba(255,240,205,0.9)",i.beginPath(),i.arc(h,f+l*.42,l*.08,0,Math.PI*2),i.fill()}};return{map:un(n,256,256,21,!0,e(!1)),bump:un(n,256,256,21,!1,e(!0))}}function A3(n){const e=t=>(i,r,s,o)=>{i.fillStyle=t?qt(110):"#a98b5c",i.fillRect(0,0,r,s),wr(i,r,s,o,40,50,a=>t?qt(a*255,.25):`rgba(${a<.5?"70,48,22":"240,214,160"},0.2)`);for(let a=0;a<5200;a+=1){const l=o();i.fillStyle=t?qt(l*255,.7):l<.12?"#f3d58b":l<.2?"#4f8d8f":l<.3?"#8a4a2c":`rgba(${l<.65?"96,72,40":"226,200,150"},0.6)`,i.beginPath(),i.arc(o()*r,o()*s,.8+o()*2,0,Math.PI*2),i.fill()}};return{map:un(n,512,512,31,!0,e(!1)),bump:un(n,512,512,31,!1,e(!0))}}function b3(n,e,t){return un(n,256,256,41+e,!0,(i,r)=>{i.fillStyle="#e8c67a",i.fillRect(0,0,r,r),gS(i,0,0,r,e,t)},!1)}function gS(n,e,t,i,r,s){n.save(),n.translate(e,t),n.scale(i/256,i/256);{n.fillStyle=s,n.beginPath(),n.arc(128,128,128*.9,0,Math.PI*2),n.fill();const l=n.createLinearGradient(0,0,0,256);l.addColorStop(0,"rgba(255,255,255,0.22)"),l.addColorStop(.55,"rgba(255,255,255,0)"),n.fillStyle=l,n.beginPath(),n.arc(128,128,128*.9,0,Math.PI*2),n.fill(),n.strokeStyle="#fff3d6",n.fillStyle="#fff3d6",n.lineWidth=15,n.lineCap="round",n.lineJoin="round";const u=(c,h,f)=>{n.beginPath(),n.ellipse(c,h,f,f*.55,0,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(c-f*.7,h),n.lineTo(c-f*1.6,h-f*.6),n.lineTo(c-f*1.6,h+f*.6),n.closePath(),n.fill()};if(r===0)n.beginPath(),n.ellipse(128,128,72,34,0,.5,Math.PI*1.85),n.stroke(),n.beginPath(),n.moveTo(168,78),n.lineTo(206,114),n.lineTo(158,122),n.fill();else if(r===1)for(const c of[68,34])n.beginPath(),n.arc(128,128,c,0,Math.PI*2),n.stroke();else if(r===2){n.beginPath();for(let c=0;c<=64;c+=1){const h=c/64*Math.PI*2;n.lineTo(128+Math.sin(h)*78,128+Math.sin(h*2)*40)}n.closePath(),n.stroke()}else if(r===3)for(const c of[-50,0,50])n.beginPath(),n.moveTo(128+c-22,78),n.lineTo(128+c+22,128),n.lineTo(128+c-22,178),n.stroke();else u(142,94,40),n.save(),n.globalAlpha=.55,u(142,172,40),n.restore(),n.fillStyle=s,n.beginPath(),n.arc(160,102,6,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(160,164,6,0,Math.PI*2),n.fill()}n.restore()}function R3(n){return un(n,1024,512,51,!0,(e,t,i,r)=>{e.fillStyle="#1a0f09",e.fillRect(0,0,t,i);const s=["#5e2a1c","#33442f","#24364a","#6b4c22","#472236","#7a6540","#2d2a28","#1f4a4a"],o=4,a=i/o;for(let l=0;l<o;l+=1){let u=0;const c=(l+1)*a-12;for(;u<t;){if(r()<.05){u+=20+r()*40;continue}const h=9+r()*20,f=a*(.6+r()*.24);e.fillStyle=s[Math.floor(r()*s.length)],e.fillRect(u,c-f,h-1,f),e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(u+h-4,c-f,3,f),e.fillStyle="rgba(232,190,110,0.55)",r()<.7&&(e.fillRect(u+2,c-f*.84,h-5,2),e.fillRect(u+2,c-f*.2,h-5,2)),u+=h}e.fillStyle="#3d2413",e.fillRect(0,c,t,12),e.fillStyle="rgba(255,200,130,0.12)",e.fillRect(0,c,t,2)}for(let l=0;l<5;l+=1)e.fillStyle="#2f1b0e",e.fillRect(l/4*t-9,0,18,i);e.globalAlpha=.16;for(let l=0;l<14;l+=1){const u=l/14*Math.PI*2;e.drawImage(e.canvas,Math.cos(u)*3.4,Math.sin(u)*3.4)}})}function $c(n){return un(n,128,128,61,!0,(e,t)=>{const i=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.36)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)},!1)}function C3(n){return un(n,512,384,71,!0,(e,t,i,r)=>{e.fillStyle="#d9c69c",e.fillRect(0,0,t,i),wr(e,t,i,r,30,80,s=>s<.5?"rgba(120,80,30,0.14)":"rgba(255,245,210,0.2)"),e.strokeStyle="rgba(60,40,26,0.8)",e.lineWidth=2,e.beginPath(),e.ellipse(220,170,120,62,0,0,Math.PI*2),e.stroke();for(const s of[150,200,250,300])e.beginPath(),e.ellipse(s,170,10,50-Math.abs(s-215)*.32,0,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(338,170),e.lineTo(420,110),e.lineTo(402,170),e.lineTo(420,230),e.closePath(),e.stroke(),e.beginPath(),e.arc(136,154,10,0,Math.PI*2),e.stroke();for(const[s,o,a]of[[90,310,34],[152,322,22],[430,310,40]]){e.beginPath(),e.arc(s,o,a,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(s,o,a*.3,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const u=l/12*Math.PI*2;e.beginPath(),e.moveTo(s+Math.cos(u)*a,o+Math.sin(u)*a),e.lineTo(s+Math.cos(u)*(a+6),o+Math.sin(u)*(a+6)),e.stroke()}}e.lineWidth=1.4;for(let s=0;s<7;s+=1){e.beginPath();for(let o=210;o<370-s%3*24;o+=5)e.lineTo(o,288+s*11+r()*4);e.stroke()}},!1)}function P3(n){return un(n,256,384,81,!0,(e,t,i,r)=>{const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#22406e"),s.addColorStop(1,"#0f1e3a"),e.fillStyle=s,e.fillRect(0,0,t,i),wr(e,t,i,r,12,60,()=>"rgba(140,180,230,0.12)");const o=e.createRadialGradient(170,100,4,170,100,70);o.addColorStop(0,"rgba(240,246,255,1)"),o.addColorStop(.32,"rgba(225,236,255,0.9)"),o.addColorStop(.42,"rgba(160,190,240,0.3)"),o.addColorStop(1,"rgba(160,190,240,0)"),e.fillStyle=o,e.fillRect(0,0,t,i),e.fillStyle="#0a0705";for(const a of[0,t/2-6,t-12])e.fillRect(a,0,12,i);for(const a of[0,i/3-5,i/3*2-5,i-12])e.fillRect(0,a,t,12)},!1)}const Dv="600 15px system-ui, -apple-system, Segoe UI, sans-serif",Uv="500 13px system-ui, -apple-system, Segoe UI, sans-serif",pr=26,vp=8,Ef=kt.length*pr+(kt.length-1)*vp;class L3{constructor(e){this.canvas=e,this.shown=0,this.last={title:"",hint:""},this.mark=0}clear(){const e=this.canvas.getContext("2d");e&&e.clearRect(0,0,this.canvas.width,this.canvas.height),this.shown=0}draw(e,t,i,r,s,o,a){const l=this.canvas.getContext("2d");if(!l||(l.clearRect(0,0,this.canvas.width,this.canvas.height),a&&(this.last=a),this.shown+=((a?1:0)-this.shown)*(1-Math.exp(-e*14)),this.shown<.03))return;const{free:u}=t,{title:c,hint:h,gear:f}=this.last;l.font=Dv;let p=l.measureText(c).width;l.font=Uv,h&&(p=Math.max(p,l.measureText(h).width));const m=8,x=h?46:30,v=f!==void 0&&u.right-u.left>=Ef+24+m*2&&u.bottom-u.top>=x+pr+14+m*2;v&&(p=Math.max(p,Ef));const d=Math.ceil(p)+24,g=x+(v?pr+14:0);if(u.right-u.left<d+m*2||u.bottom-u.top<g+m*2)return;let y=i-d/2,S=Math.min(r-s-g-8,Math.max(u.top+m,r-s-g-8-o));if(S<u.top+m&&(S=u.top+m+g<r-10&&o>0?u.top+m:r+s+8),y=Math.min(u.right-m-d,Math.max(u.left+m,y)),S=Math.min(u.bottom-m-g,Math.max(u.top+m,S)),l.save(),l.globalAlpha=this.shown,l.fillStyle="rgba(24, 15, 9, 0.86)",l.beginPath(),l.roundRect(y,S,d,g,8),l.fill(),l.textAlign="center",l.textBaseline="middle",l.fillStyle="#fff1d6",l.font=Dv,l.fillText(c,y+d/2,S+16),h&&(l.fillStyle="#e2c796",l.font=Uv,l.fillText(h,y+d/2,S+33)),v&&f!==void 0){const b=y+(d-Ef)/2,A=S+x+2;this.mark+=(f-this.mark)*(1-Math.exp(-e*20)),kt.forEach((_,w)=>{l.globalAlpha=this.shown*(w===f?1:.5),gS(l,b+w*(pr+vp),A,pr,w,_.enamel)}),l.globalAlpha=this.shown,l.strokeStyle="#fff1d6",l.lineWidth=2,l.beginPath(),l.arc(b+this.mark*(pr+vp)+pr/2,A+pr/2,pr/2+2.5,0,Math.PI*2),l.stroke()}l.restore()}}const hc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class jo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const I3=new Ym(-1,1,1,-1,0,1);class N3 extends Bt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const D3=new N3;class Zm{constructor(e){this._mesh=new Xe(D3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,I3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class _p extends jo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bl.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fv extends jo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class U3 extends jo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class F3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _p(hc),this.copyPass.material.blending=Ls,this.timer=new sT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fv!==void 0&&(o instanceof Fv?i=!0:o instanceof U3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Fu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class O3 extends jo{constructor(){super(),this.isOutputPass=!0,this.uniforms=bl.clone(Fu.uniforms),this.material=new jy({name:Fu.name,uniforms:this.uniforms,vertexShader:Fu.vertexShader,fragmentShader:Fu.fragmentShader}),this._fsQuad=new Zm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ym?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Em?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class k3 extends jo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const B3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qo extends jo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new On(s,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new On(s,o,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new On(s,o,{type:Fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=B3;this.highPassUniforms=bl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ve(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bl.clone(hc.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:hc.vertexShader,fragmentShader:hc.fragmentShader,premultipliedAlpha:!0,blending:jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new _i,this._fsQuad=new Zm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ve(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=qo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=qo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new on({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}qo.BlurDirectionX=new ve(1,0);qo.BlurDirectionY=new ve(0,1);const Ov=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,z3=`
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
}`,G3=`
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  vec4 at = texture2D(tDiffuse, vUv);
  float most = max(at.r, max(at.g, at.b));
  if (!(most >= 0.0 && most < 60000.0)) { gl_FragColor = vec4(3.0, 2.6, 2.0, 1.0); return; }
  gl_FragColor = vec4(at.rgb * min(1.0, 3.0 / max(most, 0.001)), at.a);
}`;class H3{constructor(e,t,i){this.kit=e,this.scene=t,this.camera=i,this.composer=null,this.size=new ve,this.made=""}render(e){if(this.kit.quality==="low"){e.render(this.scene,this.camera);return}if(e.getDrawingBufferSize(this.size),!this.composer){const i=new On(this.size.x,this.size.y,{type:Fn,samples:4});this.composer=new F3(e,i),this.composer.addPass(new k3(this.scene,this.camera)),this.composer.addPass(new _p(new on({uniforms:{tDiffuse:{value:null}},vertexShader:Ov,fragmentShader:G3}))),this.composer.addPass(new qo(new ve(this.size.x/2,this.size.y/2),.25,.55,1.05)),this.composer.addPass(new O3),this.composer.addPass(new _p(new on({uniforms:{tDiffuse:{value:null}},vertexShader:Ov,fragmentShader:z3})))}const t=`${this.size.x}x${this.size.y}`;t!==this.made&&(this.made=t,this.composer.setSize(this.size.x,this.size.y)),this.composer.render()}}const wa=new I;function di(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;wa.copy(e),wa[i]=0,wa.normalize();const u=.5*o/(o+a),c=1-wa.angleTo(n)/l;return Math.sign(wa[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Nn extends tr{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,u=new I,c=new I(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,x=new I,v=.5/o;for(let d=0,g=0;d<h.length;d+=3,g+=2)switch(l.fromArray(h,d),u.copy(l),u.x-=Math.sign(u.x)*v,u.y-=Math.sign(u.y)*v,u.z-=Math.sign(u.z)*v,u.normalize(),h[d+0]=c.x*Math.sign(l.x)+u.x*s,h[d+1]=c.y*Math.sign(l.y)+u.y*s,h[d+2]=c.z*Math.sign(l.z)+u.z*s,f[d+0]=u.x,f[d+1]=u.y,f[d+2]=u.z,Math.floor(d/m)){case 0:x.set(1,0,0),p[g+0]=di(x,u,"z","y",s,i),p[g+1]=1-di(x,u,"y","z",s,t);break;case 1:x.set(-1,0,0),p[g+0]=1-di(x,u,"z","y",s,i),p[g+1]=1-di(x,u,"y","z",s,t);break;case 2:x.set(0,1,0),p[g+0]=1-di(x,u,"x","z",s,e),p[g+1]=di(x,u,"z","x",s,i);break;case 3:x.set(0,-1,0),p[g+0]=1-di(x,u,"x","z",s,e),p[g+1]=1-di(x,u,"z","x",s,i);break;case 4:x.set(0,0,1),p[g+0]=1-di(x,u,"x","y",s,e),p[g+1]=1-di(x,u,"y","x",s,t);break;case 5:x.set(0,0,-1),p[g+0]=di(x,u,"x","y",s,e),p[g+1]=1-di(x,u,"y","x",s,t);break}}static fromJSON(e){return new Nn(e.width,e.height,e.depth,e.segments,e.radius)}}const xp=-99,Yt=xp,fn=[0,2,4],yp=[1,3,5],Rs=[3,5,7],si=[-3,-1,1],Qa=[-2,0,2],ja={melody:[4,2,4,7,Yt,4,3,1,3,6,Yt,3,1,3,6,8,Yt,6,7,4,2,4,Yt,Yt,4,2,4,7,Yt,9,10,9,7,5,Yt,7,8,5,3,6,4,8,7,4,2,7,Yt,Yt],chords:[fn,fn,si,si,si,si,fn,fn,fn,fn,Rs,Rs,yp,si,fn,fn],canon:0,tempo:138},V3={melody:[5,7,9,10,Yt,7,9,8,7,8,Yt,6,5,7,9,12,10,Yt,11,9,7,8,Yt,11,9,7,5,10,7,5,9,7,4,8,6,4,7,5,3,8,6,4,7,9,7,7,Yt,Yt],chords:[Qa,Rs,fn,si,Qa,Rs,fn,si,Qa,Rs,fn,si,Rs,si,fn,fn],canon:0,tempo:122},W3={melody:[4,Yt,2,5,4,2,3,5,8,8,6,4,9,7,4,7,5,Yt,8,Yt,5,6,8,11],chords:[fn,Qa,yp,si,fn,Qa,yp,si],canon:4,tempo:146},X3={...ja,melody:ja.melody.map(n=>n===Yt?Yt:11-n),chords:ja.chords.map(n=>n===fn?fn:n===si?Rs:si),tempo:118},Y3={...ja,tempo:196},Sp=[ja,W3,V3,Y3,X3],q3=[0,2,4,5,7,9,11],$3=523.25,K3=["Waltz","Round","Ribbon","Gallop","Mirror"];function zr(n){const e=Math.floor(n/7);return $3*Math.pow(2,e+q3[n-e*7]/12)}const Z3=.09;function J3(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=6,i.connect(t);const r=e.createGain();r.connect(i);const o=e.createBuffer(2,Math.floor(e.sampleRate*1.9),e.sampleRate);for(let R=0;R<2;R+=1){const L=o.getChannelData(R);let G=0;for(let C=0;C<L.length;C+=1){const F=C/L.length;G+=(Math.random()*2-1-G)*(.75-.6*F),L[C]=G*Math.pow(1-F,3.4)}}const a=e.createConvolver();a.buffer=o;const l=e.createGain();l.gain.value=.5,a.connect(l).connect(i);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=u.getChannelData(0);for(let R=0;R<c.length;R+=1)c[R]=Math.random()*2-1;const h=e.createGain();h.gain.value=.9;const f=e.createBiquadFilter();f.type="peaking",f.frequency.value=780,f.Q.value=.9,f.gain.value=4,h.connect(f).connect(r);const p=e.createGain();p.gain.value=.55,f.connect(p).connect(a);const m=(R,L,G)=>{const C=e.createBufferSource();C.buffer=u,C.loop=!0;const F=e.createBiquadFilter();F.type=R,F.frequency.value=L,F.Q.value=G;const $=e.createGain();return $.gain.value=0,C.connect(F).connect($).connect(r),C.start(),{gain:$,filter:F}},x=m("lowpass",260,.6),v=m("bandpass",620,2.4),d=(R,L,G,C,F,$,H,V=r)=>{if(L>16e3)return;const k=e.createOscillator(),X=e.createGain();if(k.type=R,k.frequency.setValueAtTime(L,C),G!==L&&k.frequency.exponentialRampToValueAtTime(Math.max(20,G),C+F),X.gain.setValueAtTime(1e-4,C),X.gain.exponentialRampToValueAtTime($,C+.004),X.gain.exponentialRampToValueAtTime(1e-4,C+F),k.connect(X).connect(V),H>0){const q=e.createGain();q.gain.value=H,X.connect(q).connect(a)}k.start(C),k.stop(C+F+.03)},g=(R,L,G,C,F,$,H,V=1)=>{const k=e.createBufferSource();k.buffer=u;const X=e.createBiquadFilter();X.type=R,X.Q.value=V,X.frequency.setValueAtTime(L,C),G!==L&&X.frequency.exponentialRampToValueAtTime(G,C+F);const q=e.createGain();if(q.gain.setValueAtTime(1e-4,C),q.gain.exponentialRampToValueAtTime($,C+Math.min(.01,F*.2)),q.gain.exponentialRampToValueAtTime(1e-4,C+F),k.connect(X).connect(q).connect(r),H>0){const fe=e.createGain();fe.gain.value=H,q.connect(fe).connect(a)}k.start(C,Math.random()*1.2),k.stop(C+F+.03)},y=(R,L,G)=>{const C=Math.min(2.6,1.1+500/R);d("sine",R,R,L,C,G,0,h),d("sine",R*2.003,R*2.003,L,C*.45,G*.22,0,h),d("sine",R*5.41,R*5.41,L,.16,G*.13,0,h)};let S=0,b=0,A=2,_=0;const w=()=>e.currentTime+.004,D=[.89,.72,1.06],P=R=>{const L=w(),G=420+700*(1-R)+Math.random()*120;d("sine",G,G*1.7,L,.07+R*.05,.022+R*.02,.4)};return{update(R,L,G,C){if(_+=R,e.state!=="running")return;const F=e.currentTime,$=L[Mr],H=Math.max(L[0].drive,$.drive,L[2].drive);x.gain.gain.setTargetAtTime(.05+.02*Math.sin(_*.41)+H*.02,F,.4),v.gain.gain.setTargetAtTime(H*.012*G,F,.2),v.filter.frequency.setTargetAtTime(380+H*420,F,.2),h.gain.setTargetAtTime(.9*G,F,.3);const V=Sp[$.gear];if($.drive>.02){const k=V.tempo/60*$.drive,X=S;S+=k*R;const q=V.chords.length;for(let fe=Math.ceil(X*2);fe<S*2;fe+=1){const Pe=F+Z3+(fe/2-X)/k,ee=fe%2===0,W=Math.floor(fe/2),ue=Math.floor(W/3)%q,ae=W%3,le=V.chords[ue];if(ee){const Ee=V.melody[ue*3+ae];if(Ee!==xp&&(y(zr(Ee),Pe,ae===0?.17:.13),C(Ee)),V.canon>0&&W>=V.canon*3){const Ue=(W-V.canon*3)%(q*3),Ne=V.melody[Ue];Ne!==xp&&(y(zr(Ne-7),Pe,.08),C(Ne-7))}if(L[0].drive>.05){const Ue=Math.min(1,L[0].drive*1.4);ae===0?y(zr(le[0]-14),Pe,.15*Ue):(y(zr(le[1]-7),Pe,.05*Ue),y(zr(le[2]-7),Pe,.05*Ue))}}if(L[2].drive>.05&&(!ee||ae>0)){const Ee=fe%6,Ue=le[[0,1,2,1,2,1][Ee]]+(le[0]<0?14:7)+(Ee===4?7:0);y(zr(Ue),Pe,.034*Math.min(1,L[2].drive*1.4))}}}b-=R*H,b<=0&&H>.03&&(b=.36,g("bandpass",2900,2900,F+.01,.018,.035*G,.2,5)),A-=R,A<=0&&(A=1.2+Math.random()*4,P(.35+Math.random()*.4))},stroke(R,L){const G=w(),C=D[R]*(1+L*.55);for(let F=0;F<4;F+=1){const $=G+F*.05;g("bandpass",2300*C,1700*C,$,.026,.26+F*.03,.15,3),d("triangle",330*C,210*C,$,.035,.1,.1)}d("sawtooth",62*C,70*C,G,.24,.022+L*.03,0)},full(R){const L=w();d("sine",660*D[R],660*D[R],L,1.2,.1,.8),d("sine",990*D[R],990*D[R],L+.07,1.4,.08,.8),g("lowpass",700,200,L,.09,.5,.2)},tight(){const R=w();g("lowpass",520,160,R,.08,.5,.2),d("triangle",150,118,R,.11,.18,.1),d("sine",1340,1290,R+.02,.3,.025,.4)},stopped(R){const L=w();d("sine",210*D[R],120*D[R],L,.5,.12,.5),g("bandpass",900,500,L,.06,.2,.3,2),g("bandpass",700,400,L+.17,.06,.12,.3,2)},lift(){const R=w();g("bandpass",1500,3400,R,.13,.13,.3,2),d("triangle",420,760,R,.1,.07,.3)},seat(){const R=w();g("bandpass",1900,900,R,.05,.4,.4,2);for(const[L,G]of[[1,.11],[2.76,.06],[5.4,.03]])d("sine",392*L,392*L,R,.9/L+.1,G,.7)},tap(R){const L=1+R*.03,G=w();for(const[C,F]of[[0,.34],[.09,.22]])d("sine",1180*L,1120*L,G+C,.12,F*.5,.5),d("sine",2670*L,2600*L,G+C,.06,F*.3,.5),g("bandpass",1500*L,900,G+C,.035,F,.3,1.5),d("sine",190,110,G+C,.12,F*.7,.1)},knock(){g("lowpass",420,140,w(),.08,.45,.2),d("sine",140,80,w(),.1,.2,.1)},lamp(R){g("bandpass",R?2600:1900,R?2600:1500,w(),.022,.5,.2,2),d("triangle",R?520:390,R?480:300,w(),.05,.14,.2)},piece(){const R=w();[0,2,4,7,9,11,14].forEach((L,G)=>d("sine",zr(L),zr(L),R+G*.075,1.9,.075,1))},bubble:P,scatter(){const R=w();g("bandpass",420,1300,R,.5,.2,.3,.9);for(let L=0;L<7;L+=1){const G=500+Math.random()*900;d("sine",G,G*1.6,R+.05+Math.random()*.45,.08,.03,.4)}}}}function Q3(n,e){return Sp[n].tempo/60/(Sp[n].chords.length*3)*Math.PI*2*e}const wn=.82,Mp=1.86,Da=1.42,kv=[13125932,14722362,3119764],j3=["round","wedge","crescent","slot","many"],dr=22,Tf=-1.16;function eC(n,e,t,i){const r=new Tn,s=(E,M=0,O=0,re=0)=>(E.position.set(M,O,re),r.add(E),E),o=new vt({map:t.map,bumpMap:t.bump,bumpScale:1.2,roughnessMap:t.rough,roughness:.72,metalness:0,color:11038536}),a=new vt({map:t.map,bumpMap:t.bump,color:2759186,roughness:.95,side:ln}),l=[-1.1,1.1],u=new Is;u.moveTo(-3.86,.2),u.lineTo(3.86,.2),u.lineTo(3.86,1.44),u.lineTo(-3.86,1.44),u.closePath();for(const E of l){const M=new Wo;M.absellipse(E,wn,.52,.44,0,Math.PI*2,!0),u.holes.push(M)}const c=new as(u,{depth:.16,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:36}),h=c.getAttribute("uv");for(let E=0;E<h.count;E+=1)h.setXY(E,h.getX(E)*.16,h.getY(E)*.3);const f=new ti;f.add(c,0,0,1.56),f.add(new Nn(7.72,1.24,.3,2,.04),0,wn,-1.6);for(const E of[-3.71,3.71])f.add(new Nn(.3,1.24,3.1,2,.04),E,wn,0);f.add(new Nn(7.98,.16,3.72,3,.06),0,.2,0),f.add(new Nn(7.98,.14,3.72,3,.06),0,1.45,0),r.add(f.mesh(o));const p=new Xe(new tr(7.4,1.2,1.2),a);p.receiveShadow=!0,s(p,0,wn,1);const m=new ti;for(const E of[-3.5,3.5])for(const M of[-1.4,1.4])m.add(new zt(.17,18,12),E,.09,M,0,0,0,1.25,.7,1.25);m.add(new Nn(7.36,.12,.13,2,.04),0,1.58,1.42),m.add(new Nn(7.36,.12,.13,2,.04),0,1.58,-1.42);for(const E of[-3.58,3.58])m.add(new Nn(.13,.12,2.9,2,.04),E,1.58,0);for(const E of[-1.42,1.42])m.add(new Nn(7.4,.13,.16,2,.05),0,5.22,E),m.add(new Ct(.04,.04,7.2,10),0,5.35,E,0,0,Math.PI/2);for(const E of[-3.6,3.6]){m.add(new Nn(.16,.13,2.9,2,.05),E,5.22,0),m.add(new Ct(.04,.04,2.8,10),E,5.35,0,Math.PI/2);for(const M of[-1.42,1.42]){m.add(new Ct(.075,.075,3.7,16),E,3.38,M);for(const O of[1.72,1.8,3.4,5.02,5.1])m.add(new ni(.085,.026,8,18),E,O,M,Math.PI/2);m.add(new Ct(.12,.09,.12,16),E,5.4,M),m.add(new zt(.13,18,14),E,5.57,M),m.add(new Gm(.045,.14,12),E,5.74,M)}}m.add(Di(.3,16,.06,"round",.1),0,5.38,1.46),m.add(new zt(.09,14,10),0,5.38,1.5);for(const E of[-1,1])for(let M=0;M<3;M+=1)m.add(new ni(.17-M*.04,.028,8,20,Math.PI),E*(.5+M*.27),5.32,1.46);for(const E of l){m.add(new ni(.5,.042,10,48),E,wn,1.75,0,0,0,1.06,.9,1);for(let M=0;M<6;M+=1){const O=M/6*Math.PI*2;m.add(new zt(.03,8,6),E+Math.cos(O)*.62,wn+Math.sin(O)*.54,1.74,0,0,0,1,1,.5)}}for(const E of ri){m.add(new Ct(.2,.26,.1,28),E,wn,1.78,Math.PI/2);for(let M=0;M<4;M+=1){const O=Math.PI/4+M/4*Math.PI*2;m.add(new zt(.026,8,6),E+Math.cos(O)*.36,wn+Math.sin(O)*.36,1.76,0,0,0,1,1,.6)}}for(const E of[-3.55,3.55])for(const M of[.44,1.2])m.add(new zt(.045,10,8),E,M,1.74,0,0,0,1,1,.5);r.add(m.mesh(e));const x=[cc(.4),cc(.47),cc(.4)],v=[],d=[],g=ri.map((E,M)=>{const O=new vt({color:kv[M],bumpMap:i.bump,bumpScale:.3,roughness:.28,metalness:.25,emissive:kv[M],emissiveIntensity:0});d.push(O);const re=new Xe(new Ct(.44,.44,.05,40),O);re.rotation.x=Math.PI/2,re.receiveShadow=!0,s(re,E,wn,1.75);const ne=e.clone();ne.emissive.setHex(16757850),ne.color.setHex(15776864),ne.metalness=.55,ne.roughness=.42,ne.emissiveIntensity=0,v.push(ne);const pe=new Xe(x[M],ne);return pe.castShadow=!0,s(pe,E,wn,Mp-.06)}),y=new n3(.07,.4,.26),S=new vt({color:10466505,metalness:.95,roughness:.24,side:sn,bumpMap:i.bump,bumpScale:.2,envMapIntensity:1.7}),b=new Xe(y.geometry,S);s(b,l[0],wn,1.34);const A=new ti;A.add(new Ct(.06,.06,.5,14),0,0,0,Math.PI/2),A.add(Di(.47,30,.05,"slot",.1),0,0,-.24);const _=s(A.mesh(e),l[0],wn,1.34),w=new ti;w.add(new Ct(.2,.2,.86,30),0,0,0,0,0,Math.PI/2),w.add(Di(.25,18,.05,"round",.06),-.45,0,0,0,Math.PI/2);const D=Km(5);for(let E=0;E<90;E+=1){const M=D()*Math.PI*2;w.add(new zt(.012,5,4),-.36+Math.floor(D()*dr)*(.72/(dr-1)),Math.sin(M)*.205,Math.cos(M)*.205)}const P=s(w.mesh(e),l[1],wn+.1,1.24),R=new vt({color:13227231,metalness:.95,roughness:.25,bumpMap:i.bump,bumpScale:.2,envMapIntensity:1.6}),L=new Wc(new tr(.022,.3,.014).translate(0,.15,0),R,dr);s(L,l[1],wn-.3,1.5),s(new ti().add(new Nn(.88,.1,.1,2,.02)).mesh(e),l[1],wn-.32,1.5);const G=new Float32Array(dr),C=new Tt,F=A3(n);F.map.repeat.set(3,1.3),F.bump.repeat.set(3,1.3);const $=new Zt(7.1,2.8,60,20),H=$.getAttribute("position");for(let E=0;E<H.count;E+=1){const M=H.getX(E),O=H.getY(E);H.setZ(E,.05*Math.sin(M*2.1+O)+.04*Math.sin(O*3.7-M*1.3)+Math.max(0,O-.3)*.12)}$.computeVertexNormals();const V=new Xe($,new vt({map:F.map,bumpMap:F.bump,bumpScale:2,roughness:.92}));V.rotation.x=-Math.PI/2,V.receiveShadow=!0,s(V,0,1.68,0);const k=new Is;k.moveTo(-3.55,1.6),k.lineTo(3.55,1.6),k.lineTo(3.55,5.18),k.lineTo(-3.55,5.18),k.closePath();for(const E of ri){const M=new Wo;M.absarc(E,vr,1.02,0,Math.PI*2,!0),k.holes.push(M)}const X=new vt({color:2910824,map:i.map,bumpMap:i.bump,bumpScale:2.2,roughnessMap:i.rough,roughness:.85,metalness:.45}),q=new as(k,{depth:.06,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:48}),fe=q.getAttribute("uv");for(let E=0;E<fe.count;E+=1)fe.setXY(E,fe.getX(E)*.24,fe.getY(E)*.24);const Pe=new Xe(q,X);Pe.receiveShadow=!0,s(Pe,0,0,-1.36);const ee=new Xe(new tr(7.1,3.6,.7),new vt({color:1056799,map:i.map,roughness:.9,metalness:.3,side:ln}));s(ee,0,3.4,-1.72);const W=new ti;for(const E of ri){W.add(new ni(1.03,.03,8,64),E,vr,-1.29),W.add(new Ct(.035,.035,.62,10),E,1.95,-1.2),W.add(new Ct(.07,.07,.12,14),E,2.24,-1.24,Math.PI/2);for(let M=0;M<8;M+=1){const O=Math.PI/8+M/8*Math.PI*2;W.add(new zt(.032,8,6),E+Math.cos(O)*1.13,vr+Math.sin(O)*1.13,-1.29,0,0,0,1,1,.5)}}for(let E=0;E<15;E+=1)W.add(new zt(.035,8,6),-3.36+E*.48,4.98,-1.28,0,0,0,1,1,.5);r.add(W.mesh(e));const ue=j3.map(E=>Di(.9,26,.1,E,.36)),ae=kt.map(E=>new vt({color:E.metal,map:i.map,bumpMap:i.bump,bumpScale:.9,roughnessMap:i.rough,roughness:.5,metalness:.85,envMapIntensity:1.5,emissive:E.metal,emissiveIntensity:.05})),le=new mh(.36,40),Ee=kt.map((E,M)=>{const O=b3(n,M,E.enamel);return new vt({map:O,emissiveMap:O,emissive:16777215,emissiveIntensity:.3,roughness:.25,metalness:.1})}),Ue=Di(.27,9,.09,"round",.05),Ne=ri.map(E=>{const M=s(new Tn,E,vr,Tf),O=new Xe(ue[0],ae[0]);O.castShadow=!0,O.receiveShadow=!0;const re=new Xe(le,Ee[0]);re.position.z=.115;const ne=new Xe(new ni(.37,.03,8,40),e);ne.position.z=.1;const pe=new Xe(new Ct(.37,.4,.12,36),e);pe.rotation.x=Math.PI/2,pe.position.z=.05,M.add(O,pe,re,ne);const ye=new Xe(Ue,e);ye.castShadow=!0,s(ye,E,vr-1.17,Tf);const se=new vt({color:3811860,emissive:16761962,emissiveIntensity:0,roughness:.4,metalness:.5,bumpMap:i.bump}),K=new Xe(new ni(1.03,.045,8,64),se);return s(K,E,vr,-1.25),{holder:M,wheel:O,face:re,pinion:ye,lit:se,angle:0,shown:-1}}),Ke=[],Fe=new vt({color:5216892,map:i.map,bumpMap:i.bump,bumpScale:1,roughness:.5,metalness:.65,side:sn}),Q=new vt({color:13201727,map:i.map,bumpMap:i.bump,bumpScale:.6,roughness:.38,metalness:.85,envMapIntensity:1.4});class me extends zi{constructor(M,O,re){super(),this.tall=M,this.radius=O,this.turns=re}getPoint(M,O=new I){const re=M*this.turns*Math.PI*2,ne=this.radius*(1-M*.72);return O.set(Math.cos(re)*ne,M*this.tall,Math.sin(re)*ne)}}const ce=(E,M)=>{const O=new ti;O.add(new Ct(.012,.028,E,8),0,E/2,0);const re=new Is;re.moveTo(0,0),re.quadraticCurveTo(.17,.09,.34,.03),re.quadraticCurveTo(.19,-.06,0,0);const ne=new as(re,{depth:.012,bevelEnabled:!1,curveSegments:6});for(let pe=0;pe<M;pe+=1){const ye=.16+pe/M*(E-.16);O.add(ne,0,ye,0,0,pe*2.4,.5,1.15-pe/M*.5)}return O.add(new zt(.035,10,8),0,E+.02,0),O.geometry()};[[-3.05,-.75,1.5,0],[-2.72,-.95,1.05,1],[3.02,-.8,1.3,0],[2.7,-.95,1.7,1],[-3.12,.55,.7,1],[3.1,.65,.62,0],[1.12,-1,.75,0],[-1.1,-1,.62,1]].forEach(([E,M,O,re],ne)=>{const pe=re===0?new Xe(ce(O,Math.round(O*8)),Fe):new Xe(new gh(new me(O,.15,O*6.5),Math.round(O*90),.018,6),Q);pe.castShadow=!0,pe.receiveShadow=!0,s(pe,E,1.66,M),Ke.push({thing:pe,way:.05+ne%3*.02,shift:ne*1.3})});const xe=()=>{const E=new zt(.42,44,14,0,Math.PI*2,0,Math.PI/2),M=E.getAttribute("position");for(let O=0;O<M.count;O+=1){const re=M.getX(O),ne=M.getZ(O),pe=Math.atan2(re,ne+.44),ye=1+.07*Math.cos(pe*22);M.setXYZ(O,re*1.18*ye,M.getY(O)*.62*ye,ne*.92*ye)}return E.computeVertexNormals(),E},qe=new vt({color:15124904,map:i.map,bumpMap:i.bump,bumpScale:.5,roughness:.3,metalness:.6,side:sn,envMapIntensity:1.3}),Oe=s(new Tn,0,1.72,.42),Ze=new Xe(xe(),qe);Ze.rotation.x=Math.PI,Ze.scale.y=.6;const Qe=new Tn;Qe.position.z=-.36;const tt=new Xe(xe(),qe);tt.position.z=.36,tt.castShadow=!0,Qe.add(tt);const B=new vt({color:16774370,emissive:16767392,emissiveIntensity:0,roughness:.16,metalness:.1,bumpMap:i.bump,bumpScale:.05}),St=new Xe(new zt(.15,24,18),B);St.position.set(0,.06,.06);const $e=new nS(16766880,0,5,2);$e.position.set(0,.4,.25),Oe.add(Ze,Qe,St,$e);let st=0;const Te=[0,0,0],ht=[0,0,0],De=()=>n.reducedMotion,Ye={group:r,open:0,pulse(E,M){Te[E]=Math.max(Te[E],De()?M*.5:M)},pluck(E){const M=Math.round((E+17)/34*(dr-1));G[Math.min(dr-1,Math.max(0,M))]=1},update(E,M,O,re,ne,pe){O.springs.forEach((K,ge)=>{const N=Math.sin(K.jolt*Math.PI*5)*K.jolt*.1,oe=1-K.stroke,ie=K.stroke>0?(oe*oe*(3-2*oe)-oe)*Math.PI:0;g[ge].rotation.z=K.angle-ie-N,g[ge].position.z=Mp-.06-(K.stroke>0?.03:0),Te[ge]*=Math.exp(-E*4.5);const Ae=.03+(re===ge?.17:0)+Te[ge]*.12;v[ge].emissiveIntensity+=(Ae-v[ge].emissiveIntensity)*Math.min(1,E*24),d[ge].emissiveIntensity=.04+K.level*.42+Te[ge]*.9;const _e=Ne[ge];_e.shown!==K.gear&&(_e.shown=K.gear,_e.wheel.geometry=ue[K.gear],_e.wheel.material=ae[K.gear],_e.face.material=Ee[K.gear]);const U=ge===Mr?-1:1;_e.angle+=E*K.drive*(.5+kt[K.gear].pace*.75)*U;const J=Math.abs(K.swap*2-1),he=J*J*(3-2*J);_e.holder.position.z=Tf-(1-he)*.72,_e.holder.scale.setScalar(.72+.28*he),_e.wheel.rotation.z=_e.angle+(1-he)*2.4*U,_e.pinion.rotation.z=-_e.angle*(26/9)+Math.PI/9,ht[ge]+=((re===ge+3?1.5:0)-ht[ge])*Math.min(1,E*12),_e.lit.emissiveIntensity=ht[ge]+Te[ge]*1.6}),Ee.forEach(K=>{K.emissiveIntensity=.3+ne*.45});const ye=O.springs[Mr];y.set(ye.level),b.rotation.z=-ye.angle*.5,_.rotation.z=-ye.angle*.5,P.rotation.x+=Q3(ye.gear,ye.drive)*E*1.6;for(let K=0;K<dr;K+=1)G[K]=Math.max(0,G[K]-E*4),C.position.set(-.4+K/(dr-1)*.8,0,0),C.rotation.set(-.42+Math.sin(M*90)*G[K]*.1+G[K]*.3,0,0),C.scale.set(1,1.2-K/dr*.45,1),C.updateMatrix(),L.setMatrixAt(K,C.matrix);L.instanceMatrix.needsUpdate=!0;const se=pe?.4:1;for(const K of Ke)K.thing.rotation.z=Math.sin(M*.9+K.shift)*K.way*se,K.thing.rotation.x=Math.cos(M*.7+K.shift)*K.way*.6*se;st+=(Ye.open-st)*(1-Math.exp(-E*2.2)),Qe.rotation.x=-st*1.05-Math.sin(M*1.3)*.02*(1-st),B.emissiveIntensity=st*.7,$e.intensity=st*2.2}};return Ye}const $i=new I(-2.7,6.3,2.7),Bv=215,zv=1.5;function tC(n){const e=new Om,t=new zt(20,24,14),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const u=Math.min(1,Math.max(0,i.getY(l)/40+.5));r[l*3]=.17+u*.34,r[l*3+1]=.115+u*.235,r[l*3+2]=.075+u*.18}t.setAttribute("color",new Qt(r,3)),e.add(new Xe(t,new _i({side:ln,vertexColors:!0})));const s=(l,u,c,h,f,p,m,x)=>{const v=new _i({side:sn});v.color.setRGB(p,m,x);const d=new Xe(new Zt(h,f),v);d.position.set(l,u,c),d.lookAt(0,0,0),e.add(d)};s(-7,11,6,6,5,9,6,3.1),s(13,5,5,4,8,.9,1.5,2.9),s(2,7,14,12,3.2,3.6,2.7,1.8),s(5,1.5,15,3,5,1.6,1.1,.7),s(-13,2,9,3,8,1.1,.7,.4);const o=new Rl(n.renderer),a=o.fromScene(e,.035).texture;return o.dispose(),a}function nC(n,e,t){const i=new Tn,r=(Q,me=0,ce=0,de=0)=>(Q.position.set(me,ce,de),i.add(Q),Q),s=Q=>(Q.castShadow=!0,Q.receiveShadow=!0,Q),o=mS(n,101,"#4a2412","#8a5230");for(const Q of[o.map,o.bump,o.rough])Q.repeat.set(5,15);const a=new Xe(new Zt(60,72),new vt({map:o.map,bumpMap:o.bump,bumpScale:.6,roughnessMap:o.rough,roughness:.6,metalness:.02,color:12159592}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,r(a,0,0,24);const l=s(new Xe(new Nn(9.6,.05,5.6,2,.02),new vt({color:2113594,bumpMap:t.rough,bumpScale:1.6,roughness:.78})));r(l,0,.02,.5);const u=R3(n);u.repeat.set(3,1.6);const c=new Xe(new Zt(64,26),new vt({map:u,roughness:.95,color:10126708,emissiveMap:u,emissive:16756848,emissiveIntensity:.16}));r(c,0,8,-12);const h=new _i({map:P3(n),color:10466520});r(new Xe(new Zt(6,9),h),10.2,7.6,-11.9);const f=new Tn;i.add(f);const p=new I(-5.5,0,-.9),m=new Hy([p.clone().setY(.3),new I(-5.6,3,-.8),new I(-5.3,6.2,-.2),new I(-4.5,7.6,1.1),new I(-3.6,7.5,2.5),$i.clone().add(new I(-.27,.56,.28))]),x=new ti;x.add(new gh(m,70,.075,12),0,0,0),x.add(new Ct(.8,.95,.16,40),p.x,.1,p.z),x.add(new Ct(.42,.74,.14,40),p.x,.24,p.z),x.add(new Ct(.13,.22,.34,24),p.x,.42,p.z),x.add(new zt(.15,18,12),-5.42,5.6,-.42),f.add(s(x.mesh(e)));const v=new Tn;v.position.copy($i);const d=new I(.5,1.6,-.3);v.quaternion.setFromUnitVectors(new I(0,-1,0),d.clone().sub($i).normalize()),v.quaternion.slerp(new rr,.12),f.add(v);const g=[[.13,.52],[.2,.5],[.3,.42],[.62,.24],[.86,.02],[.92,-.16],[.93,-.2]].map(([Q,me])=>new ve(Q,me)),y=new vt({color:1335626,bumpMap:t.bump,bumpScale:.25,roughness:.2,metalness:.15,envMapIntensity:1.3,emissive:2787932,emissiveIntensity:.1}),S=new Xe(new Al(g.slice().reverse(),48),y);S.castShadow=!1;const b=new _i({color:16761466,side:ln}),A=new Ve(1.15,.78,.42),_=new Xe(new Al(g.slice().reverse(),48),b);_.scale.setScalar(.975);const w=new Xe(new ni(.93,.028,10,60),e);w.rotation.x=Math.PI/2,w.position.y=-.2;const D=new Xe(new Ct(.11,.17,.24,22),e);D.position.y=.58;const P=new _i({color:16777215}),R=new Ve(2.6,2,1.3),L=new Ve(.05,.045,.04),G=new Xe(new zt(.2,20,14),P);G.position.y=-.02,v.add(S,_,w,D,G);const C=new Uy(new km({map:$c(n),color:16758629,transparent:!0,opacity:.2,blending:jn,depthWrite:!1}));C.scale.setScalar(3.6),r(C,$i.x+.2,$i.y-.45,$i.z-.4);const F=new tT(16766882,Bv,40,.96,.7,2);F.position.copy($i),F.target.position.copy(d),F.castShadow=!0;const $=n.quality==="high"?2048:1024;F.shadow.mapSize.set($,$),F.shadow.camera.near=1,F.shadow.camera.far=22,F.shadow.bias=-6e-4,F.shadow.normalBias=.025,F.shadow.radius=4,i.add(F,F.target);const H=new Yc(16761996,zv);H.position.set(-2,7.5,8),i.add(H);const V=new Yc(9417983,.6);V.position.set(8,7,3),i.add(V);const k=new eS(10467032,3810324,.4);i.add(k);const X=[7220002,2834268,3820076];let q=.02;X.forEach((Q,me)=>{const ce=.32+me%2*.1,de=2.5-me*.24,xe=new ti;xe.add(new Nn(de,.05,1.8-me*.1,2,.02),0,ce/2,0),xe.add(new Nn(de,.05,1.8-me*.1,2,.02),0,-ce/2,0),xe.add(new Ct(ce/2+.02,ce/2+.02,de,18,1,!1,0,Math.PI),0,0,.88-me*.05,0,Math.PI,Math.PI/2,1,1,.4);const qe=s(xe.mesh(new vt({color:Q,bumpMap:t.rough,bumpScale:1,roughness:.66}))),Oe=s(new Xe(new tr(de-.12,ce-.03,1.66-me*.1),new vt({color:14272672,map:t.map,bumpMap:t.bump,roughness:.9}))),Ze=new Tn;Ze.add(qe,Oe),Ze.rotation.y=[-.16,.12,-.05][me],q+=ce/2+.03,r(Ze,6.1,q,-.2),q+=ce/2+.03});const fe=new ti;fe.add(Di(.62,22,.1,"wedge",.12),-5.35,.07,1.35,-Math.PI/2),fe.add(Di(.4,16,.09,"round",.1),-4.75,.17,1.8,-Math.PI/2+.12,.1),fe.add(Di(.27,12,.08,"round",.07),-5.95,.06,2.1,-Math.PI/2),fe.add(Di(.5,20,.1,"crescent",.12),6.05,q+.05,-.1,-Math.PI/2),fe.add(new Ct(.32,.27,.72,28,1,!0),5.1,.36,2.7),fe.add(new ni(.32,.03,8,30),5.1,.72,2.7,Math.PI/2);for(const[Q,me,ce,de]of[[5,2.65,.16,1.5],[5.2,2.75,-.2,1.3],[5.12,2.6,-.05,1.7]])fe.add(new Ct(.022,.03,de,8),Q,de/2+.06,me,.08,0,ce);const Pe=e.clone();Pe.side=sn,i.add(s(fe.mesh(Pe)));const ee=new Xe(new Zt(2.9,2.15,14,10),new vt({map:C3(n),bumpMap:t.rough,bumpScale:.4,roughness:.9,side:sn})),W=ee.geometry.getAttribute("position");for(let Q=0;Q<W.count;Q+=1)W.setZ(Q,.02+Math.pow(Math.abs(W.getX(Q))/1.45,4)*.16);ee.geometry.computeVertexNormals(),ee.rotation.set(-Math.PI/2,0,.32),r(s(ee),3,.03,4.4);const ue=n.quality==="low"?40:110,ae=new Float32Array(ue*3),le=(Q,me)=>{const ce=Math.sin(Q*127.1+me*311.7)*43758.5;return ce-Math.floor(ce)};for(let Q=0;Q<ue;Q+=1)ae[Q*3]=-5+le(Q,1)*9,ae[Q*3+1]=1+le(Q,2)*6,ae[Q*3+2]=1.8+le(Q,3)*4;const Ee=new Bt,Ue=new Qt(ae,3);Ee.setAttribute("position",Ue);const Ne=new zm({map:$c(n),color:16768168,size:.05,transparent:!0,opacity:.4,blending:jn,depthWrite:!1}),Ke=new ky(Ee,Ne);Ke.frustumCulled=!1,i.add(Ke);let Fe=1;return{group:i,update(Q,me,ce,de){if(Fe+=(ce-Fe)*(1-Math.exp(-Q*11)),F.intensity=Bv*Fe,H.intensity=zv*Fe+.05,V.intensity=.6+(1-Fe)*.7,k.intensity=.4-(1-Fe)*.1,P.color.copy(L).lerp(R,Fe),b.color.copy(L).lerp(A,Fe),y.emissiveIntensity=.1*Fe+(de?.5:0),C.material.opacity=.2*Fe,c.material.emissiveIntensity=.03+.13*Fe,Ne.opacity=.4*Fe,!n.reducedMotion){for(let xe=0;xe<ue;xe+=1)ae[xe*3+1]+=Q*.03*(.4+le(xe,4)),ae[xe*3]+=Math.sin(me*.3+xe)*Q*.03,ae[xe*3+1]>7&&(ae[xe*3+1]=1);Ue.needsUpdate=!0}}}}const Af=6,fc=7,Ua=-1,iC=`
uniform vec2 uSize;
varying vec2 vAt;
void main() {
  vAt = position.xy * 2.0;
  vec4 at = projectionMatrix * modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  at.xy += position.xy * uSize * at.w;
  gl_Position = at;
}`,rC=`
uniform float uFill;
uniform float uGrip;
uniform float uPixel;
uniform float uPulse;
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
  // A press sends a second ring outward.
  float wave = uPulse > 0.0 ? band(r, mix(0.96, at, uPulse), 0.02) * uPulse : 0.0;
  color = mix(color, uColor, wave);
  alpha = max(alpha, wave);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(color, alpha);
}`,Ea=new I,Ou=new I;class sC{constructor(e){this.camera=e,this.x=0,this.y=0,this.focus=1,this.still=0,this.spots=[],this.held=1,this.stepIn=0,this.quiet=0,this.age=0,this.grip=0,this.uniforms={uSize:{value:new ve},uFill:{value:-1},uGrip:{value:0},uPixel:{value:.05},uPulse:{value:0},uColor:{value:new Ve(1,.86,.6)}},this.ndcX=0,this.ndcY=0;const t=(r,s,o,a)=>this.spots.push({at:new I(r,s,o),reach:a,x:0,y:0});for(const r of ri)t(r,wn,Mp+.35,.6);for(const r of ri)t(r,vr,-1.05,.62);t($i.x,$i.y,$i.z,.95);const i=new on({uniforms:this.uniforms,vertexShader:iC,fragmentShader:rC,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new Xe(new Zt(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=50,this.mesh.visible=!1}reset(){this.held=1,this.focus=1,this.still=0,this.stepIn=0,this.age=0,this.uniforms.uPulse.value=0}press(){this.uniforms.uPulse.value=1}project(e){for(const t of this.spots)Ea.copy(t.at).project(this.camera),t.x=(Ea.x*.5+.5)*e.width,t.y=(.5-Ea.y*.5)*e.height}update(e,t,i,r,s){this.project(i);const{width:o,height:a,inset:l}=i,u=t.look.x,c=t.look.y,h=t.device==="keyboard"?420:t.device==="touch"?235:Math.min(320,o*.24);this.age+=e;const f=Math.hypot(u,c)*h,p=this.age>.45&&f>.004&&!(t.device==="keyboard"&&f>260),m=this.x,x=this.y;s>=0?this.held=s:p?(this.held=-1,this.x+=u*h,this.y-=c*h,this.quiet=0):this.quiet+=e;const v=Math.hypot(t.move.x,t.move.y);if(v<.45?this.stepIn=0:s<0&&(this.stepIn-=e,this.stepIn<=0&&(this.stepIn=this.stepIn<-.5||this.held===-2?.2:.34,this.step(t.move.x/v,-t.move.y/v))),this.held<0&&t.device!=="keyboard"&&this.quiet>.12){const g=this.under(r,1.25);g>=0&&(this.held=g)}if(this.held>=0){const g=this.spots[this.held],y=1-Math.exp(-e*20);this.x+=(g.x-this.x)*y,this.y+=(g.y-this.y)*y}this.x=Math.min(o-l.right-14,Math.max(l.left+14,this.x)),this.y=Math.min(a-l.bottom-14,Math.max(l.top+14,this.y)),this.still=Math.hypot(this.x-m,this.y-x)>.8?0:this.still+e;const d=this.held>=0?this.held:this.under(r,1);if(d>=0)this.focus=d;else{const g=this.onGlass();this.focus=g.x>-3.5&&g.x<3.5&&g.y>1.62&&g.y<5.15?fc:Ua}}under(e,t){let i=1,r=-1;return this.spots.forEach((s,o)=>{const a=Math.max(24,s.reach*e)*t,l=Math.hypot(s.x-this.x,s.y-this.y)/a;l<i&&(i=l,r=o)}),r}step(e,t){let i=1e9,r=-1;this.spots.forEach((s,o)=>{if(o===this.held)return;const a=s.x-this.x,l=s.y-this.y,u=a*e+l*t;if(u<12)return;const c=Math.abs(a*t-l*e);if(c>u*1.9)return;const h=u+c*2.2;h<i&&(i=h,r=o)}),r>=0&&(this.held=r)}onGlass(){Ou.set(this.ndcX,this.ndcY,.5).unproject(this.camera).sub(this.camera.position);const e=(Da-this.camera.position.z)/Ou.z;return{x:this.camera.position.x+Ou.x*e,y:this.camera.position.y+Ou.y*e}}draw(e,t,i,r,s,o){this.ndcX=this.x/t.width*2-1,this.ndcY=1-this.y/t.height*2;const a=r>=0?Math.max(54,i*1.5):34,l=this.uniforms.uSize.value.x*t.width*.5,u=l>0?l+(a-l)*(1-Math.exp(-e*16)):a;this.uniforms.uSize.value.set(u*2/t.width,u*2/t.height),this.uniforms.uPixel.value=3/u,this.uniforms.uFill.value=r,this.grip+=((s?1:0)-this.grip)*(1-Math.exp(-e*22)),this.uniforms.uGrip.value=this.grip,this.uniforms.uPulse.value=Math.max(0,this.uniforms.uPulse.value-e*3.2),this.uniforms.uColor.value.setHex(o),this.mesh.visible=!0,Ea.set(this.ndcX,this.ndcY,.9).unproject(this.camera),this.mesh.position.copy(Ea)}place(e){this.project(e),this.held>=0&&(this.x=this.spots[this.held].x,this.y=this.spots[this.held].y),this.ndcX=this.x/e.width*2-1,this.ndcY=1-this.y/e.height*2}}const Gr=1.7,bf=.055,oC=[new Ve(1,.42,.24),new Ve(1,.76,.3),new Ve(.3,.95,.86)],ku=new I;class aC{constructor(e,t){this.count=t,this.wait=0,this.each=e.quality==="low"?14:Math.ceil(Gr/bf);const i=t*this.each;this.at=new Qt(new Float32Array(i*3),3),this.tint=new Qt(new Float32Array(i*3),3),this.age=new Float32Array(i).fill(Gr),this.force=new Float32Array(i),this.next=Array.from({length:t},()=>0);const r=new Bt;r.setAttribute("position",this.at),r.setAttribute("color",this.tint),this.points=new ky(r,new zm({map:$c(e),size:.19,vertexColors:!0,transparent:!0,blending:jn,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=3}clear(){this.age.fill(Gr),this.tint.array.fill(0),this.tint.needsUpdate=!0}update(e,t,i){this.wait-=e;const r=this.wait<=0;r&&(this.wait=this.each<Gr/bf?Gr/this.each:bf);const s=1.15+i*.3;t.forEach((o,a)=>{if(a>=this.count)return;if(r){const u=a*this.each+this.next[a];this.next[a]=(this.next[a]+1)%this.each,ku.set(-.62*o.length,0,0).applyQuaternion(o.turn).add(o.pos),this.at.setXYZ(u,ku.x,ku.y,ku.z),this.age[u]=0,this.force[u]=o.awake*Math.min(1,Math.max(0,o.vel.length()-.2)*1.2)*(o.fear>0?1.5:1)}const l=oC[o.shoal];for(let u=0;u<this.each;u+=1){const c=a*this.each+u;if(this.age[c]>=Gr)continue;this.age[c]=Math.min(Gr,this.age[c]+e);const h=1-this.age[c]/Gr,f=s*this.force[c]*h*h;this.tint.setXYZ(c,l.r*f,l.g*f,l.b*f)}}),this.at.needsUpdate=!0,this.tint.needsUpdate=!0}}const Gv=`
varying vec2 vAt;
void main() {
  vAt = uv * vec2(7.0, 3.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Hv=`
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
}`,Vv=7;class lC{constructor(e){this.kit=e,this.group=new Tn,this.uniforms={uTime:{value:0},uStrength:{value:.3},uColor:{value:new Ve(.72,.95,.86)}},this.wallUniforms={uTime:this.uniforms.uTime,uStrength:{value:.1},uColor:this.uniforms.uColor},this.caustics=[],this.shafts=[],this.bubbles=[],this.ripples=[],this.placer=new Tt,this.sparkLeft=0,this.wake=0,this.rng=Km(77);const t=(p,m,x,v)=>{const d=new Xe(new Zt(7.12,3.34),new _i({color:p,transparent:!0,opacity:m,depthWrite:!1}));d.position.set(0,3.28,x),d.renderOrder=v,this.group.add(d)};t(936526,.12,-.98,1),t(2067084,.1,1.2,4);const i=new on({uniforms:this.uniforms,vertexShader:Gv,fragmentShader:Hv,transparent:!0,blending:jn,depthWrite:!1}),r=new Xe(new Zt(7.1,2.8),i);r.rotation.x=-Math.PI/2,r.position.set(0,1.8,0);const s=new on({uniforms:this.wallUniforms,vertexShader:Gv,fragmentShader:Hv,transparent:!0,blending:jn,depthWrite:!1}),o=new Xe(new Zt(7.1,3.2),s);o.position.set(0,3.3,-1.02),this.caustics.push(r,o),this.inner=new nS(16771529,Vv,9,1),this.inner.position.set(.4,5.1,1.1),this.group.add(this.inner);for(const p of this.caustics)p.renderOrder=2,this.group.add(p);const a=un(e,64,256,91,!0,(p,m,x)=>{const v=p.createLinearGradient(0,0,m,0);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.5,"rgba(255,255,255,1)"),v.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=v,p.fillRect(0,0,m,x),p.globalCompositeOperation="destination-in";const d=p.createLinearGradient(0,0,0,x);d.addColorStop(0,"rgba(255,255,255,1)"),d.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=d,p.fillRect(0,0,m,x)},!1);this.shaftMaterial=new _i({map:a,color:16769198,transparent:!0,opacity:.1,blending:jn,depthWrite:!1,side:sn});for(let p=0;p<6;p+=1){const m=new Xe(new Zt(.7+p%3*.35,3.3),this.shaftMaterial);m.position.set(-2.4+p*.95,3.25,-.5+p%2*.7),m.rotation.z=.2,m.renderOrder=3,this.shafts.push(m),this.group.add(m)}this.skin=un(e,256,256,92,!1,(p,m,x,v)=>{p.fillStyle="#808080",p.fillRect(0,0,m,x);for(let d=0;d<90;d+=1){const g=v()*m,y=v()*x,S=14+v()*34;for(const b of[-m,0,m])for(const A of[-x,0,x]){const _=p.createRadialGradient(g+b,y+A,0,g+b,y+A,S);_.addColorStop(0,d%2===0?"rgba(255,255,255,0.3)":"rgba(0,0,0,0.3)"),_.addColorStop(1,"rgba(128,128,128,0)"),p.fillStyle=_,p.fillRect(g+b-S,y+A-S,S*2,S*2)}}}),this.skin.repeat.set(3,1.2),this.surface=new Xe(new Zt(7.1,2.8),new vt({color:5220004,bumpMap:this.skin,bumpScale:3,roughness:.08,metalness:.35,transparent:!0,opacity:.6,side:sn,depthWrite:!1})),this.surface.rotation.x=-Math.PI/2,this.surface.position.y=4.98,this.surface.renderOrder=5,this.group.add(this.surface);const l=new vt({color:0,roughness:.05,metalness:0,bumpMap:this.skin,bumpScale:.12,transparent:!0,blending:jn,depthWrite:!1,envMapIntensity:1.1}),u=new Xe(new Zt(7.14,3.6),l);u.position.set(0,3.42,Da-.03),u.renderOrder=8,this.group.add(u);for(const p of[-3.56,3.56]){const m=new Xe(new Zt(2.8,3.6),l);m.rotation.y=p<0?-Math.PI/2:Math.PI/2,m.position.set(p,3.42,0),m.renderOrder=8,this.group.add(m)}const c=un(e,256,128,93,!0,(p,m,x)=>{for(const[v,d,g]of[[60,26,.5],[100,9,.32],[205,16,.26]]){const y=p.createLinearGradient(v-d,0,v+d,0);y.addColorStop(0,"rgba(255,255,255,0)"),y.addColorStop(.5,`rgba(255,255,255,${g})`),y.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=y,p.beginPath(),p.moveTo(v-d+26,0),p.lineTo(v+d+26,0),p.lineTo(v+d-26,x),p.lineTo(v-d-26,x),p.fill()}},!1),h=new Xe(new Zt(7.14,3.6),new _i({map:c,color:16771528,transparent:!0,opacity:.09,blending:jn,depthWrite:!1}));h.position.set(0,3.42,Da-.01),h.renderOrder=9,this.group.add(h);const f=e.quality==="low"?26:60;for(let p=0;p<f;p+=1){const m={x:0,y:0,z:0,size:0,shift:this.rng()*7,rise:1};this.place(m,1.75+this.rng()*3.2),this.bubbles.push(m)}this.bubbleMesh=new Wc(new zt(1,10,8),new vt({color:13496040,roughness:.05,metalness:.2,transparent:!0,opacity:.42,bumpMap:this.skin,bumpScale:.1,envMapIntensity:2,depthWrite:!1}),f),this.bubbleMesh.frustumCulled=!1,this.bubbleMesh.renderOrder=3,this.group.add(this.bubbleMesh),this.spark=new Uy(new km({map:$c(e),color:16770744,transparent:!0,opacity:0,blending:jn,depthWrite:!1})),this.spark.renderOrder=10,this.spark.visible=!1,this.group.add(this.spark);for(let p=0;p<6;p+=1){const m=new _i({color:16773328,transparent:!0,opacity:0,blending:jn,depthWrite:!1}),x=new Xe(new Wm(.93,1,56),m);x.visible=!1,x.renderOrder=10,this.ripples.push({mesh:x,material:m,age:9}),this.group.add(x)}}place(e,t){const i=Math.floor(this.rng()*4);e.x=i<3?[-1.75,1.6,2.85][i]+(this.rng()-.5)*.18:(this.rng()-.5)*6,e.z=i<3?[-.85,-.6,.3][i]+(this.rng()-.5)*.18:-.9+this.rng()*1.8,e.y=t,e.size=.012+Math.pow(this.rng(),2)*.034,e.rise=.5+this.rng()*.4}tap(e,t){this.sparkLeft=this.kit.reducedMotion?.4:1,this.spark.position.set(e,t,Da+.01);const i=[0,.09];for(const r of i){const s=this.ripples.reduce((o,a)=>a.age>o.age?a:o);s.age=-r,s.mesh.position.set(e,t,Da+.02)}for(let r=0;r<7;r+=1){const s=this.bubbles[Math.floor(this.rng()*this.bubbles.length)];s.x=e+(this.rng()-.5)*.7,s.y=Math.min(4.8,Math.max(1.8,t+(this.rng()-.5)*.7)),s.z=.9+this.rng()*.3}}burst(e,t,i,r){for(let s=0;s<r;s+=1){const o=this.bubbles[Math.floor(this.rng()*this.bubbles.length)];o.x=e+(this.rng()-.5)*.6,o.y=t+(this.rng()-.5)*.4,o.z=i+this.rng()*.3,o.rise=.7+this.rng()*.7}}update(e,t,i,r,s,o,a){const l=this.kit.quality==="low";for(const h of this.caustics)h.visible=!l;const u=this.kit.reducedMotion?.35:1;this.uniforms.uTime.value+=e*(.35+r*.35)*u,this.wake+=(Math.min(1,i*1.15)-this.wake)*(1-Math.exp(-e*2.6));const c=.45+.55*this.wake;this.uniforms.uStrength.value=.32*c*(1-a*.8),this.wallUniforms.uStrength.value=.075*(1-a*.8),this.inner.intensity=Vv*c*(1-a*.68),this.shaftMaterial.opacity=.17*c*(1-a),this.shafts.forEach((h,f)=>{h.scale.x=.8+.35*Math.sin(t*(.3+f*.07)*u+f*2)}),this.skin.offset.set(t*.012,t*.02),this.surface.position.y=4.98+Math.sin(t*.8)*.006,this.bubbles.forEach((h,f)=>{const p=h.rise*(.35+r*.55)*(1-2*s);if(h.y+=p*e,h.y>4.95&&this.place(h,s>.5?4.9:1.72),h.y<1.7&&this.place(h,s>.5?4.9:1.74),o>.02){const m=e*2.2*o,x=h.x*Math.cos(m)-h.z*2.6*Math.sin(m);h.z=h.x*Math.sin(m)/2.6+h.z*Math.cos(m),h.x=Math.max(-3.3,Math.min(3.3,x)),h.z=Math.max(-1,Math.min(1.1,h.z))}this.placer.position.set(h.x+Math.sin(t*2.3+h.shift)*.035,h.y,h.z),this.placer.scale.setScalar(h.size),this.placer.updateMatrix(),this.bubbleMesh.setMatrixAt(f,this.placer.matrix)}),this.bubbleMesh.instanceMatrix.needsUpdate=!0,this.sparkLeft=Math.max(0,this.sparkLeft-e*3.4),this.spark.visible=this.sparkLeft>0,this.spark.scale.setScalar(1.5-this.sparkLeft*.5),this.spark.material.opacity=this.sparkLeft*this.sparkLeft*.7;for(const h of this.ripples){h.age+=e;const f=h.age/.62;h.mesh.visible=f>=0&&f<1,h.mesh.visible&&(h.mesh.scale.setScalar(.08+.85*(1-Math.pow(1-f,2.4))),h.material.opacity=.75*Math.pow(1-f,1.6))}}}const Wv=["Copper spring","Main spring","Teal spring"],uC=["Copper","Main","Teal"],Xv=["copper","gold","teal"],cC=[16751211,16765562,8380630],Bu=[[Xr,Qi,Es],[Es,Xr,$m],[Xr,Xr,Xr],[Lo,Qi,Xr],[Es,Es,Es]],Yv=11;function hC(n){const e=new Om;e.background=new Ve(722693);const t=new Fm(1379335,24,62);e.fog=t,e.environment=tC(n),e.environmentIntensity=.95;const i=E3(n),r=new vt({color:14197322,map:i.map,bumpMap:i.bump,bumpScale:.7,roughnessMap:i.rough,roughness:.48,metalness:.92,envMapIntensity:1.3}),s=mS(n,103,"#1d0c05","#7c4426"),o=nC(n,r,i),a=eC(n,r,s,i),l=new lC(n),u=new _3(T3(n)),c=new l3,h=new f3,f=new aC(n,h.fish.length);e.add(o.group,a.group,l.group,u.group,f.points);const p=new w3,m=J3(n),x=new S3,v=new sC(x.camera);e.add(v.mesh);const d=new L3(n.hud.canvas),g=new H3(n,e,x.camera);let y=0,S=!1,b=!0,A=0,_=-1,w=-1,D=3,P=0,R=Yv,L=0,G=0,C=0,F=0,$=Ua,H="";c.reset(Bu[0],.8);const V=W=>{const{column:ue}=W;if(W.kind==="stroke"?(a.pulse(ue,.45),h.nudge(ue,.55)):W.kind==="full"?(a.pulse(ue,1.3),h.nudge(ue,.8),l.burst(ri[ue],2.1,-.75,9)):W.kind==="seated"&&(a.pulse(ue,.8),h.nudge(ue,.9),l.burst(ri[ue],vr-.5,-.75,5)),W.kind==="stroke")m.stroke(W.column,W.level),W.level>.12&&p.find(`key${W.column}`);else if(W.kind==="full")m.full(W.column),p.find(`key${W.column}`);else if(W.kind==="tight")m.tight();else if(W.kind==="seated")S&&m.seat();else{if(m.stopped(W.column),!S)return;c.springs.every(ae=>ae.level<=0)?n.hud.say("All is still. Wind the middle key to start again.",6):W.column===Mr?n.hud.say("The main spring has run down and the music stops.",4):n.hud.say(`The ${Xv[W.column]} fish settle on the sand.`,4)}},k=(W,ue)=>{const ae={x:Math.max(-3.4,Math.min(3.4,W)),y:Math.max(1.75,Math.min(5,ue))};A+=1,m.tap(ae.x),l.tap(ae.x,ae.y);const le=h.scatter(ae.x,ae.y);le>0&&m.scatter(),le>0&&p.find("tap")},X=W=>{c.swapGear(W),a.pulse(W,.5),m.lift(),p.find("swap")},q=()=>{const{springs:W}=c,ue=W.map(le=>le.gear).join();ue!==H&&(H=ue,W.forEach((le,Ee)=>n.hud.meter(`spring${Ee}`,"",null))),W.forEach((le,Ee)=>n.hud.meter(`spring${Ee}`,`${uC[Ee]}: ${kt[le.gear].way}`,le.level));const ae=W[Mr];n.hud.counter("music","Music box",ae.drive<.03?"Silent":ae.level<pS&&w!==Mr?"Slowing":K3[ae.gear])},fe=(W,ue,ae)=>{const le=c.matched,Ee=b?0:1;h.update(W,c.springs,le,ae),u.update(h.fish,c.springs,Ee),f.update(W,h.fish,C),a.open=le>=0?1:0,a.update(W,y,c,ue,Ee,n.reducedMotion);const Ue=(c.springs[0].drive+c.springs[1].drive+c.springs[2].drive)/3;L+=((le===Lo?1:0)-L)*(1-Math.exp(-W*2)),G+=((le===$m?1:0)-G)*(1-Math.exp(-W*1.5)),l.update(W,y,c.springs[Mr].drive,Ue,L,G,Ee),o.update(W,y,b?1:0,ue===Af),C+=(Ee-C)*(1-Math.exp(-W*8)),e.environmentIntensity=.95-.62*C,t.near=x.distance+9,t.far=x.distance+46},Pe=(W,ue)=>{if(W>=0&&W<Pi)return c.springs[W].level>=.985?{title:Wv[W],hint:"Wound tight"}:{title:Wv[W],hint:w===W?"Winding":ue==="touch"?"Hold Press to wind":ue==="gamepad"?"Hold the right trigger to wind":"Hold the mouse button to wind"};if(W<Pi*2&&W>=Pi){const ae=c.springs[W-Pi],le=kt[ae.next];return{title:le.name,hint:ae.level>0?`${le.does}. Press to swap`:`${le.does}, once it is wound`,gear:ae.next}}return W===Af?{title:"Reading lamp",hint:b?"Press to put it out":"Press to light it"}:W===fc&&D>0?{title:"The glass",hint:"Press to tap it"}:null},ee={scene:e,camera:x.camera,start(){S=!0,c.reset([Qi,Qi,Qi],0),h.settle(),f.clear(),p.reset(),v.reset(),y=0,b=!0,A=0,_=-1,w=-1,D=3,H="",q(),n.hud.objective(p.line(c.springs));const W=n.hud.layout();x.update(1,W,Nv(W),0,0),v.place(W)},update(W,ue){y+=W;const ae=n.hud.layout(),le=ae.width/2,Ee=n.reducedMotion?0:1;x.update(W,ae,Nv(ae),(v.x-le)/le*.7*Ee,(ae.height/2-v.y)/ae.height*Ee),v.update(W,ue,ae,x.scale,w),v.place(ae);const Ue=v.focus,Ne=v.onGlass();if((ue.pressed("primary")||ue.pressed("secondary")||ue.pressed("use"))&&v.press(),ue.pressed("primary")&&(Ue>=Pi&&Ue<Pi*2?X(Ue-Pi):Ue===Af?(b=!b,m.lamp(b),p.find("lamp")):Ue===fc?(k(Ne.x,Ne.y),D-=1):Ue===Ua&&m.knock()),w=ue.held("primary")&&Ue>=0&&Ue<Pi?Ue:-1,ue.pressed("secondary")&&k(Ne.x,Ne.y),ue.pressed("use")){let ce=0;ri.forEach((de,xe)=>{Math.abs(de-Ne.x)<Math.abs(ri[ce]-Ne.x)&&(ce=xe)}),X(ce)}c.update(W,w,!1,V),c.springs.forEach((ce,de)=>{ce.drive>.3&&ce.swap>=1&&p.find(`gear${ce.gear}`)&&ce.gear!==Qi&&n.hud.say(`${kt[ce.gear].name}: the ${Xv[de]} fish ${kt[ce.gear].swims}.`,4)}),c.matched!==_&&(_=c.matched,_>=0&&(m.piece(),ri.forEach((ce,de)=>{a.pulse(de,1.5),l.burst(ce,2.1,-.75,8)}),p.find(`piece${_}`),n.hud.say(`${kt[_].piece}. ${kt[_].pieceLine}`,5))),m.update(W,c.springs,1,ce=>a.pluck(ce));const Ke=Ue===fc&&v.still>1.6?Ne:null;fe(W,Ue,Ke),q(),n.hud.objective(p.line(c.springs));const Fe=Ue>=0&&Ue<Pi,Q=Fe?Math.max(27,x.scale*.75):17;v.draw(W,ae,x.scale,Fe?c.springs[Ue].level:-1,ue.held("primary"),Fe?cC[Ue]:16769712),(Ue!==$||ue.pressed("primary")||ue.pressed("use"))&&($=Ue,F=0),F=v.still<.1?Math.min(F,1.5):F+W;const me=Fe&&c.springs[Ue].level<.25;d.draw(W,ae,v.x,v.y,Q,Ue>=Pi&&Ue<Pi*2?x.scale*1.6:0,me||F<3?Pe(Ue,ue.device):null)},idle(W){S&&(S=!1,b=!0,c.reset(Bu[P],.8),d.clear(),v.mesh.visible=!1),y+=W,R-=W,R<=0&&(R=Yv,P=(P+1)%Bu.length,Bu[P].forEach((le,Ee)=>{c.springs[Ee].gear!==le&&c.swapGear(Ee,le)}));const ue=n.hud.layout(),ae=n.reducedMotion?0:Math.sin(y*.16)*.55;x.update(W,ue,y3(ue),ae,0),c.update(W,-1,!0,V),m.update(W,c.springs,.4,le=>a.pluck(le)),fe(W,Ua,null)},render(W){g.render(W)},resize(){x.snap()},snapshot(){const[W,ue,ae]=c.springs;return{score:0,progress:p.progress,health:1,stats:{copperSpring:W.level,mainSpring:ue.level,tealSpring:ae.level,leftGear:W.gear,middleGear:ue.gear,rightGear:ae.gear,setPiece:c.matched,setPiecesFound:p.pieces,fishSwimming:h.fish.filter(le=>le.awake>.5).length,fishFrightened:h.fish.filter(le=>le.fear>0).length,musicSpeed:ue.drive,taps:A,lamp:b?1:0,pointerOn:v.focus,pointerX:Math.round(v.x),pointerY:Math.round(v.y)}}}};return fe(.016,Ua,null),x.camera.updateProjectionMatrix(),ee}const fC={title:"Clockwork Aquarium",tagline:"Wind it up and watch it swim.",briefing:"Wind the three keys to wake the fish and start the music box. Swap the gears behind the glass to change how they swim. There is no score and no ending.",theme:{accent:"#d8a24a",ink:"#fff1d6",surface:"#1a100a"},actions:{primary:"Press",secondary:"Tap",use:"Swap"},setup:hC},dC=["primary","secondary","jump","dash","use"],qv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],$v={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},zu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},pC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Rf=56,mC=.16;class gC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Rf);this.stickVector={x:s/a*(l/Rf),y:-o/a*(l/Rf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)zu[m]&&a.add(zu[m]);for(const m of this.tapped)zu[m]&&a.add(zu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const x=b=>Math.abs(m.axes[b]??0)>mC?m.axes[b]:0,v=x(0),d=x(1),g=x(2),y=x(3);let S=v!==0||d!==0||g!==0||y!==0;i+=v,r-=d,s+=g*2.6*e,o-=y*1.8*e;for(const[b,A]of Object.entries(pC))(f=m.buttons[Number(b)])!=null&&f.pressed&&(a.add(A),S=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const vC=[],Cf={items:vC},Kv=Cf==null?void 0:Cf.items,Jm=(Array.isArray(Kv)?Kv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),_C=new Set(Jm.map(n=>n.id)),Zv=Jm.some(n=>n.kind==="coin"),Gu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},xC={low:1,medium:1.5,high:2},yC={low:1e6,medium:16e5,high:16e5},wp=new Set,Ln=n=>(n&&wp.size<4e3&&wp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...wp],writable:!1,configurable:!1});function Ce(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function SC(n,e){var _e;await WS();let t={...Gu},i={},r=0;try{const U=JSON.parse(_n.loadSaved()||"{}");if(U&&typeof U=="object"){const J=U.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):Gu.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):Gu.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:Gu.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>_n.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ce("canvas",{id:"toki-view",tabindex:0}),c=Ce("canvas",{id:"toki-hud-canvas"}),h=Ce("div",{class:"toki-objective"}),f=Ce("div",{class:"toki-meters"}),p=Ce("div",{class:"toki-counters"}),m=Ce("div",{class:"toki-say",role:"status"}),x=Ce("div",{class:"toki-crosshair",hidden:!0}),v=Ce("div",{class:"toki-say-room"},[m]),d=Ce("div",{id:"toki-hud"},[h,f,p,v,x]),g=Ce("div",{class:"toki-safe"}),y=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),S=Ce("div",{class:"toki-touch-buttons",hidden:!0}),b=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Qe()}),A=Ce("div",{id:"toki-screen",hidden:!0}),_=Ce("div",{id:"toki-shell"},[u,c,d,y,S,b,A,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const w=new e3({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=dy,w.toneMapping=dh,w.info.autoReset=!1;let D=1,P=0,R=!1;const L=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(yC[t.quality]/U),he=Math.min(window.devicePixelRatio||1,xC[t.quality],J)*D;Math.abs(he-w.getPixelRatio())>.01&&w.setPixelRatio(he)};L();const G=new AudioContext,C=G.createGain(),F=G.createAnalyser();F.fftSize=512,C.gain.value=t.volume,C.connect(F),F.connect(G.destination);const $=new Float32Array(F.fftSize);let H=0;const V=new Map,k=new Map;let X=0,q=null,fe=!1;const Pe=[],ee=()=>{const U=_.getBoundingClientRect(),J=e.clientWidth||1,he=e.clientHeight||1,Y=hi=>{const wi=hi.getBoundingClientRect();return wi.width<1||wi.height<1?null:Object.freeze({left:Math.floor(wi.left-U.left),top:Math.floor(wi.top-U.top),right:Math.ceil(wi.right-U.left),bottom:Math.ceil(wi.bottom-U.top)})},Se=window.getComputedStyle(g),Be=hi=>Math.max(0,Math.round(parseFloat(hi)||0)),we=Object.freeze({top:Be(Se.paddingTop),right:Be(Se.paddingRight),bottom:Be(Se.paddingBottom),left:Be(Se.paddingLeft)}),nt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Mt=Y(h),Rt=Y(f),Ht=Y(p),Rn=Y(v),qn=Y(S),or=Y(b);let Gi=we.left,Vt=we.top,$n=J-we.right,Mi=he-we.bottom;for(const hi of[Mt,or,Ht,Rt,Rn])hi&&(hi.top+hi.bottom<he?Vt=Math.max(Vt,hi.bottom):Mi=Math.min(Mi,hi.top));return qn&&qn.top<Mi&&qn.bottom>Vt&&((qn.left-Gi)*(Mi-Vt)>=($n-Gi)*(qn.top-Vt)?$n=Math.min($n,qn.left):Mi=qn.top),$n=Math.max(Gi,$n),Mi=Math.max(Vt,Mi),Object.freeze({width:J,height:he,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!b.hidden,inset:we,objective:Mt,meters:Rt,counters:Ht,say:Rn,actions:qn,pause:or,free:Object.freeze({left:Gi,top:Vt,right:$n,bottom:Mi})})},W={layout(){return q??(q=ee())},onLayout(U){typeof U=="function"&&Pe.length<8&&Pe.push(U)},objective(U){h.textContent!==U&&(q=null),h.textContent=Ln(U),h.hidden=!U},meter(U,J,he){let Y=V.get(U);if(he===null){Y==null||Y.row.remove(),V.delete(U),q=null;return}if(!Y){q=null;const Se=Ce("div",{class:"toki-meter-fill"}),Be=Ce("div",{class:"toki-meter"},[Ce("span",{text:Ln(J)}),Ce("div",{class:"toki-meter-track"},[Se])]);f.append(Be),Y={row:Be,fill:Se},V.set(U,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(U,J,he){let Y=k.get(U);if(he===null){Y==null||Y.row.remove(),k.delete(U),q=null;return}if(!Y){q=null;const Se=Ce("strong"),Be=Ce("div",{class:"toki-counter"},[Ce("span",{text:Ln(J)}),Se]);p.append(Be),Y={row:Be,value:Se},k.set(U,Y)}Y.value.textContent!==he&&((Y.value.textContent||"").length!==he.length&&(q=null),Y.value.textContent=Ln(he))},say(U,J=4){m.textContent=Ln(U),m.hidden=!U,q=null,window.clearTimeout(X),U&&(X=window.setTimeout(()=>{m.hidden=!0,q=null},J*1e3))},crosshair(U){x.hidden=!U},canvas:c},ue=()=>{var U;W.objective("");for(const J of[...V.keys()])W.meter(J,"",null);for(const J of[...k.keys()])W.counter(J,"",null);W.say(""),W.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let ae=a?"preview":"title",le=!1,Ee={title:"",reason:"",results:[],newBest:!1};const Ue=(U,J)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,J):"",Ne={renderer:w,audio:{ctx:G,out:C},hud:W,owns:U=>_C.has(U)&&_n.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,J){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(U))),he.height=Math.max(1,Math.min(4096,Math.floor(J))),he},end(U){if(ae!=="playing")return;ae="ended",le=!!(U!=null&&U.won),Fe.releaseAll(),ce();const J=Math.max(0,Math.floor(de.snapshot().score||0)),he=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Se=>({label:Ue(Se==null?void 0:Se.label,24),value:Ue(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),Y=J>r;Y&&(r=J,s()),Ee={title:Ue(U==null?void 0:U.title,40),reason:Ue(U==null?void 0:U.reason,160),results:he,newBest:Y},_n.gameOver(J,le),re("ended")},store:{get:U=>i[U],set(U,J){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);_n.setOwnedForPreview(U),d.hidden=!0;const J=new Om;J.background=new Ve(1645345),J.add(new eS(14673663,2105898,1.1));const he=new Yc(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,J.add(he);const Y=new Yc(10467327,1.2);Y.position.set(-4,2,-3),J.add(Y);const Se=new Xe(new mh(1.6,48),new vt({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,J.add(Se);const Be=n.preview?n.preview(Ne,U):new Tn,we=new ps().setFromObject(Be),nt=we.getSize(new I),Mt=we.getCenter(new I),Rt=1.5/Math.max(nt.x,nt.y,nt.z,.001),Ht=new Tn;Be.position.sub(Mt),Ht.add(Be),Ht.scale.setScalar(Rt),Ht.position.y=nt.y*Rt/2+.02,J.add(Ht);const Rn=new Gn(38,1,.1,50);Rn.position.set(2.1,1.5,2.6),Rn.lookAt(0,.7,0);const qn=()=>{const Vt=e.clientWidth||1,$n=e.clientHeight||1;w.setSize(Vt,$n,!1),Rn.aspect=Vt/$n,Rn.updateProjectionMatrix()};new ResizeObserver(qn).observe(e),qn();let or=0;const Gi=Vt=>{l||(Ht.rotation.y=Vt*6e-4),w.info.reset(),w.render(J,Rn),or+=1,_n.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:or,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:Wu,audioPeak:0,camera:[Rn.position.x,Rn.position.y,Rn.position.z],yaw:0,pitch:0,device:"keyboard"}),or===3&&_n.ready(),window.requestAnimationFrame(Gi)};window.requestAnimationFrame(Gi);return}const Ke=dC.filter(U=>typeof n.actions[U]=="string"),Fe=new gC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ae==="playing"?Qe():ae==="paused"&&$e==="pause"&&tt()},onTouch:()=>{st=!0,Te()},onStick:U=>{y.hidden=!U,U&&(y.style.left=`${U.x}px`,y.style.top=`${U.y}px`,y.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Ke){const J=Ce("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Ln(n.actions[U])}),he=Y=>Se=>{Se.preventDefault(),Fe.setTouchAction(U,Y)};J.addEventListener("pointerdown",he(!0));for(const Y of["pointerup","pointercancel","pointerleave"])J.addEventListener(Y,he(!1));S.append(J)}let Q=!1;const me=()=>{var U;if(Fe.device==="keyboard")try{const J=u.requestPointerLock();(U=J==null?void 0:J.catch)==null||U.call(J,()=>{})}catch{}},ce=()=>{document.pointerLockElement&&document.exitPointerLock(),Q=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Q=!0:Q&&ae==="playing"&&(Q=!1,Qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ae==="playing"&&Qe()}),u.addEventListener("pointerdown",U=>{window.focus(),ae==="playing"&&U.pointerType==="mouse"&&me()});const de=n.setup(Ne),xe={};for(const U of n.options||[])xe[U.id]=((_e=U.choices[0])==null?void 0:_e.id)??"";let qe=0,Oe=0;const Ze=()=>{ue(),Fe.releaseAll(),de.start({...xe}),qe=0,Oe=0,H=0,ae="playing",re(null),G.resume(),_n.gameplayStart(),me(),R=!1,P=0},Qe=()=>{ae==="playing"&&(ae="paused",Fe.releaseAll(),ce(),G.suspend(),re("pause"))},tt=()=>{ae==="paused"&&(ae="playing",re(null),G.resume(),me())},B=()=>{ue(),ae="title",G.resume(),re("title")};_n.onPause(()=>Qe()),_n.onContinue(()=>{ae!=="ended"||le||!Zv||!de.resume||(Fe.releaseAll(),de.resume(),ae="playing",re(null),G.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||$e!=="title"&&$e!=="ended"&&$e!=="pause"||(U.preventDefault(),$e==="pause"?tt():Ze())});const St=U=>{var J;U&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&U.focus({preventScroll:!0})};let $e=null,st=!1;function Te(){const U=st&&$e===null;S.hidden===U&&(q=null,fe=!0),S.hidden=!U,b.hidden=!U}let ht="title";const De=(U,J,he,Y=!1)=>Ce("button",{id:U,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:J,onclick:he}),Ye=(U,J,he,Y)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:U}),Ce("div",{class:"toki-segmented",role:"group","aria-label":U},J.map(Se=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===Se.id),text:Se.label,onclick:()=>{Y(Se.id),re($e)}})))]),E=(U,J,he,Y,Se,Be)=>{const we=Ce("input",{type:"range",min:J,max:he,step:Y,value:Se,"aria-label":U,oninput:()=>{Be(Number(we.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:U}),we])},M=(U,J,he)=>{const Y=Ce("input",{type:"checkbox","aria-label":U,oninput:()=>{he(Y.checked),s()}});return Y.checked=J,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:U}),Y])},O=()=>Jm.length>0&&_n.hasStore()?De("toki-store","Store",()=>_n.openStore()):null;function re(U){if($e=U,Te(),A.hidden=U===null,A.dataset.screen=U??"",d.hidden=ae!=="playing"&&ae!=="paused",q=null,U===null){A.replaceChildren(),St(u);return}let J;if(U==="title")J=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Ln(n.title)}),Ce("p",{class:"toki-tagline",text:Ln(n.tagline)}),Ce("p",{class:"toki-briefing",text:Ln(n.briefing)}),...(n.options||[]).map(he=>Ye(Ln(he.label),he.choices.map(Y=>({id:Y.id,label:Ln(Y.label)})),()=>xe[he.id],Y=>{xe[he.id]=Y})),Ce("div",{class:"toki-row"},[De("toki-play","Play",Ze,!0),O(),De("toki-settings","Settings",()=>{ht="title",re("settings")}),De("toki-controls","Controls",()=>{ht="title",re("controls")})])]);else if(U==="pause")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[De("toki-resume","Resume",tt,!0),O(),De("toki-settings","Settings",()=>{ht="pause",re("settings")}),De("toki-controls","Controls",()=>{ht="pause",re("controls")}),De("toki-restart","Restart",Ze),De("toki-title","Quit to title",B)])]);else if(U==="ended"){const he=Math.max(0,Math.floor(de.snapshot().score||0)),Y=Se=>Se.toLocaleString("en-US");J=Ce("div",{class:`toki-panel toki-ended ${le?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:le?"Run complete":"Run over"}),Ce("h2",{text:Ln(Ee.title)||(le?"You made it":"Not this time")}),Ee.reason?Ce("p",{class:"toki-briefing",text:Ln(Ee.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:Y(he)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:Ee.newBest?"New best":"Best"}),Ce("strong",{text:Y(Math.max(r,he))})])]),Ee.results.length?Ce("dl",{class:"toki-results"},Ee.results.flatMap(Se=>[Ce("dt",{text:Ln(Se.label)}),Ce("dd",{text:Ln(Se.value)})])):null,Ce("div",{class:"toki-row"},[De("toki-again","Play again",Ze,!0),!le&&Zv&&de.resume&&_n.hasContinue()?De("toki-continue","Continue",()=>_n.offerContinue()):null,O(),De("toki-title","Title",B)])])}else if(U==="settings")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),E("Volume",0,1,.05,t.volume,he=>{t.volume=he,C.gain.value=he}),E("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),M("Invert look up and down",t.invertY,he=>{t.invertY=he}),Ye("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,w.shadowMap.enabled=he!=="low",D=1,R=!1,P=0,L(),s()}),M("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Ce("div",{class:"toki-row"},[De("toki-back","Back",()=>re(ht),!0)])]);else{const he=[["Move",qv[0][1],"Left stick"],["Look",qv[1][1],"Right stick"],...Ke.map(Y=>[n.actions[Y],$v[Y].keyboard,$v[Y].controller]),["Pause","Esc or P","Start"]];J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},he.map(([Y,Se,Be])=>Ce("tr",{},[Ce("th",{text:Y}),Ce("td",{text:Se}),Ce("td",{text:Be})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[De("toki-back","Back",()=>re(ht),!0)])])}A.replaceChildren(J),A.scrollTop=0,St(J.querySelector(".toki-primary"))}const ne=()=>{var he;const U=e.clientWidth||1,J=e.clientHeight||1;L(),w.setSize(U,J,!1),de.camera.aspect=U/J,de.camera.updateProjectionMatrix(),c.width=U,c.height=J,q=null,fe=!0,(he=de.resize)==null||he.call(de,U,J)};new ResizeObserver(ne).observe(e),ne();const pe=new I,ye=new I;let se=Wu;const K=()=>{const U=de.scene,J={...Wu,environment:U.environment!==null,fog:U.fog!==null,post:typeof de.render=="function"};return U.traverseVisible(he=>{if(he instanceof Ul){J.lights+=1,he.castShadow&&(J.shadowLights+=1);return}if(!(he instanceof Xe))return;J.meshes+=1,he.castShadow&&(J.casters+=1);const Y=Array.isArray(he.material)?he.material[0]:he.material;Y&&(Y instanceof vt?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),(J.environment||Y.envMap)&&(J.reflecting+=1)):Y instanceof JE||Y instanceof ZE||Y instanceof tv?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),!(Y instanceof tv)&&Y.envMap&&(J.reflecting+=1)):Y instanceof _i?J.unlit+=1:J.custom+=1)}),J},ge=[];let N=performance.now(),oe=0,ie=0;const Ae=U=>{var Mt;const J=(U-N)/1e3;N=U;const he=Math.min(Math.max(J,0),1/20);if(ie+=1,fe){fe=!1;const Rt=W.layout();for(const Ht of Pe)Ht(Rt)}ae==="playing"?(Fe.beginFrame(he),de.update(he,Fe),qe+=1,Oe+=he):(ae==="title"||ae==="ended")&&((Mt=de.idle)==null||Mt.call(de,he)),w.info.reset(),de.render?de.render(w):w.render(de.scene,de.camera);const Y=J>.25;ae!=="paused"&&!Y&&(ge.push(J),ge.length>90&&ge.shift());const Se=ge.reduce((Rt,Ht)=>Rt+Ht,0)/Math.max(1,ge.length),Be=Se>0?1/Se:0;if(ie%6===0&&G.state==="running"){F.getFloatTimeDomainData($);let Rt=0;for(let Ht=0;Ht<$.length;Ht+=1)Rt+=$[Ht]*$[Ht];H=Math.max(H,Math.sqrt(Rt/$.length))}if(Y)oe=0;else if(ae!=="paused"&&ge.length>=45&&!R){if(P>0)Be<P*1.1&&(R=!0,D=1,L(),ge.length=0),P=0,oe=0;else if(oe=Be<50?oe+J:0,oe>1.5&&D>.5){const Rt=D===1;Rt&&(P=Be),D=Math.max(.5,D*(Rt?.7:.85)),L(),oe=0,ge.length=0}}(ie===2||ie%60===0)&&(se=K());const we=de.snapshot();de.camera.getWorldPosition(ye),de.camera.getWorldDirection(pe);const nt={phase:ae,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:qe,runSeconds:Oe,fps:Be,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:se,audioPeak:H,camera:[ye.x,ye.y,ye.z],yaw:Math.atan2(pe.x,pe.z),pitch:Math.asin(Math.max(-1,Math.min(1,pe.y))),device:Fe.device};_n.report(nt),ie===2&&_n.ready(),window.requestAnimationFrame(Ae)};re("title"),window.requestAnimationFrame(Ae)}function MC(){const n=Fa.useRef(null),e=Fa.useRef(!1);return Fa.useEffect(()=>{e.current||!n.current||(e.current=!0,SC(fC,n.current))},[]),l_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}fy(document.getElementById("root")).render(l_.jsx(MC,{}));
