(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var t_={exports:{}},Qc={},n_={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dl=Symbol.for("react.element"),EM=Symbol.for("react.portal"),TM=Symbol.for("react.fragment"),AM=Symbol.for("react.strict_mode"),bM=Symbol.for("react.profiler"),RM=Symbol.for("react.provider"),CM=Symbol.for("react.context"),PM=Symbol.for("react.forward_ref"),LM=Symbol.for("react.suspense"),IM=Symbol.for("react.memo"),NM=Symbol.for("react.lazy"),h0=Symbol.iterator;function DM(n){return n===null||typeof n!="object"?null:(n=h0&&n[h0]||n["@@iterator"],typeof n=="function"?n:null)}var i_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},r_=Object.assign,s_={};function ea(n,e,t){this.props=n,this.context=e,this.refs=s_,this.updater=t||i_}ea.prototype.isReactComponent={};ea.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ea.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function o_(){}o_.prototype=ea.prototype;function bp(n,e,t){this.props=n,this.context=e,this.refs=s_,this.updater=t||i_}var Rp=bp.prototype=new o_;Rp.constructor=bp;r_(Rp,ea.prototype);Rp.isPureReactComponent=!0;var f0=Array.isArray,a_=Object.prototype.hasOwnProperty,Cp={current:null},l_={key:!0,ref:!0,__self:!0,__source:!0};function u_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)a_.call(e,i)&&!l_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Dl,type:n,key:s,ref:o,props:r,_owner:Cp.current}}function UM(n,e){return{$$typeof:Dl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Pp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Dl}function FM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var d0=/\/+/g;function Sh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?FM(""+n.key):e.toString(36)}function Xu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Dl:case EM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Sh(o,0):i,f0(r)?(t="",n!=null&&(t=n.replace(d0,"$&/")+"/"),Xu(r,e,t,"",function(u){return u})):r!=null&&(Pp(r)&&(r=UM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(d0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",f0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Sh(s,a);o+=Xu(s,e,t,l,r)}else if(l=DM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Sh(s,a++),o+=Xu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Hl(n,e,t){if(n==null)return n;var i=[],r=0;return Xu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function OM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Bn={current:null},Yu={transition:null},kM={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:Yu,ReactCurrentOwner:Cp};function c_(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:Hl,forEach:function(n,e,t){Hl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Hl(n,function(){e++}),e},toArray:function(n){return Hl(n,function(e){return e})||[]},only:function(n){if(!Pp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};st.Component=ea;st.Fragment=TM;st.Profiler=bM;st.PureComponent=bp;st.StrictMode=AM;st.Suspense=LM;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kM;st.act=c_;st.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=r_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Cp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)a_.call(e,l)&&!l_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Dl,type:n.type,key:r,ref:s,props:i,_owner:o}};st.createContext=function(n){return n={$$typeof:CM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:RM,_context:n},n.Consumer=n};st.createElement=u_;st.createFactory=function(n){var e=u_.bind(null,n);return e.type=n,e};st.createRef=function(){return{current:null}};st.forwardRef=function(n){return{$$typeof:PM,render:n}};st.isValidElement=Pp;st.lazy=function(n){return{$$typeof:NM,_payload:{_status:-1,_result:n},_init:OM}};st.memo=function(n,e){return{$$typeof:IM,type:n,compare:e===void 0?null:e}};st.startTransition=function(n){var e=Yu.transition;Yu.transition={};try{n()}finally{Yu.transition=e}};st.unstable_act=c_;st.useCallback=function(n,e){return Bn.current.useCallback(n,e)};st.useContext=function(n){return Bn.current.useContext(n)};st.useDebugValue=function(){};st.useDeferredValue=function(n){return Bn.current.useDeferredValue(n)};st.useEffect=function(n,e){return Bn.current.useEffect(n,e)};st.useId=function(){return Bn.current.useId()};st.useImperativeHandle=function(n,e,t){return Bn.current.useImperativeHandle(n,e,t)};st.useInsertionEffect=function(n,e){return Bn.current.useInsertionEffect(n,e)};st.useLayoutEffect=function(n,e){return Bn.current.useLayoutEffect(n,e)};st.useMemo=function(n,e){return Bn.current.useMemo(n,e)};st.useReducer=function(n,e,t){return Bn.current.useReducer(n,e,t)};st.useRef=function(n){return Bn.current.useRef(n)};st.useState=function(n){return Bn.current.useState(n)};st.useSyncExternalStore=function(n,e,t){return Bn.current.useSyncExternalStore(n,e,t)};st.useTransition=function(){return Bn.current.useTransition()};st.version="18.3.1";n_.exports=st;var za=n_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var BM=za,zM=Symbol.for("react.element"),GM=Symbol.for("react.fragment"),HM=Object.prototype.hasOwnProperty,VM=BM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,WM={key:!0,ref:!0,__self:!0,__source:!0};function h_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)HM.call(e,i)&&!WM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:zM,type:n,key:s,ref:o,props:r,_owner:VM.current}}Qc.Fragment=GM;Qc.jsx=h_;Qc.jsxs=h_;t_.exports=Qc;var f_=t_.exports;const qu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},XM="arcade-sdk",YM="arcade-host",d_=2,Df=/^[a-z][a-z0-9-]{1,23}$/,p_=4096;let $u={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:qu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},p0=!1,Uf=new Set,Ff="",Of=null,Ga=!1,kf=null,Pa=!1,Ku="",La=null;function Ss(n){window.parent!==window&&window.parent.postMessage({ns:XM,v:d_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==YM||e.v!==d_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Uf=new Set(e.owned.filter(t=>typeof t=="string"&&Df.test(t))),typeof e.saved=="string"&&e.saved.length<=p_&&(Ff=e.saved),Pa=e.store===!0,Ku=typeof e.coin=="string"&&Df.test(e.coin)?e.coin:"",La==null||La(),La=null):e.type==="continue"&&Ga&&Of?(Ga=!1,Of()):e.type==="pause"&&kf&&kf())});function qM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);La=()=>{window.clearTimeout(t),e()},Ss({type:"hello"})})}const Mn={ready(){p0||(p0=!0,Ss({type:"ready"}))},gameplayStart(){Ga=!1,Ss({type:"gameplayStart"})},gameOver(n,e){Ga=!e,Ss({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){$u=n},owns(n){return Uf.has(n)},setOwnedForPreview(n){Uf=new Set(n.filter(e=>Df.test(e)))},onContinue(n){Of=n},onPause(n){kf=n},hasStore(){return Pa},hasContinue(){return Pa&&Ku!==""},openStore(){Pa&&Ss({type:"store"})},offerContinue(){Pa&&Ku&&Ga&&Ss({type:"store",item:Ku})},loadSaved(){return Ff},save(n){n.length>p_||(Ff=n,Ss({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...$u,stats:{...$u.stats},camera:[...$u.camera]}),writable:!1,configurable:!1});var m_={exports:{}},ci={},g_={exports:{}},v_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(V,O){var Y=V.length;V.push(O);e:for(;0<Y;){var Q=Y-1>>>1,X=V[Q];if(0<r(X,O))V[Q]=O,V[Y]=X,Y=Q;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var O=V[0],Y=V.pop();if(Y!==O){V[0]=Y;e:for(var Q=0,X=V.length,te=X>>>1;Q<te;){var k=2*(Q+1)-1,ie=V[k],ue=k+1,ve=V[ue];if(0>r(ie,Y))ue<X&&0>r(ve,ie)?(V[Q]=ve,V[ue]=Y,Q=ue):(V[Q]=ie,V[k]=Y,Q=k);else if(ue<X&&0>r(ve,Y))V[Q]=ve,V[ue]=Y,Q=ue;else break e}}return O}function r(V,O){var Y=V.sortIndex-O.sortIndex;return Y!==0?Y:V.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,m=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(V){for(var O=t(u);O!==null;){if(O.callback===null)i(u);else if(O.startTime<=V)i(u),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(u)}}function S(V){if(x=!1,y(V),!m)if(t(l)!==null)m=!0,ee(A);else{var O=t(u);O!==null&&W(S,O.startTime-V)}}function A(V,O){m=!1,x&&(x=!1,d(w),w=-1),p=!0;var Y=f;try{for(y(O),h=t(l);h!==null&&(!(h.expirationTime>O)||V&&!U());){var Q=h.callback;if(typeof Q=="function"){h.callback=null,f=h.priorityLevel;var X=Q(h.expirationTime<=O);O=n.unstable_now(),typeof X=="function"?h.callback=X:h===t(l)&&i(l),y(O)}else i(l);h=t(l)}if(h!==null)var te=!0;else{var k=t(u);k!==null&&W(S,k.startTime-O),te=!1}return te}finally{h=null,f=Y,p=!1}}var E=!1,_=null,w=-1,D=5,R=-1;function U(){return!(n.unstable_now()-R<D)}function H(){if(_!==null){var V=n.unstable_now();R=V;var O=!0;try{O=_(!0,V)}finally{O?$():(E=!1,_=null)}}else E=!1}var $;if(typeof g=="function")$=function(){g(H)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,G=N.port2;N.port1.onmessage=H,$=function(){G.postMessage(null)}}else $=function(){v(H,0)};function ee(V){_=V,E||(E=!0,$())}function W(V,O){w=v(function(){V(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,ee(A))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(V){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var Y=f;f=O;try{return V()}finally{f=Y}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,O){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Y=f;f=V;try{return O()}finally{f=Y}},n.unstable_scheduleCallback=function(V,O,Y){var Q=n.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?Q+Y:Q):Y=Q,V){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=Y+X,V={id:c++,callback:O,priorityLevel:V,startTime:Y,expirationTime:X,sortIndex:-1},Y>Q?(V.sortIndex=Y,e(u,V),t(l)===null&&V===t(u)&&(x?(d(w),w=-1):x=!0,W(S,Y-Q))):(V.sortIndex=X,e(l,V),m||p||(m=!0,ee(A))),V},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(V){var O=f;return function(){var Y=f;f=O;try{return V.apply(this,arguments)}finally{f=Y}}}})(v_);g_.exports=v_;var $M=g_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var KM=za,ui=$M;function Ae(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var __=new Set,il={};function Vs(n,e){ko(n,e),ko(n+"Capture",e)}function ko(n,e){for(il[n]=e,n=0;n<e.length;n++)__.add(e[n])}var Rr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bf=Object.prototype.hasOwnProperty,ZM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m0={},g0={};function JM(n){return Bf.call(g0,n)?!0:Bf.call(m0,n)?!1:ZM.test(n)?g0[n]=!0:(m0[n]=!0,!1)}function QM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function jM(n,e,t,i){if(e===null||typeof e>"u"||QM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function zn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_n[n]=new zn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];_n[e]=new zn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){_n[n]=new zn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_n[n]=new zn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_n[n]=new zn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){_n[n]=new zn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){_n[n]=new zn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){_n[n]=new zn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){_n[n]=new zn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Lp=/[\-:]([a-z])/g;function Ip(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Lp,Ip);_n[e]=new zn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Lp,Ip);_n[e]=new zn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Lp,Ip);_n[e]=new zn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){_n[n]=new zn(n,1,!1,n.toLowerCase(),null,!1,!1)});_n.xlinkHref=new zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){_n[n]=new zn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Np(n,e,t,i){var r=_n.hasOwnProperty(e)?_n[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(jM(e,t,r,i)&&(t=null),i||r===null?JM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Ir=KM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vl=Symbol.for("react.element"),go=Symbol.for("react.portal"),vo=Symbol.for("react.fragment"),Dp=Symbol.for("react.strict_mode"),zf=Symbol.for("react.profiler"),x_=Symbol.for("react.provider"),y_=Symbol.for("react.context"),Up=Symbol.for("react.forward_ref"),Gf=Symbol.for("react.suspense"),Hf=Symbol.for("react.suspense_list"),Fp=Symbol.for("react.memo"),Hr=Symbol.for("react.lazy"),M_=Symbol.for("react.offscreen"),v0=Symbol.iterator;function aa(n){return n===null||typeof n!="object"?null:(n=v0&&n[v0]||n["@@iterator"],typeof n=="function"?n:null)}var Ft=Object.assign,wh;function Ia(n){if(wh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);wh=e&&e[1]||""}return`
`+wh+n}var Eh=!1;function Th(n,e){if(!n||Eh)return"";Eh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Eh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ia(n):""}function eS(n){switch(n.tag){case 5:return Ia(n.type);case 16:return Ia("Lazy");case 13:return Ia("Suspense");case 19:return Ia("SuspenseList");case 0:case 2:case 15:return n=Th(n.type,!1),n;case 11:return n=Th(n.type.render,!1),n;case 1:return n=Th(n.type,!0),n;default:return""}}function Vf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case vo:return"Fragment";case go:return"Portal";case zf:return"Profiler";case Dp:return"StrictMode";case Gf:return"Suspense";case Hf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case y_:return(n.displayName||"Context")+".Consumer";case x_:return(n._context.displayName||"Context")+".Provider";case Up:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Fp:return e=n.displayName||null,e!==null?e:Vf(n.type)||"Memo";case Hr:e=n._payload,n=n._init;try{return Vf(n(e))}catch{}}return null}function tS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Vf(e);case 8:return e===Dp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function us(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function S_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function nS(n){var e=S_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Wl(n){n._valueTracker||(n._valueTracker=nS(n))}function w_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=S_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function gc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Wf(n,e){var t=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function _0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=us(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function E_(n,e){e=e.checked,e!=null&&Np(n,"checked",e,!1)}function Xf(n,e){E_(n,e);var t=us(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Yf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Yf(n,e.type,us(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function x0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Yf(n,e,t){(e!=="number"||gc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Na=Array.isArray;function Co(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+us(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function qf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ae(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function y0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Ae(92));if(Na(t)){if(1<t.length)throw Error(Ae(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:us(t)}}function T_(n,e){var t=us(e.value),i=us(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function M0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function A_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $f(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?A_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Xl,b_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Xl=Xl||document.createElement("div"),Xl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Xl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function rl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ha={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},iS=["Webkit","ms","Moz","O"];Object.keys(Ha).forEach(function(n){iS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ha[e]=Ha[n]})});function R_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ha.hasOwnProperty(n)&&Ha[n]?(""+e).trim():e+"px"}function C_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=R_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var rS=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Kf(n,e){if(e){if(rS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ae(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ae(62))}}function Zf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jf=null;function Op(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Qf=null,Po=null,Lo=null;function S0(n){if(n=Ol(n)){if(typeof Qf!="function")throw Error(Ae(280));var e=n.stateNode;e&&(e=ih(e),Qf(n.stateNode,n.type,e))}}function P_(n){Po?Lo?Lo.push(n):Lo=[n]:Po=n}function L_(){if(Po){var n=Po,e=Lo;if(Lo=Po=null,S0(n),e)for(n=0;n<e.length;n++)S0(e[n])}}function I_(n,e){return n(e)}function N_(){}var Ah=!1;function D_(n,e,t){if(Ah)return n(e,t);Ah=!0;try{return I_(n,e,t)}finally{Ah=!1,(Po!==null||Lo!==null)&&(N_(),L_())}}function sl(n,e){var t=n.stateNode;if(t===null)return null;var i=ih(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Ae(231,e,typeof t));return t}var jf=!1;if(Rr)try{var la={};Object.defineProperty(la,"passive",{get:function(){jf=!0}}),window.addEventListener("test",la,la),window.removeEventListener("test",la,la)}catch{jf=!1}function sS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Va=!1,vc=null,_c=!1,ed=null,oS={onError:function(n){Va=!0,vc=n}};function aS(n,e,t,i,r,s,o,a,l){Va=!1,vc=null,sS.apply(oS,arguments)}function lS(n,e,t,i,r,s,o,a,l){if(aS.apply(this,arguments),Va){if(Va){var u=vc;Va=!1,vc=null}else throw Error(Ae(198));_c||(_c=!0,ed=u)}}function Ws(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function U_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function w0(n){if(Ws(n)!==n)throw Error(Ae(188))}function uS(n){var e=n.alternate;if(!e){if(e=Ws(n),e===null)throw Error(Ae(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return w0(r),n;if(s===i)return w0(r),e;s=s.sibling}throw Error(Ae(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Ae(189))}}if(t.alternate!==i)throw Error(Ae(190))}if(t.tag!==3)throw Error(Ae(188));return t.stateNode.current===t?n:e}function F_(n){return n=uS(n),n!==null?O_(n):null}function O_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=O_(n);if(e!==null)return e;n=n.sibling}return null}var k_=ui.unstable_scheduleCallback,E0=ui.unstable_cancelCallback,cS=ui.unstable_shouldYield,hS=ui.unstable_requestPaint,Gt=ui.unstable_now,fS=ui.unstable_getCurrentPriorityLevel,kp=ui.unstable_ImmediatePriority,B_=ui.unstable_UserBlockingPriority,xc=ui.unstable_NormalPriority,dS=ui.unstable_LowPriority,z_=ui.unstable_IdlePriority,jc=null,er=null;function pS(n){if(er&&typeof er.onCommitFiberRoot=="function")try{er.onCommitFiberRoot(jc,n,void 0,(n.current.flags&128)===128)}catch{}}var ki=Math.clz32?Math.clz32:vS,mS=Math.log,gS=Math.LN2;function vS(n){return n>>>=0,n===0?32:31-(mS(n)/gS|0)|0}var Yl=64,ql=4194304;function Da(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function yc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Da(a):(s&=o,s!==0&&(i=Da(s)))}else o=t&~r,o!==0?i=Da(o):s!==0&&(i=Da(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-ki(e),r=1<<t,i|=n[t],e&=~r;return i}function _S(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-ki(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=_S(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function td(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function G_(){var n=Yl;return Yl<<=1,!(Yl&4194240)&&(Yl=64),n}function bh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ul(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-ki(e),n[e]=t}function yS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-ki(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Bp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-ki(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var _t=0;function H_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var V_,zp,W_,X_,Y_,nd=!1,$l=[],es=null,ts=null,ns=null,ol=new Map,al=new Map,Yr=[],MS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function T0(n,e){switch(n){case"focusin":case"focusout":es=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":ol.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":al.delete(e.pointerId)}}function ua(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ol(e),e!==null&&zp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function SS(n,e,t,i,r){switch(e){case"focusin":return es=ua(es,n,e,t,i,r),!0;case"dragenter":return ts=ua(ts,n,e,t,i,r),!0;case"mouseover":return ns=ua(ns,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ol.set(s,ua(ol.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,al.set(s,ua(al.get(s)||null,n,e,t,i,r)),!0}return!1}function q_(n){var e=As(n.target);if(e!==null){var t=Ws(e);if(t!==null){if(e=t.tag,e===13){if(e=U_(t),e!==null){n.blockedOn=e,Y_(n.priority,function(){W_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Zu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=id(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Jf=i,t.target.dispatchEvent(i),Jf=null}else return e=Ol(t),e!==null&&zp(e),n.blockedOn=t,!1;e.shift()}return!0}function A0(n,e,t){Zu(n)&&t.delete(e)}function wS(){nd=!1,es!==null&&Zu(es)&&(es=null),ts!==null&&Zu(ts)&&(ts=null),ns!==null&&Zu(ns)&&(ns=null),ol.forEach(A0),al.forEach(A0)}function ca(n,e){n.blockedOn===e&&(n.blockedOn=null,nd||(nd=!0,ui.unstable_scheduleCallback(ui.unstable_NormalPriority,wS)))}function ll(n){function e(r){return ca(r,n)}if(0<$l.length){ca($l[0],n);for(var t=1;t<$l.length;t++){var i=$l[t];i.blockedOn===n&&(i.blockedOn=null)}}for(es!==null&&ca(es,n),ts!==null&&ca(ts,n),ns!==null&&ca(ns,n),ol.forEach(e),al.forEach(e),t=0;t<Yr.length;t++)i=Yr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Yr.length&&(t=Yr[0],t.blockedOn===null);)q_(t),t.blockedOn===null&&Yr.shift()}var Io=Ir.ReactCurrentBatchConfig,Mc=!0;function ES(n,e,t,i){var r=_t,s=Io.transition;Io.transition=null;try{_t=1,Gp(n,e,t,i)}finally{_t=r,Io.transition=s}}function TS(n,e,t,i){var r=_t,s=Io.transition;Io.transition=null;try{_t=4,Gp(n,e,t,i)}finally{_t=r,Io.transition=s}}function Gp(n,e,t,i){if(Mc){var r=id(n,e,t,i);if(r===null)Oh(n,e,i,Sc,t),T0(n,i);else if(SS(r,n,e,t,i))i.stopPropagation();else if(T0(n,i),e&4&&-1<MS.indexOf(n)){for(;r!==null;){var s=Ol(r);if(s!==null&&V_(s),s=id(n,e,t,i),s===null&&Oh(n,e,i,Sc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Oh(n,e,i,null,t)}}var Sc=null;function id(n,e,t,i){if(Sc=null,n=Op(i),n=As(n),n!==null)if(e=Ws(n),e===null)n=null;else if(t=e.tag,t===13){if(n=U_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Sc=n,null}function $_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(fS()){case kp:return 1;case B_:return 4;case xc:case dS:return 16;case z_:return 536870912;default:return 16}default:return 16}}var Kr=null,Hp=null,Ju=null;function K_(){if(Ju)return Ju;var n,e=Hp,t=e.length,i,r="value"in Kr?Kr.value:Kr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Ju=r.slice(n,1<i?1-i:void 0)}function Qu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Kl(){return!0}function b0(){return!1}function hi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Kl:b0,this.isPropagationStopped=b0,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Kl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Kl)},persist:function(){},isPersistent:Kl}),e}var ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vp=hi(ta),Fl=Ft({},ta,{view:0,detail:0}),AS=hi(Fl),Rh,Ch,ha,eh=Ft({},Fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ha&&(ha&&n.type==="mousemove"?(Rh=n.screenX-ha.screenX,Ch=n.screenY-ha.screenY):Ch=Rh=0,ha=n),Rh)},movementY:function(n){return"movementY"in n?n.movementY:Ch}}),R0=hi(eh),bS=Ft({},eh,{dataTransfer:0}),RS=hi(bS),CS=Ft({},Fl,{relatedTarget:0}),Ph=hi(CS),PS=Ft({},ta,{animationName:0,elapsedTime:0,pseudoElement:0}),LS=hi(PS),IS=Ft({},ta,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),NS=hi(IS),DS=Ft({},ta,{data:0}),C0=hi(DS),US={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},FS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},OS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=OS[n])?!!e[n]:!1}function Wp(){return kS}var BS=Ft({},Fl,{key:function(n){if(n.key){var e=US[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Qu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?FS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wp,charCode:function(n){return n.type==="keypress"?Qu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Qu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),zS=hi(BS),GS=Ft({},eh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),P0=hi(GS),HS=Ft({},Fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wp}),VS=hi(HS),WS=Ft({},ta,{propertyName:0,elapsedTime:0,pseudoElement:0}),XS=hi(WS),YS=Ft({},eh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),qS=hi(YS),$S=[9,13,27,32],Xp=Rr&&"CompositionEvent"in window,Wa=null;Rr&&"documentMode"in document&&(Wa=document.documentMode);var KS=Rr&&"TextEvent"in window&&!Wa,Z_=Rr&&(!Xp||Wa&&8<Wa&&11>=Wa),L0=" ",I0=!1;function J_(n,e){switch(n){case"keyup":return $S.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Q_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var _o=!1;function ZS(n,e){switch(n){case"compositionend":return Q_(e);case"keypress":return e.which!==32?null:(I0=!0,L0);case"textInput":return n=e.data,n===L0&&I0?null:n;default:return null}}function JS(n,e){if(_o)return n==="compositionend"||!Xp&&J_(n,e)?(n=K_(),Ju=Hp=Kr=null,_o=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Z_&&e.locale!=="ko"?null:e.data;default:return null}}var QS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function N0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!QS[n.type]:e==="textarea"}function j_(n,e,t,i){P_(i),e=wc(e,"onChange"),0<e.length&&(t=new Vp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Xa=null,ul=null;function jS(n){cx(n,0)}function th(n){var e=Mo(n);if(w_(e))return n}function e1(n,e){if(n==="change")return e}var ex=!1;if(Rr){var Lh;if(Rr){var Ih="oninput"in document;if(!Ih){var D0=document.createElement("div");D0.setAttribute("oninput","return;"),Ih=typeof D0.oninput=="function"}Lh=Ih}else Lh=!1;ex=Lh&&(!document.documentMode||9<document.documentMode)}function U0(){Xa&&(Xa.detachEvent("onpropertychange",tx),ul=Xa=null)}function tx(n){if(n.propertyName==="value"&&th(ul)){var e=[];j_(e,ul,n,Op(n)),D_(jS,e)}}function t1(n,e,t){n==="focusin"?(U0(),Xa=e,ul=t,Xa.attachEvent("onpropertychange",tx)):n==="focusout"&&U0()}function n1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return th(ul)}function i1(n,e){if(n==="click")return th(e)}function r1(n,e){if(n==="input"||n==="change")return th(e)}function s1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var zi=typeof Object.is=="function"?Object.is:s1;function cl(n,e){if(zi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Bf.call(e,r)||!zi(n[r],e[r]))return!1}return!0}function F0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function O0(n,e){var t=F0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=F0(t)}}function nx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?nx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function ix(){for(var n=window,e=gc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=gc(n.document)}return e}function Yp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function o1(n){var e=ix(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&nx(t.ownerDocument.documentElement,t)){if(i!==null&&Yp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=O0(t,s);var o=O0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var a1=Rr&&"documentMode"in document&&11>=document.documentMode,xo=null,rd=null,Ya=null,sd=!1;function k0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;sd||xo==null||xo!==gc(i)||(i=xo,"selectionStart"in i&&Yp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ya&&cl(Ya,i)||(Ya=i,i=wc(rd,"onSelect"),0<i.length&&(e=new Vp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=xo)))}function Zl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var yo={animationend:Zl("Animation","AnimationEnd"),animationiteration:Zl("Animation","AnimationIteration"),animationstart:Zl("Animation","AnimationStart"),transitionend:Zl("Transition","TransitionEnd")},Nh={},rx={};Rr&&(rx=document.createElement("div").style,"AnimationEvent"in window||(delete yo.animationend.animation,delete yo.animationiteration.animation,delete yo.animationstart.animation),"TransitionEvent"in window||delete yo.transitionend.transition);function nh(n){if(Nh[n])return Nh[n];if(!yo[n])return n;var e=yo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in rx)return Nh[n]=e[t];return n}var sx=nh("animationend"),ox=nh("animationiteration"),ax=nh("animationstart"),lx=nh("transitionend"),ux=new Map,B0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fs(n,e){ux.set(n,e),Vs(e,[n])}for(var Dh=0;Dh<B0.length;Dh++){var Uh=B0[Dh],l1=Uh.toLowerCase(),u1=Uh[0].toUpperCase()+Uh.slice(1);fs(l1,"on"+u1)}fs(sx,"onAnimationEnd");fs(ox,"onAnimationIteration");fs(ax,"onAnimationStart");fs("dblclick","onDoubleClick");fs("focusin","onFocus");fs("focusout","onBlur");fs(lx,"onTransitionEnd");ko("onMouseEnter",["mouseout","mouseover"]);ko("onMouseLeave",["mouseout","mouseover"]);ko("onPointerEnter",["pointerout","pointerover"]);ko("onPointerLeave",["pointerout","pointerover"]);Vs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Vs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Vs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Vs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Vs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Vs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function z0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,lS(i,e,void 0,n),n.currentTarget=null}function cx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;z0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;z0(r,a,u),s=l}}}if(_c)throw n=ed,_c=!1,ed=null,n}function At(n,e){var t=e[cd];t===void 0&&(t=e[cd]=new Set);var i=n+"__bubble";t.has(i)||(hx(e,n,2,!1),t.add(i))}function Fh(n,e,t){var i=0;e&&(i|=4),hx(t,n,i,e)}var Jl="_reactListening"+Math.random().toString(36).slice(2);function hl(n){if(!n[Jl]){n[Jl]=!0,__.forEach(function(t){t!=="selectionchange"&&(c1.has(t)||Fh(t,!1,n),Fh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Jl]||(e[Jl]=!0,Fh("selectionchange",!1,e))}}function hx(n,e,t,i){switch($_(e)){case 1:var r=ES;break;case 4:r=TS;break;default:r=Gp}t=r.bind(null,e,t,n),r=void 0,!jf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Oh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=As(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}D_(function(){var u=s,c=Op(t),h=[];e:{var f=ux.get(n);if(f!==void 0){var p=Vp,m=n;switch(n){case"keypress":if(Qu(t)===0)break e;case"keydown":case"keyup":p=zS;break;case"focusin":m="focus",p=Ph;break;case"focusout":m="blur",p=Ph;break;case"beforeblur":case"afterblur":p=Ph;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=R0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=RS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=VS;break;case sx:case ox:case ax:p=LS;break;case lx:p=XS;break;case"scroll":p=AS;break;case"wheel":p=qS;break;case"copy":case"cut":case"paste":p=NS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=P0}var x=(e&4)!==0,v=!x&&n==="scroll",d=x?f!==null?f+"Capture":null:f;x=[];for(var g=u,y;g!==null;){y=g;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,d!==null&&(S=sl(g,d),S!=null&&x.push(fl(g,S,y)))),v)break;g=g.return}0<x.length&&(f=new p(f,m,null,t,c),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Jf&&(m=t.relatedTarget||t.fromElement)&&(As(m)||m[Cr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?As(m):null,m!==null&&(v=Ws(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(x=R0,S="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(x=P0,S="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?f:Mo(p),y=m==null?f:Mo(m),f=new x(S,g+"leave",p,t,c),f.target=v,f.relatedTarget=y,S=null,As(c)===u&&(x=new x(d,g+"enter",m,t,c),x.target=y,x.relatedTarget=v,S=x),v=S,p&&m)t:{for(x=p,d=m,g=0,y=x;y;y=Ys(y))g++;for(y=0,S=d;S;S=Ys(S))y++;for(;0<g-y;)x=Ys(x),g--;for(;0<y-g;)d=Ys(d),y--;for(;g--;){if(x===d||d!==null&&x===d.alternate)break t;x=Ys(x),d=Ys(d)}x=null}else x=null;p!==null&&G0(h,f,p,x,!1),m!==null&&v!==null&&G0(h,v,m,x,!0)}}e:{if(f=u?Mo(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var A=e1;else if(N0(f))if(ex)A=r1;else{A=n1;var E=t1}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(A=i1);if(A&&(A=A(n,u))){j_(h,A,t,c);break e}E&&E(n,f,u),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&Yf(f,"number",f.value)}switch(E=u?Mo(u):window,n){case"focusin":(N0(E)||E.contentEditable==="true")&&(xo=E,rd=u,Ya=null);break;case"focusout":Ya=rd=xo=null;break;case"mousedown":sd=!0;break;case"contextmenu":case"mouseup":case"dragend":sd=!1,k0(h,t,c);break;case"selectionchange":if(a1)break;case"keydown":case"keyup":k0(h,t,c)}var _;if(Xp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else _o?J_(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(Z_&&t.locale!=="ko"&&(_o||w!=="onCompositionStart"?w==="onCompositionEnd"&&_o&&(_=K_()):(Kr=c,Hp="value"in Kr?Kr.value:Kr.textContent,_o=!0)),E=wc(u,w),0<E.length&&(w=new C0(w,n,null,t,c),h.push({event:w,listeners:E}),_?w.data=_:(_=Q_(t),_!==null&&(w.data=_)))),(_=KS?ZS(n,t):JS(n,t))&&(u=wc(u,"onBeforeInput"),0<u.length&&(c=new C0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}cx(h,e)})}function fl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function wc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=sl(n,t),s!=null&&i.unshift(fl(n,s,r)),s=sl(n,e),s!=null&&i.push(fl(n,s,r))),n=n.return}return i}function Ys(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function G0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=sl(t,s),l!=null&&o.unshift(fl(t,l,a))):r||(l=sl(t,s),l!=null&&o.push(fl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var h1=/\r\n?/g,f1=/\u0000|\uFFFD/g;function H0(n){return(typeof n=="string"?n:""+n).replace(h1,`
`).replace(f1,"")}function Ql(n,e,t){if(e=H0(e),H0(n)!==e&&t)throw Error(Ae(425))}function Ec(){}var od=null,ad=null;function ld(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ud=typeof setTimeout=="function"?setTimeout:void 0,d1=typeof clearTimeout=="function"?clearTimeout:void 0,V0=typeof Promise=="function"?Promise:void 0,p1=typeof queueMicrotask=="function"?queueMicrotask:typeof V0<"u"?function(n){return V0.resolve(null).then(n).catch(m1)}:ud;function m1(n){setTimeout(function(){throw n})}function kh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ll(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ll(e)}function is(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function W0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var na=Math.random().toString(36).slice(2),Ji="__reactFiber$"+na,dl="__reactProps$"+na,Cr="__reactContainer$"+na,cd="__reactEvents$"+na,g1="__reactListeners$"+na,v1="__reactHandles$"+na;function As(n){var e=n[Ji];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Cr]||t[Ji]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=W0(n);n!==null;){if(t=n[Ji])return t;n=W0(n)}return e}n=t,t=n.parentNode}return null}function Ol(n){return n=n[Ji]||n[Cr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Mo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Ae(33))}function ih(n){return n[dl]||null}var hd=[],So=-1;function ds(n){return{current:n}}function bt(n){0>So||(n.current=hd[So],hd[So]=null,So--)}function Et(n,e){So++,hd[So]=n.current,n.current=e}var cs={},Rn=ds(cs),Yn=ds(!1),Us=cs;function Bo(n,e){var t=n.type.contextTypes;if(!t)return cs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function qn(n){return n=n.childContextTypes,n!=null}function Tc(){bt(Yn),bt(Rn)}function X0(n,e,t){if(Rn.current!==cs)throw Error(Ae(168));Et(Rn,e),Et(Yn,t)}function fx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ae(108,tS(n)||"Unknown",r));return Ft({},t,i)}function Ac(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||cs,Us=Rn.current,Et(Rn,n),Et(Yn,Yn.current),!0}function Y0(n,e,t){var i=n.stateNode;if(!i)throw Error(Ae(169));t?(n=fx(n,e,Us),i.__reactInternalMemoizedMergedChildContext=n,bt(Yn),bt(Rn),Et(Rn,n)):bt(Yn),Et(Yn,t)}var xr=null,rh=!1,Bh=!1;function dx(n){xr===null?xr=[n]:xr.push(n)}function _1(n){rh=!0,dx(n)}function ps(){if(!Bh&&xr!==null){Bh=!0;var n=0,e=_t;try{var t=xr;for(_t=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}xr=null,rh=!1}catch(r){throw xr!==null&&(xr=xr.slice(n+1)),k_(kp,ps),r}finally{_t=e,Bh=!1}}return null}var wo=[],Eo=0,bc=null,Rc=0,mi=[],gi=0,Fs=null,Sr=1,wr="";function ws(n,e){wo[Eo++]=Rc,wo[Eo++]=bc,bc=n,Rc=e}function px(n,e,t){mi[gi++]=Sr,mi[gi++]=wr,mi[gi++]=Fs,Fs=n;var i=Sr;n=wr;var r=32-ki(i)-1;i&=~(1<<r),t+=1;var s=32-ki(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Sr=1<<32-ki(e)+r|t<<r|i,wr=s+n}else Sr=1<<s|t<<r|i,wr=n}function qp(n){n.return!==null&&(ws(n,1),px(n,1,0))}function $p(n){for(;n===bc;)bc=wo[--Eo],wo[Eo]=null,Rc=wo[--Eo],wo[Eo]=null;for(;n===Fs;)Fs=mi[--gi],mi[gi]=null,wr=mi[--gi],mi[gi]=null,Sr=mi[--gi],mi[gi]=null}var li=null,ai=null,Pt=!1,Ni=null;function mx(n,e){var t=_i(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function q0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,li=n,ai=is(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,li=n,ai=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Fs!==null?{id:Sr,overflow:wr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=_i(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,li=n,ai=null,!0):!1;default:return!1}}function fd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function dd(n){if(Pt){var e=ai;if(e){var t=e;if(!q0(n,e)){if(fd(n))throw Error(Ae(418));e=is(t.nextSibling);var i=li;e&&q0(n,e)?mx(i,t):(n.flags=n.flags&-4097|2,Pt=!1,li=n)}}else{if(fd(n))throw Error(Ae(418));n.flags=n.flags&-4097|2,Pt=!1,li=n}}}function $0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;li=n}function jl(n){if(n!==li)return!1;if(!Pt)return $0(n),Pt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!ld(n.type,n.memoizedProps)),e&&(e=ai)){if(fd(n))throw gx(),Error(Ae(418));for(;e;)mx(n,e),e=is(e.nextSibling)}if($0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Ae(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ai=is(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ai=null}}else ai=li?is(n.stateNode.nextSibling):null;return!0}function gx(){for(var n=ai;n;)n=is(n.nextSibling)}function zo(){ai=li=null,Pt=!1}function Kp(n){Ni===null?Ni=[n]:Ni.push(n)}var x1=Ir.ReactCurrentBatchConfig;function fa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Ae(309));var i=t.stateNode}if(!i)throw Error(Ae(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Ae(284));if(!t._owner)throw Error(Ae(290,n))}return n}function eu(n,e){throw n=Object.prototype.toString.call(e),Error(Ae(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function K0(n){var e=n._init;return e(n._payload)}function vx(n){function e(d,g){if(n){var y=d.deletions;y===null?(d.deletions=[g],d.flags|=16):y.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=as(d,g),d.index=0,d.sibling=null,d}function s(d,g,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<g?(d.flags|=2,g):y):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,g,y,S){return g===null||g.tag!==6?(g=Yh(y,d.mode,S),g.return=d,g):(g=r(g,y),g.return=d,g)}function l(d,g,y,S){var A=y.type;return A===vo?c(d,g,y.props.children,S,y.key):g!==null&&(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Hr&&K0(A)===g.type)?(S=r(g,y.props),S.ref=fa(d,g,y),S.return=d,S):(S=sc(y.type,y.key,y.props,null,d.mode,S),S.ref=fa(d,g,y),S.return=d,S)}function u(d,g,y,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=qh(y,d.mode,S),g.return=d,g):(g=r(g,y.children||[]),g.return=d,g)}function c(d,g,y,S,A){return g===null||g.tag!==7?(g=Is(y,d.mode,S,A),g.return=d,g):(g=r(g,y),g.return=d,g)}function h(d,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Yh(""+g,d.mode,y),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Vl:return y=sc(g.type,g.key,g.props,null,d.mode,y),y.ref=fa(d,null,g),y.return=d,y;case go:return g=qh(g,d.mode,y),g.return=d,g;case Hr:var S=g._init;return h(d,S(g._payload),y)}if(Na(g)||aa(g))return g=Is(g,d.mode,y,null),g.return=d,g;eu(d,g)}return null}function f(d,g,y,S){var A=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return A!==null?null:a(d,g,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Vl:return y.key===A?l(d,g,y,S):null;case go:return y.key===A?u(d,g,y,S):null;case Hr:return A=y._init,f(d,g,A(y._payload),S)}if(Na(y)||aa(y))return A!==null?null:c(d,g,y,S,null);eu(d,y)}return null}function p(d,g,y,S,A){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(y)||null,a(g,d,""+S,A);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Vl:return d=d.get(S.key===null?y:S.key)||null,l(g,d,S,A);case go:return d=d.get(S.key===null?y:S.key)||null,u(g,d,S,A);case Hr:var E=S._init;return p(d,g,y,E(S._payload),A)}if(Na(S)||aa(S))return d=d.get(y)||null,c(g,d,S,A,null);eu(g,S)}return null}function m(d,g,y,S){for(var A=null,E=null,_=g,w=g=0,D=null;_!==null&&w<y.length;w++){_.index>w?(D=_,_=null):D=_.sibling;var R=f(d,_,y[w],S);if(R===null){_===null&&(_=D);break}n&&_&&R.alternate===null&&e(d,_),g=s(R,g,w),E===null?A=R:E.sibling=R,E=R,_=D}if(w===y.length)return t(d,_),Pt&&ws(d,w),A;if(_===null){for(;w<y.length;w++)_=h(d,y[w],S),_!==null&&(g=s(_,g,w),E===null?A=_:E.sibling=_,E=_);return Pt&&ws(d,w),A}for(_=i(d,_);w<y.length;w++)D=p(_,d,w,y[w],S),D!==null&&(n&&D.alternate!==null&&_.delete(D.key===null?w:D.key),g=s(D,g,w),E===null?A=D:E.sibling=D,E=D);return n&&_.forEach(function(U){return e(d,U)}),Pt&&ws(d,w),A}function x(d,g,y,S){var A=aa(y);if(typeof A!="function")throw Error(Ae(150));if(y=A.call(y),y==null)throw Error(Ae(151));for(var E=A=null,_=g,w=g=0,D=null,R=y.next();_!==null&&!R.done;w++,R=y.next()){_.index>w?(D=_,_=null):D=_.sibling;var U=f(d,_,R.value,S);if(U===null){_===null&&(_=D);break}n&&_&&U.alternate===null&&e(d,_),g=s(U,g,w),E===null?A=U:E.sibling=U,E=U,_=D}if(R.done)return t(d,_),Pt&&ws(d,w),A;if(_===null){for(;!R.done;w++,R=y.next())R=h(d,R.value,S),R!==null&&(g=s(R,g,w),E===null?A=R:E.sibling=R,E=R);return Pt&&ws(d,w),A}for(_=i(d,_);!R.done;w++,R=y.next())R=p(_,d,w,R.value,S),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?w:R.key),g=s(R,g,w),E===null?A=R:E.sibling=R,E=R);return n&&_.forEach(function(H){return e(d,H)}),Pt&&ws(d,w),A}function v(d,g,y,S){if(typeof y=="object"&&y!==null&&y.type===vo&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Vl:e:{for(var A=y.key,E=g;E!==null;){if(E.key===A){if(A=y.type,A===vo){if(E.tag===7){t(d,E.sibling),g=r(E,y.props.children),g.return=d,d=g;break e}}else if(E.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Hr&&K0(A)===E.type){t(d,E.sibling),g=r(E,y.props),g.ref=fa(d,E,y),g.return=d,d=g;break e}t(d,E);break}else e(d,E);E=E.sibling}y.type===vo?(g=Is(y.props.children,d.mode,S,y.key),g.return=d,d=g):(S=sc(y.type,y.key,y.props,null,d.mode,S),S.ref=fa(d,g,y),S.return=d,d=S)}return o(d);case go:e:{for(E=y.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(d,g.sibling),g=r(g,y.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=qh(y,d.mode,S),g.return=d,d=g}return o(d);case Hr:return E=y._init,v(d,g,E(y._payload),S)}if(Na(y))return m(d,g,y,S);if(aa(y))return x(d,g,y,S);eu(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,y),g.return=d,d=g):(t(d,g),g=Yh(y,d.mode,S),g.return=d,d=g),o(d)):t(d,g)}return v}var Go=vx(!0),_x=vx(!1),Cc=ds(null),Pc=null,To=null,Zp=null;function Jp(){Zp=To=Pc=null}function Qp(n){var e=Cc.current;bt(Cc),n._currentValue=e}function pd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function No(n,e){Pc=n,Zp=To=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Wn=!0),n.firstContext=null)}function Mi(n){var e=n._currentValue;if(Zp!==n)if(n={context:n,memoizedValue:e,next:null},To===null){if(Pc===null)throw Error(Ae(308));To=n,Pc.dependencies={lanes:0,firstContext:n}}else To=To.next=n;return e}var bs=null;function jp(n){bs===null?bs=[n]:bs.push(n)}function xx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,jp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Pr(n,i)}function Pr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Vr=!1;function em(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function yx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Tr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function rs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Pr(n,t)}return r=i.interleaved,r===null?(e.next=e,jp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Pr(n,t)}function ju(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Bp(n,t)}}function Z0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Lc(n,e,t,i){var r=n.updateQueue;Vr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(f=e,p=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=Ft({},h,f);break e;case 2:Vr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ks|=o,n.lanes=o,n.memoizedState=h}}function J0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Ae(191,r));r.call(i)}}}var kl={},tr=ds(kl),pl=ds(kl),ml=ds(kl);function Rs(n){if(n===kl)throw Error(Ae(174));return n}function tm(n,e){switch(Et(ml,e),Et(pl,n),Et(tr,kl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:$f(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=$f(e,n)}bt(tr),Et(tr,e)}function Ho(){bt(tr),bt(pl),bt(ml)}function Mx(n){Rs(ml.current);var e=Rs(tr.current),t=$f(e,n.type);e!==t&&(Et(pl,n),Et(tr,t))}function nm(n){pl.current===n&&(bt(tr),bt(pl))}var It=ds(0);function Ic(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var zh=[];function im(){for(var n=0;n<zh.length;n++)zh[n]._workInProgressVersionPrimary=null;zh.length=0}var ec=Ir.ReactCurrentDispatcher,Gh=Ir.ReactCurrentBatchConfig,Os=0,Ut=null,Jt=null,sn=null,Nc=!1,qa=!1,gl=0,y1=0;function Sn(){throw Error(Ae(321))}function rm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!zi(n[t],e[t]))return!1;return!0}function sm(n,e,t,i,r,s){if(Os=s,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ec.current=n===null||n.memoizedState===null?E1:T1,n=t(i,r),qa){s=0;do{if(qa=!1,gl=0,25<=s)throw Error(Ae(301));s+=1,sn=Jt=null,e.updateQueue=null,ec.current=A1,n=t(i,r)}while(qa)}if(ec.current=Dc,e=Jt!==null&&Jt.next!==null,Os=0,sn=Jt=Ut=null,Nc=!1,e)throw Error(Ae(300));return n}function om(){var n=gl!==0;return gl=0,n}function qi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ut.memoizedState=sn=n:sn=sn.next=n,sn}function Si(){if(Jt===null){var n=Ut.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var e=sn===null?Ut.memoizedState:sn.next;if(e!==null)sn=e,Jt=n;else{if(n===null)throw Error(Ae(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Ut.memoizedState=sn=n:sn=sn.next=n}return sn}function vl(n,e){return typeof e=="function"?e(n):e}function Hh(n){var e=Si(),t=e.queue;if(t===null)throw Error(Ae(311));t.lastRenderedReducer=n;var i=Jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Os&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ut.lanes|=c,ks|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,zi(i,e.memoizedState)||(Wn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ut.lanes|=s,ks|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Vh(n){var e=Si(),t=e.queue;if(t===null)throw Error(Ae(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);zi(s,e.memoizedState)||(Wn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Sx(){}function wx(n,e){var t=Ut,i=Si(),r=e(),s=!zi(i.memoizedState,r);if(s&&(i.memoizedState=r,Wn=!0),i=i.queue,am(Ax.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(t.flags|=2048,_l(9,Tx.bind(null,t,i,r,e),void 0,null),ln===null)throw Error(Ae(349));Os&30||Ex(t,e,r)}return r}function Ex(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Tx(n,e,t,i){e.value=t,e.getSnapshot=i,bx(e)&&Rx(n)}function Ax(n,e,t){return t(function(){bx(e)&&Rx(n)})}function bx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!zi(n,t)}catch{return!0}}function Rx(n){var e=Pr(n,1);e!==null&&Bi(e,n,1,-1)}function Q0(n){var e=qi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:vl,lastRenderedState:n},e.queue=n,n=n.dispatch=w1.bind(null,Ut,n),[e.memoizedState,n]}function _l(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Cx(){return Si().memoizedState}function tc(n,e,t,i){var r=qi();Ut.flags|=n,r.memoizedState=_l(1|e,t,void 0,i===void 0?null:i)}function sh(n,e,t,i){var r=Si();i=i===void 0?null:i;var s=void 0;if(Jt!==null){var o=Jt.memoizedState;if(s=o.destroy,i!==null&&rm(i,o.deps)){r.memoizedState=_l(e,t,s,i);return}}Ut.flags|=n,r.memoizedState=_l(1|e,t,s,i)}function j0(n,e){return tc(8390656,8,n,e)}function am(n,e){return sh(2048,8,n,e)}function Px(n,e){return sh(4,2,n,e)}function Lx(n,e){return sh(4,4,n,e)}function Ix(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Nx(n,e,t){return t=t!=null?t.concat([n]):null,sh(4,4,Ix.bind(null,e,n),t)}function lm(){}function Dx(n,e){var t=Si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&rm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Ux(n,e){var t=Si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&rm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Fx(n,e,t){return Os&21?(zi(t,e)||(t=G_(),Ut.lanes|=t,ks|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Wn=!0),n.memoizedState=t)}function M1(n,e){var t=_t;_t=t!==0&&4>t?t:4,n(!0);var i=Gh.transition;Gh.transition={};try{n(!1),e()}finally{_t=t,Gh.transition=i}}function Ox(){return Si().memoizedState}function S1(n,e,t){var i=os(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},kx(n))Bx(e,t);else if(t=xx(n,e,t,i),t!==null){var r=Fn();Bi(t,n,i,r),zx(t,e,i)}}function w1(n,e,t){var i=os(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(kx(n))Bx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,zi(a,o)){var l=e.interleaved;l===null?(r.next=r,jp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=xx(n,e,r,i),t!==null&&(r=Fn(),Bi(t,n,i,r),zx(t,e,i))}}function kx(n){var e=n.alternate;return n===Ut||e!==null&&e===Ut}function Bx(n,e){qa=Nc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function zx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Bp(n,t)}}var Dc={readContext:Mi,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},E1={readContext:Mi,useCallback:function(n,e){return qi().memoizedState=[n,e===void 0?null:e],n},useContext:Mi,useEffect:j0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,tc(4194308,4,Ix.bind(null,e,n),t)},useLayoutEffect:function(n,e){return tc(4194308,4,n,e)},useInsertionEffect:function(n,e){return tc(4,2,n,e)},useMemo:function(n,e){var t=qi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=qi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=S1.bind(null,Ut,n),[i.memoizedState,n]},useRef:function(n){var e=qi();return n={current:n},e.memoizedState=n},useState:Q0,useDebugValue:lm,useDeferredValue:function(n){return qi().memoizedState=n},useTransition:function(){var n=Q0(!1),e=n[0];return n=M1.bind(null,n[1]),qi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ut,r=qi();if(Pt){if(t===void 0)throw Error(Ae(407));t=t()}else{if(t=e(),ln===null)throw Error(Ae(349));Os&30||Ex(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,j0(Ax.bind(null,i,s,n),[n]),i.flags|=2048,_l(9,Tx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=qi(),e=ln.identifierPrefix;if(Pt){var t=wr,i=Sr;t=(i&~(1<<32-ki(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=gl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=y1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},T1={readContext:Mi,useCallback:Dx,useContext:Mi,useEffect:am,useImperativeHandle:Nx,useInsertionEffect:Px,useLayoutEffect:Lx,useMemo:Ux,useReducer:Hh,useRef:Cx,useState:function(){return Hh(vl)},useDebugValue:lm,useDeferredValue:function(n){var e=Si();return Fx(e,Jt.memoizedState,n)},useTransition:function(){var n=Hh(vl)[0],e=Si().memoizedState;return[n,e]},useMutableSource:Sx,useSyncExternalStore:wx,useId:Ox,unstable_isNewReconciler:!1},A1={readContext:Mi,useCallback:Dx,useContext:Mi,useEffect:am,useImperativeHandle:Nx,useInsertionEffect:Px,useLayoutEffect:Lx,useMemo:Ux,useReducer:Vh,useRef:Cx,useState:function(){return Vh(vl)},useDebugValue:lm,useDeferredValue:function(n){var e=Si();return Jt===null?e.memoizedState=n:Fx(e,Jt.memoizedState,n)},useTransition:function(){var n=Vh(vl)[0],e=Si().memoizedState;return[n,e]},useMutableSource:Sx,useSyncExternalStore:wx,useId:Ox,unstable_isNewReconciler:!1};function Li(n,e){if(n&&n.defaultProps){e=Ft({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function md(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ft({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var oh={isMounted:function(n){return(n=n._reactInternals)?Ws(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Fn(),r=os(n),s=Tr(i,r);s.payload=e,t!=null&&(s.callback=t),e=rs(n,s,r),e!==null&&(Bi(e,n,r,i),ju(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Fn(),r=os(n),s=Tr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=rs(n,s,r),e!==null&&(Bi(e,n,r,i),ju(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Fn(),i=os(n),r=Tr(t,i);r.tag=2,e!=null&&(r.callback=e),e=rs(n,r,i),e!==null&&(Bi(e,n,i,t),ju(e,n,i))}};function eg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!cl(t,i)||!cl(r,s):!0}function Gx(n,e,t){var i=!1,r=cs,s=e.contextType;return typeof s=="object"&&s!==null?s=Mi(s):(r=qn(e)?Us:Rn.current,i=e.contextTypes,s=(i=i!=null)?Bo(n,r):cs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=oh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function tg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&oh.enqueueReplaceState(e,e.state,null)}function gd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},em(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Mi(s):(s=qn(e)?Us:Rn.current,r.context=Bo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(md(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&oh.enqueueReplaceState(r,r.state,null),Lc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Vo(n,e){try{var t="",i=e;do t+=eS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Wh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function vd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var b1=typeof WeakMap=="function"?WeakMap:Map;function Hx(n,e,t){t=Tr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Fc||(Fc=!0,bd=i),vd(n,e)},t}function Vx(n,e,t){t=Tr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){vd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){vd(n,e),typeof i!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function ng(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new b1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=G1.bind(null,n,e,t),e.then(n,n))}function ig(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function rg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Tr(-1,1),e.tag=2,rs(t,e,1))),t.lanes|=1),n)}var R1=Ir.ReactCurrentOwner,Wn=!1;function Un(n,e,t,i){e.child=n===null?_x(e,null,t,i):Go(e,n.child,t,i)}function sg(n,e,t,i,r){t=t.render;var s=e.ref;return No(e,r),i=sm(n,e,t,i,s,r),t=om(),n!==null&&!Wn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Lr(n,e,r)):(Pt&&t&&qp(e),e.flags|=1,Un(n,e,i,r),e.child)}function og(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!gm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Wx(n,e,s,i,r)):(n=sc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:cl,t(o,i)&&n.ref===e.ref)return Lr(n,e,r)}return e.flags|=1,n=as(s,i),n.ref=e.ref,n.return=e,e.child=n}function Wx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(cl(s,i)&&n.ref===e.ref)if(Wn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Wn=!0);else return e.lanes=n.lanes,Lr(n,e,r)}return _d(n,e,t,i,r)}function Xx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(bo,ti),ti|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Et(bo,ti),ti|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Et(bo,ti),ti|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Et(bo,ti),ti|=i;return Un(n,e,r,t),e.child}function Yx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function _d(n,e,t,i,r){var s=qn(t)?Us:Rn.current;return s=Bo(e,s),No(e,r),t=sm(n,e,t,i,s,r),i=om(),n!==null&&!Wn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Lr(n,e,r)):(Pt&&i&&qp(e),e.flags|=1,Un(n,e,t,r),e.child)}function ag(n,e,t,i,r){if(qn(t)){var s=!0;Ac(e)}else s=!1;if(No(e,r),e.stateNode===null)nc(n,e),Gx(e,t,i),gd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Mi(u):(u=qn(t)?Us:Rn.current,u=Bo(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&tg(e,o,i,u),Vr=!1;var f=e.memoizedState;o.state=f,Lc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Yn.current||Vr?(typeof c=="function"&&(md(e,t,c,i),l=e.memoizedState),(a=Vr||eg(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,yx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Li(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Mi(l):(l=qn(t)?Us:Rn.current,l=Bo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&tg(e,o,i,l),Vr=!1,f=e.memoizedState,o.state=f,Lc(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Yn.current||Vr?(typeof p=="function"&&(md(e,t,p,i),m=e.memoizedState),(u=Vr||eg(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return xd(n,e,t,i,s,r)}function xd(n,e,t,i,r,s){Yx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Y0(e,t,!1),Lr(n,e,s);i=e.stateNode,R1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Go(e,n.child,null,s),e.child=Go(e,null,a,s)):Un(n,e,a,s),e.memoizedState=i.state,r&&Y0(e,t,!0),e.child}function qx(n){var e=n.stateNode;e.pendingContext?X0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&X0(n,e.context,!1),tm(n,e.containerInfo)}function lg(n,e,t,i,r){return zo(),Kp(r),e.flags|=256,Un(n,e,t,i),e.child}var yd={dehydrated:null,treeContext:null,retryLane:0};function Md(n){return{baseLanes:n,cachePool:null,transitions:null}}function $x(n,e,t){var i=e.pendingProps,r=It.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Et(It,r&1),n===null)return dd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=uh(o,i,0,null),n=Is(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Md(t),e.memoizedState=yd,n):um(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return C1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=as(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=as(a,s):(s=Is(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Md(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=yd,i}return s=n.child,n=s.sibling,i=as(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function um(n,e){return e=uh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function tu(n,e,t,i){return i!==null&&Kp(i),Go(e,n.child,null,t),n=um(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function C1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Wh(Error(Ae(422))),tu(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=uh({mode:"visible",children:i.children},r,0,null),s=Is(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Go(e,n.child,null,o),e.child.memoizedState=Md(o),e.memoizedState=yd,s);if(!(e.mode&1))return tu(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ae(419)),i=Wh(s,i,void 0),tu(n,e,o,i)}if(a=(o&n.childLanes)!==0,Wn||a){if(i=ln,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Pr(n,r),Bi(i,n,r,-1))}return mm(),i=Wh(Error(Ae(421))),tu(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=H1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ai=is(r.nextSibling),li=e,Pt=!0,Ni=null,n!==null&&(mi[gi++]=Sr,mi[gi++]=wr,mi[gi++]=Fs,Sr=n.id,wr=n.overflow,Fs=e),e=um(e,i.children),e.flags|=4096,e)}function ug(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),pd(n.return,e,t)}function Xh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Kx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Un(n,e,i.children,t),i=It.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ug(n,t,e);else if(n.tag===19)ug(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Et(It,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Ic(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Xh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Ic(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Xh(e,!0,t,null,s);break;case"together":Xh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function nc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Lr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ks|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Ae(153));if(e.child!==null){for(n=e.child,t=as(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=as(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function P1(n,e,t){switch(e.tag){case 3:qx(e),zo();break;case 5:Mx(e);break;case 1:qn(e.type)&&Ac(e);break;case 4:tm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(Cc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(It,It.current&1),e.flags|=128,null):t&e.child.childLanes?$x(n,e,t):(Et(It,It.current&1),n=Lr(n,e,t),n!==null?n.sibling:null);Et(It,It.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Kx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(It,It.current),i)break;return null;case 22:case 23:return e.lanes=0,Xx(n,e,t)}return Lr(n,e,t)}var Zx,Sd,Jx,Qx;Zx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Sd=function(){};Jx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Rs(tr.current);var s=null;switch(t){case"input":r=Wf(n,r),i=Wf(n,i),s=[];break;case"select":r=Ft({},r,{value:void 0}),i=Ft({},i,{value:void 0}),s=[];break;case"textarea":r=qf(n,r),i=qf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ec)}Kf(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(il.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(il.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&At("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Qx=function(n,e,t,i){t!==i&&(e.flags|=4)};function da(n,e){if(!Pt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function wn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function L1(n,e,t){var i=e.pendingProps;switch($p(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(e),null;case 1:return qn(e.type)&&Tc(),wn(e),null;case 3:return i=e.stateNode,Ho(),bt(Yn),bt(Rn),im(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(jl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ni!==null&&(Pd(Ni),Ni=null))),Sd(n,e),wn(e),null;case 5:nm(e);var r=Rs(ml.current);if(t=e.type,n!==null&&e.stateNode!=null)Jx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ae(166));return wn(e),null}if(n=Rs(tr.current),jl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ji]=e,i[dl]=s,n=(e.mode&1)!==0,t){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<Ua.length;r++)At(Ua[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":_0(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":y0(i,s),At("invalid",i)}Kf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ql(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ql(i.textContent,a,n),r=["children",""+a]):il.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&At("scroll",i)}switch(t){case"input":Wl(i),x0(i,s,!0);break;case"textarea":Wl(i),M0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ec)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=A_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ji]=e,n[dl]=i,Zx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Zf(t,i),t){case"dialog":At("cancel",n),At("close",n),r=i;break;case"iframe":case"object":case"embed":At("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ua.length;r++)At(Ua[r],n);r=i;break;case"source":At("error",n),r=i;break;case"img":case"image":case"link":At("error",n),At("load",n),r=i;break;case"details":At("toggle",n),r=i;break;case"input":_0(n,i),r=Wf(n,i),At("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ft({},i,{value:void 0}),At("invalid",n);break;case"textarea":y0(n,i),r=qf(n,i),At("invalid",n);break;default:r=i}Kf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?C_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&b_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&rl(n,l):typeof l=="number"&&rl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(il.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",n):l!=null&&Np(n,s,l,o))}switch(t){case"input":Wl(n),x0(n,i,!1);break;case"textarea":Wl(n),M0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+us(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Co(n,!!i.multiple,s,!1):i.defaultValue!=null&&Co(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ec)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return wn(e),null;case 6:if(n&&e.stateNode!=null)Qx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ae(166));if(t=Rs(ml.current),Rs(tr.current),jl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ji]=e,(s=i.nodeValue!==t)&&(n=li,n!==null))switch(n.tag){case 3:Ql(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ql(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ji]=e,e.stateNode=i}return wn(e),null;case 13:if(bt(It),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Pt&&ai!==null&&e.mode&1&&!(e.flags&128))gx(),zo(),e.flags|=98560,s=!1;else if(s=jl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Ae(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ae(317));s[Ji]=e}else zo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;wn(e),s=!1}else Ni!==null&&(Pd(Ni),Ni=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||It.current&1?jt===0&&(jt=3):mm())),e.updateQueue!==null&&(e.flags|=4),wn(e),null);case 4:return Ho(),Sd(n,e),n===null&&hl(e.stateNode.containerInfo),wn(e),null;case 10:return Qp(e.type._context),wn(e),null;case 17:return qn(e.type)&&Tc(),wn(e),null;case 19:if(bt(It),s=e.memoizedState,s===null)return wn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)da(s,!1);else{if(jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Ic(n),o!==null){for(e.flags|=128,da(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Et(It,It.current&1|2),e.child}n=n.sibling}s.tail!==null&&Gt()>Wo&&(e.flags|=128,i=!0,da(s,!1),e.lanes=4194304)}else{if(!i)if(n=Ic(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),da(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Pt)return wn(e),null}else 2*Gt()-s.renderingStartTime>Wo&&t!==1073741824&&(e.flags|=128,i=!0,da(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,t=It.current,Et(It,i?t&1|2:t&1),e):(wn(e),null);case 22:case 23:return pm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(wn(e),e.subtreeFlags&6&&(e.flags|=8192)):wn(e),null;case 24:return null;case 25:return null}throw Error(Ae(156,e.tag))}function I1(n,e){switch($p(e),e.tag){case 1:return qn(e.type)&&Tc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ho(),bt(Yn),bt(Rn),im(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return nm(e),null;case 13:if(bt(It),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Ae(340));zo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return bt(It),null;case 4:return Ho(),null;case 10:return Qp(e.type._context),null;case 22:case 23:return pm(),null;case 24:return null;default:return null}}var nu=!1,An=!1,N1=typeof WeakSet=="function"?WeakSet:Set,ze=null;function Ao(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){kt(n,e,i)}else t.current=null}function wd(n,e,t){try{t()}catch(i){kt(n,e,i)}}var cg=!1;function D1(n,e){if(od=Mc,n=ix(),Yp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(ad={focusedElem:n,selectionRange:t},Mc=!1,ze=e;ze!==null;)if(e=ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ze=n;else for(;ze!==null;){e=ze;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:Li(e.type,x),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ae(163))}}catch(S){kt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}return m=cg,cg=!1,m}function $a(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&wd(e,t,s)}r=r.next}while(r!==i)}}function ah(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ed(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function jx(n){var e=n.alternate;e!==null&&(n.alternate=null,jx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ji],delete e[dl],delete e[cd],delete e[g1],delete e[v1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ey(n){return n.tag===5||n.tag===3||n.tag===4}function hg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ey(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Td(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ec));else if(i!==4&&(n=n.child,n!==null))for(Td(n,e,t),n=n.sibling;n!==null;)Td(n,e,t),n=n.sibling}function Ad(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Ad(n,e,t),n=n.sibling;n!==null;)Ad(n,e,t),n=n.sibling}var fn=null,Ii=!1;function Ur(n,e,t){for(t=t.child;t!==null;)ty(n,e,t),t=t.sibling}function ty(n,e,t){if(er&&typeof er.onCommitFiberUnmount=="function")try{er.onCommitFiberUnmount(jc,t)}catch{}switch(t.tag){case 5:An||Ao(t,e);case 6:var i=fn,r=Ii;fn=null,Ur(n,e,t),fn=i,Ii=r,fn!==null&&(Ii?(n=fn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):fn.removeChild(t.stateNode));break;case 18:fn!==null&&(Ii?(n=fn,t=t.stateNode,n.nodeType===8?kh(n.parentNode,t):n.nodeType===1&&kh(n,t),ll(n)):kh(fn,t.stateNode));break;case 4:i=fn,r=Ii,fn=t.stateNode.containerInfo,Ii=!0,Ur(n,e,t),fn=i,Ii=r;break;case 0:case 11:case 14:case 15:if(!An&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&wd(t,e,o),r=r.next}while(r!==i)}Ur(n,e,t);break;case 1:if(!An&&(Ao(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){kt(t,e,a)}Ur(n,e,t);break;case 21:Ur(n,e,t);break;case 22:t.mode&1?(An=(i=An)||t.memoizedState!==null,Ur(n,e,t),An=i):Ur(n,e,t);break;default:Ur(n,e,t)}}function fg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new N1),e.forEach(function(i){var r=V1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ai(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:fn=a.stateNode,Ii=!1;break e;case 3:fn=a.stateNode.containerInfo,Ii=!0;break e;case 4:fn=a.stateNode.containerInfo,Ii=!0;break e}a=a.return}if(fn===null)throw Error(Ae(160));ty(s,o,r),fn=null,Ii=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ny(e,n),e=e.sibling}function ny(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ai(e,n),Vi(n),i&4){try{$a(3,n,n.return),ah(3,n)}catch(x){kt(n,n.return,x)}try{$a(5,n,n.return)}catch(x){kt(n,n.return,x)}}break;case 1:Ai(e,n),Vi(n),i&512&&t!==null&&Ao(t,t.return);break;case 5:if(Ai(e,n),Vi(n),i&512&&t!==null&&Ao(t,t.return),n.flags&32){var r=n.stateNode;try{rl(r,"")}catch(x){kt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&E_(r,s),Zf(a,o);var u=Zf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?C_(r,h):c==="dangerouslySetInnerHTML"?b_(r,h):c==="children"?rl(r,h):Np(r,c,h,u)}switch(a){case"input":Xf(r,s);break;case"textarea":T_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Co(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Co(r,!!s.multiple,s.defaultValue,!0):Co(r,!!s.multiple,s.multiple?[]:"",!1))}r[dl]=s}catch(x){kt(n,n.return,x)}}break;case 6:if(Ai(e,n),Vi(n),i&4){if(n.stateNode===null)throw Error(Ae(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){kt(n,n.return,x)}}break;case 3:if(Ai(e,n),Vi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ll(e.containerInfo)}catch(x){kt(n,n.return,x)}break;case 4:Ai(e,n),Vi(n);break;case 13:Ai(e,n),Vi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(fm=Gt())),i&4&&fg(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(An=(u=An)||c,Ai(e,n),An=u):Ai(e,n),Vi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(ze=n,c=n.child;c!==null;){for(h=ze=c;ze!==null;){switch(f=ze,p=f.child,f.tag){case 0:case 11:case 14:case 15:$a(4,f,f.return);break;case 1:Ao(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){kt(i,t,x)}}break;case 5:Ao(f,f.return);break;case 22:if(f.memoizedState!==null){pg(h);continue}}p!==null?(p.return=f,ze=p):pg(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=R_("display",o))}catch(x){kt(n,n.return,x)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){kt(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ai(e,n),Vi(n),i&4&&fg(n);break;case 21:break;default:Ai(e,n),Vi(n)}}function Vi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(ey(t)){var i=t;break e}t=t.return}throw Error(Ae(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(rl(r,""),i.flags&=-33);var s=hg(n);Ad(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=hg(n);Td(n,a,o);break;default:throw Error(Ae(161))}}catch(l){kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function U1(n,e,t){ze=n,iy(n)}function iy(n,e,t){for(var i=(n.mode&1)!==0;ze!==null;){var r=ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||nu;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||An;a=nu;var u=An;if(nu=o,(An=l)&&!u)for(ze=r;ze!==null;)o=ze,l=o.child,o.tag===22&&o.memoizedState!==null?mg(r):l!==null?(l.return=o,ze=l):mg(r);for(;s!==null;)ze=s,iy(s),s=s.sibling;ze=r,nu=a,An=u}dg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ze=s):dg(n)}}function dg(n){for(;ze!==null;){var e=ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:An||ah(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!An)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Li(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&J0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}J0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&ll(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ae(163))}An||e.flags&512&&Ed(e)}catch(f){kt(e,e.return,f)}}if(e===n){ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function pg(n){for(;ze!==null;){var e=ze;if(e===n){ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ze=t;break}ze=e.return}}function mg(n){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{ah(4,e)}catch(l){kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{Ed(e)}catch(l){kt(e,s,l)}break;case 5:var o=e.return;try{Ed(e)}catch(l){kt(e,o,l)}}}catch(l){kt(e,e.return,l)}if(e===n){ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ze=a;break}ze=e.return}}var F1=Math.ceil,Uc=Ir.ReactCurrentDispatcher,cm=Ir.ReactCurrentOwner,yi=Ir.ReactCurrentBatchConfig,pt=0,ln=null,Zt=null,vn=0,ti=0,bo=ds(0),jt=0,xl=null,ks=0,lh=0,hm=0,Ka=null,Hn=null,fm=0,Wo=1/0,_r=null,Fc=!1,bd=null,ss=null,iu=!1,Zr=null,Oc=0,Za=0,Rd=null,ic=-1,rc=0;function Fn(){return pt&6?Gt():ic!==-1?ic:ic=Gt()}function os(n){return n.mode&1?pt&2&&vn!==0?vn&-vn:x1.transition!==null?(rc===0&&(rc=G_()),rc):(n=_t,n!==0||(n=window.event,n=n===void 0?16:$_(n.type)),n):1}function Bi(n,e,t,i){if(50<Za)throw Za=0,Rd=null,Error(Ae(185));Ul(n,t,i),(!(pt&2)||n!==ln)&&(n===ln&&(!(pt&2)&&(lh|=t),jt===4&&qr(n,vn)),$n(n,i),t===1&&pt===0&&!(e.mode&1)&&(Wo=Gt()+500,rh&&ps()))}function $n(n,e){var t=n.callbackNode;xS(n,e);var i=yc(n,n===ln?vn:0);if(i===0)t!==null&&E0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&E0(t),e===1)n.tag===0?_1(gg.bind(null,n)):dx(gg.bind(null,n)),p1(function(){!(pt&6)&&ps()}),t=null;else{switch(H_(i)){case 1:t=kp;break;case 4:t=B_;break;case 16:t=xc;break;case 536870912:t=z_;break;default:t=xc}t=hy(t,ry.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ry(n,e){if(ic=-1,rc=0,pt&6)throw Error(Ae(327));var t=n.callbackNode;if(Do()&&n.callbackNode!==t)return null;var i=yc(n,n===ln?vn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=kc(n,i);else{e=i;var r=pt;pt|=2;var s=oy();(ln!==n||vn!==e)&&(_r=null,Wo=Gt()+500,Ls(n,e));do try{B1();break}catch(a){sy(n,a)}while(!0);Jp(),Uc.current=s,pt=r,Zt!==null?e=0:(ln=null,vn=0,e=jt)}if(e!==0){if(e===2&&(r=td(n),r!==0&&(i=r,e=Cd(n,r))),e===1)throw t=xl,Ls(n,0),qr(n,i),$n(n,Gt()),t;if(e===6)qr(n,i);else{if(r=n.current.alternate,!(i&30)&&!O1(r)&&(e=kc(n,i),e===2&&(s=td(n),s!==0&&(i=s,e=Cd(n,s))),e===1))throw t=xl,Ls(n,0),qr(n,i),$n(n,Gt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Ae(345));case 2:Es(n,Hn,_r);break;case 3:if(qr(n,i),(i&130023424)===i&&(e=fm+500-Gt(),10<e)){if(yc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Fn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=ud(Es.bind(null,n,Hn,_r),e);break}Es(n,Hn,_r);break;case 4:if(qr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-ki(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*F1(i/1960))-i,10<i){n.timeoutHandle=ud(Es.bind(null,n,Hn,_r),i);break}Es(n,Hn,_r);break;case 5:Es(n,Hn,_r);break;default:throw Error(Ae(329))}}}return $n(n,Gt()),n.callbackNode===t?ry.bind(null,n):null}function Cd(n,e){var t=Ka;return n.current.memoizedState.isDehydrated&&(Ls(n,e).flags|=256),n=kc(n,e),n!==2&&(e=Hn,Hn=t,e!==null&&Pd(e)),n}function Pd(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function O1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!zi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function qr(n,e){for(e&=~hm,e&=~lh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-ki(e),i=1<<t;n[t]=-1,e&=~i}}function gg(n){if(pt&6)throw Error(Ae(327));Do();var e=yc(n,0);if(!(e&1))return $n(n,Gt()),null;var t=kc(n,e);if(n.tag!==0&&t===2){var i=td(n);i!==0&&(e=i,t=Cd(n,i))}if(t===1)throw t=xl,Ls(n,0),qr(n,e),$n(n,Gt()),t;if(t===6)throw Error(Ae(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Es(n,Hn,_r),$n(n,Gt()),null}function dm(n,e){var t=pt;pt|=1;try{return n(e)}finally{pt=t,pt===0&&(Wo=Gt()+500,rh&&ps())}}function Bs(n){Zr!==null&&Zr.tag===0&&!(pt&6)&&Do();var e=pt;pt|=1;var t=yi.transition,i=_t;try{if(yi.transition=null,_t=1,n)return n()}finally{_t=i,yi.transition=t,pt=e,!(pt&6)&&ps()}}function pm(){ti=bo.current,bt(bo)}function Ls(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,d1(t)),Zt!==null)for(t=Zt.return;t!==null;){var i=t;switch($p(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Tc();break;case 3:Ho(),bt(Yn),bt(Rn),im();break;case 5:nm(i);break;case 4:Ho();break;case 13:bt(It);break;case 19:bt(It);break;case 10:Qp(i.type._context);break;case 22:case 23:pm()}t=t.return}if(ln=n,Zt=n=as(n.current,null),vn=ti=e,jt=0,xl=null,hm=lh=ks=0,Hn=Ka=null,bs!==null){for(e=0;e<bs.length;e++)if(t=bs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}bs=null}return n}function sy(n,e){do{var t=Zt;try{if(Jp(),ec.current=Dc,Nc){for(var i=Ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Nc=!1}if(Os=0,sn=Jt=Ut=null,qa=!1,gl=0,cm.current=null,t===null||t.return===null){jt=1,xl=e,Zt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=vn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=ig(o);if(p!==null){p.flags&=-257,rg(p,o,a,s,e),p.mode&1&&ng(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){ng(s,u,e),mm();break e}l=Error(Ae(426))}}else if(Pt&&a.mode&1){var v=ig(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),rg(v,o,a,s,e),Kp(Vo(l,a));break e}}s=l=Vo(l,a),jt!==4&&(jt=2),Ka===null?Ka=[s]:Ka.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Hx(s,l,e);Z0(s,d);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(ss===null||!ss.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Vx(s,a,e);Z0(s,S);break e}}s=s.return}while(s!==null)}ly(t)}catch(A){e=A,Zt===t&&t!==null&&(Zt=t=t.return);continue}break}while(!0)}function oy(){var n=Uc.current;return Uc.current=Dc,n===null?Dc:n}function mm(){(jt===0||jt===3||jt===2)&&(jt=4),ln===null||!(ks&268435455)&&!(lh&268435455)||qr(ln,vn)}function kc(n,e){var t=pt;pt|=2;var i=oy();(ln!==n||vn!==e)&&(_r=null,Ls(n,e));do try{k1();break}catch(r){sy(n,r)}while(!0);if(Jp(),pt=t,Uc.current=i,Zt!==null)throw Error(Ae(261));return ln=null,vn=0,jt}function k1(){for(;Zt!==null;)ay(Zt)}function B1(){for(;Zt!==null&&!cS();)ay(Zt)}function ay(n){var e=cy(n.alternate,n,ti);n.memoizedProps=n.pendingProps,e===null?ly(n):Zt=e,cm.current=null}function ly(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=I1(t,e),t!==null){t.flags&=32767,Zt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{jt=6,Zt=null;return}}else if(t=L1(t,e,ti),t!==null){Zt=t;return}if(e=e.sibling,e!==null){Zt=e;return}Zt=e=n}while(e!==null);jt===0&&(jt=5)}function Es(n,e,t){var i=_t,r=yi.transition;try{yi.transition=null,_t=1,z1(n,e,t,i)}finally{yi.transition=r,_t=i}return null}function z1(n,e,t,i){do Do();while(Zr!==null);if(pt&6)throw Error(Ae(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Ae(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(yS(n,s),n===ln&&(Zt=ln=null,vn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||iu||(iu=!0,hy(xc,function(){return Do(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=yi.transition,yi.transition=null;var o=_t;_t=1;var a=pt;pt|=4,cm.current=null,D1(n,t),ny(t,n),o1(ad),Mc=!!od,ad=od=null,n.current=t,U1(t),hS(),pt=a,_t=o,yi.transition=s}else n.current=t;if(iu&&(iu=!1,Zr=n,Oc=r),s=n.pendingLanes,s===0&&(ss=null),pS(t.stateNode),$n(n,Gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Fc)throw Fc=!1,n=bd,bd=null,n;return Oc&1&&n.tag!==0&&Do(),s=n.pendingLanes,s&1?n===Rd?Za++:(Za=0,Rd=n):Za=0,ps(),null}function Do(){if(Zr!==null){var n=H_(Oc),e=yi.transition,t=_t;try{if(yi.transition=null,_t=16>n?16:n,Zr===null)var i=!1;else{if(n=Zr,Zr=null,Oc=0,pt&6)throw Error(Ae(331));var r=pt;for(pt|=4,ze=n.current;ze!==null;){var s=ze,o=s.child;if(ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(ze=u;ze!==null;){var c=ze;switch(c.tag){case 0:case 11:case 15:$a(8,c,s)}var h=c.child;if(h!==null)h.return=c,ze=h;else for(;ze!==null;){c=ze;var f=c.sibling,p=c.return;if(jx(c),c===u){ze=null;break}if(f!==null){f.return=p,ze=f;break}ze=p}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ze=o;else e:for(;ze!==null;){if(s=ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:$a(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ze=d;break e}ze=s.return}}var g=n.current;for(ze=g;ze!==null;){o=ze;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,ze=y;else e:for(o=g;ze!==null;){if(a=ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ah(9,a)}}catch(A){kt(a,a.return,A)}if(a===o){ze=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,ze=S;break e}ze=a.return}}if(pt=r,ps(),er&&typeof er.onPostCommitFiberRoot=="function")try{er.onPostCommitFiberRoot(jc,n)}catch{}i=!0}return i}finally{_t=t,yi.transition=e}}return!1}function vg(n,e,t){e=Vo(t,e),e=Hx(n,e,1),n=rs(n,e,1),e=Fn(),n!==null&&(Ul(n,1,e),$n(n,e))}function kt(n,e,t){if(n.tag===3)vg(n,n,t);else for(;e!==null;){if(e.tag===3){vg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ss===null||!ss.has(i))){n=Vo(t,n),n=Vx(e,n,1),e=rs(e,n,1),n=Fn(),e!==null&&(Ul(e,1,n),$n(e,n));break}}e=e.return}}function G1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Fn(),n.pingedLanes|=n.suspendedLanes&t,ln===n&&(vn&t)===t&&(jt===4||jt===3&&(vn&130023424)===vn&&500>Gt()-fm?Ls(n,0):hm|=t),$n(n,e)}function uy(n,e){e===0&&(n.mode&1?(e=ql,ql<<=1,!(ql&130023424)&&(ql=4194304)):e=1);var t=Fn();n=Pr(n,e),n!==null&&(Ul(n,e,t),$n(n,t))}function H1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),uy(n,t)}function V1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Ae(314))}i!==null&&i.delete(e),uy(n,t)}var cy;cy=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Yn.current)Wn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Wn=!1,P1(n,e,t);Wn=!!(n.flags&131072)}else Wn=!1,Pt&&e.flags&1048576&&px(e,Rc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;nc(n,e),n=e.pendingProps;var r=Bo(e,Rn.current);No(e,t),r=sm(null,e,i,n,r,t);var s=om();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,qn(i)?(s=!0,Ac(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,em(e),r.updater=oh,e.stateNode=r,r._reactInternals=e,gd(e,i,n,t),e=xd(null,e,i,!0,s,t)):(e.tag=0,Pt&&s&&qp(e),Un(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(nc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=X1(i),n=Li(i,n),r){case 0:e=_d(null,e,i,n,t);break e;case 1:e=ag(null,e,i,n,t);break e;case 11:e=sg(null,e,i,n,t);break e;case 14:e=og(null,e,i,Li(i.type,n),t);break e}throw Error(Ae(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),_d(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),ag(n,e,i,r,t);case 3:e:{if(qx(e),n===null)throw Error(Ae(387));i=e.pendingProps,s=e.memoizedState,r=s.element,yx(n,e),Lc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Vo(Error(Ae(423)),e),e=lg(n,e,i,t,r);break e}else if(i!==r){r=Vo(Error(Ae(424)),e),e=lg(n,e,i,t,r);break e}else for(ai=is(e.stateNode.containerInfo.firstChild),li=e,Pt=!0,Ni=null,t=_x(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(zo(),i===r){e=Lr(n,e,t);break e}Un(n,e,i,t)}e=e.child}return e;case 5:return Mx(e),n===null&&dd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,ld(i,r)?o=null:s!==null&&ld(i,s)&&(e.flags|=32),Yx(n,e),Un(n,e,o,t),e.child;case 6:return n===null&&dd(e),null;case 13:return $x(n,e,t);case 4:return tm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Go(e,null,i,t):Un(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),sg(n,e,i,r,t);case 7:return Un(n,e,e.pendingProps,t),e.child;case 8:return Un(n,e,e.pendingProps.children,t),e.child;case 12:return Un(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Et(Cc,i._currentValue),i._currentValue=o,s!==null)if(zi(s.value,o)){if(s.children===r.children&&!Yn.current){e=Lr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Tr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),pd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ae(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),pd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Un(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,No(e,t),r=Mi(r),i=i(r),e.flags|=1,Un(n,e,i,t),e.child;case 14:return i=e.type,r=Li(i,e.pendingProps),r=Li(i.type,r),og(n,e,i,r,t);case 15:return Wx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),nc(n,e),e.tag=1,qn(i)?(n=!0,Ac(e)):n=!1,No(e,t),Gx(e,i,r),gd(e,i,r,t),xd(null,e,i,!0,n,t);case 19:return Kx(n,e,t);case 22:return Xx(n,e,t)}throw Error(Ae(156,e.tag))};function hy(n,e){return k_(n,e)}function W1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _i(n,e,t,i){return new W1(n,e,t,i)}function gm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function X1(n){if(typeof n=="function")return gm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Up)return 11;if(n===Fp)return 14}return 2}function as(n,e){var t=n.alternate;return t===null?(t=_i(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function sc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")gm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case vo:return Is(t.children,r,s,e);case Dp:o=8,r|=8;break;case zf:return n=_i(12,t,e,r|2),n.elementType=zf,n.lanes=s,n;case Gf:return n=_i(13,t,e,r),n.elementType=Gf,n.lanes=s,n;case Hf:return n=_i(19,t,e,r),n.elementType=Hf,n.lanes=s,n;case M_:return uh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case x_:o=10;break e;case y_:o=9;break e;case Up:o=11;break e;case Fp:o=14;break e;case Hr:o=16,i=null;break e}throw Error(Ae(130,n==null?n:typeof n,""))}return e=_i(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Is(n,e,t,i){return n=_i(7,n,i,e),n.lanes=t,n}function uh(n,e,t,i){return n=_i(22,n,i,e),n.elementType=M_,n.lanes=t,n.stateNode={isHidden:!1},n}function Yh(n,e,t){return n=_i(6,n,null,e),n.lanes=t,n}function qh(n,e,t){return e=_i(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function Y1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bh(0),this.expirationTimes=bh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function vm(n,e,t,i,r,s,o,a,l){return n=new Y1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=_i(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},em(s),n}function q1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:go,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function fy(n){if(!n)return cs;n=n._reactInternals;e:{if(Ws(n)!==n||n.tag!==1)throw Error(Ae(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ae(171))}if(n.tag===1){var t=n.type;if(qn(t))return fx(n,t,e)}return e}function dy(n,e,t,i,r,s,o,a,l){return n=vm(t,i,!0,n,r,s,o,a,l),n.context=fy(null),t=n.current,i=Fn(),r=os(t),s=Tr(i,r),s.callback=e??null,rs(t,s,r),n.current.lanes=r,Ul(n,r,i),$n(n,i),n}function ch(n,e,t,i){var r=e.current,s=Fn(),o=os(r);return t=fy(t),e.context===null?e.context=t:e.pendingContext=t,e=Tr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=rs(r,e,o),n!==null&&(Bi(n,r,o,s),ju(n,r,o)),o}function Bc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function _g(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function _m(n,e){_g(n,e),(n=n.alternate)&&_g(n,e)}function $1(){return null}var py=typeof reportError=="function"?reportError:function(n){console.error(n)};function xm(n){this._internalRoot=n}hh.prototype.render=xm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Ae(409));ch(n,e,null,null)};hh.prototype.unmount=xm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Bs(function(){ch(null,n,null,null)}),e[Cr]=null}};function hh(n){this._internalRoot=n}hh.prototype.unstable_scheduleHydration=function(n){if(n){var e=X_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Yr.length&&e!==0&&e<Yr[t].priority;t++);Yr.splice(t,0,n),t===0&&q_(n)}};function ym(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function fh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function xg(){}function K1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Bc(o);s.call(u)}}var o=dy(e,i,n,0,null,!1,!1,"",xg);return n._reactRootContainer=o,n[Cr]=o.current,hl(n.nodeType===8?n.parentNode:n),Bs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Bc(l);a.call(u)}}var l=vm(n,0,!1,null,null,!1,!1,"",xg);return n._reactRootContainer=l,n[Cr]=l.current,hl(n.nodeType===8?n.parentNode:n),Bs(function(){ch(e,l,t,i)}),l}function dh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Bc(o);a.call(l)}}ch(e,o,n,r)}else o=K1(t,e,n,r,i);return Bc(o)}V_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Da(e.pendingLanes);t!==0&&(Bp(e,t|1),$n(e,Gt()),!(pt&6)&&(Wo=Gt()+500,ps()))}break;case 13:Bs(function(){var i=Pr(n,1);if(i!==null){var r=Fn();Bi(i,n,1,r)}}),_m(n,1)}};zp=function(n){if(n.tag===13){var e=Pr(n,134217728);if(e!==null){var t=Fn();Bi(e,n,134217728,t)}_m(n,134217728)}};W_=function(n){if(n.tag===13){var e=os(n),t=Pr(n,e);if(t!==null){var i=Fn();Bi(t,n,e,i)}_m(n,e)}};X_=function(){return _t};Y_=function(n,e){var t=_t;try{return _t=n,e()}finally{_t=t}};Qf=function(n,e,t){switch(e){case"input":if(Xf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=ih(i);if(!r)throw Error(Ae(90));w_(i),Xf(i,r)}}}break;case"textarea":T_(n,t);break;case"select":e=t.value,e!=null&&Co(n,!!t.multiple,e,!1)}};I_=dm;N_=Bs;var Z1={usingClientEntryPoint:!1,Events:[Ol,Mo,ih,P_,L_,dm]},pa={findFiberByHostInstance:As,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},J1={bundleType:pa.bundleType,version:pa.version,rendererPackageName:pa.rendererPackageName,rendererConfig:pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ir.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=F_(n),n===null?null:n.stateNode},findFiberByHostInstance:pa.findFiberByHostInstance||$1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ru=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ru.isDisabled&&ru.supportsFiber)try{jc=ru.inject(J1),er=ru}catch{}}ci.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z1;ci.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ym(e))throw Error(Ae(200));return q1(n,e,null,t)};ci.createRoot=function(n,e){if(!ym(n))throw Error(Ae(299));var t=!1,i="",r=py;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=vm(n,1,!1,null,null,t,!1,i,r),n[Cr]=e.current,hl(n.nodeType===8?n.parentNode:n),new xm(e)};ci.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Ae(188)):(n=Object.keys(n).join(","),Error(Ae(268,n)));return n=F_(e),n=n===null?null:n.stateNode,n};ci.flushSync=function(n){return Bs(n)};ci.hydrate=function(n,e,t){if(!fh(e))throw Error(Ae(200));return dh(null,n,e,!0,t)};ci.hydrateRoot=function(n,e,t){if(!ym(n))throw Error(Ae(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=py;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=dy(e,null,n,1,t??null,r,!1,s,o),n[Cr]=e.current,hl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new hh(e)};ci.render=function(n,e,t){if(!fh(e))throw Error(Ae(200));return dh(null,n,e,!1,t)};ci.unmountComponentAtNode=function(n){if(!fh(n))throw Error(Ae(40));return n._reactRootContainer?(Bs(function(){dh(null,null,n,!1,function(){n._reactRootContainer=null,n[Cr]=null})}),!0):!1};ci.unstable_batchedUpdates=dm;ci.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!fh(t))throw Error(Ae(200));if(n==null||n._reactInternals===void 0)throw Error(Ae(38));return dh(n,e,t,!1,i)};ci.version="18.3.1-next-f1338f8080-20240426";function my(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(my)}catch(n){console.error(n)}}my(),m_.exports=ci;var Q1=m_.exports,gy,yg=Q1;gy=yg.createRoot,yg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mm="187",j1=0,Mg=1,ew=2,oc=1,vy=2,Fa=3,zs=0,un=1,on=2,Ns=0,Uo=1,Gn=2,Sg=3,wg=4,tw=5,po=100,nw=101,iw=102,rw=103,sw=104,ow=200,aw=201,lw=202,uw=203,_y=204,xy=205,cw=206,hw=207,fw=208,dw=209,pw=210,mw=211,gw=212,vw=213,_w=214,Ld=0,Id=1,Nd=2,yl=3,Dd=4,Ud=5,Fd=6,Od=7,ph=0,xw=1,yw=2,Ar=0,Sm=1,wm=2,Em=3,mh=4,Tm=5,Am=6,bm=7,yy=300,Xo=301,Ml=302,$h=303,Kh=304,Sl=1e3,Er=1001,kd=1002,mn=1003,Mw=1004,su=1005,Xn=1006,Zh=1007,Jr=1008,si=1009,My=1010,Sy=1011,wl=1012,Rm=1013,ir=1014,Fi=1015,On=1016,Cm=1017,Pm=1018,Yo=1020,wy=35902,Ey=35899,Ty=1021,Ay=1022,Qi=1023,hs=1026,Qr=1027,Lm=1028,Im=1029,Gs=1030,Nm=1031,Dm=1033,ac=33776,lc=33777,uc=33778,cc=33779,Bd=35840,zd=35841,Gd=35842,Hd=35843,Vd=36196,Wd=37492,Xd=37496,Yd=37488,qd=37489,zc=37490,$d=37491,Kd=37808,Zd=37809,Jd=37810,Qd=37811,jd=37812,ep=37813,tp=37814,np=37815,ip=37816,rp=37817,sp=37818,op=37819,ap=37820,lp=37821,up=36492,cp=36494,hp=36495,fp=36283,dp=36284,Gc=36285,pp=36286,Sw=3200,qo=0,ww=1,$r="",ni="srgb",Hc="srgb-linear",Vc="linear",gt="srgb",Jh=7680,Ew=519,Tw=512,Aw=513,bw=514,by=515,Rw=516,Cw=517,Ry=518,Cy=519,Py=35044,Eg="300 es",Oi=2e3,El=2001;function Pw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lw(){const n=Wc("canvas");return n.style.display="block",n}const Tg={};function Xc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ly(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Ly(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=Ly(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hc(...n){const e=n.join(" ");e in Tg||(Tg[e]=!0,je(...n))}function Iw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Nw={[Ld]:Ld,[Nd]:Fd,[Dd]:Dd,[yl]:Ud,[Id]:Id,[Fd]:Nd,[Od]:Od,[Ud]:yl};class Xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ag=1234567;const Ja=Math.PI/180,$o=180/Math.PI;function Nr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Um(n,e){return(n%e+e)%e}function Dw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Uw(n,e,t){return n!==e?(t-n)/(e-n):0}function Qa(n,e,t){return(1-t)*n+t*e}function Fw(n,e,t,i){return Qa(n,e,1-Math.exp(-t*i))}function Ow(n,e=1){return e-Math.abs(Um(n,e*2)-e)}function kw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gw(n,e){return n+Math.random()*(e-n)}function Hw(n){return n*(.5-Math.random())}function Vw(n){n!==void 0&&(Ag=n);let e=Ag+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ww(n){return n*Ja}function Xw(n){return n*$o}function Yw(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function qw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Iy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $w(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*h,l*f,a*u);break;case"YZY":n.set(l*f,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*f,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*p,a*u);break;case"YXY":n.set(l*p,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*p,a*c,a*u);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fm(n,e){if(e.constructor===Float32Array)return n;const t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Om(n,e){if(e.constructor===Float32Array)return n;const t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const bg={DEG2RAD:Ja,RAD2DEG:$o,generateUUID:Nr,clamp:rt,euclideanModulo:Um,mapLinear:Dw,inverseLerp:Uw,lerp:Qa,damp:Fw,pingpong:Ow,smoothstep:kw,smootherstep:Bw,randInt:zw,randFloat:Gw,randFloatSpread:Hw,seededRandom:Vw,degToRad:Ww,radToDeg:Xw,isPowerOfTwo:Yw,ceilPowerOfTwo:qw,floorPowerOfTwo:Iy,setQuaternionFromProperEuler:$w,normalize:Om,denormalize:Fm},t0=class t0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};t0.prototype.isVector2=!0;let ye=t0;class sr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||l!==f||u!==p||c!==m){let v=l*f+u*p+c*m+h*x;v<0&&(f=-f,p=-p,m=-m,x=-x,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);d=Math.sin(d*g)/y,a=Math.sin(a*g)/y,l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a;const g=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=g,u*=g,c*=g,h*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*f,e[t+1]=l*m+c*f+u*h-a*p,e[t+2]=u*m+c*p+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"YZX":this._x=f*c*h+u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h-f*p*m;break;case"XZY":this._x=f*c*h-u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h+f*p*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const n0=class n0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qh.copy(this).projectOnVector(e),this.sub(Qh)}reflect(e){return this.sub(Qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};n0.prototype.isVector3=!0;let I=n0;const Qh=new I,Rg=new sr,i0=class i0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],m=i[8],x=r[0],v=r[3],d=r[6],g=r[1],y=r[4],S=r[7],A=r[2],E=r[5],_=r[8];return s[0]=o*x+a*g+l*A,s[3]=o*v+a*y+l*E,s[6]=o*d+a*S+l*_,s[1]=u*x+c*g+h*A,s[4]=u*v+c*y+h*E,s[7]=u*d+c*S+h*_,s[2]=f*x+p*g+m*A,s[5]=f*v+p*y+m*E,s[8]=f*d+p*S+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return hc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(e,t)),this}rotate(e){return hc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-e)),this}translate(e,t){return hc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};i0.prototype.isMatrix3=!0;let et=i0;const jh=new et,Cg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pg=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kw(){const n={enabled:!0,workingColorSpace:Hc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Fo(r.r),r.g=Fo(r.g),r.b=Fo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$r?Vc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hc]:{primaries:e,whitePoint:i,transfer:Vc,toXYZ:Cg,fromXYZ:Pg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Cg,fromXYZ:Pg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}const ut=Kw();function br(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qs;class Zw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qs===void 0&&(qs=Wc("canvas")),qs.width=e.width,qs.height=e.height;const r=qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=br(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(br(t[i]/255)*255):t[i]=br(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jw=0;class km{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jw++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ef(r[o].image)):s.push(ef(r[o]))}else s=ef(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Qw=0;const tf=new I;class bn extends Xs{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,i=Er,r=Er,s=Xn,o=Jr,a=Qi,l=si,u=bn.DEFAULT_ANISOTROPY,c=$r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qw++}),this.uuid=Nr(),this.name="",this.source=new km(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tf).x}get height(){return this.source.getSize(tf).y}get depth(){return this.source.getSize(tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sl:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sl:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=yy;bn.DEFAULT_ANISOTROPY=1;const r0=class r0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],m=l[9],x=l[2],v=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(p+1)/2,A=(d+1)/2,E=(c+f)/4,_=(h+x)/4,w=(m+v)/4;return y>S&&y>A?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=_/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=w/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=_/s,r=w/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(h-x)*(h-x)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-x)/g,this.z=(f-c)/g,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};r0.prototype.isVector4=!0;let Nt=r0;class jw extends Xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new bn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new km(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends jw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ny extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class eE extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Jc=class Jc{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,v)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=f-x*u,t[9]=-a*l,t[2]=x-f*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f+x*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+x,t[1]=l*h,t[5]=x*u+f,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=x-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+x,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tE,e,nE)}lookAt(e,t,i){const r=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Fr.crossVectors(i,Jn),Fr.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Fr.crossVectors(i,Jn)),Fr.normalize(),ou.crossVectors(Jn,Fr),r[0]=Fr.x,r[4]=ou.x,r[8]=Jn.x,r[1]=Fr.y,r[5]=ou.y,r[9]=Jn.y,r[2]=Fr.z,r[6]=ou.z,r[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],m=i[2],x=i[6],v=i[10],d=i[14],g=i[3],y=i[7],S=i[11],A=i[15],E=r[0],_=r[4],w=r[8],D=r[12],R=r[1],U=r[5],H=r[9],$=r[13],N=r[2],G=r[6],ee=r[10],W=r[14],V=r[3],O=r[7],Y=r[11],Q=r[15];return s[0]=o*E+a*R+l*N+u*V,s[4]=o*_+a*U+l*G+u*O,s[8]=o*w+a*H+l*ee+u*Y,s[12]=o*D+a*$+l*W+u*Q,s[1]=c*E+h*R+f*N+p*V,s[5]=c*_+h*U+f*G+p*O,s[9]=c*w+h*H+f*ee+p*Y,s[13]=c*D+h*$+f*W+p*Q,s[2]=m*E+x*R+v*N+d*V,s[6]=m*_+x*U+v*G+d*O,s[10]=m*w+x*H+v*ee+d*Y,s[14]=m*D+x*$+v*W+d*Q,s[3]=g*E+y*R+S*N+A*V,s[7]=g*_+y*U+S*G+A*O,s[11]=g*w+y*H+S*ee+A*Y,s[15]=g*D+y*$+S*W+A*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],m=e[3],x=e[7],v=e[11],d=e[15],g=l*p-u*f,y=a*p-u*h,S=a*f-l*h,A=o*p-u*c,E=o*f-l*c,_=o*h-a*c;return t*(x*g-v*y+d*S)-i*(m*g-v*A+d*E)+r*(m*y-x*A+d*_)-s*(m*S-x*E+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],m=e[12],x=e[13],v=e[14],d=e[15],g=t*a-i*o,y=t*l-r*o,S=t*u-s*o,A=i*l-r*a,E=i*u-s*a,_=r*u-s*l,w=c*x-h*m,D=c*v-f*m,R=c*d-p*m,U=h*v-f*x,H=h*d-p*x,$=f*d-p*v,N=g*$-y*H+S*U+A*R-E*D+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/N;return e[0]=(a*$-l*H+u*U)*G,e[1]=(r*H-i*$-s*U)*G,e[2]=(x*_-v*E+d*A)*G,e[3]=(f*E-h*_-p*A)*G,e[4]=(l*R-o*$-u*D)*G,e[5]=(t*$-r*R+s*D)*G,e[6]=(v*S-m*_-d*y)*G,e[7]=(c*_-f*S+p*y)*G,e[8]=(o*H-a*R+u*w)*G,e[9]=(i*R-t*H-s*w)*G,e[10]=(m*E-x*S+d*g)*G,e[11]=(h*S-c*E-p*g)*G,e[12]=(a*D-o*U-l*w)*G,e[13]=(t*U-i*D+r*w)*G,e[14]=(x*y-m*A-v*g)*G,e[15]=(c*A-h*y+f*g)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,m=s*h,x=o*c,v=o*h,d=a*h,g=l*u,y=l*c,S=l*h,A=i.x,E=i.y,_=i.z;return r[0]=(1-(x+d))*A,r[1]=(p+S)*A,r[2]=(m-y)*A,r[3]=0,r[4]=(p-S)*E,r[5]=(1-(f+d))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+y)*_,r[9]=(v-g)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=$s.set(r[0],r[1],r[2]).length();const a=$s.set(r[4],r[5],r[6]).length(),l=$s.set(r[8],r[9],r[10]).length();s<0&&(o=-o),bi.copy(this);const u=1/o,c=1/a,h=1/l;return bi.elements[0]*=u,bi.elements[1]*=u,bi.elements[2]*=u,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,t.setFromRotationMatrix(bi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Oi,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Oi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===El)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Oi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Oi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===El)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jc.prototype.isMatrix4=!0;let xt=Jc;const $s=new I,bi=new xt,tE=new I(0,0,0),nE=new I(1,1,1),Fr=new I,ou=new I,Jn=new I,Lg=new xt,Ig=new sr;class rr{constructor(e=0,t=0,i=0,r=rr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ig.setFromEuler(this),this.setFromQuaternion(Ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rr.DEFAULT_ORDER="XYZ";class Dy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let iE=0;const Ng=new I,Ks=new sr,ur=new xt,au=new I,ma=new I,rE=new I,sE=new sr,Dg=new I(1,0,0),Ug=new I(0,1,0),Fg=new I(0,0,1),Og={type:"added"},oE={type:"removed"},Zs={type:"childadded",child:null},nf={type:"childremoved",child:null};class Tt extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iE++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new I,t=new rr,i=new sr,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new et}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Dg,e)}rotateY(e){return this.rotateOnAxis(Ug,e)}rotateZ(e){return this.rotateOnAxis(Fg,e)}translateOnAxis(e,t){return Ng.copy(e).applyQuaternion(this.quaternion),this.position.add(Ng.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dg,e)}translateY(e){return this.translateOnAxis(Ug,e)}translateZ(e){return this.translateOnAxis(Fg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?au.copy(e):au.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(ma,au,this.up):ur.lookAt(au,ma,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),Ks.setFromRotationMatrix(ur),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Og),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oE),nf.child=e,this.dispatchEvent(nf),nf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Og),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,rE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,sE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new I(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gn extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const aE={type:"move"};class rf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),d=this._getHandJoint(u,x);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Uy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},lu={h:0,s:0,l:0};function sf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=Um(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sf(o,s,e+1/3),this.g=sf(o,s,e),this.b=sf(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const i=Uy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ut.workingToColorSpace(Tn.copy(this),e),Math.round(rt(Tn.r*255,0,255))*65536+Math.round(rt(Tn.g*255,0,255))*256+Math.round(rt(Tn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Tn.copy(this),t);const i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=ni){ut.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,i=Tn.g,r=Tn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(lu);const i=Qa(Or.h,lu.h,t),r=Qa(Or.s,lu.s,t),s=Qa(Or.l,lu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new Ge;Ge.NAMES=Uy;class Bm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new Bm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zm extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ri=new I,cr=new I,of=new I,hr=new I,Js=new I,Qs=new I,kg=new I,af=new I,lf=new I,uf=new I,cf=new Nt,hf=new Nt,ff=new Nt;class vi{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ri.subVectors(e,t),r.cross(Ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ri.subVectors(r,t),cr.subVectors(i,t),of.subVectors(e,t);const o=Ri.dot(Ri),a=Ri.dot(cr),l=Ri.dot(of),u=cr.dot(cr),c=cr.dot(of),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(o,hr.y),l.addScaledVector(a,hr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return cf.setScalar(0),hf.setScalar(0),ff.setScalar(0),cf.fromBufferAttribute(e,t),hf.fromBufferAttribute(e,i),ff.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cf,s.x),o.addScaledVector(hf,s.y),o.addScaledVector(ff,s.z),o}static isFrontFacing(e,t,i,r){return Ri.subVectors(i,t),cr.subVectors(e,t),Ri.cross(cr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Ri.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return vi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Js.subVectors(r,i),Qs.subVectors(s,i),af.subVectors(e,i);const l=Js.dot(af),u=Qs.dot(af);if(l<=0&&u<=0)return t.copy(i);lf.subVectors(e,r);const c=Js.dot(lf),h=Qs.dot(lf);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Js,o);uf.subVectors(e,s);const p=Js.dot(uf),m=Qs.dot(uf);if(m>=0&&p<=m)return t.copy(s);const x=p*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Qs,a);const v=c*m-p*h;if(v<=0&&h-c>=0&&p-m>=0)return kg.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(kg,a);const d=1/(v+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ms{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(s,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uu.copy(i.boundingBox)),uu.applyMatrix4(e.matrixWorld),this.union(uu)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),cu.subVectors(this.max,ga),js.subVectors(e.a,ga),eo.subVectors(e.b,ga),to.subVectors(e.c,ga),kr.subVectors(eo,js),Br.subVectors(to,eo),_s.subVectors(js,to);let t=[0,-kr.z,kr.y,0,-Br.z,Br.y,0,-_s.z,_s.y,kr.z,0,-kr.x,Br.z,0,-Br.x,_s.z,0,-_s.x,-kr.y,kr.x,0,-Br.y,Br.x,0,-_s.y,_s.x,0];return!df(t,js,eo,to,cu)||(t=[1,0,0,0,1,0,0,0,1],!df(t,js,eo,to,cu))?!1:(hu.crossVectors(kr,Br),t=[hu.x,hu.y,hu.z],df(t,js,eo,to,cu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fr=[new I,new I,new I,new I,new I,new I,new I,new I],Ci=new I,uu=new ms,js=new I,eo=new I,to=new I,kr=new I,Br=new I,_s=new I,ga=new I,cu=new I,hu=new I,xs=new I;function df(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){xs.fromArray(n,s);const a=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),l=e.dot(xs),u=t.dot(xs),c=i.dot(xs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Yt=new I,fu=new ye;let lE=0;class Ht extends Xs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Py,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fu.fromBufferAttribute(this,t),fu.applyMatrix3(e),this.setXY(t,fu.x,fu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Om(e,this.array)}}class Fy extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Oy extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}}const uE=new ms,va=new I,pf=new I;class ia{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):uE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);const t=va.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(pf)),this.expandByPoint(va.copy(e.center).sub(pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let cE=0;const di=new xt,mf=new Tt,no=new I,Qn=new ms,_a=new ms,rn=new I;class Ot extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pw(e)?Oy:Fy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return mf.lookAt(e),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Qn.min,_a.min),Qn.expandByPoint(rn),rn.addVectors(Qn.max,_a.max),Qn.expandByPoint(rn)):(Qn.expandByPoint(_a.min),Qn.expandByPoint(_a.max))}Qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)rn.fromBufferAttribute(a,u),l&&(no.fromBufferAttribute(e,u),rn.add(no)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new I,l[D]=new I;const c=new I,h=new I,f=new I,p=new ye,m=new ye,x=new ye,v=new I,d=new I;function g(D,R,U){u[D]=u[R]=u[U]=1,c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,R),x.fromBufferAttribute(s,U),h.sub(c),f.sub(c),m.sub(p),x.sub(p);const H=1/(m.x*x.y-x.x*m.y);isFinite(H)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(H),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(H),a[D].add(v),a[R].add(v),a[U].add(v),l[D].add(d),l[R].add(d),l[U].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,R=y.length;D<R;++D){const U=y[D],H=U.start,$=U.count;for(let N=H,G=H+$;N<G;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const S=new I,A=new I,E=new I,_=new I;function w(D){E.fromBufferAttribute(r,D),_.copy(E);const R=a[D];S.copy(R),S.sub(E.multiplyScalar(E.dot(R))).normalize(),A.crossVectors(_,R);const H=A.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,H)}for(let D=0,R=i.count;D<R;++D)u[D]&&w(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new I,s=new I,o=new I,a=new I,l=new I,u=new I,c=new I,h=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),x=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*c;for(let d=0;d<c;d++)f[m++]=u[p++]}return new Ht(f,c,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Py,this.updateRanges=[],this.version=0,this.uuid=Nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Bg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Bg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Bg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Nr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Ln=new I;class Yc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?gh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Xc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Yc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fm(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Om(e,this.data.array)}}const gf=new I,fE=new I,dE=new et;class Wr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=gf.subVectors(i,t).cross(fE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(gf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||dE.getNormalMatrix(e),r=this.coplanarPoint(gf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pE=0;class or extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Uo,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_y,this.blendDst=xy,this.blendEquation=po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ew,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jh,this.stencilZFail=Jh,this.stencilZPass=Jh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gm extends or{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let io;const xa=new I,ro=new I,so=new I,oo=new ye,ya=new ye,ky=new xt,du=new I,Ma=new I,pu=new I,zg=new ye,vf=new ye,Gg=new ye;class By extends Tt{constructor(e=new Gm){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hE(t,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Yc(i,3,0,!1)),io.setAttribute("uv",new Yc(i,2,3,!1))}this.geometry=io,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ro.setFromMatrixScale(this.matrixWorld),ky.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ro.multiplyScalar(-so.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;mu(du.set(-.5,-.5,0),so,o,ro,r,s),mu(Ma.set(.5,-.5,0),so,o,ro,r,s),mu(pu.set(.5,.5,0),so,o,ro,r,s),zg.set(0,0),vf.set(1,0),Gg.set(1,1);let a=e.ray.intersectTriangle(du,Ma,pu,!1,xa);if(a===null&&(mu(Ma.set(-.5,.5,0),so,o,ro,r,s),vf.set(0,1),a=e.ray.intersectTriangle(du,pu,Ma,!1,xa),a===null))return;const l=e.ray.origin.distanceTo(xa);l<e.near||l>e.far||t.push({distance:l,point:xa.clone(),uv:vi.getInterpolation(xa,du,Ma,pu,zg,vf,Gg,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function mu(n,e,t,i,r,s){oo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ya.x=s*oo.x-r*oo.y,ya.y=r*oo.x+s*oo.y):ya.copy(oo),n.copy(e),n.x+=ya.x,n.y+=ya.y,n.applyMatrix4(ky)}const dr=new I,_f=new I,gu=new I,vu=new I;class zy{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_f.copy(e).add(t).multiplyScalar(.5),gu.copy(t).sub(e).normalize(),vu.copy(this.origin).sub(_f);const s=e.distanceTo(t)*.5,o=-this.direction.dot(gu),a=vu.dot(this.direction),l=-vu.dot(gu),u=vu.lengthSq(),c=Math.abs(1-o*o);let h,f,p,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const x=1/c;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(_f).addScaledVector(gu,f),p}intersectSphere(e,t){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);const i=dr.dot(this.direction),r=dr.dot(dr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,v=t.z-o.z,d=i.x-o.x,g=i.y-o.y,y=i.z-o.z,S=Math.abs(l),A=Math.abs(u),E=Math.abs(c);let _,w,D,R,U,H,$,N,G,ee,W,V;if(S>=A&&S>=E?(D=l,H=h,G=m,V=d,l>=0?(_=u,w=c,R=f,U=p,$=x,N=v,ee=g,W=y):(_=c,w=u,R=p,U=f,$=v,N=x,ee=y,W=g)):A>=E?(D=u,H=f,G=x,V=g,u>=0?(_=c,w=l,R=p,U=h,$=v,N=m,ee=y,W=d):(_=l,w=c,R=h,U=p,$=m,N=v,ee=d,W=y)):(D=c,H=p,G=v,V=y,c>=0?(_=l,w=u,R=h,U=f,$=m,N=x,ee=d,W=g):(_=u,w=l,R=f,U=h,$=x,N=m,ee=g,W=d)),D===0)return null;const O=_/D,Y=w/D,Q=1/D,X=R-O*H,te=U-Y*H,k=$-O*G,ie=N-Y*G,ue=ee-O*V,ve=W-Y*V,z=ue*ie-ve*k,de=X*ve-te*ue,Ce=k*te-ie*X;if(r){if(z<0||de<0||Ce<0)return null}else if((z<0||de<0||Ce<0)&&(z>0||de>0||Ce>0))return null;const Me=z+de+Ce;if(Me===0)return null;const Le=Q*(z*H+de*G+Ce*V);return(Me>0?Le<0:Le>0)?null:this.at(Le/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xi extends or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hg=new xt,ys=new zy,_u=new ia,Vg=new I,xu=new I,yu=new I,Mu=new I,xf=new I,Su=new I,Wg=new I,wu=new I;class Ke extends Tt{constructor(e=new Ot,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Su.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(xf.fromBufferAttribute(h,e),o?Su.addScaledVector(xf,c):Su.addScaledVector(xf.sub(t),c))}t.add(Su)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_u.copy(i.boundingSphere),_u.applyMatrix4(s),ys.copy(e.ray).recast(e.near),!(_u.containsPoint(ys.origin)===!1&&(ys.intersectSphere(_u,Vg)===null||ys.origin.distanceToSquared(Vg)>(e.far-e.near)**2))&&(Hg.copy(s).invert(),ys.copy(e.ray).applyMatrix4(Hg),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,A=y;S<A;S+=3){const E=a.getX(S),_=a.getX(S+1),w=a.getX(S+2);r=Eu(this,d,e,i,u,c,h,E,_,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=m,d=x;v<d;v+=3){const g=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);r=Eu(this,o,e,i,u,c,h,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let S=g,A=y;S<A;S+=3){const E=S,_=S+1,w=S+2;r=Eu(this,d,e,i,u,c,h,E,_,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=m,d=x;v<d;v+=3){const g=v,y=v+1,S=v+2;r=Eu(this,o,e,i,u,c,h,g,y,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function mE(n,e,t,i,r,s,o,a){let l;if(e.side===un?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===zs,a),l===null)return null;wu.copy(a),wu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(wu);return u<t.near||u>t.far?null:{distance:u,point:wu.clone(),object:n}}function Eu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,xu),n.getVertexPosition(l,yu),n.getVertexPosition(u,Mu);const c=mE(n,e,t,i,xu,yu,Mu,Wg);if(c){const h=new I;vi.getBarycoord(Wg,xu,yu,Mu,h),r&&(c.uv=vi.getInterpolatedAttribute(r,a,l,u,h,new ye)),s&&(c.uv1=vi.getInterpolatedAttribute(s,a,l,u,h,new ye)),o&&(c.normal=vi.getInterpolatedAttribute(o,a,l,u,h,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new I,materialIndex:0};vi.getNormal(xu,yu,Mu,f.normal),c.face=f,c.barycoord=h}return c}class Gy extends bn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=mn,c=mn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xg extends Ht{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ao=new xt,Yg=new xt,Tu=[],qg=new ms,gE=new xt,Sa=new Ke,wa=new ia;class qc extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ao),qg.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(qg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ia),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ao),wa.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),e.ray.intersectsSphere(wa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ao),Yg.multiplyMatrices(i,ao),Sa.matrixWorld=Yg,Sa.raycast(e,Tu);for(let o=0,a=Tu.length;o<a;o++){const l=Tu[o];l.instanceId=s,l.object=this,t.push(l)}Tu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gy(new Float32Array(r*this.count),r,this.count,Lm,Fi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ms=new ia,vE=new ye(.5,.5),Au=new I;class Tl{constructor(e=new Wr,t=new Wr,i=new Wr,r=new Wr,s=new Wr,o=new Wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],x=s[9],v=s[10],d=s[11],g=s[12],y=s[13],S=s[14],A=s[15];if(r[0].setComponents(u-o,p-c,d-m,A-g).normalize(),r[1].setComponents(u+o,p+c,d+m,A+g).normalize(),r[2].setComponents(u+a,p+h,d+x,A+y).normalize(),r[3].setComponents(u-a,p-h,d-x,A-y).normalize(),i)r[4].setComponents(l,f,v,S).normalize(),r[5].setComponents(u-l,p-f,d-v,A-S).normalize();else if(r[4].setComponents(u-l,p-f,d-v,A-S).normalize(),t===Oi)r[5].setComponents(u+l,p+f,d+v,A+S).normalize();else if(t===El)r[5].setComponents(l,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=vE.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Au.x=r.normal.x>0?e.max.x:e.min.x,Au.y=r.normal.y>0?e.max.y:e.min.y,Au.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Au)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $g=new xt;class Hm{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];$g.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Tl),i[r].setFromProjectionMatrix($g,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Hm().copy(this)}}class vh extends or{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kg=new xt,mp=new zy,bu=new ia,Ru=new I;class Vm extends Tt{constructor(e=new Ot,t=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bu.copy(i.boundingSphere),bu.applyMatrix4(r),bu.radius+=s,e.ray.intersectsSphere(bu)===!1)return;Kg.copy(r).invert(),mp.copy(e.ray).applyMatrix4(Kg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,x=p;m<x;m++){const v=u.getX(m);Ru.fromBufferAttribute(h,v),Zg(Ru,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,x=p;m<x;m++)Ru.fromBufferAttribute(h,m),Zg(Ru,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zg(n,e,t,i,r,s,o){const a=mp.distanceSqToPoint(n);if(a<t){const l=new I;mp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hy extends bn{constructor(e=[],t=Xo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _E extends bn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ko extends bn{constructor(e,t,i=ir,r,s,o,a=mn,l=mn,u,c=hs,h=1){if(c!==hs&&c!==Qr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new km(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Vy extends Ko{constructor(e,t=ir,i=Xo,r,s,o=mn,a=mn,l,u=hs){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wy extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nr extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2));function m(x,v,d,g,y,S,A,E,_,w,D){const R=S/_,U=A/w,H=S/2,$=A/2,N=E/2,G=_+1,ee=w+1;let W=0,V=0;const O=new I;for(let Y=0;Y<ee;Y++){const Q=Y*U-$;for(let X=0;X<G;X++){const te=X*R-H;O[x]=te*g,O[v]=Q*y,O[d]=N,u.push(O.x,O.y,O.z),O[x]=0,O[v]=0,O[d]=E>0?1:-1,c.push(O.x,O.y,O.z),h.push(X/_),h.push(1-Y/w),W+=1}}for(let Y=0;Y<w;Y++)for(let Q=0;Q<_;Q++){const X=f+Q+G*Y,te=f+Q+G*(Y+1),k=f+(Q+1)+G*(Y+1),ie=f+(Q+1)+G*Y;l.push(X,te,ie),l.push(te,k,ie),V+=6}a.addGroup(p,V,D),p+=V,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _h extends Ot{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new I,c=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _h(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let m=0;const x=[],v=i/2;let d=0;g(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(p,2));function g(){const S=new I,A=new I;let E=0;const _=(t-e)/i;for(let w=0;w<=s;w++){const D=[],R=w/s,U=R*(t-e)+e;for(let H=0;H<=r;H++){const $=H/r,N=$*l+a,G=Math.sin(N),ee=Math.cos(N);A.x=U*G,A.y=-R*i+v,A.z=U*ee,h.push(A.x,A.y,A.z),S.set(G,_,ee).normalize(),f.push(S.x,S.y,S.z),p.push($,1-R),D.push(m++)}x.push(D)}for(let w=0;w<r;w++)for(let D=0;D<s;D++){const R=x[D][w],U=x[D+1][w],H=x[D+1][w+1],$=x[D][w+1];(e>0||D!==0)&&(c.push(R,U,$),E+=3),(t>0||D!==s-1)&&(c.push(U,H,$),E+=3)}u.addGroup(d,E,0),d+=E}function y(S){const A=m,E=new ye,_=new I;let w=0;const D=S===!0?e:t,R=S===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,v*R,0),f.push(0,R,0),p.push(.5,.5),m++;const U=m;for(let H=0;H<=r;H++){const N=H/r*l+a,G=Math.cos(N),ee=Math.sin(N);_.x=D*ee,_.y=v*R,_.z=D*G,h.push(_.x,_.y,_.z),f.push(0,R,0),E.x=G*.5+.5,E.y=ee*.5*R+.5,p.push(E.x,E.y),m++}for(let H=0;H<r;H++){const $=A+H,N=U+H;S===!0?c.push(N,N+1,$):c.push(N+1,N,$),w+=3}u.addGroup(d,w,S===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wm extends Ct{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,r=[],s=[],o=[],a=new I,l=new xt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(rt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(rt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Xm extends Gi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xE extends Xm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ym(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Jg=new I,Qg=new I,yf=new Ym,Mf=new Ym,Sf=new Ym;class Xy extends Gi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Qg.subVectors(r[0],r[1]).add(r[0]),u=Qg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Jg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Jg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(c),p);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),yf.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,x,v),Mf.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,x,v),Sf.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,x,v)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Mf.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Sf.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(yf.calc(l),Mf.calc(l),Sf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function yE(n,e){const t=1-n;return t*t*e}function ME(n,e){return 2*(1-n)*n*e}function SE(n,e){return n*n*e}function ja(n,e,t,i){return yE(n,e)+ME(n,t)+SE(n,i)}function wE(n,e){const t=1-n;return t*t*t*e}function EE(n,e){const t=1-n;return 3*t*t*n*e}function TE(n,e){return 3*(1-n)*n*n*e}function AE(n,e){return n*n*n*e}function el(n,e,t,i,r){return wE(n,e)+EE(n,t)+TE(n,i)+AE(n,r)}class Yy extends Gi{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bE extends Gi{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(el(e,r.x,s.x,o.x,a.x),el(e,r.y,s.y,o.y,a.y),el(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qy extends Gi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class RE extends Gi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $y extends Gi{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(e,r.x,s.x,o.x),ja(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ky extends Gi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(e,r.x,s.x,o.x),ja(e,r.y,s.y,o.y),ja(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zy extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(jg(a,l.x,u.x,c.x,h.x),jg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ye().fromArray(r))}return this}}var $c=Object.freeze({__proto__:null,ArcCurve:xE,CatmullRomCurve3:Xy,CubicBezierCurve:Yy,CubicBezierCurve3:bE,EllipseCurve:Xm,LineCurve:qy,LineCurve3:RE,QuadraticBezierCurve:$y,QuadraticBezierCurve3:Ky,SplineCurve:Zy});class CE extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new $c[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Zo extends CE{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new qy(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new $y(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Yy(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Zy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Xm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ds extends Zo{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Zo().fromJSON(r))}return this}}function PE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Jy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=UE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Al(s,o,t,a,l,u,0),o}function Jy(n,e,t,i,r){let s;if(r===YE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=ev(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=ev(o/i|0,n[o],n[o+1],s);return s&&Jo(s,s.next)&&(Rl(s),s=s.next),s}function Hs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jo(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Rl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Al(n,e,t,i,r,s,o){if(!n)return;!o&&s&&zE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?IE(n,i,r,s):LE(n)){e.push(l.i,n.i,u.i),Rl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=NE(Hs(n),e),Al(n,e,t,i,r,s,2)):o===2&&DE(n,e,t,i,r,s):Al(Hs(n),e,t,i,r,s,1);break}}}function LE(n){const e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=p&&Oa(r,a,s,l,o,u,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function IE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Dt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),m=Math.min(c,h,f),x=Math.max(a,l,u),v=Math.max(c,h,f),d=gp(p,m,e,t,i),g=gp(x,v,e,t,i);let y=n.prevZ,S=n.nextZ;for(;y&&y.z>=d&&S&&S.z<=g;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Oa(a,c,l,h,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=x&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&Oa(a,c,l,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Oa(a,c,l,h,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=g;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=v&&S!==r&&S!==o&&Oa(a,c,l,h,u,f,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function NE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Jo(i,r)&&jy(i,t,t.next,r)&&bl(i,r)&&bl(r,i)&&(e.push(i.i,t.i,r.i),Rl(t),Rl(t.next),t=n=r),t=t.next}while(t!==n);return Hs(t)}function DE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&VE(o,a)){let l=eM(o,a);o=Hs(o,o.next),l=Hs(l,l.next),Al(o,e,t,i,r,s,0),Al(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function UE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Jy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(HE(u))}r.sort(FE);for(let s=0;s<r.length;s++)t=OE(r[s],t);return t}function FE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function OE(n,e){const t=kE(n,e);if(!t)return e;const i=eM(t,n);return Hs(i,i.next),Hs(t,t.next)}function kE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Jo(n,t))return t;do{if(Jo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Qy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);bl(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&BE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function BE(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function zE(n,e,t,i){let r=n;do r.z===0&&(r.z=gp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,GE(r)}function GE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function gp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function HE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Qy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Oa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Qy(n,e,t,i,r,s,o,a)}function VE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!WE(n,e)&&(bl(n,e)&&bl(e,n)&&XE(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Jo(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jo(n,e){return n.x===e.x&&n.y===e.y}function jy(n,e,t,i){const r=Pu(Dt(n,e,t)),s=Pu(Dt(n,e,i)),o=Pu(Dt(t,i,n)),a=Pu(Dt(t,i,e));return!!(r!==s&&o!==a||r===0&&Cu(n,t,e)||s===0&&Cu(n,i,e)||o===0&&Cu(t,n,i)||a===0&&Cu(t,e,i))}function Cu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pu(n){return n>0?1:n<0?-1:0}function WE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&jy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function bl(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function XE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function eM(n,e){const t=vp(n.i,n.x,n.y),i=vp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ev(n,e,t,i){const r=vp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Rl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function YE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class qE{static triangulate(e,t,i=2){return PE(e,t,i)}}class Ro{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ro.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];tv(e),nv(i,e);let o=e.length;t.forEach(tv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,nv(i,t[l]);const a=qE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function tv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function nv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ls extends Ot{constructor(e=new Ds([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:$E;let y,S=!1,A,E,_,w;if(d){y=d.getSpacedPoints(c),S=!0,f=!1;const ne=d.isCatmullRomCurve3?d.closed:!1;A=d.computeFrenetFrames(c,ne),E=new I,_=new I,w=new I}f||(v=0,p=0,m=0,x=0);const D=a.extractPoints(u);let R=D.shape;const U=D.holes;if(!Ro.isClockWise(R)){R=R.reverse();for(let ne=0,le=U.length;ne<le;ne++){const pe=U[ne];Ro.isClockWise(pe)&&(U[ne]=pe.reverse())}}function $(ne){const pe=10000000000000001e-36;let ge=ne[0];for(let Se=1;Se<=ne.length;Se++){const Ie=Se%ne.length,Ue=ne[Ie],$e=Ue.x-ge.x,qe=Ue.y-ge.y,Je=$e*$e+qe*qe,F=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ge.x),Math.abs(ge.y)),Mt=pe*F*F;if(Je<=Mt){ne.splice(Ie,1),Se--;continue}ge=Ue}}$(R),U.forEach($);const N=U.length,G=R;for(let ne=0;ne<N;ne++){const le=U[ne];R=R.concat(le)}function ee(ne,le,pe){return le||dt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(le,pe)}const W=R.length;function V(ne,le,pe){let ge,Se,Ie;const Ue=ne.x-le.x,$e=ne.y-le.y,qe=pe.x-ne.x,Je=pe.y-ne.y,F=Ue*Ue+$e*$e,Mt=Ue*Je-$e*qe;if(Math.abs(Mt)>Number.EPSILON){const Qe=Math.sqrt(F),ct=Math.sqrt(qe*qe+Je*Je),be=le.x-$e/Qe,ot=le.y+Ue/Qe,Be=pe.x-Je/ct,Ze=pe.y+qe/ct,b=((Be-be)*Je-(Ze-ot)*qe)/(Ue*Je-$e*qe);ge=be+Ue*b-ne.x,Se=ot+$e*b-ne.y;const M=ge*ge+Se*Se;if(M<=2)return new ye(ge,Se);Ie=Math.sqrt(M/2)}else{let Qe=!1;Ue>Number.EPSILON?qe>Number.EPSILON&&(Qe=!0):Ue<-Number.EPSILON?qe<-Number.EPSILON&&(Qe=!0):Math.sign($e)===Math.sign(Je)&&(Qe=!0),Qe?(ge=-$e,Se=Ue,Ie=Math.sqrt(F)):(ge=Ue,Se=$e,Ie=Math.sqrt(F/2))}return new ye(ge/Ie,Se/Ie)}const O=[];for(let ne=0,le=G.length,pe=le-1,ge=ne+1;ne<le;ne++,pe++,ge++)pe===le&&(pe=0),ge===le&&(ge=0),O[ne]=V(G[ne],G[pe],G[ge]);const Y=[];let Q,X=O.concat();for(let ne=0,le=N;ne<le;ne++){const pe=U[ne];Q=[];for(let ge=0,Se=pe.length,Ie=Se-1,Ue=ge+1;ge<Se;ge++,Ie++,Ue++)Ie===Se&&(Ie=0),Ue===Se&&(Ue=0),Q[ge]=V(pe[ge],pe[Ie],pe[Ue]);Y.push(Q),X=X.concat(Q)}let te;if(v===0)te=Ro.triangulateShape(G,U);else{const ne=[],le=[];for(let pe=0;pe<v;pe++){const ge=pe/v,Se=p*Math.cos(ge*Math.PI/2),Ie=m*Math.sin(ge*Math.PI/2)+x;for(let Ue=0,$e=G.length;Ue<$e;Ue++){const qe=ee(G[Ue],O[Ue],Ie);de(qe.x,qe.y,-Se),ge===0&&ne.push(qe)}for(let Ue=0,$e=N;Ue<$e;Ue++){const qe=U[Ue];Q=Y[Ue];const Je=[];for(let F=0,Mt=qe.length;F<Mt;F++){const Qe=ee(qe[F],Q[F],Ie);de(Qe.x,Qe.y,-Se),ge===0&&Je.push(Qe)}ge===0&&le.push(Je)}}te=Ro.triangulateShape(ne,le)}const k=te.length,ie=m+x;for(let ne=0;ne<W;ne++){const le=f?ee(R[ne],X[ne],ie):R[ne];S?(_.copy(A.normals[0]).multiplyScalar(le.x),E.copy(A.binormals[0]).multiplyScalar(le.y),w.copy(y[0]).add(_).add(E),de(w.x,w.y,w.z)):de(le.x,le.y,0)}for(let ne=1;ne<=c;ne++)for(let le=0;le<W;le++){const pe=f?ee(R[le],X[le],ie):R[le];S?(_.copy(A.normals[ne]).multiplyScalar(pe.x),E.copy(A.binormals[ne]).multiplyScalar(pe.y),w.copy(y[ne]).add(_).add(E),de(w.x,w.y,w.z)):de(pe.x,pe.y,h/c*ne)}for(let ne=v-1;ne>=0;ne--){const le=ne/v,pe=p*Math.cos(le*Math.PI/2),ge=m*Math.sin(le*Math.PI/2)+x;for(let Se=0,Ie=G.length;Se<Ie;Se++){const Ue=ee(G[Se],O[Se],ge);de(Ue.x,Ue.y,h+pe)}for(let Se=0,Ie=U.length;Se<Ie;Se++){const Ue=U[Se];Q=Y[Se];for(let $e=0,qe=Ue.length;$e<qe;$e++){const Je=ee(Ue[$e],Q[$e],ge);S?de(Je.x,Je.y+y[c-1].y,y[c-1].x+pe):de(Je.x,Je.y,h+pe)}}}ue(),ve();function ue(){const ne=r.length/3;if(f){let le=0,pe=W*le;for(let ge=0;ge<k;ge++){const Se=te[ge];Ce(Se[2]+pe,Se[1]+pe,Se[0]+pe)}le=c+v*2,pe=W*le;for(let ge=0;ge<k;ge++){const Se=te[ge];Ce(Se[0]+pe,Se[1]+pe,Se[2]+pe)}}else{for(let le=0;le<k;le++){const pe=te[le];Ce(pe[2],pe[1],pe[0])}for(let le=0;le<k;le++){const pe=te[le];Ce(pe[0]+W*c,pe[1]+W*c,pe[2]+W*c)}}i.addGroup(ne,r.length/3-ne,0)}function ve(){const ne=r.length/3;let le=0;z(G,le),le+=G.length;for(let pe=0,ge=U.length;pe<ge;pe++){const Se=U[pe];z(Se,le),le+=Se.length}i.addGroup(ne,r.length/3-ne,1)}function z(ne,le){let pe=ne.length;for(;--pe>=0;){const ge=pe;let Se=pe-1;Se<0&&(Se=ne.length-1);for(let Ie=0,Ue=c+v*2;Ie<Ue;Ie++){const $e=W*Ie,qe=W*(Ie+1),Je=le+ge+$e,F=le+Se+$e,Mt=le+Se+qe,Qe=le+ge+qe;Me(Je,F,Mt,Qe)}}}function de(ne,le,pe){l.push(ne),l.push(le),l.push(pe)}function Ce(ne,le,pe){Le(ne),Le(le),Le(pe);const ge=r.length/3,Se=g.generateTopUV(i,r,ge-3,ge-2,ge-1);Ee(Se[0]),Ee(Se[1]),Ee(Se[2])}function Me(ne,le,pe,ge){Le(ne),Le(le),Le(ge),Le(le),Le(pe),Le(ge);const Se=r.length/3,Ie=g.generateSideWallUV(i,r,Se-6,Se-3,Se-2,Se-1);Ee(Ie[0]),Ee(Ie[1]),Ee(Ie[3]),Ee(Ie[1]),Ee(Ie[2]),Ee(Ie[3])}function Le(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function Ee(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return KE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new $c[r.type]().fromJSON(r)),new ls(i,e.options)}}const $E={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],x=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new ye(o,1-l),new ye(u,1-h),new ye(f,1-m),new ye(x,1-d)]:[new ye(a,1-l),new ye(c,1-h),new ye(p,1-m),new ye(v,1-d)]}};function KE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Cl extends Ot{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new I,f=new ye,p=new I,m=new I,x=new I;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let g=0;g<=t;g++){const y=i+g*c*r,S=Math.sin(y),A=Math.cos(y);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*S,h.y=e[E].y,h.z=e[E].x*A,o.push(h.x,h.y,h.z),f.x=g/t,f.y=E/(e.length-1),a.push(f.x,f.y);const _=l[3*E+0]*S,w=l[3*E+1],D=l[3*E+0]*A;u.push(_,w,D)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const S=y+g*e.length,A=S,E=S+e.length,_=S+e.length+1,w=S+1;s.push(A,E,w),s.push(_,w,E)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.points,e.segments,e.phiStart,e.phiLength)}}class Qt extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],m=[],x=[],v=[];for(let d=0;d<c;d++){const g=d*f-o;for(let y=0;y<u;y++){const S=y*h-s;m.push(S,-g,0),x.push(0,0,1),v.push(y/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const y=g+u*d,S=g+u*(d+1),A=g+1+u*(d+1),E=g+1+u*d;p.push(y,S,E),p.push(S,A,E)}this.setIndex(p),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.widthSegments,e.heightSegments)}}class qm extends Ot{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const f=(t-e)/r,p=new I,m=new ye;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}h+=f}for(let x=0;x<r;x++){const v=x*(i+1);for(let d=0;d<i;d++){const g=d+v,y=g,S=g+i+1,A=g+i+2,E=g+1;a.push(y,S,E),a.push(S,A,E)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zt extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new I,f=new I,p=[],m=[],x=[],v=[];for(let d=0;d<=i;d++){const g=[],y=d/i,S=o+y*a,A=e*Math.cos(S),E=Math.sqrt(e*e-A*A);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const D=w/t,R=r+D*s;h.x=-E*Math.cos(R),h.y=A,h.z=E*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),v.push(D+_,1-y),g.push(u++)}c.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const y=c[d][g+1],S=c[d][g],A=c[d+1][g],E=c[d+1][g+1];(d!==0||o>0)&&p.push(y,S,E),(d!==i-1||l<Math.PI)&&p.push(S,A,E)}this.setIndex(p),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ri extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new I,p=new I,m=new I;for(let x=0;x<=i;x++){const v=o+x/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(p,f).normalize(),c.push(m.x,m.y,m.z),h.push(d/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const d=(r+1)*x+v-1,g=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,S=(r+1)*x+v;l.push(d,g,S),l.push(g,y,S)}this.setIndex(l),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class xh extends Ot{constructor(e=new Ky(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,u=new ye;let c=new I;const h=[],f=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(p,2));function x(){for(let y=0;y<t;y++)v(y);v(s===!1?t:0),g(),d()}function v(y){c=e.getPointAt(y/t,c);const S=o.normals[y],A=o.binormals[y];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,w=Math.sin(_),D=-Math.cos(_);l.x=D*S.x+w*A.x,l.y=D*S.y+w*A.y,l.z=D*S.z+w*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let S=1;S<=r;S++){const A=(r+1)*(y-1)+(S-1),E=(r+1)*y+(S-1),_=(r+1)*y+S,w=(r+1)*(y-1)+S;m.push(A,E,w),m.push(E,_,w)}}function g(){for(let y=0;y<=t;y++)for(let S=0;S<=r;S++)u.x=y/t,u.y=S/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xh(new $c[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Qo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(iv(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(iv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nn(n){const e={};for(let t=0;t<n.length;t++){const i=Qo(n[t]);for(const r in i)e[r]=i[r]}return e}function iv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ZE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tM(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Pl={clone:Qo,merge:Nn};var JE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JE,this.fragmentShader=QE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qo(e.uniforms),this.uniformsGroups=ZE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nM extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vt extends or{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jE extends or{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rv extends or{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class eT extends or{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tT extends or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nT extends or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Bl extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class iM extends Bl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const wf=new xt,sv=new I,ov=new I;class $m{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;sv.setFromMatrixPosition(e.matrixWorld),t.position.copy(sv),ov.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ov),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){wf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(wf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===El||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lu=new I,Iu=new sr,Wi=new I;class rM extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lu,Iu,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Iu,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lu,Iu,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Iu,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zr=new I,av=new ye,lv=new ye;class Vn extends rM{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,av,lv),t.subVectors(lv,av)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ja*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class iT extends $m{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=$o*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rT extends Bl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new iT}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class sT extends $m{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}}class sM extends Bl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new sT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Km extends rM{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class oT extends $m{constructor(){super(new Km(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kc extends Bl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new oT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const lo=-90,uo=1;class _p extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vn(lo,uo,e,t);r.layers=this.layers,this.add(r);const s=new Vn(lo,uo,e,t);s.layers=this.layers,this.add(s);const o=new Vn(lo,uo,e,t);o.layers=this.layers,this.add(o);const a=new Vn(lo,uo,e,t);a.layers=this.layers,this.add(a);const l=new Vn(lo,uo,e,t);l.layers=this.layers,this.add(l);const u=new Vn(lo,uo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===El)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class aT extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class lT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=uT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function uT(){this._document.hidden===!1&&this.reset()}function uv(n,e,t,i){const r=cT(i);switch(t){case Ty:return n*e;case Lm:return n*e/r.components*r.byteLength;case Im:return n*e/r.components*r.byteLength;case Gs:return n*e*2/r.components*r.byteLength;case Nm:return n*e*2/r.components*r.byteLength;case Ay:return n*e*3/r.components*r.byteLength;case Qi:return n*e*4/r.components*r.byteLength;case Dm:return n*e*4/r.components*r.byteLength;case ac:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zd:case Hd:return Math.max(n,16)*Math.max(e,8)/4;case Bd:case Gd:return Math.max(n,8)*Math.max(e,8)/2;case Vd:case Wd:case Yd:case qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xd:case zc:case $d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ep:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case np:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ip:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case op:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ap:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case up:case cp:case hp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fp:case dp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gc:case pp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cT(n){switch(n){case si:case My:return{byteLength:1,components:1};case wl:case Sy:case On:return{byteLength:2,components:1};case Cm:case Pm:return{byteLength:2,components:4};case ir:case Rm:case Fi:return{byteLength:4,components:1};case wy:case Ey:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mm}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oM(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function hT(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const x=h[p];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var fT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dT=`#ifdef USE_ALPHAHASH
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
#endif`,pT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_T=`#ifdef USE_AOMAP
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
#endif`,xT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yT=`#ifdef USE_BATCHING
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
#endif`,MT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ST=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ET=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TT=`#ifdef USE_IRIDESCENCE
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
#endif`,AT=`#ifdef USE_BUMPMAP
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
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,NT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,UT=`#define PI 3.141592653589793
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
} // validated`,FT=`vec3 transformedNormal = objectNormal;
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
#endif`,OT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GT="gl_FragColor = linearToOutputTexel( gl_FragColor );",HT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VT=`#ifdef USE_ENVMAP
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
#endif`,WT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XT=`#ifdef USE_ENVMAP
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
#endif`,YT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ZT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,QT=`#ifdef USE_GRADIENTMAP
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
}`,jT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i2=`#ifdef USE_ENVMAP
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
#endif`,r2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l2=`PhysicalMaterial material;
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
#endif`,u2=`uniform sampler2D dfgLUT;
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
}`,c2=`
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
#endif`,h2=`#if defined( RE_IndirectDiffuse )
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
#endif`,f2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M2=`#if defined( USE_POINTS_UV )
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
#endif`,S2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T2=`#if defined( USE_MORPHCOLORS )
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
#endif`,A2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b2=`#ifdef USE_MORPHTARGETS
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
#endif`,R2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D2=`#ifdef USE_NORMALMAP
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
#endif`,U2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z2=`float getShadowMask() {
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
}`,J2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q2=`#ifdef USE_SKINNING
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
#endif`,j2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eA=`#ifdef USE_SKINNING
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
#endif`,tA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sA=`#ifdef USE_TRANSMISSION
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
#endif`,oA=`#ifdef USE_TRANSMISSION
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fA=`uniform sampler2D t2D;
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
}`,dA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pA=`uniform float backgroundBlurriness;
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
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vA=`#include <common>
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
}`,_A=`#if DEPTH_PACKING == 3200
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
}`,xA=`#define DISTANCE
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
}`,yA=`#define DISTANCE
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`uniform float scale;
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
}`,EA=`uniform vec3 diffuse;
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
}`,TA=`#include <common>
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
}`,AA=`uniform vec3 diffuse;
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
}`,bA=`#define LAMBERT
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
}`,RA=`#define LAMBERT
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
}`,CA=`#define MATCAP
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
}`,PA=`#define MATCAP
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
}`,LA=`#define NORMAL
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
}`,IA=`#define NORMAL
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
}`,NA=`#define PHONG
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
}`,DA=`#define PHONG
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
}`,UA=`#define STANDARD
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
}`,FA=`#define STANDARD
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
}`,OA=`#define TOON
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
}`,kA=`#define TOON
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
}`,BA=`uniform float size;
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
}`,zA=`uniform vec3 diffuse;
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
}`,GA=`#include <common>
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
}`,HA=`uniform vec3 color;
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
}`,VA=`uniform float rotation;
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
}`,WA=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:fT,alphahash_pars_fragment:dT,alphamap_fragment:pT,alphamap_pars_fragment:mT,alphatest_fragment:gT,alphatest_pars_fragment:vT,aomap_fragment:_T,aomap_pars_fragment:xT,batching_pars_vertex:yT,batching_vertex:MT,begin_vertex:ST,beginnormal_vertex:wT,bsdfs:ET,iridescence_fragment:TT,bumpmap_pars_fragment:AT,clipping_planes_fragment:bT,clipping_planes_pars_fragment:RT,clipping_planes_pars_vertex:CT,clipping_planes_vertex:PT,color_fragment:LT,color_pars_fragment:IT,color_pars_vertex:NT,color_vertex:DT,common:UT,defaultnormal_vertex:FT,displacementmap_pars_vertex:OT,displacementmap_vertex:kT,emissivemap_fragment:BT,emissivemap_pars_fragment:zT,colorspace_fragment:GT,colorspace_pars_fragment:HT,envmap_fragment:VT,envmap_common_pars_fragment:WT,envmap_pars_fragment:XT,envmap_pars_vertex:YT,envmap_physical_pars_fragment:i2,envmap_vertex:qT,fog_vertex:$T,fog_pars_vertex:KT,fog_fragment:ZT,fog_pars_fragment:JT,gradientmap_pars_fragment:QT,lightmap_pars_fragment:jT,lights_lambert_fragment:e2,lights_lambert_pars_fragment:t2,lights_pars_begin:n2,lights_toon_fragment:r2,lights_toon_pars_fragment:s2,lights_phong_fragment:o2,lights_phong_pars_fragment:a2,lights_physical_fragment:l2,lights_physical_pars_fragment:u2,lights_fragment_begin:c2,lights_fragment_maps:h2,lights_fragment_end:f2,lightprobes_pars_fragment:d2,logdepthbuf_fragment:p2,logdepthbuf_pars_fragment:m2,logdepthbuf_pars_vertex:g2,logdepthbuf_vertex:v2,map_fragment:_2,map_pars_fragment:x2,map_particle_fragment:y2,map_particle_pars_fragment:M2,metalnessmap_fragment:S2,metalnessmap_pars_fragment:w2,morphinstance_vertex:E2,morphcolor_vertex:T2,morphnormal_vertex:A2,morphtarget_pars_vertex:b2,morphtarget_vertex:R2,normal_fragment_begin:C2,normal_fragment_maps:P2,normal_pars_fragment:L2,normal_pars_vertex:I2,normal_vertex:N2,normalmap_pars_fragment:D2,clearcoat_normal_fragment_begin:U2,clearcoat_normal_fragment_maps:F2,clearcoat_pars_fragment:O2,iridescence_pars_fragment:k2,opaque_fragment:B2,packing:z2,premultiplied_alpha_fragment:G2,project_vertex:H2,dithering_fragment:V2,dithering_pars_fragment:W2,roughnessmap_fragment:X2,roughnessmap_pars_fragment:Y2,shadowmap_pars_fragment:q2,shadowmap_pars_vertex:$2,shadowmap_vertex:K2,shadowmask_pars_fragment:Z2,skinbase_vertex:J2,skinning_pars_vertex:Q2,skinning_vertex:j2,skinnormal_vertex:eA,specularmap_fragment:tA,specularmap_pars_fragment:nA,tonemapping_fragment:iA,tonemapping_pars_fragment:rA,transmission_fragment:sA,transmission_pars_fragment:oA,uv_pars_fragment:aA,uv_pars_vertex:lA,uv_vertex:uA,worldpos_vertex:cA,background_vert:hA,background_frag:fA,backgroundCube_vert:dA,backgroundCube_frag:pA,cube_vert:mA,cube_frag:gA,depth_vert:vA,depth_frag:_A,distance_vert:xA,distance_frag:yA,equirect_vert:MA,equirect_frag:SA,linedashed_vert:wA,linedashed_frag:EA,meshbasic_vert:TA,meshbasic_frag:AA,meshlambert_vert:bA,meshlambert_frag:RA,meshmatcap_vert:CA,meshmatcap_frag:PA,meshnormal_vert:LA,meshnormal_frag:IA,meshphong_vert:NA,meshphong_frag:DA,meshphysical_vert:UA,meshphysical_frag:FA,meshtoon_vert:OA,meshtoon_frag:kA,points_vert:BA,points_frag:zA,shadow_vert:GA,shadow_frag:HA,sprite_vert:VA,sprite_frag:WA},Oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Zi={basic:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Nn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Nn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Nn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Nn([Oe.points,Oe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Nn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Nn([Oe.common,Oe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Nn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Nn([Oe.sprite,Oe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Nn([Oe.common,Oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Nn([Oe.lights,Oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Zi.physical={uniforms:Nn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Nu={r:0,b:0,g:0},XA=new xt,aM=new et;aM.set(-1,0,0,0,1,0,0,0,1);function YA(n,e,t,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const S=g.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(g){let y=!1;const S=p(g);S===null?v(o,a):S&&S.isColor&&(v(S,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(g,y){const S=p(y);S&&S.isCubeTexture?(u===void 0&&(u=new Ke(new nr(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Qo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(XA.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(aM),u.material.toneMapped=ut.getTransfer(S.colorSpace)!==gt,(c!==S||h!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ke(new Qt(2,2),new an({name:"BackgroundMaterial",uniforms:Qo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==gt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(Nu,tM(n)),t.buffers.color.setClear(Nu.r,Nu.g,Nu.b,y,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:x,dispose:d}}function qA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(U,H,$,N,G){let ee=!1;const W=h(U,N,$,H);s!==W&&(s=W,u(s.object)),ee=p(U,N,$,G),ee&&m(U,N,$,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,S(U,H,$,N),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function u(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function h(U,H,$,N){const G=N.wireframe===!0;let ee=i[H.id];ee===void 0&&(ee={},i[H.id]=ee);const W=U.isInstancedMesh===!0?U.id:0;let V=ee[W];V===void 0&&(V={},ee[W]=V);let O=V[$.id];O===void 0&&(O={},V[$.id]=O);let Y=O[G];return Y===void 0&&(Y=f(l()),O[G]=Y),Y}function f(U){const H=[],$=[],N=[];for(let G=0;G<t;G++)H[G]=0,$[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:$,attributeDivisors:N,object:U,attributes:{},index:null}}function p(U,H,$,N){const G=s.attributes,ee=H.attributes;let W=0;const V=$.getAttributes();for(const O in V)if(V[O].location>=0){const Q=G[O];let X=ee[O];if(X===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),Q===void 0||Q.attribute!==X||X&&Q.data!==X.data)return!0;W++}return s.attributesNum!==W||s.index!==N}function m(U,H,$,N){const G={},ee=H.attributes;let W=0;const V=$.getAttributes();for(const O in V)if(V[O].location>=0){let Q=ee[O];Q===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor));const X={};X.attribute=Q,Q&&Q.data&&(X.data=Q.data),G[O]=X,W++}s.attributes=G,s.attributesNum=W,s.index=N}function x(){const U=s.newAttributes;for(let H=0,$=U.length;H<$;H++)U[H]=0}function v(U){d(U,0)}function d(U,H){const $=s.newAttributes,N=s.enabledAttributes,G=s.attributeDivisors;$[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),G[U]!==H&&(n.vertexAttribDivisor(U,H),G[U]=H)}function g(){const U=s.newAttributes,H=s.enabledAttributes;for(let $=0,N=H.length;$<N;$++)H[$]!==U[$]&&(n.disableVertexAttribArray($),H[$]=0)}function y(U,H,$,N,G,ee,W){W===!0?n.vertexAttribIPointer(U,H,$,G,ee):n.vertexAttribPointer(U,H,$,N,G,ee)}function S(U,H,$,N){x();const G=N.attributes,ee=$.getAttributes(),W=H.defaultAttributeValues;for(const V in ee){const O=ee[V];if(O.location>=0){let Y=G[V];if(Y===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){const Q=Y.normalized,X=Y.itemSize,te=e.get(Y);if(te===void 0)continue;const k=te.buffer,ie=te.type,ue=te.bytesPerElement,ve=ie===n.INT||ie===n.UNSIGNED_INT||Y.gpuType===Rm;if(Y.isInterleavedBufferAttribute){const z=Y.data,de=z.isInterleavedBuffer===!0?z.stride:z.itemSize,Ce=Y.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let Me=0;Me<O.locationSize;Me++)d(O.location+Me,z.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Me=0;Me<O.locationSize;Me++)v(O.location+Me);n.bindBuffer(n.ARRAY_BUFFER,k);for(let Me=0;Me<O.locationSize;Me++)y(O.location+Me,X/O.locationSize,ie,Q,de*ue,(Ce+X/O.locationSize*Me)*ue,ve)}else{if(Y.isInstancedBufferAttribute){for(let z=0;z<O.locationSize;z++)d(O.location+z,Y.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let z=0;z<O.locationSize;z++)v(O.location+z);n.bindBuffer(n.ARRAY_BUFFER,k);for(let z=0;z<O.locationSize;z++)y(O.location+z,X/O.locationSize,ie,Q,X*ue,X/O.locationSize*z*ue,ve)}}else if(W!==void 0){const Q=W[V];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(O.location,Q);break;case 3:n.vertexAttrib3fv(O.location,Q);break;case 4:n.vertexAttrib4fv(O.location,Q);break;default:n.vertexAttrib1fv(O.location,Q)}}}}g()}function A(){D();for(const U in i){const H=i[U];for(const $ in H){const N=H[$];for(const G in N){const ee=N[G];for(const W in ee)c(ee[W].object),delete ee[W];delete N[G]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const H=i[U.id];for(const $ in H){const N=H[$];for(const G in N){const ee=N[G];for(const W in ee)c(ee[W].object),delete ee[W];delete N[G]}}delete i[U.id]}function _(U){for(const H in i){const $=i[H];for(const N in $){const G=$[N];if(G[U.id]===void 0)continue;const ee=G[U.id];for(const W in ee)c(ee[W].object),delete ee[W];delete G[U.id]}}}function w(U){for(const H in i){const $=i[H],N=U.isInstancedMesh===!0?U.id:0,G=$[N];if(G!==void 0){for(const ee in G){const W=G[ee];for(const V in W)c(W[V].object),delete W[V];delete G[ee]}delete $[N],Object.keys($).length===0&&delete i[H]}}}function D(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:v,disableUnusedAttributes:g}}function $A(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function KA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Qi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==Fi&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:S,maxSamples:A,samples:E}}function ZA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Wr,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,x=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,y=g*4;let S=d.clippingState||null;l.value=S,S=c(m,f,y,p);for(let A=0;A!==y;++A)S[A]=t[A];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,m){const x=h!==null?h.length:0;let v=null;if(x!==0){if(v=l.value,m!==!0||v===null){const d=p+x*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,S=p;y!==x;++y,S+=4)o.copy(h[y]).applyMatrix4(g,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class Zm extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:Qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ns});s.uniforms.tEquirect.value=t;const o=new Ke(r,s),a=t.minFilter;return t.minFilter===Jr&&(t.minFilter=Xn),new _p(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const cv=256,JA=3,QA=20,lM=256,uM=16,jA=3,eb=new I,tb=new Ge;class Ll{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _p(1,10,null),this._boxMesh=new Ke(new nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=eb}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(tb));const v=new _p(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cv,Iy(e))}_fromTexture(e,t){e.mapping===Xo||e.mapping===Ml?this._setSize(e.image.length===0?cv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=hv(e,!1,!1),i=Math.log2(e)-JA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xo||e.mapping===Ml?(this._cubemapMaterial===null&&(this._cubemapMaterial=dv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nb(),this._integrationMaterial=ib());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/uM);for(let o=0;o<=i;o++){const a=Ll.lodToRoughness(o,i);if(o>i-jA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(lM*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function hv(n,e,t){return new Zm(n,{minFilter:Jr,generateMipmaps:e,type:On,colorSpace:Hc,depthBuffer:t})}function zl(n,e,t){return new an({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:un,blending:Ns,depthTest:!1,depthWrite:!1})}function nb(){return zl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lM}u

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
	`)}function ib(){return zl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uM}},`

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
	`)}function rb(){return zl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QA}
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
	`)}function fv(){return zl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dv(){return zl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===$h||p===Kh)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new Zm(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===$h||p===Kh,x=p===Xo||p===Ml;if(m||x){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Ll(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const g=f.image;return m&&g&&g.height>0||x&&g&&l(g)?(i===null&&(i=new Ll(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function a(f,p){return p===$h?f.mapping=Xo:p===Kh&&(f.mapping=Ml),f}function l(f){let p=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ob(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&hc("WebGLRenderer: "+i+" extension not supported."),r}}}function ab(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function c(m){const x=m.attributes;for(const v in x)e.update(x[v],n.ARRAY_BUFFER)}function h(m){const x=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=x!==null?x.array.length:v.array.length/3-1,y=v.count>=65535?Oy:Fy,S=new y(Math.ceil(g/3)*6,1),A=S.array;if(x!==null){const _=x.array;d=x.version;for(let w=0,D=0;w<g;w+=3){const R=_[w+0],U=_[w+1],H=_[w+2];A[D++]=R,A[D++]=U,A[D++]=U,A[D++]=H,A[D++]=H,A[D++]=R}}else{d=v.version;for(let _=0,w=0;_<g;_+=3){const D=_+0,R=_+1,U=_+2;A[w++]=D,A[w++]=R,A[w++]=R,A[w++]=U,A[w++]=U,A[w++]=D}}S.version=d;const E=s.get(m);E&&e.remove(E),s.set(m,S)}function f(m){const x=s.get(m);if(x){const v=m.index;v!==null&&x.version<v.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function lb(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let x=0;for(let v=0;v<p;v++)x+=f[v];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function ub(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cb(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let R=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let A=a.attributes.position.count*S,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const _=new Float32Array(A*E*4*h),w=new Ny(_,A,E,h);w.type=Fi,w.needsUpdate=!0;const D=S*4;for(let U=0;U<h;U++){const H=d[U],$=g[U],N=y[U],G=A*E*4*U;for(let ee=0;ee<H.count;ee++){const W=ee*D;m===!0&&(r.fromBufferAttribute(H,ee),_[G+W+0]=r.x,_[G+W+1]=r.y,_[G+W+2]=r.z,_[G+W+3]=0),x===!0&&(r.fromBufferAttribute($,ee),_[G+W+4]=r.x,_[G+W+5]=r.y,_[G+W+6]=r.z,_[G+W+7]=0),v===!0&&(r.fromBufferAttribute(N,ee),_[G+W+8]=r.x,_[G+W+9]=r.y,_[G+W+10]=r.z,_[G+W+11]=N.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new ye(A,E)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function hb(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const fb={[Sm]:"LINEAR_TONE_MAPPING",[wm]:"REINHARD_TONE_MAPPING",[Em]:"CINEON_TONE_MAPPING",[mh]:"ACES_FILMIC_TONE_MAPPING",[Am]:"AGX_TONE_MAPPING",[bm]:"NEUTRAL_TONE_MAPPING",[Tm]:"CUSTOM_TONE_MAPPING"};function db(n,e,t,i,r,s){const o=new kn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Ot;c.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ht([0,2,0,0,2,0],2));const h=new nM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(c,h),p=new Km(-1,1,1,-1,0,1);let m=null,x=null,v=!1,d,g=null,y=[],S=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let _=0;_<y.length;_++){const w=y[_];w.setSize&&w.setSize(A,E)}},this.setEffects=function(A){y=A,S=y.length>0&&y[0].isRenderPass===!0;const E=o.width,_=o.height;y.length>0&&a===null&&(a=new kn(E,_,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new kn(E,_,{type:On,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&y.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new Ko(E,_),s===!0&&(u.format=Qr,u.type=Yo)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<y.length;D++){const R=y[D];R.setSize&&R.setSize(E,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(A,E){if(v||A.toneMapping===Ar&&y.length===0)return!1;if(g=E,E!==null){const _=E.width,w=E.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return S===!1&&A.setRenderTarget(o),d=A.toneMapping,A.toneMapping=Ar,!0},this.hasRenderPass=function(){return S},this.end=function(A,E){A.toneMapping=d,v=!0;let _=o,w=a;for(let D=0;D<y.length;D++){const R=y[D];R.enabled!==!1&&(R.render(A,w,_,E),R.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(m!==A.outputColorSpace||x!==A.toneMapping){m=A.outputColorSpace,x=A.toneMapping,h.defines={},ut.getTransfer(m)===gt&&(h.defines.SRGB_TRANSFER="");const D=fb[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(g),A.render(f,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const cM=new bn,hM=new Ko(1,1),fM=new Vy(1),dM=new Ny,pM=new eE,mM=new Hy,pv=[],mv=[],gv=new Float32Array(16),vv=new Float32Array(9),_v=new Float32Array(4);function ra(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=pv[r];if(s===void 0&&(s=new Float32Array(r),pv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yh(n,e){let t=mv[e];t===void 0&&(t=new Int32Array(e),mv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function _b(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;_v.set(i),n.uniformMatrix2fv(this.addr,!1,_v),tn(t,i)}}function xb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;vv.set(i),n.uniformMatrix3fv(this.addr,!1,vv),tn(t,i)}}function yb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;gv.set(i),n.uniformMatrix4fv(this.addr,!1,gv),tn(t,i)}}function Mb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function Eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function Tb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function Rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Mh(n){return n.version===0&&(n.compareFunction=Cy,n.needsUpdate=!0),n}function Cb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Mh(hM):s=cM,t.setTexture2D(e||s,r)}function Pb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||pM,r)}function Lb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Mh(fM):s=mM,t.setTextureCube(e||s,r)}function Ib(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||dM,r)}function Nb(n){switch(n){case 5126:return pb;case 35664:return mb;case 35665:return gb;case 35666:return vb;case 35674:return _b;case 35675:return xb;case 35676:return yb;case 5124:case 35670:return Mb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Eb;case 5125:return Tb;case 36294:return Ab;case 36295:return bb;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Ib}}function Db(n,e){n.uniform1fv(this.addr,e)}function Ub(n,e){const t=ra(e,this.size,2);n.uniform2fv(this.addr,t)}function Fb(n,e){const t=ra(e,this.size,3);n.uniform3fv(this.addr,t)}function Ob(n,e){const t=ra(e,this.size,4);n.uniform4fv(this.addr,t)}function kb(n,e){const t=ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bb(n,e){const t=ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zb(n,e){const t=ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Gb(n,e){n.uniform1iv(this.addr,e)}function Hb(n,e){n.uniform2iv(this.addr,e)}function Vb(n,e){n.uniform3iv(this.addr,e)}function Wb(n,e){n.uniform4iv(this.addr,e)}function Xb(n,e){n.uniform1uiv(this.addr,e)}function Yb(n,e){n.uniform2uiv(this.addr,e)}function qb(n,e){n.uniform3uiv(this.addr,e)}function $b(n,e){n.uniform4uiv(this.addr,e)}function Kb(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Mh(hM):o=cM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Zb(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||pM,s[o])}function Jb(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Mh(fM):o=mM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Qb(n,e,t){const i=this.cache,r=e.length,s=yh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dM,s[o])}function jb(n){switch(n){case 5126:return Db;case 35664:return Ub;case 35665:return Fb;case 35666:return Ob;case 35674:return kb;case 35675:return Bb;case 35676:return zb;case 5124:case 35670:return Gb;case 35667:case 35671:return Hb;case 35668:case 35672:return Vb;case 35669:case 35673:return Wb;case 5125:return Xb;case 36294:return Yb;case 36295:return qb;case 36296:return $b;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Qb}}class e3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nb(t.type)}}class t3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}}class n3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ef=/(\w+)(\])?(\[|\.)?/g;function xv(n,e){n.seq.push(e),n.map[e.id]=e}function i3(n,e,t){const i=n.name,r=i.length;for(Ef.lastIndex=0;;){const s=Ef.exec(i),o=Ef.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){xv(t,u===void 0?new e3(a,n,e):new t3(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new n3(a),xv(t,h)),t=h}}}class fc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);i3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function yv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const r3=37297;let s3=0;function o3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Mv=new et;function a3(n){ut._getMatrix(Mv,ut.workingColorSpace,n);const e=`mat3( ${Mv.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Vc:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+o3(n.getShaderSource(e),a)}else return s}function l3(n,e){const t=a3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const u3={[Sm]:"Linear",[wm]:"Reinhard",[Em]:"Cineon",[mh]:"ACESFilmic",[Am]:"AgX",[bm]:"Neutral",[Tm]:"Custom"};function c3(n,e){const t=u3[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Du=new I;function h3(){ut.getLuminanceCoefficients(Du);const n=Du.x.toFixed(4),e=Du.y.toFixed(4),t=Du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function d3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function p3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ka(n){return n!==""}function wv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ev(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const m3=/^[ \t]*#include +<([\w\d./]+)>/gm;function xp(n){return n.replace(m3,g3)}function g3(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xp(t)}const v3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tv(n){return n.replace(v3,_3)}function _3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Av(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const x3={[oc]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function y3(n){return x3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const M3={[Ml]:"ENVMAP_MODE_REFRACTION"};function S3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":M3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const w3={[ph]:"ENVMAP_BLENDING_MULTIPLY",[xw]:"ENVMAP_BLENDING_MIX",[yw]:"ENVMAP_BLENDING_ADD"};function E3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w3[n.combine]||"ENVMAP_BLENDING_NONE"}function T3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=y3(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=S3(t),h=E3(t),f=f3(t),p=d3(s),m=r.createProgram();let x,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ka).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ka).join(`
`),v.length>0&&(v+=`
`)):(x=[Av(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),v=[Av(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?it.tonemapping_pars_fragment:"",t.toneMapping!==Ar?c3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,l3("linearToOutputTexel",t.outputColorSpace),h3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),o=xp(o),o=wv(o,t),o=Ev(o,t),a=xp(a),a=wv(a,t),a=Ev(a,t),o=Tv(o),a=Tv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===Eg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+x+o,y=d+v+a,S=yv(r,r.VERTEX_SHADER,g),A=yv(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,A),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(R){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(m)||"",H=r.getShaderInfoLog(S)||"",$=r.getShaderInfoLog(A)||"",N=U.trim(),G=H.trim(),ee=$.trim();let W=!0,V=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,A);else{const O=Sv(r,S,"vertex"),Y=Sv(r,A,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+O+`
`+Y)}else N!==""?je("WebGLProgram: Program Info Log:",N):(G===""||ee==="")&&(V=!1);V&&(R.diagnostics={runnable:W,programLog:N,vertexShader:{log:G,prefix:x},fragmentShader:{log:ee,prefix:v}})}r.deleteShader(S),r.deleteShader(A),_=new fc(r,m),w=p3(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,r3)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}let A3=0;class b3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new R3(e),t.set(e,i)),i}}class R3{constructor(e){this.id=A3++,this.code=e,this.usedTimes=0}}function C3(n){return n===Gs||n===zc||n===Gc}function P3(n,e,t,i,r,s){const o=new Dy,a=new b3,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,D,R,U,H){const $=R.fog,N=U.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||G,ee),V=f[_.type];let O=i.precision;_.precision!==null&&(O=i.getMaxPrecision(_.precision),O!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));const Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=Y!==void 0?Y.length:0;let X=0;N.morphAttributes.position!==void 0&&(X=1),N.morphAttributes.normal!==void 0&&(X=2),N.morphAttributes.color!==void 0&&(X=3);let te,k,ie,ue;if(V){const Re=Zi[V];te=Re.vertexShader,k=Re.fragmentShader}else{te=_.vertexShader,k=_.fragmentShader;const Re=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,Re,nt),ie=Re.id,ue=nt.id}const ve=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),de=U.isInstancedMesh===!0,Ce=U.isBatchedMesh===!0,Me=!!_.map,Le=!!_.matcap,Ee=!!W,ne=Ee&&W.isPMREMTexture===!0,le=!!_.aoMap,pe=!!_.lightMap,ge=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,Ie=!!_.displacementMap,Ue=!!_.emissiveMap,$e=!!_.metalnessMap,qe=!!_.roughnessMap,Je=_.anisotropy>0,F=_.clearcoat>0,Mt=_.diffuseRoughness>0,Qe=_.dispersion>0,ct=_.retroreflectivity>0,be=_.iridescence>0,ot=_.sheen>0,Be=_.transmission>0,Ze=Je&&!!_.anisotropyMap,b=F&&!!_.clearcoatMap,M=F&&!!_.clearcoatNormalMap,P=F&&!!_.clearcoatRoughnessMap,K=Mt&&!!_.diffuseRoughnessMap,re=be&&!!_.iridescenceMap,_e=be&&!!_.iridescenceThicknessMap,xe=ot&&!!_.sheenColorMap,se=ot&&!!_.sheenRoughnessMap,ce=!!_.specularMap,fe=!!_.specularColorMap,C=!!_.specularIntensityMap,he=Be&&!!_.transmissionMap,ae=Be&&!!_.thicknessMap,Pe=!!_.gradientMap,Te=!!_.alphaMap,L=_.alphaTest>0,J=!!_.alphaHash,me=!!_.extensions;let q=Ar;_.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(q=n.toneMapping);const we=ne?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,He={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:k,defines:_.defines,customVertexShaderID:ie,customFragmentShaderID:ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:Ce,batchingColor:Ce&&U._colorsTexture!==null,instancing:de,instancingColor:de&&U.instanceColor!==null,instancingMorph:de&&U.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:Le,envMap:Ee,envMapMode:Ee&&W.mapping,envMapPMREM:ne,envMapMaxLod:ne?we.length-1:null,envMapSize:ne?we[0].width:null,aoMap:le,lightMap:pe,bumpMap:ge,normalMap:Se,displacementMap:Ie,emissiveMap:Ue,normalMapObjectSpace:Se&&_.normalMapType===ww,normalMapTangentSpace:Se&&_.normalMapType===qo,packedNormalMap:Se&&_.normalMapType===qo&&C3(_.normalMap.format),metalnessMap:$e,roughnessMap:qe,anisotropy:Je,anisotropyMap:Ze,clearcoat:F,clearcoatMap:b,clearcoatNormalMap:M,clearcoatRoughnessMap:P,diffuseRoughness:Mt,diffuseRoughnessMap:K,dispersion:Qe,retroreflection:ct,iridescence:be,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:ot,sheenColorMap:xe,sheenRoughnessMap:se,specularMap:ce,specularColorMap:fe,specularIntensityMap:C,transmission:Be,transmissionMap:he,thicknessMap:ae,gradientMap:Pe,opaque:_.transparent===!1&&_.blending===Uo&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:L,alphaHash:J,combine:_.combine,mapUv:Me&&p(_.map.channel),aoMapUv:le&&p(_.aoMap.channel),lightMapUv:pe&&p(_.lightMap.channel),bumpMapUv:ge&&p(_.bumpMap.channel),normalMapUv:Se&&p(_.normalMap.channel),displacementMapUv:Ie&&p(_.displacementMap.channel),emissiveMapUv:Ue&&p(_.emissiveMap.channel),metalnessMapUv:$e&&p(_.metalnessMap.channel),roughnessMapUv:qe&&p(_.roughnessMap.channel),anisotropyMapUv:Ze&&p(_.anisotropyMap.channel),clearcoatMapUv:b&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:ce&&p(_.specularMap.channel),specularColorMapUv:fe&&p(_.specularColorMap.channel),specularIntensityMapUv:C&&p(_.specularIntensityMap.channel),transmissionMapUv:he&&p(_.transmissionMap.channel),thicknessMapUv:ae&&p(_.thicknessMap.channel),alphaMapUv:Te&&p(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Se||Je),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Me||Te),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:z,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:X,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===gt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===on,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:me&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&_.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(v(w,_),d(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function v(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function d(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const w=f[_.type];let D;if(w){const R=Zi[w];D=Pl.clone(R.uniforms)}else D=_.uniforms;return D}function y(_,w){let D=c.get(w);return D!==void 0?++D.usedTimes:(D=new T3(n,w,_,r),u.push(D),c.set(w,D)),D}function S(_){if(--_.usedTimes===0){const w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:g,acquireProgram:y,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:E}}function L3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function I3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function bv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,x,v,d){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:v,group:d},n[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=m,g.materialVariant=o(f),g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=v,g.group=d),e++,g}function l(f,p,m,x,v,d,g){g.reversedDepth===!0&&(v=-v);const y=a(f,p,m,x,v,d);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function u(f,p,m,x,v,d){const g=a(f,p,m,x,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(f,p){t.length>1&&t.sort(f||I3),i.length>1&&i.sort(p||bv),r.length>1&&r.sort(p||bv)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function N3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Rv,n.set(i,[o])):r>=s.length?(o=new Rv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function D3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ge};break;case"SpotLight":t={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function U3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let F3=0;function O3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function k3(n){const e=new D3,t=U3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,s=new xt,o=new xt;function a(u){let c=0,h=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,m=0,x=0,v=0,d=0,g=0,y=0,S=0,A=0,E=0,_=0,w=0,D=0,R=0;u.sort(O3);for(let H=0,$=u.length;H<$;H++){const N=u[H],G=N.color,ee=N.intensity,W=N.distance;let V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Gs?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=G.r*ee,h+=G.g*ee,f+=G.b*ee;else if(N.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(N.sh.coefficients[O],ee);R++}else if(N.isSunLight){const O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,Q=t.get(N);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=V;const X=Y.getViewportCount();for(let te=0;te<X;te++)i.sunShadowMatrix[x+te]=Y.getMatrix(te),i.sunShadowCascade[x+te]=Y._cascadeData[te];x+=X,m++}i.sun[p]=O,p++}else if(N.isDirectionalLight){const O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,Q=t.get(N);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.directionalShadow[v]=Q,i.directionalShadowMap[v]=V,i.directionalShadowMatrix[v]=N.shadow.matrix,A++}i.directional[v]=O,v++}else if(N.isSpotLight){const O=e.get(N);O.position.setFromMatrixPosition(N.matrixWorld),O.color.copy(G).multiplyScalar(ee),O.distance=W,O.coneCos=Math.cos(N.angle),O.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),O.decay=N.decay,i.spot[g]=O;const Y=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,Y.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[g]=Y.matrix,N.castShadow){const Q=t.get(N);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.spotShadow[g]=Q,i.spotShadowMap[g]=V,_++}g++}else if(N.isRectAreaLight){const O=e.get(N);O.color.copy(G).multiplyScalar(ee),O.halfWidth.set(N.width*.5,0,0),O.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=O,y++}else if(N.isPointLight){const O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),O.distance=N.distance,O.decay=N.decay,N.castShadow){const Y=N.shadow,Q=t.get(N);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,i.pointShadow[d]=Q,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=N.shadow.matrix,E++}i.point[d]=O,d++}else if(N.isHemisphereLight){const O=e.get(N);O.skyColor.copy(N.color).multiplyScalar(ee),O.groundColor.copy(N.groundColor).multiplyScalar(ee),i.hemi[S]=O,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const U=i.hash;(U.sunLength!==p||U.directionalLength!==v||U.pointLength!==d||U.spotLength!==g||U.rectAreaLength!==y||U.hemiLength!==S||U.numSunShadows!==m||U.numDirectionalShadows!==A||U.numPointShadows!==E||U.numSpotShadows!==_||U.numSpotMaps!==w||U.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=d,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,U.sunLength=p,U.directionalLength=v,U.pointLength=d,U.spotLength=g,U.rectAreaLength=y,U.hemiLength=S,U.numSunShadows=m,U.numDirectionalShadows=A,U.numPointShadows=E,U.numSpotShadows=_,U.numSpotMaps=w,U.numLightProbes=R,i.version=F3++)}function l(u,c){let h=0,f=0,p=0,m=0,x=0,v=0;const d=c.matrixWorldInverse;for(let g=0,y=u.length;g<y;g++){const S=u[g];if(S.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),h++}else if(S.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(S.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),m++}else if(S.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const A=i.hemi[v];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Cv(n){const e=new k3(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function B3(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Cv(n),e.set(r,[a])):s>=o.length?(a=new Cv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const z3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G3=`uniform sampler2D shadow_pass;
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
}`,H3=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],V3=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Pv=new xt,Ea=new I,Tf=new I;function W3(n,e,t){let i=new Tl;const r=new ye,s=new ye,o=new Nt,a=new tT,l=new nT,u={},c=t.maxTextureSize,h={[zs]:un,[un]:zs,[on]:on},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:z3,fragmentShader:G3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Ot;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ke(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let d=this.type;this.render=function(E,_,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===vy&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oc);const D=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ns),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const $=d!==this.type;$&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=E.length;N<G;N++){const ee=E[N],W=ee.shadow;if(W===void 0){je("WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const V=W.getFrameExtents();r.multiply(V),s.copy(W.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/V.x),r.x=s.x*V.x,W.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/V.y),r.y=s.y*V.y,W.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=O,W.map===null||$===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Fa){if(ee.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new kn(r.x,r.y,{format:Gs,type:On,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),W.map.texture.name=ee.name+".shadowMap",W.map.depthTexture=new Ko(r.x,r.y,Fi),W.map.depthTexture.name=ee.name+".shadowMapDepth",W.map.depthTexture.format=hs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn}else ee.isPointLight?(W.map=new Zm(r.x),W.map.depthTexture=new Vy(r.x,ir)):(W.map=new kn(r.x,r.y),W.map.depthTexture=new Ko(r.x,r.y,ir)),W.map.depthTexture.name=ee.name+".shadowMap",W.map.depthTexture.format=hs,this.type===oc?(W.map.depthTexture.compareFunction=O?Ry:by,W.map.depthTexture.minFilter=Xn,W.map.depthTexture.magFilter=Xn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);const Y=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ee.isPointLight!==!0&&W.updateMatrices(ee,w);const Q=W.camera.layers.mask&4294967294?W.camera.layers:w.layers;for(let X=0;X<Y;X++){const te=W.getCamera(X);if(ee.isPointLight){const k=W.camera,ie=W.matrix,ue=ee.distance||k.far;ue!==k.far&&(k.far=ue,k.updateProjectionMatrix()),Ea.setFromMatrixPosition(ee.matrixWorld),k.position.copy(Ea),Tf.copy(k.position),Tf.add(H3[X]),k.up.copy(V3[X]),k.lookAt(Tf),k.updateMatrixWorld(),ie.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Pv.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Pv,k.coordinateSystem,k.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,X),n.clear();else{X===0&&(n.setRenderTarget(W.map),n.clear());const k=W.getViewport(X);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),H.viewport(o)}i=W.getFrustum(X),S(_,w,te,ee,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Fa&&g(W,w),W.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(D,R,U)};function g(E,_){const w=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new kn(r.x,r.y,{format:Gs,type:On}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,w,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,w,p,x,null)}function y(E,_,w,D){let R=null;const U=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)R=U;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const H=R.uuid,$=_.uuid;let N=u[H];N===void 0&&(N={},u[H]=N);let G=N[$];G===void 0&&(G=R.clone(),N[$]=G,_.addEventListener("dispose",A)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,D===Fa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const H=n.properties.get(R);H.light=w}return R}function S(E,_,w,D,R,U){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Fa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const N=e.update(E),G=E.material;if(Array.isArray(G)){const ee=N.groups;for(let W=0,V=ee.length;W<V;W++){const O=ee[W],Y=G[O.materialIndex];if(Y&&Y.visible){const Q=y(E,Y,D,U);E.onBeforeShadow(n,E,_,w,N,Q,O),n.renderBufferDirect(w,null,N,Q,E,O),E.onAfterShadow(n,E,_,w,N,Q,O)}}}else if(G.visible){const ee=y(E,G,D,U);E.onBeforeShadow(n,E,_,w,N,ee,null),n.renderBufferDirect(w,null,N,ee,E,null),E.onAfterShadow(n,E,_,w,N,ee,null)}}const $=E.children;for(let N=0,G=$.length;N<G;N++)S($[N],_,w,D,R,U)}function A(E){E.target.removeEventListener("dispose",A);for(const w in u){const D=u[w],R=E.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function X3(n,e){function t(){let C=!1;const he=new Nt;let ae=null;const Pe=new Nt(0,0,0,0);return{setMask:function(Te){ae!==Te&&!C&&(n.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){C=Te},setClear:function(Te,L,J,me,q){q===!0&&(Te*=me,L*=me,J*=me),he.set(Te,L,J,me),Pe.equals(he)===!1&&(n.clearColor(Te,L,J,me),Pe.copy(he))},reset:function(){C=!1,ae=null,Pe.set(-1,0,0,0)}}}function i(){let C=!1,he=!1,ae=null,Pe=null,Te=null;return{setReversed:function(L){if(he!==L){const J=e.get("EXT_clip_control");L?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),he=L;const me=Te;Te=null,this.setClear(me)}},getReversed:function(){return he},setTest:function(L){L?z(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(L){ae!==L&&!C&&(n.depthMask(L),ae=L)},setFunc:function(L){if(he&&(L=Nw[L]),Pe!==L){switch(L){case Ld:n.depthFunc(n.NEVER);break;case Id:n.depthFunc(n.ALWAYS);break;case Nd:n.depthFunc(n.LESS);break;case yl:n.depthFunc(n.LEQUAL);break;case Dd:n.depthFunc(n.EQUAL);break;case Ud:n.depthFunc(n.GEQUAL);break;case Fd:n.depthFunc(n.GREATER);break;case Od:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=L}},setLocked:function(L){C=L},setClear:function(L){Te!==L&&(Te=L,he&&(L=1-L),n.clearDepth(L))},reset:function(){C=!1,ae=null,Pe=null,Te=null,he=!1}}}function r(){let C=!1,he=null,ae=null,Pe=null,Te=null,L=null,J=null,me=null,q=null;return{setTest:function(we){C||(we?z(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(we){he!==we&&!C&&(n.stencilMask(we),he=we)},setFunc:function(we,He,Re){(ae!==we||Pe!==He||Te!==Re)&&(n.stencilFunc(we,He,Re),ae=we,Pe=He,Te=Re)},setOp:function(we,He,Re){(L!==we||J!==He||me!==Re)&&(n.stencilOp(we,He,Re),L=we,J=He,me=Re)},setLocked:function(we){C=we},setClear:function(we){q!==we&&(n.clearStencil(we),q=we)},reset:function(){C=!1,he=null,ae=null,Pe=null,Te=null,L=null,J=null,me=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,m=[],x=null,v=!1,d=null,g=null,y=null,S=null,A=null,E=null,_=null,w=new Ge(0,0,0),D=0,R=!1,U=null,H=null,$=null,N=null,G=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,V=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=V>=2);let Y=null,Q={};const X=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),k=new Nt().fromArray(X),ie=new Nt().fromArray(te);function ue(C,he,ae,Pe){const Te=new Uint8Array(4),L=n.createTexture();n.bindTexture(C,L),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ae;J++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(he+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return L}const ve={};ve[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(yl),ge(!1),Se(Mg),z(n.CULL_FACE),le(Ns);function z(C){c[C]!==!0&&(n.enable(C),c[C]=!0)}function de(C){c[C]!==!1&&(n.disable(C),c[C]=!1)}function Ce(C,he){return f[C]!==he?(n.bindFramebuffer(C,he),f[C]=he,C===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=he),C===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Me(C,he){let ae=m,Pe=!1;if(C){ae=p.get(he),ae===void 0&&(ae=[],p.set(he,ae));const Te=C.textures;if(ae.length!==Te.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let L=0,J=Te.length;L<J;L++)ae[L]=n.COLOR_ATTACHMENT0+L;ae.length=Te.length,Pe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ae)}function Le(C){return x!==C?(n.useProgram(C),x=C,!0):!1}const Ee={[po]:n.FUNC_ADD,[nw]:n.FUNC_SUBTRACT,[iw]:n.FUNC_REVERSE_SUBTRACT};Ee[rw]=n.MIN,Ee[sw]=n.MAX;const ne={[ow]:n.ZERO,[aw]:n.ONE,[lw]:n.SRC_COLOR,[_y]:n.SRC_ALPHA,[pw]:n.SRC_ALPHA_SATURATE,[fw]:n.DST_COLOR,[cw]:n.DST_ALPHA,[uw]:n.ONE_MINUS_SRC_COLOR,[xy]:n.ONE_MINUS_SRC_ALPHA,[dw]:n.ONE_MINUS_DST_COLOR,[hw]:n.ONE_MINUS_DST_ALPHA,[mw]:n.CONSTANT_COLOR,[gw]:n.ONE_MINUS_CONSTANT_COLOR,[vw]:n.CONSTANT_ALPHA,[_w]:n.ONE_MINUS_CONSTANT_ALPHA};function le(C,he,ae,Pe,Te,L,J,me,q,we){if(C===Ns){v===!0&&(de(n.BLEND),v=!1);return}if(v===!1&&(z(n.BLEND),v=!0),C!==tw){if(C!==d||we!==R){if((g!==po||A!==po)&&(n.blendEquation(n.FUNC_ADD),g=po,A=po),we)switch(C){case Uo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.ONE,n.ONE);break;case Sg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",C);break}else switch(C){case Uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sg:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wg:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",C);break}y=null,S=null,E=null,_=null,w.set(0,0,0),D=0,d=C,R=we}return}Te=Te||he,L=L||ae,J=J||Pe,(he!==g||Te!==A)&&(n.blendEquationSeparate(Ee[he],Ee[Te]),g=he,A=Te),(ae!==y||Pe!==S||L!==E||J!==_)&&(n.blendFuncSeparate(ne[ae],ne[Pe],ne[L],ne[J]),y=ae,S=Pe,E=L,_=J),(me.equals(w)===!1||q!==D)&&(n.blendColor(me.r,me.g,me.b,q),w.copy(me),D=q),d=C,R=!1}function pe(C,he){C.side===on?de(n.CULL_FACE):z(n.CULL_FACE);let ae=C.side===un;he&&(ae=!ae),ge(ae),C.blending===Uo&&C.transparent===!1?le(Ns):le(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),s.setMask(C.colorWrite);const Pe=C.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ue(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(C){U!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),U=C)}function Se(C){C!==j1?(z(n.CULL_FACE),C!==H&&(C===Mg?n.cullFace(n.BACK):C===ew?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),H=C}function Ie(C){C!==$&&(W&&n.lineWidth(C),$=C)}function Ue(C,he,ae){C?(z(n.POLYGON_OFFSET_FILL),(N!==he||G!==ae)&&(N=he,G=ae,o.getReversed()&&(he=-he,ae=-ae),n.polygonOffset(he,ae))):de(n.POLYGON_OFFSET_FILL)}function $e(C){C?z(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function qe(C){C===void 0&&(C=n.TEXTURE0+ee-1),Y!==C&&(n.activeTexture(C),Y=C)}function Je(C,he,ae){ae===void 0&&(Y===null?ae=n.TEXTURE0+ee-1:ae=Y);let Pe=Q[ae];Pe===void 0&&(Pe={type:void 0,texture:void 0},Q[ae]=Pe),(Pe.type!==C||Pe.texture!==he)&&(Y!==ae&&(n.activeTexture(ae),Y=ae),n.bindTexture(C,he||ve[C]),Pe.type=C,Pe.texture=he)}function F(){const C=Q[Y];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function ct(){try{n.texSubImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function be(){try{n.texSubImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function Ze(){try{n.texStorage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function b(){try{n.texStorage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function M(){try{n.texImage2D(...arguments)}catch(C){dt("WebGLState:",C)}}function P(){try{n.texImage3D(...arguments)}catch(C){dt("WebGLState:",C)}}function K(C){return h[C]!==void 0?h[C]:n.getParameter(C)}function re(C,he){h[C]!==he&&(n.pixelStorei(C,he),h[C]=he)}function _e(C){k.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),k.copy(C))}function xe(C){ie.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ie.copy(C))}function se(C,he){let ae=u.get(he);ae===void 0&&(ae=new WeakMap,u.set(he,ae));let Pe=ae.get(C);Pe===void 0&&(Pe=n.getUniformBlockIndex(he,C.name),n.uniformBlockBinding(he,Pe,Pe),ae.set(C,Pe))}function ce(C,he,ae){const Te=u.get(he).get(C);l[Te]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ae),l[Te]=ae)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},Y=null,Q={},f={},l={},p=new WeakMap,m=[],x=null,v=!1,d=null,g=null,y=null,S=null,A=null,E=null,_=null,w=new Ge(0,0,0),D=0,R=!1,U=null,H=null,$=null,N=null,G=null,k.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:z,disable:de,bindFramebuffer:Ce,drawBuffers:Me,useProgram:Le,setBlending:le,setMaterial:pe,setFlipSided:ge,setCullFace:Se,setLineWidth:Ie,setPolygonOffset:Ue,setScissorTest:$e,activeTexture:qe,bindTexture:Je,unbindTexture:F,compressedTexImage2D:Mt,compressedTexImage3D:Qe,texImage2D:M,texImage3D:P,pixelStorei:re,getParameter:K,updateUBOMapping:se,uniformBlockBinding:ce,texStorage2D:Ze,texStorage3D:b,texSubImage2D:ct,texSubImage3D:be,compressedTexSubImage2D:ot,compressedTexSubImage3D:Be,scissor:_e,viewport:xe,reset:fe}}function Y3(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ye,c=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,x=new FinalizationRegistry(b=>m.delete(b));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,M){return v?new OffscreenCanvas(b,M):Wc("canvas")}function g(b,M,P){let K=1;const re=Ze(b);if((re.width>P||re.height>P)&&(K=P/Math.max(re.width,re.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const _e=Math.floor(K*re.width),xe=Math.floor(K*re.height);f===void 0&&(f=d(_e,xe));const se=M?d(_e,xe):f;return se.width=_e,se.height=xe,se.getContext("2d").drawImage(b,0,0,_e,xe),je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+xe+")."),se}else return"data"in b&&je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),b;return b}function y(b){return b.generateMipmaps}function S(b){n.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(b,M,P,K,re,_e=!1){if(b!==null){if(n[b]!==void 0)return n[b];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let xe;K&&(xe=e.get("EXT_texture_norm16"),xe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===n.RED&&(P===n.FLOAT&&(se=n.R32F),P===n.HALF_FLOAT&&(se=n.R16F),P===n.UNSIGNED_BYTE&&(se=n.R8),P===n.UNSIGNED_SHORT&&xe&&(se=xe.R16_EXT),P===n.SHORT&&xe&&(se=xe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(se=n.R8UI),P===n.UNSIGNED_SHORT&&(se=n.R16UI),P===n.UNSIGNED_INT&&(se=n.R32UI),P===n.BYTE&&(se=n.R8I),P===n.SHORT&&(se=n.R16I),P===n.INT&&(se=n.R32I)),M===n.RG&&(P===n.FLOAT&&(se=n.RG32F),P===n.HALF_FLOAT&&(se=n.RG16F),P===n.UNSIGNED_BYTE&&(se=n.RG8),P===n.UNSIGNED_SHORT&&xe&&(se=xe.RG16_EXT),P===n.SHORT&&xe&&(se=xe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(se=n.RG8UI),P===n.UNSIGNED_SHORT&&(se=n.RG16UI),P===n.UNSIGNED_INT&&(se=n.RG32UI),P===n.BYTE&&(se=n.RG8I),P===n.SHORT&&(se=n.RG16I),P===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(se=n.RGB8UI),P===n.UNSIGNED_SHORT&&(se=n.RGB16UI),P===n.UNSIGNED_INT&&(se=n.RGB32UI),P===n.BYTE&&(se=n.RGB8I),P===n.SHORT&&(se=n.RGB16I),P===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),P===n.UNSIGNED_INT&&(se=n.RGBA32UI),P===n.BYTE&&(se=n.RGBA8I),P===n.SHORT&&(se=n.RGBA16I),P===n.INT&&(se=n.RGBA32I)),M===n.RGB&&(P===n.UNSIGNED_SHORT&&xe&&(se=xe.RGB16_EXT),P===n.SHORT&&xe&&(se=xe.RGB16_SNORM_EXT),P===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),M===n.RGBA){const ce=_e?Vc:ut.getTransfer(re);P===n.FLOAT&&(se=n.RGBA32F),P===n.HALF_FLOAT&&(se=n.RGBA16F),P===n.UNSIGNED_BYTE&&(se=ce===gt?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT&&xe&&(se=xe.RGBA16_EXT),P===n.SHORT&&xe&&(se=xe.RGBA16_SNORM_EXT),P===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(b,M){let P;return b?M===null||M===ir||M===Yo?P=n.DEPTH24_STENCIL8:M===Fi?P=n.DEPTH32F_STENCIL8:M===wl&&(P=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ir||M===Yo?P=n.DEPTH_COMPONENT24:M===Fi?P=n.DEPTH_COMPONENT32F:M===wl&&(P=n.DEPTH_COMPONENT16),P}function w(b,M){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==mn&&b.minFilter!==Xn?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function D(b){const M=new WeakRef(b);i.get(b).__ref=M,m.add(M),x.register(b,M,M)}function R(b){const M=i.get(b).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function U(b){$(b.target)}function H(b){N(b.target)}function $(b){b.removeEventListener("dispose",U),R(b),ee(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function N(b){b.removeEventListener("dispose",H),R(b),V(b)}function G(){for(const b of m){const M=b.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):$(M))}m.clear(),h.clear()}function ee(b){const M=i.get(b);if(M.__webglInit===void 0)return;const P=b.source,K=p.get(P);if(K){const re=K[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&W(b),Object.keys(K).length===0&&p.delete(P)}i.remove(b)}function W(b){const M=i.get(b);n.deleteTexture(M.__webglTexture);const P=b.source,K=p.get(P);delete K[M.__cacheKey],o.memory.textures--}function V(b){const M=i.get(b);M.__depthDisposeCallback&&M.__depthDisposeCallback();const P=b.depthTexture;if(P&&P.renderTarget===b&&$(P),b.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let _e=0;_e<M.__webglFramebuffer[re].length;_e++)n.deleteFramebuffer(M.__webglFramebuffer[re][_e]);else n.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)n.deleteFramebuffer(M.__webglFramebuffer[re]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const K=b.textures;for(let re=0,_e=K.length;re<_e;re++){const xe=i.get(K[re]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(K[re])}i.remove(b)}let O=0;function Y(){O=0}function Q(){return O}function X(b){O=b}function te(){const b=O;return b>=r.maxTextures&&je("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,b}function k(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.mipmapsAutoUpdate),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function ie(b,M){const P=i.get(b);if(b.isVideoTexture&&ot(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&P.__version!==b.version){const K=b.image;if(K===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(P,b,M);return}}else b.isExternalTexture&&(P.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+M)}function ue(b,M){const P=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){pe(P,b,M);return}else b.isExternalTexture&&(P.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+M)}function ve(b,M){const P=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){pe(P,b,M);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+M)}function z(b,M){const P=i.get(b);if(b.version>0&&P.__version!==b.version){ge(P,b,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+M)}const de={[Sl]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[kd]:n.MIRRORED_REPEAT},Ce={[mn]:n.NEAREST,[Mw]:n.NEAREST_MIPMAP_NEAREST,[su]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Zh]:n.LINEAR_MIPMAP_NEAREST,[Jr]:n.LINEAR_MIPMAP_LINEAR},Me={[Tw]:n.NEVER,[Cy]:n.ALWAYS,[Aw]:n.LESS,[by]:n.LEQUAL,[bw]:n.EQUAL,[Ry]:n.GEQUAL,[Rw]:n.GREATER,[Cw]:n.NOTEQUAL};function Le(b,M){if(M.type===Fi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Xn||M.magFilter===Zh||M.magFilter===su||M.magFilter===Jr||M.minFilter===Xn||M.minFilter===Zh||M.minFilter===su||M.minFilter===Jr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,de[M.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,de[M.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,de[M.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Ce[M.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Ce[M.minFilter]),M.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==su&&M.minFilter!==Jr||M.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ee(b,M){let P=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",U),D(M));const K=M.source;let re=p.get(K);re===void 0&&(re={},p.set(K,re));const _e=k(M);if(_e!==b.__cacheKey){re[_e]===void 0&&(re[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,P=!0),re[_e].usedTimes++;const xe=re[b.__cacheKey];xe!==void 0&&(re[b.__cacheKey].usedTimes--,xe.usedTimes===0&&W(M)),b.__cacheKey=_e,b.__webglTexture=re[_e].texture}return P}function ne(b,M,P){return Math.floor(Math.floor(b/P)/M)}function le(b,M,P,K){const _e=b.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,P,K,M.data);else{_e.sort((C,he)=>C.start-he.start);let xe=0;for(let C=1;C<_e.length;C++){const he=_e[xe],ae=_e[C],Pe=he.start+he.count,Te=ne(ae.start,M.width,4),L=ne(he.start,M.width,4);ae.start<=Pe+1&&Te===L&&ne(ae.start+ae.count-1,M.width,4)===Te?he.count=Math.max(he.count,ae.start+ae.count-he.start):(++xe,_e[xe]=ae)}_e.length=xe+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let C=0,he=_e.length;C<he;C++){const ae=_e[C],Pe=Math.floor(ae.start/4),Te=Math.ceil(ae.count/4),L=Pe%M.width,J=Math.floor(Pe/M.width),me=Te,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,L),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,L,J,me,q,P,K,M.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function pe(b,M,P){let K=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=n.TEXTURE_3D);const re=Ee(b,M),_e=M.source;t.bindTexture(K,b.__webglTexture,n.TEXTURE0+P);const xe=i.get(_e);if(_e.version!==xe.__version||re===!0){if(t.activeTexture(n.TEXTURE0+P),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const q=ut.getPrimaries(ut.workingColorSpace),we=M.colorSpace===$r?null:ut.getPrimaries(M.colorSpace),He=M.colorSpace===$r||q===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=g(M.image,!1,r.maxTextureSize);ce=Be(M,ce);const fe=s.convert(M.format,M.colorSpace),C=s.convert(M.type);let he=E(M.internalFormat,fe,C,M.normalized,M.colorSpace,M.isVideoTexture);Le(K,M);let ae;const Pe=M.mipmaps,Te=M.isVideoTexture!==!0,L=xe.__version===void 0||re===!0,J=_e.dataReady,me=w(M,ce);if(M.isDepthTexture)he=_(M.format===Qr,M.type),L&&(Te?t.texStorage2D(n.TEXTURE_2D,1,he,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,he,ce.width,ce.height,0,fe,C,null));else if(M.isDataTexture)if(Pe.length>0){Te&&L&&t.texStorage2D(n.TEXTURE_2D,me,he,Pe[0].width,Pe[0].height);for(let q=0,we=Pe.length;q<we;q++)ae=Pe[q],Te?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ae.width,ae.height,fe,C,ae.data):t.texImage2D(n.TEXTURE_2D,q,he,ae.width,ae.height,0,fe,C,ae.data);M.generateMipmaps=!1}else Te?(L&&t.texStorage2D(n.TEXTURE_2D,me,he,ce.width,ce.height),J&&le(M,ce,fe,C)):t.texImage2D(n.TEXTURE_2D,0,he,ce.width,ce.height,0,fe,C,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Te&&L&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,he,Pe[0].width,Pe[0].height,ce.depth);for(let q=0,we=Pe.length;q<we;q++)if(ae=Pe[q],M.format!==Qi)if(fe!==null)if(Te){if(J)if(M.layerUpdates.size>0){const He=uv(ae.width,ae.height,M.format,M.type);for(const Re of M.layerUpdates){const nt=ae.data.subarray(Re*He/ae.data.BYTES_PER_ELEMENT,(Re+1)*He/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Re,ae.width,ae.height,1,fe,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ae.width,ae.height,ce.depth,fe,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,he,ae.width,ae.height,ce.depth,0,ae.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ae.width,ae.height,ce.depth,fe,C,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,he,ae.width,ae.height,ce.depth,0,fe,C,ae.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Te&&L&&t.texStorage2D(n.TEXTURE_2D,me,he,Pe[0].width,Pe[0].height);for(let q=0,we=Pe.length;q<we;q++)ae=Pe[q],M.format!==Qi?fe!==null?Te?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ae.width,ae.height,fe,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,q,he,ae.width,ae.height,0,ae.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ae.width,ae.height,fe,C,ae.data):t.texImage2D(n.TEXTURE_2D,q,he,ae.width,ae.height,0,fe,C,ae.data)}else if(M.isDataArrayTexture)if(Te){if(L&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,he,ce.width,ce.height,ce.depth),J)if(M.layerUpdates.size>0){const q=uv(ce.width,ce.height,M.format,M.type);for(const we of M.layerUpdates){const He=ce.data.subarray(we*q/ce.data.BYTES_PER_ELEMENT,(we+1)*q/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,ce.width,ce.height,1,fe,C,He)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,fe,C,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,ce.width,ce.height,ce.depth,0,fe,C,ce.data);else if(M.isData3DTexture)Te?(L&&t.texStorage3D(n.TEXTURE_3D,me,he,ce.width,ce.height,ce.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,fe,C,ce.data)):t.texImage3D(n.TEXTURE_3D,0,he,ce.width,ce.height,ce.depth,0,fe,C,ce.data);else if(M.isFramebufferTexture){if(L)if(Te)t.texStorage2D(n.TEXTURE_2D,me,he,ce.width,ce.height);else{let q=ce.width,we=ce.height;for(let He=0;He<me;He++)t.texImage2D(n.TEXTURE_2D,He,he,q,we,0,fe,C,null),q>>=1,we>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),ce.parentNode!==q){q.appendChild(ce),h.add(M),q.onpaint=we=>{const He=we.changedElements;for(const Re of h)He.includes(Re.image)&&(Re.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ce);else{const He=n.RGBA,Re=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,Re,nt,ce)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Te&&L){const q=Ze(Pe[0]);t.texStorage2D(n.TEXTURE_2D,me,he,q.width,q.height)}for(let q=0,we=Pe.length;q<we;q++)ae=Pe[q],Te?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,fe,C,ae):t.texImage2D(n.TEXTURE_2D,q,he,fe,C,ae);M.generateMipmaps=!1}else if(Te){if(L){const q=Ze(ce);t.texStorage2D(n.TEXTURE_2D,me,he,q.width,q.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,C,ce)}else t.texImage2D(n.TEXTURE_2D,0,he,fe,C,ce);y(M)&&M.mipmapsAutoUpdate===!0&&S(K),xe.__version=_e.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function ge(b,M,P){if(M.image.length!==6)return;const K=Ee(b,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+P);const _e=i.get(re);if(re.version!==_e.__version||K===!0){t.activeTexture(n.TEXTURE0+P);const xe=ut.getPrimaries(ut.workingColorSpace),se=M.colorSpace===$r?null:ut.getPrimaries(M.colorSpace),ce=M.colorSpace===$r||xe===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const fe=M.isCompressedTexture||M.image[0].isCompressedTexture,C=M.image[0]&&M.image[0].isDataTexture,he=[];for(let Re=0;Re<6;Re++)!fe&&!C?he[Re]=g(M.image[Re],!0,r.maxCubemapSize):he[Re]=C?M.image[Re].image:M.image[Re],he[Re]=Be(M,he[Re]);const ae=he[0],Pe=s.convert(M.format,M.colorSpace),Te=s.convert(M.type);let L=E(M.internalFormat,Pe,Te,M.normalized,M.colorSpace);const J=M.isVideoTexture!==!0,me=_e.__version===void 0||K===!0,q=re.dataReady;let we=w(M,ae);Le(n.TEXTURE_CUBE_MAP,M);let He;if(M.isDepthTexture){if(L=_(M.format===Qr,M.type),me)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,L,ae.width,ae.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,L,ae.width,ae.height,0,Pe,Te,null)}else if(fe){J&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,L,ae.width,ae.height);for(let Re=0;Re<6;Re++){He=he[Re].mipmaps;for(let nt=0;nt<He.length;nt++){const St=He[nt];M.format!==Qi?Pe!==null?J?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,St.width,St.height,Pe,St.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,L,St.width,St.height,0,St.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,St.width,St.height,Pe,Te,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,L,St.width,St.height,0,Pe,Te,St.data)}}}else{if(He=M.mipmaps,J&&me){He.length>0&&we++;const Re=Ze(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,L,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(C){J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,he[Re].width,he[Re].height,Pe,Te,he[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,L,he[Re].width,he[Re].height,0,Pe,Te,he[Re].data);for(let nt=0;nt<He.length;nt++){const Rt=He[nt].image[Re].image;J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,Rt.width,Rt.height,Pe,Te,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,L,Rt.width,Rt.height,0,Pe,Te,Rt.data)}}else{J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Pe,Te,he[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,L,Pe,Te,he[Re]);for(let nt=0;nt<He.length;nt++){const St=He[nt];J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,Pe,Te,St.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,L,Pe,Te,St.image[Re])}}}y(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),_e.__version=re.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Se(b,M,P,K,re,_e){const xe=s.convert(P.format,P.colorSpace),se=s.convert(P.type),ce=E(P.internalFormat,xe,se,P.normalized,P.colorSpace),fe=i.get(M),C=i.get(P);if(C.__renderTarget=M,!fe.__hasExternalTextures){const he=Math.max(1,M.width>>_e),ae=Math.max(1,M.height>>_e);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,_e,ce,he,ae,M.depth,0,xe,se,null):t.texImage2D(re,_e,ce,he,ae,0,xe,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,re,C.__webglTexture,0,ct(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,re,C.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(b,M,P){if(n.bindRenderbuffer(n.RENDERBUFFER,b),M.depthBuffer){const K=M.depthTexture,re=K&&K.isDepthTexture?K.type:null,_e=_(M.stencilBuffer,re),xe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(M),_e,M.width,M.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(M),_e,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,_e,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,b)}else{const K=M.textures;for(let re=0;re<K.length;re++){const _e=K[re],xe=s.convert(_e.format,_e.colorSpace),se=s.convert(_e.type),ce=E(_e.internalFormat,xe,se,_e.normalized,_e.colorSpace);be(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(M),ce,M.width,M.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(M),ce,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ce,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(b,M,P){const K=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(M.depthTexture);re.__renderTarget=M;const _e=K?M.depthTexture.image[0]:M.depthTexture.image;(!re.__webglTexture||_e.width!==M.width||_e.height!==M.height)&&(_e.width=M.width,_e.height=M.height,M.depthTexture.needsUpdate=!0),K?z(M.depthTexture,0):ie(M.depthTexture,0);const xe=re.__webglTexture,se=ct(M),ce=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+P:n.TEXTURE_2D,fe=M.depthTexture.format===Qr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===hs)be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ce,xe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ce,xe,0);else if(M.depthTexture.format===Qr)be(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ce,xe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ce,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(b){const M=i.get(b),P=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const K=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",re)};K.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=K}if(b.depthTexture&&!M.__autoAllocateDepthBuffer)if(P)for(let K=0;K<6;K++)Ue(M.__webglFramebuffer[K],b,K);else b.texture.mipmaps.length>0?Ue(M.__webglFramebuffer[0],b,0):Ue(M.__webglFramebuffer,b,0);else if(P){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=n.createRenderbuffer(),Ie(M.__webglDepthbuffer[K],b,!1);else{const re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,_e)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ie(M.__webglDepthbuffer,b,!1);else{const re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(b,M,P){const K=i.get(b);M!==void 0&&Se(K.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&$e(b)}function Je(b){const M=b.texture,P=i.get(b),K=i.get(M);b.addEventListener("dispose",H),D(b);const re=b.textures,_e=b.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=M.version,o.memory.textures++),_e){P.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){P.__webglFramebuffer[se]=[];for(let ce=0;ce<M.mipmaps.length;ce++)P.__webglFramebuffer[se][ce]=n.createFramebuffer()}else P.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps.length>0){P.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)P.__webglFramebuffer[se]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(xe)for(let se=0,ce=re.length;se<ce;se++){const fe=i.get(re[se]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&be(b)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let se=0;se<re.length;se++){const ce=re[se];P.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[se]);const fe=s.convert(ce.format,ce.colorSpace),C=s.convert(ce.type),he=E(ce.internalFormat,fe,C,ce.normalized,ce.colorSpace,b.isXRRenderTarget===!0),ae=ct(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,he,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,P.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(P.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Le(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Se(P.__webglFramebuffer[se][ce],b,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce);else Se(P.__webglFramebuffer[se],b,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let se=0,ce=re.length;se<ce;se++){const fe=re[se],C=i.get(fe);let he=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(he=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,C.__webglTexture),Le(he,fe),Se(P.__webglFramebuffer,b,fe,n.COLOR_ATTACHMENT0+se,he,0),y(fe)&&S(he)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,K.__webglTexture),Le(se,M),M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Se(P.__webglFramebuffer[ce],b,M,n.COLOR_ATTACHMENT0,se,ce);else Se(P.__webglFramebuffer,b,M,n.COLOR_ATTACHMENT0,se,0);y(M)?S(se):M.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&$e(b)}function F(b){const M=b.textures;for(let P=0,K=M.length;P<K;P++){const re=M[P];if(y(re)&&re.mipmapsAutoUpdate===!0){const _e=A(b),xe=i.get(re).__webglTexture;t.bindTexture(_e,xe),S(_e),t.unbindTexture()}}}const Mt=[];function Qe(b){if(b.samples>0){if(be(b)===!1){const M=b.textures,P=b.width,K=b.height;let re=n.COLOR_BUFFER_BIT;const _e=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(b),se=M.length>1;if(se)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const C=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,P,K,0,0,P,K,re,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+fe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Mt.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const C=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const M=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ct(b){return Math.min(r.maxSamples,b.samples)}function be(b){const M=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ot(b){const M=o.render.frame;c.get(b)!==M&&(c.set(b,M),b.update())}function Be(b,M){const P=b.colorSpace,K=b.format,re=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||P!==Hc&&P!==$r&&(ut.getTransfer(P)===gt?(K!==Qi||re!==si)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",P)),M}function Ze(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=X,this.setTexture2D=ie,this.setTexture2DArray=ue,this.setTexture3D=ve,this.setTextureCube=z,this.rebindTextures=qe,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=be,this.dispose=G}function q3(n,e){function t(i,r=$r){let s;const o=ut.getTransfer(r);if(i===si)return n.UNSIGNED_BYTE;if(i===Cm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ey)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===My)return n.BYTE;if(i===Sy)return n.SHORT;if(i===wl)return n.UNSIGNED_SHORT;if(i===Rm)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Ty)return n.ALPHA;if(i===Ay)return n.RGB;if(i===Qi)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===Lm)return n.RED;if(i===Im)return n.RED_INTEGER;if(i===Gs)return n.RG;if(i===Nm)return n.RG_INTEGER;if(i===Dm)return n.RGBA_INTEGER;if(i===ac||i===lc||i===uc||i===cc)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bd||i===zd||i===Gd||i===Hd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vd||i===Wd||i===Xd||i===Yd||i===qd||i===zc||i===$d)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vd||i===Wd)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yd)return s.COMPRESSED_R11_EAC;if(i===qd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===zc)return s.COMPRESSED_RG11_EAC;if(i===$d)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===op||i===ap||i===lp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Kd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ep)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tp)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===np)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ip)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rp)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sp)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===op)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ap)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lp)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===up||i===cp||i===hp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===up)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fp||i===dp||i===Gc||i===pp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===dp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const $3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K3=`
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

}`;class Z3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Wy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new an({vertexShader:$3,fragmentShader:K3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J3 extends Xs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",v=new Z3,d={},g=t.getContextAttributes();let y=null,S=null;const A=[],E=[],_=new ye;let w=null,D=null;const R=new Vn;R.viewport=new Nt;const U=new Vn;U.viewport=new Nt;const H=[R,U],$=new aT;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ie=A[k];return ie===void 0&&(ie=new rf,A[k]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(k){let ie=A[k];return ie===void 0&&(ie=new rf,A[k]=ie),ie.getGripSpace()},this.getHand=function(k){let ie=A[k];return ie===void 0&&(ie=new rf,A[k]=ie),ie.getHandSpace()};function ee(k){const ie=E.indexOf(k.inputSource);if(ie===-1)return;const ue=A[ie];ue!==void 0&&(ue.update(k.inputSource,k.frame,u||o),ue.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",V);for(let k=0;k<A.length;k++){const ie=E[k];ie!==null&&(E[k]=null,A[k].disconnect(ie))}N=null,G=null,v.reset();for(const k in d)delete d[k];if(e.setRenderTarget(y),p=null,f=null,h=null,r=null,S=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),D!==null){const k=D.camera;k.fov=D.fov,k.zoom=D.zoom,k.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(k){u=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",W),r.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ve=null,z=null;g.depth&&(z=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=g.stencil?Qr:hs,ve=g.stencil?Yo:ir);const de={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(de),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new kn(f.textureWidth,f.textureHeight,{format:Qi,type:si,depthTexture:new Ko(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new kn(p.framebufferWidth,p.framebufferHeight,{format:Qi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(k){for(let ie=0;ie<k.removed.length;ie++){const ue=k.removed[ie],ve=E.indexOf(ue);ve>=0&&(E[ve]=null,A[ve].disconnect(ue))}for(let ie=0;ie<k.added.length;ie++){const ue=k.added[ie];let ve=E.indexOf(ue);if(ve===-1){for(let de=0;de<A.length;de++)if(de>=E.length){E.push(ue),ve=de;break}else if(E[de]===null){E[de]=ue,ve=de;break}if(ve===-1)break}const z=A[ve];z&&z.connect(ue)}}function O(k,ie){ie===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ie.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let ie=k.near,ue=k.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),$.near=U.near=R.near=ie,$.far=U.far=R.far=ue,(N!==$.near||G!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),N=$.near,G=$.far),$.layers.mask=k.layers.mask|6,R.layers.mask=$.layers.mask&-5,U.layers.mask=$.layers.mask&-3;const ve=k.parent,z=$.cameras;O($,ve);for(let de=0;de<z.length;de++)O(z[de],ve);$.projectionMatrix.copy(R.projectionMatrix),$.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&k.isPerspectiveCamera&&(D={camera:k,fov:k.fov,zoom:k.zoom}),Y(k,$,ve)};function Y(k,ie,ue){ue===null?k.matrix.copy(ie.matrixWorld):(k.matrix.copy(ue.matrixWorld),k.matrix.invert(),k.matrix.multiply(ie.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ie.projectionMatrix),k.projectionMatrixInverse.copy(ie.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=$o*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh($)},this.getCameraTexture=function(k){return d[k]};let Q=null;function X(k,ie){if(c=ie.getViewerPose(u||o),m=ie,c!==null){const ue=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ve=!1;ue.length!==$.cameras.length&&($.cameras.length=0,ve=!0);for(let Me=0;Me<ue.length;Me++){const Le=ue[Me];let Ee=null;if(p!==null)Ee=p.getViewport(Le);else{const le=h.getViewSubImage(f,Le);Ee=le.viewport,Me===0&&(e.setRenderTargetTextures(S,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(S))}let ne=H[Me];ne===void 0&&(ne=new Vn,ne.layers.enable(Me),ne.viewport=new Nt,H[Me]=ne),ne.matrix.fromArray(Le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Me===0&&($.matrix.copy(ne.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),ve===!0&&$.cameras.push(ne)}const z=r.enabledFeatures;if(z&&z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Me=h.getDepthInformation(ue[0]);Me&&Me.isValid&&Me.texture&&v.init(Me,r.renderState)}if(z&&z.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Me=0;Me<ue.length;Me++){const Le=ue[Me].camera;if(Le){let Ee=d[Le];Ee||(Ee=new Wy,d[Le]=Ee);const ne=h.getCameraImage(Le);Ee.sourceTexture=ne}}}}for(let ue=0;ue<A.length;ue++){const ve=E[ue],z=A[ue];ve!==null&&z!==void 0&&z.update(ve,ie,u||o)}Q&&Q(k,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}const te=new oM;te.setAnimationLoop(X),this.setAnimationLoop=function(k){Q=k},this.dispose=function(){}}}const Q3=new xt,gM=new et;gM.set(-1,0,0,0,1,0,0,0,1);function j3(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,tM(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,y,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),c(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,S)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),x(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,y):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===un&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===un&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),y=g.envMap,S=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(Q3.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(gM),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=y*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function x(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function eR(n,e,t,i){let r={},s={};function o(g,y){const S=y.program;i.uniformBlockBinding(g,S,r[g.id])}function a(g,y){let S=r[g.id];S===void 0&&(m(g),S=l(g),r[g.id]=S,g.addEventListener("dispose",v));const A=y.program;i.updateUBOMapping(g,A);const E=e.render.frame;s[g.id]!==E&&(u(g),s[g.id]=E)}function l(g){const y=n.createBuffer(),S=g.__size,A=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(g){const y=r[g.id],S=g.uniforms,A=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=S.length;E<_;E++){const w=S[E];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)c(w[D],E,D,A);else c(w,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,y,S,A){if(f(g,y,S,A)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){const R=_[D],U=x(R,!0);h(R,g.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,g.__data)}}function h(g,y,S){typeof g=="number"||typeof g=="boolean"?y[S]=g:g.isMatrix3?(y[S]=g.elements[0],y[S+1]=g.elements[1],y[S+2]=g.elements[2],y[S+3]=0,y[S+4]=g.elements[3],y[S+5]=g.elements[4],y[S+6]=g.elements[5],y[S+7]=0,y[S+8]=g.elements[6],y[S+9]=g.elements[7],y[S+10]=g.elements[8],y[S+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-S),S):g.toArray(y,S)}function f(g,y,S,A){const E=g.value,_=y+"_"+S;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);const w=A[_];let D=!1;for(let R=0;R<E.length;R++)p(E[R],w,R)===!0&&(D=!0);return D}return p(E,A,_)}function p(g,y,S){if(y[S]===void 0)return typeof g=="number"||typeof g=="boolean"?y[S]=g:ArrayBuffer.isView(g)?y[S]=g.slice():y[S]=g.clone(),!0;{const A=y[S];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return y[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(g){const y=g.uniforms;let S=0;const A=16;for(let _=0,w=y.length;_<w;_++){const D=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,U=D.length;R<U;R++){const H=D[R],$=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(y[_])||Array.isArray(H.value);let G=S;for(let W=0,V=$.length;W<V;W++){const O=$[W],Y=x(O,N),Q=S%A,X=Q%Y.boundary,te=Q+X;S+=X,te!==0&&A-te<Y.storage&&(S+=A-te),W===0&&(G=S),S+=Y.storage}const ee=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ee((S-G)/Float32Array.BYTES_PER_ELEMENT),H.__offset=G}}const E=S%A;return E>0&&(S+=A-E),g.__size=S,g.__cache={},this}function x(g,y){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):je("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(g){const y=g.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const tR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xi=null;function nR(){return Xi===null&&(Xi=new Gy(tR,16,16,Gs,On),Xi.name="DFG_LUT",Xi.minFilter=Xn,Xi.magFilter=Xn,Xi.wrapS=Er,Xi.wrapT=Er,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}class iR{constructor(e={}){const{canvas:t=Lw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=si}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=p,v=new Set([Dm,Nm,Im]),d=new Set([si,ir,wl,Yo,Cm,Pm]),g=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,E=null;const _=[],w=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,H=null,$=null,N=null,G=null;this._outputColorSpace=ni;let ee=0,W=0,V=null,O=-1,Y=null;const Q=new Nt,X=new Nt;let te=null;const k=new Ge(0);let ie=0,ue=t.width,ve=t.height,z=1,de=null,Ce=null;const Me=new Nt(0,0,ue,ve),Le=new Nt(0,0,ue,ve);let Ee=!1;const ne=new Tl,le=new Hm;let pe=!1,ge=!1;const Se=new xt,Ie=new I,Ue=new Nt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Je(){return V===null?z:1}let F=i;function Mt(T,B){return t.getContext(T,B)}let Qe,ct,be,ot,Be,Ze,b,M,P,K,re,_e,xe,se,ce,fe,C,he,ae,Pe,Te,L,J;try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mm}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){const B="webgl2";if(F=Mt(B,T),F===null)throw Mt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(T){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),dt("WebGLRenderer: "+T.message),T}function me(){Qe=new ob(F),Qe.init(),Te=new q3(F,Qe),ct=new KA(F,Qe,e,Te),be=new X3(F,Qe),ct.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),$=F.createFramebuffer(),N=F.createFramebuffer(),G=F.createFramebuffer(),ot=new ub(F),Be=new L3,Ze=new Y3(F,Qe,be,Be,ct,Te,ot),b=new sb(R),M=new hT(F),L=new qA(F,M),P=new ab(F,M,ot,L),K=new hb(F,P,M,L,ot),he=new cb(F,ct,Ze),ce=new ZA(Be),re=new P3(R,b,Qe,ct,L,ce),_e=new j3(R,Be),xe=new N3,se=new B3(Qe),C=new YA(R,b,be,K,m,l),fe=new W3(R,K,ct),J=new eR(F,ot,ct,be),ae=new $A(F,Qe,ot),Pe=new lb(F,Qe,ot),ot.programs=re.programs,R.capabilities=ct,R.extensions=Qe,R.properties=Be,R.renderLists=xe,R.shadowMap=fe,R.state=be,R.info=ot}x!==si&&(D=new db(x,t.width,t.height,a,r,s));const q=new J3(R,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=Qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(ue,ve,!1))},this.getSize=function(T){return T.set(ue,ve)},this.setSize=function(T,B,oe=!0){if(q.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=T,ve=B,t.width=Math.floor(T*z),t.height=Math.floor(B*z),oe===!0&&(t.style.width=T+"px",t.style.height=B+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ue*z,ve*z).floor()},this.setDrawingBufferSize=function(T,B,oe){ue=T,ve=B,z=oe,t.width=Math.floor(T*oe),t.height=Math.floor(B*oe),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===si){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,B,oe,Z){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,B,oe,Z),be.viewport(Q.copy(Me).multiplyScalar(Je()).round())},this.getScissor=function(T){return T.copy(Le)},this.setScissor=function(T,B,oe,Z){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,B,oe,Z),be.scissor(X.copy(Le).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){be.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){Ce=T},this.getClearColor=function(T){return T.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,oe=!0){let Z=0;if(T){let j=!1;if(V!==null){const De=V.texture.format;j=v.has(De)}if(j){const De=V.texture.type,Ve=d.has(De),Ne=C.getClearColor(),ke=C.getClearAlpha(),Ye=Ne.r,tt=Ne.g,at=Ne.b;Ve?(g[0]=Ye,g[1]=tt,g[2]=at,g[3]=ke,F.clearBufferuiv(F.COLOR,0,g)):(y[0]=Ye,y[1]=tt,y[2]=at,y[3]=ke,F.clearBufferiv(F.COLOR,0,y))}else Z|=F.COLOR_BUFFER_BIT}B&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),C.dispose(),xe.dispose(),se.dispose(),Ze.dispose(),Be.dispose(),b.dispose(),K.dispose(),P.dispose(),L.dispose(),J.dispose(),re.dispose(),q.dispose(),q.removeEventListener("sessionstart",ar),q.removeEventListener("sessionend",Hi),Wt.stop()};function we(T){T.preventDefault(),Xc("WebGLRenderer: Context Lost."),U=!0}function He(){Xc("WebGLRenderer: Context Restored."),U=!1;const T=ot.autoReset,B=fe.enabled,oe=fe.autoUpdate,Z=fe.needsUpdate,j=fe.type;me(),ot.autoReset=T,fe.enabled=B,fe.autoUpdate=oe,fe.needsUpdate=Z,fe.type=j}function Re(T){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){const B=T.target;B.removeEventListener("dispose",nt),St(B)}function St(T){Rt(T),Be.remove(T)}function Rt(T){const B=Be.get(T).programs;B!==void 0&&(B.forEach(function(oe){re.releaseProgram(oe)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,oe,Z,j,De){B===null&&(B=$e);const Ve=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ne=MM(T,B,oe,Z,j);be.setMaterial(Z,Ve);let ke=oe.index,Ye=1;if(Z.wireframe===!0){if(ke=P.getWireframeAttribute(oe),ke===void 0)return;Ye=2}const tt=oe.drawRange,at=oe.attributes.position;let We=tt.start*Ye,lt=(tt.start+tt.count)*Ye;De!==null&&(We=Math.max(We,De.start*Ye),lt=Math.min(lt,(De.start+De.count)*Ye)),ke!==null?(We=Math.max(We,0),lt=Math.min(lt,ke.count)):at!=null&&(We=Math.max(We,0),lt=Math.min(lt,at.count));const Xt=lt-We;if(Xt<0||Xt===1/0)return;L.setup(j,Z,Ne,oe,ke);let wt,yt=ae;if(ke!==null&&(wt=M.get(ke),yt=Pe,yt.setIndex(wt)),j.isMesh)Z.wireframe===!0?(be.setLineWidth(Z.wireframeLinewidth*Je()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(j.isLine){let xn=Z.linewidth;xn===void 0&&(xn=1),be.setLineWidth(xn*Je()),j.isLineSegments?yt.setMode(F.LINES):j.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else j.isPoints?yt.setMode(F.POINTS):j.isSprite&&yt.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const xn=j._multiDrawStarts,Xe=j._multiDrawCounts,Pn=j._multiDrawCount,mt=ke?M.get(ke).bytesPerElement:1,gs=Be.get(Z).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)gs.setValue(F,"_gl_DrawID",yn),yt.render(xn[yn]/mt,Xe[yn])}else if(j.isInstancedMesh)yt.renderInstances(We,Xt,j.count);else if(oe.isInstancedBufferGeometry){const xn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Xe=Math.min(oe.instanceCount,xn);yt.renderInstances(We,Xt,Xe)}else yt.render(We,Xt)};function Vt(T,B,oe,Z){H!==null&&T.isNodeMaterial&&H.setObject(Z,T),pe===!0&&ce.setState(T,oe,!1),T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,oa(T,B,Z),T.side=zs,T.needsUpdate=!0,oa(T,B,Z),T.side=on):oa(T,B,Z)}this.compile=function(T,B,oe=null){oe===null&&(oe=T),H!==null&&H.renderStart(T,B,oe),E=se.get(oe),E.init(B),w.push(E),oe.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),T!==oe&&T.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),ge=this.localClippingEnabled,pe=ce.init(this.clippingPlanes,ge),pe===!0&&ce.setGlobalState(this.clippingPlanes,B),H!==null&&fe.render(E.state.shadowsArray,oe,B);const Z=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const De=j.material;if(De)if(Array.isArray(De))for(let Ve=0;Ve<De.length;Ve++){const Ne=De[Ve];Vt(Ne,oe,B,j),Z.add(Ne)}else Vt(De,oe,B,j),Z.add(De)}),E=w.pop(),H!==null&&H.renderEnd(),Z},this.compileAsync=function(T,B,oe=null){const Z=this.compile(T,B,oe);return new Promise(j=>{function De(){if(Z.forEach(function(Ve){const ke=Be.get(Ve).currentProgram;(ke===void 0||ke.isReady())&&Z.delete(Ve)}),Z.size===0){j(T);return}setTimeout(De,10)}Qe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Cn=null;function Kn(T){Cn&&Cn(T)}function ar(){Wt.stop()}function Hi(){Wt.start()}const Wt=new oM;Wt.setAnimationLoop(Kn),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(T){Cn=T,q.setAnimationLoop(T),T===null?Wt.stop():Wt.start()},q.addEventListener("sessionstart",ar),q.addEventListener("sessionend",Hi),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(T,B);const oe=q.enabled===!0&&q.isPresenting===!0,Z=D!==null&&(V===null||oe)&&D.begin(R,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,V),E=se.get(T,w.length),E.init(B),E.state.textureUnits=Ze.getTextureUnits(),w.push(E),Se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?le.setFromArrayCamera(B):ne.setFromProjectionMatrix(Se,Oi,B.reversedDepth),ge=this.localClippingEnabled,pe=ce.init(this.clippingPlanes,ge),A=xe.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Ve=R.xr.getDepthSensingMesh();Ve!==null&&Zn(Ve,B,-1/0,R.sortObjects)}Zn(T,B,0,R.sortObjects),A.finish(),H!==null&&H.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(de,Ce),qe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,qe&&C.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ce.beginShadows();const j=E.state.shadowsArray;if(fe.render(j,T,B),pe===!0&&ce.endShadows(),(Z&&D.hasRenderPass())===!1){const Ve=A.opaque,Ne=A.transmissive;if(E.setupLights(),B.isArrayCamera){const ke=B.cameras;if(Ne.length>0)for(let Ye=0,tt=ke.length;Ye<tt;Ye++){const at=ke[Ye];fi(Ve,Ne,T,at)}qe&&C.render(T);for(let Ye=0,tt=ke.length;Ye<tt;Ye++){const at=ke[Ye];wi(A,T,at,at.viewport)}}else Ne.length>0&&fi(Ve,Ne,T,B),qe&&C.render(T),wi(A,T,B)}V!==null&&W===0&&(Ze.updateMultisampleRenderTarget(V),Ze.updateRenderTargetMipmap(V)),Z&&D.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),L.resetDefaultState(),O=-1,Y=null,w.pop(),w.length>0?(E=w[w.length-1],Ze.setTextureUnits(E.state.textureUnits),pe===!0&&ce.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,H!==null&&H.renderEnd()};function Zn(T,B,oe,Z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)oe=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Ve=B.isArrayCamera?le:ne;if(!T.frustumCulled||T.intersectsFrustum(Ve)){Z&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);const Ne=K.update(T),ke=T.material;ke.visible&&A.push(T,Ne,ke,oe,Ue.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const Ve=B.isArrayCamera?le:ne;if(!T.frustumCulled||T.intersectsFrustum(Ve)){const Ne=K.update(T),ke=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ue.copy(Ne.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(ke)){const Ye=Ne.groups;for(let tt=0,at=Ye.length;tt<at;tt++){const We=Ye[tt],lt=ke[We.materialIndex];lt&&lt.visible&&A.push(T,Ne,lt,oe,Ue.z,We,B)}}else ke.visible&&A.push(T,Ne,ke,oe,Ue.z,null,B)}}}const De=T.children;for(let Ve=0,Ne=De.length;Ve<Ne;Ve++)Zn(De[Ve],B,oe,Z)}function wi(T,B,oe,Z){const{opaque:j,transmissive:De,transparent:Ve}=T;E.setupLightsView(oe),pe===!0&&ce.setGlobalState(R.clippingPlanes,oe),Z&&be.viewport(Q.copy(Z)),j.length>0&&Ei(j,B,oe),De.length>0&&Ei(De,B,oe),Ve.length>0&&Ei(Ve,B,oe),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function fi(T,B,oe,Z){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){const We=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:We?On:si,minFilter:Jr,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const De=E.state.transmissionRenderTarget[Z.id],Ve=Z.viewport||Q;De.setSize(Ve.z*R.transmissionResolutionScale,Ve.w*R.transmissionResolutionScale);const Ne=R.getRenderTarget(),ke=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(De),R.getClearColor(k),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),qe&&C.render(oe);const tt=R.toneMapping;R.toneMapping=Ar;const at=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),pe===!0&&ce.setGlobalState(R.clippingPlanes,Z),Ei(T,oe,Z),Ze.updateMultisampleRenderTarget(De),Ze.updateRenderTargetMipmap(De),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let lt=0,Xt=B.length;lt<Xt;lt++){const wt=B[lt],{object:yt,geometry:xn,material:Xe,group:Pn}=wt;if(Xe.side===on&&yt.layers.test(Z.layers)){const mt=Xe.side;Xe.side=un,Xe.needsUpdate=!0,s0(yt,oe,Z,xn,Xe,Pn),Xe.side=mt,Xe.needsUpdate=!0,We=!0}}We===!0&&(Ze.updateMultisampleRenderTarget(De),Ze.updateRenderTargetMipmap(De))}R.setRenderTarget(Ne,ke,Ye),R.setClearColor(k,ie),at!==void 0&&(Z.viewport=at),R.toneMapping=tt}function Ei(T,B,oe){const Z=B.isScene===!0?B.overrideMaterial:null;for(let j=0,De=T.length;j<De;j++){const Ve=T[j],{object:Ne,geometry:ke,group:Ye}=Ve;let tt=Ve.material;tt.allowOverride===!0&&Z!==null&&(tt=Z),Ne.layers.test(oe.layers)&&s0(Ne,B,oe,ke,tt,Ye)}}function s0(T,B,oe,Z,j,De){H!==null&&j.isNodeMaterial&&H.setObject(T,j),T.onBeforeRender(R,B,oe,Z,j,De),T.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(R,B,oe,Z,T,De),j.transparent===!0&&j.side===on&&j.forceSinglePass===!1?(j.side=un,j.needsUpdate=!0,R.renderBufferDirect(oe,B,Z,j,T,De),j.side=zs,j.needsUpdate=!0,R.renderBufferDirect(oe,B,Z,j,T,De),j.side=on):R.renderBufferDirect(oe,B,Z,j,T,De),T.onAfterRender(R,B,oe,Z,j,De)}function o0(T){let B=0;for(const oe of T)oe.texture!==null&&B++;return B}function oa(T,B,oe){B.isScene!==!0&&(B=$e);const Z=Be.get(T),j=E.state.lights,De=E.state.shadowsArray,Ve=j.state.version,Ne=re.getParameters(T,j.state,De,B,oe,E.state.lightProbeGridArray),ke=re.getProgramCacheKey(Ne);let Ye=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;const tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=b.get(T.envMap||Z.environment,tt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",nt),Ye=new Map,Z.programs=Ye,Z.programVariants=new Map);let at=Ye.get(ke);if(at!==void 0){if(Z.currentProgram===at&&Z.lightsStateVersion===Ve)return l0(T,Ne),at}else Ne.uniforms=re.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,oe,Ne),T.onBeforeCompile(Ne,R),at=re.acquireProgram(Ne,ke),Ye.set(ke,at),Z.uniforms=Ne.uniforms;const We=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=ce.uniform),l0(T,Ne),Z.needsLights=wM(T),Z.lightsStateVersion=Ve,Z.needsLights&&(We.ambientLightColor.value=j.state.ambient,We.lightProbe.value=j.state.probe,We.sunLights.value=j.state.sun,We.sunLightShadows.value=j.state.sunShadow,We.directionalLights.value=j.state.directional,We.directionalLightShadows.value=j.state.directionalShadow,We.spotLights.value=j.state.spot,We.spotLightShadows.value=j.state.spotShadow,We.rectAreaLights.value=j.state.rectArea,We.ltc_1.value=j.state.rectAreaLTC1,We.ltc_2.value=j.state.rectAreaLTC2,We.pointLights.value=j.state.point,We.pointLightShadows.value=j.state.pointShadow,We.hemisphereLights.value=j.state.hemi,We.sunShadowMatrix.value=j.state.sunShadowMatrix,We.sunShadowCascade.value=j.state.sunShadowCascade,We.directionalShadowMatrix.value=j.state.directionalShadowMatrix,We.spotLightMatrix.value=j.state.spotLightMatrix,We.spotLightMap.value=j.state.spotLightMap,We.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=o0(E.state.lightProbeGridArray),Z.currentProgram=at,Z.uniformsList=null,at}function yM(T,B,oe,Z,j){const De=Be.get(T),Ve=De.currentProgram.id+","+Z+","+j;let Ne=De.programVariants.get(Ve);return Ne===void 0?(Ne=oa(T,B,oe),De.programVariants.set(Ve,Ne)):(De.currentProgram=Ne,De.uniformsList=null,De.outputColorSpace=Z,De.toneMapping=j),Ne}function a0(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=fc.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function l0(T,B){const oe=Be.get(T);oe.outputColorSpace=B.outputColorSpace,oe.batching=B.batching,oe.batchingColor=B.batchingColor,oe.instancing=B.instancing,oe.instancingColor=B.instancingColor,oe.instancingMorph=B.instancingMorph,oe.skinning=B.skinning,oe.morphTargets=B.morphTargets,oe.morphNormals=B.morphNormals,oe.morphColors=B.morphColors,oe.morphTargetsCount=B.morphTargetsCount,oe.numClippingPlanes=B.numClippingPlanes,oe.numIntersection=B.numClipIntersection,oe.vertexAlphas=B.vertexAlphas,oe.vertexTangents=B.vertexTangents,oe.toneMapping=B.toneMapping}function MM(T,B,oe,Z,j){B.isScene!==!0&&(B=$e),Ze.resetTextureUnits();const De=B.fog,Ve=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,Ne=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ut.workingColorSpace,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ye=b.get(Z.envMap||Ve,ke),tt=Z.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,at=!!oe.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),We=!!oe.morphAttributes.position,lt=!!oe.morphAttributes.normal,Xt=!!oe.morphAttributes.color;let wt=Ar;Z.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(wt=R.toneMapping);const yt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,xn=yt!==void 0?yt.length:0,Xe=Be.get(Z),Pn=E.state.lights;if(pe===!0&&(ge===!0||T!==Y)){const Lt=T===Y&&Z.id===O;ce.setState(Z,T,Lt)}let mt=!1,gs=!1;Z.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Pn.state.version||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==Ye||Z.fog===!0&&Xe.fog!==De||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ce.numPlanes||Xe.numIntersection!==ce.numIntersection)||Xe.vertexAlphas!==tt||Xe.vertexTangents!==at||Xe.morphTargets!==We||Xe.morphNormals!==lt||Xe.morphColors!==Xt||Xe.morphTargetsCount!==xn||Xe.numLightProbeGrids!==o0(E.state.lightProbeGridArray)?mt=!0:(Xe.outputColorSpace!==Ne||Xe.toneMapping!==wt)&&(gs=!0):(mt=!0,Xe.__version=Z.version);let yn=Xe.currentProgram;(mt===!0||gs===!0)&&(yn=gs===!0?yM(Z,B,j,Ne,wt):oa(Z,B,j),H&&Z.isNodeMaterial&&H.onUpdateProgram(Z,yn,Xe));let Gl=!1,Dr=!1,vs=!1;const ft=yn.getUniforms(),hn=Xe.uniforms;if(be.useProgram(yn.program)&&(Gl=!0,Dr=!0,vs=!0),Z.id!==O&&(O=Z.id,Dr=!0),Gl||Y!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(F,"projectionMatrix",T.projectionMatrix),ft.setValue(F,"viewMatrix",T.matrixWorldInverse);const nn=ft.map.cameraPosition;nn!==void 0&&nn.setValue(F,Ie.setFromMatrixPosition(T.matrixWorld)),ct.logarithmicDepthBuffer&&ft.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ft.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,Dr=!0,vs=!0)}if(Xe.needsLights&&(Pn.state.sunShadowMap.length>0&&ft.setValue(F,"sunShadowMap",Pn.state.sunShadowMap,Ze),Pn.state.directionalShadowMap.length>0&&ft.setValue(F,"directionalShadowMap",Pn.state.directionalShadowMap,Ze),Pn.state.spotShadowMap.length>0&&ft.setValue(F,"spotShadowMap",Pn.state.spotShadowMap,Ze),Pn.state.pointShadowMap.length>0&&ft.setValue(F,"pointShadowMap",Pn.state.pointShadowMap,Ze)),j.isSkinnedMesh){ft.setOptional(F,j,"bindMatrix"),ft.setOptional(F,j,"bindMatrixInverse");const Lt=j.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(F,"boneTexture",Lt.boneTexture,Ze))}j.isBatchedMesh&&(ft.setOptional(F,j,"batchingTexture"),ft.setValue(F,"batchingTexture",j._matricesTexture,Ze),ft.setOptional(F,j,"batchingIdTexture"),ft.setValue(F,"batchingIdTexture",j._indirectTexture,Ze),ft.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&ft.setValue(F,"batchingColorTexture",j._colorsTexture,Ze));const Ti=oe.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&he.update(j,oe,yn),(Dr||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,ft.setValue(F,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=nR()),Dr){if(ft.setValue(F,"toneMappingExposure",R.toneMappingExposure),Xe.needsLights&&SM(hn,vs),De&&Z.fog===!0&&_e.refreshFogUniforms(hn,De),_e.refreshMaterialUniforms(hn,Z,z,ve,E.state.transmissionRenderTarget[T.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Lt=S;let nn=0;for(const lr of E.state.lightProbeGridArray)lr.texture!==null&&(Lt.textures[nn]=lr.texture,Lt.min[nn]=lr.boundingBox.min,Lt.max[nn]=lr.boundingBox.max,Lt.resolution[nn]=lr.resolution,nn++);for(const lr in Lt)Lt[lr].length=nn;hn.probesSH.value=Lt.textures,hn.probesMin.value=Lt.min,hn.probesMax.value=Lt.max,hn.probesResolution.value=Lt.resolution}fc.upload(F,a0(Xe),hn,Ze)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fc.upload(F,a0(Xe),hn,Ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ft.setValue(F,"center",j.center),ft.setValue(F,"modelViewMatrix",j.modelViewMatrix),ft.setValue(F,"normalMatrix",j.normalMatrix),ft.setValue(F,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){const Lt=Z.uniformsGroups;for(let nn=0,lr=Lt.length;nn<lr;nn++){const c0=Lt[nn];J.update(c0,yn),J.bind(c0,yn)}}return yn}function SM(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function wM(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,B,oe){const Z=Be.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Be.get(T.texture).__webglTexture=B,Be.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:oe,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const oe=Be.get(T);oe.__webglFramebuffer=B,oe.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,oe=0){V=T,ee=B,W=oe;let Z=null,j=!1,De=!1;if(T){const Ne=Be.get(T);if(Ne.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(F.FRAMEBUFFER,Ne.__webglFramebuffer),Q.copy(T.viewport),X.copy(T.scissor),te=T.scissorTest,be.viewport(Q),be.scissor(X),be.setScissorTest(te),O=-1;return}else if(Ne.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(Ne.__hasExternalTextures)Ze.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const tt=T.depthTexture;if(Ne.__boundDepthTexture!==tt){if(tt!==null&&Be.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}const ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);const Ye=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?Z=Ye[B][oe]:Z=Ye[B],j=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?Z=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?Z=Ye[oe]:Z=Ye,Q.copy(T.viewport),X.copy(T.scissor),te=T.scissorTest}else Q.copy(Me).multiplyScalar(z).floor(),X.copy(Le).multiplyScalar(z).floor(),te=Ee;if(oe!==0&&(Z=$),be.bindFramebuffer(F.FRAMEBUFFER,Z)&&be.drawBuffers(T,Z),be.viewport(Q),be.scissor(X),be.setScissorTest(te),j){const Ne=Be.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,oe)}else if(De){const Ne=B;for(let ke=0;ke<T.textures.length;ke++){const Ye=Be.get(T.textures[ke]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ke,Ye.__webglTexture,oe,Ne)}}else if(T!==null&&oe!==0){const Ne=Be.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,oe)}O=-1};function u0(T){const B=Be.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=ct.textureFormatReadable(T.format),B.__typeReadable=ct.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,oe,Z,j,De,Ve,Ne=0){if(!(T&&T.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(ke=ke[Ve],Array.isArray(ke)&&(ke=ke[0])),ke){be.bindFramebuffer(F.FRAMEBUFFER,ke);try{const Ye=T.textures[Ne],tt=Ye.format,at=Ye.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne);const We=u0(Ye);if(We.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Z&&oe>=0&&oe<=T.height-j&&F.readPixels(B,oe,Z,j,Te.convert(tt),Te.convert(at),De)}finally{const Ye=V!==null?Be.get(V).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,B,oe,Z,j,De,Ve,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(ke=ke[Ve],Array.isArray(ke)&&(ke=ke[0])),ke)if(B>=0&&B<=T.width-Z&&oe>=0&&oe<=T.height-j){be.bindFramebuffer(F.FRAMEBUFFER,ke);const Ye=T.textures[Ne],tt=Ye.format,at=Ye.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne);const We=u0(Ye);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,lt),F.bufferData(F.PIXEL_PACK_BUFFER,De.byteLength,F.STREAM_READ),F.readPixels(B,oe,Z,j,Te.convert(tt),Te.convert(at),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Xt=V!==null?Be.get(V).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Xt);const wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Iw(F,wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,De),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(lt),F.deleteSync(wt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,oe=0){const Z=Math.pow(2,-oe),j=Math.floor(T.image.width*Z),De=Math.floor(T.image.height*Z),Ve=B!==null?B.x:0,Ne=B!==null?B.y:0;Ze.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,oe,0,0,Ve,Ne,j,De),be.unbindTexture()},this.copyTextureToTexture=function(T,B,oe=null,Z=null,j=0,De=0){let Ve,Ne,ke,Ye,tt,at,We,lt,Xt;const wt=T.isCompressedTexture?T.mipmaps[De]:T.image;if(oe!==null)Ve=oe.max.x-oe.min.x,Ne=oe.max.y-oe.min.y,ke=oe.isBox3?oe.max.z-oe.min.z:1,Ye=oe.min.x,tt=oe.min.y,at=oe.isBox3?oe.min.z:0;else{const ft=Math.pow(2,-j);Ve=Math.floor(wt.width*ft),Ne=Math.floor(wt.height*ft),T.isDataArrayTexture?ke=wt.depth:T.isData3DTexture?ke=Math.floor(wt.depth*ft):ke=1,Ye=0,tt=0,at=0}Z!==null?(We=Z.x,lt=Z.y,Xt=Z.z):(We=0,lt=0,Xt=0);const yt=Te.convert(B.format),xn=Te.convert(B.type);let Xe;B.isData3DTexture?(Ze.setTexture3D(B,0),Xe=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ze.setTexture2DArray(B,0),Xe=F.TEXTURE_2D_ARRAY):(Ze.setTexture2D(B,0),Xe=F.TEXTURE_2D),be.activeTexture(F.TEXTURE0),be.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),be.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),be.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const Pn=be.getParameter(F.UNPACK_ROW_LENGTH),mt=be.getParameter(F.UNPACK_IMAGE_HEIGHT),gs=be.getParameter(F.UNPACK_SKIP_PIXELS),yn=be.getParameter(F.UNPACK_SKIP_ROWS),Gl=be.getParameter(F.UNPACK_SKIP_IMAGES);be.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),be.pixelStorei(F.UNPACK_SKIP_PIXELS,Ye),be.pixelStorei(F.UNPACK_SKIP_ROWS,tt),be.pixelStorei(F.UNPACK_SKIP_IMAGES,at);const Dr=T.isDataArrayTexture||T.isData3DTexture,vs=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const ft=Be.get(T),hn=Be.get(B),Ti=Be.get(ft.__renderTarget),Lt=Be.get(hn.__renderTarget);be.bindFramebuffer(F.READ_FRAMEBUFFER,Ti.__webglFramebuffer),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let nn=0;nn<ke;nn++)Dr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(T).__webglTexture,j,at+nn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(B).__webglTexture,De,Xt+nn)),F.blitFramebuffer(Ye,tt,Ye+Ve,tt+Ne,We,lt,We+Ve,lt+Ne,F.DEPTH_BUFFER_BIT,F.NEAREST);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Be.has(T)){const ft=Be.get(T),hn=Be.get(B);be.bindFramebuffer(F.READ_FRAMEBUFFER,N),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Ti=0;Ti<ke;Ti++)Dr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ft.__webglTexture,j,at+Ti):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,j),vs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,De,Xt+Ti):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,De),j!==0?F.blitFramebuffer(Ye,tt,Ye+Ve,tt+Ne,We,lt,We+Ve,lt+Ne,F.COLOR_BUFFER_BIT,F.NEAREST):vs?F.copyTexSubImage3D(Xe,De,We,lt,Xt+Ti,Ye,tt,Ve,Ne):F.copyTexSubImage2D(Xe,De,We,lt,Ye,tt,Ve,Ne);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vs?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Xe,De,We,lt,Xt,Ve,Ne,ke,yt,xn,wt.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Xe,De,We,lt,Xt,Ve,Ne,ke,yt,wt.data):F.texSubImage3D(Xe,De,We,lt,Xt,Ve,Ne,ke,yt,xn,wt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,De,We,lt,Ve,Ne,yt,xn,wt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,De,We,lt,wt.width,wt.height,yt,wt.data):F.texSubImage2D(F.TEXTURE_2D,De,We,lt,Ve,Ne,yt,xn,wt);be.pixelStorei(F.UNPACK_ROW_LENGTH,Pn),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt),be.pixelStorei(F.UNPACK_SKIP_PIXELS,gs),be.pixelStorei(F.UNPACK_SKIP_ROWS,yn),be.pixelStorei(F.UNPACK_SKIP_IMAGES,Gl),De===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Xe),be.unbindTexture()},this.initRenderTarget=function(T){Be.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){ee=0,W=0,V=null,be.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function rR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Lv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<o[c].length;++x)p.push(o[c][x][f]);const m=Lv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Lv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Ht(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let m=0;m<t;m++){const x=c.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}class ii{constructor(){this.parts=[],this.placer=new Tt}add(e,t=0,i=0,r=0,s=0,o=0,a=0,l=1,u=l,c=l){this.placer.position.set(t,i,r),this.placer.rotation.set(s,o,a),this.placer.scale.set(l,u,c),this.placer.updateMatrix();const h=e.index?e.toNonIndexed():e.clone();return h.applyMatrix4(this.placer.matrix),this.parts.push(h),this}geometry(){const e=rR(this.parts,!1);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){const i=new Ke(this.geometry(),e);return i.castShadow=t,i.receiveShadow=!0,i}}function Pi(n,e){const t=n.getAttribute("position").count,i=new Float32Array(t*3);for(let r=0;r<t;r+=1)e.toArray(i,r*3);return n.setAttribute("color",new Ht(i,3)),n}function Ui(n,e,t,i,r){const s=new Ds,o=Math.PI*2/e,a=Math.min(.075,n*.14),l=(m,x,v=!1)=>{v?s.moveTo(Math.cos(x)*m,Math.sin(x)*m):s.lineTo(Math.cos(x)*m,Math.sin(x)*m)};for(let m=0;m<e;m+=1){const x=m*o;l(n-a,x-o*.3,m===0),l(n+a*.75,x-o*.15),l(n+a,x-o*.1),l(n+a,x+o*.1),l(n+a*.75,x+o*.15),l(n-a,x+o*.3)}s.closePath();const u=m=>{const x=new Zo;m(x),s.holes.push(x)},c=r*1.18,h=n-a-n*.11,f=(m,x,v,d)=>u(g=>{g.absarc(0,0,x,v,d,!1),g.absarc(0,0,m,d,v,!0),g.closePath()});if(i==="round"||i==="many"){const m=i==="round"?6:9,x=(c+h)/2,v=Math.min((h-c)/2,Math.sin(Math.PI/m)*x*.8);for(let d=0;d<m;d+=1){const g=d/m*Math.PI*2;u(y=>y.absarc(Math.cos(g)*x,Math.sin(g)*x,v,0,Math.PI*2,!0))}}else if(i==="wedge")for(let m=0;m<5;m+=1){const x=m/5*Math.PI*2;f(c,h,x+.13,x+Math.PI*.4-.13)}else if(i==="slot")for(let m=0;m<12;m+=1){const x=m/12*Math.PI*2;f(c,h,x+.1,x+Math.PI/6-.1)}else for(let m=0;m<3;m+=1){const x=m/3*Math.PI*2;f(c+.03,h,x+.24,x+Math.PI*.66-.24)}const p=new ls(s,{depth:t,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:1,curveSegments:10});return p.translate(0,0,-t/2),p}function dc(n){const e=new Ds,t=48;for(let s=0;s<=t;s+=1){const o=s/t*Math.PI*2,a=n*(.36+.64*Math.pow(Math.abs(Math.cos(o)),.85)),l=Math.cos(o)*a,u=Math.sin(o)*a*1.15;s===0?e.moveTo(l,u):e.lineTo(l,u)}for(const s of[-1,1]){const o=new Zo;o.absellipse(s*n*.6,0,n*.21,n*.25,0,Math.PI*2,!0),e.holes.push(o)}const i=new ls(e,{depth:.07,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:14}),r=new ii;return r.add(i,0,0,.36),r.add(new Ct(n*.17,n*.17,.4,16),0,0,.2,Math.PI/2),r.add(new ri(n*.19,.03,8,20),0,0,.12),r.add(new zt(n*.17,14,10),0,0,.47),r.geometry()}class sR{constructor(e,t,i){this.inner=e,this.outer=t,this.width=i,this.geometry=new Ot,this.points=190,this.shown=-1;const r=this.points*2;this.position=new Ht(new Float32Array(r*3),3),this.normal=new Ht(new Float32Array(r*3),3);const s=new Float32Array(r*2),o=[];for(let a=0;a<this.points;a+=1)if(s[a*4]=a/12,s[a*4+1]=0,s[a*4+2]=a/12,s[a*4+3]=1,a>0){const l=a*2;o.push(l-2,l,l-1,l-1,l,l+1)}this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("normal",this.normal),this.geometry.setAttribute("uv",new Ht(s,2)),this.geometry.setIndex(o),this.set(0)}set(e){if(Math.abs(e-this.shown)<.002)return;this.shown=e;const t=4.5+e*3.5,i=.42+e*1.9;for(let r=0;r<this.points;r+=1){const s=r/(this.points-1),o=this.inner+(this.outer-this.inner)*(e*Math.pow(s,i)+(1-e)*Math.pow(s,.42)),a=(s-1)*t*Math.PI*2,l=Math.cos(a),u=Math.sin(a);this.position.setXYZ(r*2,l*o,u*o,-this.width/2),this.position.setXYZ(r*2+1,l*o,u*o,this.width/2),this.normal.setXYZ(r*2,l*.8,u*.8,.6),this.normal.setXYZ(r*2+1,l*.8,u*.8,.6)}this.position.needsUpdate=!0,this.normal.needsUpdate=!0,this.geometry.computeBoundingSphere()}}const ji=0,Xr=1,Ts=2,Jm=3,Oo=4,Bt=[{name:"Lap gear",does:"Slow laps",way:"laps",swims:"swim slow laps",piece:"The grand parade",pieceLine:"Every fish falls in line.",metal:14264654,enamel:"#1f6f78",pace:.62,drain:1},{name:"Ring gear",does:"Round in rings",way:"rings",swims:"swim in rings",piece:"The carousel",pieceLine:"Wheels within wheels.",metal:13663310,enamel:"#a8442a",pace:1.05,drain:1.1},{name:"Eight gear",does:"Figure of eight",way:"eights",swims:"swim a figure of eight",piece:"The endless ribbon",pieceLine:"One loop for all twelve.",metal:11451595,enamel:"#2f4f93",pace:.8,drain:1.1},{name:"Swift gear",does:"Fast laps",way:"fast",swims:"swim faster",piece:"The whirlpool",pieceLine:"Hold on to the glass.",metal:14728535,enamel:"#b98212",pace:1.75,drain:1.6},{name:"Tumble gear",does:"Upside down",way:"flipped",swims:"swim upside down",piece:"The world turned over",pieceLine:"Even the tune is upside down.",metal:11636676,enamel:"#6a3a86",pace:.66,drain:1}],jn=3,Di=1,oR=[80,95,80],Iv=12,aR=.23,lR=.05,uR=.62,Uu=()=>({level:0,drive:0,angle:0,stroke:0,rest:0,jolt:0,gear:ji,next:ji,swap:1}),cR=n=>{const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};class hR{constructor(){this.springs=[Uu(),Uu(),Uu()],this.matched=-1,this.together=0}reset(e,t){this.springs.forEach((i,r)=>{const s=e[r];Object.assign(i,Uu()),i.gear=s,i.next=s,i.level=t,i.drive=t>0?1:0}),this.matched=-1,this.together=0}swapGear(e,t){const i=this.springs[e];if(i.swap<.5){i.next=t??(i.next+1)%Bt.length;return}i.next=t??(i.gear+1)%Bt.length,i.swap=i.swap<1?1-i.swap:0}update(e,t,i,r){this.springs.forEach((u,c)=>{if(u.jolt=Math.max(0,u.jolt-e*4),u.rest=Math.max(0,u.rest-e),t===c&&u.stroke<=0&&u.rest<=0&&(u.level>=.985?(u.jolt=1,u.rest=.55,r({kind:"tight",column:c})):(u.stroke=1,r({kind:"stroke",column:c,level:u.level}))),u.stroke>0){const f=Math.min(u.stroke,e/aR);u.stroke-=f,u.stroke<=1e-6&&(u.stroke=0,u.rest=lR),u.angle-=f*Math.PI;const p=u.level;u.level=Math.min(1,u.level+f/Iv),p<.985&&u.level>=.985&&(u.level=1,r({kind:"full",column:c}))}else if(!i&&u.level>0){const f=Math.min(u.level,e*Bt[u.gear].drain*(.45+.55*u.drive)/oR[c]);u.level-=f,u.angle+=f*Iv*Math.PI,u.level<=0&&(u.level=0,r({kind:"stopped",column:c}))}const h=u.level>0?.24+.76*cR(u.level/.34):0;if(u.drive+=(h-u.drive)*(1-Math.exp(-e*(h>u.drive?3.2:1.3))),h===0&&u.drive<.004&&(u.drive=0),u.swap<1){const f=u.swap;u.swap=Math.min(1,u.swap+e/uR),f<.5&&u.swap>=.5&&(u.gear=u.next),u.swap>=1&&r({kind:"seated",column:c})}});const[s,o,a]=this.springs,l=s.gear===o.gear&&o.gear===a.gear&&this.springs.every(u=>u.level>0&&u.drive>.3&&u.swap>=1);this.together=l?this.together+e:0,this.matched=this.together>.5?s.gear:-1}}const ei={left:-3.15,right:3.15,floor:1.82,top:4.86,back:-.72,front:1.02},dn=[-2.2,0,2.2],yr=3.4,Il=[{count:4,length:.72,lane:2.72},{count:3,length:1,lane:3.5},{count:5,length:.62,lane:4.3}],Nv=Il.map(n=>n.count),yp=Il.reduce((n,e)=>n+e.count,0),Mr=Math.PI*2,co=new I,ho=new I,Yi=new I,Ta=new I,Aa=new sr,Fu=new sr,Ou=new I(1,0,0),Af=new I(0,1,0),fR=new I(0,0,1);function dR(n,e,t,i,r,s){const o=Il[e].lane,a=e===1?-1:1;if(n===ji||n===Oo){const u=a*(r+t/i*(n===Oo?Mr:Mr*.8));return s.set(Math.cos(u)*2.55,o+Math.sin(u*2+t)*(n===Oo?.3:.14),.16+Math.sin(u)*(.56+e*.07))}if(n===Xr){const u=a*(r+t/i*Mr),c=.98+(e===1?.1:0);return s.set(dn[e]*.97+Math.cos(u)*c,yr+.02+Math.sin(u)*c*.86,.2+Math.sin(u)*.6)}if(n===Ts){const u=r+t/i*Mr;return s.set(Math.sin(u)*2.5*a,o+Math.sin(u*2)*.46,.16+Math.cos(u)*.74)}const l=a*(r-t*.42);return s.set(Math.cos(l)*2.75,o+Math.sin(l*3)*.2,.14+Math.sin(l)*.72)}function pR(n,e,t,i){const r=e/yp;if(n===ji){const a=t+r*Mr;return i.set(Math.cos(a)*2.7,3.35+Math.sin(a*2)*.62,.15+Math.sin(a)*.74)}if(n===Xr){const a=e%3===0,l=a?4:8,u=a?e/3:e-Math.floor(e/3)-1,c=(a?-1.25:1)*t+u/l*Mr,h=a?.86:1.9;return i.set(Math.cos(c)*h*1.12,3.36+Math.sin(c)*h*.7,.18+Math.sin(c)*(a?.4:.7))}if(n===Ts){const a=t+r*Mr;return i.set(Math.sin(a)*2.75,3.36+Math.sin(a*2)*1.02,.15+Math.cos(a)*.76)}if(n===Jm){const a=t+r*Mr*2,l=.45+r*1.75;return i.set(Math.cos(a)*l,2.1+r*2.5,.15+Math.sin(a)*Math.min(.78,l*.6))}const s=t+r*Mr,o=e%2===0?1:-1;return i.set(Math.cos(s*o)*2.6,3.36+o*.62+Math.sin(s*3)*.24,.15+Math.sin(s*o)*.72)}class mR{constructor(){this.fish=[],this.phase=[0,1.4,3.1],this.whole=0,this.curious=-1,this.nibble=0,this.onSand=()=>{},this.onGlass=()=>{},Il.forEach((e,t)=>{for(let i=0;i<e.count;i+=1){const r=this.fish.length,s=r*5%yp;this.fish.push({shoal:t,place:i,index:r,length:e.length,pos:new I,vel:new I,turn:new sr,over:0,awake:0,fear:0,beat:r*1.7,effort:0,bed:new I(-2.8+s/(yp-1)*5.6,ei.floor+e.length*.14,r%2===0?.74:-.2),lean:(r%2===0?1:-1)*(.9+r%3*.12),down:!0})}}),this.settle()}settle(){for(const e of this.fish)e.pos.copy(e.bed),e.vel.set(0,0,0),e.awake=0,e.fear=0,e.over=0,e.effort=0,e.down=!0,e.turn.setFromAxisAngle(Af,e.index*2.1).multiply(Fu.setFromAxisAngle(Ou,e.lean));this.curious=-1}nudge(e,t){for(const i of this.fish)i.shoal!==e||i.fear>0||(ho.copy(Ou).applyQuaternion(i.turn),i.vel.addScaledVector(ho,t*(.4+.6*i.awake)),i.vel.y+=t*.8*(1-i.awake),i.effort=Math.max(i.effort,Math.min(1,.3+t*.5)))}scatter(e,t){let i=0;for(const r of this.fish){Yi.set(r.pos.x-e,(r.pos.y-t)*.8,r.pos.z-1.35);const s=Yi.length(),o=Math.max(.35,1.25-s*.2);Yi.normalize(),Math.abs(Yi.x)<.35&&(Yi.x+=r.index%2===0?.6:-.6);const a=(1.6+4.6*r.awake)*o;r.vel.addScaledVector(Yi,a),r.fear=Math.max(r.fear,(.5+1.5*r.awake)*Math.min(1.1,o+.2)),r.awake>.3&&(i+=1)}return this.curious=-1,i}update(e,t,i,r){t.forEach((s,o)=>{this.phase[o]+=e*s.drive*Bt[s.gear].pace}),i>=0&&(this.whole+=e*Bt[i].pace*Math.min(t[0].drive,t[1].drive,t[2].drive)),this.pickCurious(r,t),this.nibble=this.curious<0?.35:this.nibble-e;for(const s of this.fish){const o=t[s.shoal],a=Math.min(1,o.drive/.2);s.awake+=(a-s.awake)*(1-Math.exp(-e*(a>s.awake?2.4:.75))),s.fear=Math.max(0,s.fear-e);const l=i>=0?this.whole:this.phase[s.shoal],u=Bt[o.gear].pace*o.drive,c=(v,d)=>i>=0?pR(i,s.index,v,d):dR(o.gear,s.shoal,s.place,Il[s.shoal].count,v,d);c(l,co),c(l+.05,ho).sub(co).multiplyScalar(u/.05),s.index===this.curious&&r&&(co.set(r.x+(s.pos.x<r.x?-1:1)*s.length*.42,r.y,.98),ho.set(0,0,0),this.nibble<=0&&co.distanceTo(s.pos)<.22&&(this.nibble=2.1,s.vel.x+=s.pos.x<r.x?.9:-.9,s.effort=1,this.onGlass(s,r.x,r.y)));const h=1-s.awake;co.lerp(s.bed,h*h*(3-2*h)),ho.multiplyScalar(s.awake);const f=s.fear>0?.1:1,p=(2.2+u*4.4)*f;Ta.copy(co).sub(s.pos).multiplyScalar(p);const m=s.fear>0?1.7:2*Math.sqrt(2.2+u*4.4);Ta.addScaledVector(s.vel,-m).addScaledVector(ho,m*f),this.keepApart(s),Ta.clampLength(0,11),s.vel.addScaledVector(Ta,e),s.vel.clampLength(0,7),s.pos.addScaledVector(s.vel,e),this.keepIn(s),this.face(s,e,t,i);const x=s.awake<.3&&s.pos.y<s.bed.y+(s.down?.12:.05);x!==s.down&&(s.down=x,this.onSand(s))}}pickCurious(e,t){if(!e){this.curious=-1;return}if(this.curious>=0){const r=this.fish[this.curious];if(r.fear<=0&&t[r.shoal].drive>.3)return;this.curious=-1}let i=1e9;for(const r of this.fish){if(r.fear>0||r.awake<.6)continue;const s=Math.hypot(r.pos.x-e.x,r.pos.y-e.y);s<i&&(i=s,this.curious=r.index)}}keepApart(e){for(const t of this.fish){if(t===e)continue;Yi.copy(e.pos).sub(t.pos),Yi.y*=1.35;const i=(e.length+t.length)*.42,r=Yi.length();r>=i||r<1e-4||Ta.addScaledVector(Yi,(i-r)/(i*r)*7*Math.max(.15,e.awake))}}keepIn(e){const{pos:t,vel:i}=e,r=e.length*.42,s=e.length*.18;t.x<ei.left+r&&(t.x=ei.left+r,i.x=Math.abs(i.x)*.5),t.x>ei.right-r&&(t.x=ei.right-r,i.x=-Math.abs(i.x)*.5),t.y<ei.floor+s*.6&&(t.y=ei.floor+s*.6,i.y=Math.abs(i.y)*.4),t.y>ei.top-s&&(t.y=ei.top-s,i.y=-Math.abs(i.y)*.4),t.z<ei.back&&(t.z=ei.back,i.z=Math.abs(i.z)*.4),t.z>ei.front&&(t.z=ei.front,i.z=-Math.abs(i.z)*.4)}face(e,t,i,r){const s=e.vel.length(),a=(r>=0?r:i[e.shoal].gear)===Oo&&e.awake>.25?1:0;e.over+=(a-e.over)*(1-Math.exp(-t*2.6));const l=e.awake;if(s>.09){const c=Math.atan2(-e.vel.z,e.vel.x),h=Math.max(-.95,Math.min(.95,Math.asin(Math.max(-1,Math.min(1,e.vel.y/s)))))*Math.min(1,s*1.6)*(.35+.65*l);Aa.setFromAxisAngle(Af,c).multiply(Fu.setFromAxisAngle(fR,h));const f=e.over*Math.PI+(1-l)*e.lean;Aa.multiply(Fu.setFromAxisAngle(Ou,f)),e.turn.slerp(Aa,1-Math.exp(-t*(3+Math.min(9,s*3.4))))}else l<.4&&(Aa.setFromAxisAngle(Af,e.index*2.1).multiply(Fu.setFromAxisAngle(Ou,e.lean)),e.turn.slerp(Aa,1-Math.exp(-t*.8)));const u=l*Math.min(1,.3+s*.3)+(e.fear>0?.35:0);e.effort+=(u-e.effort)*(1-Math.exp(-t*6)),e.beat+=t*(3.2*l+s*5.2+(e.fear>0?8:0))*(.62/e.length)}}const gR=[{enamel:13125932,trim:14725216,eye:16761707,tall:.3,thick:.17,belly:.62,fin:1.05},{enamel:14914594,trim:15778920,eye:10482404,tall:.27,thick:.19,belly:.55,fin:1},{enamel:3119764,trim:14725216,eye:16769696,tall:.19,thick:.12,belly:.7,fin:.8}],Zc=[0,.4,.64,.84,1],ku=4,$i=(n,e)=>n.tall*(Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(e,n.belly)*.97+.015)),.8)+.05);function Bu(n){const e=new Ds;n.forEach(([i,r],s)=>{s===0?e.moveTo(i,r):e.lineTo(i,r)}),e.closePath();const t=new ls(e,{depth:.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:1});return t.translate(0,0,-.006),t}function vR(n,e,t){const i=[];for(let o=9;o>=0;o-=1){const a=o/9,l=e+(t-e)*a;i.push(new ye(Math.max(1e-4,$i(n,l)*(.95+.11*a)),-(l-e)))}const s=new Cl(i,22);return s.rotateZ(-Math.PI/2),s.scale(1,1,n.thick/n.tall),s.computeVertexNormals(),s}const _R=new Ge(15257760);function xR(n,e,t){const i=n.getAttribute("position"),r=new Float32Array(i.count*3),s=new Ge;for(let o=0;o<i.count;o+=1){const a=i.getY(o)/t;s.copy(e).multiplyScalar(1-.62*bg.smoothstep(a,.3,.8)),s.lerp(_R,.92*bg.smoothstep(-a,.18,.42)).toArray(r,o*3)}return n.setAttribute("color",new Ht(r,3)),n}function yR(n,e){const t=new Ge(n.enamel),i=new Ge(n.trim),r=new Ge(4863008),s=new ii,o=Zc[e],a=Zc[e+1],l=n.thick/n.tall;s.add(xR(vR(n,o,a),e%2===0?t:t.clone().lerp(i,.2),n.tall));const u=$i(n,a)*1.06;s.add(Pi(new ri(u,.012,6,28),i),-(a-o),0,0,0,Math.PI/2,0,l,1,1);const c=n.fin;if(e===0){s.add(Pi(new zt($i(n,.03)*.85,12,8),i),-.012,0,0,0,0,0,1,1,l);for(const h of[-1,1]){const f=$i(n,.17)*l*.86*h;s.add(Pi(new ri(.045,.014,8,18),i),-.15,.03,f,0,h*.45,0);const p=Bu([[0,0],[-.06,.03],[-.26*c,-.05],[-.24*c,-.1],[-.15*c,-.12],[-.03,-.05]]);s.add(Pi(p,i),-.28,-$i(n,.3)*.34,$i(n,.3)*l*.84*h,h*.75,h*.36,.1)}}else if(e===1){s.add(Pi(Bu([[.14,-.02],[.03,.23*c],[-.04,.17*c],[-.1,.25*c],[-.15,.14*c],[-.21,.17*c],[-.22,-.03]]),i),-.02,$i(n,.5)*.92,0);const h=$i(n,.52)*l;s.add(Pi(Ui(.07,10,.02,"round",.02),r),-.12,0,h*1.02),s.add(Pi(dc(.1),i),-.12,0,h*.9,0,0,.5,.55),s.add(Pi(Ui(.07,10,.02,"round",.02),r),-.12,0,-h*1.02)}else if(e===2)s.add(Pi(Bu([[.05,.02],[-.1,-.13*c],[-.17,-.11*c],[-.15,.02]]),i),0,-$i(n,.72)*.86,0);else{const h=Bu([[.05,.03],[-.1,.14*c],[-.27,.27*c],[-.22,.13*c],[-.25,.1*c],[-.19,.02],[-.25,-.08*c],[-.22,-.12*c],[-.27,-.25*c],[-.1,-.13*c],[.05,-.03]]);s.add(Pi(h,i),-(a-o)*.8,0,0);for(const f of[-.55,0,.55])s.add(Pi(new Ct(.006,.01,.2,6),r),-(a-o)-.08,Math.sin(f)*.09,0,0,0,Math.PI/2+f)}return s.geometry()}class MR{constructor(e){this.group=new gn,this.bodies=[],this.eyes=[],this.eyeMaterials=[],this.root=new Tt,this.links=[],e.map.repeat.set(2.5,1.4),e.bump.repeat.set(2.5,1.4),this.material=new vt({color:14079702,vertexColors:!0,map:e.map,bumpMap:e.bump,bumpScale:1.1,metalness:.5,roughness:.32,side:on,envMapIntensity:1.1});let t=this.root;for(let i=0;i<ku;i+=1){const r=new Tt;r.position.x=i===0?.5:-(Zc[i]-Zc[i-1]),t.add(r),this.links.push(r),t=r}gR.forEach((i,r)=>{const s=[];for(let c=0;c<ku;c+=1){const h=new qc(yR(i,c),this.material,Nv[r]);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,s.push(h),this.group.add(h)}this.bodies.push(s);const o=new vt({color:1708554,emissive:i.eye,emissiveIntensity:.7,roughness:.08,metalness:.1,bumpMap:e.bump,bumpScale:.05}),a=i.thick/i.tall,l=new ii;for(const c of[-1,1])l.add(new zt(.037,14,10),-.15,.03,$i(i,.17)*a*.88*c);const u=new qc(l.geometry(),o,Nv[r]);u.frustumCulled=!1,this.eyes.push(u),this.eyeMaterials.push(o),this.group.add(u)})}update(e,t,i){for(const r of e){this.root.position.copy(r.pos),this.root.quaternion.copy(r.turn),this.root.scale.setScalar(r.length);const s=.05+r.effort*.26;for(let a=0;a<ku;a+=1)this.links[a].rotation.y=Math.sin(r.beat-a*.85)*s*(a===0?.35:.65+a*.32)*Math.min(1,r.effort*5);this.root.updateMatrixWorld(!0);const o=this.bodies[r.shoal];for(let a=0;a<ku;a+=1)o[a].setMatrixAt(r.place,this.links[a].matrixWorld);this.eyes[r.shoal].setMatrixAt(r.place,this.links[0].matrixWorld)}this.bodies.forEach(r=>r.forEach(s=>{s.instanceMatrix.needsUpdate=!0})),this.eyes.forEach((r,s)=>{r.instanceMatrix.needsUpdate=!0;const o=Math.min(1,e.reduce((a,l)=>l.shoal===s?Math.max(a,l.fear):a,0));this.eyeMaterials[s].emissiveIntensity=(.12+.88*Math.min(1,t[s].drive*2))*(.7+i*2.4)*(1+o*1.4)})}}const ba={left:-4.15,right:4.15,bottom:-.3,top:7},Dv=1.7,SR=5.1,Uv=3.35;function Fv(n){const{width:e,height:t,inset:i,free:r,shape:s}=n;return s==="upright"?{left:i.left+6,right:e-i.right-6,top:Math.max(r.top,i.top)+8,bottom:r.bottom-6}:s==="short"?{left:i.left,right:(n.actions?n.actions.left:e-i.right)-6,top:i.top+2,bottom:n.meters?n.meters.top:t-i.bottom-2}:{left:i.left+10,right:(n.actions?n.actions.left:e-i.right)-10,top:i.top+6,bottom:t-i.bottom-88}}function wR(n){const{width:e,height:t,shape:i}=n;if(i==="upright")return{left:10,right:e-10,top:6,bottom:t*.27};const r=Math.min(460,e*.62)+Math.max(16,Math.min(64,e*.05));return e-r>260?{left:r+10,right:e-8,top:6,bottom:t-20}:{left:0,right:e,top:0,bottom:t}}class ER{constructor(){this.camera=new Vn(30,16/9,.5,80),this.distance=16,this.scale=80,this.frame={left:0,top:0,right:0,bottom:0},this.swayX=0,this.swayY=0,this.set=!1}update(e,t,i,r,s){const{width:o,height:a}=t,l=this.set?1-Math.exp(-e*5):1;this.set=!0,this.frame.left+=(i.left-this.frame.left)*l,this.frame.right+=(i.right-this.frame.right)*l,this.frame.top+=(i.top-this.frame.top)*l,this.frame.bottom+=(i.bottom-this.frame.bottom)*l,this.swayX+=(r-this.swayX)*(1-Math.exp(-e*2.5)),this.swayY+=(s-this.swayY)*(1-Math.exp(-e*2.5));const u=ba.top-ba.bottom,c=ba.right-ba.left,h=Math.max(60,this.frame.right-this.frame.left),f=Math.max(60,this.frame.bottom-this.frame.top);this.scale=Math.min(h/c,f/u),this.distance=a/(2*Math.tan(this.camera.fov*Math.PI/360)*this.scale);const p=h-c*this.scale,m=t.shape==="short"&&t.actions?p*.46:0,x=(this.frame.left+this.frame.right)/2+m,v=this.frame.bottom-(f-u*this.scale)/2-(Uv-ba.bottom)*this.scale;this.camera.position.set(this.swayX*1.5,SR+this.swayY*.6,Dv+this.distance),this.camera.lookAt(0,Uv,Dv),this.camera.setViewOffset(o,a,o/2-x,a/2-v,o,a),this.camera.updateMatrixWorld()}snap(){this.set=!1}}const vM=.22,TR=["copper","main","teal"];class AR{constructor(){this.found=new Set,this.all=3+Bt.length*2+4}reset(){this.found.clear()}find(e){return this.found.has(e)?!1:(this.found.add(e),!0)}has(e){return this.found.has(e)}get pieces(){return Bt.reduce((e,t,i)=>e+(this.found.has(`piece${i}`)?1:0),0)}get progress(){return Math.min(1,this.found.size/this.all)}line(e){if(e[Di].level<=0)return"Wind the middle key";if(!this.has("key0")||!this.has("key2"))return"Wind the other keys";if(!this.has("swap"))return"Swap a gear behind the glass";if(!this.has("tap"))return"Tap the glass";const t=e.findIndex(i=>i.level<=0);return t>=0?`Wind the ${TR[t]} key`:e[Di].level<vM?"Main spring is running down":this.pieces<Bt.length?this.pieces<2?"Match all three gears":`Match the gears: ${this.pieces} of ${Bt.length} seen`:this.has("lamp")?this.has("nose")?"Wind, swap and watch":"Hold still on the glass":"Put out the lamp"}}function Qm(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function cn(n,e,t,i,r,s,o=!0){const a=n.canvas2d(e,t),l=a.getContext("2d",{willReadFrequently:!0});l&&s(l,e,t,Qm(i));const u=new _E(a);return r&&(u.colorSpace=ni),o&&(u.wrapS=Sl,u.wrapT=Sl),u.anisotropy=4,u}const Kt=(n,e=1)=>{const t=Math.round(Math.min(255,Math.max(0,n)));return`rgba(${t},${t},${t},${e})`};function jr(n,e,t,i,r,s,o){for(let a=0;a<r;a+=1){const l=i()*e,u=i()*t,c=s*(.4+i()),h=o(i());for(const f of[-e,0,e])for(const p of[-t,0,t]){if(l+f+c<0||l+f-c>e||u+p+c<0||u+p-c>t)continue;const m=n.createRadialGradient(l+f,u+p,0,l+f,u+p,c);m.addColorStop(0,h),m.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=m,n.fillRect(l+f-c,u+p-c,c*2,c*2)}}}function bR(n){const e=cn(n,512,512,11,!0,(r,s,o,a)=>{r.fillStyle="#efe9df",r.fillRect(0,0,s,o),jr(r,s,o,a,60,70,l=>l<.6?"rgba(88,58,28,0.16)":"rgba(255,250,235,0.2)"),jr(r,s,o,a,26,22,()=>"rgba(52,84,70,0.16)");for(let l=0;l<1500;l+=1)r.fillStyle=a()<.5?"rgba(60,40,20,0.07)":"rgba(255,255,255,0.09)",r.fillRect(a()*s,a()*o,30+a()*170,1)}),t=cn(n,512,512,12,!1,(r,s,o,a)=>{r.fillStyle=Kt(128),r.fillRect(0,0,s,o),jr(r,s,o,a,50,40,l=>Kt(l*255,.12));for(let l=0;l<1800;l+=1)r.fillStyle=Kt(a()*255,.12),r.fillRect(a()*s,a()*o,20+a()*150,1)}),i=cn(n,256,256,13,!1,(r,s,o,a)=>{r.fillStyle=Kt(150),r.fillRect(0,0,s,o),jr(r,s,o,a,70,34,l=>Kt(l<.5?70:240,.22))});return{map:e,bump:t,rough:i}}function _M(n,e,t,i){const r=(l,u,c,h,f)=>{for(let p=0;p<420;p+=1){const m=h()*c,x=3+h()*9,v=1+Math.floor(h()*2),d=h()*Math.PI*2;l.strokeStyle=f(h()),l.lineWidth=.6+h()*2.4;for(const g of[-c,0,c]){l.beginPath();for(let y=0;y<=u;y+=16)l.lineTo(y,m+g+Math.sin(y/u*Math.PI*2*v+d)*x);l.stroke()}}},s=cn(n,1024,512,e,!0,(l,u,c,h)=>{l.fillStyle=i,l.fillRect(0,0,u,c),l.globalAlpha=.35,r(l,u,c,h,()=>t),l.globalAlpha=1,jr(l,u,c,h,26,160,f=>f<.6?"rgba(20,8,2,0.22)":"rgba(255,190,120,0.08)")}),o=cn(n,1024,512,e,!1,(l,u,c,h)=>{l.fillStyle=Kt(140),l.fillRect(0,0,u,c),l.globalAlpha=.3,r(l,u,c,h,()=>Kt(40))}),a=cn(n,256,256,e+1,!1,(l,u,c,h)=>{l.fillStyle=Kt(150),l.fillRect(0,0,u,c),jr(l,u,c,h,60,40,f=>Kt(f<.5?90:220,.3))});return{map:s,bump:o,rough:a}}function RR(n){const e=t=>(i,r,s,o)=>{i.fillStyle=t?Kt(90):"#ffffff",i.fillRect(0,0,r,s);const a=8,l=r/a;for(let u=a+1;u>=-1;u-=1)for(let c=-1;c<=a;c+=1){const h=(c+(u%2+2)%2*.5)*l,f=u*l,p=i.createRadialGradient(h,f,l*.1,h,f,l*.72);if(t)p.addColorStop(0,Kt(200)),p.addColorStop(.86,Kt(150)),p.addColorStop(1,Kt(20));else{const m=236+o()*19;p.addColorStop(0,Kt(m)),p.addColorStop(.8,Kt(m-14)),p.addColorStop(1,Kt(120))}i.fillStyle=p,i.beginPath(),i.arc(h,f,l*.72,0,Math.PI*2),i.fill(),i.fillStyle=t?Kt(255):"rgba(255,240,205,0.9)",i.beginPath(),i.arc(h,f+l*.42,l*.08,0,Math.PI*2),i.fill()}};return{map:cn(n,256,256,21,!0,e(!1)),bump:cn(n,256,256,21,!1,e(!0))}}function CR(n){const e=t=>(i,r,s,o)=>{i.fillStyle=t?Kt(110):"#a98b5c",i.fillRect(0,0,r,s),jr(i,r,s,o,40,50,a=>t?Kt(a*255,.25):`rgba(${a<.5?"70,48,22":"240,214,160"},0.2)`);for(let a=0;a<5200;a+=1){const l=o();i.fillStyle=t?Kt(l*255,.7):l<.12?"#f3d58b":l<.2?"#4f8d8f":l<.3?"#8a4a2c":`rgba(${l<.65?"96,72,40":"226,200,150"},0.6)`,i.beginPath(),i.arc(o()*r,o()*s,.8+o()*2,0,Math.PI*2),i.fill()}};return{map:cn(n,512,512,31,!0,e(!1)),bump:cn(n,512,512,31,!1,e(!0))}}function PR(n,e,t){return cn(n,256,256,41+e,!0,(i,r)=>{i.fillStyle="#e8c67a",i.fillRect(0,0,r,r),xM(i,0,0,r,e,t)},!1)}function xM(n,e,t,i,r,s){n.save(),n.translate(e,t),n.scale(i/256,i/256);{n.fillStyle=s,n.beginPath(),n.arc(128,128,128*.9,0,Math.PI*2),n.fill();const l=n.createLinearGradient(0,0,0,256);l.addColorStop(0,"rgba(255,255,255,0.22)"),l.addColorStop(.55,"rgba(255,255,255,0)"),n.fillStyle=l,n.beginPath(),n.arc(128,128,128*.9,0,Math.PI*2),n.fill(),n.strokeStyle="#fff3d6",n.fillStyle="#fff3d6",n.lineWidth=15,n.lineCap="round",n.lineJoin="round";const u=(c,h,f)=>{n.beginPath(),n.ellipse(c,h,f,f*.55,0,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(c-f*.7,h),n.lineTo(c-f*1.6,h-f*.6),n.lineTo(c-f*1.6,h+f*.6),n.closePath(),n.fill()};if(r===0)n.beginPath(),n.ellipse(128,128,72,34,0,.5,Math.PI*1.85),n.stroke(),n.beginPath(),n.moveTo(168,78),n.lineTo(206,114),n.lineTo(158,122),n.fill();else if(r===1)for(const c of[68,34])n.beginPath(),n.arc(128,128,c,0,Math.PI*2),n.stroke();else if(r===2){n.beginPath();for(let c=0;c<=64;c+=1){const h=c/64*Math.PI*2;n.lineTo(128+Math.sin(h)*78,128+Math.sin(h*2)*40)}n.closePath(),n.stroke()}else if(r===3)for(const c of[-50,0,50])n.beginPath(),n.moveTo(128+c-22,78),n.lineTo(128+c+22,128),n.lineTo(128+c-22,178),n.stroke();else u(142,94,40),n.save(),n.globalAlpha=.55,u(142,172,40),n.restore(),n.fillStyle=s,n.beginPath(),n.arc(160,102,6,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(160,164,6,0,Math.PI*2),n.fill()}n.restore()}function LR(n){return cn(n,1024,512,51,!0,(e,t,i,r)=>{e.fillStyle="#1a0f09",e.fillRect(0,0,t,i);const s=["#5e2a1c","#33442f","#24364a","#6b4c22","#472236","#7a6540","#2d2a28","#1f4a4a"],o=4,a=i/o;for(let l=0;l<o;l+=1){let u=0;const c=(l+1)*a-12;for(;u<t;){if(r()<.05){u+=20+r()*40;continue}const h=9+r()*20,f=a*(.6+r()*.24);e.fillStyle=s[Math.floor(r()*s.length)],e.fillRect(u,c-f,h-1,f),e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(u+h-4,c-f,3,f),e.fillStyle="rgba(232,190,110,0.55)",r()<.7&&(e.fillRect(u+2,c-f*.84,h-5,2),e.fillRect(u+2,c-f*.2,h-5,2)),u+=h}e.fillStyle="#3d2413",e.fillRect(0,c,t,12),e.fillStyle="rgba(255,200,130,0.12)",e.fillRect(0,c,t,2)}for(let l=0;l<5;l+=1)e.fillStyle="#2f1b0e",e.fillRect(l/4*t-9,0,18,i);e.globalAlpha=.16;for(let l=0;l<14;l+=1){const u=l/14*Math.PI*2;e.drawImage(e.canvas,Math.cos(u)*3.4,Math.sin(u)*3.4)}})}function Nl(n){return cn(n,128,128,61,!0,(e,t)=>{const i=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.36)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)},!1)}function IR(n){return cn(n,512,384,71,!0,(e,t,i,r)=>{e.fillStyle="#d9c69c",e.fillRect(0,0,t,i),jr(e,t,i,r,30,80,s=>s<.5?"rgba(120,80,30,0.14)":"rgba(255,245,210,0.2)"),e.strokeStyle="rgba(60,40,26,0.8)",e.lineWidth=2,e.beginPath(),e.ellipse(220,170,120,62,0,0,Math.PI*2),e.stroke();for(const s of[150,200,250,300])e.beginPath(),e.ellipse(s,170,10,50-Math.abs(s-215)*.32,0,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(338,170),e.lineTo(420,110),e.lineTo(402,170),e.lineTo(420,230),e.closePath(),e.stroke(),e.beginPath(),e.arc(136,154,10,0,Math.PI*2),e.stroke();for(const[s,o,a]of[[90,310,34],[152,322,22],[430,310,40]]){e.beginPath(),e.arc(s,o,a,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(s,o,a*.3,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const u=l/12*Math.PI*2;e.beginPath(),e.moveTo(s+Math.cos(u)*a,o+Math.sin(u)*a),e.lineTo(s+Math.cos(u)*(a+6),o+Math.sin(u)*(a+6)),e.stroke()}}e.lineWidth=1.4;for(let s=0;s<7;s+=1){e.beginPath();for(let o=210;o<370-s%3*24;o+=5)e.lineTo(o,288+s*11+r()*4);e.stroke()}},!1)}function NR(n){return cn(n,512,768,81,!0,(e,t,i,r)=>{const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#16233f"),s.addColorStop(.6,"#2c456c"),s.addColorStop(1,"#58708c"),e.fillStyle=s,e.fillRect(0,0,t,i);for(let a=0;a<90;a+=1)e.fillStyle=`rgba(226,236,255,${.25+r()*.7})`,e.beginPath(),e.arc(r()*t,r()*i*.72,.8+r()*1.6,0,Math.PI*2),e.fill();const o=e.createRadialGradient(438,392,8,438,392,190);o.addColorStop(0,"rgba(228,224,212,1)"),o.addColorStop(.24,"rgba(214,212,204,1)"),o.addColorStop(.27,"rgba(176,196,226,0.42)"),o.addColorStop(1,"rgba(150,180,226,0)"),e.fillStyle=o,e.fillRect(0,0,t,i),e.fillStyle="rgba(170,176,186,0.35)";for(const[a,l,u]of[[424,380,12],[454,404,9],[444,372,6]])e.beginPath(),e.arc(a,l,u,0,Math.PI*2),e.fill();e.fillStyle="rgba(120,146,184,0.3)";for(const[a,l,u]of[[372,428,150],[470,442,110],[120,300,170]])e.beginPath(),e.ellipse(a,l,u,9,0,0,Math.PI*2),e.fill();for(const[a,l,u]of[[610,"#22344e",0],[660,"#0f1826",.5]]){let c=-20;for(;c<t;){const h=60+r()*70,f=a-r()*60;e.fillStyle=l,e.fillRect(c,f,h,i-f),e.beginPath(),e.moveTo(c-6,f),e.lineTo(c+h/2,f-34-r()*22),e.lineTo(c+h+6,f),e.fill(),e.fillRect(c+h*.68,f-50,12,50),r()<u&&(e.fillStyle="rgba(255,190,96,0.95)",e.fillRect(c+h*.3,f+18,12,16),r()<.6&&e.fillRect(c+h*.3+18,f+18,12,16)),c+=h}}e.globalAlpha=.22;for(let a=0;a<10;a+=1){const l=a/10*Math.PI*2;e.drawImage(e.canvas,Math.cos(l)*3,Math.sin(l)*3)}e.globalAlpha=1,e.fillStyle="#120b07";for(const a of[0,t/2-11,t-22])e.fillRect(a,0,22,i);for(const a of[0,i/3-10,i/3*2-10,i-24])e.fillRect(0,a,t,22);e.fillStyle="rgba(255,190,120,0.16)";for(const a of[i/3-10,i/3*2-10])e.fillRect(0,a,t,4);for(const a of[0,t/2-11])e.fillRect(a,0,4,i)},!1)}const Ov="600 15px system-ui, -apple-system, Segoe UI, sans-serif",kv="500 13px system-ui, -apple-system, Segoe UI, sans-serif",vr=26,Mp=8,bf=Bt.length*vr+(Bt.length-1)*Mp;class DR{constructor(e){this.canvas=e,this.shown=0,this.last={title:"",hint:""},this.mark=0}clear(){const e=this.canvas.getContext("2d");e&&e.clearRect(0,0,this.canvas.width,this.canvas.height),this.shown=0}draw(e,t,i,r,s,o,a){const l=this.canvas.getContext("2d");if(!l||(l.clearRect(0,0,this.canvas.width,this.canvas.height),a&&(this.last=a),this.shown+=((a?1:0)-this.shown)*(1-Math.exp(-e*14)),this.shown<.03))return;const{free:u}=t,{title:c,hint:h,gear:f}=this.last;l.font=Ov;let p=l.measureText(c).width;l.font=kv,h&&(p=Math.max(p,l.measureText(h).width));const m=8,x=h?46:30,v=f!==void 0&&u.right-u.left>=bf+24+m*2&&u.bottom-u.top>=x+vr+14+m*2;v&&(p=Math.max(p,bf));const d=Math.ceil(p)+24,g=x+(v?vr+14:0);if(u.right-u.left<d+m*2||u.bottom-u.top<g+m*2)return;let y=i-d/2,S=Math.min(r-s-g-8,Math.max(u.top+m,r-s-g-8-o));if(S<u.top+m&&(S=u.top+m+g<r-10&&o>0?u.top+m:r+s+8),y=Math.min(u.right-m-d,Math.max(u.left+m,y)),S=Math.min(u.bottom-m-g,Math.max(u.top+m,S)),l.save(),l.globalAlpha=this.shown,l.fillStyle="rgba(24, 15, 9, 0.86)",l.beginPath(),l.roundRect(y,S,d,g,8),l.fill(),l.textAlign="center",l.textBaseline="middle",l.fillStyle="#fff1d6",l.font=Ov,l.fillText(c,y+d/2,S+16),h&&(l.fillStyle="#e2c796",l.font=kv,l.fillText(h,y+d/2,S+33)),v&&f!==void 0){const A=y+(d-bf)/2,E=S+x+2;this.mark+=(f-this.mark)*(1-Math.exp(-e*20)),Bt.forEach((_,w)=>{l.globalAlpha=this.shown*(w===f?1:.5),xM(l,A+w*(vr+Mp),E,vr,w,_.enamel)}),l.globalAlpha=this.shown,l.strokeStyle="#fff1d6",l.lineWidth=2,l.beginPath(),l.arc(A+this.mark*(vr+Mp)+vr/2,E+vr/2,vr/2+2.5,0,Math.PI*2),l.stroke()}l.restore()}}const pc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class sa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const UR=new Km(-1,1,1,-1,0,1);class FR extends Ot{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const OR=new FR;class jm{constructor(e){this._mesh=new Ke(OR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,UR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sp extends sa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pl.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new jm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Bv extends sa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class kR extends sa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class BR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ye);this._width=i.width,this._height=i.height,t=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sp(pc),this.copyPass.material.blending=Ns,this.timer=new lT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bv!==void 0&&(o instanceof Bv?i=!0:o instanceof kR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const zu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class zR extends sa{constructor(){super(),this.isOutputPass=!0,this.uniforms=Pl.clone(zu.uniforms),this.material=new nM({name:zu.name,uniforms:this.uniforms,vertexShader:zu.vertexShader,fragmentShader:zu.fragmentShader}),this._fsQuad=new jm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Em?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Am?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Tm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class GR extends sa{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const HR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class jo extends sa{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(s,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new kn(s,o,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new kn(s,o,{type:On,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=HR;this.highPassUniforms=Pl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ye(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pl.clone(pc.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:pc.vertexShader,fragmentShader:pc.fragmentShader,premultipliedAlpha:!0,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new xi,this._fsQuad=new jm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ye(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=jo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=jo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new an({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}jo.BlurDirectionX=new ye(1,0);jo.BlurDirectionY=new ye(0,1);const zv=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,VR=`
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
}`,WR=`
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  vec4 at = texture2D(tDiffuse, vUv);
  float most = max(at.r, max(at.g, at.b));
  if (!(most >= 0.0 && most < 60000.0)) { gl_FragColor = vec4(3.0, 2.6, 2.0, 1.0); return; }
  gl_FragColor = vec4(at.rgb * min(1.0, 3.0 / max(most, 0.001)), at.a);
}`;class XR{constructor(e,t,i){this.kit=e,this.scene=t,this.camera=i,this.composer=null,this.size=new ye,this.made="",this.quality="high"}render(e){if(this.kit.quality==="low"){e.render(this.scene,this.camera);return}if(e.getDrawingBufferSize(this.size),!this.composer||this.quality!==this.kit.quality){if(this.composer){for(const r of this.composer.passes)r.dispose();this.composer.dispose()}this.quality=this.kit.quality,this.made="";const i=new kn(this.size.x,this.size.y,{type:On,samples:this.quality==="high"?4:2});this.composer=new BR(e,i),this.composer.addPass(new GR(this.scene,this.camera)),this.composer.addPass(new Sp(new an({uniforms:{tDiffuse:{value:null}},vertexShader:zv,fragmentShader:WR}))),this.composer.addPass(new jo(new ye(this.size.x/2,this.size.y/2),.25,.55,1.05)),this.composer.addPass(new zR),this.composer.addPass(new Sp(new an({uniforms:{tDiffuse:{value:null}},vertexShader:zv,fragmentShader:VR})))}const t=`${this.size.x}x${this.size.y}`;t!==this.made&&(this.made=t,this.composer.setSize(this.size.x,this.size.y)),this.composer.render()}}const Ra=new I;function pi(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ra.copy(e),Ra[i]=0,Ra.normalize();const u=.5*o/(o+a),c=1-Ra.angleTo(n)/l;return Math.sign(Ra[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Dn extends nr{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,u=new I,c=new I(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,x=new I,v=.5/o;for(let d=0,g=0;d<h.length;d+=3,g+=2)switch(l.fromArray(h,d),u.copy(l),u.x-=Math.sign(u.x)*v,u.y-=Math.sign(u.y)*v,u.z-=Math.sign(u.z)*v,u.normalize(),h[d+0]=c.x*Math.sign(l.x)+u.x*s,h[d+1]=c.y*Math.sign(l.y)+u.y*s,h[d+2]=c.z*Math.sign(l.z)+u.z*s,f[d+0]=u.x,f[d+1]=u.y,f[d+2]=u.z,Math.floor(d/m)){case 0:x.set(1,0,0),p[g+0]=pi(x,u,"z","y",s,i),p[g+1]=1-pi(x,u,"y","z",s,t);break;case 1:x.set(-1,0,0),p[g+0]=1-pi(x,u,"z","y",s,i),p[g+1]=1-pi(x,u,"y","z",s,t);break;case 2:x.set(0,1,0),p[g+0]=1-pi(x,u,"x","z",s,e),p[g+1]=pi(x,u,"z","x",s,i);break;case 3:x.set(0,-1,0),p[g+0]=1-pi(x,u,"x","z",s,e),p[g+1]=1-pi(x,u,"z","x",s,i);break;case 4:x.set(0,0,1),p[g+0]=1-pi(x,u,"x","y",s,e),p[g+1]=1-pi(x,u,"y","x",s,t);break;case 5:x.set(0,0,-1),p[g+0]=pi(x,u,"x","y",s,e),p[g+1]=1-pi(x,u,"y","x",s,t);break}}static fromJSON(e){return new Dn(e.width,e.height,e.depth,e.segments,e.radius)}}const wp=-99,$t=wp,pn=[0,2,4],Ep=[1,3,5],Cs=[3,5,7],oi=[-3,-1,1],tl=[-2,0,2],nl={melody:[4,2,4,7,$t,4,3,1,3,6,$t,3,1,3,6,8,$t,6,7,4,2,4,$t,$t,4,2,4,7,$t,9,10,9,7,5,$t,7,8,5,3,6,4,8,7,4,2,7,$t,$t],chords:[pn,pn,oi,oi,oi,oi,pn,pn,pn,pn,Cs,Cs,Ep,oi,pn,pn],canon:0,tempo:138},YR={melody:[5,7,9,10,$t,7,9,8,7,8,$t,6,5,7,9,12,10,$t,11,9,7,8,$t,11,9,7,5,10,7,5,9,7,4,8,6,4,7,5,3,8,6,4,7,9,7,7,$t,$t],chords:[tl,Cs,pn,oi,tl,Cs,pn,oi,tl,Cs,pn,oi,Cs,oi,pn,pn],canon:0,tempo:122},qR={melody:[4,$t,2,5,4,2,3,5,8,8,6,4,9,7,4,7,5,$t,8,$t,5,6,8,11],chords:[pn,tl,Ep,oi,pn,tl,Ep,oi],canon:4,tempo:146},$R={...nl,melody:nl.melody.map(n=>n===$t?$t:11-n),chords:nl.chords.map(n=>n===pn?pn:n===oi?Cs:oi),tempo:118},KR={...nl,tempo:196},Tp=[nl,qR,YR,KR,$R],ZR=[0,2,4,5,7,9,11],JR=523.25,QR=["Waltz","Round","Ribbon","Gallop","Mirror"];function pr(n){const e=Math.floor(n/7);return JR*Math.pow(2,e+ZR[n-e*7]/12)}const jR=.09,Gv=1.25;function eC(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=6,i.connect(t);const r=e.createGain();r.connect(i);const o=e.createBuffer(2,Math.floor(e.sampleRate*1.9),e.sampleRate);for(let X=0;X<2;X+=1){const te=o.getChannelData(X);let k=0;for(let ie=0;ie<te.length;ie+=1){const ue=ie/te.length;k+=(Math.random()*2-1-k)*(.75-.6*ue),te[ie]=k*Math.pow(1-ue,3.4)}}const a=e.createConvolver();a.buffer=o;const l=e.createGain();l.gain.value=.5,a.connect(l).connect(i);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=u.getChannelData(0);for(let X=0;X<c.length;X+=1)c[X]=Math.random()*2-1;const h=e.createGain();h.gain.value=Gv;const f=e.createBiquadFilter();f.type="peaking",f.frequency.value=780,f.Q.value=.9,f.gain.value=4;const p=[-.32,0,.32].map(X=>{const te=e.createStereoPanner();return te.pan.value=X,te.connect(h),te});h.connect(f).connect(r);const m=e.createGain();m.gain.value=.55,f.connect(m).connect(a);const x=(X,te,k)=>{const ie=e.createBufferSource();ie.buffer=u,ie.loop=!0;const ue=e.createBiquadFilter();ue.type=X,ue.frequency.value=te,ue.Q.value=k;const ve=e.createGain();return ve.gain.value=0,ie.connect(ue).connect(ve).connect(r),ie.start(),{gain:ve,filter:ue}},v=x("lowpass",260,.6),d=x("bandpass",620,2.4),g=x("bandpass",1700,.7),y=e.createGain();y.gain.value=1.35,y.connect(r);const S=[-.6,-.36,0,.36,.6].map(X=>{const te=e.createStereoPanner();return te.pan.value=X,te.connect(y),te}),A=X=>S[Math.min(4,Math.max(0,Math.round(X/1.5)+2))],E=[-2.2,0,2.2],_=(X,te,k,ie,ue,ve,z,de=r)=>{if(te>16e3)return;const Ce=e.createOscillator(),Me=e.createGain();if(Ce.type=X,Ce.frequency.setValueAtTime(te,ie),k!==te&&Ce.frequency.exponentialRampToValueAtTime(Math.max(20,k),ie+ue),Me.gain.setValueAtTime(1e-4,ie),Me.gain.exponentialRampToValueAtTime(ve,ie+.004),Me.gain.exponentialRampToValueAtTime(1e-4,ie+ue),Ce.connect(Me).connect(de),z>0){const Le=e.createGain();Le.gain.value=z,Me.connect(Le).connect(a)}Ce.start(ie),Ce.stop(ie+ue+.03)},w=(X,te,k,ie,ue,ve,z,de=1,Ce=r)=>{const Me=e.createBufferSource();Me.buffer=u;const Le=e.createBiquadFilter();Le.type=X,Le.Q.value=de,Le.frequency.setValueAtTime(te,ie),k!==te&&Le.frequency.exponentialRampToValueAtTime(k,ie+ue);const Ee=e.createGain();if(Ee.gain.setValueAtTime(1e-4,ie),Ee.gain.exponentialRampToValueAtTime(ve,ie+Math.min(.01,ue*.2)),Ee.gain.exponentialRampToValueAtTime(1e-4,ie+ue),Me.connect(Le).connect(Ee).connect(Ce),z>0){const ne=e.createGain();ne.gain.value=z,Ee.connect(ne).connect(a)}Me.start(ie,Math.random()*1.2),Me.stop(ie+ue+.03)},D=(X,te,k)=>{const ie=Math.min(2.6,1.1+500/X),ue=p[X<480?0:X<1e3?1:2];_("sine",X,X,te,ie,k,0,ue),_("sine",X*2.003,X*2.003,te,ie*.45,k*.22,0,ue),_("sine",X*5.41,X*5.41,te,.16,k*.13,0,ue)},R=(X,te,k,ie)=>{const ue=e.createGain();ue.gain.setValueAtTime(0,te),ue.gain.linearRampToValueAtTime(ie,te+k*.45),ue.gain.linearRampToValueAtTime(0,te+k*1.25),ue.connect(r);const ve=e.createGain();ve.gain.value=.9,ue.connect(ve).connect(a);for(const z of[-5,6]){const de=e.createOscillator();de.frequency.value=X,de.detune.value=z,de.connect(ue),de.start(te),de.stop(te+k*1.25+.05)}};let U=0,H=0,$=2,N=.6,G=!1,ee=.7,W=0,V=0;const O=()=>e.currentTime+.004,Y=[.89,.72,1.06],Q=X=>{const te=O(),k=420+700*(1-X)+Math.random()*120;_("sine",k,k*1.7,te,.07+X*.05,.022+X*.02,.4)};return{update(X,te,k,ie,ue,ve){if(V+=X,e.state!=="running")return;const z=e.currentTime,de=te[Di],Ce=Math.max(te[0].drive,de.drive,te[2].drive);v.gain.gain.setTargetAtTime(.14+.05*Math.sin(V*.41)+Ce*.03,z,.4),v.filter.frequency.setTargetAtTime(300+70*Math.sin(V*.23)+Ce*80,z,.5),g.gain.gain.setTargetAtTime((.004+Ce*.006)*(1+.6*Math.sin(V*1.7)*Math.sin(V*.63)),z,.15),d.gain.gain.setTargetAtTime(Ce*.012*k,z,.2),d.filter.frequency.setTargetAtTime(380+Ce*420,z,.2),h.gain.setTargetAtTime(Gv*k,z,.3);const Me=Tp[de.gear];if(de.drive>.02){const Le=Me.tempo/60*de.drive,Ee=U;U+=Le*X;const ne=Me.chords.length;for(let le=Math.ceil(Ee*2);le<U*2;le+=1){const pe=z+jR+(le/2-Ee)/Le,ge=le%2===0,Se=Math.floor(le/2),Ie=Math.floor(Se/3)%ne,Ue=Se%3,$e=Me.chords[Ie];if(ge){const qe=Me.melody[Ie*3+Ue];if(qe!==wp&&(D(pr(qe),pe,Ue===0?.17:.13),ve(qe)),Me.canon>0&&Se>=Me.canon*3){const Je=(Se-Me.canon*3)%(ne*3),F=Me.melody[Je];F!==wp&&(D(pr(F-7),pe,.08),ve(F-7))}if(ie&&Ue===0&&$e.forEach((Je,F)=>R(pr(Je-7),pe,3/Le,[.03,.022,.018][F])),te[0].drive>.05){const Je=Math.min(1,te[0].drive*1.4);Ue===0?D(pr($e[0]-14),pe,.15*Je):(D(pr($e[1]-7),pe,.05*Je),D(pr($e[2]-7),pe,.05*Je))}}if(te[2].drive>.05&&(!ge||Ue>0)){const qe=le%6,Je=$e[[0,1,2,1,2,1][qe]]+($e[0]<0?14:7)+(qe===4?7:0);D(pr(Je),pe,.034*Math.min(1,te[2].drive*1.4))}}}if(H-=X*Ce,H<=0&&Ce>.03&&(H=.36,w("bandpass",2900,2900,z+.01,.018,.035*k,.2,5)),N-=X,N<=0){N+=1,G=!G;const Le=k*(1-.8*Ce);w("bandpass",G?1500:1850,G?1300:1600,z+.01,.03,.13*Le,.8,4,S[3]),_("sine",G?410:520,G?380:480,z+.01,.05,.03*Le,.8,S[3])}if(ee-=X,ee<=0&&(ee=.85+Math.random()*.8,ue))for(let Le=0;Le<4;Le+=1)_("sine",4150,4080,z+.01+Le*.055,.045,.012*k,.7,S[4]);$-=X,$<=0&&($=1.2+Math.random()*4,Q(.35+Math.random()*.4))},stroke(X,te){const k=O(),ie=Y[X]*(1+te*.55),ue=A(E[X]);for(let ve=0;ve<4;ve+=1){const z=k+ve*.05;w("bandpass",2300*ie,1700*ie,z,.026,.26+ve*.03,.15,3,ue),_("triangle",330*ie,210*ie,z,.035,.1,.1,ue)}_("sawtooth",62*ie,70*ie,k,.24,.022+te*.03,0,ue)},full(X){const te=O(),k=A(E[X]);_("sine",660*Y[X],660*Y[X],te,1.2,.1,.8,k),_("sine",990*Y[X],990*Y[X],te+.07,1.4,.08,.8,k),w("lowpass",700,200,te,.09,.5,.2)},tight(){const X=O();w("lowpass",520,160,X,.08,.5,.2),_("triangle",150,118,X,.11,.18,.1),_("sine",1340,1290,X+.02,.3,.025,.4)},stopped(X){const te=O();_("sine",210*Y[X],120*Y[X],te,.5,.12,.5),w("bandpass",900,500,te,.06,.2,.3,2),w("bandpass",700,400,te+.17,.06,.12,.3,2)},lift(X){const te=O(),k=A(E[X]);w("bandpass",1500,3400,te,.13,.13,.3,2,k),_("triangle",420,760,te,.1,.07,.3,k)},seat(X){const te=O(),k=A(E[X]);w("bandpass",1900,900,te,.05,.4,.4,2,k);for(const[ie,ue]of[[1,.11],[2.76,.06],[5.4,.03]])_("sine",392*ie*(1+X*.12),392*ie*(1+X*.12),te,.9/ie+.1,ue,.7,k)},tap(X){const te=1+X*.03,k=O(),ie=A(X);for(const[ue,ve]of[[0,.34],[.09,.22]])_("sine",1180*te,1120*te,k+ue,.12,ve*.5,.5,ie),_("sine",2670*te,2600*te,k+ue,.06,ve*.3,.5,ie),w("bandpass",1500*te,900,k+ue,.035,ve,.3,1.5,ie),_("sine",190,110,k+ue,.12,ve*.7,.1)},knock(){w("lowpass",420,140,O(),.08,.45,.2),_("sine",140,80,O(),.1,.2,.1)},lamp(X){w("bandpass",X?2600:1900,X?2600:1500,O(),.022,.5,.2,2),_("triangle",X?520:390,X?480:300,O(),.05,.14,.2)},piece(){const X=O();[0,2,4,7,9,11,14].forEach((te,k)=>_("sine",pr(te),pr(te),X+k*.075,1.9,.075,1))},bubble:Q,scatter(){const X=O();w("bandpass",420,1300,X,.5,.2,.3,.9);for(let te=0;te<7;te+=1){const k=500+Math.random()*900;_("sine",k,k*1.6,X+.05+Math.random()*.45,.08,.03,.4)}},touch(X,te){const k=X==="key"?1750:X==="gear"?1320:980;_("sine",k,k*.97,O(),.05,.028,.5,A(te)),w("bandpass",k*1.6,k*1.3,O(),.014,.05,.2,3,A(te))},sand(X,te){if(V-W<.09)return;W=V;const k=O();w("lowpass",te?900:500,te?260:1500,k,te?.16:.22,.15,.2,.7,A(X)),te&&_("triangle",260+Math.random()*60,170,k,.07,.05,.4,A(X))},nibble(X){const te=O();for(const k of[0,.11])_("sine",1560,1500,te+k,.07,.06,.6,A(X));_("sine",620,1180,te+.2,.08,.035,.4,A(X))}}}function tC(n,e){return Tp[n].tempo/60/(Tp[n].chords.length*3)*Math.PI*2*e}const qt=.82,Ps=1.86,mo=1.42,Hv=[13125932,14722362,3119764],nC=["round","wedge","crescent","slot","many"],mr=22,Rf=-1.16;function iC(n,e,t,i){const r=new gn,s=(M,P=0,K=0,re=0)=>(M.position.set(P,K,re),r.add(M),M),o=new vt({map:t.map,bumpMap:t.bump,bumpScale:1.2,roughnessMap:t.rough,roughness:.72,metalness:0,color:11038536}),a=new vt({map:t.map,bumpMap:t.bump,color:2759186,roughness:.95,side:un}),l=[-1.1,1.1],u=new Ds;u.moveTo(-3.86,.2),u.lineTo(3.86,.2),u.lineTo(3.86,1.44),u.lineTo(-3.86,1.44),u.closePath();for(const M of l){const P=new Zo;P.absellipse(M,qt,.52,.44,0,Math.PI*2,!0),u.holes.push(P)}const c=new ls(u,{depth:.16,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:36}),h=c.getAttribute("uv");for(let M=0;M<h.count;M+=1)h.setXY(M,h.getX(M)*.16,h.getY(M)*.3);const f=new ii;f.add(c,0,0,1.56),f.add(new Dn(7.72,1.24,.3,2,.04),0,qt,-1.6);for(const M of[-3.71,3.71])f.add(new Dn(.3,1.24,3.1,2,.04),M,qt,0);f.add(new Dn(7.98,.16,3.72,3,.06),0,.2,0),f.add(new Dn(7.98,.14,3.72,3,.06),0,1.45,0),r.add(f.mesh(o));const p=new Ke(new nr(7.4,1.2,1.2),a);p.receiveShadow=!0,s(p,0,qt,1);const m=new ii;for(const M of[-3.5,3.5])for(const P of[-1.4,1.4])m.add(new zt(.17,18,12),M,.09,P,0,0,0,1.25,.7,1.25);m.add(new Dn(7.36,.12,.13,2,.04),0,1.58,1.42),m.add(new Dn(7.36,.12,.13,2,.04),0,1.58,-1.42);for(const M of[-3.58,3.58])m.add(new Dn(.13,.12,2.9,2,.04),M,1.58,0);for(const M of[-1.42,1.42])m.add(new Dn(7.4,.13,.16,2,.05),0,5.22,M),m.add(new Ct(.04,.04,7.2,10),0,5.35,M,0,0,Math.PI/2);for(const M of[-3.6,3.6]){m.add(new Dn(.16,.13,2.9,2,.05),M,5.22,0),m.add(new Ct(.04,.04,2.8,10),M,5.35,0,Math.PI/2);for(const P of[-1.42,1.42]){m.add(new Ct(.075,.075,3.7,16),M,3.38,P);for(const K of[1.72,1.8,3.4,5.02,5.1])m.add(new ri(.085,.026,8,18),M,K,P,Math.PI/2);m.add(new Ct(.12,.09,.12,16),M,5.4,P),m.add(new zt(.13,18,14),M,5.57,P),m.add(new Wm(.045,.14,12),M,5.74,P)}}const x=new Ke(Ui(.3,16,.06,"round",.1),e);x.castShadow=!0,s(x,0,5.38,1.46),m.add(new zt(.09,14,10),0,5.38,1.5);for(const M of[-1,1])for(let P=0;P<3;P+=1)m.add(new ri(.17-P*.04,.028,8,20,Math.PI),M*(.5+P*.27),5.32,1.46);for(const M of l){m.add(new ri(.5,.042,10,48),M,qt,1.75,0,0,0,1.06,.9,1);for(let P=0;P<6;P+=1){const K=P/6*Math.PI*2;m.add(new zt(.03,8,6),M+Math.cos(K)*.62,qt+Math.sin(K)*.54,1.74,0,0,0,1,1,.5)}}for(const M of dn){m.add(new Ct(.2,.26,.1,28),M,qt,1.78,Math.PI/2);for(let P=0;P<4;P+=1){const K=Math.PI/4+P/4*Math.PI*2;m.add(new zt(.026,8,6),M+Math.cos(K)*.36,qt+Math.sin(K)*.36,1.76,0,0,0,1,1,.6)}}for(const M of[-3.55,3.55])for(const P of[.44,1.2])m.add(new zt(.045,10,8),M,P,1.74,0,0,0,1,1,.5);r.add(m.mesh(e));const v=[dc(.4),dc(.47),dc(.4)],d=[],g=[],y=dn.map((M,P)=>{const K=new vt({color:Hv[P],bumpMap:i.bump,bumpScale:.3,roughness:.28,metalness:.25,emissive:Hv[P],emissiveIntensity:0});g.push(K);const re=new Ke(new Ct(.44,.44,.05,40),K);re.rotation.x=Math.PI/2,re.receiveShadow=!0,s(re,M,qt,1.75);const _e=e.clone();_e.emissive.setHex(16757850),_e.color.setHex(15776864),_e.metalness=.55,_e.roughness=.42,_e.emissiveIntensity=0,d.push(_e);const xe=new Ke(v[P],_e);return xe.castShadow=!0,s(xe,M,qt,Ps-.06)}),S=new sR(.07,.4,.26),A=new vt({color:10466505,metalness:.95,roughness:.24,side:on,bumpMap:i.bump,bumpScale:.2,envMapIntensity:1.7}),E=new Ke(S.geometry,A);s(E,l[0],qt,1.34);const _=new ii;_.add(new Ct(.06,.06,.5,14),0,0,0,Math.PI/2),_.add(Ui(.47,30,.05,"slot",.1),0,0,-.24);const w=s(_.mesh(e),l[0],qt,1.34),D=new ii;D.add(new Ct(.2,.2,.86,30),0,0,0,0,0,Math.PI/2),D.add(Ui(.25,18,.05,"round",.06),-.45,0,0,0,Math.PI/2);const R=Qm(5);for(let M=0;M<90;M+=1){const P=R()*Math.PI*2;D.add(new zt(.012,5,4),-.36+Math.floor(R()*mr)*(.72/(mr-1)),Math.sin(P)*.205,Math.cos(P)*.205)}const U=s(D.mesh(e),l[1],qt+.1,1.24),H=new vt({color:13227231,metalness:.95,roughness:.25,bumpMap:i.bump,bumpScale:.2,envMapIntensity:1.6}),$=new qc(new nr(.022,.3,.014).translate(0,.15,0),H,mr);s($,l[1],qt-.3,1.5),s(new ii().add(new Dn(.88,.1,.1,2,.02)).mesh(e),l[1],qt-.32,1.5);const N=new Float32Array(mr),G=new Tt,ee=CR(n);ee.map.repeat.set(3,1.3),ee.bump.repeat.set(3,1.3);const W=new Qt(7.1,2.8,60,20),V=W.getAttribute("position");for(let M=0;M<V.count;M+=1){const P=V.getX(M),K=V.getY(M);V.setZ(M,.05*Math.sin(P*2.1+K)+.04*Math.sin(K*3.7-P*1.3)+Math.max(0,K-.3)*.12)}W.computeVertexNormals();const O=new Ke(W,new vt({map:ee.map,bumpMap:ee.bump,bumpScale:2,roughness:.92}));O.rotation.x=-Math.PI/2,O.receiveShadow=!0,s(O,0,1.68,0);const Y=new Ds;Y.moveTo(-3.55,1.6),Y.lineTo(3.55,1.6),Y.lineTo(3.55,5.18),Y.lineTo(-3.55,5.18),Y.closePath();for(const M of dn){const P=new Zo;P.absarc(M,yr,1.02,0,Math.PI*2,!0),Y.holes.push(P)}const Q=new vt({color:2910824,map:i.map,bumpMap:i.bump,bumpScale:2.2,roughnessMap:i.rough,roughness:.85,metalness:.45}),X=new ls(Y,{depth:.06,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:48}),te=X.getAttribute("uv");for(let M=0;M<te.count;M+=1)te.setXY(M,te.getX(M)*.24,te.getY(M)*.24);const k=new Ke(X,Q);k.receiveShadow=!0,s(k,0,0,-1.36);const ie=new Ke(new nr(7.1,3.6,.7),new vt({color:1056799,map:i.map,roughness:.9,metalness:.3,side:un}));s(ie,0,3.4,-1.72);const ue=new ii;for(const M of dn){ue.add(new ri(1.03,.03,8,64),M,yr,-1.29),ue.add(new Ct(.035,.035,.62,10),M,1.95,-1.2),ue.add(new Ct(.07,.07,.12,14),M,2.24,-1.24,Math.PI/2);for(let P=0;P<8;P+=1){const K=Math.PI/8+P/8*Math.PI*2;ue.add(new zt(.032,8,6),M+Math.cos(K)*1.13,yr+Math.sin(K)*1.13,-1.29,0,0,0,1,1,.5)}}for(let M=0;M<15;M+=1)ue.add(new zt(.035,8,6),-3.36+M*.48,4.98,-1.28,0,0,0,1,1,.5);r.add(ue.mesh(e));const ve=nC.map(M=>Ui(.9,26,.1,M,.36)),z=Bt.map(M=>new vt({color:M.metal,map:i.map,bumpMap:i.bump,bumpScale:.9,roughnessMap:i.rough,roughness:.5,metalness:.85,envMapIntensity:1.5,emissive:M.metal,emissiveIntensity:.05})),de=new _h(.36,40),Ce=Bt.map((M,P)=>{const K=PR(n,P,M.enamel);return new vt({map:K,emissiveMap:K,emissive:16777215,emissiveIntensity:.3,roughness:.25,metalness:.1})}),Me=Ui(.27,9,.09,"round",.05),Le=dn.map(M=>{const P=s(new gn,M,yr,Rf),K=new Ke(ve[0],z[0]);K.castShadow=!0,K.receiveShadow=!0;const re=new Ke(de,Ce[0]);re.position.z=.115;const _e=new Ke(new ri(.37,.03,8,40),e);_e.position.z=.1;const xe=new Ke(new Ct(.37,.4,.12,36),e);xe.rotation.x=Math.PI/2,xe.position.z=.05,P.add(K,xe,re,_e);const se=new Ke(Me,e);se.castShadow=!0,s(se,M,yr-1.17,Rf);const ce=new vt({color:3811860,emissive:16761962,emissiveIntensity:0,roughness:.4,metalness:.5,bumpMap:i.bump}),fe=new Ke(new ri(1.03,.045,8,64),ce);return s(fe,M,yr,-1.25),{holder:P,wheel:K,face:re,pinion:se,lit:ce,angle:0,shown:-1}}),Ee=[],ne=new vt({color:5216892,map:i.map,bumpMap:i.bump,bumpScale:1,roughness:.5,metalness:.65,side:on}),le=new vt({color:13201727,map:i.map,bumpMap:i.bump,bumpScale:.6,roughness:.38,metalness:.85,envMapIntensity:1.4});class pe extends Gi{constructor(P,K,re){super(),this.tall=P,this.radius=K,this.turns=re}getPoint(P,K=new I){const re=P*this.turns*Math.PI*2,_e=this.radius*(1-P*.72);return K.set(Math.cos(re)*_e,P*this.tall,Math.sin(re)*_e)}}const ge=(M,P)=>{const K=new ii;K.add(new Ct(.012,.028,M,8),0,M/2,0);const re=new Ds;re.moveTo(0,0),re.quadraticCurveTo(.17,.09,.34,.03),re.quadraticCurveTo(.19,-.06,0,0);const _e=new ls(re,{depth:.012,bevelEnabled:!1,curveSegments:6});for(let xe=0;xe<P;xe+=1){const se=.16+xe/P*(M-.16);K.add(_e,0,se,0,0,xe*2.4,.5,1.15-xe/P*.5)}return K.add(new zt(.035,10,8),0,M+.02,0),K.geometry()};[[-3.05,-.75,1.5,0],[-2.72,-.95,1.05,1],[3.02,-.8,1.3,0],[2.7,-.95,1.7,1],[-3.12,.55,.7,1],[3.1,.65,.62,0],[1.12,-1,.75,0],[-1.1,-1,.62,1]].forEach(([M,P,K,re],_e)=>{const xe=re===0?new Ke(ge(K,Math.round(K*8)),ne):new Ke(new xh(new pe(K,.15,K*6.5),Math.round(K*90),.018,6),le);xe.castShadow=!0,xe.receiveShadow=!0,s(xe,M,1.66,P),Ee.push({thing:xe,way:.05+_e%3*.02,shift:_e*1.3})});const Ie=()=>{const M=new zt(.42,44,14,0,Math.PI*2,0,Math.PI/2),P=M.getAttribute("position");for(let K=0;K<P.count;K+=1){const re=P.getX(K),_e=P.getZ(K),xe=Math.atan2(re,_e+.44),se=1+.07*Math.cos(xe*22);P.setXYZ(K,re*1.18*se,P.getY(K)*.62*se,_e*.92*se)}return M.computeVertexNormals(),M},Ue=new vt({color:15124904,map:i.map,bumpMap:i.bump,bumpScale:.5,roughness:.3,metalness:.6,side:on,envMapIntensity:1.3}),$e=s(new gn,0,1.72,.42),qe=new Ke(Ie(),Ue);qe.rotation.x=Math.PI,qe.scale.y=.6;const Je=new gn;Je.position.z=-.36;const F=new Ke(Ie(),Ue);F.position.z=.36,F.castShadow=!0,Je.add(F);const Mt=new vt({color:16774370,emissive:16767392,emissiveIntensity:0,roughness:.16,metalness:.1,bumpMap:i.bump,bumpScale:.05}),Qe=new Ke(new zt(.15,24,18),Mt);Qe.position.set(0,.06,.06);const ct=new sM(16766880,0,5,2);ct.position.set(0,.4,.25),$e.add(qe,Je,Qe,ct);let be=0;const ot=[0,0,0],Be=[0,0,0],Ze=()=>n.reducedMotion,b={group:r,open:0,pulse(M,P){ot[M]=Math.max(ot[M],Ze()?P*.5:P)},pluck(M){const P=Math.round((M+17)/34*(mr-1));N[Math.min(mr-1,Math.max(0,P))]=1},update(M,P,K,re,_e,xe){K.springs.forEach((fe,C)=>{const he=Math.sin(fe.jolt*Math.PI*5)*fe.jolt*.1,ae=1-fe.stroke,Pe=fe.stroke>0?(ae*ae*(3-2*ae)-ae)*Math.PI:0;y[C].rotation.z=fe.angle-Pe-he,y[C].position.z=Ps-.06-(fe.stroke>0?.03:0),ot[C]*=Math.exp(-M*4.5);const Te=.03+(re===C?.17:0)+ot[C]*.12;d[C].emissiveIntensity+=(Te-d[C].emissiveIntensity)*Math.min(1,M*24),g[C].emissiveIntensity=.04+fe.level*.42+ot[C]*.9;const L=Le[C];L.shown!==fe.gear&&(L.shown=fe.gear,L.wheel.geometry=ve[fe.gear],L.wheel.material=z[fe.gear],L.face.material=Ce[fe.gear]);const J=C===Di?-1:1;L.angle+=M*fe.drive*(.5+Bt[fe.gear].pace*.75)*J;const me=Math.abs(fe.swap*2-1),q=me*me*(3-2*me);L.holder.position.z=Rf-(1-q)*.72,L.holder.scale.setScalar(.72+.28*q),L.wheel.rotation.z=L.angle+(1-q)*2.4*J,L.pinion.rotation.z=-L.angle*(26/9)+Math.PI/9,Be[C]+=((re===C+3?1.5:0)-Be[C])*Math.min(1,M*12),L.lit.emissiveIntensity=Be[C]+ot[C]*1.6}),Ce.forEach(fe=>{fe.emissiveIntensity=.3+_e*.45});const se=K.springs[Di];S.set(se.level),x.rotation.z-=M*se.drive*(.35+be*1.4),E.rotation.z=-se.angle*.5,w.rotation.z=-se.angle*.5,U.rotation.x+=tC(se.gear,se.drive)*M*1.6;for(let fe=0;fe<mr;fe+=1)N[fe]=Math.max(0,N[fe]-M*4),G.position.set(-.4+fe/(mr-1)*.8,0,0),G.rotation.set(-.42+Math.sin(P*90)*N[fe]*.1+N[fe]*.3,0,0),G.scale.set(1,1.2-fe/mr*.45,1),G.updateMatrix(),$.setMatrixAt(fe,G.matrix);$.instanceMatrix.needsUpdate=!0;const ce=xe?.4:1;for(const fe of Ee)fe.thing.rotation.z=Math.sin(P*.9+fe.shift)*fe.way*ce,fe.thing.rotation.x=Math.cos(P*.7+fe.shift)*fe.way*.6*ce;be+=(b.open-be)*(1-Math.exp(-M*2.2)),Je.rotation.x=-be*1.05-Math.sin(P*1.3)*.02*(1-be),Mt.emissiveIntensity=be*.7,ct.intensity=be*2.2}};return b}const Ki=new I(-2.7,6.3,2.7),Vv=215,Wv=1.5;function rC(n){const e=new zm,t=new zt(20,24,14),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const u=Math.min(1,Math.max(0,i.getY(l)/40+.5));r[l*3]=.17+u*.34,r[l*3+1]=.115+u*.235,r[l*3+2]=.075+u*.18}t.setAttribute("color",new Ht(r,3)),e.add(new Ke(t,new xi({side:un,vertexColors:!0})));const s=(l,u,c,h,f,p,m,x)=>{const v=new xi({side:on});v.color.setRGB(p,m,x);const d=new Ke(new Qt(h,f),v);d.position.set(l,u,c),d.lookAt(0,0,0),e.add(d)};s(-7,11,6,6,5,9,6,3.1),s(13,5,5,4,8,.9,1.5,2.9),s(2,7,14,12,3.2,3.6,2.7,1.8),s(5,1.5,15,3,5,1.6,1.1,.7),s(-13,2,9,3,8,1.1,.7,.4);const o=new Ll(n.renderer),a=o.fromScene(e,.035).texture;return o.dispose(),a}function sC(n,e,t){const i=new gn,r=(le,pe=0,ge=0,Se=0)=>(le.position.set(pe,ge,Se),i.add(le),le),s=le=>(le.castShadow=!0,le.receiveShadow=!0,le),o=_M(n,101,"#4a2412","#8a5230");for(const le of[o.map,o.bump,o.rough])le.repeat.set(5,15);const a=new Ke(new Qt(60,72),new vt({map:o.map,bumpMap:o.bump,bumpScale:.6,roughnessMap:o.rough,roughness:.6,metalness:.02,color:12159592}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,r(a,0,0,24);const l=s(new Ke(new Dn(9.6,.05,5.6,2,.02),new vt({color:2113594,bumpMap:t.rough,bumpScale:1.6,roughness:.78})));r(l,0,.02,.5);const u=LR(n);u.repeat.set(3,1.6);const c=new Ke(new Qt(64,26),new vt({map:u,roughness:.95,color:10126708,emissiveMap:u,emissive:16756848,emissiveIntensity:.16}));r(c,0,8,-12);const h=new xi({map:NR(n),color:12899050});r(new Ke(new Qt(6,9),h),10.2,7.6,-11.9);const f=new gn;i.add(f);const p=new I(-5.5,0,-.9),m=new Xy([p.clone().setY(.3),new I(-5.6,3,-.8),new I(-5.3,6.2,-.2),new I(-4.5,7.6,1.1),new I(-3.6,7.5,2.5),Ki.clone().add(new I(-.27,.56,.28))]),x=new ii;x.add(new xh(m,70,.075,12),0,0,0),x.add(new Ct(.8,.95,.16,40),p.x,.1,p.z),x.add(new Ct(.42,.74,.14,40),p.x,.24,p.z),x.add(new Ct(.13,.22,.34,24),p.x,.42,p.z),x.add(new zt(.15,18,12),-5.42,5.6,-.42),f.add(s(x.mesh(e)));const v=new gn;v.position.copy(Ki);const d=new I(.5,1.6,-.3);v.quaternion.setFromUnitVectors(new I(0,-1,0),d.clone().sub(Ki).normalize()),v.quaternion.slerp(new sr,.12),f.add(v);const g=[[.13,.52],[.2,.5],[.3,.42],[.62,.24],[.86,.02],[.92,-.16],[.93,-.2]].map(([le,pe])=>new ye(le,pe)),y=new vt({color:1335626,bumpMap:t.bump,bumpScale:.25,roughness:.2,metalness:.15,envMapIntensity:1.3,emissive:2787932,emissiveIntensity:.1}),S=new Ke(new Cl(g.slice().reverse(),48),y);S.castShadow=!1;const A=new xi({color:16761466,side:un}),E=new Ge(1.15,.78,.42),_=new Ke(new Cl(g.slice().reverse(),48),A);_.scale.setScalar(.975);const w=new Ke(new ri(.93,.028,10,60),e);w.rotation.x=Math.PI/2,w.position.y=-.2;const D=new Ke(new Ct(.11,.17,.24,22),e);D.position.y=.58;const R=new xi({color:16777215}),U=new Ge(2.6,2,1.3),H=new Ge(.05,.045,.04),$=new Ke(new zt(.2,20,14),R);$.position.y=-.02,v.add(S,_,w,D,$);const N=new By(new Gm({map:Nl(n),color:16758629,transparent:!0,opacity:.2,blending:Gn,depthWrite:!1}));N.scale.setScalar(3.6),r(N,Ki.x+.2,Ki.y-.45,Ki.z-.4);const G=new rT(16766882,Vv,40,.96,.7,2);G.position.copy(Ki),G.target.position.copy(d),G.castShadow=!0,G.shadow.camera.near=1,G.shadow.camera.far=22,G.shadow.bias=-6e-4,G.shadow.normalBias=.025,G.shadow.radius=4,i.add(G,G.target);const ee=new Kc(16761996,Wv);ee.position.set(-2,7.5,8),i.add(ee);const W=new Kc(9417983,.6);W.position.set(8,7,3),i.add(W);const V=new iM(10467032,3810324,.4);i.add(V);const O=[7220002,2834268,3820076];let Y=.02;O.forEach((le,pe)=>{const ge=.32+pe%2*.1,Se=2.5-pe*.24,Ie=new ii;Ie.add(new Dn(Se,.05,1.8-pe*.1,2,.02),0,ge/2,0),Ie.add(new Dn(Se,.05,1.8-pe*.1,2,.02),0,-ge/2,0),Ie.add(new Ct(ge/2+.02,ge/2+.02,Se,18,1,!1,0,Math.PI),0,0,.88-pe*.05,0,Math.PI,Math.PI/2,1,1,.4);const Ue=s(Ie.mesh(new vt({color:le,bumpMap:t.rough,bumpScale:1,roughness:.66}))),$e=s(new Ke(new nr(Se-.12,ge-.03,1.66-pe*.1),new vt({color:14272672,map:t.map,bumpMap:t.bump,roughness:.9}))),qe=new gn;qe.add(Ue,$e),qe.rotation.y=[-.16,.12,-.05][pe],Y+=ge/2+.03,r(qe,6.1,Y,-.2),Y+=ge/2+.03});const Q=new ii;Q.add(Ui(.62,22,.1,"wedge",.12),-5.35,.07,1.35,-Math.PI/2),Q.add(Ui(.4,16,.09,"round",.1),-4.75,.17,1.8,-Math.PI/2+.12,.1),Q.add(Ui(.27,12,.08,"round",.07),-5.95,.06,2.1,-Math.PI/2),Q.add(Ui(.5,20,.1,"crescent",.12),6.05,Y+.05,-.1,-Math.PI/2),Q.add(new Ct(.32,.27,.72,28,1,!0),5.1,.36,2.7),Q.add(new ri(.32,.03,8,30),5.1,.72,2.7,Math.PI/2);for(const[le,pe,ge,Se]of[[5,2.65,.16,1.5],[5.2,2.75,-.2,1.3],[5.12,2.6,-.05,1.7]])Q.add(new Ct(.022,.03,Se,8),le,Se/2+.06,pe,.08,0,ge);const X=e.clone();X.side=on,i.add(s(Q.mesh(X)));const te=new Ke(new Qt(2.9,2.15,14,10),new vt({map:IR(n),bumpMap:t.rough,bumpScale:.4,roughness:.9,side:on})),k=te.geometry.getAttribute("position");for(let le=0;le<k.count;le+=1)k.setZ(le,.02+Math.pow(Math.abs(k.getX(le))/1.45,4)*.16);te.geometry.computeVertexNormals(),te.rotation.set(-Math.PI/2,0,.32),r(s(te),3,.03,4.4);const ie=110,ue=new Float32Array(ie*3),ve=(le,pe)=>{const ge=Math.sin(le*127.1+pe*311.7)*43758.5;return ge-Math.floor(ge)};for(let le=0;le<ie;le+=1)ue[le*3]=-5+ve(le,1)*9,ue[le*3+1]=1+ve(le,2)*6,ue[le*3+2]=1.8+ve(le,3)*4;const z=new Ot,de=new Ht(ue,3);z.setAttribute("position",de);const Ce=new vh({map:Nl(n),color:16768168,size:.05,transparent:!0,opacity:.4,blending:Gn,depthWrite:!1}),Me=new Vm(z,Ce);Me.frustumCulled=!1,i.add(Me);let Le="";const Ee=()=>{var pe;if(Le===n.quality)return;Le=n.quality,G.castShadow=Le!=="low";const le=Le==="high"?2048:1024;G.shadow.mapSize.set(le,le),(pe=G.shadow.map)==null||pe.dispose(),G.shadow.map=null,z.setDrawRange(0,Le==="low"?40:ie)};let ne=1;return{group:i,update(le,pe,ge,Se){if(Ee(),ne+=(ge-ne)*(1-Math.exp(-le*11)),G.intensity=Vv*ne,ee.intensity=Wv*ne+.05,W.intensity=.6+(1-ne)*.7,V.intensity=.4-(1-ne)*.1,R.color.copy(H).lerp(U,ne),A.color.copy(H).lerp(E,ne),y.emissiveIntensity=.1*ne+(Se?.12+.38*ne:0),N.material.opacity=.2*ne,c.material.emissiveIntensity=.03+.13*ne,Ce.opacity=.4*ne,!n.reducedMotion){for(let Ie=0;Ie<ie;Ie+=1)ue[Ie*3+1]+=le*.03*(.4+ve(Ie,4)),ue[Ie*3]+=Math.sin(pe*.3+Ie)*le*.03,ue[Ie*3+1]>7&&(ue[Ie*3+1]=1);de.needsUpdate=!0}}}}const fo=6,mc=7,Ba=-1,oC=`
uniform vec2 uSize;
varying vec2 vAt;
void main() {
  vAt = position.xy * 2.0;
  vec4 at = projectionMatrix * modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  at.xy += position.xy * uSize * at.w;
  gl_Position = at;
}`,aC=`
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
}`,Ca=new I,gr=new I;class lC{constructor(e){this.camera=e,this.x=0,this.y=0,this.focus=1,this.still=0,this.spots=[],this.held=1,this.stepIn=0,this.quiet=0,this.age=0,this.grip=0,this.pullX=0,this.pullY=0,this.uniforms={uSize:{value:new ye},uFill:{value:-1},uGrip:{value:0},uPixel:{value:.05},uPulse:{value:0},uColor:{value:new Ge(1,.86,.6)}},this.ndcX=0,this.ndcY=0;const t=(r,s,o,a)=>this.spots.push({at:new I(r,s,o),reach:a,x:0,y:0});for(const r of dn)t(r,qt,Ps+.35,.6);for(const r of dn)t(r,yr,-1.05,.62);t(Ki.x,Ki.y,Ki.z,.95);const i=new an({uniforms:this.uniforms,vertexShader:oC,fragmentShader:aC,transparent:!0,depthTest:!1,depthWrite:!1});this.mesh=new Ke(new Qt(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=50,this.mesh.visible=!1}reset(){this.held=1,this.focus=1,this.still=0,this.stepIn=0,this.age=0,this.pullX=0,this.pullY=0,this.uniforms.uPulse.value=0}press(){this.uniforms.uPulse.value=1}project(e){for(const t of this.spots)Ca.copy(t.at).project(this.camera),t.x=(Ca.x*.5+.5)*e.width,t.y=(.5-Ca.y*.5)*e.height}update(e,t,i,r,s){this.project(i);const{width:o,height:a,inset:l}=i,u=t.look.x,c=t.look.y,h=t.device==="keyboard"?420:t.device==="touch"?235:Math.min(320,o*.24);this.age+=e;const f=Math.hypot(u,c)*h,p=this.age>.45&&f>.004&&!(t.device==="keyboard"&&f>260),m=this.x,x=this.y;if(s<0&&(this.pullX=0,this.pullY=0),s>=0){this.held=s;const g=Math.exp(-e*1.4);this.age>.45&&f<=260&&(this.pullX=this.pullX*g+u*h,this.pullY=this.pullY*g-c*h),Math.hypot(this.pullX,this.pullY)>Math.max(24,this.spots[s].reach*r)*1.35&&(this.held=-1,this.quiet=0,this.x=this.spots[s].x+this.pullX,this.y=this.spots[s].y+this.pullY)}else p?(this.held=-1,this.x+=u*h,this.y-=c*h,this.quiet=0):this.quiet+=e;const v=Math.hypot(t.move.x,t.move.y);if(v<.45?this.stepIn=0:s<0&&(this.stepIn-=e,this.stepIn<=0&&(this.stepIn=this.stepIn<-.5||this.held===-2?.2:.34,this.step(t.move.x/v,-t.move.y/v))),this.held<0&&t.device!=="keyboard"&&this.quiet>.12){const g=this.under(r,1.25);g>=0&&(this.held=g)}if(this.held>=0){const g=this.spots[this.held],y=1-Math.exp(-e*20);this.x+=(g.x-this.x)*y,this.y+=(g.y-this.y)*y}this.x=Math.min(o-l.right-14,Math.max(l.left+14,this.x)),this.y=Math.min(a-l.bottom-14,Math.max(l.top+14,this.y)),this.still=Math.hypot(this.x-m,this.y-x)>.8?0:this.still+e;const d=this.held>=0?this.held:this.under(r,1);if(d>=0)this.focus=d;else{const g=this.onGlass();this.focus=g.x>-3.5&&g.x<3.5&&g.y>1.62&&g.y<5.15?mc:Ba}}under(e,t){let i=1,r=-1;return this.spots.forEach((s,o)=>{const a=Math.max(24,s.reach*e)*t,l=Math.hypot(s.x-this.x,s.y-this.y)/a;l<i&&(i=l,r=o)}),r}step(e,t){let i=1e9,r=-1;this.spots.forEach((s,o)=>{if(o===this.held)return;const a=s.x-this.x,l=s.y-this.y,u=a*e+l*t;if(u<12)return;const c=Math.abs(a*t-l*e);if(c>u*1.9)return;const h=u+c*2.2;h<i&&(i=h,r=o)}),r>=0&&(this.held=r)}onGlass(){gr.set(this.ndcX,this.ndcY,.5).unproject(this.camera).sub(this.camera.position);const e=(mo-this.camera.position.z)/gr.z;return{x:this.camera.position.x+gr.x*e,y:this.camera.position.y+gr.y*e}}onDesk(){if(gr.set(this.ndcX,this.ndcY,.5).unproject(this.camera).sub(this.camera.position),gr.y>-.001)return null;const e=-this.camera.position.y/gr.y,t=this.camera.position.z+gr.z*e;return t>-8?{x:this.camera.position.x+gr.x*e,z:t}:null}draw(e,t,i,r,s,o){this.ndcX=this.x/t.width*2-1,this.ndcY=1-this.y/t.height*2;const a=r>=0?Math.max(54,i*1.5):34,l=this.uniforms.uSize.value.x*t.width*.5,u=l>0?l+(a-l)*(1-Math.exp(-e*16)):a;this.uniforms.uSize.value.set(u*2/t.width,u*2/t.height),this.uniforms.uPixel.value=3/u,this.uniforms.uFill.value=r,this.grip+=((s?1:0)-this.grip)*(1-Math.exp(-e*22)),this.uniforms.uGrip.value=this.grip,this.uniforms.uPulse.value=Math.max(0,this.uniforms.uPulse.value-e*3.2),this.uniforms.uColor.value.setHex(o),this.mesh.visible=!0,Ca.set(this.ndcX,this.ndcY,.9).unproject(this.camera),this.mesh.position.copy(Ca)}place(e){this.project(e),this.held>=0&&(this.x=this.spots[this.held].x,this.y=this.spots[this.held].y),this.ndcX=this.x/e.width*2-1,this.ndcY=1-this.y/e.height*2}}const uC=[new Ge(1.5,.36,.12),new Ge(1.5,.82,.16),new Ge(.12,1.15,.95)];class Cf{constructor(e,t,i,r){this.specks=[],this.next=0,this.busy=!1,this.at=new Ht(new Float32Array(t*3),3),this.ink=new Ht(new Float32Array(t*4),4);for(let o=0;o<t;o+=1)this.specks.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:0,fall:0,drag:0,sway:0,r:1,g:1,b:1,a:0});const s=new Ot;s.setAttribute("position",this.at),s.setAttribute("color",this.ink),this.points=new Vm(s,new vh({map:e,size:i,vertexColors:!0,transparent:!0,depthWrite:!1,blending:r?Gn:Uo})),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=r?11:3}add(e){this.specks[this.next]=e,this.next=(this.next+1)%this.specks.length,this.busy=!0}clear(){for(const e of this.specks)e.age=e.life+1;this.busy=!1,this.points.visible=!1}update(e){if(!this.busy)return;let t=0;this.specks.forEach((i,r)=>{i.age+=e;const s=i.life>0?i.age/i.life:1;if(s>=1){this.ink.setXYZW(r,0,0,0,0);return}t+=1;const o=Math.exp(-i.drag*e);i.vx*=o,i.vy=i.vy*o-i.fall*e,i.vz*=o,i.x+=(i.vx+Math.sin(i.age*3.1+r)*i.sway)*e,i.y+=i.vy*e,i.z+=i.vz*e,this.at.setXYZ(r,i.x,i.y,i.z),this.ink.setXYZW(r,i.r,i.g,i.b,i.a*Math.min(1,s*12)*(1-s)*(1-s*.4))}),this.busy=t>0,this.points.visible=this.busy,this.at.needsUpdate=!0,this.ink.needsUpdate=!0}}class cC{constructor(e){this.kit=e,this.group=new gn;const t=Nl(e);this.lights=new Cf(t,48,.95,!0),this.sparks=new Cf(t,96,.4,!0),this.dust=new Cf(t,90,1.25,!1),this.group.add(this.lights.points,this.sparks.points,this.dust.points)}few(e){return Math.ceil(e*(this.kit.reducedMotion?.35:1)*(this.kit.quality==="low"?.5:1))}note(e,t,i,r){const s=Math.min(1,Math.max(0,(e+7)/21)),o=uC[e<1?0:e<7?1:2],a=this.kit.reducedMotion;this.lights.add({x:t-.4+s*.8,y:i,z:r+Math.random()*.12,vx:(Math.random()-.35)*.3,vy:a?.25:1.15+Math.random()*.4,vz:.05,age:0,life:a?.9:2.8,fall:0,drag:.28,sway:a?0:.32,r:o.r,g:o.g,b:o.b,a:.95})}spark(e,t,i,r,s){for(let o=this.few(r);o>0;o-=1){const a=Math.random()*Math.PI*2,l=.7+Math.random()*1.1;this.sparks.add({x:e+Math.cos(a)*s,y:t+Math.sin(a)*s,z:i,vx:Math.cos(a)*l,vy:Math.sin(a)*l+.7,vz:.4+Math.random()*.5,age:0,life:.45+Math.random()*.4,fall:3.2,drag:1.2,sway:0,r:1.8,g:1.05,b:.4,a:1})}}puff(e,t,i,r,s,o){for(let a=this.few(r);a>0;a-=1){const l=Math.random()*Math.PI*2,u=s*(.5+Math.random()),c=.75+Math.random()*.3;this.dust.add({x:e+Math.cos(l)*s*.3,y:t+Math.random()*.05,z:i+Math.sin(l)*s*.2,vx:Math.cos(l)*u,vy:o?.25+Math.random()*.4:.55+Math.random()*.75,vz:Math.sin(l)*u*.5,age:0,life:.7+Math.random()*.8,fall:o?.1:.4,drag:2.4,sway:.03,r:c,g:.85*c,b:.58*c,a:o?.34:.8})}}clear(){this.lights.clear(),this.sparks.clear(),this.dust.clear()}update(e){this.lights.update(e),this.sparks.update(e),this.dust.update(e)}}const Gr=1.7,Pf=.055,hC=[new Ge(1,.42,.24),new Ge(1,.76,.3),new Ge(.3,.95,.86)],Gu=new I;class fC{constructor(e,t){this.count=t,this.wait=0,this.each=e.quality==="low"?14:Math.ceil(Gr/Pf);const i=t*this.each;this.at=new Ht(new Float32Array(i*3),3),this.tint=new Ht(new Float32Array(i*3),3),this.age=new Float32Array(i).fill(Gr),this.force=new Float32Array(i),this.next=Array.from({length:t},()=>0);const r=new Ot;r.setAttribute("position",this.at),r.setAttribute("color",this.tint),this.points=new Vm(r,new vh({map:Nl(e),size:.19,vertexColors:!0,transparent:!0,blending:Gn,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=3}clear(){this.age.fill(Gr),this.tint.array.fill(0),this.tint.needsUpdate=!0}update(e,t,i){this.wait-=e;const r=this.wait<=0;r&&(this.wait=this.each<Gr/Pf?Gr/this.each:Pf);const s=1.15+i*.3;t.forEach((o,a)=>{if(a>=this.count)return;if(r){const u=a*this.each+this.next[a];this.next[a]=(this.next[a]+1)%this.each,Gu.set(-.62*o.length,0,0).applyQuaternion(o.turn).add(o.pos),this.at.setXYZ(u,Gu.x,Gu.y,Gu.z),this.age[u]=0,this.force[u]=o.awake*Math.min(1,Math.max(0,o.vel.length()-.2)*1.2)*(o.fear>0?1.5:1)}const l=hC[o.shoal];for(let u=0;u<this.each;u+=1){const c=a*this.each+u;if(this.age[c]>=Gr)continue;this.age[c]=Math.min(Gr,this.age[c]+e);const h=1-this.age[c]/Gr,f=s*this.force[c]*h*h;this.tint.setXYZ(c,l.r*f,l.g*f,l.b*f)}}),this.at.needsUpdate=!0,this.tint.needsUpdate=!0}}const Xv=`
varying vec2 vAt;
void main() {
  vAt = uv * vec2(7.0, 3.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Yv=`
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
}`,qv=7,$v=60;class dC{constructor(e){this.kit=e,this.group=new gn,this.uniforms={uTime:{value:0},uStrength:{value:.3},uColor:{value:new Ge(.72,.95,.86)}},this.wallUniforms={uTime:this.uniforms.uTime,uStrength:{value:.1},uColor:this.uniforms.uColor},this.caustics=[],this.shafts=[],this.bubbles=[],this.ripples=[],this.placer=new Tt,this.sparkLeft=0,this.wake=0,this.rng=Qm(77);const t=(p,m,x,v)=>{const d=new Ke(new Qt(7.12,3.34),new xi({color:p,transparent:!0,opacity:m,depthWrite:!1}));d.position.set(0,3.28,x),d.renderOrder=v,this.group.add(d)};t(936526,.12,-.98,1),t(2067084,.1,1.2,4);const i=new an({uniforms:this.uniforms,vertexShader:Xv,fragmentShader:Yv,transparent:!0,blending:Gn,depthWrite:!1}),r=new Ke(new Qt(7.1,2.8),i);r.rotation.x=-Math.PI/2,r.position.set(0,1.8,0);const s=new an({uniforms:this.wallUniforms,vertexShader:Xv,fragmentShader:Yv,transparent:!0,blending:Gn,depthWrite:!1}),o=new Ke(new Qt(7.1,3.2),s);o.position.set(0,3.3,-1.02),this.caustics.push(r,o),this.inner=new sM(16771529,qv,9,1),this.inner.position.set(.4,5.1,1.1),this.group.add(this.inner);for(const p of this.caustics)p.renderOrder=2,this.group.add(p);const a=cn(e,64,256,91,!0,(p,m,x)=>{const v=p.createLinearGradient(0,0,m,0);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.5,"rgba(255,255,255,1)"),v.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=v,p.fillRect(0,0,m,x),p.globalCompositeOperation="destination-in";const d=p.createLinearGradient(0,0,0,x);d.addColorStop(0,"rgba(255,255,255,1)"),d.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=d,p.fillRect(0,0,m,x)},!1);this.shaftMaterial=new xi({map:a,color:16769198,transparent:!0,opacity:.1,blending:Gn,depthWrite:!1,side:on});for(let p=0;p<6;p+=1){const m=new Ke(new Qt(.7+p%3*.35,3.3),this.shaftMaterial);m.position.set(-2.4+p*.95,3.25,-.5+p%2*.7),m.rotation.z=.2,m.renderOrder=3,this.shafts.push(m),this.group.add(m)}this.skin=cn(e,256,256,92,!1,(p,m,x,v)=>{p.fillStyle="#808080",p.fillRect(0,0,m,x);for(let d=0;d<90;d+=1){const g=v()*m,y=v()*x,S=14+v()*34;for(const A of[-m,0,m])for(const E of[-x,0,x]){const _=p.createRadialGradient(g+A,y+E,0,g+A,y+E,S);_.addColorStop(0,d%2===0?"rgba(255,255,255,0.3)":"rgba(0,0,0,0.3)"),_.addColorStop(1,"rgba(128,128,128,0)"),p.fillStyle=_,p.fillRect(g+A-S,y+E-S,S*2,S*2)}}}),this.skin.repeat.set(3,1.2),this.surface=new Ke(new Qt(7.1,2.8),new vt({color:5220004,bumpMap:this.skin,bumpScale:3,roughness:.08,metalness:.35,transparent:!0,opacity:.6,side:on,depthWrite:!1})),this.surface.rotation.x=-Math.PI/2,this.surface.position.y=4.98,this.surface.renderOrder=5,this.group.add(this.surface);const l=new vt({color:0,roughness:.05,metalness:0,bumpMap:this.skin,bumpScale:.12,transparent:!0,blending:Gn,depthWrite:!1,envMapIntensity:1.1}),u=new Ke(new Qt(7.14,3.6),l);u.position.set(0,3.42,mo-.03),u.renderOrder=8,this.group.add(u);for(const p of[-3.56,3.56]){const m=new Ke(new Qt(2.8,3.6),l);m.rotation.y=p<0?-Math.PI/2:Math.PI/2,m.position.set(p,3.42,0),m.renderOrder=8,this.group.add(m)}const c=cn(e,256,128,93,!0,(p,m,x)=>{for(const[v,d,g]of[[60,26,.5],[100,9,.32],[205,16,.26]]){const y=p.createLinearGradient(v-d,0,v+d,0);y.addColorStop(0,"rgba(255,255,255,0)"),y.addColorStop(.5,`rgba(255,255,255,${g})`),y.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=y,p.beginPath(),p.moveTo(v-d+26,0),p.lineTo(v+d+26,0),p.lineTo(v+d-26,x),p.lineTo(v-d-26,x),p.fill()}},!1),h=new Ke(new Qt(7.14,3.6),new xi({map:c,color:16771528,transparent:!0,opacity:.09,blending:Gn,depthWrite:!1}));h.position.set(0,3.42,mo-.01),h.renderOrder=9,this.group.add(h);const f=$v;for(let p=0;p<f;p+=1){const m={x:0,y:0,z:0,size:0,shift:this.rng()*7,rise:1};this.place(m,1.75+this.rng()*3.2),this.bubbles.push(m)}this.bubbleMesh=new qc(new zt(1,10,8),new vt({color:13496040,roughness:.05,metalness:.2,transparent:!0,opacity:.42,bumpMap:this.skin,bumpScale:.1,envMapIntensity:2,depthWrite:!1}),f),this.bubbleMesh.frustumCulled=!1,this.bubbleMesh.renderOrder=3,this.group.add(this.bubbleMesh),this.spark=new By(new Gm({map:Nl(e),color:16770744,transparent:!0,opacity:0,blending:Gn,depthWrite:!1})),this.spark.renderOrder=10,this.spark.visible=!1,this.group.add(this.spark);for(let p=0;p<6;p+=1){const m=new xi({color:16773328,transparent:!0,opacity:0,blending:Gn,depthWrite:!1}),x=new Ke(new qm(.93,1,56),m);x.visible=!1,x.renderOrder=10,this.ripples.push({mesh:x,material:m,age:9}),this.group.add(x)}}place(e,t){const i=Math.floor(this.rng()*4);e.x=i<3?[-1.75,1.6,2.85][i]+(this.rng()-.5)*.18:(this.rng()-.5)*6,e.z=i<3?[-.85,-.6,.3][i]+(this.rng()-.5)*.18:-.9+this.rng()*1.8,e.y=t,e.size=.012+Math.pow(this.rng(),2)*.034,e.rise=.5+this.rng()*.4}tap(e,t){this.sparkLeft=this.kit.reducedMotion?.4:1,this.spark.position.set(e,t,mo+.01);const i=[0,.09];for(const r of i){const s=this.ripples.reduce((o,a)=>a.age>o.age?a:o);s.age=-r,s.mesh.position.set(e,t,mo+.02)}for(let r=0;r<7;r+=1){const s=this.bubbles[Math.floor(this.rng()*this.bubbles.length)];s.x=e+(this.rng()-.5)*.7,s.y=Math.min(4.8,Math.max(1.8,t+(this.rng()-.5)*.7)),s.z=.9+this.rng()*.3}}kiss(e,t){const i=this.ripples.reduce((r,s)=>s.age>r.age?s:r);i.age=.3,i.mesh.position.set(e,t,mo-.04),this.burst(e,t,.95,2)}burst(e,t,i,r){for(let s=0;s<r;s+=1){const o=this.bubbles[Math.floor(this.rng()*this.bubbles.length)];o.x=e+(this.rng()-.5)*.6,o.y=t+(this.rng()-.5)*.4,o.z=i+this.rng()*.3,o.rise=.7+this.rng()*.7}}update(e,t,i,r,s,o,a){const l=this.kit.quality==="low";for(const h of this.caustics)h.visible=!l;const u=this.kit.reducedMotion?.35:1;this.uniforms.uTime.value+=e*(.35+r*.35)*u,this.wake+=(Math.min(1,i*1.15)-this.wake)*(1-Math.exp(-e*2.6));const c=.45+.55*this.wake;this.uniforms.uStrength.value=.32*c*(1-a*.8),this.wallUniforms.uStrength.value=.075*(1-a*.8),this.inner.intensity=qv*c*(1-a*.42),this.shaftMaterial.opacity=.17*c*(1-a),this.shafts.forEach((h,f)=>{h.scale.x=.8+.35*Math.sin(t*(.3+f*.07)*u+f*2)}),this.skin.offset.set(t*.012,t*.02),this.surface.position.y=4.98+Math.sin(t*.8)*.006,this.bubbleMesh.count=l?26:$v,this.bubbles.forEach((h,f)=>{const p=h.rise*(.35+r*.55)*(1-2*s);if(h.y+=p*e,h.y>4.95&&this.place(h,s>.5?4.9:1.72),h.y<1.7&&this.place(h,s>.5?4.9:1.74),o>.02){const m=e*2.2*o,x=h.x*Math.cos(m)-h.z*2.6*Math.sin(m);h.z=h.x*Math.sin(m)/2.6+h.z*Math.cos(m),h.x=Math.max(-3.3,Math.min(3.3,x)),h.z=Math.max(-1,Math.min(1.1,h.z))}this.placer.position.set(h.x+Math.sin(t*2.3+h.shift)*.035,h.y,h.z),this.placer.scale.setScalar(h.size),this.placer.updateMatrix(),this.bubbleMesh.setMatrixAt(f,this.placer.matrix)}),this.bubbleMesh.instanceMatrix.needsUpdate=!0,this.sparkLeft=Math.max(0,this.sparkLeft-e*3.4),this.spark.visible=this.sparkLeft>0,this.spark.scale.setScalar(1.5-this.sparkLeft*.5),this.spark.material.opacity=this.sparkLeft*this.sparkLeft*.7;for(const h of this.ripples){h.age+=e;const f=h.age/.62;h.mesh.visible=f>=0&&f<1,h.mesh.visible&&(h.mesh.scale.setScalar(.08+.85*(1-Math.pow(1-f,2.4))),h.material.opacity=.75*Math.pow(1-f,1.6))}}}const Kv=["Copper spring","Main spring","Teal spring"],pC=["Copper","Main","Teal"],Lf=["copper","gold","teal"],mC=[16751211,16765562,8380630],Hu=[[Xr,ji,Ts],[Ts,Xr,Jm],[Xr,Xr,Xr],[Oo,ji,Xr],[Ts,Ts,Ts]],Zv=11;function gC(n){const e=new zm;e.background=new Ge(722693);const t=new Bm(1379335,24,62);e.fog=t,e.environment=rC(n),e.environmentIntensity=.95;const i=bR(n),r=new vt({color:14197322,map:i.map,bumpMap:i.bump,bumpScale:.7,roughnessMap:i.rough,roughness:.48,metalness:.92,envMapIntensity:1.3}),s=_M(n,103,"#1d0c05","#7c4426"),o=sC(n,r,i),a=iC(n,r,s,i),l=new dC(n),u=new MR(RR(n)),c=new hR,h=new mR,f=new fC(n,h.fish.length),p=new cC(n);e.add(o.group,a.group,l.group,u.group,f.points,p.group);const m=new AR,x=eC(n),v=new ER,d=new lC(v.camera);e.add(d.mesh);const g=new DR(n.hud.canvas),y=new XR(n,e,v.camera);let S=0,A=!1,E=!0,_=0,w=-1,D=-1,R=3,U=0,H=Zv,$=0,N=0,G=0,ee=0,W=Ba,V="",O=Di;c.reset(Hu[0],.8);const Y=z=>{const{column:de}=z;if(z.kind==="stroke"?(a.pulse(de,.45),h.nudge(de,.55),p.spark(dn[de],qt,Ps+.1,7,.44)):z.kind==="full"?(a.pulse(de,1.3),h.nudge(de,.8),l.burst(dn[de],2.1,-.75,9),p.spark(dn[de],qt,Ps+.1,20,.46)):z.kind==="tight"?(a.pulse(de,.6),p.spark(dn[de],qt,Ps+.1,4,.44)):z.kind==="seated"&&(a.pulse(de,.8),h.nudge(de,.9),l.burst(dn[de],yr-.5,-.75,5)),z.kind==="stroke")x.stroke(z.column,z.level),z.level>.12&&m.find(`key${z.column}`);else if(z.kind==="full")x.full(z.column),m.find(`key${z.column}`);else if(z.kind==="tight")x.tight();else if(z.kind==="seated")A&&x.seat(z.column);else{if(x.stopped(z.column),!A)return;c.springs.every(Ce=>Ce.level<=0)?n.hud.say("All is still. Wind the middle key to start again.",6):z.column===Di?n.hud.say("The main spring has run down and the music stops.",4):n.hud.say(`The ${Lf[z.column]} fish settle on the sand.`,4)}},Q=(z,de)=>{const Ce={x:Math.max(-3.4,Math.min(3.4,z)),y:Math.max(1.75,Math.min(5,de))};_+=1,x.tap(Ce.x),l.tap(Ce.x,Ce.y);const Me=h.scatter(Ce.x,Ce.y);Me>0&&x.scatter(),Me>0&&m.find("tap")},X=z=>{c.swapGear(z),a.pulse(z,.5),x.lift(z),m.find("swap")};h.onSand=z=>{p.puff(z.pos.x,z.bed.y,z.pos.z,9,.3+z.length*.2,!1),A&&x.sand(z.pos.x,z.down)},h.onGlass=(z,de,Ce)=>{x.nibble(de),l.kiss(de,Ce),m.find("nose")&&n.hud.say(`A ${Lf[z.shoal]} fish comes to look at you.`,4)};const te=z=>{a.pluck(z),p.note(z,1.1,qt+.05,Ps)},k=()=>{const{springs:z}=c,de=z.map(Me=>Me.gear).join();de!==V&&(V=de,z.forEach((Me,Le)=>n.hud.meter(`spring${Le}`,"",null))),z.forEach((Me,Le)=>n.hud.meter(`spring${Le}`,`${pC[Le]}: ${Bt[Me.gear].way}`,Me.level));const Ce=z[Di];n.hud.counter("music","Music box",Ce.drive<.03?"Silent":Ce.level<vM&&D!==Di?"Slowing":QR[Ce.gear])},ie=(z,de,Ce)=>{const Me=c.matched,Le=E?0:1;h.update(z,c.springs,Me,Ce),u.update(h.fish,c.springs,Le),f.update(z,h.fish,G),a.open=Me>=0?1:0,a.update(z,S,c,de,Le,n.reducedMotion);const Ee=(c.springs[0].drive+c.springs[1].drive+c.springs[2].drive)/3;$+=((Me===Oo?1:0)-$)*(1-Math.exp(-z*2)),N+=((Me===Jm?1:0)-N)*(1-Math.exp(-z*1.5)),l.update(z,S,c.springs[Di].drive,Ee,$,N,Le),o.update(z,S,E?1:0,de===fo),p.update(z),G+=(Le-G)*(1-Math.exp(-z*8)),e.environmentIntensity=.95-.62*G,t.near=v.distance+9,t.far=v.distance+46},ue=(z,de)=>{if(z>=0&&z<jn)return c.springs[z].level>=.985?{title:Kv[z],hint:"Wound tight"}:{title:Kv[z],hint:D===z?"Winding":de==="touch"?"Hold Press to wind":de==="gamepad"?"Hold the right trigger to wind":"Hold the mouse button or F to wind"};if(z<jn*2&&z>=jn){const Ce=c.springs[z-jn],Me=Bt[Ce.next];return{title:Me.name,hint:Ce.level>0?`${Me.does}. Press to swap`:`${Me.does}, once it is wound`,gear:Ce.next}}return z===fo?{title:"Reading lamp",hint:E?"Press to put it out":"Press to light it"}:z===mc&&R>0?{title:"The glass",hint:"Press to tap it"}:null},ve={scene:e,camera:v.camera,start(){A=!0,c.reset([ji,ji,ji],0),h.settle(),f.clear(),p.clear(),m.reset(),d.reset(),S=0,E=!0,_=0,w=-1,D=-1,R=3,V="",O=Di,k(),n.hud.objective(m.line(c.springs));const z=n.hud.layout();v.update(1,z,Fv(z),0,0),d.place(z)},update(z,de){S+=z;const Ce=n.hud.layout(),Me=Ce.width/2,Le=n.reducedMotion?0:1;v.update(z,Ce,Fv(Ce),(d.x-Me)/Me*.7*Le,(Ce.height/2-d.y)/Ce.height*Le),d.update(z,de,Ce,v.scale,D),d.place(Ce);const Ee=d.focus,ne=d.onGlass();if(Ee!==O&&(O=Ee,Ee>=0&&Ee<=fo&&x.touch(Ee===fo?"lamp":Ee<jn?"key":"gear",Ee===fo?-3:dn[Ee%jn])),(de.pressed("primary")||de.pressed("secondary")||de.pressed("use"))&&d.press(),de.pressed("primary")){if(Ee>=jn&&Ee<jn*2)X(Ee-jn);else if(Ee===fo)E=!E,x.lamp(E),m.find("lamp");else if(Ee===mc)Q(ne.x,ne.y),R-=1;else if(Ee===Ba){x.knock();const Ie=d.onDesk();Ie&&p.puff(Ie.x,.08,Ie.z,9,.45,!0)}}if(D=de.held("primary")&&Ee>=0&&Ee<jn?Ee:-1,de.pressed("secondary")&&Q(ne.x,ne.y),de.pressed("use")){let Ie=0;dn.forEach((Ue,$e)=>{Math.abs(Ue-ne.x)<Math.abs(dn[Ie]-ne.x)&&(Ie=$e)}),X(Ie)}c.update(z,D,!1,Y),c.springs.forEach((Ie,Ue)=>{Ie.drive>.3&&Ie.swap>=1&&m.find(`gear${Ie.gear}`)&&Ie.gear!==ji&&n.hud.say(`${Bt[Ie.gear].name}: the ${Lf[Ue]} fish ${Bt[Ie.gear].swims}.`,4)}),c.matched!==w&&(w=c.matched,w>=0&&(x.piece(),dn.forEach((Ie,Ue)=>{a.pulse(Ue,1.5),l.burst(Ie,2.1,-.75,8)}),p.spark(0,5.4,1.6,16,.3),m.find(`piece${w}`),n.hud.say(`${Bt[w].piece}. ${Bt[w].pieceLine}`,5))),x.update(z,c.springs,1,c.matched>=0,!E,te);const le=Ee===mc&&d.still>1.6?ne:null;ie(z,Ee,le),k(),n.hud.objective(m.line(c.springs));const pe=Ee>=0&&Ee<jn,ge=pe?Math.max(27,v.scale*.75):17;d.draw(z,Ce,v.scale,pe?c.springs[Ee].level:-1,de.held("primary"),pe?mC[Ee]:16769712),(Ee!==W||de.pressed("primary")||de.pressed("use"))&&(W=Ee,ee=0),ee=d.still<.1?Math.min(ee,1.5):ee+z;const Se=pe&&c.springs[Ee].level<.25;g.draw(z,Ce,d.x,d.y,ge,Ee>=jn&&Ee<jn*2?v.scale*1.6:0,Se||ee<3?ue(Ee,de.device):null)},idle(z){A&&(A=!1,E=!0,c.reset(Hu[U],.8),g.clear(),d.mesh.visible=!1),S+=z,H-=z,H<=0&&(H=Zv,U=(U+1)%Hu.length,Hu[U].forEach((Me,Le)=>{c.springs[Le].gear!==Me&&c.swapGear(Le,Me)}));const de=n.hud.layout(),Ce=n.reducedMotion?0:Math.sin(S*.16)*.55;v.update(z,de,wR(de),Ce,0),c.update(z,-1,!0,Y),x.update(z,c.springs,.4,c.matched>=0,!1,te),ie(z,Ba,null)},render(z){y.render(z)},resize(){v.snap()},snapshot(){const[z,de,Ce]=c.springs;return{score:0,progress:m.progress,health:1,stats:{copperSpring:z.level,mainSpring:de.level,tealSpring:Ce.level,leftGear:z.gear,middleGear:de.gear,rightGear:Ce.gear,setPiece:c.matched,setPiecesFound:m.pieces,fishSwimming:h.fish.filter(Me=>Me.awake>.5).length,fishFrightened:h.fish.filter(Me=>Me.fear>0).length,musicSpeed:de.drive,taps:_,lamp:E?1:0,pointerOn:d.focus,pointerX:Math.round(d.x),pointerY:Math.round(d.y)}}}};return ie(.016,Ba,null),v.camera.updateProjectionMatrix(),ve}const vC={title:"Clockwork Aquarium",tagline:"Wind it up and watch it swim.",briefing:"Wind the three keys to wake the fish and start the music box. Swap the gears behind the glass to change how they swim. There is no score and no ending.",theme:{accent:"#d8a24a",ink:"#fff1d6",surface:"#1a100a"},actions:{primary:"Press",secondary:"Tap",use:"Swap"},setup:gC},_C=["primary","secondary","jump","dash","use"],Jv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Qv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Vu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},xC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},If=56,yC=.16;class MC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,If);this.stickVector={x:s/a*(l/If),y:-o/a*(l/If)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Vu[m]&&a.add(Vu[m]);for(const m of this.tapped)Vu[m]&&a.add(Vu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const x=A=>Math.abs(m.axes[A]??0)>yC?m.axes[A]:0,v=x(0),d=x(1),g=x(2),y=x(3);let S=v!==0||d!==0||g!==0||y!==0;i+=v,r-=d,s+=g*2.6*e,o-=y*1.8*e;for(const[A,E]of Object.entries(xC))(f=m.buttons[Number(A)])!=null&&f.pressed&&(a.add(E),S=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const SC=[],Nf={items:SC},jv=Nf==null?void 0:Nf.items,e0=(Array.isArray(jv)?jv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),wC=new Set(e0.map(n=>n.id)),e_=e0.some(n=>n.kind==="coin"),Wu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},EC={low:1,medium:1.5,high:2},TC={low:1e6,medium:16e5,high:16e5},Ap=new Set,In=n=>(n&&Ap.size<4e3&&Ap.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Ap],writable:!1,configurable:!1});function Fe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function AC(n,e){var Te;await qM();let t={...Wu},i={},r=0;try{const L=JSON.parse(Mn.loadSaved()||"{}");if(L&&typeof L=="object"){const J=L.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):Wu.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):Wu.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:Wu.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},L.store&&typeof L.store=="object"&&(i=L.store),typeof L.best=="number"&&Number.isFinite(L.best)&&(r=Math.max(0,Math.floor(L.best)))}}catch{}const s=()=>Mn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Fe("canvas",{id:"toki-view",tabindex:0}),c=Fe("canvas",{id:"toki-hud-canvas"}),h=Fe("div",{class:"toki-objective"}),f=Fe("div",{class:"toki-meters"}),p=Fe("div",{class:"toki-counters"}),m=Fe("div",{class:"toki-say",role:"status"}),x=Fe("div",{class:"toki-crosshair",hidden:!0}),v=Fe("div",{class:"toki-say-room"},[m]),d=Fe("div",{id:"toki-hud"},[h,f,p,v,x]),g=Fe("div",{class:"toki-safe"}),y=Fe("div",{class:"toki-stick",hidden:!0},[Fe("div",{class:"toki-knob"})]),S=Fe("div",{class:"toki-touch-buttons",hidden:!0}),A=Fe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>qe()}),E=Fe("div",{id:"toki-screen",hidden:!0}),_=Fe("div",{id:"toki-shell"},[u,c,d,y,S,A,E,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const w=new iR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=vy,w.toneMapping=mh,w.info.autoReset=!1;let D=1,R=0,U=!1;const H=()=>{const L=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(TC[t.quality]/L),me=Math.min(window.devicePixelRatio||1,EC[t.quality],J)*D;Math.abs(me-w.getPixelRatio())>.01&&w.setPixelRatio(me)};H();const $=new AudioContext,N=$.createGain(),G=$.createAnalyser();G.fftSize=512,N.gain.value=t.volume,N.connect(G),G.connect($.destination);const ee=new Float32Array(G.fftSize);let W=0;const V=new Map,O=new Map;let Y=0,Q=null,X=!1;const te=[],k=()=>{const L=_.getBoundingClientRect(),J=e.clientWidth||1,me=e.clientHeight||1,q=fi=>{const Ei=fi.getBoundingClientRect();return Ei.width<1||Ei.height<1?null:Object.freeze({left:Math.floor(Ei.left-L.left),top:Math.floor(Ei.top-L.top),right:Math.ceil(Ei.right-L.left),bottom:Math.ceil(Ei.bottom-L.top)})},we=window.getComputedStyle(g),He=fi=>Math.max(0,Math.round(parseFloat(fi)||0)),Re=Object.freeze({top:He(we.paddingTop),right:He(we.paddingRight),bottom:He(we.paddingBottom),left:He(we.paddingLeft)}),nt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),St=q(h),Rt=q(f),Vt=q(p),Cn=q(v),Kn=q(S),ar=q(A);let Hi=Re.left,Wt=Re.top,Zn=J-Re.right,wi=me-Re.bottom;for(const fi of[St,ar,Vt,Rt,Cn])fi&&(fi.top+fi.bottom<me?Wt=Math.max(Wt,fi.bottom):wi=Math.min(wi,fi.top));return Kn&&Kn.top<wi&&Kn.bottom>Wt&&((Kn.left-Hi)*(wi-Wt)>=(Zn-Hi)*(Kn.top-Wt)?Zn=Math.min(Zn,Kn.left):wi=Kn.top),Zn=Math.max(Hi,Zn),wi=Math.max(Wt,wi),Object.freeze({width:J,height:me,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!A.hidden,inset:Re,objective:St,meters:Rt,counters:Vt,say:Cn,actions:Kn,pause:ar,free:Object.freeze({left:Hi,top:Wt,right:Zn,bottom:wi})})},ie={layout(){return Q??(Q=k())},onLayout(L){typeof L=="function"&&te.length<8&&te.push(L)},objective(L){h.textContent!==L&&(Q=null),h.textContent=In(L),h.hidden=!L},meter(L,J,me){let q=V.get(L);if(me===null){q==null||q.row.remove(),V.delete(L),Q=null;return}if(!q){Q=null;const we=Fe("div",{class:"toki-meter-fill"}),He=Fe("div",{class:"toki-meter"},[Fe("span",{text:In(J)}),Fe("div",{class:"toki-meter-track"},[we])]);f.append(He),q={row:He,fill:we},V.set(L,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,me))*100)}%`},counter(L,J,me){let q=O.get(L);if(me===null){q==null||q.row.remove(),O.delete(L),Q=null;return}if(!q){Q=null;const we=Fe("strong"),He=Fe("div",{class:"toki-counter"},[Fe("span",{text:In(J)}),we]);p.append(He),q={row:He,value:we},O.set(L,q)}q.value.textContent!==me&&((q.value.textContent||"").length!==me.length&&(Q=null),q.value.textContent=In(me))},say(L,J=4){m.textContent=In(L),m.hidden=!L,Q=null,window.clearTimeout(Y),L&&(Y=window.setTimeout(()=>{m.hidden=!0,Q=null},J*1e3))},crosshair(L){x.hidden=!L},canvas:c},ue=()=>{var L;ie.objective("");for(const J of[...V.keys()])ie.meter(J,"",null);for(const J of[...O.keys()])ie.counter(J,"",null);ie.say(""),ie.crosshair(!1),(L=c.getContext("2d"))==null||L.clearRect(0,0,c.width,c.height)};let ve=a?"preview":"title",z=!1,de={title:"",reason:"",results:[],newBest:!1};const Ce=(L,J)=>typeof L=="string"||typeof L=="number"?String(L).replace(/\s+/g," ").trim().slice(0,J):"",Me={renderer:w,audio:{ctx:$,out:N},hud:ie,owns:L=>wC.has(L)&&Mn.owns(L),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(L,J){const me=document.createElement("canvas");return me.width=Math.max(1,Math.min(4096,Math.floor(L))),me.height=Math.max(1,Math.min(4096,Math.floor(J))),me},end(L){if(ve!=="playing")return;ve="ended",z=!!(L!=null&&L.won),Ee.releaseAll(),pe();const J=Math.max(0,Math.floor(ge.snapshot().score||0)),me=(Array.isArray(L==null?void 0:L.results)?L.results:[]).slice(0,6).map(we=>({label:Ce(we==null?void 0:we.label,24),value:Ce(we==null?void 0:we.value,24)})).filter(we=>we.label&&we.value),q=J>r;q&&(r=J,s()),de={title:Ce(L==null?void 0:L.title,40),reason:Ce(L==null?void 0:L.reason,160),results:me,newBest:q},Mn.gameOver(J,z),K("ended")},store:{get:L=>i[L],set(L,J){L.length>32||Object.keys(i).length>=16&&!(L in i)||(i[L]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const L=(o.get("preview")||"").split(",").filter(Boolean);Mn.setOwnedForPreview(L),d.hidden=!0;const J=new zm;J.background=new Ge(1645345),J.add(new iM(14673663,2105898,1.1));const me=new Kc(16777215,2.4);me.position.set(3,5,4),me.castShadow=!0,J.add(me);const q=new Kc(10467327,1.2);q.position.set(-4,2,-3),J.add(q);const we=new Ke(new _h(1.6,48),new vt({color:2369070,roughness:.9}));we.rotation.x=-Math.PI/2,we.receiveShadow=!0,J.add(we);const He=n.preview?n.preview(Me,L):new gn,Re=new ms().setFromObject(He),nt=Re.getSize(new I),St=Re.getCenter(new I),Rt=1.5/Math.max(nt.x,nt.y,nt.z,.001),Vt=new gn;He.position.sub(St),Vt.add(He),Vt.scale.setScalar(Rt),Vt.position.y=nt.y*Rt/2+.02,J.add(Vt);const Cn=new Vn(38,1,.1,50);Cn.position.set(2.1,1.5,2.6),Cn.lookAt(0,.7,0);const Kn=()=>{const Wt=e.clientWidth||1,Zn=e.clientHeight||1;w.setSize(Wt,Zn,!1),Cn.aspect=Wt/Zn,Cn.updateProjectionMatrix()};new ResizeObserver(Kn).observe(e),Kn();let ar=0;const Hi=Wt=>{l||(Vt.rotation.y=Wt*6e-4),w.info.reset(),w.render(J,Cn),ar+=1,Mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ar,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:qu,audioPeak:0,camera:[Cn.position.x,Cn.position.y,Cn.position.z],yaw:0,pitch:0,device:"keyboard"}),ar===3&&Mn.ready(),window.requestAnimationFrame(Hi)};window.requestAnimationFrame(Hi);return}const Le=_C.filter(L=>typeof n.actions[L]=="string"),Ee=new MC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ve==="playing"?qe():ve==="paused"&&Qe==="pause"&&Je()},onTouch:()=>{ct=!0,be()},onStick:L=>{y.hidden=!L,L&&(y.style.left=`${L.x}px`,y.style.top=`${L.y}px`,y.firstElementChild.style.transform=`translate(${L.dx}px, ${L.dy}px)`)}});for(const L of Le){const J=Fe("button",{type:"button",class:`toki-touch toki-touch-${L}`,text:In(n.actions[L])}),me=q=>we=>{we.preventDefault(),Ee.setTouchAction(L,q)};J.addEventListener("pointerdown",me(!0));for(const q of["pointerup","pointercancel","pointerleave"])J.addEventListener(q,me(!1));S.append(J)}let ne=!1;const le=()=>{var L;if(Ee.device==="keyboard")try{const J=u.requestPointerLock();(L=J==null?void 0:J.catch)==null||L.call(J,()=>{})}catch{}},pe=()=>{document.pointerLockElement&&document.exitPointerLock(),ne=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ne=!0:ne&&ve==="playing"&&(ne=!1,qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ve==="playing"&&qe()}),u.addEventListener("pointerdown",L=>{window.focus(),ve==="playing"&&L.pointerType==="mouse"&&le()});const ge=n.setup(Me),Se={};for(const L of n.options||[])Se[L.id]=((Te=L.choices[0])==null?void 0:Te.id)??"";let Ie=0,Ue=0;const $e=()=>{ue(),Ee.releaseAll(),ge.start({...Se}),Ie=0,Ue=0,W=0,ve="playing",K(null),$.resume(),Mn.gameplayStart(),le(),U=!1,R=0},qe=()=>{ve==="playing"&&(ve="paused",Ee.releaseAll(),pe(),$.suspend(),K("pause"))},Je=()=>{ve==="paused"&&(ve="playing",K(null),$.resume(),le())},F=()=>{ue(),ve="title",$.resume(),K("title")};Mn.onPause(()=>qe()),Mn.onContinue(()=>{ve!=="ended"||z||!e_||!ge.resume||(Ee.releaseAll(),ge.resume(),ve="playing",K(null),$.resume())}),window.addEventListener("keydown",L=>{L.code!=="Enter"||L.repeat||Qe!=="title"&&Qe!=="ended"&&Qe!=="pause"||(L.preventDefault(),Qe==="pause"?Je():$e())});const Mt=L=>{var J;L&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&L.focus({preventScroll:!0})};let Qe=null,ct=!1;function be(){const L=ct&&Qe===null;S.hidden===L&&(Q=null,X=!0),S.hidden=!L,A.hidden=!L}let ot="title";const Be=(L,J,me,q=!1)=>Fe("button",{id:L,type:"button",class:q?"toki-button toki-primary":"toki-button",text:J,onclick:me}),Ze=(L,J,me,q)=>Fe("div",{class:"toki-field"},[Fe("span",{class:"toki-label",text:L}),Fe("div",{class:"toki-segmented",role:"group","aria-label":L},J.map(we=>Fe("button",{type:"button",class:"toki-segment","aria-pressed":String(me()===we.id),text:we.label,onclick:()=>{q(we.id),K(Qe)}})))]),b=(L,J,me,q,we,He)=>{const Re=Fe("input",{type:"range",min:J,max:me,step:q,value:we,"aria-label":L,oninput:()=>{He(Number(Re.value)),s()}});return Fe("label",{class:"toki-field"},[Fe("span",{class:"toki-label",text:L}),Re])},M=(L,J,me)=>{const q=Fe("input",{type:"checkbox","aria-label":L,oninput:()=>{me(q.checked),s()}});return q.checked=J,Fe("label",{class:"toki-field toki-toggle"},[Fe("span",{class:"toki-label",text:L}),q])},P=()=>e0.length>0&&Mn.hasStore()?Be("toki-store","Store",()=>Mn.openStore()):null;function K(L){if(Qe=L,be(),E.hidden=L===null,E.dataset.screen=L??"",d.hidden=ve!=="playing"&&ve!=="paused",Q=null,L===null){E.replaceChildren(),Mt(u);return}let J;if(L==="title")J=Fe("div",{class:"toki-panel toki-title"},[Fe("h1",{text:In(n.title)}),Fe("p",{class:"toki-tagline",text:In(n.tagline)}),Fe("p",{class:"toki-briefing",text:In(n.briefing)}),...(n.options||[]).map(me=>Ze(In(me.label),me.choices.map(q=>({id:q.id,label:In(q.label)})),()=>Se[me.id],q=>{Se[me.id]=q})),Fe("div",{class:"toki-row"},[Be("toki-play","Play",$e,!0),P(),Be("toki-settings","Settings",()=>{ot="title",K("settings")}),Be("toki-controls","Controls",()=>{ot="title",K("controls")})])]);else if(L==="pause")J=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Paused"}),Fe("div",{class:"toki-column"},[Be("toki-resume","Resume",Je,!0),P(),Be("toki-settings","Settings",()=>{ot="pause",K("settings")}),Be("toki-controls","Controls",()=>{ot="pause",K("controls")}),Be("toki-restart","Restart",$e),Be("toki-title","Quit to title",F)])]);else if(L==="ended"){const me=Math.max(0,Math.floor(ge.snapshot().score||0)),q=we=>we.toLocaleString("en-US");J=Fe("div",{class:`toki-panel toki-ended ${z?"toki-won":"toki-lost"}`},[Fe("p",{class:"toki-tagline",text:z?"Run complete":"Run over"}),Fe("h2",{text:In(de.title)||(z?"You made it":"Not this time")}),de.reason?Fe("p",{class:"toki-briefing",text:In(de.reason)}):null,Fe("div",{class:"toki-scoreline"},[Fe("div",{class:"toki-score"},[Fe("span",{class:"toki-label",text:"Score"}),Fe("strong",{text:q(me)})]),Fe("div",{class:"toki-score toki-best"},[Fe("span",{class:"toki-label",text:de.newBest?"New best":"Best"}),Fe("strong",{text:q(Math.max(r,me))})])]),de.results.length?Fe("dl",{class:"toki-results"},de.results.flatMap(we=>[Fe("dt",{text:In(we.label)}),Fe("dd",{text:In(we.value)})])):null,Fe("div",{class:"toki-row"},[Be("toki-again","Play again",$e,!0),!z&&e_&&ge.resume&&Mn.hasContinue()?Be("toki-continue","Continue",()=>Mn.offerContinue()):null,P(),Be("toki-title","Title",F)])])}else if(L==="settings")J=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Settings"}),b("Volume",0,1,.05,t.volume,me=>{t.volume=me,N.gain.value=me}),b("Look sensitivity",.2,3,.1,t.sensitivity,me=>{t.sensitivity=me}),M("Invert look up and down",t.invertY,me=>{t.invertY=me}),Ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,me=>{t.quality=me,w.shadowMap.enabled=me!=="low",D=1,U=!1,R=0,H(),s()}),M("Reduce motion",t.reducedMotion,me=>{t.reducedMotion=me}),Fe("div",{class:"toki-row"},[Be("toki-back","Back",()=>K(ot),!0)])]);else{const me=[["Move",Jv[0][1],"Left stick"],["Look",Jv[1][1],"Right stick"],...Le.map(q=>[n.actions[q],Qv[q].keyboard,Qv[q].controller]),["Pause","Esc or P","Start"]];J=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Controls"}),Fe("table",{class:"toki-table"},[Fe("thead",{},[Fe("tr",{},[Fe("th",{text:""}),Fe("th",{text:"Keyboard and mouse"}),Fe("th",{text:"Controller"})])]),Fe("tbody",{},me.map(([q,we,He])=>Fe("tr",{},[Fe("th",{text:q}),Fe("td",{text:we}),Fe("td",{text:He})])))]),Fe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Fe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Fe("div",{class:"toki-row"},[Be("toki-back","Back",()=>K(ot),!0)])])}E.replaceChildren(J),E.scrollTop=0,Mt(J.querySelector(".toki-primary"))}const re=()=>{var me;const L=e.clientWidth||1,J=e.clientHeight||1;H(),w.setSize(L,J,!1),ge.camera.aspect=L/J,ge.camera.updateProjectionMatrix(),c.width=L,c.height=J,Q=null,X=!0,(me=ge.resize)==null||me.call(ge,L,J)};new ResizeObserver(re).observe(e),re();const _e=new I,xe=new I;let se=qu;const ce=()=>{const L=ge.scene,J={...qu,environment:L.environment!==null,fog:L.fog!==null,post:typeof ge.render=="function"};return L.traverseVisible(me=>{if(me instanceof Bl){J.lights+=1,me.castShadow&&(J.shadowLights+=1);return}if(!(me instanceof Ke))return;J.meshes+=1,me.castShadow&&(J.casters+=1);const q=Array.isArray(me.material)?me.material[0]:me.material;q&&(q instanceof vt?(J.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),(J.environment||q.envMap)&&(J.reflecting+=1)):q instanceof eT||q instanceof jE||q instanceof rv?(J.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),!(q instanceof rv)&&q.envMap&&(J.reflecting+=1)):q instanceof xi?J.unlit+=1:J.custom+=1)}),J},fe=[];let C=performance.now(),he=0,ae=0;const Pe=L=>{var St;const J=(L-C)/1e3;C=L;const me=Math.min(Math.max(J,0),1/20);if(ae+=1,X){X=!1;const Rt=ie.layout();for(const Vt of te)Vt(Rt)}ve==="playing"?(Ee.beginFrame(me),ge.update(me,Ee),Ie+=1,Ue+=me):(ve==="title"||ve==="ended")&&((St=ge.idle)==null||St.call(ge,me)),w.info.reset(),ge.render?ge.render(w):w.render(ge.scene,ge.camera);const q=J>.25;ve!=="paused"&&!q&&(fe.push(J),fe.length>90&&fe.shift());const we=fe.reduce((Rt,Vt)=>Rt+Vt,0)/Math.max(1,fe.length),He=we>0?1/we:0;if(ae%6===0&&$.state==="running"){G.getFloatTimeDomainData(ee);let Rt=0;for(let Vt=0;Vt<ee.length;Vt+=1)Rt+=ee[Vt]*ee[Vt];W=Math.max(W,Math.sqrt(Rt/ee.length))}if(q)he=0;else if(ve!=="paused"&&fe.length>=45&&!U){if(R>0)He<R*1.1&&(U=!0,D=1,H(),fe.length=0),R=0,he=0;else if(he=He<50?he+J:0,he>1.5&&D>.5){const Rt=D===1;Rt&&(R=He),D=Math.max(.5,D*(Rt?.7:.85)),H(),he=0,fe.length=0}}(ae===2||ae%60===0)&&(se=ce());const Re=ge.snapshot();ge.camera.getWorldPosition(xe),ge.camera.getWorldDirection(_e);const nt={phase:ve,score:Math.max(0,Math.floor(Re.score||0)),progress:Math.min(1,Math.max(0,Re.progress||0)),health:Math.min(1,Math.max(0,Re.health??1)),stats:Re.stats||{},tick:Ie,runSeconds:Ue,fps:He,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:se,audioPeak:W,camera:[xe.x,xe.y,xe.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:Ee.device};Mn.report(nt),ae===2&&Mn.ready(),window.requestAnimationFrame(Pe)};K("title"),window.requestAnimationFrame(Pe)}function bC(){const n=za.useRef(null),e=za.useRef(!1);return za.useEffect(()=>{e.current||!n.current||(e.current=!0,AC(vC,n.current))},[]),f_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}gy(document.getElementById("root")).render(f_.jsx(bC,{}));
