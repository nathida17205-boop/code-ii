var H_=Object.defineProperty;var G_=(s,e,t)=>e in s?H_(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Gs=(s,e,t)=>G_(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function rg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var rd={exports:{}},na={},sd={exports:{}},bt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm;function W_(){if(Fm)return bt;Fm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),y=Symbol.iterator;function g(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,A={};function S(z,ce,He){this.props=z,this.context=ce,this.refs=A,this.updater=He||x}S.prototype.isReactComponent={},S.prototype.setState=function(z,ce){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ce,"setState")},S.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function _(){}_.prototype=S.prototype;function L(z,ce,He){this.props=z,this.context=ce,this.refs=A,this.updater=He||x}var C=L.prototype=new _;C.constructor=L,M(C,S.prototype),C.isPureReactComponent=!0;var T=Array.isArray,j=Object.prototype.hasOwnProperty,U={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function D(z,ce,He){var ie,ve={},Pe=null,Se=null;if(ce!=null)for(ie in ce.ref!==void 0&&(Se=ce.ref),ce.key!==void 0&&(Pe=""+ce.key),ce)j.call(ce,ie)&&!F.hasOwnProperty(ie)&&(ve[ie]=ce[ie]);var Fe=arguments.length-2;if(Fe===1)ve.children=He;else if(1<Fe){for(var Xe=Array(Fe),Ze=0;Ze<Fe;Ze++)Xe[Ze]=arguments[Ze+2];ve.children=Xe}if(z&&z.defaultProps)for(ie in Fe=z.defaultProps,Fe)ve[ie]===void 0&&(ve[ie]=Fe[ie]);return{$$typeof:s,type:z,key:Pe,ref:Se,props:ve,_owner:U.current}}function N(z,ce){return{$$typeof:s,type:z.type,key:ce,ref:z.ref,props:z.props,_owner:z._owner}}function E(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function B(z){var ce={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(He){return ce[He]})}var re=/\/+/g;function Q(z,ce){return typeof z=="object"&&z!==null&&z.key!=null?B(""+z.key):ce.toString(36)}function fe(z,ce,He,ie,ve){var Pe=typeof z;(Pe==="undefined"||Pe==="boolean")&&(z=null);var Se=!1;if(z===null)Se=!0;else switch(Pe){case"string":case"number":Se=!0;break;case"object":switch(z.$$typeof){case s:case e:Se=!0}}if(Se)return Se=z,ve=ve(Se),z=ie===""?"."+Q(Se,0):ie,T(ve)?(He="",z!=null&&(He=z.replace(re,"$&/")+"/"),fe(ve,ce,He,"",function(Ze){return Ze})):ve!=null&&(E(ve)&&(ve=N(ve,He+(!ve.key||Se&&Se.key===ve.key?"":(""+ve.key).replace(re,"$&/")+"/")+z)),ce.push(ve)),1;if(Se=0,ie=ie===""?".":ie+":",T(z))for(var Fe=0;Fe<z.length;Fe++){Pe=z[Fe];var Xe=ie+Q(Pe,Fe);Se+=fe(Pe,ce,He,Xe,ve)}else if(Xe=g(z),typeof Xe=="function")for(z=Xe.call(z),Fe=0;!(Pe=z.next()).done;)Pe=Pe.value,Xe=ie+Q(Pe,Fe++),Se+=fe(Pe,ce,He,Xe,ve);else if(Pe==="object")throw ce=String(z),Error("Objects are not valid as a React child (found: "+(ce==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ce)+"). If you meant to render a collection of children, use an array instead.");return Se}function ne(z,ce,He){if(z==null)return z;var ie=[],ve=0;return fe(z,ie,"","",function(Pe){return ce.call(He,Pe,ve++)}),ie}function Z(z){if(z._status===-1){var ce=z._result;ce=ce(),ce.then(function(He){(z._status===0||z._status===-1)&&(z._status=1,z._result=He)},function(He){(z._status===0||z._status===-1)&&(z._status=2,z._result=He)}),z._status===-1&&(z._status=0,z._result=ce)}if(z._status===1)return z._result.default;throw z._result}var J={current:null},V={transition:null},pe={ReactCurrentDispatcher:J,ReactCurrentBatchConfig:V,ReactCurrentOwner:U};function ue(){throw Error("act(...) is not supported in production builds of React.")}return bt.Children={map:ne,forEach:function(z,ce,He){ne(z,function(){ce.apply(this,arguments)},He)},count:function(z){var ce=0;return ne(z,function(){ce++}),ce},toArray:function(z){return ne(z,function(ce){return ce})||[]},only:function(z){if(!E(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},bt.Component=S,bt.Fragment=t,bt.Profiler=o,bt.PureComponent=L,bt.StrictMode=r,bt.Suspense=f,bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pe,bt.act=ue,bt.cloneElement=function(z,ce,He){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var ie=M({},z.props),ve=z.key,Pe=z.ref,Se=z._owner;if(ce!=null){if(ce.ref!==void 0&&(Pe=ce.ref,Se=U.current),ce.key!==void 0&&(ve=""+ce.key),z.type&&z.type.defaultProps)var Fe=z.type.defaultProps;for(Xe in ce)j.call(ce,Xe)&&!F.hasOwnProperty(Xe)&&(ie[Xe]=ce[Xe]===void 0&&Fe!==void 0?Fe[Xe]:ce[Xe])}var Xe=arguments.length-2;if(Xe===1)ie.children=He;else if(1<Xe){Fe=Array(Xe);for(var Ze=0;Ze<Xe;Ze++)Fe[Ze]=arguments[Ze+2];ie.children=Fe}return{$$typeof:s,type:z.type,key:ve,ref:Pe,props:ie,_owner:Se}},bt.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},bt.createElement=D,bt.createFactory=function(z){var ce=D.bind(null,z);return ce.type=z,ce},bt.createRef=function(){return{current:null}},bt.forwardRef=function(z){return{$$typeof:d,render:z}},bt.isValidElement=E,bt.lazy=function(z){return{$$typeof:m,_payload:{_status:-1,_result:z},_init:Z}},bt.memo=function(z,ce){return{$$typeof:p,type:z,compare:ce===void 0?null:ce}},bt.startTransition=function(z){var ce=V.transition;V.transition={};try{z()}finally{V.transition=ce}},bt.unstable_act=ue,bt.useCallback=function(z,ce){return J.current.useCallback(z,ce)},bt.useContext=function(z){return J.current.useContext(z)},bt.useDebugValue=function(){},bt.useDeferredValue=function(z){return J.current.useDeferredValue(z)},bt.useEffect=function(z,ce){return J.current.useEffect(z,ce)},bt.useId=function(){return J.current.useId()},bt.useImperativeHandle=function(z,ce,He){return J.current.useImperativeHandle(z,ce,He)},bt.useInsertionEffect=function(z,ce){return J.current.useInsertionEffect(z,ce)},bt.useLayoutEffect=function(z,ce){return J.current.useLayoutEffect(z,ce)},bt.useMemo=function(z,ce){return J.current.useMemo(z,ce)},bt.useReducer=function(z,ce,He){return J.current.useReducer(z,ce,He)},bt.useRef=function(z){return J.current.useRef(z)},bt.useState=function(z){return J.current.useState(z)},bt.useSyncExternalStore=function(z,ce,He){return J.current.useSyncExternalStore(z,ce,He)},bt.useTransition=function(){return J.current.useTransition()},bt.version="18.3.1",bt}var Om;function Yf(){return Om||(Om=1,sd.exports=W_()),sd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function j_(){if(km)return na;km=1;var s=Yf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,p){var m,y={},g=null,x=null;p!==void 0&&(g=""+p),f.key!==void 0&&(g=""+f.key),f.ref!==void 0&&(x=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(y[m]=f[m]);if(d&&d.defaultProps)for(m in f=d.defaultProps,f)y[m]===void 0&&(y[m]=f[m]);return{$$typeof:e,type:d,key:g,ref:x,props:y,_owner:o.current}}return na.Fragment=t,na.jsx=u,na.jsxs=u,na}var zm;function X_(){return zm||(zm=1,rd.exports=j_()),rd.exports}var w=X_(),ut=Yf();const q_=rg(ut);var Rl={},od={exports:{}},qn={},ad={exports:{}},ld={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bm;function Y_(){return Bm||(Bm=1,(function(s){function e(V,pe){var ue=V.length;V.push(pe);e:for(;0<ue;){var z=ue-1>>>1,ce=V[z];if(0<o(ce,pe))V[z]=pe,V[ue]=ce,ue=z;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var pe=V[0],ue=V.pop();if(ue!==pe){V[0]=ue;e:for(var z=0,ce=V.length,He=ce>>>1;z<He;){var ie=2*(z+1)-1,ve=V[ie],Pe=ie+1,Se=V[Pe];if(0>o(ve,ue))Pe<ce&&0>o(Se,ve)?(V[z]=Se,V[Pe]=ue,z=Pe):(V[z]=ve,V[ie]=ue,z=ie);else if(Pe<ce&&0>o(Se,ue))V[z]=Se,V[Pe]=ue,z=Pe;else break e}}return pe}function o(V,pe){var ue=V.sortIndex-pe.sortIndex;return ue!==0?ue:V.id-pe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],p=[],m=1,y=null,g=3,x=!1,M=!1,A=!1,S=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function C(V){for(var pe=t(p);pe!==null;){if(pe.callback===null)r(p);else if(pe.startTime<=V)r(p),pe.sortIndex=pe.expirationTime,e(f,pe);else break;pe=t(p)}}function T(V){if(A=!1,C(V),!M)if(t(f)!==null)M=!0,Z(j);else{var pe=t(p);pe!==null&&J(T,pe.startTime-V)}}function j(V,pe){M=!1,A&&(A=!1,_(D),D=-1),x=!0;var ue=g;try{for(C(pe),y=t(f);y!==null&&(!(y.expirationTime>pe)||V&&!B());){var z=y.callback;if(typeof z=="function"){y.callback=null,g=y.priorityLevel;var ce=z(y.expirationTime<=pe);pe=s.unstable_now(),typeof ce=="function"?y.callback=ce:y===t(f)&&r(f),C(pe)}else r(f);y=t(f)}if(y!==null)var He=!0;else{var ie=t(p);ie!==null&&J(T,ie.startTime-pe),He=!1}return He}finally{y=null,g=ue,x=!1}}var U=!1,F=null,D=-1,N=5,E=-1;function B(){return!(s.unstable_now()-E<N)}function re(){if(F!==null){var V=s.unstable_now();E=V;var pe=!0;try{pe=F(!0,V)}finally{pe?Q():(U=!1,F=null)}}else U=!1}var Q;if(typeof L=="function")Q=function(){L(re)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,ne=fe.port2;fe.port1.onmessage=re,Q=function(){ne.postMessage(null)}}else Q=function(){S(re,0)};function Z(V){F=V,U||(U=!0,Q())}function J(V,pe){D=S(function(){V(s.unstable_now())},pe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){M||x||(M=!0,Z(j))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(V){switch(g){case 1:case 2:case 3:var pe=3;break;default:pe=g}var ue=g;g=pe;try{return V()}finally{g=ue}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,pe){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var ue=g;g=V;try{return pe()}finally{g=ue}},s.unstable_scheduleCallback=function(V,pe,ue){var z=s.unstable_now();switch(typeof ue=="object"&&ue!==null?(ue=ue.delay,ue=typeof ue=="number"&&0<ue?z+ue:z):ue=z,V){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=ue+ce,V={id:m++,callback:pe,priorityLevel:V,startTime:ue,expirationTime:ce,sortIndex:-1},ue>z?(V.sortIndex=ue,e(p,V),t(f)===null&&V===t(p)&&(A?(_(D),D=-1):A=!0,J(T,ue-z))):(V.sortIndex=ce,e(f,V),M||x||(M=!0,Z(j))),V},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(V){var pe=g;return function(){var ue=g;g=pe;try{return V.apply(this,arguments)}finally{g=ue}}}})(ld)),ld}var Vm;function $_(){return Vm||(Vm=1,ad.exports=Y_()),ad.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hm;function Z_(){if(Hm)return qn;Hm=1;var s=Yf(),e=$_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},y={};function g(n){return f.call(y,n)?!0:f.call(m,n)?!1:p.test(n)?y[n]=!0:(m[n]=!0,!1)}function x(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||x(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function A(n,i,a,c,h,v,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=b}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new A(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new A(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new A(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new A(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new A(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new A(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new A(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new A(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new A(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,L);S[i]=new A(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,L);S[i]=new A(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,L);S[i]=new A(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new A(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new A(n,1,!1,n.toLowerCase(),null,!0,!0)});function C(n,i,a,c){var h=S.hasOwnProperty(i)?S[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,h,c)&&(a=null),c||h===null?g(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):h.mustUseProperty?n[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,c=h.attributeNamespace,a===null?n.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var T=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,j=Symbol.for("react.element"),U=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),E=Symbol.for("react.provider"),B=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),fe=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),J=Symbol.for("react.offscreen"),V=Symbol.iterator;function pe(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var ue=Object.assign,z;function ce(n){if(z===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var He=!1;function ie(n,i){if(!n||He)return"";He=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(de){var c=de}Reflect.construct(n,[],i)}else{try{i.call()}catch(de){c=de}n.call(i.prototype)}else{try{throw Error()}catch(de){c=de}n()}}catch(de){if(de&&c&&typeof de.stack=="string"){for(var h=de.stack.split(`
`),v=c.stack.split(`
`),b=h.length-1,k=v.length-1;1<=b&&0<=k&&h[b]!==v[k];)k--;for(;1<=b&&0<=k;b--,k--)if(h[b]!==v[k]){if(b!==1||k!==1)do if(b--,k--,0>k||h[b]!==v[k]){var W=`
`+h[b].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=b&&0<=k);break}}}finally{He=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ce(n):""}function ve(n){switch(n.tag){case 5:return ce(n.type);case 16:return ce("Lazy");case 13:return ce("Suspense");case 19:return ce("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function Pe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case F:return"Fragment";case U:return"Portal";case N:return"Profiler";case D:return"StrictMode";case Q:return"Suspense";case fe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case E:return(n._context.displayName||"Context")+".Provider";case re:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ne:return i=n.displayName||null,i!==null?i:Pe(n.type)||"Memo";case Z:i=n._payload,n=n._init;try{return Pe(n(i))}catch{}}return null}function Se(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pe(i);case 8:return i===D?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Fe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Xe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ze(n){var i=Xe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,v=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(b){c=""+b,v.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function St(n){n._valueTracker||(n._valueTracker=Ze(n))}function se(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Xe(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Me(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function O(n,i){var a=i.checked;return ue({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Qe(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Fe(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ee(n,i){i=i.checked,i!=null&&C(n,"checked",i,!1)}function We(n,i){Ee(n,i);var a=Fe(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?ht(n,i.type,a):i.hasOwnProperty("defaultValue")&&ht(n,i.type,Fe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ie(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function ht(n,i,a){(i!=="number"||Me(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var qe=Array.isArray;function I(n,i,a,c){if(n=n.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<n.length;a++)h=i.hasOwnProperty("$"+n[a].value),n[a].selected!==h&&(n[a].selected=h),h&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Fe(a),i=null,h=0;h<n.length;h++){if(n[h].value===a){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function P(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ue({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function K(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(qe(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Fe(a)}}function ge(n,i){var a=Fe(i.value),c=Fe(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function xe(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function _e(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?_e(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ge,Ke=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ge=Ge||document.createElement("div"),Ge.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ge.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function yt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Je=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(n){Je.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ce[i]=Ce[n]})});function mt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ce.hasOwnProperty(n)&&Ce[n]?(""+i).trim():i+"px"}function ot(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,h=mt(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,h):n[a]=h}}var Y=ue({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ue(n,i){if(i){if(Y[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ye(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Te=null;function H(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Oe=null,he=null,ye=null;function je(n){if(n=Vo(n)){if(typeof Oe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Wa(i),Oe(n.stateNode,n.type,i))}}function ee(n){he?ye?ye.push(n):ye=[n]:he=n}function me(){if(he){var n=he,i=ye;if(ye=he=null,je(n),i)for(n=0;n<i.length;n++)je(i[n])}}function ke(n,i){return n(i)}function Le(){}var nt=!1;function _t(n,i,a){if(nt)return n(i,a);nt=!0;try{return ke(n,i,a)}finally{nt=!1,(he!==null||ye!==null)&&(Le(),me())}}function Lt(n,i){var a=n.stateNode;if(a===null)return null;var c=Wa(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var rn=!1;if(d)try{var sn={};Object.defineProperty(sn,"passive",{get:function(){rn=!0}}),window.addEventListener("test",sn,sn),window.removeEventListener("test",sn,sn)}catch{rn=!1}function In(n,i,a,c,h,v,b,k,W){var de=Array.prototype.slice.call(arguments,3);try{i.apply(a,de)}catch(be){this.onError(be)}}var Bn=!1,ji=null,Sn=!1,vi=null,Ni={onError:function(n){Bn=!0,ji=n}};function Xi(n,i,a,c,h,v,b,k,W){Bn=!1,ji=null,In.apply(Ni,arguments)}function Wr(n,i,a,c,h,v,b,k,W){if(Xi.apply(this,arguments),Bn){if(Bn){var de=ji;Bn=!1,ji=null}else throw Error(t(198));Sn||(Sn=!0,vi=de)}}function Zn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function jr(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ve(n){if(Zn(n)!==n)throw Error(t(188))}function xt(n){var i=n.alternate;if(!i){if(i=Zn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var h=a.return;if(h===null)break;var v=h.alternate;if(v===null){if(c=h.return,c!==null){a=c;continue}break}if(h.child===v.child){for(v=h.child;v;){if(v===a)return Ve(h),n;if(v===c)return Ve(h),i;v=v.sibling}throw Error(t(188))}if(a.return!==c.return)a=h,c=v;else{for(var b=!1,k=h.child;k;){if(k===a){b=!0,a=h,c=v;break}if(k===c){b=!0,c=h,a=v;break}k=k.sibling}if(!b){for(k=v.child;k;){if(k===a){b=!0,a=v,c=h;break}if(k===c){b=!0,c=v,a=h;break}k=k.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function R(n){return n=xt(n),n!==null?X(n):null}function X(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=X(n);if(i!==null)return i;n=n.sibling}return null}var ae=e.unstable_scheduleCallback,le=e.unstable_cancelCallback,$=e.unstable_shouldYield,De=e.unstable_requestPaint,Ae=e.unstable_now,ct=e.unstable_getCurrentPriorityLevel,st=e.unstable_ImmediatePriority,Mt=e.unstable_UserBlockingPriority,wt=e.unstable_NormalPriority,dt=e.unstable_LowPriority,Nt=e.unstable_IdlePriority,kt=null,Pt=null;function Tn(n){if(Pt&&typeof Pt.onCommitFiberRoot=="function")try{Pt.onCommitFiberRoot(kt,n,void 0,(n.current.flags&128)===128)}catch{}}var Tt=Math.clz32?Math.clz32:Ft,pt=Math.log,_i=Math.LN2;function Ft(n){return n>>>=0,n===0?32:31-(pt(n)/_i|0)|0}var An=64,xi=4194304;function cn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ii(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,h=n.suspendedLanes,v=n.pingedLanes,b=a&268435455;if(b!==0){var k=b&~h;k!==0?c=cn(k):(v&=b,v!==0&&(c=cn(v)))}else b=a&~h,b!==0?c=cn(b):v!==0&&(c=cn(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,v=i&-i,h>=v||h===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Tt(i),h=1<<a,c|=n[a],i&=~h;return c}function Gt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ii(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,v=n.pendingLanes;0<v;){var b=31-Tt(v),k=1<<b,W=h[b];W===-1?((k&a)===0||(k&c)!==0)&&(h[b]=Gt(k,i)):W<=i&&(n.expiredLanes|=k),v&=~k}}function qi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Dn(){var n=An;return An<<=1,(An&4194240)===0&&(An=64),n}function ri(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Vn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Tt(i),n[i]=a}function ba(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var h=31-Tt(a),v=1<<h;i[h]=0,c[h]=-1,n[h]=-1,a&=~v}}function Cc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Tt(a),h=1<<c;h&i|n[c]&i&&(n[c]|=i),a&=~h}}var Bt=0;function ph(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var mh,bc,gh,vh,_h,Rc=!1,Ra=[],hr=null,pr=null,mr=null,To=new Map,Ao=new Map,gr=[],uv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xh(n,i){switch(n){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":To.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ao.delete(i.pointerId)}}function Co(n,i,a,c,h,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:v,targetContainers:[h]},i!==null&&(i=Vo(i),i!==null&&bc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function dv(n,i,a,c,h){switch(i){case"focusin":return hr=Co(hr,n,i,a,c,h),!0;case"dragenter":return pr=Co(pr,n,i,a,c,h),!0;case"mouseover":return mr=Co(mr,n,i,a,c,h),!0;case"pointerover":var v=h.pointerId;return To.set(v,Co(To.get(v)||null,n,i,a,c,h)),!0;case"gotpointercapture":return v=h.pointerId,Ao.set(v,Co(Ao.get(v)||null,n,i,a,c,h)),!0}return!1}function yh(n){var i=Xr(n.target);if(i!==null){var a=Zn(i);if(a!==null){if(i=a.tag,i===13){if(i=jr(a),i!==null){n.blockedOn=i,_h(n.priority,function(){gh(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Pa(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Lc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Te=c,a.target.dispatchEvent(c),Te=null}else return i=Vo(a),i!==null&&bc(i),n.blockedOn=a,!1;i.shift()}return!0}function Sh(n,i,a){Pa(n)&&a.delete(i)}function fv(){Rc=!1,hr!==null&&Pa(hr)&&(hr=null),pr!==null&&Pa(pr)&&(pr=null),mr!==null&&Pa(mr)&&(mr=null),To.forEach(Sh),Ao.forEach(Sh)}function bo(n,i){n.blockedOn===i&&(n.blockedOn=null,Rc||(Rc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,fv)))}function Ro(n){function i(h){return bo(h,n)}if(0<Ra.length){bo(Ra[0],n);for(var a=1;a<Ra.length;a++){var c=Ra[a];c.blockedOn===n&&(c.blockedOn=null)}}for(hr!==null&&bo(hr,n),pr!==null&&bo(pr,n),mr!==null&&bo(mr,n),To.forEach(i),Ao.forEach(i),a=0;a<gr.length;a++)c=gr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)yh(a),a.blockedOn===null&&gr.shift()}var Ss=T.ReactCurrentBatchConfig,La=!0;function hv(n,i,a,c){var h=Bt,v=Ss.transition;Ss.transition=null;try{Bt=1,Pc(n,i,a,c)}finally{Bt=h,Ss.transition=v}}function pv(n,i,a,c){var h=Bt,v=Ss.transition;Ss.transition=null;try{Bt=4,Pc(n,i,a,c)}finally{Bt=h,Ss.transition=v}}function Pc(n,i,a,c){if(La){var h=Lc(n,i,a,c);if(h===null)Yc(n,i,c,Na,a),xh(n,c);else if(dv(h,n,i,a,c))c.stopPropagation();else if(xh(n,c),i&4&&-1<uv.indexOf(n)){for(;h!==null;){var v=Vo(h);if(v!==null&&mh(v),v=Lc(n,i,a,c),v===null&&Yc(n,i,c,Na,a),v===h)break;h=v}h!==null&&c.stopPropagation()}else Yc(n,i,c,null,a)}}var Na=null;function Lc(n,i,a,c){if(Na=null,n=H(c),n=Xr(n),n!==null)if(i=Zn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=jr(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Na=n,null}function Mh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ct()){case st:return 1;case Mt:return 4;case wt:case dt:return 16;case Nt:return 536870912;default:return 16}default:return 16}}var vr=null,Nc=null,Ia=null;function Eh(){if(Ia)return Ia;var n,i=Nc,a=i.length,c,h="value"in vr?vr.value:vr.textContent,v=h.length;for(n=0;n<a&&i[n]===h[n];n++);var b=a-n;for(c=1;c<=b&&i[a-c]===h[v-c];c++);return Ia=h.slice(n,1<c?1-c:void 0)}function Da(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ua(){return!0}function wh(){return!1}function Kn(n){function i(a,c,h,v,b){this._reactName=a,this._targetInst=h,this.type=c,this.nativeEvent=v,this.target=b,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(v):v[k]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Ua:wh,this.isPropagationStopped=wh,this}return ue(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ua)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ua)},persist:function(){},isPersistent:Ua}),i}var Ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ic=Kn(Ms),Po=ue({},Ms,{view:0,detail:0}),mv=Kn(Po),Dc,Uc,Lo,Fa=ue({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Oc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Lo&&(Lo&&n.type==="mousemove"?(Dc=n.screenX-Lo.screenX,Uc=n.screenY-Lo.screenY):Uc=Dc=0,Lo=n),Dc)},movementY:function(n){return"movementY"in n?n.movementY:Uc}}),Th=Kn(Fa),gv=ue({},Fa,{dataTransfer:0}),vv=Kn(gv),_v=ue({},Po,{relatedTarget:0}),Fc=Kn(_v),xv=ue({},Ms,{animationName:0,elapsedTime:0,pseudoElement:0}),yv=Kn(xv),Sv=ue({},Ms,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Mv=Kn(Sv),Ev=ue({},Ms,{data:0}),Ah=Kn(Ev),wv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Av={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Cv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Av[n])?!!i[n]:!1}function Oc(){return Cv}var bv=ue({},Po,{key:function(n){if(n.key){var i=wv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Da(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Tv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Oc,charCode:function(n){return n.type==="keypress"?Da(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Da(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Rv=Kn(bv),Pv=ue({},Fa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ch=Kn(Pv),Lv=ue({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Oc}),Nv=Kn(Lv),Iv=ue({},Ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),Dv=Kn(Iv),Uv=ue({},Fa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Fv=Kn(Uv),Ov=[9,13,27,32],kc=d&&"CompositionEvent"in window,No=null;d&&"documentMode"in document&&(No=document.documentMode);var kv=d&&"TextEvent"in window&&!No,bh=d&&(!kc||No&&8<No&&11>=No),Rh=" ",Ph=!1;function Lh(n,i){switch(n){case"keyup":return Ov.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Es=!1;function zv(n,i){switch(n){case"compositionend":return Nh(i);case"keypress":return i.which!==32?null:(Ph=!0,Rh);case"textInput":return n=i.data,n===Rh&&Ph?null:n;default:return null}}function Bv(n,i){if(Es)return n==="compositionend"||!kc&&Lh(n,i)?(n=Eh(),Ia=Nc=vr=null,Es=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return bh&&i.locale!=="ko"?null:i.data;default:return null}}var Vv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ih(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Vv[n.type]:i==="textarea"}function Dh(n,i,a,c){ee(c),i=Va(i,"onChange"),0<i.length&&(a=new Ic("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Io=null,Do=null;function Hv(n){Jh(n,0)}function Oa(n){var i=bs(n);if(se(i))return n}function Gv(n,i){if(n==="change")return i}var Uh=!1;if(d){var zc;if(d){var Bc="oninput"in document;if(!Bc){var Fh=document.createElement("div");Fh.setAttribute("oninput","return;"),Bc=typeof Fh.oninput=="function"}zc=Bc}else zc=!1;Uh=zc&&(!document.documentMode||9<document.documentMode)}function Oh(){Io&&(Io.detachEvent("onpropertychange",kh),Do=Io=null)}function kh(n){if(n.propertyName==="value"&&Oa(Do)){var i=[];Dh(i,Do,n,H(n)),_t(Hv,i)}}function Wv(n,i,a){n==="focusin"?(Oh(),Io=i,Do=a,Io.attachEvent("onpropertychange",kh)):n==="focusout"&&Oh()}function jv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Oa(Do)}function Xv(n,i){if(n==="click")return Oa(i)}function qv(n,i){if(n==="input"||n==="change")return Oa(i)}function Yv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var yi=typeof Object.is=="function"?Object.is:Yv;function Uo(n,i){if(yi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var h=a[c];if(!f.call(i,h)||!yi(n[h],i[h]))return!1}return!0}function zh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Bh(n,i){var a=zh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=zh(a)}}function Vh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Vh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Hh(){for(var n=window,i=Me();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Me(n.document)}return i}function Vc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function $v(n){var i=Hh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Vh(a.ownerDocument.documentElement,a)){if(c!==null&&Vc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=a.textContent.length,v=Math.min(c.start,h);c=c.end===void 0?v:Math.min(c.end,h),!n.extend&&v>c&&(h=c,c=v,v=h),h=Bh(a,v);var b=Bh(a,c);h&&b&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Zv=d&&"documentMode"in document&&11>=document.documentMode,ws=null,Hc=null,Fo=null,Gc=!1;function Gh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Gc||ws==null||ws!==Me(c)||(c=ws,"selectionStart"in c&&Vc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Fo&&Uo(Fo,c)||(Fo=c,c=Va(Hc,"onSelect"),0<c.length&&(i=new Ic("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ws)))}function ka(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ts={animationend:ka("Animation","AnimationEnd"),animationiteration:ka("Animation","AnimationIteration"),animationstart:ka("Animation","AnimationStart"),transitionend:ka("Transition","TransitionEnd")},Wc={},Wh={};d&&(Wh=document.createElement("div").style,"AnimationEvent"in window||(delete Ts.animationend.animation,delete Ts.animationiteration.animation,delete Ts.animationstart.animation),"TransitionEvent"in window||delete Ts.transitionend.transition);function za(n){if(Wc[n])return Wc[n];if(!Ts[n])return n;var i=Ts[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Wh)return Wc[n]=i[a];return n}var jh=za("animationend"),Xh=za("animationiteration"),qh=za("animationstart"),Yh=za("transitionend"),$h=new Map,Zh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _r(n,i){$h.set(n,i),l(i,[n])}for(var jc=0;jc<Zh.length;jc++){var Xc=Zh[jc],Kv=Xc.toLowerCase(),Jv=Xc[0].toUpperCase()+Xc.slice(1);_r(Kv,"on"+Jv)}_r(jh,"onAnimationEnd"),_r(Xh,"onAnimationIteration"),_r(qh,"onAnimationStart"),_r("dblclick","onDoubleClick"),_r("focusin","onFocus"),_r("focusout","onBlur"),_r(Yh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Oo));function Kh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Wr(c,i,void 0,n),n.currentTarget=null}function Jh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],h=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var b=c.length-1;0<=b;b--){var k=c[b],W=k.instance,de=k.currentTarget;if(k=k.listener,W!==v&&h.isPropagationStopped())break e;Kh(h,k,de),v=W}else for(b=0;b<c.length;b++){if(k=c[b],W=k.instance,de=k.currentTarget,k=k.listener,W!==v&&h.isPropagationStopped())break e;Kh(h,k,de),v=W}}}if(Sn)throw n=vi,Sn=!1,vi=null,n}function jt(n,i){var a=i[eu];a===void 0&&(a=i[eu]=new Set);var c=n+"__bubble";a.has(c)||(Qh(i,n,2,!1),a.add(c))}function qc(n,i,a){var c=0;i&&(c|=4),Qh(a,n,c,i)}var Ba="_reactListening"+Math.random().toString(36).slice(2);function ko(n){if(!n[Ba]){n[Ba]=!0,r.forEach(function(a){a!=="selectionchange"&&(Qv.has(a)||qc(a,!1,n),qc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ba]||(i[Ba]=!0,qc("selectionchange",!1,i))}}function Qh(n,i,a,c){switch(Mh(i)){case 1:var h=hv;break;case 4:h=pv;break;default:h=Pc}a=h.bind(null,i,a,n),h=void 0,!rn||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,a,{capture:!0,passive:h}):n.addEventListener(i,a,!0):h!==void 0?n.addEventListener(i,a,{passive:h}):n.addEventListener(i,a,!1)}function Yc(n,i,a,c,h){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var k=c.stateNode.containerInfo;if(k===h||k.nodeType===8&&k.parentNode===h)break;if(b===4)for(b=c.return;b!==null;){var W=b.tag;if((W===3||W===4)&&(W=b.stateNode.containerInfo,W===h||W.nodeType===8&&W.parentNode===h))return;b=b.return}for(;k!==null;){if(b=Xr(k),b===null)return;if(W=b.tag,W===5||W===6){c=v=b;continue e}k=k.parentNode}}c=c.return}_t(function(){var de=v,be=H(a),Ne=[];e:{var we=$h.get(n);if(we!==void 0){var et=Ic,at=n;switch(n){case"keypress":if(Da(a)===0)break e;case"keydown":case"keyup":et=Rv;break;case"focusin":at="focus",et=Fc;break;case"focusout":at="blur",et=Fc;break;case"beforeblur":case"afterblur":et=Fc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=vv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=Nv;break;case jh:case Xh:case qh:et=yv;break;case Yh:et=Dv;break;case"scroll":et=mv;break;case"wheel":et=Fv;break;case"copy":case"cut":case"paste":et=Mv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Ch}var lt=(i&4)!==0,nn=!lt&&n==="scroll",te=lt?we!==null?we+"Capture":null:we;lt=[];for(var q=de,oe;q!==null;){oe=q;var ze=oe.stateNode;if(oe.tag===5&&ze!==null&&(oe=ze,te!==null&&(ze=Lt(q,te),ze!=null&&lt.push(zo(q,ze,oe)))),nn)break;q=q.return}0<lt.length&&(we=new et(we,at,null,a,be),Ne.push({event:we,listeners:lt}))}}if((i&7)===0){e:{if(we=n==="mouseover"||n==="pointerover",et=n==="mouseout"||n==="pointerout",we&&a!==Te&&(at=a.relatedTarget||a.fromElement)&&(Xr(at)||at[Yi]))break e;if((et||we)&&(we=be.window===be?be:(we=be.ownerDocument)?we.defaultView||we.parentWindow:window,et?(at=a.relatedTarget||a.toElement,et=de,at=at?Xr(at):null,at!==null&&(nn=Zn(at),at!==nn||at.tag!==5&&at.tag!==6)&&(at=null)):(et=null,at=de),et!==at)){if(lt=Th,ze="onMouseLeave",te="onMouseEnter",q="mouse",(n==="pointerout"||n==="pointerover")&&(lt=Ch,ze="onPointerLeave",te="onPointerEnter",q="pointer"),nn=et==null?we:bs(et),oe=at==null?we:bs(at),we=new lt(ze,q+"leave",et,a,be),we.target=nn,we.relatedTarget=oe,ze=null,Xr(be)===de&&(lt=new lt(te,q+"enter",at,a,be),lt.target=oe,lt.relatedTarget=nn,ze=lt),nn=ze,et&&at)t:{for(lt=et,te=at,q=0,oe=lt;oe;oe=As(oe))q++;for(oe=0,ze=te;ze;ze=As(ze))oe++;for(;0<q-oe;)lt=As(lt),q--;for(;0<oe-q;)te=As(te),oe--;for(;q--;){if(lt===te||te!==null&&lt===te.alternate)break t;lt=As(lt),te=As(te)}lt=null}else lt=null;et!==null&&ep(Ne,we,et,lt,!1),at!==null&&nn!==null&&ep(Ne,nn,at,lt,!0)}}e:{if(we=de?bs(de):window,et=we.nodeName&&we.nodeName.toLowerCase(),et==="select"||et==="input"&&we.type==="file")var ft=Gv;else if(Ih(we))if(Uh)ft=qv;else{ft=jv;var gt=Wv}else(et=we.nodeName)&&et.toLowerCase()==="input"&&(we.type==="checkbox"||we.type==="radio")&&(ft=Xv);if(ft&&(ft=ft(n,de))){Dh(Ne,ft,a,be);break e}gt&&gt(n,we,de),n==="focusout"&&(gt=we._wrapperState)&&gt.controlled&&we.type==="number"&&ht(we,"number",we.value)}switch(gt=de?bs(de):window,n){case"focusin":(Ih(gt)||gt.contentEditable==="true")&&(ws=gt,Hc=de,Fo=null);break;case"focusout":Fo=Hc=ws=null;break;case"mousedown":Gc=!0;break;case"contextmenu":case"mouseup":case"dragend":Gc=!1,Gh(Ne,a,be);break;case"selectionchange":if(Zv)break;case"keydown":case"keyup":Gh(Ne,a,be)}var vt;if(kc)e:{switch(n){case"compositionstart":var Et="onCompositionStart";break e;case"compositionend":Et="onCompositionEnd";break e;case"compositionupdate":Et="onCompositionUpdate";break e}Et=void 0}else Es?Lh(n,a)&&(Et="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(Et="onCompositionStart");Et&&(bh&&a.locale!=="ko"&&(Es||Et!=="onCompositionStart"?Et==="onCompositionEnd"&&Es&&(vt=Eh()):(vr=be,Nc="value"in vr?vr.value:vr.textContent,Es=!0)),gt=Va(de,Et),0<gt.length&&(Et=new Ah(Et,n,null,a,be),Ne.push({event:Et,listeners:gt}),vt?Et.data=vt:(vt=Nh(a),vt!==null&&(Et.data=vt)))),(vt=kv?zv(n,a):Bv(n,a))&&(de=Va(de,"onBeforeInput"),0<de.length&&(be=new Ah("onBeforeInput","beforeinput",null,a,be),Ne.push({event:be,listeners:de}),be.data=vt))}Jh(Ne,i)})}function zo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Va(n,i){for(var a=i+"Capture",c=[];n!==null;){var h=n,v=h.stateNode;h.tag===5&&v!==null&&(h=v,v=Lt(n,a),v!=null&&c.unshift(zo(n,v,h)),v=Lt(n,i),v!=null&&c.push(zo(n,v,h))),n=n.return}return c}function As(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function ep(n,i,a,c,h){for(var v=i._reactName,b=[];a!==null&&a!==c;){var k=a,W=k.alternate,de=k.stateNode;if(W!==null&&W===c)break;k.tag===5&&de!==null&&(k=de,h?(W=Lt(a,v),W!=null&&b.unshift(zo(a,W,k))):h||(W=Lt(a,v),W!=null&&b.push(zo(a,W,k)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var e_=/\r\n?/g,t_=/\u0000|\uFFFD/g;function tp(n){return(typeof n=="string"?n:""+n).replace(e_,`
`).replace(t_,"")}function Ha(n,i,a){if(i=tp(i),tp(n)!==i&&a)throw Error(t(425))}function Ga(){}var $c=null,Zc=null;function Kc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Jc=typeof setTimeout=="function"?setTimeout:void 0,n_=typeof clearTimeout=="function"?clearTimeout:void 0,np=typeof Promise=="function"?Promise:void 0,i_=typeof queueMicrotask=="function"?queueMicrotask:typeof np<"u"?function(n){return np.resolve(null).then(n).catch(r_)}:Jc;function r_(n){setTimeout(function(){throw n})}function Qc(n,i){var a=i,c=0;do{var h=a.nextSibling;if(n.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(c===0){n.removeChild(h),Ro(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=h}while(a);Ro(i)}function xr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function ip(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Cs=Math.random().toString(36).slice(2),Di="__reactFiber$"+Cs,Bo="__reactProps$"+Cs,Yi="__reactContainer$"+Cs,eu="__reactEvents$"+Cs,s_="__reactListeners$"+Cs,o_="__reactHandles$"+Cs;function Xr(n){var i=n[Di];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Yi]||a[Di]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=ip(n);n!==null;){if(a=n[Di])return a;n=ip(n)}return i}n=a,a=n.parentNode}return null}function Vo(n){return n=n[Di]||n[Yi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Wa(n){return n[Bo]||null}var tu=[],Rs=-1;function yr(n){return{current:n}}function Xt(n){0>Rs||(n.current=tu[Rs],tu[Rs]=null,Rs--)}function Wt(n,i){Rs++,tu[Rs]=n.current,n.current=i}var Sr={},Cn=yr(Sr),Hn=yr(!1),qr=Sr;function Ps(n,i){var a=n.type.contextTypes;if(!a)return Sr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},v;for(v in a)h[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function Gn(n){return n=n.childContextTypes,n!=null}function ja(){Xt(Hn),Xt(Cn)}function rp(n,i,a){if(Cn.current!==Sr)throw Error(t(168));Wt(Cn,i),Wt(Hn,a)}function sp(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,Se(n)||"Unknown",h));return ue({},a,c)}function Xa(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Sr,qr=Cn.current,Wt(Cn,n),Wt(Hn,Hn.current),!0}function op(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=sp(n,i,qr),c.__reactInternalMemoizedMergedChildContext=n,Xt(Hn),Xt(Cn),Wt(Cn,n)):Xt(Hn),Wt(Hn,a)}var $i=null,qa=!1,nu=!1;function ap(n){$i===null?$i=[n]:$i.push(n)}function a_(n){qa=!0,ap(n)}function Mr(){if(!nu&&$i!==null){nu=!0;var n=0,i=Bt;try{var a=$i;for(Bt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}$i=null,qa=!1}catch(h){throw $i!==null&&($i=$i.slice(n+1)),ae(st,Mr),h}finally{Bt=i,nu=!1}}return null}var Ls=[],Ns=0,Ya=null,$a=0,si=[],oi=0,Yr=null,Zi=1,Ki="";function $r(n,i){Ls[Ns++]=$a,Ls[Ns++]=Ya,Ya=n,$a=i}function lp(n,i,a){si[oi++]=Zi,si[oi++]=Ki,si[oi++]=Yr,Yr=n;var c=Zi;n=Ki;var h=32-Tt(c)-1;c&=~(1<<h),a+=1;var v=32-Tt(i)+h;if(30<v){var b=h-h%5;v=(c&(1<<b)-1).toString(32),c>>=b,h-=b,Zi=1<<32-Tt(i)+h|a<<h|c,Ki=v+n}else Zi=1<<v|a<<h|c,Ki=n}function iu(n){n.return!==null&&($r(n,1),lp(n,1,0))}function ru(n){for(;n===Ya;)Ya=Ls[--Ns],Ls[Ns]=null,$a=Ls[--Ns],Ls[Ns]=null;for(;n===Yr;)Yr=si[--oi],si[oi]=null,Ki=si[--oi],si[oi]=null,Zi=si[--oi],si[oi]=null}var Jn=null,Qn=null,Yt=!1,Si=null;function cp(n,i){var a=ui(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function up(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Jn=n,Qn=xr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Jn=n,Qn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Yr!==null?{id:Zi,overflow:Ki}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ui(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Jn=n,Qn=null,!0):!1;default:return!1}}function su(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ou(n){if(Yt){var i=Qn;if(i){var a=i;if(!up(n,i)){if(su(n))throw Error(t(418));i=xr(a.nextSibling);var c=Jn;i&&up(n,i)?cp(c,a):(n.flags=n.flags&-4097|2,Yt=!1,Jn=n)}}else{if(su(n))throw Error(t(418));n.flags=n.flags&-4097|2,Yt=!1,Jn=n}}}function dp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Jn=n}function Za(n){if(n!==Jn)return!1;if(!Yt)return dp(n),Yt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Kc(n.type,n.memoizedProps)),i&&(i=Qn)){if(su(n))throw fp(),Error(t(418));for(;i;)cp(n,i),i=xr(i.nextSibling)}if(dp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Qn=xr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Qn=null}}else Qn=Jn?xr(n.stateNode.nextSibling):null;return!0}function fp(){for(var n=Qn;n;)n=xr(n.nextSibling)}function Is(){Qn=Jn=null,Yt=!1}function au(n){Si===null?Si=[n]:Si.push(n)}var l_=T.ReactCurrentBatchConfig;function Ho(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var h=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(b){var k=h.refs;b===null?delete k[v]:k[v]=b},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Ka(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function hp(n){var i=n._init;return i(n._payload)}function pp(n){function i(te,q){if(n){var oe=te.deletions;oe===null?(te.deletions=[q],te.flags|=16):oe.push(q)}}function a(te,q){if(!n)return null;for(;q!==null;)i(te,q),q=q.sibling;return null}function c(te,q){for(te=new Map;q!==null;)q.key!==null?te.set(q.key,q):te.set(q.index,q),q=q.sibling;return te}function h(te,q){return te=Pr(te,q),te.index=0,te.sibling=null,te}function v(te,q,oe){return te.index=oe,n?(oe=te.alternate,oe!==null?(oe=oe.index,oe<q?(te.flags|=2,q):oe):(te.flags|=2,q)):(te.flags|=1048576,q)}function b(te){return n&&te.alternate===null&&(te.flags|=2),te}function k(te,q,oe,ze){return q===null||q.tag!==6?(q=Ju(oe,te.mode,ze),q.return=te,q):(q=h(q,oe),q.return=te,q)}function W(te,q,oe,ze){var ft=oe.type;return ft===F?be(te,q,oe.props.children,ze,oe.key):q!==null&&(q.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===Z&&hp(ft)===q.type)?(ze=h(q,oe.props),ze.ref=Ho(te,q,oe),ze.return=te,ze):(ze=Sl(oe.type,oe.key,oe.props,null,te.mode,ze),ze.ref=Ho(te,q,oe),ze.return=te,ze)}function de(te,q,oe,ze){return q===null||q.tag!==4||q.stateNode.containerInfo!==oe.containerInfo||q.stateNode.implementation!==oe.implementation?(q=Qu(oe,te.mode,ze),q.return=te,q):(q=h(q,oe.children||[]),q.return=te,q)}function be(te,q,oe,ze,ft){return q===null||q.tag!==7?(q=is(oe,te.mode,ze,ft),q.return=te,q):(q=h(q,oe),q.return=te,q)}function Ne(te,q,oe){if(typeof q=="string"&&q!==""||typeof q=="number")return q=Ju(""+q,te.mode,oe),q.return=te,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case j:return oe=Sl(q.type,q.key,q.props,null,te.mode,oe),oe.ref=Ho(te,null,q),oe.return=te,oe;case U:return q=Qu(q,te.mode,oe),q.return=te,q;case Z:var ze=q._init;return Ne(te,ze(q._payload),oe)}if(qe(q)||pe(q))return q=is(q,te.mode,oe,null),q.return=te,q;Ka(te,q)}return null}function we(te,q,oe,ze){var ft=q!==null?q.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return ft!==null?null:k(te,q,""+oe,ze);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case j:return oe.key===ft?W(te,q,oe,ze):null;case U:return oe.key===ft?de(te,q,oe,ze):null;case Z:return ft=oe._init,we(te,q,ft(oe._payload),ze)}if(qe(oe)||pe(oe))return ft!==null?null:be(te,q,oe,ze,null);Ka(te,oe)}return null}function et(te,q,oe,ze,ft){if(typeof ze=="string"&&ze!==""||typeof ze=="number")return te=te.get(oe)||null,k(q,te,""+ze,ft);if(typeof ze=="object"&&ze!==null){switch(ze.$$typeof){case j:return te=te.get(ze.key===null?oe:ze.key)||null,W(q,te,ze,ft);case U:return te=te.get(ze.key===null?oe:ze.key)||null,de(q,te,ze,ft);case Z:var gt=ze._init;return et(te,q,oe,gt(ze._payload),ft)}if(qe(ze)||pe(ze))return te=te.get(oe)||null,be(q,te,ze,ft,null);Ka(q,ze)}return null}function at(te,q,oe,ze){for(var ft=null,gt=null,vt=q,Et=q=0,_n=null;vt!==null&&Et<oe.length;Et++){vt.index>Et?(_n=vt,vt=null):_n=vt.sibling;var Ot=we(te,vt,oe[Et],ze);if(Ot===null){vt===null&&(vt=_n);break}n&&vt&&Ot.alternate===null&&i(te,vt),q=v(Ot,q,Et),gt===null?ft=Ot:gt.sibling=Ot,gt=Ot,vt=_n}if(Et===oe.length)return a(te,vt),Yt&&$r(te,Et),ft;if(vt===null){for(;Et<oe.length;Et++)vt=Ne(te,oe[Et],ze),vt!==null&&(q=v(vt,q,Et),gt===null?ft=vt:gt.sibling=vt,gt=vt);return Yt&&$r(te,Et),ft}for(vt=c(te,vt);Et<oe.length;Et++)_n=et(vt,te,Et,oe[Et],ze),_n!==null&&(n&&_n.alternate!==null&&vt.delete(_n.key===null?Et:_n.key),q=v(_n,q,Et),gt===null?ft=_n:gt.sibling=_n,gt=_n);return n&&vt.forEach(function(Lr){return i(te,Lr)}),Yt&&$r(te,Et),ft}function lt(te,q,oe,ze){var ft=pe(oe);if(typeof ft!="function")throw Error(t(150));if(oe=ft.call(oe),oe==null)throw Error(t(151));for(var gt=ft=null,vt=q,Et=q=0,_n=null,Ot=oe.next();vt!==null&&!Ot.done;Et++,Ot=oe.next()){vt.index>Et?(_n=vt,vt=null):_n=vt.sibling;var Lr=we(te,vt,Ot.value,ze);if(Lr===null){vt===null&&(vt=_n);break}n&&vt&&Lr.alternate===null&&i(te,vt),q=v(Lr,q,Et),gt===null?ft=Lr:gt.sibling=Lr,gt=Lr,vt=_n}if(Ot.done)return a(te,vt),Yt&&$r(te,Et),ft;if(vt===null){for(;!Ot.done;Et++,Ot=oe.next())Ot=Ne(te,Ot.value,ze),Ot!==null&&(q=v(Ot,q,Et),gt===null?ft=Ot:gt.sibling=Ot,gt=Ot);return Yt&&$r(te,Et),ft}for(vt=c(te,vt);!Ot.done;Et++,Ot=oe.next())Ot=et(vt,te,Et,Ot.value,ze),Ot!==null&&(n&&Ot.alternate!==null&&vt.delete(Ot.key===null?Et:Ot.key),q=v(Ot,q,Et),gt===null?ft=Ot:gt.sibling=Ot,gt=Ot);return n&&vt.forEach(function(V_){return i(te,V_)}),Yt&&$r(te,Et),ft}function nn(te,q,oe,ze){if(typeof oe=="object"&&oe!==null&&oe.type===F&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case j:e:{for(var ft=oe.key,gt=q;gt!==null;){if(gt.key===ft){if(ft=oe.type,ft===F){if(gt.tag===7){a(te,gt.sibling),q=h(gt,oe.props.children),q.return=te,te=q;break e}}else if(gt.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===Z&&hp(ft)===gt.type){a(te,gt.sibling),q=h(gt,oe.props),q.ref=Ho(te,gt,oe),q.return=te,te=q;break e}a(te,gt);break}else i(te,gt);gt=gt.sibling}oe.type===F?(q=is(oe.props.children,te.mode,ze,oe.key),q.return=te,te=q):(ze=Sl(oe.type,oe.key,oe.props,null,te.mode,ze),ze.ref=Ho(te,q,oe),ze.return=te,te=ze)}return b(te);case U:e:{for(gt=oe.key;q!==null;){if(q.key===gt)if(q.tag===4&&q.stateNode.containerInfo===oe.containerInfo&&q.stateNode.implementation===oe.implementation){a(te,q.sibling),q=h(q,oe.children||[]),q.return=te,te=q;break e}else{a(te,q);break}else i(te,q);q=q.sibling}q=Qu(oe,te.mode,ze),q.return=te,te=q}return b(te);case Z:return gt=oe._init,nn(te,q,gt(oe._payload),ze)}if(qe(oe))return at(te,q,oe,ze);if(pe(oe))return lt(te,q,oe,ze);Ka(te,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,q!==null&&q.tag===6?(a(te,q.sibling),q=h(q,oe),q.return=te,te=q):(a(te,q),q=Ju(oe,te.mode,ze),q.return=te,te=q),b(te)):a(te,q)}return nn}var Ds=pp(!0),mp=pp(!1),Ja=yr(null),Qa=null,Us=null,lu=null;function cu(){lu=Us=Qa=null}function uu(n){var i=Ja.current;Xt(Ja),n._currentValue=i}function du(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Fs(n,i){Qa=n,lu=Us=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Wn=!0),n.firstContext=null)}function ai(n){var i=n._currentValue;if(lu!==n)if(n={context:n,memoizedValue:i,next:null},Us===null){if(Qa===null)throw Error(t(308));Us=n,Qa.dependencies={lanes:0,firstContext:n}}else Us=Us.next=n;return i}var Zr=null;function fu(n){Zr===null?Zr=[n]:Zr.push(n)}function gp(n,i,a,c){var h=i.interleaved;return h===null?(a.next=a,fu(i)):(a.next=h.next,h.next=a),i.interleaved=a,Ji(n,c)}function Ji(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Er=!1;function hu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Qi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function wr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(It&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Ji(n,a)}return h=c.interleaved,h===null?(i.next=i,fu(c)):(i.next=h.next,h.next=i),c.interleaved=i,Ji(n,a)}function el(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Cc(n,a)}}function _p(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var h=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?h=v=b:v=v.next=b,a=a.next}while(a!==null);v===null?h=v=i:v=v.next=i}else h=v=i;a={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function tl(n,i,a,c){var h=n.updateQueue;Er=!1;var v=h.firstBaseUpdate,b=h.lastBaseUpdate,k=h.shared.pending;if(k!==null){h.shared.pending=null;var W=k,de=W.next;W.next=null,b===null?v=de:b.next=de,b=W;var be=n.alternate;be!==null&&(be=be.updateQueue,k=be.lastBaseUpdate,k!==b&&(k===null?be.firstBaseUpdate=de:k.next=de,be.lastBaseUpdate=W))}if(v!==null){var Ne=h.baseState;b=0,be=de=W=null,k=v;do{var we=k.lane,et=k.eventTime;if((c&we)===we){be!==null&&(be=be.next={eventTime:et,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var at=n,lt=k;switch(we=i,et=a,lt.tag){case 1:if(at=lt.payload,typeof at=="function"){Ne=at.call(et,Ne,we);break e}Ne=at;break e;case 3:at.flags=at.flags&-65537|128;case 0:if(at=lt.payload,we=typeof at=="function"?at.call(et,Ne,we):at,we==null)break e;Ne=ue({},Ne,we);break e;case 2:Er=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,we=h.effects,we===null?h.effects=[k]:we.push(k))}else et={eventTime:et,lane:we,tag:k.tag,payload:k.payload,callback:k.callback,next:null},be===null?(de=be=et,W=Ne):be=be.next=et,b|=we;if(k=k.next,k===null){if(k=h.shared.pending,k===null)break;we=k,k=we.next,we.next=null,h.lastBaseUpdate=we,h.shared.pending=null}}while(!0);if(be===null&&(W=Ne),h.baseState=W,h.firstBaseUpdate=de,h.lastBaseUpdate=be,i=h.shared.interleaved,i!==null){h=i;do b|=h.lane,h=h.next;while(h!==i)}else v===null&&(h.shared.lanes=0);Qr|=b,n.lanes=b,n.memoizedState=Ne}}function xp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=a,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var Go={},Ui=yr(Go),Wo=yr(Go),jo=yr(Go);function Kr(n){if(n===Go)throw Error(t(174));return n}function pu(n,i){switch(Wt(jo,i),Wt(Wo,n),Wt(Ui,Go),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:tt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=tt(i,n)}Xt(Ui),Wt(Ui,i)}function Os(){Xt(Ui),Xt(Wo),Xt(jo)}function yp(n){Kr(jo.current);var i=Kr(Ui.current),a=tt(i,n.type);i!==a&&(Wt(Wo,n),Wt(Ui,a))}function mu(n){Wo.current===n&&(Xt(Ui),Xt(Wo))}var Kt=yr(0);function nl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var gu=[];function vu(){for(var n=0;n<gu.length;n++)gu[n]._workInProgressVersionPrimary=null;gu.length=0}var il=T.ReactCurrentDispatcher,_u=T.ReactCurrentBatchConfig,Jr=0,Jt=null,un=null,gn=null,rl=!1,Xo=!1,qo=0,c_=0;function bn(){throw Error(t(321))}function xu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!yi(n[a],i[a]))return!1;return!0}function yu(n,i,a,c,h,v){if(Jr=v,Jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,il.current=n===null||n.memoizedState===null?h_:p_,n=a(c,h),Xo){v=0;do{if(Xo=!1,qo=0,25<=v)throw Error(t(301));v+=1,gn=un=null,i.updateQueue=null,il.current=m_,n=a(c,h)}while(Xo)}if(il.current=al,i=un!==null&&un.next!==null,Jr=0,gn=un=Jt=null,rl=!1,i)throw Error(t(300));return n}function Su(){var n=qo!==0;return qo=0,n}function Fi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Jt.memoizedState=gn=n:gn=gn.next=n,gn}function li(){if(un===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var i=gn===null?Jt.memoizedState:gn.next;if(i!==null)gn=i,un=n;else{if(n===null)throw Error(t(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},gn===null?Jt.memoizedState=gn=n:gn=gn.next=n}return gn}function Yo(n,i){return typeof i=="function"?i(n):i}function Mu(n){var i=li(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=un,h=c.baseQueue,v=a.pending;if(v!==null){if(h!==null){var b=h.next;h.next=v.next,v.next=b}c.baseQueue=h=v,a.pending=null}if(h!==null){v=h.next,c=c.baseState;var k=b=null,W=null,de=v;do{var be=de.lane;if((Jr&be)===be)W!==null&&(W=W.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),c=de.hasEagerState?de.eagerState:n(c,de.action);else{var Ne={lane:be,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};W===null?(k=W=Ne,b=c):W=W.next=Ne,Jt.lanes|=be,Qr|=be}de=de.next}while(de!==null&&de!==v);W===null?b=c:W.next=k,yi(c,i.memoizedState)||(Wn=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=W,a.lastRenderedState=c}if(n=a.interleaved,n!==null){h=n;do v=h.lane,Jt.lanes|=v,Qr|=v,h=h.next;while(h!==n)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Eu(n){var i=li(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,h=a.pending,v=i.memoizedState;if(h!==null){a.pending=null;var b=h=h.next;do v=n(v,b.action),b=b.next;while(b!==h);yi(v,i.memoizedState)||(Wn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),a.lastRenderedState=v}return[v,c]}function Sp(){}function Mp(n,i){var a=Jt,c=li(),h=i(),v=!yi(c.memoizedState,h);if(v&&(c.memoizedState=h,Wn=!0),c=c.queue,wu(Tp.bind(null,a,c,n),[n]),c.getSnapshot!==i||v||gn!==null&&gn.memoizedState.tag&1){if(a.flags|=2048,$o(9,wp.bind(null,a,c,h,i),void 0,null),vn===null)throw Error(t(349));(Jr&30)!==0||Ep(a,i,h)}return h}function Ep(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function wp(n,i,a,c){i.value=a,i.getSnapshot=c,Ap(i)&&Cp(n)}function Tp(n,i,a){return a(function(){Ap(i)&&Cp(n)})}function Ap(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!yi(n,a)}catch{return!0}}function Cp(n){var i=Ji(n,1);i!==null&&Ti(i,n,1,-1)}function bp(n){var i=Fi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Yo,lastRenderedState:n},i.queue=n,n=n.dispatch=f_.bind(null,Jt,n),[i.memoizedState,n]}function $o(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Rp(){return li().memoizedState}function sl(n,i,a,c){var h=Fi();Jt.flags|=n,h.memoizedState=$o(1|i,a,void 0,c===void 0?null:c)}function ol(n,i,a,c){var h=li();c=c===void 0?null:c;var v=void 0;if(un!==null){var b=un.memoizedState;if(v=b.destroy,c!==null&&xu(c,b.deps)){h.memoizedState=$o(i,a,v,c);return}}Jt.flags|=n,h.memoizedState=$o(1|i,a,v,c)}function Pp(n,i){return sl(8390656,8,n,i)}function wu(n,i){return ol(2048,8,n,i)}function Lp(n,i){return ol(4,2,n,i)}function Np(n,i){return ol(4,4,n,i)}function Ip(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Dp(n,i,a){return a=a!=null?a.concat([n]):null,ol(4,4,Ip.bind(null,i,n),a)}function Tu(){}function Up(n,i){var a=li();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&xu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Fp(n,i){var a=li();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&xu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Op(n,i,a){return(Jr&21)===0?(n.baseState&&(n.baseState=!1,Wn=!0),n.memoizedState=a):(yi(a,i)||(a=Dn(),Jt.lanes|=a,Qr|=a,n.baseState=!0),i)}function u_(n,i){var a=Bt;Bt=a!==0&&4>a?a:4,n(!0);var c=_u.transition;_u.transition={};try{n(!1),i()}finally{Bt=a,_u.transition=c}}function kp(){return li().memoizedState}function d_(n,i,a){var c=br(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},zp(n))Bp(i,a);else if(a=gp(n,i,a,c),a!==null){var h=Fn();Ti(a,n,c,h),Vp(a,i,c)}}function f_(n,i,a){var c=br(n),h={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(zp(n))Bp(i,h);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var b=i.lastRenderedState,k=v(b,a);if(h.hasEagerState=!0,h.eagerState=k,yi(k,b)){var W=i.interleaved;W===null?(h.next=h,fu(i)):(h.next=W.next,W.next=h),i.interleaved=h;return}}catch{}finally{}a=gp(n,i,h,c),a!==null&&(h=Fn(),Ti(a,n,c,h),Vp(a,i,c))}}function zp(n){var i=n.alternate;return n===Jt||i!==null&&i===Jt}function Bp(n,i){Xo=rl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Vp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Cc(n,a)}}var al={readContext:ai,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},h_={readContext:ai,useCallback:function(n,i){return Fi().memoizedState=[n,i===void 0?null:i],n},useContext:ai,useEffect:Pp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,sl(4194308,4,Ip.bind(null,i,n),a)},useLayoutEffect:function(n,i){return sl(4194308,4,n,i)},useInsertionEffect:function(n,i){return sl(4,2,n,i)},useMemo:function(n,i){var a=Fi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Fi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=d_.bind(null,Jt,n),[c.memoizedState,n]},useRef:function(n){var i=Fi();return n={current:n},i.memoizedState=n},useState:bp,useDebugValue:Tu,useDeferredValue:function(n){return Fi().memoizedState=n},useTransition:function(){var n=bp(!1),i=n[0];return n=u_.bind(null,n[1]),Fi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Jt,h=Fi();if(Yt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),vn===null)throw Error(t(349));(Jr&30)!==0||Ep(c,i,a)}h.memoizedState=a;var v={value:a,getSnapshot:i};return h.queue=v,Pp(Tp.bind(null,c,v,n),[n]),c.flags|=2048,$o(9,wp.bind(null,c,v,a,i),void 0,null),a},useId:function(){var n=Fi(),i=vn.identifierPrefix;if(Yt){var a=Ki,c=Zi;a=(c&~(1<<32-Tt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=qo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=c_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},p_={readContext:ai,useCallback:Up,useContext:ai,useEffect:wu,useImperativeHandle:Dp,useInsertionEffect:Lp,useLayoutEffect:Np,useMemo:Fp,useReducer:Mu,useRef:Rp,useState:function(){return Mu(Yo)},useDebugValue:Tu,useDeferredValue:function(n){var i=li();return Op(i,un.memoizedState,n)},useTransition:function(){var n=Mu(Yo)[0],i=li().memoizedState;return[n,i]},useMutableSource:Sp,useSyncExternalStore:Mp,useId:kp,unstable_isNewReconciler:!1},m_={readContext:ai,useCallback:Up,useContext:ai,useEffect:wu,useImperativeHandle:Dp,useInsertionEffect:Lp,useLayoutEffect:Np,useMemo:Fp,useReducer:Eu,useRef:Rp,useState:function(){return Eu(Yo)},useDebugValue:Tu,useDeferredValue:function(n){var i=li();return un===null?i.memoizedState=n:Op(i,un.memoizedState,n)},useTransition:function(){var n=Eu(Yo)[0],i=li().memoizedState;return[n,i]},useMutableSource:Sp,useSyncExternalStore:Mp,useId:kp,unstable_isNewReconciler:!1};function Mi(n,i){if(n&&n.defaultProps){i=ue({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Au(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:ue({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var ll={isMounted:function(n){return(n=n._reactInternals)?Zn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Fn(),h=br(n),v=Qi(c,h);v.payload=i,a!=null&&(v.callback=a),i=wr(n,v,h),i!==null&&(Ti(i,n,h,c),el(i,n,h))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Fn(),h=br(n),v=Qi(c,h);v.tag=1,v.payload=i,a!=null&&(v.callback=a),i=wr(n,v,h),i!==null&&(Ti(i,n,h,c),el(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Fn(),c=br(n),h=Qi(a,c);h.tag=2,i!=null&&(h.callback=i),i=wr(n,h,c),i!==null&&(Ti(i,n,c,a),el(i,n,c))}};function Hp(n,i,a,c,h,v,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,b):i.prototype&&i.prototype.isPureReactComponent?!Uo(a,c)||!Uo(h,v):!0}function Gp(n,i,a){var c=!1,h=Sr,v=i.contextType;return typeof v=="object"&&v!==null?v=ai(v):(h=Gn(i)?qr:Cn.current,c=i.contextTypes,v=(c=c!=null)?Ps(n,h):Sr),i=new i(a,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ll,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=v),i}function Wp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&ll.enqueueReplaceState(i,i.state,null)}function Cu(n,i,a,c){var h=n.stateNode;h.props=a,h.state=n.memoizedState,h.refs={},hu(n);var v=i.contextType;typeof v=="object"&&v!==null?h.context=ai(v):(v=Gn(i)?qr:Cn.current,h.context=Ps(n,v)),h.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(Au(n,i,v,a),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&ll.enqueueReplaceState(h,h.state,null),tl(n,a,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function ks(n,i){try{var a="",c=i;do a+=ve(c),c=c.return;while(c);var h=a}catch(v){h=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:h,digest:null}}function bu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Ru(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var g_=typeof WeakMap=="function"?WeakMap:Map;function jp(n,i,a){a=Qi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){ml||(ml=!0,Wu=c),Ru(n,i)},a}function Xp(n,i,a){a=Qi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;a.payload=function(){return c(h)},a.callback=function(){Ru(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){Ru(n,i),typeof c!="function"&&(Ar===null?Ar=new Set([this]):Ar.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function qp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new g_;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(a)||(h.add(a),n=P_.bind(null,n,i,a),i.then(n,n))}function Yp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function $p(n,i,a,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Qi(-1,1),i.tag=2,wr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var v_=T.ReactCurrentOwner,Wn=!1;function Un(n,i,a,c){i.child=n===null?mp(i,null,a,c):Ds(i,n.child,a,c)}function Zp(n,i,a,c,h){a=a.render;var v=i.ref;return Fs(i,h),c=yu(n,i,a,c,v,h),a=Su(),n!==null&&!Wn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,er(n,i,h)):(Yt&&a&&iu(i),i.flags|=1,Un(n,i,c,h),i.child)}function Kp(n,i,a,c,h){if(n===null){var v=a.type;return typeof v=="function"&&!Ku(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=v,Jp(n,i,v,c,h)):(n=Sl(a.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&h)===0){var b=v.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(b,c)&&n.ref===i.ref)return er(n,i,h)}return i.flags|=1,n=Pr(v,c),n.ref=i.ref,n.return=i,i.child=n}function Jp(n,i,a,c,h){if(n!==null){var v=n.memoizedProps;if(Uo(v,c)&&n.ref===i.ref)if(Wn=!1,i.pendingProps=c=v,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Wn=!0);else return i.lanes=n.lanes,er(n,i,h)}return Pu(n,i,a,c,h)}function Qp(n,i,a){var c=i.pendingProps,h=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Wt(Bs,ei),ei|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Wt(Bs,ei),ei|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:a,Wt(Bs,ei),ei|=c}else v!==null?(c=v.baseLanes|a,i.memoizedState=null):c=a,Wt(Bs,ei),ei|=c;return Un(n,i,h,a),i.child}function em(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Pu(n,i,a,c,h){var v=Gn(a)?qr:Cn.current;return v=Ps(i,v),Fs(i,h),a=yu(n,i,a,c,v,h),c=Su(),n!==null&&!Wn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,er(n,i,h)):(Yt&&c&&iu(i),i.flags|=1,Un(n,i,a,h),i.child)}function tm(n,i,a,c,h){if(Gn(a)){var v=!0;Xa(i)}else v=!1;if(Fs(i,h),i.stateNode===null)ul(n,i),Gp(i,a,c),Cu(i,a,c,h),c=!0;else if(n===null){var b=i.stateNode,k=i.memoizedProps;b.props=k;var W=b.context,de=a.contextType;typeof de=="object"&&de!==null?de=ai(de):(de=Gn(a)?qr:Cn.current,de=Ps(i,de));var be=a.getDerivedStateFromProps,Ne=typeof be=="function"||typeof b.getSnapshotBeforeUpdate=="function";Ne||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==c||W!==de)&&Wp(i,b,c,de),Er=!1;var we=i.memoizedState;b.state=we,tl(i,c,b,h),W=i.memoizedState,k!==c||we!==W||Hn.current||Er?(typeof be=="function"&&(Au(i,a,be,c),W=i.memoizedState),(k=Er||Hp(i,a,k,c,we,W,de))?(Ne||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=W),b.props=c,b.state=W,b.context=de,c=k):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,vp(n,i),k=i.memoizedProps,de=i.type===i.elementType?k:Mi(i.type,k),b.props=de,Ne=i.pendingProps,we=b.context,W=a.contextType,typeof W=="object"&&W!==null?W=ai(W):(W=Gn(a)?qr:Cn.current,W=Ps(i,W));var et=a.getDerivedStateFromProps;(be=typeof et=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==Ne||we!==W)&&Wp(i,b,c,W),Er=!1,we=i.memoizedState,b.state=we,tl(i,c,b,h);var at=i.memoizedState;k!==Ne||we!==at||Hn.current||Er?(typeof et=="function"&&(Au(i,a,et,c),at=i.memoizedState),(de=Er||Hp(i,a,de,c,we,at,W)||!1)?(be||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,at,W),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,at,W)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=at),b.props=c,b.state=at,b.context=W,c=de):(typeof b.componentDidUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),c=!1)}return Lu(n,i,a,c,v,h)}function Lu(n,i,a,c,h,v){em(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return h&&op(i,a,!1),er(n,i,v);c=i.stateNode,v_.current=i;var k=b&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=Ds(i,n.child,null,v),i.child=Ds(i,null,k,v)):Un(n,i,k,v),i.memoizedState=c.state,h&&op(i,a,!0),i.child}function nm(n){var i=n.stateNode;i.pendingContext?rp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&rp(n,i.context,!1),pu(n,i.containerInfo)}function im(n,i,a,c,h){return Is(),au(h),i.flags|=256,Un(n,i,a,c),i.child}var Nu={dehydrated:null,treeContext:null,retryLane:0};function Iu(n){return{baseLanes:n,cachePool:null,transitions:null}}function rm(n,i,a){var c=i.pendingProps,h=Kt.current,v=!1,b=(i.flags&128)!==0,k;if((k=b)||(k=n!==null&&n.memoizedState===null?!1:(h&2)!==0),k?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Wt(Kt,h&1),n===null)return ou(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,v?(c=i.mode,v=i.child,b={mode:"hidden",children:b},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=b):v=Ml(b,c,0,null),n=is(n,c,a,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=Iu(a),i.memoizedState=Nu,n):Du(i,b));if(h=n.memoizedState,h!==null&&(k=h.dehydrated,k!==null))return __(n,i,b,c,k,h,a);if(v){v=c.fallback,b=i.mode,h=n.child,k=h.sibling;var W={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=W,i.deletions=null):(c=Pr(h,W),c.subtreeFlags=h.subtreeFlags&14680064),k!==null?v=Pr(k,v):(v=is(v,b,a,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,b=n.child.memoizedState,b=b===null?Iu(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},v.memoizedState=b,v.childLanes=n.childLanes&~a,i.memoizedState=Nu,c}return v=n.child,n=v.sibling,c=Pr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Du(n,i){return i=Ml({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function cl(n,i,a,c){return c!==null&&au(c),Ds(i,n.child,null,a),n=Du(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function __(n,i,a,c,h,v,b){if(a)return i.flags&256?(i.flags&=-257,c=bu(Error(t(422))),cl(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,h=i.mode,c=Ml({mode:"visible",children:c.children},h,0,null),v=is(v,h,b,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&Ds(i,n.child,null,b),i.child.memoizedState=Iu(b),i.memoizedState=Nu,v);if((i.mode&1)===0)return cl(n,i,b,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var k=c.dgst;return c=k,v=Error(t(419)),c=bu(v,c,void 0),cl(n,i,b,c)}if(k=(b&n.childLanes)!==0,Wn||k){if(c=vn,c!==null){switch(b&-b){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|b))!==0?0:h,h!==0&&h!==v.retryLane&&(v.retryLane=h,Ji(n,h),Ti(c,n,h,-1))}return Zu(),c=bu(Error(t(421))),cl(n,i,b,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=L_.bind(null,n),h._reactRetry=i,null):(n=v.treeContext,Qn=xr(h.nextSibling),Jn=i,Yt=!0,Si=null,n!==null&&(si[oi++]=Zi,si[oi++]=Ki,si[oi++]=Yr,Zi=n.id,Ki=n.overflow,Yr=i),i=Du(i,c.children),i.flags|=4096,i)}function sm(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),du(n.return,i,a)}function Uu(n,i,a,c,h){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:h}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=a,v.tailMode=h)}function om(n,i,a){var c=i.pendingProps,h=c.revealOrder,v=c.tail;if(Un(n,i,c.children,a),c=Kt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&sm(n,a,i);else if(n.tag===19)sm(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Wt(Kt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)n=a.alternate,n!==null&&nl(n)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),Uu(i,!1,h,a,v);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&nl(n)===null){i.child=h;break}n=h.sibling,h.sibling=a,a=h,h=n}Uu(i,!0,a,null,v);break;case"together":Uu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ul(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function er(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Qr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Pr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Pr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function x_(n,i,a){switch(i.tag){case 3:nm(i),Is();break;case 5:yp(i);break;case 1:Gn(i.type)&&Xa(i);break;case 4:pu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Wt(Ja,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Wt(Kt,Kt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?rm(n,i,a):(Wt(Kt,Kt.current&1),n=er(n,i,a),n!==null?n.sibling:null);Wt(Kt,Kt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return om(n,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Wt(Kt,Kt.current),c)break;return null;case 22:case 23:return i.lanes=0,Qp(n,i,a)}return er(n,i,a)}var am,Fu,lm,cm;am=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Fu=function(){},lm=function(n,i,a,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,Kr(Ui.current);var v=null;switch(a){case"input":h=O(n,h),c=O(n,c),v=[];break;case"select":h=ue({},h,{value:void 0}),c=ue({},c,{value:void 0}),v=[];break;case"textarea":h=P(n,h),c=P(n,c),v=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ga)}Ue(a,c);var b;a=null;for(de in h)if(!c.hasOwnProperty(de)&&h.hasOwnProperty(de)&&h[de]!=null)if(de==="style"){var k=h[de];for(b in k)k.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(o.hasOwnProperty(de)?v||(v=[]):(v=v||[]).push(de,null));for(de in c){var W=c[de];if(k=h!=null?h[de]:void 0,c.hasOwnProperty(de)&&W!==k&&(W!=null||k!=null))if(de==="style")if(k){for(b in k)!k.hasOwnProperty(b)||W&&W.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in W)W.hasOwnProperty(b)&&k[b]!==W[b]&&(a||(a={}),a[b]=W[b])}else a||(v||(v=[]),v.push(de,a)),a=W;else de==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,k=k?k.__html:void 0,W!=null&&k!==W&&(v=v||[]).push(de,W)):de==="children"?typeof W!="string"&&typeof W!="number"||(v=v||[]).push(de,""+W):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(o.hasOwnProperty(de)?(W!=null&&de==="onScroll"&&jt("scroll",n),v||k===W||(v=[])):(v=v||[]).push(de,W))}a&&(v=v||[]).push("style",a);var de=v;(i.updateQueue=de)&&(i.flags|=4)}},cm=function(n,i,a,c){a!==c&&(i.flags|=4)};function Zo(n,i){if(!Yt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var h=n.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function y_(n,i,a){var c=i.pendingProps;switch(ru(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return Gn(i.type)&&ja(),Rn(i),null;case 3:return c=i.stateNode,Os(),Xt(Hn),Xt(Cn),vu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Za(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Si!==null&&(qu(Si),Si=null))),Fu(n,i),Rn(i),null;case 5:mu(i);var h=Kr(jo.current);if(a=i.type,n!==null&&i.stateNode!=null)lm(n,i,a,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Kr(Ui.current),Za(i)){c=i.stateNode,a=i.type;var v=i.memoizedProps;switch(c[Di]=i,c[Bo]=v,n=(i.mode&1)!==0,a){case"dialog":jt("cancel",c),jt("close",c);break;case"iframe":case"object":case"embed":jt("load",c);break;case"video":case"audio":for(h=0;h<Oo.length;h++)jt(Oo[h],c);break;case"source":jt("error",c);break;case"img":case"image":case"link":jt("error",c),jt("load",c);break;case"details":jt("toggle",c);break;case"input":Qe(c,v),jt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},jt("invalid",c);break;case"textarea":K(c,v),jt("invalid",c)}Ue(a,v),h=null;for(var b in v)if(v.hasOwnProperty(b)){var k=v[b];b==="children"?typeof k=="string"?c.textContent!==k&&(v.suppressHydrationWarning!==!0&&Ha(c.textContent,k,n),h=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(v.suppressHydrationWarning!==!0&&Ha(c.textContent,k,n),h=["children",""+k]):o.hasOwnProperty(b)&&k!=null&&b==="onScroll"&&jt("scroll",c)}switch(a){case"input":St(c),Ie(c,v,!0);break;case"textarea":St(c),xe(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=Ga)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=_e(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(a,{is:c.is}):(n=b.createElement(a),a==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,a),n[Di]=i,n[Bo]=c,am(n,i,!1,!1),i.stateNode=n;e:{switch(b=Ye(a,c),a){case"dialog":jt("cancel",n),jt("close",n),h=c;break;case"iframe":case"object":case"embed":jt("load",n),h=c;break;case"video":case"audio":for(h=0;h<Oo.length;h++)jt(Oo[h],n);h=c;break;case"source":jt("error",n),h=c;break;case"img":case"image":case"link":jt("error",n),jt("load",n),h=c;break;case"details":jt("toggle",n),h=c;break;case"input":Qe(n,c),h=O(n,c),jt("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=ue({},c,{value:void 0}),jt("invalid",n);break;case"textarea":K(n,c),h=P(n,c),jt("invalid",n);break;default:h=c}Ue(a,h),k=h;for(v in k)if(k.hasOwnProperty(v)){var W=k[v];v==="style"?ot(n,W):v==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Ke(n,W)):v==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&yt(n,W):typeof W=="number"&&yt(n,""+W):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?W!=null&&v==="onScroll"&&jt("scroll",n):W!=null&&C(n,v,W,b))}switch(a){case"input":St(n),Ie(n,c,!1);break;case"textarea":St(n),xe(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Fe(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?I(n,!!c.multiple,v,!1):c.defaultValue!=null&&I(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=Ga)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)cm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Kr(jo.current),Kr(Ui.current),Za(i)){if(c=i.stateNode,a=i.memoizedProps,c[Di]=i,(v=c.nodeValue!==a)&&(n=Jn,n!==null))switch(n.tag){case 3:Ha(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ha(c.nodeValue,a,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Di]=i,i.stateNode=c}return Rn(i),null;case 13:if(Xt(Kt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&Qn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)fp(),Is(),i.flags|=98560,v=!1;else if(v=Za(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Di]=i}else Is(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),v=!1}else Si!==null&&(qu(Si),Si=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Kt.current&1)!==0?dn===0&&(dn=3):Zu())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return Os(),Fu(n,i),n===null&&ko(i.stateNode.containerInfo),Rn(i),null;case 10:return uu(i.type._context),Rn(i),null;case 17:return Gn(i.type)&&ja(),Rn(i),null;case 19:if(Xt(Kt),v=i.memoizedState,v===null)return Rn(i),null;if(c=(i.flags&128)!==0,b=v.rendering,b===null)if(c)Zo(v,!1);else{if(dn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=nl(n),b!==null){for(i.flags|=128,Zo(v,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)v=a,n=c,v.flags&=14680066,b=v.alternate,b===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=b.childLanes,v.lanes=b.lanes,v.child=b.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=b.memoizedProps,v.memoizedState=b.memoizedState,v.updateQueue=b.updateQueue,v.type=b.type,n=b.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Wt(Kt,Kt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Ae()>Vs&&(i.flags|=128,c=!0,Zo(v,!1),i.lanes=4194304)}else{if(!c)if(n=nl(b),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Zo(v,!0),v.tail===null&&v.tailMode==="hidden"&&!b.alternate&&!Yt)return Rn(i),null}else 2*Ae()-v.renderingStartTime>Vs&&a!==1073741824&&(i.flags|=128,c=!0,Zo(v,!1),i.lanes=4194304);v.isBackwards?(b.sibling=i.child,i.child=b):(a=v.last,a!==null?a.sibling=b:i.child=b,v.last=b)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Ae(),i.sibling=null,a=Kt.current,Wt(Kt,c?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return $u(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(ei&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function S_(n,i){switch(ru(i),i.tag){case 1:return Gn(i.type)&&ja(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Os(),Xt(Hn),Xt(Cn),vu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return mu(i),null;case 13:if(Xt(Kt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Is()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Xt(Kt),null;case 4:return Os(),null;case 10:return uu(i.type._context),null;case 22:case 23:return $u(),null;case 24:return null;default:return null}}var dl=!1,Pn=!1,M_=typeof WeakSet=="function"?WeakSet:Set,it=null;function zs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){en(n,i,c)}else a.current=null}function Ou(n,i,a){try{a()}catch(c){en(n,i,c)}}var um=!1;function E_(n,i){if($c=La,n=Hh(),Vc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var h=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var b=0,k=-1,W=-1,de=0,be=0,Ne=n,we=null;t:for(;;){for(var et;Ne!==a||h!==0&&Ne.nodeType!==3||(k=b+h),Ne!==v||c!==0&&Ne.nodeType!==3||(W=b+c),Ne.nodeType===3&&(b+=Ne.nodeValue.length),(et=Ne.firstChild)!==null;)we=Ne,Ne=et;for(;;){if(Ne===n)break t;if(we===a&&++de===h&&(k=b),we===v&&++be===c&&(W=b),(et=Ne.nextSibling)!==null)break;Ne=we,we=Ne.parentNode}Ne=et}a=k===-1||W===-1?null:{start:k,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(Zc={focusedElem:n,selectionRange:a},La=!1,it=i;it!==null;)if(i=it,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,it=n;else for(;it!==null;){i=it;try{var at=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(at!==null){var lt=at.memoizedProps,nn=at.memoizedState,te=i.stateNode,q=te.getSnapshotBeforeUpdate(i.elementType===i.type?lt:Mi(i.type,lt),nn);te.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(ze){en(i,i.return,ze)}if(n=i.sibling,n!==null){n.return=i.return,it=n;break}it=i.return}return at=um,um=!1,at}function Ko(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var v=h.destroy;h.destroy=void 0,v!==void 0&&Ou(i,a,v)}h=h.next}while(h!==c)}}function fl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function ku(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function dm(n){var i=n.alternate;i!==null&&(n.alternate=null,dm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Di],delete i[Bo],delete i[eu],delete i[s_],delete i[o_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function fm(n){return n.tag===5||n.tag===3||n.tag===4}function hm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||fm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function zu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ga));else if(c!==4&&(n=n.child,n!==null))for(zu(n,i,a),n=n.sibling;n!==null;)zu(n,i,a),n=n.sibling}function Bu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Bu(n,i,a),n=n.sibling;n!==null;)Bu(n,i,a),n=n.sibling}var Mn=null,Ei=!1;function Tr(n,i,a){for(a=a.child;a!==null;)pm(n,i,a),a=a.sibling}function pm(n,i,a){if(Pt&&typeof Pt.onCommitFiberUnmount=="function")try{Pt.onCommitFiberUnmount(kt,a)}catch{}switch(a.tag){case 5:Pn||zs(a,i);case 6:var c=Mn,h=Ei;Mn=null,Tr(n,i,a),Mn=c,Ei=h,Mn!==null&&(Ei?(n=Mn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Mn.removeChild(a.stateNode));break;case 18:Mn!==null&&(Ei?(n=Mn,a=a.stateNode,n.nodeType===8?Qc(n.parentNode,a):n.nodeType===1&&Qc(n,a),Ro(n)):Qc(Mn,a.stateNode));break;case 4:c=Mn,h=Ei,Mn=a.stateNode.containerInfo,Ei=!0,Tr(n,i,a),Mn=c,Ei=h;break;case 0:case 11:case 14:case 15:if(!Pn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var v=h,b=v.destroy;v=v.tag,b!==void 0&&((v&2)!==0||(v&4)!==0)&&Ou(a,i,b),h=h.next}while(h!==c)}Tr(n,i,a);break;case 1:if(!Pn&&(zs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){en(a,i,k)}Tr(n,i,a);break;case 21:Tr(n,i,a);break;case 22:a.mode&1?(Pn=(c=Pn)||a.memoizedState!==null,Tr(n,i,a),Pn=c):Tr(n,i,a);break;default:Tr(n,i,a)}}function mm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new M_),i.forEach(function(c){var h=N_.bind(null,n,c);a.has(c)||(a.add(c),c.then(h,h))})}}function wi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var h=a[c];try{var v=n,b=i,k=b;e:for(;k!==null;){switch(k.tag){case 5:Mn=k.stateNode,Ei=!1;break e;case 3:Mn=k.stateNode.containerInfo,Ei=!0;break e;case 4:Mn=k.stateNode.containerInfo,Ei=!0;break e}k=k.return}if(Mn===null)throw Error(t(160));pm(v,b,h),Mn=null,Ei=!1;var W=h.alternate;W!==null&&(W.return=null),h.return=null}catch(de){en(h,i,de)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)gm(i,n),i=i.sibling}function gm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(wi(i,n),Oi(n),c&4){try{Ko(3,n,n.return),fl(3,n)}catch(lt){en(n,n.return,lt)}try{Ko(5,n,n.return)}catch(lt){en(n,n.return,lt)}}break;case 1:wi(i,n),Oi(n),c&512&&a!==null&&zs(a,a.return);break;case 5:if(wi(i,n),Oi(n),c&512&&a!==null&&zs(a,a.return),n.flags&32){var h=n.stateNode;try{yt(h,"")}catch(lt){en(n,n.return,lt)}}if(c&4&&(h=n.stateNode,h!=null)){var v=n.memoizedProps,b=a!==null?a.memoizedProps:v,k=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{k==="input"&&v.type==="radio"&&v.name!=null&&Ee(h,v),Ye(k,b);var de=Ye(k,v);for(b=0;b<W.length;b+=2){var be=W[b],Ne=W[b+1];be==="style"?ot(h,Ne):be==="dangerouslySetInnerHTML"?Ke(h,Ne):be==="children"?yt(h,Ne):C(h,be,Ne,de)}switch(k){case"input":We(h,v);break;case"textarea":ge(h,v);break;case"select":var we=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!v.multiple;var et=v.value;et!=null?I(h,!!v.multiple,et,!1):we!==!!v.multiple&&(v.defaultValue!=null?I(h,!!v.multiple,v.defaultValue,!0):I(h,!!v.multiple,v.multiple?[]:"",!1))}h[Bo]=v}catch(lt){en(n,n.return,lt)}}break;case 6:if(wi(i,n),Oi(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,v=n.memoizedProps;try{h.nodeValue=v}catch(lt){en(n,n.return,lt)}}break;case 3:if(wi(i,n),Oi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Ro(i.containerInfo)}catch(lt){en(n,n.return,lt)}break;case 4:wi(i,n),Oi(n);break;case 13:wi(i,n),Oi(n),h=n.child,h.flags&8192&&(v=h.memoizedState!==null,h.stateNode.isHidden=v,!v||h.alternate!==null&&h.alternate.memoizedState!==null||(Gu=Ae())),c&4&&mm(n);break;case 22:if(be=a!==null&&a.memoizedState!==null,n.mode&1?(Pn=(de=Pn)||be,wi(i,n),Pn=de):wi(i,n),Oi(n),c&8192){if(de=n.memoizedState!==null,(n.stateNode.isHidden=de)&&!be&&(n.mode&1)!==0)for(it=n,be=n.child;be!==null;){for(Ne=it=be;it!==null;){switch(we=it,et=we.child,we.tag){case 0:case 11:case 14:case 15:Ko(4,we,we.return);break;case 1:zs(we,we.return);var at=we.stateNode;if(typeof at.componentWillUnmount=="function"){c=we,a=we.return;try{i=c,at.props=i.memoizedProps,at.state=i.memoizedState,at.componentWillUnmount()}catch(lt){en(c,a,lt)}}break;case 5:zs(we,we.return);break;case 22:if(we.memoizedState!==null){xm(Ne);continue}}et!==null?(et.return=we,it=et):xm(Ne)}be=be.sibling}e:for(be=null,Ne=n;;){if(Ne.tag===5){if(be===null){be=Ne;try{h=Ne.stateNode,de?(v=h.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(k=Ne.stateNode,W=Ne.memoizedProps.style,b=W!=null&&W.hasOwnProperty("display")?W.display:null,k.style.display=mt("display",b))}catch(lt){en(n,n.return,lt)}}}else if(Ne.tag===6){if(be===null)try{Ne.stateNode.nodeValue=de?"":Ne.memoizedProps}catch(lt){en(n,n.return,lt)}}else if((Ne.tag!==22&&Ne.tag!==23||Ne.memoizedState===null||Ne===n)&&Ne.child!==null){Ne.child.return=Ne,Ne=Ne.child;continue}if(Ne===n)break e;for(;Ne.sibling===null;){if(Ne.return===null||Ne.return===n)break e;be===Ne&&(be=null),Ne=Ne.return}be===Ne&&(be=null),Ne.sibling.return=Ne.return,Ne=Ne.sibling}}break;case 19:wi(i,n),Oi(n),c&4&&mm(n);break;case 21:break;default:wi(i,n),Oi(n)}}function Oi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(fm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(yt(h,""),c.flags&=-33);var v=hm(n);Bu(n,v,h);break;case 3:case 4:var b=c.stateNode.containerInfo,k=hm(n);zu(n,k,b);break;default:throw Error(t(161))}}catch(W){en(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function w_(n,i,a){it=n,vm(n)}function vm(n,i,a){for(var c=(n.mode&1)!==0;it!==null;){var h=it,v=h.child;if(h.tag===22&&c){var b=h.memoizedState!==null||dl;if(!b){var k=h.alternate,W=k!==null&&k.memoizedState!==null||Pn;k=dl;var de=Pn;if(dl=b,(Pn=W)&&!de)for(it=h;it!==null;)b=it,W=b.child,b.tag===22&&b.memoizedState!==null?ym(h):W!==null?(W.return=b,it=W):ym(h);for(;v!==null;)it=v,vm(v),v=v.sibling;it=h,dl=k,Pn=de}_m(n)}else(h.subtreeFlags&8772)!==0&&v!==null?(v.return=h,it=v):_m(n)}}function _m(n){for(;it!==null;){var i=it;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Pn||fl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Pn)if(a===null)c.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:Mi(i.type,a.memoizedProps);c.componentDidUpdate(h,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&xp(i,v,c);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}xp(i,b,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var de=i.alternate;if(de!==null){var be=de.memoizedState;if(be!==null){var Ne=be.dehydrated;Ne!==null&&Ro(Ne)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Pn||i.flags&512&&ku(i)}catch(we){en(i,i.return,we)}}if(i===n){it=null;break}if(a=i.sibling,a!==null){a.return=i.return,it=a;break}it=i.return}}function xm(n){for(;it!==null;){var i=it;if(i===n){it=null;break}var a=i.sibling;if(a!==null){a.return=i.return,it=a;break}it=i.return}}function ym(n){for(;it!==null;){var i=it;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{fl(4,i)}catch(W){en(i,a,W)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(W){en(i,h,W)}}var v=i.return;try{ku(i)}catch(W){en(i,v,W)}break;case 5:var b=i.return;try{ku(i)}catch(W){en(i,b,W)}}}catch(W){en(i,i.return,W)}if(i===n){it=null;break}var k=i.sibling;if(k!==null){k.return=i.return,it=k;break}it=i.return}}var T_=Math.ceil,hl=T.ReactCurrentDispatcher,Vu=T.ReactCurrentOwner,ci=T.ReactCurrentBatchConfig,It=0,vn=null,on=null,En=0,ei=0,Bs=yr(0),dn=0,Jo=null,Qr=0,pl=0,Hu=0,Qo=null,jn=null,Gu=0,Vs=1/0,tr=null,ml=!1,Wu=null,Ar=null,gl=!1,Cr=null,vl=0,ea=0,ju=null,_l=-1,xl=0;function Fn(){return(It&6)!==0?Ae():_l!==-1?_l:_l=Ae()}function br(n){return(n.mode&1)===0?1:(It&2)!==0&&En!==0?En&-En:l_.transition!==null?(xl===0&&(xl=Dn()),xl):(n=Bt,n!==0||(n=window.event,n=n===void 0?16:Mh(n.type)),n)}function Ti(n,i,a,c){if(50<ea)throw ea=0,ju=null,Error(t(185));Vn(n,a,c),((It&2)===0||n!==vn)&&(n===vn&&((It&2)===0&&(pl|=a),dn===4&&Rr(n,En)),Xn(n,c),a===1&&It===0&&(i.mode&1)===0&&(Vs=Ae()+500,qa&&Mr()))}function Xn(n,i){var a=n.callbackNode;ii(n,i);var c=Ii(n,n===vn?En:0);if(c===0)a!==null&&le(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&le(a),i===1)n.tag===0?a_(Mm.bind(null,n)):ap(Mm.bind(null,n)),i_(function(){(It&6)===0&&Mr()}),a=null;else{switch(ph(c)){case 1:a=st;break;case 4:a=Mt;break;case 16:a=wt;break;case 536870912:a=Nt;break;default:a=wt}a=Pm(a,Sm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Sm(n,i){if(_l=-1,xl=0,(It&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Hs()&&n.callbackNode!==a)return null;var c=Ii(n,n===vn?En:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=yl(n,c);else{i=c;var h=It;It|=2;var v=wm();(vn!==n||En!==i)&&(tr=null,Vs=Ae()+500,ts(n,i));do try{b_();break}catch(k){Em(n,k)}while(!0);cu(),hl.current=v,It=h,on!==null?i=0:(vn=null,En=0,i=dn)}if(i!==0){if(i===2&&(h=qi(n),h!==0&&(c=h,i=Xu(n,h))),i===1)throw a=Jo,ts(n,0),Rr(n,c),Xn(n,Ae()),a;if(i===6)Rr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!A_(h)&&(i=yl(n,c),i===2&&(v=qi(n),v!==0&&(c=v,i=Xu(n,v))),i===1))throw a=Jo,ts(n,0),Rr(n,c),Xn(n,Ae()),a;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ns(n,jn,tr);break;case 3:if(Rr(n,c),(c&130023424)===c&&(i=Gu+500-Ae(),10<i)){if(Ii(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){Fn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Jc(ns.bind(null,n,jn,tr),i);break}ns(n,jn,tr);break;case 4:if(Rr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var b=31-Tt(c);v=1<<b,b=i[b],b>h&&(h=b),c&=~v}if(c=h,c=Ae()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*T_(c/1960))-c,10<c){n.timeoutHandle=Jc(ns.bind(null,n,jn,tr),c);break}ns(n,jn,tr);break;case 5:ns(n,jn,tr);break;default:throw Error(t(329))}}}return Xn(n,Ae()),n.callbackNode===a?Sm.bind(null,n):null}function Xu(n,i){var a=Qo;return n.current.memoizedState.isDehydrated&&(ts(n,i).flags|=256),n=yl(n,i),n!==2&&(i=jn,jn=a,i!==null&&qu(i)),n}function qu(n){jn===null?jn=n:jn.push.apply(jn,n)}function A_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var h=a[c],v=h.getSnapshot;h=h.value;try{if(!yi(v(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Rr(n,i){for(i&=~Hu,i&=~pl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Tt(i),c=1<<a;n[a]=-1,i&=~c}}function Mm(n){if((It&6)!==0)throw Error(t(327));Hs();var i=Ii(n,0);if((i&1)===0)return Xn(n,Ae()),null;var a=yl(n,i);if(n.tag!==0&&a===2){var c=qi(n);c!==0&&(i=c,a=Xu(n,c))}if(a===1)throw a=Jo,ts(n,0),Rr(n,i),Xn(n,Ae()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ns(n,jn,tr),Xn(n,Ae()),null}function Yu(n,i){var a=It;It|=1;try{return n(i)}finally{It=a,It===0&&(Vs=Ae()+500,qa&&Mr())}}function es(n){Cr!==null&&Cr.tag===0&&(It&6)===0&&Hs();var i=It;It|=1;var a=ci.transition,c=Bt;try{if(ci.transition=null,Bt=1,n)return n()}finally{Bt=c,ci.transition=a,It=i,(It&6)===0&&Mr()}}function $u(){ei=Bs.current,Xt(Bs)}function ts(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,n_(a)),on!==null)for(a=on.return;a!==null;){var c=a;switch(ru(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&ja();break;case 3:Os(),Xt(Hn),Xt(Cn),vu();break;case 5:mu(c);break;case 4:Os();break;case 13:Xt(Kt);break;case 19:Xt(Kt);break;case 10:uu(c.type._context);break;case 22:case 23:$u()}a=a.return}if(vn=n,on=n=Pr(n.current,null),En=ei=i,dn=0,Jo=null,Hu=pl=Qr=0,jn=Qo=null,Zr!==null){for(i=0;i<Zr.length;i++)if(a=Zr[i],c=a.interleaved,c!==null){a.interleaved=null;var h=c.next,v=a.pending;if(v!==null){var b=v.next;v.next=h,c.next=b}a.pending=c}Zr=null}return n}function Em(n,i){do{var a=on;try{if(cu(),il.current=al,rl){for(var c=Jt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}rl=!1}if(Jr=0,gn=un=Jt=null,Xo=!1,qo=0,Vu.current=null,a===null||a.return===null){dn=1,Jo=i,on=null;break}e:{var v=n,b=a.return,k=a,W=i;if(i=En,k.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var de=W,be=k,Ne=be.tag;if((be.mode&1)===0&&(Ne===0||Ne===11||Ne===15)){var we=be.alternate;we?(be.updateQueue=we.updateQueue,be.memoizedState=we.memoizedState,be.lanes=we.lanes):(be.updateQueue=null,be.memoizedState=null)}var et=Yp(b);if(et!==null){et.flags&=-257,$p(et,b,k,v,i),et.mode&1&&qp(v,de,i),i=et,W=de;var at=i.updateQueue;if(at===null){var lt=new Set;lt.add(W),i.updateQueue=lt}else at.add(W);break e}else{if((i&1)===0){qp(v,de,i),Zu();break e}W=Error(t(426))}}else if(Yt&&k.mode&1){var nn=Yp(b);if(nn!==null){(nn.flags&65536)===0&&(nn.flags|=256),$p(nn,b,k,v,i),au(ks(W,k));break e}}v=W=ks(W,k),dn!==4&&(dn=2),Qo===null?Qo=[v]:Qo.push(v),v=b;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var te=jp(v,W,i);_p(v,te);break e;case 1:k=W;var q=v.type,oe=v.stateNode;if((v.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(Ar===null||!Ar.has(oe)))){v.flags|=65536,i&=-i,v.lanes|=i;var ze=Xp(v,k,i);_p(v,ze);break e}}v=v.return}while(v!==null)}Am(a)}catch(ft){i=ft,on===a&&a!==null&&(on=a=a.return);continue}break}while(!0)}function wm(){var n=hl.current;return hl.current=al,n===null?al:n}function Zu(){(dn===0||dn===3||dn===2)&&(dn=4),vn===null||(Qr&268435455)===0&&(pl&268435455)===0||Rr(vn,En)}function yl(n,i){var a=It;It|=2;var c=wm();(vn!==n||En!==i)&&(tr=null,ts(n,i));do try{C_();break}catch(h){Em(n,h)}while(!0);if(cu(),It=a,hl.current=c,on!==null)throw Error(t(261));return vn=null,En=0,dn}function C_(){for(;on!==null;)Tm(on)}function b_(){for(;on!==null&&!$();)Tm(on)}function Tm(n){var i=Rm(n.alternate,n,ei);n.memoizedProps=n.pendingProps,i===null?Am(n):on=i,Vu.current=null}function Am(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=y_(a,i,ei),a!==null){on=a;return}}else{if(a=S_(a,i),a!==null){a.flags&=32767,on=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,on=null;return}}if(i=i.sibling,i!==null){on=i;return}on=i=n}while(i!==null);dn===0&&(dn=5)}function ns(n,i,a){var c=Bt,h=ci.transition;try{ci.transition=null,Bt=1,R_(n,i,a,c)}finally{ci.transition=h,Bt=c}return null}function R_(n,i,a,c){do Hs();while(Cr!==null);if((It&6)!==0)throw Error(t(327));a=n.finishedWork;var h=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if(ba(n,v),n===vn&&(on=vn=null,En=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||gl||(gl=!0,Pm(wt,function(){return Hs(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=ci.transition,ci.transition=null;var b=Bt;Bt=1;var k=It;It|=4,Vu.current=null,E_(n,a),gm(a,n),$v(Zc),La=!!$c,Zc=$c=null,n.current=a,w_(a),De(),It=k,Bt=b,ci.transition=v}else n.current=a;if(gl&&(gl=!1,Cr=n,vl=h),v=n.pendingLanes,v===0&&(Ar=null),Tn(a.stateNode),Xn(n,Ae()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)h=i[a],c(h.value,{componentStack:h.stack,digest:h.digest});if(ml)throw ml=!1,n=Wu,Wu=null,n;return(vl&1)!==0&&n.tag!==0&&Hs(),v=n.pendingLanes,(v&1)!==0?n===ju?ea++:(ea=0,ju=n):ea=0,Mr(),null}function Hs(){if(Cr!==null){var n=ph(vl),i=ci.transition,a=Bt;try{if(ci.transition=null,Bt=16>n?16:n,Cr===null)var c=!1;else{if(n=Cr,Cr=null,vl=0,(It&6)!==0)throw Error(t(331));var h=It;for(It|=4,it=n.current;it!==null;){var v=it,b=v.child;if((it.flags&16)!==0){var k=v.deletions;if(k!==null){for(var W=0;W<k.length;W++){var de=k[W];for(it=de;it!==null;){var be=it;switch(be.tag){case 0:case 11:case 15:Ko(8,be,v)}var Ne=be.child;if(Ne!==null)Ne.return=be,it=Ne;else for(;it!==null;){be=it;var we=be.sibling,et=be.return;if(dm(be),be===de){it=null;break}if(we!==null){we.return=et,it=we;break}it=et}}}var at=v.alternate;if(at!==null){var lt=at.child;if(lt!==null){at.child=null;do{var nn=lt.sibling;lt.sibling=null,lt=nn}while(lt!==null)}}it=v}}if((v.subtreeFlags&2064)!==0&&b!==null)b.return=v,it=b;else e:for(;it!==null;){if(v=it,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Ko(9,v,v.return)}var te=v.sibling;if(te!==null){te.return=v.return,it=te;break e}it=v.return}}var q=n.current;for(it=q;it!==null;){b=it;var oe=b.child;if((b.subtreeFlags&2064)!==0&&oe!==null)oe.return=b,it=oe;else e:for(b=q;it!==null;){if(k=it,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:fl(9,k)}}catch(ft){en(k,k.return,ft)}if(k===b){it=null;break e}var ze=k.sibling;if(ze!==null){ze.return=k.return,it=ze;break e}it=k.return}}if(It=h,Mr(),Pt&&typeof Pt.onPostCommitFiberRoot=="function")try{Pt.onPostCommitFiberRoot(kt,n)}catch{}c=!0}return c}finally{Bt=a,ci.transition=i}}return!1}function Cm(n,i,a){i=ks(a,i),i=jp(n,i,1),n=wr(n,i,1),i=Fn(),n!==null&&(Vn(n,1,i),Xn(n,i))}function en(n,i,a){if(n.tag===3)Cm(n,n,a);else for(;i!==null;){if(i.tag===3){Cm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Ar===null||!Ar.has(c))){n=ks(a,n),n=Xp(i,n,1),i=wr(i,n,1),n=Fn(),i!==null&&(Vn(i,1,n),Xn(i,n));break}}i=i.return}}function P_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Fn(),n.pingedLanes|=n.suspendedLanes&a,vn===n&&(En&a)===a&&(dn===4||dn===3&&(En&130023424)===En&&500>Ae()-Gu?ts(n,0):Hu|=a),Xn(n,i)}function bm(n,i){i===0&&((n.mode&1)===0?i=1:(i=xi,xi<<=1,(xi&130023424)===0&&(xi=4194304)));var a=Fn();n=Ji(n,i),n!==null&&(Vn(n,i,a),Xn(n,a))}function L_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),bm(n,a)}function N_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(a=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),bm(n,a)}var Rm;Rm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Hn.current)Wn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Wn=!1,x_(n,i,a);Wn=(n.flags&131072)!==0}else Wn=!1,Yt&&(i.flags&1048576)!==0&&lp(i,$a,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ul(n,i),n=i.pendingProps;var h=Ps(i,Cn.current);Fs(i,a),h=yu(null,i,c,n,h,a);var v=Su();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Gn(c)?(v=!0,Xa(i)):v=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,hu(i),h.updater=ll,i.stateNode=h,h._reactInternals=i,Cu(i,c,n,a),i=Lu(null,i,c,!0,v,a)):(i.tag=0,Yt&&v&&iu(i),Un(null,i,h,a),i=i.child),i;case 16:c=i.elementType;e:{switch(ul(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=D_(c),n=Mi(c,n),h){case 0:i=Pu(null,i,c,n,a);break e;case 1:i=tm(null,i,c,n,a);break e;case 11:i=Zp(null,i,c,n,a);break e;case 14:i=Kp(null,i,c,Mi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:Mi(c,h),Pu(n,i,c,h,a);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:Mi(c,h),tm(n,i,c,h,a);case 3:e:{if(nm(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,h=v.element,vp(n,i),tl(i,c,null,a);var b=i.memoizedState;if(c=b.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){h=ks(Error(t(423)),i),i=im(n,i,c,a,h);break e}else if(c!==h){h=ks(Error(t(424)),i),i=im(n,i,c,a,h);break e}else for(Qn=xr(i.stateNode.containerInfo.firstChild),Jn=i,Yt=!0,Si=null,a=mp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Is(),c===h){i=er(n,i,a);break e}Un(n,i,c,a)}i=i.child}return i;case 5:return yp(i),n===null&&ou(i),c=i.type,h=i.pendingProps,v=n!==null?n.memoizedProps:null,b=h.children,Kc(c,h)?b=null:v!==null&&Kc(c,v)&&(i.flags|=32),em(n,i),Un(n,i,b,a),i.child;case 6:return n===null&&ou(i),null;case 13:return rm(n,i,a);case 4:return pu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ds(i,null,c,a):Un(n,i,c,a),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:Mi(c,h),Zp(n,i,c,h,a);case 7:return Un(n,i,i.pendingProps,a),i.child;case 8:return Un(n,i,i.pendingProps.children,a),i.child;case 12:return Un(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,v=i.memoizedProps,b=h.value,Wt(Ja,c._currentValue),c._currentValue=b,v!==null)if(yi(v.value,b)){if(v.children===h.children&&!Hn.current){i=er(n,i,a);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var k=v.dependencies;if(k!==null){b=v.child;for(var W=k.firstContext;W!==null;){if(W.context===c){if(v.tag===1){W=Qi(-1,a&-a),W.tag=2;var de=v.updateQueue;if(de!==null){de=de.shared;var be=de.pending;be===null?W.next=W:(W.next=be.next,be.next=W),de.pending=W}}v.lanes|=a,W=v.alternate,W!==null&&(W.lanes|=a),du(v.return,a,i),k.lanes|=a;break}W=W.next}}else if(v.tag===10)b=v.type===i.type?null:v.child;else if(v.tag===18){if(b=v.return,b===null)throw Error(t(341));b.lanes|=a,k=b.alternate,k!==null&&(k.lanes|=a),du(b,a,i),b=v.sibling}else b=v.child;if(b!==null)b.return=v;else for(b=v;b!==null;){if(b===i){b=null;break}if(v=b.sibling,v!==null){v.return=b.return,b=v;break}b=b.return}v=b}Un(n,i,h.children,a),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,Fs(i,a),h=ai(h),c=c(h),i.flags|=1,Un(n,i,c,a),i.child;case 14:return c=i.type,h=Mi(c,i.pendingProps),h=Mi(c.type,h),Kp(n,i,c,h,a);case 15:return Jp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:Mi(c,h),ul(n,i),i.tag=1,Gn(c)?(n=!0,Xa(i)):n=!1,Fs(i,a),Gp(i,c,h),Cu(i,c,h,a),Lu(null,i,c,!0,n,a);case 19:return om(n,i,a);case 22:return Qp(n,i,a)}throw Error(t(156,i.tag))};function Pm(n,i){return ae(n,i)}function I_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(n,i,a,c){return new I_(n,i,a,c)}function Ku(n){return n=n.prototype,!(!n||!n.isReactComponent)}function D_(n){if(typeof n=="function")return Ku(n)?1:0;if(n!=null){if(n=n.$$typeof,n===re)return 11;if(n===ne)return 14}return 2}function Pr(n,i){var a=n.alternate;return a===null?(a=ui(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Sl(n,i,a,c,h,v){var b=2;if(c=n,typeof n=="function")Ku(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case F:return is(a.children,h,v,i);case D:b=8,h|=8;break;case N:return n=ui(12,a,i,h|2),n.elementType=N,n.lanes=v,n;case Q:return n=ui(13,a,i,h),n.elementType=Q,n.lanes=v,n;case fe:return n=ui(19,a,i,h),n.elementType=fe,n.lanes=v,n;case J:return Ml(a,h,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case E:b=10;break e;case B:b=9;break e;case re:b=11;break e;case ne:b=14;break e;case Z:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ui(b,a,i,h),i.elementType=n,i.type=c,i.lanes=v,i}function is(n,i,a,c){return n=ui(7,n,c,i),n.lanes=a,n}function Ml(n,i,a,c){return n=ui(22,n,c,i),n.elementType=J,n.lanes=a,n.stateNode={isHidden:!1},n}function Ju(n,i,a){return n=ui(6,n,null,i),n.lanes=a,n}function Qu(n,i,a){return i=ui(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function U_(n,i,a,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ri(0),this.expirationTimes=ri(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ri(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function ed(n,i,a,c,h,v,b,k,W){return n=new U_(n,i,a,k,W),i===1?(i=1,v===!0&&(i|=8)):i=0,v=ui(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},hu(v),n}function F_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Lm(n){if(!n)return Sr;n=n._reactInternals;e:{if(Zn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Gn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Gn(a))return sp(n,a,i)}return i}function Nm(n,i,a,c,h,v,b,k,W){return n=ed(a,c,!0,n,h,v,b,k,W),n.context=Lm(null),a=n.current,c=Fn(),h=br(a),v=Qi(c,h),v.callback=i??null,wr(a,v,h),n.current.lanes=h,Vn(n,h,c),Xn(n,c),n}function El(n,i,a,c){var h=i.current,v=Fn(),b=br(h);return a=Lm(a),i.context===null?i.context=a:i.pendingContext=a,i=Qi(v,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=wr(h,i,b),n!==null&&(Ti(n,h,b,v),el(n,h,b)),b}function wl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Im(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function td(n,i){Im(n,i),(n=n.alternate)&&Im(n,i)}function O_(){return null}var Dm=typeof reportError=="function"?reportError:function(n){console.error(n)};function nd(n){this._internalRoot=n}Tl.prototype.render=nd.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));El(n,i,null,null)},Tl.prototype.unmount=nd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;es(function(){El(null,n,null,null)}),i[Yi]=null}};function Tl(n){this._internalRoot=n}Tl.prototype.unstable_scheduleHydration=function(n){if(n){var i=vh();n={blockedOn:null,target:n,priority:i};for(var a=0;a<gr.length&&i!==0&&i<gr[a].priority;a++);gr.splice(a,0,n),a===0&&yh(n)}};function id(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Al(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Um(){}function k_(n,i,a,c,h){if(h){if(typeof c=="function"){var v=c;c=function(){var de=wl(b);v.call(de)}}var b=Nm(i,c,n,0,null,!1,!1,"",Um);return n._reactRootContainer=b,n[Yi]=b.current,ko(n.nodeType===8?n.parentNode:n),es(),b}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var k=c;c=function(){var de=wl(W);k.call(de)}}var W=ed(n,0,!1,null,null,!1,!1,"",Um);return n._reactRootContainer=W,n[Yi]=W.current,ko(n.nodeType===8?n.parentNode:n),es(function(){El(i,W,a,c)}),W}function Cl(n,i,a,c,h){var v=a._reactRootContainer;if(v){var b=v;if(typeof h=="function"){var k=h;h=function(){var W=wl(b);k.call(W)}}El(i,b,n,h)}else b=k_(a,i,n,h,c);return wl(b)}mh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=cn(i.pendingLanes);a!==0&&(Cc(i,a|1),Xn(i,Ae()),(It&6)===0&&(Vs=Ae()+500,Mr()))}break;case 13:es(function(){var c=Ji(n,1);if(c!==null){var h=Fn();Ti(c,n,1,h)}}),td(n,1)}},bc=function(n){if(n.tag===13){var i=Ji(n,134217728);if(i!==null){var a=Fn();Ti(i,n,134217728,a)}td(n,134217728)}},gh=function(n){if(n.tag===13){var i=br(n),a=Ji(n,i);if(a!==null){var c=Fn();Ti(a,n,i,c)}td(n,i)}},vh=function(){return Bt},_h=function(n,i){var a=Bt;try{return Bt=n,i()}finally{Bt=a}},Oe=function(n,i,a){switch(i){case"input":if(We(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var h=Wa(c);if(!h)throw Error(t(90));se(c),We(c,h)}}}break;case"textarea":ge(n,a);break;case"select":i=a.value,i!=null&&I(n,!!a.multiple,i,!1)}},ke=Yu,Le=es;var z_={usingClientEntryPoint:!1,Events:[Vo,bs,Wa,ee,me,Yu]},ta={findFiberByHostInstance:Xr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},B_={bundleType:ta.bundleType,version:ta.version,rendererPackageName:ta.rendererPackageName,rendererConfig:ta.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=R(n),n===null?null:n.stateNode},findFiberByHostInstance:ta.findFiberByHostInstance||O_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{kt=bl.inject(B_),Pt=bl}catch{}}return qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=z_,qn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!id(i))throw Error(t(200));return F_(n,i,null,a)},qn.createRoot=function(n,i){if(!id(n))throw Error(t(299));var a=!1,c="",h=Dm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=ed(n,1,!1,null,null,a,!1,c,h),n[Yi]=i.current,ko(n.nodeType===8?n.parentNode:n),new nd(i)},qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=R(i),n=n===null?null:n.stateNode,n},qn.flushSync=function(n){return es(n)},qn.hydrate=function(n,i,a){if(!Al(i))throw Error(t(200));return Cl(null,n,i,!0,a)},qn.hydrateRoot=function(n,i,a){if(!id(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,h=!1,v="",b=Dm;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=Nm(i,null,n,1,a??null,h,!1,v,b),n[Yi]=i.current,ko(n),c)for(n=0;n<c.length;n++)a=c[n],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new Tl(i)},qn.render=function(n,i,a){if(!Al(i))throw Error(t(200));return Cl(null,n,i,!1,a)},qn.unmountComponentAtNode=function(n){if(!Al(n))throw Error(t(40));return n._reactRootContainer?(es(function(){Cl(null,null,n,!1,function(){n._reactRootContainer=null,n[Yi]=null})}),!0):!1},qn.unstable_batchedUpdates=Yu,qn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Al(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Cl(n,i,a,!1,c)},qn.version="18.3.1-next-f1338f8080-20240426",qn}var Gm;function K_(){if(Gm)return od.exports;Gm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),od.exports=Z_(),od.exports}var Wm;function J_(){if(Wm)return Rl;Wm=1;var s=K_();return Rl.createRoot=s.createRoot,Rl.hydrateRoot=s.hydrateRoot,Rl}var Q_=J_();const ex=rg(Q_);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),sg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=ut.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},f)=>ut.createElement("svg",{ref:f,...nx,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:sg("lucide",o),...d},[...u.map(([p,m])=>ut.createElement(p,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=(s,e)=>{const t=ut.forwardRef(({className:r,...o},l)=>ut.createElement(ix,{ref:l,iconNode:e,className:sg(`lucide-${tx(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=Ut("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ma=Ut("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=Ut("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=Ut("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ac=Ut("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=Ut("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=Ut("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=Ut("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=Ut("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=Ut("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=Ut("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=Ut("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=Ut("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=Ut("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=Ut("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=Ut("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=Ut("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=Ut("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=Ut("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=Ut("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=Ut("Server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=Ut("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=Ut("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=Ut("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=Ut("Swords",[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=Ut("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=Ut("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=Ut("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=Ut("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mc=Ut("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=Ut("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=Ut("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=Ut("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zf="170",Ax=0,qm=1,Cx=2,ug=1,dg=2,ar=3,Hr=0,$n=1,zi=2,zr=0,ho=1,Ym=2,$m=3,Zm=4,bx=5,fs=100,Rx=101,Px=102,Lx=103,Nx=104,Ix=200,Dx=201,Ux=202,Fx=203,Jd=204,Qd=205,Ox=206,kx=207,zx=208,Bx=209,Vx=210,Hx=211,Gx=212,Wx=213,jx=214,ef=0,tf=1,nf=2,go=3,rf=4,sf=5,of=6,af=7,fg=0,Xx=1,qx=2,Br=0,Yx=1,$x=2,Zx=3,hg=4,Kx=5,Jx=6,Qx=7,pg=300,vo=301,_o=302,lf=303,cf=304,Mc=306,uf=1e3,ps=1001,df=1002,Li=1003,ey=1004,Pl=1005,Vi=1006,cd=1007,ms=1008,fr=1009,mg=1010,gg=1011,va=1012,Kf=1013,vs=1014,lr=1015,Ea=1016,Jf=1017,Qf=1018,xo=1020,vg=35902,_g=1021,xg=1022,Pi=1023,yg=1024,Sg=1025,po=1026,yo=1027,Mg=1028,eh=1029,Eg=1030,th=1031,nh=1033,lc=33776,cc=33777,uc=33778,dc=33779,ff=35840,hf=35841,pf=35842,mf=35843,gf=36196,vf=37492,_f=37496,xf=37808,yf=37809,Sf=37810,Mf=37811,Ef=37812,wf=37813,Tf=37814,Af=37815,Cf=37816,bf=37817,Rf=37818,Pf=37819,Lf=37820,Nf=37821,fc=36492,If=36494,Df=36495,wg=36283,Uf=36284,Ff=36285,Of=36286,ty=3200,ny=3201,Tg=0,iy=1,kr="",Yn="srgb",Mo="srgb-linear",Ec="linear",Vt="srgb",Ws=7680,Km=519,ry=512,sy=513,oy=514,Ag=515,ay=516,ly=517,cy=518,uy=519,kf=35044,Jm="300 es",cr=2e3,gc=2001;class Eo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=Math.PI/180,zf=180/Math.PI;function ur(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]).toLowerCase()}function wn(s,e,t){return Math.max(e,Math.min(t,s))}function dy(s,e){return(s%e+e)%e}function dd(s,e,t){return(1-t)*s+t*e}function Bi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class At{constructor(e,t,r,o,l,u,d,f,p){At.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,f,p)}set(e,t,r,o,l,u,d,f,p){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],p=r[1],m=r[4],y=r[7],g=r[2],x=r[5],M=r[8],A=o[0],S=o[3],_=o[6],L=o[1],C=o[4],T=o[7],j=o[2],U=o[5],F=o[8];return l[0]=u*A+d*L+f*j,l[3]=u*S+d*C+f*U,l[6]=u*_+d*T+f*F,l[1]=p*A+m*L+y*j,l[4]=p*S+m*C+y*U,l[7]=p*_+m*T+y*F,l[2]=g*A+x*L+M*j,l[5]=g*S+x*C+M*U,l[8]=g*_+x*T+M*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8];return t*u*m-t*d*p-r*l*m+r*d*f+o*l*p-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],y=m*u-d*p,g=d*f-m*l,x=p*l-u*f,M=t*y+r*g+o*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/M;return e[0]=y*A,e[1]=(o*p-m*r)*A,e[2]=(d*r-o*u)*A,e[3]=g*A,e[4]=(m*t-o*f)*A,e[5]=(o*l-d*t)*A,e[6]=x*A,e[7]=(r*f-p*t)*A,e[8]=(u*t-r*l)*A,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*d)+u+e,-o*p,o*f,-o*(-p*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(fd.makeScale(e,t)),this}rotate(e){return this.premultiply(fd.makeRotation(-e)),this}translate(e,t){return this.premultiply(fd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fd=new At;function Cg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function vc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fy(){const s=vc("canvas");return s.style.display="block",s}const Qm={};function fa(s){s in Qm||(Qm[s]=!0,console.warn(s))}function hy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function py(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function my(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Dt={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Vt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Vt&&(s.r=mo(s.r),s.g=mo(s.g),s.b=mo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kr?Ec:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function dr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const e0=[.64,.33,.3,.6,.15,.06],t0=[.2126,.7152,.0722],n0=[.3127,.329],i0=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Dt.define({[Mo]:{primaries:e0,whitePoint:n0,transfer:Ec,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:t0,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e0,whitePoint:n0,transfer:Vt,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:t0,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});let js;class gy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{js===void 0&&(js=vc("canvas")),js.width=e.width,js.height=e.height;const r=js.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=dr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(dr(t[r]/255)*255):t[r]=dr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vy=0;class bg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(hd(o[u].image)):l.push(hd(o[u]))}else l=hd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function hd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _y=0;class zn extends Eo{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=ps,o=ps,l=Vi,u=ms,d=Pi,f=fr,p=zn.DEFAULT_ANISOTROPY,m=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=ur(),this.name="",this.source=new bg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uf:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case df:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uf:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case df:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=pg;zn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,t=0,r=0,o=1){tn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,p=f[0],m=f[4],y=f[8],g=f[1],x=f[5],M=f[9],A=f[2],S=f[6],_=f[10];if(Math.abs(m-g)<.01&&Math.abs(y-A)<.01&&Math.abs(M-S)<.01){if(Math.abs(m+g)<.1&&Math.abs(y+A)<.1&&Math.abs(M+S)<.1&&Math.abs(p+x+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(p+1)/2,T=(x+1)/2,j=(_+1)/2,U=(m+g)/4,F=(y+A)/4,D=(M+S)/4;return C>T&&C>j?C<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(C),o=U/r,l=F/r):T>j?T<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(T),r=U/o,l=D/o):j<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(j),r=F/l,o=D/l),this.set(r,o,l,t),this}let L=Math.sqrt((S-M)*(S-M)+(y-A)*(y-A)+(g-m)*(g-m));return Math.abs(L)<.001&&(L=1),this.x=(S-M)/L,this.y=(y-A)/L,this.z=(g-m)/L,this.w=Math.acos((p+x+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xy extends Eo{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new zn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends xy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Rg extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Li,this.minFilter=Li,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yy extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Li,this.minFilter=Li,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wa{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let f=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];const g=l[u+0],x=l[u+1],M=l[u+2],A=l[u+3];if(d===0){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=y;return}if(d===1){e[t+0]=g,e[t+1]=x,e[t+2]=M,e[t+3]=A;return}if(y!==A||f!==g||p!==x||m!==M){let S=1-d;const _=f*g+p*x+m*M+y*A,L=_>=0?1:-1,C=1-_*_;if(C>Number.EPSILON){const j=Math.sqrt(C),U=Math.atan2(j,_*L);S=Math.sin(S*U)/j,d=Math.sin(d*U)/j}const T=d*L;if(f=f*S+g*T,p=p*S+x*T,m=m*S+M*T,y=y*S+A*T,S===1-d){const j=1/Math.sqrt(f*f+p*p+m*m+y*y);f*=j,p*=j,m*=j,y*=j}}e[t]=f,e[t+1]=p,e[t+2]=m,e[t+3]=y}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],f=r[o+1],p=r[o+2],m=r[o+3],y=l[u],g=l[u+1],x=l[u+2],M=l[u+3];return e[t]=d*M+m*y+f*x-p*g,e[t+1]=f*M+m*g+p*y-d*x,e[t+2]=p*M+m*x+d*g-f*y,e[t+3]=m*M-d*y-f*g-p*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,p=d(r/2),m=d(o/2),y=d(l/2),g=f(r/2),x=f(o/2),M=f(l/2);switch(u){case"XYZ":this._x=g*m*y+p*x*M,this._y=p*x*y-g*m*M,this._z=p*m*M+g*x*y,this._w=p*m*y-g*x*M;break;case"YXZ":this._x=g*m*y+p*x*M,this._y=p*x*y-g*m*M,this._z=p*m*M-g*x*y,this._w=p*m*y+g*x*M;break;case"ZXY":this._x=g*m*y-p*x*M,this._y=p*x*y+g*m*M,this._z=p*m*M+g*x*y,this._w=p*m*y-g*x*M;break;case"ZYX":this._x=g*m*y-p*x*M,this._y=p*x*y+g*m*M,this._z=p*m*M-g*x*y,this._w=p*m*y+g*x*M;break;case"YZX":this._x=g*m*y+p*x*M,this._y=p*x*y+g*m*M,this._z=p*m*M-g*x*y,this._w=p*m*y-g*x*M;break;case"XZY":this._x=g*m*y-p*x*M,this._y=p*x*y-g*m*M,this._z=p*m*M+g*x*y,this._w=p*m*y+g*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],f=t[9],p=t[2],m=t[6],y=t[10],g=r+d+y;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(m-f)*x,this._y=(l-p)*x,this._z=(u-o)*x}else if(r>d&&r>y){const x=2*Math.sqrt(1+r-d-y);this._w=(m-f)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(l+p)/x}else if(d>y){const x=2*Math.sqrt(1+d-r-y);this._w=(l-p)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(f+m)/x}else{const x=2*Math.sqrt(1+y-r-d);this._w=(u-o)/x,this._x=(l+p)/x,this._y=(f+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,f=t._y,p=t._z,m=t._w;return this._x=r*m+u*d+o*p-l*f,this._y=o*m+u*f+l*d-r*p,this._z=l*m+u*p+r*f-o*d,this._w=u*m-r*d-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const x=1-t;return this._w=x*u+t*this._w,this._x=x*r+t*this._x,this._y=x*o+t*this._y,this._z=x*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),m=Math.atan2(p,d),y=Math.sin((1-t)*m)/p,g=Math.sin(t*m)/p;return this._w=u*y+this._w*g,this._x=r*y+this._x*g,this._y=o*y+this._y*g,this._z=l*y+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,r=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(s0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(s0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,f=e.w,p=2*(u*o-d*r),m=2*(d*t-l*o),y=2*(l*r-u*t);return this.x=t+f*p+u*y-d*m,this.y=r+f*m+d*p-l*y,this.z=o+f*y+l*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=o*f-l*d,this.y=l*u-r*f,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return pd.copy(this).projectOnVector(e),this.sub(pd)}reflect(e){return this.sub(pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pd=new G,s0=new wa;class Ta{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Ai):Ai.fromBufferAttribute(l,u),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ll.copy(r.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Nl.subVectors(this.max,ia),Xs.subVectors(e.a,ia),qs.subVectors(e.b,ia),Ys.subVectors(e.c,ia),Nr.subVectors(qs,Xs),Ir.subVectors(Ys,qs),rs.subVectors(Xs,Ys);let t=[0,-Nr.z,Nr.y,0,-Ir.z,Ir.y,0,-rs.z,rs.y,Nr.z,0,-Nr.x,Ir.z,0,-Ir.x,rs.z,0,-rs.x,-Nr.y,Nr.x,0,-Ir.y,Ir.x,0,-rs.y,rs.x,0];return!md(t,Xs,qs,Ys,Nl)||(t=[1,0,0,0,1,0,0,0,1],!md(t,Xs,qs,Ys,Nl))?!1:(Il.crossVectors(Nr,Ir),t=[Il.x,Il.y,Il.z],md(t,Xs,qs,Ys,Nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const nr=[new G,new G,new G,new G,new G,new G,new G,new G],Ai=new G,Ll=new Ta,Xs=new G,qs=new G,Ys=new G,Nr=new G,Ir=new G,rs=new G,ia=new G,Nl=new G,Il=new G,ss=new G;function md(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){ss.fromArray(s,l);const d=o.x*Math.abs(ss.x)+o.y*Math.abs(ss.y)+o.z*Math.abs(ss.z),f=e.dot(ss),p=t.dot(ss),m=r.dot(ss);if(Math.max(-Math.max(f,p,m),Math.min(f,p,m))>d)return!1}return!0}const Sy=new Ta,ra=new G,gd=new G;class wc{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Sy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);const t=ra.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ra,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(gd)),this.expandByPoint(ra.copy(e.center).sub(gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ir=new G,vd=new G,Dl=new G,Dr=new G,_d=new G,Ul=new G,xd=new G;class Pg{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){vd.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(vd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Dl),d=Dr.dot(this.direction),f=-Dr.dot(Dl),p=Dr.lengthSq(),m=Math.abs(1-u*u);let y,g,x,M;if(m>0)if(y=u*f-d,g=u*d-f,M=l*m,y>=0)if(g>=-M)if(g<=M){const A=1/m;y*=A,g*=A,x=y*(y+u*g+2*d)+g*(u*y+g+2*f)+p}else g=l,y=Math.max(0,-(u*g+d)),x=-y*y+g*(g+2*f)+p;else g=-l,y=Math.max(0,-(u*g+d)),x=-y*y+g*(g+2*f)+p;else g<=-M?(y=Math.max(0,-(-u*l+d)),g=y>0?-l:Math.min(Math.max(-l,-f),l),x=-y*y+g*(g+2*f)+p):g<=M?(y=0,g=Math.min(Math.max(-l,-f),l),x=g*(g+2*f)+p):(y=Math.max(0,-(u*l+d)),g=y>0?l:Math.min(Math.max(-l,-f),l),x=-y*y+g*(g+2*f)+p);else g=u>0?-l:l,y=Math.max(0,-(u*g+d)),x=-y*y+g*(g+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(vd).addScaledVector(Dl,g),x}intersectSphere(e,t){ir.subVectors(e.center,this.origin);const r=ir.dot(this.direction),o=ir.dot(ir)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,f;const p=1/this.direction.x,m=1/this.direction.y,y=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),m>=0?(l=(e.min.y-g.y)*m,u=(e.max.y-g.y)*m):(l=(e.max.y-g.y)*m,u=(e.min.y-g.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),y>=0?(d=(e.min.z-g.z)*y,f=(e.max.z-g.z)*y):(d=(e.max.z-g.z)*y,f=(e.min.z-g.z)*y),r>f||d>o)||((d>r||r!==r)&&(r=d),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,r,o,l){_d.subVectors(t,e),Ul.subVectors(r,e),xd.crossVectors(_d,Ul);let u=this.direction.dot(xd),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Dr.subVectors(this.origin,e);const f=d*this.direction.dot(Ul.crossVectors(Dr,Ul));if(f<0)return null;const p=d*this.direction.dot(_d.cross(Dr));if(p<0||f+p>u)return null;const m=-d*Dr.dot(xd);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(e,t,r,o,l,u,d,f,p,m,y,g,x,M,A,S){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,f,p,m,y,g,x,M,A,S)}set(e,t,r,o,l,u,d,f,p,m,y,g,x,M,A,S){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=u,_[9]=d,_[13]=f,_[2]=p,_[6]=m,_[10]=y,_[14]=g,_[3]=x,_[7]=M,_[11]=A,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/$s.setFromMatrixColumn(e,0).length(),l=1/$s.setFromMatrixColumn(e,1).length(),u=1/$s.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(o),p=Math.sin(o),m=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const g=u*m,x=u*y,M=d*m,A=d*y;t[0]=f*m,t[4]=-f*y,t[8]=p,t[1]=x+M*p,t[5]=g-A*p,t[9]=-d*f,t[2]=A-g*p,t[6]=M+x*p,t[10]=u*f}else if(e.order==="YXZ"){const g=f*m,x=f*y,M=p*m,A=p*y;t[0]=g+A*d,t[4]=M*d-x,t[8]=u*p,t[1]=u*y,t[5]=u*m,t[9]=-d,t[2]=x*d-M,t[6]=A+g*d,t[10]=u*f}else if(e.order==="ZXY"){const g=f*m,x=f*y,M=p*m,A=p*y;t[0]=g-A*d,t[4]=-u*y,t[8]=M+x*d,t[1]=x+M*d,t[5]=u*m,t[9]=A-g*d,t[2]=-u*p,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const g=u*m,x=u*y,M=d*m,A=d*y;t[0]=f*m,t[4]=M*p-x,t[8]=g*p+A,t[1]=f*y,t[5]=A*p+g,t[9]=x*p-M,t[2]=-p,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const g=u*f,x=u*p,M=d*f,A=d*p;t[0]=f*m,t[4]=A-g*y,t[8]=M*y+x,t[1]=y,t[5]=u*m,t[9]=-d*m,t[2]=-p*m,t[6]=x*y+M,t[10]=g-A*y}else if(e.order==="XZY"){const g=u*f,x=u*p,M=d*f,A=d*p;t[0]=f*m,t[4]=-y,t[8]=p*m,t[1]=g*y+A,t[5]=u*m,t[9]=x*y-M,t[2]=M*y-x,t[6]=d*m,t[10]=A*y+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(My,e,Ey)}lookAt(e,t,r){const o=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ur.crossVectors(r,ti),Ur.lengthSq()===0&&(Math.abs(r.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ur.crossVectors(r,ti)),Ur.normalize(),Fl.crossVectors(ti,Ur),o[0]=Ur.x,o[4]=Fl.x,o[8]=ti.x,o[1]=Ur.y,o[5]=Fl.y,o[9]=ti.y,o[2]=Ur.z,o[6]=Fl.z,o[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],p=r[12],m=r[1],y=r[5],g=r[9],x=r[13],M=r[2],A=r[6],S=r[10],_=r[14],L=r[3],C=r[7],T=r[11],j=r[15],U=o[0],F=o[4],D=o[8],N=o[12],E=o[1],B=o[5],re=o[9],Q=o[13],fe=o[2],ne=o[6],Z=o[10],J=o[14],V=o[3],pe=o[7],ue=o[11],z=o[15];return l[0]=u*U+d*E+f*fe+p*V,l[4]=u*F+d*B+f*ne+p*pe,l[8]=u*D+d*re+f*Z+p*ue,l[12]=u*N+d*Q+f*J+p*z,l[1]=m*U+y*E+g*fe+x*V,l[5]=m*F+y*B+g*ne+x*pe,l[9]=m*D+y*re+g*Z+x*ue,l[13]=m*N+y*Q+g*J+x*z,l[2]=M*U+A*E+S*fe+_*V,l[6]=M*F+A*B+S*ne+_*pe,l[10]=M*D+A*re+S*Z+_*ue,l[14]=M*N+A*Q+S*J+_*z,l[3]=L*U+C*E+T*fe+j*V,l[7]=L*F+C*B+T*ne+j*pe,l[11]=L*D+C*re+T*Z+j*ue,l[15]=L*N+C*Q+T*J+j*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],f=e[9],p=e[13],m=e[2],y=e[6],g=e[10],x=e[14],M=e[3],A=e[7],S=e[11],_=e[15];return M*(+l*f*y-o*p*y-l*d*g+r*p*g+o*d*x-r*f*x)+A*(+t*f*x-t*p*g+l*u*g-o*u*x+o*p*m-l*f*m)+S*(+t*p*y-t*d*x-l*u*y+r*u*x+l*d*m-r*p*m)+_*(-o*d*m-t*f*y+t*d*g+o*u*y-r*u*g+r*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],y=e[9],g=e[10],x=e[11],M=e[12],A=e[13],S=e[14],_=e[15],L=y*S*p-A*g*p+A*f*x-d*S*x-y*f*_+d*g*_,C=M*g*p-m*S*p-M*f*x+u*S*x+m*f*_-u*g*_,T=m*A*p-M*y*p+M*d*x-u*A*x-m*d*_+u*y*_,j=M*y*f-m*A*f-M*d*g+u*A*g+m*d*S-u*y*S,U=t*L+r*C+o*T+l*j;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/U;return e[0]=L*F,e[1]=(A*g*l-y*S*l-A*o*x+r*S*x+y*o*_-r*g*_)*F,e[2]=(d*S*l-A*f*l+A*o*p-r*S*p-d*o*_+r*f*_)*F,e[3]=(y*f*l-d*g*l-y*o*p+r*g*p+d*o*x-r*f*x)*F,e[4]=C*F,e[5]=(m*S*l-M*g*l+M*o*x-t*S*x-m*o*_+t*g*_)*F,e[6]=(M*f*l-u*S*l-M*o*p+t*S*p+u*o*_-t*f*_)*F,e[7]=(u*g*l-m*f*l+m*o*p-t*g*p-u*o*x+t*f*x)*F,e[8]=T*F,e[9]=(M*y*l-m*A*l-M*r*x+t*A*x+m*r*_-t*y*_)*F,e[10]=(u*A*l-M*d*l+M*r*p-t*A*p-u*r*_+t*d*_)*F,e[11]=(m*d*l-u*y*l-m*r*p+t*y*p+u*r*x-t*d*x)*F,e[12]=j*F,e[13]=(m*A*o-M*y*o+M*r*g-t*A*g-m*r*S+t*y*S)*F,e[14]=(M*d*o-u*A*o-M*r*f+t*A*f+u*r*S-t*d*S)*F,e[15]=(u*y*o-m*d*o+m*r*f-t*y*f-u*r*g+t*d*g)*F,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,p=l*u,m=l*d;return this.set(p*u+r,p*d-o*f,p*f+o*d,0,p*d+o*f,m*d+r,m*f-o*u,0,p*f-o*d,m*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,p=l+l,m=u+u,y=d+d,g=l*p,x=l*m,M=l*y,A=u*m,S=u*y,_=d*y,L=f*p,C=f*m,T=f*y,j=r.x,U=r.y,F=r.z;return o[0]=(1-(A+_))*j,o[1]=(x+T)*j,o[2]=(M-C)*j,o[3]=0,o[4]=(x-T)*U,o[5]=(1-(g+_))*U,o[6]=(S+L)*U,o[7]=0,o[8]=(M+C)*F,o[9]=(S-L)*F,o[10]=(1-(g+A))*F,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=$s.set(o[0],o[1],o[2]).length();const u=$s.set(o[4],o[5],o[6]).length(),d=$s.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ci.copy(this);const p=1/l,m=1/u,y=1/d;return Ci.elements[0]*=p,Ci.elements[1]*=p,Ci.elements[2]*=p,Ci.elements[4]*=m,Ci.elements[5]*=m,Ci.elements[6]*=m,Ci.elements[8]*=y,Ci.elements[9]*=y,Ci.elements[10]*=y,t.setFromRotationMatrix(Ci),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=cr){const f=this.elements,p=2*l/(t-e),m=2*l/(r-o),y=(t+e)/(t-e),g=(r+o)/(r-o);let x,M;if(d===cr)x=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(d===gc)x=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=p,f[4]=0,f[8]=y,f[12]=0,f[1]=0,f[5]=m,f[9]=g,f[13]=0,f[2]=0,f[6]=0,f[10]=x,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=cr){const f=this.elements,p=1/(t-e),m=1/(r-o),y=1/(u-l),g=(t+e)*p,x=(r+o)*m;let M,A;if(d===cr)M=(u+l)*y,A=-2*y;else if(d===gc)M=l*y,A=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-g,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-x,f[2]=0,f[6]=0,f[10]=A,f[14]=-M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const $s=new G,Ci=new qt,My=new G(0,0,0),Ey=new G(1,1,1),Ur=new G,Fl=new G,ti=new G,o0=new qt,a0=new wa;class Gi{constructor(e=0,t=0,r=0,o=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],f=o[1],p=o[5],m=o[9],y=o[2],g=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(wn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(wn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-y,x),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-wn(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(wn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,p),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return a0.setFromEuler(this),this.setFromQuaternion(a0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Lg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wy=0;const l0=new G,Zs=new wa,rr=new qt,Ol=new G,sa=new G,Ty=new G,Ay=new wa,c0=new G(1,0,0),u0=new G(0,1,0),d0=new G(0,0,1),f0={type:"added"},Cy={type:"removed"},Ks={type:"childadded",child:null},yd={type:"childremoved",child:null};class hn extends Eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new G,t=new Gi,r=new wa,o=new G(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new qt},normalMatrix:{value:new At}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(c0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,t){return l0.copy(e).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(c0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Ol.copy(e):Ol.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(sa,Ol,this.up):rr.lookAt(Ol,sa,this.up),this.quaternion.setFromRotationMatrix(rr),o&&(rr.extractRotation(o.matrixWorld),Zs.setFromRotationMatrix(rr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(f0),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cy),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(f0),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Ty),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Ay,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let p=0,m=f.length;p<m;p++){const y=f[p];l(e.shapes,y)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(l(e.materials,this.material[f]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];o.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),p=u(e.textures),m=u(e.images),y=u(e.shapes),g=u(e.skeletons),x=u(e.animations),M=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),m.length>0&&(r.images=m),y.length>0&&(r.shapes=y),g.length>0&&(r.skeletons=g),x.length>0&&(r.animations=x),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(d){const f=[];for(const p in d){const m=d[p];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}hn.DEFAULT_UP=new G(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new G,sr=new G,Sd=new G,or=new G,Js=new G,Qs=new G,h0=new G,Md=new G,Ed=new G,wd=new G,Td=new tn,Ad=new tn,Cd=new tn;class pi{constructor(e=new G,t=new G,r=new G){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),bi.subVectors(e,t),o.cross(bi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){bi.subVectors(o,t),sr.subVectors(r,t),Sd.subVectors(e,t);const u=bi.dot(bi),d=bi.dot(sr),f=bi.dot(Sd),p=sr.dot(sr),m=sr.dot(Sd),y=u*p-d*d;if(y===0)return l.set(0,0,0),null;const g=1/y,x=(p*f-d*m)*g,M=(u*m-d*f)*g;return l.set(1-x-M,M,x)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,r,o,l,u,d,f){return this.getBarycoord(e,t,r,o,or)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,or.x),f.addScaledVector(u,or.y),f.addScaledVector(d,or.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return Td.setScalar(0),Ad.setScalar(0),Cd.setScalar(0),Td.fromBufferAttribute(e,t),Ad.fromBufferAttribute(e,r),Cd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Td,l.x),u.addScaledVector(Ad,l.y),u.addScaledVector(Cd,l.z),u}static isFrontFacing(e,t,r,o){return bi.subVectors(r,t),sr.subVectors(e,t),bi.cross(sr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),bi.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return pi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;Js.subVectors(o,r),Qs.subVectors(l,r),Md.subVectors(e,r);const f=Js.dot(Md),p=Qs.dot(Md);if(f<=0&&p<=0)return t.copy(r);Ed.subVectors(e,o);const m=Js.dot(Ed),y=Qs.dot(Ed);if(m>=0&&y<=m)return t.copy(o);const g=f*y-m*p;if(g<=0&&f>=0&&m<=0)return u=f/(f-m),t.copy(r).addScaledVector(Js,u);wd.subVectors(e,l);const x=Js.dot(wd),M=Qs.dot(wd);if(M>=0&&x<=M)return t.copy(l);const A=x*p-f*M;if(A<=0&&p>=0&&M<=0)return d=p/(p-M),t.copy(r).addScaledVector(Qs,d);const S=m*M-x*y;if(S<=0&&y-m>=0&&x-M>=0)return h0.subVectors(l,o),d=(y-m)/(y-m+(x-M)),t.copy(o).addScaledVector(h0,d);const _=1/(S+A+g);return u=A*_,d=g*_,t.copy(r).addScaledVector(Js,u).addScaledVector(Qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function bd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Rt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Dt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Dt.workingColorSpace){if(e=dy(e,1),t=wn(t,0,1),r=wn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=bd(u,l,e+1/3),this.g=bd(u,l,e),this.b=bd(u,l,e-1/3)}return Dt.toWorkingColorSpace(this,o),this}setStyle(e,t=Yn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const r=Ng[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Dt.fromWorkingColorSpace(Nn.copy(this),e),Math.round(wn(Nn.r*255,0,255))*65536+Math.round(wn(Nn.g*255,0,255))*256+Math.round(wn(Nn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Nn.copy(this),t);const r=Nn.r,o=Nn.g,l=Nn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let f,p;const m=(d+u)/2;if(d===u)f=0,p=0;else{const y=u-d;switch(p=m<=.5?y/(u+d):y/(2-u-d),u){case r:f=(o-l)/y+(o<l?6:0);break;case o:f=(l-r)/y+2;break;case l:f=(r-o)/y+4;break}f/=6}return e.h=f,e.s=p,e.l=m,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Yn){Dt.fromWorkingColorSpace(Nn.copy(this),e);const t=Nn.r,r=Nn.g,o=Nn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(kl);const r=dd(Fr.h,kl.h,t),o=dd(Fr.s,kl.s,t),l=dd(Fr.l,kl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Rt;Rt.NAMES=Ng;let by=0;class ys extends Eo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=ur(),this.name="",this.blending=ho,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Qd,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(r.blending=this.blending),this.side!==Hr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Jd&&(r.blendSrc=this.blendSrc),this.blendDst!==Qd&&(r.blendDst=this.blendDst),this.blendEquation!==fs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Km&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ih extends ys{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=fg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const an=new G,zl=new Be;class gi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=kf,this.updateRanges=[],this.gpuType=lr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Bi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ht(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),r=Ht(r,this.array),o=Ht(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),r=Ht(r,this.array),o=Ht(o,this.array),l=Ht(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kf&&(e.usage=this.usage),e}}class Ig extends gi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Dg extends gi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class zt extends gi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Ry=0;const di=new qt,Rd=new hn,eo=new G,ni=new Ta,oa=new Ta,xn=new G;class yn extends Eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cg(e)?Dg:Ig)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new At().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,r){return di.makeTranslation(e,t,r),this.applyMatrix4(di),this}scale(e,t,r){return di.makeScale(e,t,r),this.applyMatrix4(di),this}lookAt(e){return Rd.lookAt(e),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new zt(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ni.setFromBufferAttribute(l),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const r=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];oa.setFromBufferAttribute(d),this.morphTargetsRelative?(xn.addVectors(ni.min,oa.min),ni.expandByPoint(xn),xn.addVectors(ni.max,oa.max),ni.expandByPoint(xn)):(ni.expandByPoint(oa.min),ni.expandByPoint(oa.max))}ni.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)xn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(xn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++)xn.fromBufferAttribute(d,p),f&&(eo.fromBufferAttribute(e,p),xn.add(eo)),o=Math.max(o,r.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let D=0;D<r.count;D++)d[D]=new G,f[D]=new G;const p=new G,m=new G,y=new G,g=new Be,x=new Be,M=new Be,A=new G,S=new G;function _(D,N,E){p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,N),y.fromBufferAttribute(r,E),g.fromBufferAttribute(l,D),x.fromBufferAttribute(l,N),M.fromBufferAttribute(l,E),m.sub(p),y.sub(p),x.sub(g),M.sub(g);const B=1/(x.x*M.y-M.x*x.y);isFinite(B)&&(A.copy(m).multiplyScalar(M.y).addScaledVector(y,-x.y).multiplyScalar(B),S.copy(y).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(B),d[D].add(A),d[N].add(A),d[E].add(A),f[D].add(S),f[N].add(S),f[E].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let D=0,N=L.length;D<N;++D){const E=L[D],B=E.start,re=E.count;for(let Q=B,fe=B+re;Q<fe;Q+=3)_(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const C=new G,T=new G,j=new G,U=new G;function F(D){j.fromBufferAttribute(o,D),U.copy(j);const N=d[D];C.copy(N),C.sub(j.multiplyScalar(j.dot(N))).normalize(),T.crossVectors(U,N);const B=T.dot(f[D])<0?-1:1;u.setXYZW(D,C.x,C.y,C.z,B)}for(let D=0,N=L.length;D<N;++D){const E=L[D],B=E.start,re=E.count;for(let Q=B,fe=B+re;Q<fe;Q+=3)F(e.getX(Q+0)),F(e.getX(Q+1)),F(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,x=r.count;g<x;g++)r.setXYZ(g,0,0,0);const o=new G,l=new G,u=new G,d=new G,f=new G,p=new G,m=new G,y=new G;if(e)for(let g=0,x=e.count;g<x;g+=3){const M=e.getX(g+0),A=e.getX(g+1),S=e.getX(g+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,A),u.fromBufferAttribute(t,S),m.subVectors(u,l),y.subVectors(o,l),m.cross(y),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,S),d.add(m),f.add(m),p.add(m),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(A,f.x,f.y,f.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let g=0,x=t.count;g<x;g+=3)o.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),m.subVectors(u,l),y.subVectors(o,l),m.cross(y),r.setXYZ(g+0,m.x,m.y,m.z),r.setXYZ(g+1,m.x,m.y,m.z),r.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(d,f){const p=d.array,m=d.itemSize,y=d.normalized,g=new p.constructor(f.length*m);let x=0,M=0;for(let A=0,S=f.length;A<S;A++){d.isInterleavedBufferAttribute?x=f[A]*d.data.stride+d.offset:x=f[A]*m;for(let _=0;_<m;_++)g[M++]=p[x++]}return new gi(g,m,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yn,r=this.index.array,o=this.attributes;for(const d in o){const f=o[d],p=e(f,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const f=[],p=l[d];for(let m=0,y=p.length;m<y;m++){const g=p[m],x=e(g,r);f.push(x)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],m=[];for(let y=0,g=p.length;y<g;y++){const x=p[y];m.push(x.toJSON(e.data))}m.length>0&&(o[f]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const p in o){const m=o[p];this.setAttribute(p,m.clone(t))}const l=e.morphAttributes;for(const p in l){const m=[],y=l[p];for(let g=0,x=y.length;g<x;g++)m.push(y[g].clone(t));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,m=u.length;p<m;p++){const y=u[p];this.addGroup(y.start,y.count,y.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const p0=new qt,os=new Pg,Bl=new wc,m0=new G,Vl=new G,Hl=new G,Gl=new G,Pd=new G,Wl=new G,g0=new G,jl=new G;class Re extends hn{constructor(e=new yn,t=new ih){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Wl.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const m=d[f],y=l[f];m!==0&&(Pd.fromBufferAttribute(y,e),u?Wl.addScaledVector(Pd,m):Wl.addScaledVector(Pd.sub(t),m))}t.add(Wl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Bl.copy(r.boundingSphere),Bl.applyMatrix4(l),os.copy(e.ray).recast(e.near),!(Bl.containsPoint(os.origin)===!1&&(os.intersectSphere(Bl,m0)===null||os.origin.distanceToSquared(m0)>(e.far-e.near)**2))&&(p0.copy(l).invert(),os.copy(e.ray).applyMatrix4(p0),!(r.boundingBox!==null&&os.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,p=l.attributes.uv,m=l.attributes.uv1,y=l.attributes.normal,g=l.groups,x=l.drawRange;if(d!==null)if(Array.isArray(u))for(let M=0,A=g.length;M<A;M++){const S=g[M],_=u[S.materialIndex],L=Math.max(S.start,x.start),C=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let T=L,j=C;T<j;T+=3){const U=d.getX(T),F=d.getX(T+1),D=d.getX(T+2);o=Xl(this,_,e,r,p,m,y,U,F,D),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),A=Math.min(d.count,x.start+x.count);for(let S=M,_=A;S<_;S+=3){const L=d.getX(S),C=d.getX(S+1),T=d.getX(S+2);o=Xl(this,u,e,r,p,m,y,L,C,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let M=0,A=g.length;M<A;M++){const S=g[M],_=u[S.materialIndex],L=Math.max(S.start,x.start),C=Math.min(f.count,Math.min(S.start+S.count,x.start+x.count));for(let T=L,j=C;T<j;T+=3){const U=T,F=T+1,D=T+2;o=Xl(this,_,e,r,p,m,y,U,F,D),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),A=Math.min(f.count,x.start+x.count);for(let S=M,_=A;S<_;S+=3){const L=S,C=S+1,T=S+2;o=Xl(this,u,e,r,p,m,y,L,C,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function Py(s,e,t,r,o,l,u,d){let f;if(e.side===$n?f=r.intersectTriangle(u,l,o,!0,d):f=r.intersectTriangle(o,l,u,e.side===Hr,d),f===null)return null;jl.copy(d),jl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(jl);return p<t.near||p>t.far?null:{distance:p,point:jl.clone(),object:s}}function Xl(s,e,t,r,o,l,u,d,f,p){s.getVertexPosition(d,Vl),s.getVertexPosition(f,Hl),s.getVertexPosition(p,Gl);const m=Py(s,e,t,r,Vl,Hl,Gl,g0);if(m){const y=new G;pi.getBarycoord(g0,Vl,Hl,Gl,y),o&&(m.uv=pi.getInterpolatedAttribute(o,d,f,p,y,new Be)),l&&(m.uv1=pi.getInterpolatedAttribute(l,d,f,p,y,new Be)),u&&(m.normal=pi.getInterpolatedAttribute(u,d,f,p,y,new G),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const g={a:d,b:f,c:p,normal:new G,materialIndex:0};pi.getNormal(Vl,Hl,Gl,g.normal),m.face=g,m.barycoord=y}return m}class $t extends yn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],m=[],y=[];let g=0,x=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(m,3)),this.setAttribute("uv",new zt(y,2));function M(A,S,_,L,C,T,j,U,F,D,N){const E=T/F,B=j/D,re=T/2,Q=j/2,fe=U/2,ne=F+1,Z=D+1;let J=0,V=0;const pe=new G;for(let ue=0;ue<Z;ue++){const z=ue*B-Q;for(let ce=0;ce<ne;ce++){const He=ce*E-re;pe[A]=He*L,pe[S]=z*C,pe[_]=fe,p.push(pe.x,pe.y,pe.z),pe[A]=0,pe[S]=0,pe[_]=U>0?1:-1,m.push(pe.x,pe.y,pe.z),y.push(ce/F),y.push(1-ue/D),J+=1}}for(let ue=0;ue<D;ue++)for(let z=0;z<F;z++){const ce=g+z+ne*ue,He=g+z+ne*(ue+1),ie=g+(z+1)+ne*(ue+1),ve=g+(z+1)+ne*ue;f.push(ce,He,ve),f.push(He,ie,ve),V+=6}d.addGroup(x,V,N),x+=V,g+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function So(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function kn(s){const e={};for(let t=0;t<s.length;t++){const r=So(s[t]);for(const o in r)e[o]=r[o]}return e}function Ly(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ug(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Ny={clone:So,merge:kn};var Iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gr extends ys{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iy,this.fragmentShader=Dy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=Ly(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Fg extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=cr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Or=new G,v0=new Be,_0=new Be;class hi extends Fg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ud*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zf*2*Math.atan(Math.tan(ud*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Or.x,Or.y).multiplyScalar(-e/Or.z),Or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Or.x,Or.y).multiplyScalar(-e/Or.z)}getViewSize(e,t){return this.getViewBounds(e,v0,_0),t.subVectors(_0,v0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ud*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/p,o*=u.width/f,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const to=-90,no=1;class Uy extends hn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new hi(to,no,e,t);o.layers=this.layers,this.add(o);const l=new hi(to,no,e,t);l.layers=this.layers,this.add(l);const u=new hi(to,no,e,t);u.layers=this.layers,this.add(u);const d=new hi(to,no,e,t);d.layers=this.layers,this.add(d);const f=new hi(to,no,e,t);f.layers=this.layers,this.add(f);const p=new hi(to,no,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,f]=t;for(const p of t)this.remove(p);if(e===cr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===gc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,p,m]=this.children,y=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,f),e.setRenderTarget(r,4,o),e.render(t,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(y,g,x),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Og extends zn{constructor(e,t,r,o,l,u,d,f,p,m){e=e!==void 0?e:[],t=t!==void 0?t:vo,super(e,t,r,o,l,u,d,f,p,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fy extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Og(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new $t(5,5,5),l=new Gr({name:"CubemapFromEquirect",uniforms:So(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:$n,blending:zr});l.uniforms.tEquirect.value=t;const u=new Re(o,l),d=t.minFilter;return t.minFilter===ms&&(t.minFilter=Vi),new Uy(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Ld=new G,Oy=new G,ky=new At;class us{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Ld.subVectors(r,t).cross(Oy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Ld),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||ky.getNormalMatrix(e),o=this.coplanarPoint(Ld).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new wc,ql=new G;class rh{constructor(e=new us,t=new us,r=new us,o=new us,l=new us,u=new us){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=cr){const r=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],f=o[3],p=o[4],m=o[5],y=o[6],g=o[7],x=o[8],M=o[9],A=o[10],S=o[11],_=o[12],L=o[13],C=o[14],T=o[15];if(r[0].setComponents(f-l,g-p,S-x,T-_).normalize(),r[1].setComponents(f+l,g+p,S+x,T+_).normalize(),r[2].setComponents(f+u,g+m,S+M,T+L).normalize(),r[3].setComponents(f-u,g-m,S-M,T-L).normalize(),r[4].setComponents(f-d,g-y,S-A,T-C).normalize(),t===cr)r[5].setComponents(f+d,g+y,S+A,T+C).normalize();else if(t===gc)r[5].setComponents(d,y,A,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(ql.x=o.normal.x>0?e.max.x:e.min.x,ql.y=o.normal.y>0?e.max.y:e.min.y,ql.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kg(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function zy(s){const e=new WeakMap;function t(d,f){const p=d.array,m=d.usage,y=p.byteLength,g=s.createBuffer();s.bindBuffer(f,g),s.bufferData(f,p,m),d.onUploadCallback();let x;if(p instanceof Float32Array)x=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=s.SHORT;else if(p instanceof Uint32Array)x=s.UNSIGNED_INT;else if(p instanceof Int32Array)x=s.INT;else if(p instanceof Int8Array)x=s.BYTE;else if(p instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:y}}function r(d,f,p){const m=f.array,y=f.updateRanges;if(s.bindBuffer(p,d),y.length===0)s.bufferSubData(p,0,m);else{y.sort((x,M)=>x.start-M.start);let g=0;for(let x=1;x<y.length;x++){const M=y[g],A=y[x];A.start<=M.start+M.count+1?M.count=Math.max(M.count,A.start+A.count-M.start):(++g,y[g]=A)}y.length=g+1;for(let x=0,M=y.length;x<M;x++){const A=y[x];s.bufferSubData(p,A.start*m.BYTES_PER_ELEMENT,m,A.start,A.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,f),p.version=d.version}}return{get:o,remove:l,update:u}}class Aa extends yn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(o),p=d+1,m=f+1,y=e/d,g=t/f,x=[],M=[],A=[],S=[];for(let _=0;_<m;_++){const L=_*g-u;for(let C=0;C<p;C++){const T=C*y-l;M.push(T,-L,0),A.push(0,0,1),S.push(C/d),S.push(1-_/f)}}for(let _=0;_<f;_++)for(let L=0;L<d;L++){const C=L+p*_,T=L+p*(_+1),j=L+1+p*(_+1),U=L+1+p*_;x.push(C,T,U),x.push(T,j,U)}this.setIndex(x),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(A,3)),this.setAttribute("uv",new zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.width,e.height,e.widthSegments,e.heightSegments)}}var By=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vy=`#ifdef USE_ALPHAHASH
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
#endif`,Hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xy=`#ifdef USE_AOMAP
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
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yy=`#ifdef USE_BATCHING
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
#endif`,$y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ky=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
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
#endif`,e1=`#ifdef USE_BUMPMAP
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c1=`#define PI 3.141592653589793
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
} // validated`,u1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L1=`uniform bool receiveShadow;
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
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,I1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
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
#endif`,k1=`struct PhysicalMaterial {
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
}`,z1=`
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tS=`#ifdef USE_MORPHTARGETS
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
#endif`,nS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lS=`#ifdef USE_NORMALMAP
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
#endif`,cS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_S=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ES=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wS=`float getShadowMask() {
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
}`,TS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AS=`#ifdef USE_SKINNING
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
#endif`,CS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bS=`#ifdef USE_SKINNING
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
#endif`,RS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,IS=`#ifdef USE_TRANSMISSION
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
#endif`,DS=`#ifdef USE_TRANSMISSION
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
#endif`,US=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BS=`uniform sampler2D t2D;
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
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jS=`#include <common>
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
}`,XS=`#if DEPTH_PACKING == 3200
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
}`,qS=`#define DISTANCE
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
}`,YS=`#define DISTANCE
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
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KS=`uniform float scale;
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
}`,JS=`uniform vec3 diffuse;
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
}`,QS=`#include <common>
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#define LAMBERT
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
}`,nM=`#define LAMBERT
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
}`,iM=`#define MATCAP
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
}`,rM=`#define MATCAP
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
}`,sM=`#define NORMAL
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
}`,oM=`#define NORMAL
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
}`,aM=`#define PHONG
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
}`,lM=`#define PHONG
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
}`,cM=`#define STANDARD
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
}`,uM=`#define STANDARD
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
}`,dM=`#define TOON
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
}`,fM=`#define TOON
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
}`,hM=`uniform float size;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,_M=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:By,alphahash_pars_fragment:Vy,alphamap_fragment:Hy,alphamap_pars_fragment:Gy,alphatest_fragment:Wy,alphatest_pars_fragment:jy,aomap_fragment:Xy,aomap_pars_fragment:qy,batching_pars_vertex:Yy,batching_vertex:$y,begin_vertex:Zy,beginnormal_vertex:Ky,bsdfs:Jy,iridescence_fragment:Qy,bumpmap_pars_fragment:e1,clipping_planes_fragment:t1,clipping_planes_pars_fragment:n1,clipping_planes_pars_vertex:i1,clipping_planes_vertex:r1,color_fragment:s1,color_pars_fragment:o1,color_pars_vertex:a1,color_vertex:l1,common:c1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:d1,displacementmap_pars_vertex:f1,displacementmap_vertex:h1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:v1,envmap_fragment:_1,envmap_common_pars_fragment:x1,envmap_pars_fragment:y1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:N1,envmap_vertex:M1,fog_vertex:E1,fog_pars_vertex:w1,fog_fragment:T1,fog_pars_fragment:A1,gradientmap_pars_fragment:C1,lightmap_pars_fragment:b1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:P1,lights_pars_begin:L1,lights_toon_fragment:I1,lights_toon_pars_fragment:D1,lights_phong_fragment:U1,lights_phong_pars_fragment:F1,lights_physical_fragment:O1,lights_physical_pars_fragment:k1,lights_fragment_begin:z1,lights_fragment_maps:B1,lights_fragment_end:V1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:j1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:$1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:K1,morphinstance_vertex:J1,morphcolor_vertex:Q1,morphnormal_vertex:eS,morphtarget_pars_vertex:tS,morphtarget_vertex:nS,normal_fragment_begin:iS,normal_fragment_maps:rS,normal_pars_fragment:sS,normal_pars_vertex:oS,normal_vertex:aS,normalmap_pars_fragment:lS,clearcoat_normal_fragment_begin:cS,clearcoat_normal_fragment_maps:uS,clearcoat_pars_fragment:dS,iridescence_pars_fragment:fS,opaque_fragment:hS,packing:pS,premultiplied_alpha_fragment:mS,project_vertex:gS,dithering_fragment:vS,dithering_pars_fragment:_S,roughnessmap_fragment:xS,roughnessmap_pars_fragment:yS,shadowmap_pars_fragment:SS,shadowmap_pars_vertex:MS,shadowmap_vertex:ES,shadowmask_pars_fragment:wS,skinbase_vertex:TS,skinning_pars_vertex:AS,skinning_vertex:CS,skinnormal_vertex:bS,specularmap_fragment:RS,specularmap_pars_fragment:PS,tonemapping_fragment:LS,tonemapping_pars_fragment:NS,transmission_fragment:IS,transmission_pars_fragment:DS,uv_pars_fragment:US,uv_pars_vertex:FS,uv_vertex:OS,worldpos_vertex:kS,background_vert:zS,background_frag:BS,backgroundCube_vert:VS,backgroundCube_frag:HS,cube_vert:GS,cube_frag:WS,depth_vert:jS,depth_frag:XS,distanceRGBA_vert:qS,distanceRGBA_frag:YS,equirect_vert:$S,equirect_frag:ZS,linedashed_vert:KS,linedashed_frag:JS,meshbasic_vert:QS,meshbasic_frag:eM,meshlambert_vert:tM,meshlambert_frag:nM,meshmatcap_vert:iM,meshmatcap_frag:rM,meshnormal_vert:sM,meshnormal_frag:oM,meshphong_vert:aM,meshphong_frag:lM,meshphysical_vert:cM,meshphysical_frag:uM,meshtoon_vert:dM,meshtoon_frag:fM,points_vert:hM,points_frag:pM,shadow_vert:mM,shadow_frag:gM,sprite_vert:vM,sprite_frag:_M},$e={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ki={basic:{uniforms:kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:kn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:kn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:kn([$e.points,$e.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:kn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:kn([$e.common,$e.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:kn([$e.sprite,$e.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:kn([$e.common,$e.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:kn([$e.lights,$e.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};ki.physical={uniforms:kn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const Yl={r:0,b:0,g:0},ls=new Gi,xM=new qt;function yM(s,e,t,r,o,l,u){const d=new Rt(0);let f=l===!0?0:1,p,m,y=null,g=0,x=null;function M(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?t:e).get(C)),C}function A(L){let C=!1;const T=M(L);T===null?_(d,f):T&&T.isColor&&(_(T,1),C=!0);const j=s.xr.getEnvironmentBlendMode();j==="additive"?r.buffers.color.setClear(0,0,0,1,u):j==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(L,C){const T=M(C);T&&(T.isCubeTexture||T.mapping===Mc)?(m===void 0&&(m=new Re(new $t(1,1,1),new Gr({name:"BackgroundCubeMaterial",uniforms:So(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(j,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),ls.copy(C.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.material.uniforms.envMap.value=T,m.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(xM.makeRotationFromEuler(ls)),m.material.toneMapped=Dt.getTransfer(T.colorSpace)!==Vt,(y!==T||g!==T.version||x!==s.toneMapping)&&(m.material.needsUpdate=!0,y=T,g=T.version,x=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null)):T&&T.isTexture&&(p===void 0&&(p=new Re(new Aa(2,2),new Gr({name:"BackgroundMaterial",uniforms:So(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=T,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.toneMapped=Dt.getTransfer(T.colorSpace)!==Vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),p.material.uniforms.uvTransform.value.copy(T.matrix),(y!==T||g!==T.version||x!==s.toneMapping)&&(p.material.needsUpdate=!0,y=T,g=T.version,x=s.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null))}function _(L,C){L.getRGB(Yl,Ug(s)),r.buffers.color.setClear(Yl.r,Yl.g,Yl.b,C,u)}return{getClearColor:function(){return d},setClearColor:function(L,C=1){d.set(L),f=C,_(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(L){f=L,_(d,f)},render:A,addToRenderList:S}}function SM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=g(null);let l=o,u=!1;function d(E,B,re,Q,fe){let ne=!1;const Z=y(Q,re,B);l!==Z&&(l=Z,p(l.object)),ne=x(E,Q,re,fe),ne&&M(E,Q,re,fe),fe!==null&&e.update(fe,s.ELEMENT_ARRAY_BUFFER),(ne||u)&&(u=!1,T(E,B,re,Q),fe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function f(){return s.createVertexArray()}function p(E){return s.bindVertexArray(E)}function m(E){return s.deleteVertexArray(E)}function y(E,B,re){const Q=re.wireframe===!0;let fe=r[E.id];fe===void 0&&(fe={},r[E.id]=fe);let ne=fe[B.id];ne===void 0&&(ne={},fe[B.id]=ne);let Z=ne[Q];return Z===void 0&&(Z=g(f()),ne[Q]=Z),Z}function g(E){const B=[],re=[],Q=[];for(let fe=0;fe<t;fe++)B[fe]=0,re[fe]=0,Q[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:re,attributeDivisors:Q,object:E,attributes:{},index:null}}function x(E,B,re,Q){const fe=l.attributes,ne=B.attributes;let Z=0;const J=re.getAttributes();for(const V in J)if(J[V].location>=0){const ue=fe[V];let z=ne[V];if(z===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),ue===void 0||ue.attribute!==z||z&&ue.data!==z.data)return!0;Z++}return l.attributesNum!==Z||l.index!==Q}function M(E,B,re,Q){const fe={},ne=B.attributes;let Z=0;const J=re.getAttributes();for(const V in J)if(J[V].location>=0){let ue=ne[V];ue===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor));const z={};z.attribute=ue,ue&&ue.data&&(z.data=ue.data),fe[V]=z,Z++}l.attributes=fe,l.attributesNum=Z,l.index=Q}function A(){const E=l.newAttributes;for(let B=0,re=E.length;B<re;B++)E[B]=0}function S(E){_(E,0)}function _(E,B){const re=l.newAttributes,Q=l.enabledAttributes,fe=l.attributeDivisors;re[E]=1,Q[E]===0&&(s.enableVertexAttribArray(E),Q[E]=1),fe[E]!==B&&(s.vertexAttribDivisor(E,B),fe[E]=B)}function L(){const E=l.newAttributes,B=l.enabledAttributes;for(let re=0,Q=B.length;re<Q;re++)B[re]!==E[re]&&(s.disableVertexAttribArray(re),B[re]=0)}function C(E,B,re,Q,fe,ne,Z){Z===!0?s.vertexAttribIPointer(E,B,re,fe,ne):s.vertexAttribPointer(E,B,re,Q,fe,ne)}function T(E,B,re,Q){A();const fe=Q.attributes,ne=re.getAttributes(),Z=B.defaultAttributeValues;for(const J in ne){const V=ne[J];if(V.location>=0){let pe=fe[J];if(pe===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),pe!==void 0){const ue=pe.normalized,z=pe.itemSize,ce=e.get(pe);if(ce===void 0)continue;const He=ce.buffer,ie=ce.type,ve=ce.bytesPerElement,Pe=ie===s.INT||ie===s.UNSIGNED_INT||pe.gpuType===Kf;if(pe.isInterleavedBufferAttribute){const Se=pe.data,Fe=Se.stride,Xe=pe.offset;if(Se.isInstancedInterleavedBuffer){for(let Ze=0;Ze<V.locationSize;Ze++)_(V.location+Ze,Se.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ze=0;Ze<V.locationSize;Ze++)S(V.location+Ze);s.bindBuffer(s.ARRAY_BUFFER,He);for(let Ze=0;Ze<V.locationSize;Ze++)C(V.location+Ze,z/V.locationSize,ie,ue,Fe*ve,(Xe+z/V.locationSize*Ze)*ve,Pe)}else{if(pe.isInstancedBufferAttribute){for(let Se=0;Se<V.locationSize;Se++)_(V.location+Se,pe.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Se=0;Se<V.locationSize;Se++)S(V.location+Se);s.bindBuffer(s.ARRAY_BUFFER,He);for(let Se=0;Se<V.locationSize;Se++)C(V.location+Se,z/V.locationSize,ie,ue,z*ve,z/V.locationSize*Se*ve,Pe)}}else if(Z!==void 0){const ue=Z[J];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(V.location,ue);break;case 3:s.vertexAttrib3fv(V.location,ue);break;case 4:s.vertexAttrib4fv(V.location,ue);break;default:s.vertexAttrib1fv(V.location,ue)}}}}L()}function j(){D();for(const E in r){const B=r[E];for(const re in B){const Q=B[re];for(const fe in Q)m(Q[fe].object),delete Q[fe];delete B[re]}delete r[E]}}function U(E){if(r[E.id]===void 0)return;const B=r[E.id];for(const re in B){const Q=B[re];for(const fe in Q)m(Q[fe].object),delete Q[fe];delete B[re]}delete r[E.id]}function F(E){for(const B in r){const re=r[B];if(re[E.id]===void 0)continue;const Q=re[E.id];for(const fe in Q)m(Q[fe].object),delete Q[fe];delete re[E.id]}}function D(){N(),u=!0,l!==o&&(l=o,p(l.object))}function N(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:D,resetDefaultState:N,dispose:j,releaseStatesOfGeometry:U,releaseStatesOfProgram:F,initAttributes:A,enableAttribute:S,disableUnusedAttributes:L}}function MM(s,e,t){let r;function o(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,y){y!==0&&(s.drawArraysInstanced(r,p,m,y),t.update(m,r,y))}function d(p,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,y);let x=0;for(let M=0;M<y;M++)x+=m[M];t.update(x,r,1)}function f(p,m,y,g){if(y===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<p.length;M++)u(p[M],m[M],g[M]);else{x.multiDrawArraysInstancedWEBGL(r,p,0,m,0,g,0,y);let M=0;for(let A=0;A<y;A++)M+=m[A]*g[A];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function EM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(F){return!(F!==Pi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(F){const D=F===Ea&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==fr&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==lr&&!D)}function f(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const m=f(p);m!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",m,"instead."),p=m);const y=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),j=M>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:y,reverseDepthBuffer:g,maxTextures:x,maxVertexTextures:M,maxTextureSize:A,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:L,maxVaryings:C,maxFragmentUniforms:T,vertexTextures:j,maxSamples:U}}function wM(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new us,d=new At,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(y,g){const x=y.length!==0||g||r!==0||o;return o=g,r=y.length,x},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,g){t=m(y,g,0)},this.setState=function(y,g,x){const M=y.clippingPlanes,A=y.clipIntersection,S=y.clipShadows,_=s.get(y);if(!o||M===null||M.length===0||l&&!S)l?m(null):p();else{const L=l?0:r,C=L*4;let T=_.clippingState||null;f.value=T,T=m(M,g,C,x);for(let j=0;j!==C;++j)T[j]=t[j];_.clippingState=T,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=L}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(y,g,x,M){const A=y!==null?y.length:0;let S=null;if(A!==0){if(S=f.value,M!==!0||S===null){const _=x+A*4,L=g.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<_)&&(S=new Float32Array(_));for(let C=0,T=x;C!==A;++C,T+=4)u.copy(y[C]).applyMatrix4(L,d),u.normal.toArray(S,T),S[T+3]=u.constant}f.value=S,f.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function TM(s){let e=new WeakMap;function t(u,d){return d===lf?u.mapping=vo:d===cf&&(u.mapping=_o),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===lf||d===cf)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new Fy(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",o),t(p.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class zg extends Fg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const co=4,x0=[.125,.215,.35,.446,.526,.582],hs=20,Nd=new zg,y0=new Rt;let Id=null,Dd=0,Ud=0,Fd=!1;const ds=(1+Math.sqrt(5))/2,io=1/ds,S0=[new G(-ds,io,0),new G(ds,io,0),new G(-io,0,ds),new G(io,0,ds),new G(0,ds,-io),new G(0,ds,io),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class M0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Id=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Id,Dd,Ud),this._renderer.xr.enabled=Fd,e.scissorTest=!1,$l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Id=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Ea,format:Pi,colorSpace:Mo,depthBuffer:!1},o=E0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=E0(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=AM(l)),this._blurMaterial=CM(l,e,t)}return o}_compileMaterial(e){const t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,Nd)}_sceneToCubeUV(e,t,r,o){const d=new hi(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,g=m.toneMapping;m.getClearColor(y0),m.toneMapping=Br,m.autoClear=!1;const x=new ih({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),M=new Re(new $t,x);let A=!1;const S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,A=!0):(x.color.copy(y0),A=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(d.up.set(0,f[_],0),d.lookAt(p[_],0,0)):L===1?(d.up.set(0,0,f[_]),d.lookAt(0,p[_],0)):(d.up.set(0,f[_],0),d.lookAt(0,0,p[_]));const C=this._cubeSize;$l(o,L*C,_>2?C:0,C,C),m.setRenderTarget(o),A&&m.render(M,d),m.render(e,d)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=g,m.autoClear=y,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===vo||e.mapping===_o;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=T0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=w0());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Re(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;$l(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,Nd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=S0[(o-l-1)%S0.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,y=new Re(this._lodPlanes[o],p),g=p.uniforms,x=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*x):2*Math.PI/(2*hs-1),A=l/M,S=isFinite(l)?1+Math.floor(m*A):hs;S>hs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${hs}`);const _=[];let L=0;for(let F=0;F<hs;++F){const D=F/A,N=Math.exp(-D*D/2);_.push(N),F===0?L+=N:F<S&&(L+=2*N)}for(let F=0;F<_.length;F++)_[F]=_[F]/L;g.envMap.value=e.texture,g.samples.value=S,g.weights.value=_,g.latitudinal.value=u==="latitudinal",d&&(g.poleAxis.value=d);const{_lodMax:C}=this;g.dTheta.value=M,g.mipInt.value=C-r;const T=this._sizeLods[o],j=3*T*(o>C-co?o-C+co:0),U=4*(this._cubeSize-T);$l(t,j,U,3*T,2*T),f.setRenderTarget(t),f.render(y,Nd)}}function AM(s){const e=[],t=[],r=[];let o=s;const l=s-co+1+x0.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let f=1/d;u>s-co?f=x0[u-s+co-1]:u===0&&(f=0),r.push(f);const p=1/(d-2),m=-p,y=1+p,g=[m,m,y,m,y,y,m,m,y,y,m,y],x=6,M=6,A=3,S=2,_=1,L=new Float32Array(A*M*x),C=new Float32Array(S*M*x),T=new Float32Array(_*M*x);for(let U=0;U<x;U++){const F=U%3*2/3-1,D=U>2?0:-1,N=[F,D,0,F+2/3,D,0,F+2/3,D+1,0,F,D,0,F+2/3,D+1,0,F,D+1,0];L.set(N,A*M*U),C.set(g,S*M*U);const E=[U,U,U,U,U,U];T.set(E,_*M*U)}const j=new yn;j.setAttribute("position",new gi(L,A)),j.setAttribute("uv",new gi(C,S)),j.setAttribute("faceIndex",new gi(T,_)),e.push(j),o>co&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function E0(s,e,t){const r=new _s(s,e,t);return r.texture.mapping=Mc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function $l(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function CM(s,e,t){const r=new Float32Array(hs),o=new G(0,1,0);return new Gr({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:sh(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function w0(){return new Gr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function T0(){return new Gr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zr,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function bM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,p=f===lf||f===cf,m=f===vo||f===_o;if(p||m){let y=e.get(d);const g=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return t===null&&(t=new M0(s)),y=p?t.fromEquirectangular(d,y):t.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),y.texture;if(y!==void 0)return y.texture;{const x=d.image;return p&&x&&x.height>0||m&&x&&o(x)?(t===null&&(t=new M0(s)),y=p?t.fromEquirectangular(d):t.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),d.addEventListener("dispose",l),y.texture):null}}}return d}function o(d){let f=0;const p=6;for(let m=0;m<p;m++)d[m]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function RM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&fa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function PM(s,e,t,r){const o={},l=new WeakMap;function u(y){const g=y.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);for(const M in g.morphAttributes){const A=g.morphAttributes[M];for(let S=0,_=A.length;S<_;S++)e.remove(A[S])}g.removeEventListener("dispose",u),delete o[g.id];const x=l.get(g);x&&(e.remove(x),l.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function d(y,g){return o[g.id]===!0||(g.addEventListener("dispose",u),o[g.id]=!0,t.memory.geometries++),g}function f(y){const g=y.attributes;for(const M in g)e.update(g[M],s.ARRAY_BUFFER);const x=y.morphAttributes;for(const M in x){const A=x[M];for(let S=0,_=A.length;S<_;S++)e.update(A[S],s.ARRAY_BUFFER)}}function p(y){const g=[],x=y.index,M=y.attributes.position;let A=0;if(x!==null){const L=x.array;A=x.version;for(let C=0,T=L.length;C<T;C+=3){const j=L[C+0],U=L[C+1],F=L[C+2];g.push(j,U,U,F,F,j)}}else if(M!==void 0){const L=M.array;A=M.version;for(let C=0,T=L.length/3-1;C<T;C+=3){const j=C+0,U=C+1,F=C+2;g.push(j,U,U,F,F,j)}}else return;const S=new(Cg(g)?Dg:Ig)(g,1);S.version=A;const _=l.get(y);_&&e.remove(_),l.set(y,S)}function m(y){const g=l.get(y);if(g){const x=y.index;x!==null&&g.version<x.version&&p(y)}else p(y);return l.get(y)}return{get:d,update:f,getWireframeAttribute:m}}function LM(s,e,t){let r;function o(g){r=g}let l,u;function d(g){l=g.type,u=g.bytesPerElement}function f(g,x){s.drawElements(r,x,l,g*u),t.update(x,r,1)}function p(g,x,M){M!==0&&(s.drawElementsInstanced(r,x,l,g*u,M),t.update(x,r,M))}function m(g,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,g,0,M);let S=0;for(let _=0;_<M;_++)S+=x[_];t.update(S,r,1)}function y(g,x,M,A){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<g.length;_++)p(g[_]/u,x[_],A[_]);else{S.multiDrawElementsInstancedWEBGL(r,x,0,l,g,0,A,0,M);let _=0;for(let L=0;L<M;L++)_+=x[L]*A[L];t.update(_,r,1)}}this.setMode=o,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=m,this.renderMultiDrawInstances=y}function NM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function IM(s,e,t){const r=new WeakMap,o=new tn;function l(u,d,f){const p=u.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=m!==void 0?m.length:0;let g=r.get(d);if(g===void 0||g.count!==y){let E=function(){D.dispose(),r.delete(d),d.removeEventListener("dispose",E)};var x=E;g!==void 0&&g.texture.dispose();const M=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],C=d.morphAttributes.color||[];let T=0;M===!0&&(T=1),A===!0&&(T=2),S===!0&&(T=3);let j=d.attributes.position.count*T,U=1;j>e.maxTextureSize&&(U=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const F=new Float32Array(j*U*4*y),D=new Rg(F,j,U,y);D.type=lr,D.needsUpdate=!0;const N=T*4;for(let B=0;B<y;B++){const re=_[B],Q=L[B],fe=C[B],ne=j*U*4*B;for(let Z=0;Z<re.count;Z++){const J=Z*N;M===!0&&(o.fromBufferAttribute(re,Z),F[ne+J+0]=o.x,F[ne+J+1]=o.y,F[ne+J+2]=o.z,F[ne+J+3]=0),A===!0&&(o.fromBufferAttribute(Q,Z),F[ne+J+4]=o.x,F[ne+J+5]=o.y,F[ne+J+6]=o.z,F[ne+J+7]=0),S===!0&&(o.fromBufferAttribute(fe,Z),F[ne+J+8]=o.x,F[ne+J+9]=o.y,F[ne+J+10]=o.z,F[ne+J+11]=fe.itemSize===4?o.w:1)}}g={count:y,texture:D,size:new Be(j,U)},r.set(d,g),d.addEventListener("dispose",E)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let S=0;S<p.length;S++)M+=p[S];const A=d.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",A),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:l}}function DM(s,e,t,r){let o=new WeakMap;function l(f){const p=r.render.frame,m=f.geometry,y=e.get(f,m);if(o.get(y)!==p&&(e.update(y),o.set(y,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),o.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){const g=f.skeleton;o.get(g)!==p&&(g.update(),o.set(g,p))}return y}function u(){o=new WeakMap}function d(f){const p=f.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class Bg extends zn{constructor(e,t,r,o,l,u,d,f,p,m=po){if(m!==po&&m!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===po&&(r=vs),r===void 0&&m===yo&&(r=xo),super(null,o,l,u,d,f,m,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Li,this.minFilter=f!==void 0?f:Li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Vg=new zn,A0=new Bg(1,1),Hg=new Rg,Gg=new yy,Wg=new Og,C0=[],b0=[],R0=new Float32Array(16),P0=new Float32Array(9),L0=new Float32Array(4);function wo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=C0[o];if(l===void 0&&(l=new Float32Array(o),C0[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function pn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function mn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Tc(s,e){let t=b0[e];t===void 0&&(t=new Int32Array(e),b0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function UM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function FM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2fv(this.addr,e),mn(t,e)}}function OM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;s.uniform3fv(this.addr,e),mn(t,e)}}function kM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4fv(this.addr,e),mn(t,e)}}function zM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;L0.set(r),s.uniformMatrix2fv(this.addr,!1,L0),mn(t,r)}}function BM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;P0.set(r),s.uniformMatrix3fv(this.addr,!1,P0),mn(t,r)}}function VM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;R0.set(r),s.uniformMatrix4fv(this.addr,!1,R0),mn(t,r)}}function HM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function GM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2iv(this.addr,e),mn(t,e)}}function WM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3iv(this.addr,e),mn(t,e)}}function jM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4iv(this.addr,e),mn(t,e)}}function XM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2uiv(this.addr,e),mn(t,e)}}function YM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3uiv(this.addr,e),mn(t,e)}}function $M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4uiv(this.addr,e),mn(t,e)}}function ZM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(A0.compareFunction=Ag,l=A0):l=Vg,t.setTexture2D(e||l,o)}function KM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Gg,o)}function JM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||Wg,o)}function QM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Hg,o)}function eE(s){switch(s){case 5126:return UM;case 35664:return FM;case 35665:return OM;case 35666:return kM;case 35674:return zM;case 35675:return BM;case 35676:return VM;case 5124:case 35670:return HM;case 35667:case 35671:return GM;case 35668:case 35672:return WM;case 35669:case 35673:return jM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return QM}}function tE(s,e){s.uniform1fv(this.addr,e)}function nE(s,e){const t=wo(e,this.size,2);s.uniform2fv(this.addr,t)}function iE(s,e){const t=wo(e,this.size,3);s.uniform3fv(this.addr,t)}function rE(s,e){const t=wo(e,this.size,4);s.uniform4fv(this.addr,t)}function sE(s,e){const t=wo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function oE(s,e){const t=wo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function aE(s,e){const t=wo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lE(s,e){s.uniform1iv(this.addr,e)}function cE(s,e){s.uniform2iv(this.addr,e)}function uE(s,e){s.uniform3iv(this.addr,e)}function dE(s,e){s.uniform4iv(this.addr,e)}function fE(s,e){s.uniform1uiv(this.addr,e)}function hE(s,e){s.uniform2uiv(this.addr,e)}function pE(s,e){s.uniform3uiv(this.addr,e)}function mE(s,e){s.uniform4uiv(this.addr,e)}function gE(s,e,t){const r=this.cache,o=e.length,l=Tc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||Vg,l[u])}function vE(s,e,t){const r=this.cache,o=e.length,l=Tc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Gg,l[u])}function _E(s,e,t){const r=this.cache,o=e.length,l=Tc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||Wg,l[u])}function xE(s,e,t){const r=this.cache,o=e.length,l=Tc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Hg,l[u])}function yE(s){switch(s){case 5126:return tE;case 35664:return nE;case 35665:return iE;case 35666:return rE;case 35674:return sE;case 35675:return oE;case 35676:return aE;case 5124:case 35670:return lE;case 35667:case 35671:return cE;case 35668:case 35672:return uE;case 35669:case 35673:return dE;case 5125:return fE;case 36294:return hE;case 36295:return pE;case 36296:return mE;case 35678:case 36198:case 36298:case 36306:case 35682:return gE;case 35679:case 36299:case 36307:return vE;case 35680:case 36300:case 36308:case 36293:return _E;case 36289:case 36303:case 36311:case 36292:return xE}}class SE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=eE(t.type)}}class ME{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yE(t.type)}}class EE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Od=/(\w+)(\])?(\[|\.)?/g;function N0(s,e){s.seq.push(e),s.map[e.id]=e}function wE(s,e,t){const r=s.name,o=r.length;for(Od.lastIndex=0;;){const l=Od.exec(r),u=Od.lastIndex;let d=l[1];const f=l[2]==="]",p=l[3];if(f&&(d=d|0),p===void 0||p==="["&&u+2===o){N0(t,p===void 0?new SE(d,s,e):new ME(d,s,e));break}else{let y=t.map[d];y===void 0&&(y=new EE(d),N0(t,y)),t=y}}}class hc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);wE(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function I0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const TE=37297;let AE=0;function CE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const D0=new At;function bE(s){Dt._getMatrix(D0,Dt.workingColorSpace,s);const e=`mat3( ${D0.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case Ec:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function U0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+CE(s.getShaderSource(e),u)}else return o}function RE(s,e){const t=bE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function PE(s,e){let t;switch(e){case Yx:t="Linear";break;case $x:t="Reinhard";break;case Zx:t="Cineon";break;case hg:t="ACESFilmic";break;case Jx:t="AgX";break;case Qx:t="Neutral";break;case Kx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zl=new G;function LE(){Dt.getLuminanceCoefficients(Zl);const s=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function IE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function DE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function ha(s){return s!==""}function F0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function O0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bf(s){return s.replace(UE,OE)}const FE=new Map;function OE(s,e){let t=Ct[e];if(t===void 0){const r=FE.get(e);if(r!==void 0)t=Ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Bf(t)}const kE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(s){return s.replace(kE,zE)}function zE(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function z0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function BE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ug?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===dg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ar&&(e="SHADOWMAP_TYPE_VSM"),e}function VE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vo:case _o:e="ENVMAP_TYPE_CUBE";break;case Mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function HE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function GE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fg:e="ENVMAP_BLENDING_MULTIPLY";break;case Xx:e="ENVMAP_BLENDING_MIX";break;case qx:e="ENVMAP_BLENDING_ADD";break}return e}function WE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function jE(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=BE(t),p=VE(t),m=HE(t),y=GE(t),g=WE(t),x=NE(t),M=IE(l),A=o.createProgram();let S,_,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ha).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ha).join(`
`),_.length>0&&(_+=`
`)):(S=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),_=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMap?"#define "+y:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Br?"#define TONE_MAPPING":"",t.toneMapping!==Br?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Br?PE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,RE("linearToOutputTexel",t.outputColorSpace),LE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),u=Bf(u),u=F0(u,t),u=O0(u,t),d=Bf(d),d=F0(d,t),d=O0(d,t),u=k0(u),d=k0(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const C=L+S+u,T=L+_+d,j=I0(o,o.VERTEX_SHADER,C),U=I0(o,o.FRAGMENT_SHADER,T);o.attachShader(A,j),o.attachShader(A,U),t.index0AttributeName!==void 0?o.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(A,0,"position"),o.linkProgram(A);function F(B){if(s.debug.checkShaderErrors){const re=o.getProgramInfoLog(A).trim(),Q=o.getShaderInfoLog(j).trim(),fe=o.getShaderInfoLog(U).trim();let ne=!0,Z=!0;if(o.getProgramParameter(A,o.LINK_STATUS)===!1)if(ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,A,j,U);else{const J=U0(o,j,"vertex"),V=U0(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(A,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+re+`
`+J+`
`+V)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(Q===""||fe==="")&&(Z=!1);Z&&(B.diagnostics={runnable:ne,programLog:re,vertexShader:{log:Q,prefix:S},fragmentShader:{log:fe,prefix:_}})}o.deleteShader(j),o.deleteShader(U),D=new hc(o,A),N=DE(o,A)}let D;this.getUniforms=function(){return D===void 0&&F(this),D};let N;this.getAttributes=function(){return N===void 0&&F(this),N};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=o.getProgramParameter(A,TE)),E},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AE++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=j,this.fragmentShader=U,this}let XE=0;class qE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new YE(e),t.set(e,r)),r}}class YE{constructor(e){this.id=XE++,this.code=e,this.usedTimes=0}}function $E(s,e,t,r,o,l,u){const d=new Lg,f=new qE,p=new Set,m=[],y=o.logarithmicDepthBuffer,g=o.vertexTextures;let x=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(N){return p.add(N),N===0?"uv":`uv${N}`}function S(N,E,B,re,Q){const fe=re.fog,ne=Q.geometry,Z=N.isMeshStandardMaterial?re.environment:null,J=(N.isMeshStandardMaterial?t:e).get(N.envMap||Z),V=J&&J.mapping===Mc?J.image.height:null,pe=M[N.type];N.precision!==null&&(x=o.getMaxPrecision(N.precision),x!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",x,"instead."));const ue=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,z=ue!==void 0?ue.length:0;let ce=0;ne.morphAttributes.position!==void 0&&(ce=1),ne.morphAttributes.normal!==void 0&&(ce=2),ne.morphAttributes.color!==void 0&&(ce=3);let He,ie,ve,Pe;if(pe){const nt=ki[pe];He=nt.vertexShader,ie=nt.fragmentShader}else He=N.vertexShader,ie=N.fragmentShader,f.update(N),ve=f.getVertexShaderID(N),Pe=f.getFragmentShaderID(N);const Se=s.getRenderTarget(),Fe=s.state.buffers.depth.getReversed(),Xe=Q.isInstancedMesh===!0,Ze=Q.isBatchedMesh===!0,St=!!N.map,se=!!N.matcap,Me=!!J,O=!!N.aoMap,Qe=!!N.lightMap,Ee=!!N.bumpMap,We=!!N.normalMap,Ie=!!N.displacementMap,ht=!!N.emissiveMap,qe=!!N.metalnessMap,I=!!N.roughnessMap,P=N.anisotropy>0,K=N.clearcoat>0,ge=N.dispersion>0,xe=N.iridescence>0,_e=N.sheen>0,tt=N.transmission>0,Ge=P&&!!N.anisotropyMap,Ke=K&&!!N.clearcoatMap,yt=K&&!!N.clearcoatNormalMap,Ce=K&&!!N.clearcoatRoughnessMap,Je=xe&&!!N.iridescenceMap,mt=xe&&!!N.iridescenceThicknessMap,ot=_e&&!!N.sheenColorMap,Y=_e&&!!N.sheenRoughnessMap,Ue=!!N.specularMap,Ye=!!N.specularColorMap,Te=!!N.specularIntensityMap,H=tt&&!!N.transmissionMap,Oe=tt&&!!N.thicknessMap,he=!!N.gradientMap,ye=!!N.alphaMap,je=N.alphaTest>0,ee=!!N.alphaHash,me=!!N.extensions;let ke=Br;N.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(ke=s.toneMapping);const Le={shaderID:pe,shaderType:N.type,shaderName:N.name,vertexShader:He,fragmentShader:ie,defines:N.defines,customVertexShaderID:ve,customFragmentShaderID:Pe,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:x,batching:Ze,batchingColor:Ze&&Q._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&Q.instanceColor!==null,instancingMorph:Xe&&Q.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Mo,alphaToCoverage:!!N.alphaToCoverage,map:St,matcap:se,envMap:Me,envMapMode:Me&&J.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:Qe,bumpMap:Ee,normalMap:We,displacementMap:g&&Ie,emissiveMap:ht,normalMapObjectSpace:We&&N.normalMapType===iy,normalMapTangentSpace:We&&N.normalMapType===Tg,metalnessMap:qe,roughnessMap:I,anisotropy:P,anisotropyMap:Ge,clearcoat:K,clearcoatMap:Ke,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ce,dispersion:ge,iridescence:xe,iridescenceMap:Je,iridescenceThicknessMap:mt,sheen:_e,sheenColorMap:ot,sheenRoughnessMap:Y,specularMap:Ue,specularColorMap:Ye,specularIntensityMap:Te,transmission:tt,transmissionMap:H,thicknessMap:Oe,gradientMap:he,opaque:N.transparent===!1&&N.blending===ho&&N.alphaToCoverage===!1,alphaMap:ye,alphaTest:je,alphaHash:ee,combine:N.combine,mapUv:St&&A(N.map.channel),aoMapUv:O&&A(N.aoMap.channel),lightMapUv:Qe&&A(N.lightMap.channel),bumpMapUv:Ee&&A(N.bumpMap.channel),normalMapUv:We&&A(N.normalMap.channel),displacementMapUv:Ie&&A(N.displacementMap.channel),emissiveMapUv:ht&&A(N.emissiveMap.channel),metalnessMapUv:qe&&A(N.metalnessMap.channel),roughnessMapUv:I&&A(N.roughnessMap.channel),anisotropyMapUv:Ge&&A(N.anisotropyMap.channel),clearcoatMapUv:Ke&&A(N.clearcoatMap.channel),clearcoatNormalMapUv:yt&&A(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&A(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&A(N.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&A(N.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&A(N.sheenColorMap.channel),sheenRoughnessMapUv:Y&&A(N.sheenRoughnessMap.channel),specularMapUv:Ue&&A(N.specularMap.channel),specularColorMapUv:Ye&&A(N.specularColorMap.channel),specularIntensityMapUv:Te&&A(N.specularIntensityMap.channel),transmissionMapUv:H&&A(N.transmissionMap.channel),thicknessMapUv:Oe&&A(N.thicknessMap.channel),alphaMapUv:ye&&A(N.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(We||P),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!ne.attributes.uv&&(St||ye),fog:!!fe,useFog:N.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:Fe,skinning:Q.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ce,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:N.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:ke,decodeVideoTexture:St&&N.map.isVideoTexture===!0&&Dt.getTransfer(N.map.colorSpace)===Vt,decodeVideoTextureEmissive:ht&&N.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(N.emissiveMap.colorSpace)===Vt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===zi,flipSided:N.side===$n,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:me&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&N.extensions.multiDraw===!0||Ze)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Le.vertexUv1s=p.has(1),Le.vertexUv2s=p.has(2),Le.vertexUv3s=p.has(3),p.clear(),Le}function _(N){const E=[];if(N.shaderID?E.push(N.shaderID):(E.push(N.customVertexShaderID),E.push(N.customFragmentShaderID)),N.defines!==void 0)for(const B in N.defines)E.push(B),E.push(N.defines[B]);return N.isRawShaderMaterial===!1&&(L(E,N),C(E,N),E.push(s.outputColorSpace)),E.push(N.customProgramCacheKey),E.join()}function L(N,E){N.push(E.precision),N.push(E.outputColorSpace),N.push(E.envMapMode),N.push(E.envMapCubeUVHeight),N.push(E.mapUv),N.push(E.alphaMapUv),N.push(E.lightMapUv),N.push(E.aoMapUv),N.push(E.bumpMapUv),N.push(E.normalMapUv),N.push(E.displacementMapUv),N.push(E.emissiveMapUv),N.push(E.metalnessMapUv),N.push(E.roughnessMapUv),N.push(E.anisotropyMapUv),N.push(E.clearcoatMapUv),N.push(E.clearcoatNormalMapUv),N.push(E.clearcoatRoughnessMapUv),N.push(E.iridescenceMapUv),N.push(E.iridescenceThicknessMapUv),N.push(E.sheenColorMapUv),N.push(E.sheenRoughnessMapUv),N.push(E.specularMapUv),N.push(E.specularColorMapUv),N.push(E.specularIntensityMapUv),N.push(E.transmissionMapUv),N.push(E.thicknessMapUv),N.push(E.combine),N.push(E.fogExp2),N.push(E.sizeAttenuation),N.push(E.morphTargetsCount),N.push(E.morphAttributeCount),N.push(E.numDirLights),N.push(E.numPointLights),N.push(E.numSpotLights),N.push(E.numSpotLightMaps),N.push(E.numHemiLights),N.push(E.numRectAreaLights),N.push(E.numDirLightShadows),N.push(E.numPointLightShadows),N.push(E.numSpotLightShadows),N.push(E.numSpotLightShadowsWithMaps),N.push(E.numLightProbes),N.push(E.shadowMapType),N.push(E.toneMapping),N.push(E.numClippingPlanes),N.push(E.numClipIntersection),N.push(E.depthPacking)}function C(N,E){d.disableAll(),E.supportsVertexTextures&&d.enable(0),E.instancing&&d.enable(1),E.instancingColor&&d.enable(2),E.instancingMorph&&d.enable(3),E.matcap&&d.enable(4),E.envMap&&d.enable(5),E.normalMapObjectSpace&&d.enable(6),E.normalMapTangentSpace&&d.enable(7),E.clearcoat&&d.enable(8),E.iridescence&&d.enable(9),E.alphaTest&&d.enable(10),E.vertexColors&&d.enable(11),E.vertexAlphas&&d.enable(12),E.vertexUv1s&&d.enable(13),E.vertexUv2s&&d.enable(14),E.vertexUv3s&&d.enable(15),E.vertexTangents&&d.enable(16),E.anisotropy&&d.enable(17),E.alphaHash&&d.enable(18),E.batching&&d.enable(19),E.dispersion&&d.enable(20),E.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),E.fog&&d.enable(0),E.useFog&&d.enable(1),E.flatShading&&d.enable(2),E.logarithmicDepthBuffer&&d.enable(3),E.reverseDepthBuffer&&d.enable(4),E.skinning&&d.enable(5),E.morphTargets&&d.enable(6),E.morphNormals&&d.enable(7),E.morphColors&&d.enable(8),E.premultipliedAlpha&&d.enable(9),E.shadowMapEnabled&&d.enable(10),E.doubleSided&&d.enable(11),E.flipSided&&d.enable(12),E.useDepthPacking&&d.enable(13),E.dithering&&d.enable(14),E.transmission&&d.enable(15),E.sheen&&d.enable(16),E.opaque&&d.enable(17),E.pointsUvs&&d.enable(18),E.decodeVideoTexture&&d.enable(19),E.decodeVideoTextureEmissive&&d.enable(20),E.alphaToCoverage&&d.enable(21),N.push(d.mask)}function T(N){const E=M[N.type];let B;if(E){const re=ki[E];B=Ny.clone(re.uniforms)}else B=N.uniforms;return B}function j(N,E){let B;for(let re=0,Q=m.length;re<Q;re++){const fe=m[re];if(fe.cacheKey===E){B=fe,++B.usedTimes;break}}return B===void 0&&(B=new jE(s,E,N,l),m.push(B)),B}function U(N){if(--N.usedTimes===0){const E=m.indexOf(N);m[E]=m[m.length-1],m.pop(),N.destroy()}}function F(N){f.remove(N)}function D(){f.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:T,acquireProgram:j,releaseProgram:U,releaseShaderCache:F,programs:m,dispose:D}}function ZE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function KE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function B0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function V0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(y,g,x,M,A,S){let _=s[e];return _===void 0?(_={id:y.id,object:y,geometry:g,material:x,groupOrder:M,renderOrder:y.renderOrder,z:A,group:S},s[e]=_):(_.id=y.id,_.object=y,_.geometry=g,_.material=x,_.groupOrder=M,_.renderOrder=y.renderOrder,_.z=A,_.group=S),e++,_}function d(y,g,x,M,A,S){const _=u(y,g,x,M,A,S);x.transmission>0?r.push(_):x.transparent===!0?o.push(_):t.push(_)}function f(y,g,x,M,A,S){const _=u(y,g,x,M,A,S);x.transmission>0?r.unshift(_):x.transparent===!0?o.unshift(_):t.unshift(_)}function p(y,g){t.length>1&&t.sort(y||KE),r.length>1&&r.sort(g||B0),o.length>1&&o.sort(g||B0)}function m(){for(let y=e,g=s.length;y<g;y++){const x=s[y];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:f,finish:m,sort:p}}function JE(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new V0,s.set(r,[u])):o>=l.length?(u=new V0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function QE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Rt};break;case"SpotLight":t={position:new G,direction:new G,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function ew(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let tw=0;function nw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function iw(s){const e=new QE,t=ew(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new G);const o=new G,l=new qt,u=new qt;function d(p){let m=0,y=0,g=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let x=0,M=0,A=0,S=0,_=0,L=0,C=0,T=0,j=0,U=0,F=0;p.sort(nw);for(let N=0,E=p.length;N<E;N++){const B=p[N],re=B.color,Q=B.intensity,fe=B.distance,ne=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)m+=re.r*Q,y+=re.g*Q,g+=re.b*Q;else if(B.isLightProbe){for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(B.sh.coefficients[Z],Q);F++}else if(B.isDirectionalLight){const Z=e.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const J=B.shadow,V=t.get(B);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,r.directionalShadow[x]=V,r.directionalShadowMap[x]=ne,r.directionalShadowMatrix[x]=B.shadow.matrix,L++}r.directional[x]=Z,x++}else if(B.isSpotLight){const Z=e.get(B);Z.position.setFromMatrixPosition(B.matrixWorld),Z.color.copy(re).multiplyScalar(Q),Z.distance=fe,Z.coneCos=Math.cos(B.angle),Z.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Z.decay=B.decay,r.spot[A]=Z;const J=B.shadow;if(B.map&&(r.spotLightMap[j]=B.map,j++,J.updateMatrices(B),B.castShadow&&U++),r.spotLightMatrix[A]=J.matrix,B.castShadow){const V=t.get(B);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,r.spotShadow[A]=V,r.spotShadowMap[A]=ne,T++}A++}else if(B.isRectAreaLight){const Z=e.get(B);Z.color.copy(re).multiplyScalar(Q),Z.halfWidth.set(B.width*.5,0,0),Z.halfHeight.set(0,B.height*.5,0),r.rectArea[S]=Z,S++}else if(B.isPointLight){const Z=e.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),Z.distance=B.distance,Z.decay=B.decay,B.castShadow){const J=B.shadow,V=t.get(B);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,r.pointShadow[M]=V,r.pointShadowMap[M]=ne,r.pointShadowMatrix[M]=B.shadow.matrix,C++}r.point[M]=Z,M++}else if(B.isHemisphereLight){const Z=e.get(B);Z.skyColor.copy(B.color).multiplyScalar(Q),Z.groundColor.copy(B.groundColor).multiplyScalar(Q),r.hemi[_]=Z,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=$e.LTC_FLOAT_1,r.rectAreaLTC2=$e.LTC_FLOAT_2):(r.rectAreaLTC1=$e.LTC_HALF_1,r.rectAreaLTC2=$e.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=y,r.ambient[2]=g;const D=r.hash;(D.directionalLength!==x||D.pointLength!==M||D.spotLength!==A||D.rectAreaLength!==S||D.hemiLength!==_||D.numDirectionalShadows!==L||D.numPointShadows!==C||D.numSpotShadows!==T||D.numSpotMaps!==j||D.numLightProbes!==F)&&(r.directional.length=x,r.spot.length=A,r.rectArea.length=S,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=T+j-U,r.spotLightMap.length=j,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=F,D.directionalLength=x,D.pointLength=M,D.spotLength=A,D.rectAreaLength=S,D.hemiLength=_,D.numDirectionalShadows=L,D.numPointShadows=C,D.numSpotShadows=T,D.numSpotMaps=j,D.numLightProbes=F,r.version=tw++)}function f(p,m){let y=0,g=0,x=0,M=0,A=0;const S=m.matrixWorldInverse;for(let _=0,L=p.length;_<L;_++){const C=p[_];if(C.isDirectionalLight){const T=r.directional[y];T.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),y++}else if(C.isSpotLight){const T=r.spot[x];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(S),T.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),x++}else if(C.isRectAreaLight){const T=r.rectArea[M];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(S),u.identity(),l.copy(C.matrixWorld),l.premultiply(S),u.extractRotation(l),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(u),T.halfHeight.applyMatrix4(u),M++}else if(C.isPointLight){const T=r.point[g];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(S),g++}else if(C.isHemisphereLight){const T=r.hemi[A];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(S),A++}}}return{setup:d,setupView:f,state:r}}function H0(s){const e=new iw(s),t=[],r=[];function o(m){p.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function d(){e.setup(t)}function f(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function rw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new H0(s),e.set(o,[d])):l>=u.length?(d=new H0(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class sw extends ys{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ty,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ow extends ys{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lw=`uniform sampler2D shadow_pass;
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
}`;function cw(s,e,t){let r=new rh;const o=new Be,l=new Be,u=new tn,d=new sw({depthPacking:ny}),f=new ow,p={},m=t.maxTextureSize,y={[Hr]:$n,[$n]:Hr,[zi]:zi},g=new Gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:aw,fragmentShader:lw}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const M=new yn;M.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Re(M,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ug;let _=this.type;this.render=function(U,F,D){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||U.length===0)return;const N=s.getRenderTarget(),E=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),re=s.state;re.setBlending(zr),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const Q=_!==ar&&this.type===ar,fe=_===ar&&this.type!==ar;for(let ne=0,Z=U.length;ne<Z;ne++){const J=U[ne],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const pe=V.getFrameExtents();if(o.multiply(pe),l.copy(V.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/pe.x),o.x=l.x*pe.x,V.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/pe.y),o.y=l.y*pe.y,V.mapSize.y=l.y)),V.map===null||Q===!0||fe===!0){const z=this.type!==ar?{minFilter:Li,magFilter:Li}:{};V.map!==null&&V.map.dispose(),V.map=new _s(o.x,o.y,z),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const ue=V.getViewportCount();for(let z=0;z<ue;z++){const ce=V.getViewport(z);u.set(l.x*ce.x,l.y*ce.y,l.x*ce.z,l.y*ce.w),re.viewport(u),V.updateMatrices(J,z),r=V.getFrustum(),T(F,D,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===ar&&L(V,D),V.needsUpdate=!1}_=this.type,S.needsUpdate=!1,s.setRenderTarget(N,E,B)};function L(U,F){const D=e.update(A);g.defines.VSM_SAMPLES!==U.blurSamples&&(g.defines.VSM_SAMPLES=U.blurSamples,x.defines.VSM_SAMPLES=U.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new _s(o.x,o.y)),g.uniforms.shadow_pass.value=U.map.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(F,null,D,g,A,null),x.uniforms.shadow_pass.value=U.mapPass.texture,x.uniforms.resolution.value=U.mapSize,x.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(F,null,D,x,A,null)}function C(U,F,D,N){let E=null;const B=D.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(B!==void 0)E=B;else if(E=D.isPointLight===!0?f:d,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const re=E.uuid,Q=F.uuid;let fe=p[re];fe===void 0&&(fe={},p[re]=fe);let ne=fe[Q];ne===void 0&&(ne=E.clone(),fe[Q]=ne,F.addEventListener("dispose",j)),E=ne}if(E.visible=F.visible,E.wireframe=F.wireframe,N===ar?E.side=F.shadowSide!==null?F.shadowSide:F.side:E.side=F.shadowSide!==null?F.shadowSide:y[F.side],E.alphaMap=F.alphaMap,E.alphaTest=F.alphaTest,E.map=F.map,E.clipShadows=F.clipShadows,E.clippingPlanes=F.clippingPlanes,E.clipIntersection=F.clipIntersection,E.displacementMap=F.displacementMap,E.displacementScale=F.displacementScale,E.displacementBias=F.displacementBias,E.wireframeLinewidth=F.wireframeLinewidth,E.linewidth=F.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const re=s.properties.get(E);re.light=D}return E}function T(U,F,D,N,E){if(U.visible===!1)return;if(U.layers.test(F.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&E===ar)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,U.matrixWorld);const Q=e.update(U),fe=U.material;if(Array.isArray(fe)){const ne=Q.groups;for(let Z=0,J=ne.length;Z<J;Z++){const V=ne[Z],pe=fe[V.materialIndex];if(pe&&pe.visible){const ue=C(U,pe,N,E);U.onBeforeShadow(s,U,F,D,Q,ue,V),s.renderBufferDirect(D,null,Q,ue,U,V),U.onAfterShadow(s,U,F,D,Q,ue,V)}}}else if(fe.visible){const ne=C(U,fe,N,E);U.onBeforeShadow(s,U,F,D,Q,ne,null),s.renderBufferDirect(D,null,Q,ne,U,null),U.onAfterShadow(s,U,F,D,Q,ne,null)}}const re=U.children;for(let Q=0,fe=re.length;Q<fe;Q++)T(re[Q],F,D,N,E)}function j(U){U.target.removeEventListener("dispose",j);for(const D in p){const N=p[D],E=U.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}const uw={[ef]:tf,[nf]:of,[rf]:af,[go]:sf,[tf]:ef,[of]:nf,[af]:rf,[sf]:go};function dw(s,e){function t(){let H=!1;const Oe=new tn;let he=null;const ye=new tn(0,0,0,0);return{setMask:function(je){he!==je&&!H&&(s.colorMask(je,je,je,je),he=je)},setLocked:function(je){H=je},setClear:function(je,ee,me,ke,Le){Le===!0&&(je*=ke,ee*=ke,me*=ke),Oe.set(je,ee,me,ke),ye.equals(Oe)===!1&&(s.clearColor(je,ee,me,ke),ye.copy(Oe))},reset:function(){H=!1,he=null,ye.set(-1,0,0,0)}}}function r(){let H=!1,Oe=!1,he=null,ye=null,je=null;return{setReversed:function(ee){if(Oe!==ee){const me=e.get("EXT_clip_control");Oe?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT);const ke=je;je=null,this.setClear(ke)}Oe=ee},getReversed:function(){return Oe},setTest:function(ee){ee?Se(s.DEPTH_TEST):Fe(s.DEPTH_TEST)},setMask:function(ee){he!==ee&&!H&&(s.depthMask(ee),he=ee)},setFunc:function(ee){if(Oe&&(ee=uw[ee]),ye!==ee){switch(ee){case ef:s.depthFunc(s.NEVER);break;case tf:s.depthFunc(s.ALWAYS);break;case nf:s.depthFunc(s.LESS);break;case go:s.depthFunc(s.LEQUAL);break;case rf:s.depthFunc(s.EQUAL);break;case sf:s.depthFunc(s.GEQUAL);break;case of:s.depthFunc(s.GREATER);break;case af:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=ee}},setLocked:function(ee){H=ee},setClear:function(ee){je!==ee&&(Oe&&(ee=1-ee),s.clearDepth(ee),je=ee)},reset:function(){H=!1,he=null,ye=null,je=null,Oe=!1}}}function o(){let H=!1,Oe=null,he=null,ye=null,je=null,ee=null,me=null,ke=null,Le=null;return{setTest:function(nt){H||(nt?Se(s.STENCIL_TEST):Fe(s.STENCIL_TEST))},setMask:function(nt){Oe!==nt&&!H&&(s.stencilMask(nt),Oe=nt)},setFunc:function(nt,_t,Lt){(he!==nt||ye!==_t||je!==Lt)&&(s.stencilFunc(nt,_t,Lt),he=nt,ye=_t,je=Lt)},setOp:function(nt,_t,Lt){(ee!==nt||me!==_t||ke!==Lt)&&(s.stencilOp(nt,_t,Lt),ee=nt,me=_t,ke=Lt)},setLocked:function(nt){H=nt},setClear:function(nt){Le!==nt&&(s.clearStencil(nt),Le=nt)},reset:function(){H=!1,Oe=null,he=null,ye=null,je=null,ee=null,me=null,ke=null,Le=null}}}const l=new t,u=new r,d=new o,f=new WeakMap,p=new WeakMap;let m={},y={},g=new WeakMap,x=[],M=null,A=!1,S=null,_=null,L=null,C=null,T=null,j=null,U=null,F=new Rt(0,0,0),D=0,N=!1,E=null,B=null,re=null,Q=null,fe=null;const ne=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,J=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),Z=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Z=J>=2);let pe=null,ue={};const z=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),He=new tn().fromArray(z),ie=new tn().fromArray(ce);function ve(H,Oe,he,ye){const je=new Uint8Array(4),ee=s.createTexture();s.bindTexture(H,ee),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let me=0;me<he;me++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Oe,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,je):s.texImage2D(Oe+me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,je);return ee}const Pe={};Pe[s.TEXTURE_2D]=ve(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),Se(s.DEPTH_TEST),u.setFunc(go),Ee(!1),We(qm),Se(s.CULL_FACE),O(zr);function Se(H){m[H]!==!0&&(s.enable(H),m[H]=!0)}function Fe(H){m[H]!==!1&&(s.disable(H),m[H]=!1)}function Xe(H,Oe){return y[H]!==Oe?(s.bindFramebuffer(H,Oe),y[H]=Oe,H===s.DRAW_FRAMEBUFFER&&(y[s.FRAMEBUFFER]=Oe),H===s.FRAMEBUFFER&&(y[s.DRAW_FRAMEBUFFER]=Oe),!0):!1}function Ze(H,Oe){let he=x,ye=!1;if(H){he=g.get(Oe),he===void 0&&(he=[],g.set(Oe,he));const je=H.textures;if(he.length!==je.length||he[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,me=je.length;ee<me;ee++)he[ee]=s.COLOR_ATTACHMENT0+ee;he.length=je.length,ye=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,ye=!0);ye&&s.drawBuffers(he)}function St(H){return M!==H?(s.useProgram(H),M=H,!0):!1}const se={[fs]:s.FUNC_ADD,[Rx]:s.FUNC_SUBTRACT,[Px]:s.FUNC_REVERSE_SUBTRACT};se[Lx]=s.MIN,se[Nx]=s.MAX;const Me={[Ix]:s.ZERO,[Dx]:s.ONE,[Ux]:s.SRC_COLOR,[Jd]:s.SRC_ALPHA,[Vx]:s.SRC_ALPHA_SATURATE,[zx]:s.DST_COLOR,[Ox]:s.DST_ALPHA,[Fx]:s.ONE_MINUS_SRC_COLOR,[Qd]:s.ONE_MINUS_SRC_ALPHA,[Bx]:s.ONE_MINUS_DST_COLOR,[kx]:s.ONE_MINUS_DST_ALPHA,[Hx]:s.CONSTANT_COLOR,[Gx]:s.ONE_MINUS_CONSTANT_COLOR,[Wx]:s.CONSTANT_ALPHA,[jx]:s.ONE_MINUS_CONSTANT_ALPHA};function O(H,Oe,he,ye,je,ee,me,ke,Le,nt){if(H===zr){A===!0&&(Fe(s.BLEND),A=!1);return}if(A===!1&&(Se(s.BLEND),A=!0),H!==bx){if(H!==S||nt!==N){if((_!==fs||T!==fs)&&(s.blendEquation(s.FUNC_ADD),_=fs,T=fs),nt)switch(H){case ho:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ym:s.blendFunc(s.ONE,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ho:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ym:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}L=null,C=null,j=null,U=null,F.set(0,0,0),D=0,S=H,N=nt}return}je=je||Oe,ee=ee||he,me=me||ye,(Oe!==_||je!==T)&&(s.blendEquationSeparate(se[Oe],se[je]),_=Oe,T=je),(he!==L||ye!==C||ee!==j||me!==U)&&(s.blendFuncSeparate(Me[he],Me[ye],Me[ee],Me[me]),L=he,C=ye,j=ee,U=me),(ke.equals(F)===!1||Le!==D)&&(s.blendColor(ke.r,ke.g,ke.b,Le),F.copy(ke),D=Le),S=H,N=!1}function Qe(H,Oe){H.side===zi?Fe(s.CULL_FACE):Se(s.CULL_FACE);let he=H.side===$n;Oe&&(he=!he),Ee(he),H.blending===ho&&H.transparent===!1?O(zr):O(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),u.setFunc(H.depthFunc),u.setTest(H.depthTest),u.setMask(H.depthWrite),l.setMask(H.colorWrite);const ye=H.stencilWrite;d.setTest(ye),ye&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(H){E!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),E=H)}function We(H){H!==Ax?(Se(s.CULL_FACE),H!==B&&(H===qm?s.cullFace(s.BACK):H===Cx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Fe(s.CULL_FACE),B=H}function Ie(H){H!==re&&(Z&&s.lineWidth(H),re=H)}function ht(H,Oe,he){H?(Se(s.POLYGON_OFFSET_FILL),(Q!==Oe||fe!==he)&&(s.polygonOffset(Oe,he),Q=Oe,fe=he)):Fe(s.POLYGON_OFFSET_FILL)}function qe(H){H?Se(s.SCISSOR_TEST):Fe(s.SCISSOR_TEST)}function I(H){H===void 0&&(H=s.TEXTURE0+ne-1),pe!==H&&(s.activeTexture(H),pe=H)}function P(H,Oe,he){he===void 0&&(pe===null?he=s.TEXTURE0+ne-1:he=pe);let ye=ue[he];ye===void 0&&(ye={type:void 0,texture:void 0},ue[he]=ye),(ye.type!==H||ye.texture!==Oe)&&(pe!==he&&(s.activeTexture(he),pe=he),s.bindTexture(H,Oe||Pe[H]),ye.type=H,ye.texture=Oe)}function K(){const H=ue[pe];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ke(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(H){He.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),He.copy(H))}function Y(H){ie.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),ie.copy(H))}function Ue(H,Oe){let he=p.get(Oe);he===void 0&&(he=new WeakMap,p.set(Oe,he));let ye=he.get(H);ye===void 0&&(ye=s.getUniformBlockIndex(Oe,H.name),he.set(H,ye))}function Ye(H,Oe){const ye=p.get(Oe).get(H);f.get(Oe)!==ye&&(s.uniformBlockBinding(Oe,ye,H.__bindingPointIndex),f.set(Oe,ye))}function Te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},pe=null,ue={},y={},g=new WeakMap,x=[],M=null,A=!1,S=null,_=null,L=null,C=null,T=null,j=null,U=null,F=new Rt(0,0,0),D=0,N=!1,E=null,B=null,re=null,Q=null,fe=null,He.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:Se,disable:Fe,bindFramebuffer:Xe,drawBuffers:Ze,useProgram:St,setBlending:O,setMaterial:Qe,setFlipSided:Ee,setCullFace:We,setLineWidth:Ie,setPolygonOffset:ht,setScissorTest:qe,activeTexture:I,bindTexture:P,unbindTexture:K,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:Je,texImage3D:mt,updateUBOMapping:Ue,uniformBlockBinding:Ye,texStorage2D:yt,texStorage3D:Ce,texSubImage2D:_e,texSubImage3D:tt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ke,scissor:ot,viewport:Y,reset:Te}}function G0(s,e,t,r){const o=fw(r);switch(t){case _g:return s*e;case yg:return s*e;case Sg:return s*e*2;case Mg:return s*e/o.components*o.byteLength;case eh:return s*e/o.components*o.byteLength;case Eg:return s*e*2/o.components*o.byteLength;case th:return s*e*2/o.components*o.byteLength;case xg:return s*e*3/o.components*o.byteLength;case Pi:return s*e*4/o.components*o.byteLength;case nh:return s*e*4/o.components*o.byteLength;case lc:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uc:case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hf:case mf:return Math.max(s,16)*Math.max(e,8)/4;case ff:case pf:return Math.max(s,8)*Math.max(e,8)/2;case gf:case vf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _f:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case wf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Af:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Cf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Rf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Pf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Lf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fc:case If:case Df:return Math.ceil(s/4)*Math.ceil(e/4)*16;case wg:case Uf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ff:case Of:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fw(s){switch(s){case fr:case mg:return{byteLength:1,components:1};case va:case gg:case Ea:return{byteLength:2,components:1};case Jf:case Qf:return{byteLength:2,components:4};case vs:case Kf:case lr:return{byteLength:4,components:1};case vg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function hw(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Be,m=new WeakMap;let y;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,P){return x?new OffscreenCanvas(I,P):vc("canvas")}function A(I,P,K){let ge=1;const xe=qe(I);if((xe.width>K||xe.height>K)&&(ge=K/Math.max(xe.width,xe.height)),ge<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const _e=Math.floor(ge*xe.width),tt=Math.floor(ge*xe.height);y===void 0&&(y=M(_e,tt));const Ge=P?M(_e,tt):y;return Ge.width=_e,Ge.height=tt,Ge.getContext("2d").drawImage(I,0,0,_e,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+_e+"x"+tt+")."),Ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),I;return I}function S(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(I,P,K,ge,xe=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _e=P;if(P===s.RED&&(K===s.FLOAT&&(_e=s.R32F),K===s.HALF_FLOAT&&(_e=s.R16F),K===s.UNSIGNED_BYTE&&(_e=s.R8)),P===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.R8UI),K===s.UNSIGNED_SHORT&&(_e=s.R16UI),K===s.UNSIGNED_INT&&(_e=s.R32UI),K===s.BYTE&&(_e=s.R8I),K===s.SHORT&&(_e=s.R16I),K===s.INT&&(_e=s.R32I)),P===s.RG&&(K===s.FLOAT&&(_e=s.RG32F),K===s.HALF_FLOAT&&(_e=s.RG16F),K===s.UNSIGNED_BYTE&&(_e=s.RG8)),P===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.RG8UI),K===s.UNSIGNED_SHORT&&(_e=s.RG16UI),K===s.UNSIGNED_INT&&(_e=s.RG32UI),K===s.BYTE&&(_e=s.RG8I),K===s.SHORT&&(_e=s.RG16I),K===s.INT&&(_e=s.RG32I)),P===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),K===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),K===s.UNSIGNED_INT&&(_e=s.RGB32UI),K===s.BYTE&&(_e=s.RGB8I),K===s.SHORT&&(_e=s.RGB16I),K===s.INT&&(_e=s.RGB32I)),P===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),K===s.UNSIGNED_INT&&(_e=s.RGBA32UI),K===s.BYTE&&(_e=s.RGBA8I),K===s.SHORT&&(_e=s.RGBA16I),K===s.INT&&(_e=s.RGBA32I)),P===s.RGB&&K===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),P===s.RGBA){const tt=xe?Ec:Dt.getTransfer(ge);K===s.FLOAT&&(_e=s.RGBA32F),K===s.HALF_FLOAT&&(_e=s.RGBA16F),K===s.UNSIGNED_BYTE&&(_e=tt===Vt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function T(I,P){let K;return I?P===null||P===vs||P===xo?K=s.DEPTH24_STENCIL8:P===lr?K=s.DEPTH32F_STENCIL8:P===va&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===vs||P===xo?K=s.DEPTH_COMPONENT24:P===lr?K=s.DEPTH_COMPONENT32F:P===va&&(K=s.DEPTH_COMPONENT16),K}function j(I,P){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Li&&I.minFilter!==Vi?Math.log2(Math.max(P.width,P.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?P.mipmaps.length:1}function U(I){const P=I.target;P.removeEventListener("dispose",U),D(P),P.isVideoTexture&&m.delete(P)}function F(I){const P=I.target;P.removeEventListener("dispose",F),E(P)}function D(I){const P=r.get(I);if(P.__webglInit===void 0)return;const K=I.source,ge=g.get(K);if(ge){const xe=ge[P.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&N(I),Object.keys(ge).length===0&&g.delete(K)}r.remove(I)}function N(I){const P=r.get(I);s.deleteTexture(P.__webglTexture);const K=I.source,ge=g.get(K);delete ge[P.__cacheKey],u.memory.textures--}function E(I){const P=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(P.__webglFramebuffer[ge]))for(let xe=0;xe<P.__webglFramebuffer[ge].length;xe++)s.deleteFramebuffer(P.__webglFramebuffer[ge][xe]);else s.deleteFramebuffer(P.__webglFramebuffer[ge]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[ge])}else{if(Array.isArray(P.__webglFramebuffer))for(let ge=0;ge<P.__webglFramebuffer.length;ge++)s.deleteFramebuffer(P.__webglFramebuffer[ge]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ge=0;ge<P.__webglColorRenderbuffer.length;ge++)P.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[ge]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const K=I.textures;for(let ge=0,xe=K.length;ge<xe;ge++){const _e=r.get(K[ge]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),u.memory.textures--),r.remove(K[ge])}r.remove(I)}let B=0;function re(){B=0}function Q(){const I=B;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),B+=1,I}function fe(I){const P=[];return P.push(I.wrapS),P.push(I.wrapT),P.push(I.wrapR||0),P.push(I.magFilter),P.push(I.minFilter),P.push(I.anisotropy),P.push(I.internalFormat),P.push(I.format),P.push(I.type),P.push(I.generateMipmaps),P.push(I.premultiplyAlpha),P.push(I.flipY),P.push(I.unpackAlignment),P.push(I.colorSpace),P.join()}function ne(I,P){const K=r.get(I);if(I.isVideoTexture&&Ie(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){const ge=I.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(K,I,P);return}}t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+P)}function Z(I,P){const K=r.get(I);if(I.version>0&&K.__version!==I.version){ie(K,I,P);return}t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+P)}function J(I,P){const K=r.get(I);if(I.version>0&&K.__version!==I.version){ie(K,I,P);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+P)}function V(I,P){const K=r.get(I);if(I.version>0&&K.__version!==I.version){ve(K,I,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+P)}const pe={[uf]:s.REPEAT,[ps]:s.CLAMP_TO_EDGE,[df]:s.MIRRORED_REPEAT},ue={[Li]:s.NEAREST,[ey]:s.NEAREST_MIPMAP_NEAREST,[Pl]:s.NEAREST_MIPMAP_LINEAR,[Vi]:s.LINEAR,[cd]:s.LINEAR_MIPMAP_NEAREST,[ms]:s.LINEAR_MIPMAP_LINEAR},z={[ry]:s.NEVER,[uy]:s.ALWAYS,[sy]:s.LESS,[Ag]:s.LEQUAL,[oy]:s.EQUAL,[cy]:s.GEQUAL,[ay]:s.GREATER,[ly]:s.NOTEQUAL};function ce(I,P){if(P.type===lr&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Vi||P.magFilter===cd||P.magFilter===Pl||P.magFilter===ms||P.minFilter===Vi||P.minFilter===cd||P.minFilter===Pl||P.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,pe[P.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,pe[P.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,pe[P.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ue[P.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ue[P.minFilter]),P.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,z[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Li||P.minFilter!==Pl&&P.minFilter!==ms||P.type===lr&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||r.get(P).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),r.get(P).__currentAnisotropy=P.anisotropy}}}function He(I,P){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,P.addEventListener("dispose",U));const ge=P.source;let xe=g.get(ge);xe===void 0&&(xe={},g.set(ge,xe));const _e=fe(P);if(_e!==I.__cacheKey){xe[_e]===void 0&&(xe[_e]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,K=!0),xe[_e].usedTimes++;const tt=xe[I.__cacheKey];tt!==void 0&&(xe[I.__cacheKey].usedTimes--,tt.usedTimes===0&&N(P)),I.__cacheKey=_e,I.__webglTexture=xe[_e].texture}return K}function ie(I,P,K){let ge=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ge=s.TEXTURE_3D);const xe=He(I,P),_e=P.source;t.bindTexture(ge,I.__webglTexture,s.TEXTURE0+K);const tt=r.get(_e);if(_e.version!==tt.__version||xe===!0){t.activeTexture(s.TEXTURE0+K);const Ge=Dt.getPrimaries(Dt.workingColorSpace),Ke=P.colorSpace===kr?null:Dt.getPrimaries(P.colorSpace),yt=P.colorSpace===kr||Ge===Ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ce=A(P.image,!1,o.maxTextureSize);Ce=ht(P,Ce);const Je=l.convert(P.format,P.colorSpace),mt=l.convert(P.type);let ot=C(P.internalFormat,Je,mt,P.colorSpace,P.isVideoTexture);ce(ge,P);let Y;const Ue=P.mipmaps,Ye=P.isVideoTexture!==!0,Te=tt.__version===void 0||xe===!0,H=_e.dataReady,Oe=j(P,Ce);if(P.isDepthTexture)ot=T(P.format===yo,P.type),Te&&(Ye?t.texStorage2D(s.TEXTURE_2D,1,ot,Ce.width,Ce.height):t.texImage2D(s.TEXTURE_2D,0,ot,Ce.width,Ce.height,0,Je,mt,null));else if(P.isDataTexture)if(Ue.length>0){Ye&&Te&&t.texStorage2D(s.TEXTURE_2D,Oe,ot,Ue[0].width,Ue[0].height);for(let he=0,ye=Ue.length;he<ye;he++)Y=Ue[he],Ye?H&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Y.width,Y.height,Je,mt,Y.data):t.texImage2D(s.TEXTURE_2D,he,ot,Y.width,Y.height,0,Je,mt,Y.data);P.generateMipmaps=!1}else Ye?(Te&&t.texStorage2D(s.TEXTURE_2D,Oe,ot,Ce.width,Ce.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce.width,Ce.height,Je,mt,Ce.data)):t.texImage2D(s.TEXTURE_2D,0,ot,Ce.width,Ce.height,0,Je,mt,Ce.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ye&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,ot,Ue[0].width,Ue[0].height,Ce.depth);for(let he=0,ye=Ue.length;he<ye;he++)if(Y=Ue[he],P.format!==Pi)if(Je!==null)if(Ye){if(H)if(P.layerUpdates.size>0){const je=G0(Y.width,Y.height,P.format,P.type);for(const ee of P.layerUpdates){const me=Y.data.subarray(ee*je/Y.data.BYTES_PER_ELEMENT,(ee+1)*je/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,ee,Y.width,Y.height,1,Je,me)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,Ce.depth,Je,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,ot,Y.width,Y.height,Ce.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,Ce.depth,Je,mt,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,ot,Y.width,Y.height,Ce.depth,0,Je,mt,Y.data)}else{Ye&&Te&&t.texStorage2D(s.TEXTURE_2D,Oe,ot,Ue[0].width,Ue[0].height);for(let he=0,ye=Ue.length;he<ye;he++)Y=Ue[he],P.format!==Pi?Je!==null?Ye?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Y.width,Y.height,Je,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,he,ot,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?H&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Y.width,Y.height,Je,mt,Y.data):t.texImage2D(s.TEXTURE_2D,he,ot,Y.width,Y.height,0,Je,mt,Y.data)}else if(P.isDataArrayTexture)if(Ye){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,ot,Ce.width,Ce.height,Ce.depth),H)if(P.layerUpdates.size>0){const he=G0(Ce.width,Ce.height,P.format,P.type);for(const ye of P.layerUpdates){const je=Ce.data.subarray(ye*he/Ce.data.BYTES_PER_ELEMENT,(ye+1)*he/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ye,Ce.width,Ce.height,1,Je,mt,je)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,Je,mt,Ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ot,Ce.width,Ce.height,Ce.depth,0,Je,mt,Ce.data);else if(P.isData3DTexture)Ye?(Te&&t.texStorage3D(s.TEXTURE_3D,Oe,ot,Ce.width,Ce.height,Ce.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,Je,mt,Ce.data)):t.texImage3D(s.TEXTURE_3D,0,ot,Ce.width,Ce.height,Ce.depth,0,Je,mt,Ce.data);else if(P.isFramebufferTexture){if(Te)if(Ye)t.texStorage2D(s.TEXTURE_2D,Oe,ot,Ce.width,Ce.height);else{let he=Ce.width,ye=Ce.height;for(let je=0;je<Oe;je++)t.texImage2D(s.TEXTURE_2D,je,ot,he,ye,0,Je,mt,null),he>>=1,ye>>=1}}else if(Ue.length>0){if(Ye&&Te){const he=qe(Ue[0]);t.texStorage2D(s.TEXTURE_2D,Oe,ot,he.width,he.height)}for(let he=0,ye=Ue.length;he<ye;he++)Y=Ue[he],Ye?H&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Je,mt,Y):t.texImage2D(s.TEXTURE_2D,he,ot,Je,mt,Y);P.generateMipmaps=!1}else if(Ye){if(Te){const he=qe(Ce);t.texStorage2D(s.TEXTURE_2D,Oe,ot,he.width,he.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Je,mt,Ce)}else t.texImage2D(s.TEXTURE_2D,0,ot,Je,mt,Ce);S(P)&&_(ge),tt.__version=_e.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function ve(I,P,K){if(P.image.length!==6)return;const ge=He(I,P),xe=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+K);const _e=r.get(xe);if(xe.version!==_e.__version||ge===!0){t.activeTexture(s.TEXTURE0+K);const tt=Dt.getPrimaries(Dt.workingColorSpace),Ge=P.colorSpace===kr?null:Dt.getPrimaries(P.colorSpace),Ke=P.colorSpace===kr||tt===Ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);const yt=P.isCompressedTexture||P.image[0].isCompressedTexture,Ce=P.image[0]&&P.image[0].isDataTexture,Je=[];for(let ye=0;ye<6;ye++)!yt&&!Ce?Je[ye]=A(P.image[ye],!0,o.maxCubemapSize):Je[ye]=Ce?P.image[ye].image:P.image[ye],Je[ye]=ht(P,Je[ye]);const mt=Je[0],ot=l.convert(P.format,P.colorSpace),Y=l.convert(P.type),Ue=C(P.internalFormat,ot,Y,P.colorSpace),Ye=P.isVideoTexture!==!0,Te=_e.__version===void 0||ge===!0,H=xe.dataReady;let Oe=j(P,mt);ce(s.TEXTURE_CUBE_MAP,P);let he;if(yt){Ye&&Te&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Ue,mt.width,mt.height);for(let ye=0;ye<6;ye++){he=Je[ye].mipmaps;for(let je=0;je<he.length;je++){const ee=he[je];P.format!==Pi?ot!==null?Ye?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,0,0,ee.width,ee.height,ot,ee.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,Ue,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,0,0,ee.width,ee.height,ot,Y,ee.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,Ue,ee.width,ee.height,0,ot,Y,ee.data)}}}else{if(he=P.mipmaps,Ye&&Te){he.length>0&&Oe++;const ye=qe(Je[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Ue,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ce){Ye?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Je[ye].width,Je[ye].height,ot,Y,Je[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ue,Je[ye].width,Je[ye].height,0,ot,Y,Je[ye].data);for(let je=0;je<he.length;je++){const me=he[je].image[ye].image;Ye?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,0,0,me.width,me.height,ot,Y,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,Ue,me.width,me.height,0,ot,Y,me.data)}}else{Ye?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ot,Y,Je[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ue,ot,Y,Je[ye]);for(let je=0;je<he.length;je++){const ee=he[je];Ye?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,0,0,ot,Y,ee.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,Ue,ot,Y,ee.image[ye])}}}S(P)&&_(s.TEXTURE_CUBE_MAP),_e.__version=xe.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function Pe(I,P,K,ge,xe,_e){const tt=l.convert(K.format,K.colorSpace),Ge=l.convert(K.type),Ke=C(K.internalFormat,tt,Ge,K.colorSpace),yt=r.get(P),Ce=r.get(K);if(Ce.__renderTarget=P,!yt.__hasExternalTextures){const Je=Math.max(1,P.width>>_e),mt=Math.max(1,P.height>>_e);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,_e,Ke,Je,mt,P.depth,0,tt,Ge,null):t.texImage2D(xe,_e,Ke,Je,mt,0,tt,Ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),We(P)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,xe,Ce.__webglTexture,0,Ee(P)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,xe,Ce.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(I,P,K){if(s.bindRenderbuffer(s.RENDERBUFFER,I),P.depthBuffer){const ge=P.depthTexture,xe=ge&&ge.isDepthTexture?ge.type:null,_e=T(P.stencilBuffer,xe),tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=Ee(P);We(P)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge,_e,P.width,P.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,_e,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,_e,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,I)}else{const ge=P.textures;for(let xe=0;xe<ge.length;xe++){const _e=ge[xe],tt=l.convert(_e.format,_e.colorSpace),Ge=l.convert(_e.type),Ke=C(_e.internalFormat,tt,Ge,_e.colorSpace),yt=Ee(P);K&&We(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,Ke,P.width,P.height):We(P)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,Ke,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Ke,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(I,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=r.get(P.depthTexture);ge.__renderTarget=P,(!ge.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),ne(P.depthTexture,0);const xe=ge.__webglTexture,_e=Ee(P);if(P.depthTexture.format===po)We(P)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(P.depthTexture.format===yo)We(P)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Xe(I){const P=r.get(I),K=I.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==I.depthTexture){const ge=I.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ge){const xe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ge.removeEventListener("dispose",xe)};ge.addEventListener("dispose",xe),P.__depthDisposeCallback=xe}P.__boundDepthTexture=ge}if(I.depthTexture&&!P.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Fe(P.__webglFramebuffer,I)}else if(K){P.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[ge]),P.__webglDepthbuffer[ge]===void 0)P.__webglDepthbuffer[ge]=s.createRenderbuffer(),Se(P.__webglDepthbuffer[ge],I,!1);else{const xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=P.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),Se(P.__webglDepthbuffer,I,!1);else{const ge=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(I,P,K){const ge=r.get(I);P!==void 0&&Pe(ge.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Xe(I)}function St(I){const P=I.texture,K=r.get(I),ge=r.get(P);I.addEventListener("dispose",F);const xe=I.textures,_e=I.isWebGLCubeRenderTarget===!0,tt=xe.length>1;if(tt||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=P.version,u.memory.textures++),_e){K.__webglFramebuffer=[];for(let Ge=0;Ge<6;Ge++)if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer[Ge]=[];for(let Ke=0;Ke<P.mipmaps.length;Ke++)K.__webglFramebuffer[Ge][Ke]=s.createFramebuffer()}else K.__webglFramebuffer[Ge]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ge=0;Ge<P.mipmaps.length;Ge++)K.__webglFramebuffer[Ge]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(tt)for(let Ge=0,Ke=xe.length;Ge<Ke;Ge++){const yt=r.get(xe[Ge]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&We(I)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ge=0;Ge<xe.length;Ge++){const Ke=xe[Ge];K.__webglColorRenderbuffer[Ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[Ge]);const yt=l.convert(Ke.format,Ke.colorSpace),Ce=l.convert(Ke.type),Je=C(Ke.internalFormat,yt,Ce,Ke.colorSpace,I.isXRRenderTarget===!0),mt=Ee(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Je,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ge,s.RENDERBUFFER,K.__webglColorRenderbuffer[Ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),ce(s.TEXTURE_CUBE_MAP,P);for(let Ge=0;Ge<6;Ge++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ke=0;Ke<P.mipmaps.length;Ke++)Pe(K.__webglFramebuffer[Ge][Ke],I,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ke);else Pe(K.__webglFramebuffer[Ge],I,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0);S(P)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(tt){for(let Ge=0,Ke=xe.length;Ge<Ke;Ge++){const yt=xe[Ge],Ce=r.get(yt);t.bindTexture(s.TEXTURE_2D,Ce.__webglTexture),ce(s.TEXTURE_2D,yt),Pe(K.__webglFramebuffer,I,yt,s.COLOR_ATTACHMENT0+Ge,s.TEXTURE_2D,0),S(yt)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let Ge=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ge=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ge,ge.__webglTexture),ce(Ge,P),P.mipmaps&&P.mipmaps.length>0)for(let Ke=0;Ke<P.mipmaps.length;Ke++)Pe(K.__webglFramebuffer[Ke],I,P,s.COLOR_ATTACHMENT0,Ge,Ke);else Pe(K.__webglFramebuffer,I,P,s.COLOR_ATTACHMENT0,Ge,0);S(P)&&_(Ge),t.unbindTexture()}I.depthBuffer&&Xe(I)}function se(I){const P=I.textures;for(let K=0,ge=P.length;K<ge;K++){const xe=P[K];if(S(xe)){const _e=L(I),tt=r.get(xe).__webglTexture;t.bindTexture(_e,tt),_(_e),t.unbindTexture()}}}const Me=[],O=[];function Qe(I){if(I.samples>0){if(We(I)===!1){const P=I.textures,K=I.width,ge=I.height;let xe=s.COLOR_BUFFER_BIT;const _e=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=r.get(I),Ge=P.length>1;if(Ge)for(let Ke=0;Ke<P.length;Ke++)t.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Ke=0;Ke<P.length;Ke++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,tt.__webglColorRenderbuffer[Ke]);const yt=r.get(P[Ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,yt,0)}s.blitFramebuffer(0,0,K,ge,0,0,K,ge,xe,s.NEAREST),f===!0&&(Me.length=0,O.length=0,Me.push(s.COLOR_ATTACHMENT0+Ke),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Me.push(_e),O.push(_e),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ge)for(let Ke=0;Ke<P.length;Ke++){t.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,tt.__webglColorRenderbuffer[Ke]);const yt=r.get(P[Ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,yt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&f){const P=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function Ee(I){return Math.min(o.maxSamples,I.samples)}function We(I){const P=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ie(I){const P=u.render.frame;m.get(I)!==P&&(m.set(I,P),I.update())}function ht(I,P){const K=I.colorSpace,ge=I.format,xe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Mo&&K!==kr&&(Dt.getTransfer(K)===Vt?(ge!==Pi||xe!==fr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),P}function qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=Q,this.resetTextureUnits=re,this.setTexture2D=ne,this.setTexture2DArray=Z,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Ze,this.setupRenderTarget=St,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=We}function pw(s,e){function t(r,o=kr){let l;const u=Dt.getTransfer(o);if(r===fr)return s.UNSIGNED_BYTE;if(r===Jf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Qf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===vg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===mg)return s.BYTE;if(r===gg)return s.SHORT;if(r===va)return s.UNSIGNED_SHORT;if(r===Kf)return s.INT;if(r===vs)return s.UNSIGNED_INT;if(r===lr)return s.FLOAT;if(r===Ea)return s.HALF_FLOAT;if(r===_g)return s.ALPHA;if(r===xg)return s.RGB;if(r===Pi)return s.RGBA;if(r===yg)return s.LUMINANCE;if(r===Sg)return s.LUMINANCE_ALPHA;if(r===po)return s.DEPTH_COMPONENT;if(r===yo)return s.DEPTH_STENCIL;if(r===Mg)return s.RED;if(r===eh)return s.RED_INTEGER;if(r===Eg)return s.RG;if(r===th)return s.RG_INTEGER;if(r===nh)return s.RGBA_INTEGER;if(r===lc||r===cc||r===uc||r===dc)if(u===Vt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===lc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===lc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ff||r===hf||r===pf||r===mf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===ff)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===gf||r===vf||r===_f)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===gf||r===vf)return u===Vt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===_f)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xf||r===yf||r===Sf||r===Mf||r===Ef||r===wf||r===Tf||r===Af||r===Cf||r===bf||r===Rf||r===Pf||r===Lf||r===Nf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===xf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Sf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Mf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ef)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===wf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Tf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Af)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Cf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Pf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fc||r===If||r===Df)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===fc)return u===Vt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===If)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Df)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===wg||r===Uf||r===Ff||r===Of)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===fc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Uf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ff)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Of)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class mw extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Zt extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gw={type:"move"};class kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const A of e.hand.values()){const S=t.getJointPose(A,r),_=this._getHandJoint(p,A);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const m=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],g=m.position.distanceTo(y.position),x=.02,M=.005;p.inputState.pinching&&g>x+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=x-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(gw)))}return d!==null&&(d.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Zt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_w=`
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

}`;class xw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new zn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Gr({vertexShader:vw,fragmentShader:_w,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Aa(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yw extends Eo{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",f=1,p=null,m=null,y=null,g=null,x=null,M=null;const A=new xw,S=t.getContextAttributes();let _=null,L=null;const C=[],T=[],j=new Be;let U=null;const F=new hi;F.viewport=new tn;const D=new hi;D.viewport=new tn;const N=[F,D],E=new mw;let B=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ve=C[ie];return ve===void 0&&(ve=new kd,C[ie]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ie){let ve=C[ie];return ve===void 0&&(ve=new kd,C[ie]=ve),ve.getGripSpace()},this.getHand=function(ie){let ve=C[ie];return ve===void 0&&(ve=new kd,C[ie]=ve),ve.getHandSpace()};function Q(ie){const ve=T.indexOf(ie.inputSource);if(ve===-1)return;const Pe=C[ve];Pe!==void 0&&(Pe.update(ie.inputSource,ie.frame,p||u),Pe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function fe(){o.removeEventListener("select",Q),o.removeEventListener("selectstart",Q),o.removeEventListener("selectend",Q),o.removeEventListener("squeeze",Q),o.removeEventListener("squeezestart",Q),o.removeEventListener("squeezeend",Q),o.removeEventListener("end",fe),o.removeEventListener("inputsourceschange",ne);for(let ie=0;ie<C.length;ie++){const ve=T[ie];ve!==null&&(T[ie]=null,C[ie].disconnect(ve))}B=null,re=null,A.reset(),e.setRenderTarget(_),x=null,g=null,y=null,o=null,L=null,He.stop(),r.isPresenting=!1,e.setPixelRatio(U),e.setSize(j.width,j.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){l=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){d=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return y},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",Q),o.addEventListener("selectstart",Q),o.addEventListener("selectend",Q),o.addEventListener("squeeze",Q),o.addEventListener("squeezestart",Q),o.addEventListener("squeezeend",Q),o.addEventListener("end",fe),o.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(j),o.renderState.layers===void 0){const ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,t,ve),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),L=new _s(x.framebufferWidth,x.framebufferHeight,{format:Pi,type:fr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ve=null,Pe=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?yo:po,Pe=S.stencil?xo:vs);const Fe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};y=new XRWebGLBinding(o,t),g=y.createProjectionLayer(Fe),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),L=new _s(g.textureWidth,g.textureHeight,{format:Pi,type:fr,depthTexture:new Bg(g.textureWidth,g.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await o.requestReferenceSpace(d),He.setContext(o),He.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ne(ie){for(let ve=0;ve<ie.removed.length;ve++){const Pe=ie.removed[ve],Se=T.indexOf(Pe);Se>=0&&(T[Se]=null,C[Se].disconnect(Pe))}for(let ve=0;ve<ie.added.length;ve++){const Pe=ie.added[ve];let Se=T.indexOf(Pe);if(Se===-1){for(let Xe=0;Xe<C.length;Xe++)if(Xe>=T.length){T.push(Pe),Se=Xe;break}else if(T[Xe]===null){T[Xe]=Pe,Se=Xe;break}if(Se===-1)break}const Fe=C[Se];Fe&&Fe.connect(Pe)}}const Z=new G,J=new G;function V(ie,ve,Pe){Z.setFromMatrixPosition(ve.matrixWorld),J.setFromMatrixPosition(Pe.matrixWorld);const Se=Z.distanceTo(J),Fe=ve.projectionMatrix.elements,Xe=Pe.projectionMatrix.elements,Ze=Fe[14]/(Fe[10]-1),St=Fe[14]/(Fe[10]+1),se=(Fe[9]+1)/Fe[5],Me=(Fe[9]-1)/Fe[5],O=(Fe[8]-1)/Fe[0],Qe=(Xe[8]+1)/Xe[0],Ee=Ze*O,We=Ze*Qe,Ie=Se/(-O+Qe),ht=Ie*-O;if(ve.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(ht),ie.translateZ(Ie),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Fe[10]===-1)ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const qe=Ze+Ie,I=St+Ie,P=Ee-ht,K=We+(Se-ht),ge=se*St/I*qe,xe=Me*St/I*qe;ie.projectionMatrix.makePerspective(P,K,ge,xe,qe,I),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function pe(ie,ve){ve===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ve.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let ve=ie.near,Pe=ie.far;A.texture!==null&&(A.depthNear>0&&(ve=A.depthNear),A.depthFar>0&&(Pe=A.depthFar)),E.near=D.near=F.near=ve,E.far=D.far=F.far=Pe,(B!==E.near||re!==E.far)&&(o.updateRenderState({depthNear:E.near,depthFar:E.far}),B=E.near,re=E.far),F.layers.mask=ie.layers.mask|2,D.layers.mask=ie.layers.mask|4,E.layers.mask=F.layers.mask|D.layers.mask;const Se=ie.parent,Fe=E.cameras;pe(E,Se);for(let Xe=0;Xe<Fe.length;Xe++)pe(Fe[Xe],Se);Fe.length===2?V(E,F,D):E.projectionMatrix.copy(F.projectionMatrix),ue(ie,E,Se)};function ue(ie,ve,Pe){Pe===null?ie.matrix.copy(ve.matrixWorld):(ie.matrix.copy(Pe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ve.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=zf*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(g===null&&x===null))return f},this.setFoveation=function(ie){f=ie,g!==null&&(g.fixedFoveation=ie),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ie)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(E)};let z=null;function ce(ie,ve){if(m=ve.getViewerPose(p||u),M=ve,m!==null){const Pe=m.views;x!==null&&(e.setRenderTargetFramebuffer(L,x.framebuffer),e.setRenderTarget(L));let Se=!1;Pe.length!==E.cameras.length&&(E.cameras.length=0,Se=!0);for(let Xe=0;Xe<Pe.length;Xe++){const Ze=Pe[Xe];let St=null;if(x!==null)St=x.getViewport(Ze);else{const Me=y.getViewSubImage(g,Ze);St=Me.viewport,Xe===0&&(e.setRenderTargetTextures(L,Me.colorTexture,g.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(L))}let se=N[Xe];se===void 0&&(se=new hi,se.layers.enable(Xe),se.viewport=new tn,N[Xe]=se),se.matrix.fromArray(Ze.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ze.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(St.x,St.y,St.width,St.height),Xe===0&&(E.matrix.copy(se.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Se===!0&&E.cameras.push(se)}const Fe=o.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){const Xe=y.getDepthInformation(Pe[0]);Xe&&Xe.isValid&&Xe.texture&&A.init(e,Xe,o.renderState)}}for(let Pe=0;Pe<C.length;Pe++){const Se=T[Pe],Fe=C[Pe];Se!==null&&Fe!==void 0&&Fe.update(Se,ve,p||u)}z&&z(ie,ve),ve.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ve}),M=null}const He=new kg;He.setAnimationLoop(ce),this.setAnimationLoop=function(ie){z=ie},this.dispose=function(){}}}const cs=new Gi,Sw=new qt;function Mw(s,e){function t(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,Ug(s)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function o(S,_,L,C,T){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(S,_):_.isMeshToonMaterial?(l(S,_),y(S,_)):_.isMeshPhongMaterial?(l(S,_),m(S,_)):_.isMeshStandardMaterial?(l(S,_),g(S,_),_.isMeshPhysicalMaterial&&x(S,_,T)):_.isMeshMatcapMaterial?(l(S,_),M(S,_)):_.isMeshDepthMaterial?l(S,_):_.isMeshDistanceMaterial?(l(S,_),A(S,_)):_.isMeshNormalMaterial?l(S,_):_.isLineBasicMaterial?(u(S,_),_.isLineDashedMaterial&&d(S,_)):_.isPointsMaterial?f(S,_,L,C):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,t(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===$n&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,t(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===$n&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,t(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,t(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const L=e.get(_),C=L.envMap,T=L.envMapRotation;C&&(S.envMap.value=C,cs.copy(T),cs.x*=-1,cs.y*=-1,cs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),S.envMapRotation.value.setFromMatrix4(Sw.makeRotationFromEuler(cs)),S.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,S.aoMapTransform))}function u(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform))}function d(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function f(S,_,L,C){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*L,S.scale.value=C*.5,_.map&&(S.map.value=_.map,t(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function y(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function g(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function x(S,_,L){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===$n&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,_){_.matcap&&(S.matcap.value=_.matcap)}function A(S,_){const L=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Ew(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(L,C){const T=C.program;r.uniformBlockBinding(L,T)}function p(L,C){let T=o[L.id];T===void 0&&(M(L),T=m(L),o[L.id]=T,L.addEventListener("dispose",S));const j=C.program;r.updateUBOMapping(L,j);const U=e.render.frame;l[L.id]!==U&&(g(L),l[L.id]=U)}function m(L){const C=y();L.__bindingPointIndex=C;const T=s.createBuffer(),j=L.__size,U=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,j,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,C,T),T}function y(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(L){const C=o[L.id],T=L.uniforms,j=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let U=0,F=T.length;U<F;U++){const D=Array.isArray(T[U])?T[U]:[T[U]];for(let N=0,E=D.length;N<E;N++){const B=D[N];if(x(B,U,N,j)===!0){const re=B.__offset,Q=Array.isArray(B.value)?B.value:[B.value];let fe=0;for(let ne=0;ne<Q.length;ne++){const Z=Q[ne],J=A(Z);typeof Z=="number"||typeof Z=="boolean"?(B.__data[0]=Z,s.bufferSubData(s.UNIFORM_BUFFER,re+fe,B.__data)):Z.isMatrix3?(B.__data[0]=Z.elements[0],B.__data[1]=Z.elements[1],B.__data[2]=Z.elements[2],B.__data[3]=0,B.__data[4]=Z.elements[3],B.__data[5]=Z.elements[4],B.__data[6]=Z.elements[5],B.__data[7]=0,B.__data[8]=Z.elements[6],B.__data[9]=Z.elements[7],B.__data[10]=Z.elements[8],B.__data[11]=0):(Z.toArray(B.__data,fe),fe+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,re,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(L,C,T,j){const U=L.value,F=C+"_"+T;if(j[F]===void 0)return typeof U=="number"||typeof U=="boolean"?j[F]=U:j[F]=U.clone(),!0;{const D=j[F];if(typeof U=="number"||typeof U=="boolean"){if(D!==U)return j[F]=U,!0}else if(D.equals(U)===!1)return D.copy(U),!0}return!1}function M(L){const C=L.uniforms;let T=0;const j=16;for(let F=0,D=C.length;F<D;F++){const N=Array.isArray(C[F])?C[F]:[C[F]];for(let E=0,B=N.length;E<B;E++){const re=N[E],Q=Array.isArray(re.value)?re.value:[re.value];for(let fe=0,ne=Q.length;fe<ne;fe++){const Z=Q[fe],J=A(Z),V=T%j,pe=V%J.boundary,ue=V+pe;T+=pe,ue!==0&&j-ue<J.storage&&(T+=j-ue),re.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=T,T+=J.storage}}}const U=T%j;return U>0&&(T+=j-U),L.__size=T,L.__cache={},this}function A(L){const C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=48,C.storage=48):L.isMatrix4?(C.boundary=64,C.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),C}function S(L){const C=L.target;C.removeEventListener("dispose",S);const T=u.indexOf(C.__bindingPointIndex);u.splice(T,1),s.deleteBuffer(o[C.id]),delete o[C.id],delete l[C.id]}function _(){for(const L in o)s.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:f,update:p,dispose:_}}class ww{constructor(e={}){const{canvas:t=fy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=u;const M=new Uint32Array(4),A=new Int32Array(4);let S=null,_=null;const L=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=Br,this.toneMappingExposure=1;const T=this;let j=!1,U=0,F=0,D=null,N=-1,E=null;const B=new tn,re=new tn;let Q=null;const fe=new Rt(0);let ne=0,Z=t.width,J=t.height,V=1,pe=null,ue=null;const z=new tn(0,0,Z,J),ce=new tn(0,0,Z,J);let He=!1;const ie=new rh;let ve=!1,Pe=!1;const Se=new qt,Fe=new qt,Xe=new G,Ze=new tn,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function Me(){return D===null?V:1}let O=r;function Qe(R,X){return t.getContext(R,X)}try{const R={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zf}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ee,!1),O===null){const X="webgl2";if(O=Qe(X,R),O===null)throw Qe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ee,We,Ie,ht,qe,I,P,K,ge,xe,_e,tt,Ge,Ke,yt,Ce,Je,mt,ot,Y,Ue,Ye,Te,H;function Oe(){Ee=new RM(O),Ee.init(),Ye=new pw(O,Ee),We=new EM(O,Ee,e,Ye),Ie=new dw(O,Ee),We.reverseDepthBuffer&&g&&Ie.buffers.depth.setReversed(!0),ht=new NM(O),qe=new ZE,I=new hw(O,Ee,Ie,qe,We,Ye,ht),P=new TM(T),K=new bM(T),ge=new zy(O),Te=new SM(O,ge),xe=new PM(O,ge,ht,Te),_e=new DM(O,xe,ge,ht),ot=new IM(O,We,I),Ce=new wM(qe),tt=new $E(T,P,K,Ee,We,Te,Ce),Ge=new Mw(T,qe),Ke=new JE,yt=new rw(Ee),mt=new yM(T,P,K,Ie,_e,x,f),Je=new cw(T,_e,We),H=new Ew(O,ht,We,Ie),Y=new MM(O,Ee,ht),Ue=new LM(O,Ee,ht),ht.programs=tt.programs,T.capabilities=We,T.extensions=Ee,T.properties=qe,T.renderLists=Ke,T.shadowMap=Je,T.state=Ie,T.info=ht}Oe();const he=new yw(T,O);this.xr=he,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const R=Ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(Z,J,!1))},this.getSize=function(R){return R.set(Z,J)},this.setSize=function(R,X,ae=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=R,J=X,t.width=Math.floor(R*V),t.height=Math.floor(X*V),ae===!0&&(t.style.width=R+"px",t.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Z*V,J*V).floor()},this.setDrawingBufferSize=function(R,X,ae){Z=R,J=X,V=ae,t.width=Math.floor(R*ae),t.height=Math.floor(X*ae),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,X,ae,le){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,X,ae,le),Ie.viewport(B.copy(z).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,X,ae,le){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,X,ae,le),Ie.scissor(re.copy(ce).multiplyScalar(V).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(R){Ie.setScissorTest(He=R)},this.setOpaqueSort=function(R){pe=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(R=!0,X=!0,ae=!0){let le=0;if(R){let $=!1;if(D!==null){const De=D.texture.format;$=De===nh||De===th||De===eh}if($){const De=D.texture.type,Ae=De===fr||De===vs||De===va||De===xo||De===Jf||De===Qf,ct=mt.getClearColor(),st=mt.getClearAlpha(),Mt=ct.r,wt=ct.g,dt=ct.b;Ae?(M[0]=Mt,M[1]=wt,M[2]=dt,M[3]=st,O.clearBufferuiv(O.COLOR,0,M)):(A[0]=Mt,A[1]=wt,A[2]=dt,A[3]=st,O.clearBufferiv(O.COLOR,0,A))}else le|=O.COLOR_BUFFER_BIT}X&&(le|=O.DEPTH_BUFFER_BIT),ae&&(le|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Ke.dispose(),yt.dispose(),qe.dispose(),P.dispose(),K.dispose(),_e.dispose(),Te.dispose(),H.dispose(),tt.dispose(),he.dispose(),he.removeEventListener("sessionstart",rn),he.removeEventListener("sessionend",sn),In.stop()};function ye(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const R=ht.autoReset,X=Je.enabled,ae=Je.autoUpdate,le=Je.needsUpdate,$=Je.type;Oe(),ht.autoReset=R,Je.enabled=X,Je.autoUpdate=ae,Je.needsUpdate=le,Je.type=$}function ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){const X=R.target;X.removeEventListener("dispose",me),ke(X)}function ke(R){Le(R),qe.remove(R)}function Le(R){const X=qe.get(R).programs;X!==void 0&&(X.forEach(function(ae){tt.releaseProgram(ae)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ae,le,$,De){X===null&&(X=St);const Ae=$.isMesh&&$.matrixWorld.determinant()<0,ct=jr(R,X,ae,le,$);Ie.setMaterial(le,Ae);let st=ae.index,Mt=1;if(le.wireframe===!0){if(st=xe.getWireframeAttribute(ae),st===void 0)return;Mt=2}const wt=ae.drawRange,dt=ae.attributes.position;let Nt=wt.start*Mt,kt=(wt.start+wt.count)*Mt;De!==null&&(Nt=Math.max(Nt,De.start*Mt),kt=Math.min(kt,(De.start+De.count)*Mt)),st!==null?(Nt=Math.max(Nt,0),kt=Math.min(kt,st.count)):dt!=null&&(Nt=Math.max(Nt,0),kt=Math.min(kt,dt.count));const Pt=kt-Nt;if(Pt<0||Pt===1/0)return;Te.setup($,le,ct,ae,st);let Tn,Tt=Y;if(st!==null&&(Tn=ge.get(st),Tt=Ue,Tt.setIndex(Tn)),$.isMesh)le.wireframe===!0?(Ie.setLineWidth(le.wireframeLinewidth*Me()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if($.isLine){let pt=le.linewidth;pt===void 0&&(pt=1),Ie.setLineWidth(pt*Me()),$.isLineSegments?Tt.setMode(O.LINES):$.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else $.isPoints?Tt.setMode(O.POINTS):$.isSprite&&Tt.setMode(O.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Tt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Tt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const pt=$._multiDrawStarts,_i=$._multiDrawCounts,Ft=$._multiDrawCount,An=st?ge.get(st).bytesPerElement:1,xi=qe.get(le).currentProgram.getUniforms();for(let cn=0;cn<Ft;cn++)xi.setValue(O,"_gl_DrawID",cn),Tt.render(pt[cn]/An,_i[cn])}else if($.isInstancedMesh)Tt.renderInstances(Nt,Pt,$.count);else if(ae.isInstancedBufferGeometry){const pt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,_i=Math.min(ae.instanceCount,pt);Tt.renderInstances(Nt,Pt,_i)}else Tt.render(Nt,Pt)};function nt(R,X,ae){R.transparent===!0&&R.side===zi&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,Xi(R,X,ae),R.side=Hr,R.needsUpdate=!0,Xi(R,X,ae),R.side=zi):Xi(R,X,ae)}this.compile=function(R,X,ae=null){ae===null&&(ae=R),_=yt.get(ae),_.init(X),C.push(_),ae.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),R!==ae&&R.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights();const le=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const De=$.material;if(De)if(Array.isArray(De))for(let Ae=0;Ae<De.length;Ae++){const ct=De[Ae];nt(ct,ae,$),le.add(ct)}else nt(De,ae,$),le.add(De)}),C.pop(),_=null,le},this.compileAsync=function(R,X,ae=null){const le=this.compile(R,X,ae);return new Promise($=>{function De(){if(le.forEach(function(Ae){qe.get(Ae).currentProgram.isReady()&&le.delete(Ae)}),le.size===0){$(R);return}setTimeout(De,10)}Ee.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let _t=null;function Lt(R){_t&&_t(R)}function rn(){In.stop()}function sn(){In.start()}const In=new kg;In.setAnimationLoop(Lt),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(R){_t=R,he.setAnimationLoop(R),R===null?In.stop():In.start()},he.addEventListener("sessionstart",rn),he.addEventListener("sessionend",sn),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(X),X=he.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,X,D),_=yt.get(R,C.length),_.init(X),C.push(_),Fe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ie.setFromProjectionMatrix(Fe),Pe=this.localClippingEnabled,ve=Ce.init(this.clippingPlanes,Pe),S=Ke.get(R,L.length),S.init(),L.push(S),he.enabled===!0&&he.isPresenting===!0){const De=T.xr.getDepthSensingMesh();De!==null&&Bn(De,X,-1/0,T.sortObjects)}Bn(R,X,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(pe,ue),se=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,se&&mt.addToRenderList(S,R),this.info.render.frame++,ve===!0&&Ce.beginShadows();const ae=_.state.shadowsArray;Je.render(ae,R,X),ve===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=S.opaque,$=S.transmissive;if(_.setupLights(),X.isArrayCamera){const De=X.cameras;if($.length>0)for(let Ae=0,ct=De.length;Ae<ct;Ae++){const st=De[Ae];Sn(le,$,R,st)}se&&mt.render(R);for(let Ae=0,ct=De.length;Ae<ct;Ae++){const st=De[Ae];ji(S,R,st,st.viewport)}}else $.length>0&&Sn(le,$,R,X),se&&mt.render(R),ji(S,R,X);D!==null&&(I.updateMultisampleRenderTarget(D),I.updateRenderTargetMipmap(D)),R.isScene===!0&&R.onAfterRender(T,R,X),Te.resetDefaultState(),N=-1,E=null,C.pop(),C.length>0?(_=C[C.length-1],ve===!0&&Ce.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Bn(R,X,ae,le){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ie.intersectsSprite(R)){le&&Ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Fe);const Ae=_e.update(R),ct=R.material;ct.visible&&S.push(R,Ae,ct,ae,Ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ie.intersectsObject(R))){const Ae=_e.update(R),ct=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ze.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ze.copy(Ae.boundingSphere.center)),Ze.applyMatrix4(R.matrixWorld).applyMatrix4(Fe)),Array.isArray(ct)){const st=Ae.groups;for(let Mt=0,wt=st.length;Mt<wt;Mt++){const dt=st[Mt],Nt=ct[dt.materialIndex];Nt&&Nt.visible&&S.push(R,Ae,Nt,ae,Ze.z,dt)}}else ct.visible&&S.push(R,Ae,ct,ae,Ze.z,null)}}const De=R.children;for(let Ae=0,ct=De.length;Ae<ct;Ae++)Bn(De[Ae],X,ae,le)}function ji(R,X,ae,le){const $=R.opaque,De=R.transmissive,Ae=R.transparent;_.setupLightsView(ae),ve===!0&&Ce.setGlobalState(T.clippingPlanes,ae),le&&Ie.viewport(B.copy(le)),$.length>0&&vi($,X,ae),De.length>0&&vi(De,X,ae),Ae.length>0&&vi(Ae,X,ae),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Sn(R,X,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[le.id]===void 0&&(_.state.transmissionRenderTarget[le.id]=new _s(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Ea:fr,minFilter:ms,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const De=_.state.transmissionRenderTarget[le.id],Ae=le.viewport||B;De.setSize(Ae.z,Ae.w);const ct=T.getRenderTarget();T.setRenderTarget(De),T.getClearColor(fe),ne=T.getClearAlpha(),ne<1&&T.setClearColor(16777215,.5),T.clear(),se&&mt.render(ae);const st=T.toneMapping;T.toneMapping=Br;const Mt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),_.setupLightsView(le),ve===!0&&Ce.setGlobalState(T.clippingPlanes,le),vi(R,ae,le),I.updateMultisampleRenderTarget(De),I.updateRenderTargetMipmap(De),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let dt=0,Nt=X.length;dt<Nt;dt++){const kt=X[dt],Pt=kt.object,Tn=kt.geometry,Tt=kt.material,pt=kt.group;if(Tt.side===zi&&Pt.layers.test(le.layers)){const _i=Tt.side;Tt.side=$n,Tt.needsUpdate=!0,Ni(Pt,ae,le,Tn,Tt,pt),Tt.side=_i,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(I.updateMultisampleRenderTarget(De),I.updateRenderTargetMipmap(De))}T.setRenderTarget(ct),T.setClearColor(fe,ne),Mt!==void 0&&(le.viewport=Mt),T.toneMapping=st}function vi(R,X,ae){const le=X.isScene===!0?X.overrideMaterial:null;for(let $=0,De=R.length;$<De;$++){const Ae=R[$],ct=Ae.object,st=Ae.geometry,Mt=le===null?Ae.material:le,wt=Ae.group;ct.layers.test(ae.layers)&&Ni(ct,X,ae,st,Mt,wt)}}function Ni(R,X,ae,le,$,De){R.onBeforeRender(T,X,ae,le,$,De),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(T,X,ae,le,R,De),$.transparent===!0&&$.side===zi&&$.forceSinglePass===!1?($.side=$n,$.needsUpdate=!0,T.renderBufferDirect(ae,X,le,$,R,De),$.side=Hr,$.needsUpdate=!0,T.renderBufferDirect(ae,X,le,$,R,De),$.side=zi):T.renderBufferDirect(ae,X,le,$,R,De),R.onAfterRender(T,X,ae,le,$,De)}function Xi(R,X,ae){X.isScene!==!0&&(X=St);const le=qe.get(R),$=_.state.lights,De=_.state.shadowsArray,Ae=$.state.version,ct=tt.getParameters(R,$.state,De,X,ae),st=tt.getProgramCacheKey(ct);let Mt=le.programs;le.environment=R.isMeshStandardMaterial?X.environment:null,le.fog=X.fog,le.envMap=(R.isMeshStandardMaterial?K:P).get(R.envMap||le.environment),le.envMapRotation=le.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Mt===void 0&&(R.addEventListener("dispose",me),Mt=new Map,le.programs=Mt);let wt=Mt.get(st);if(wt!==void 0){if(le.currentProgram===wt&&le.lightsStateVersion===Ae)return Zn(R,ct),wt}else ct.uniforms=tt.getUniforms(R),R.onBeforeCompile(ct,T),wt=tt.acquireProgram(ct,st),Mt.set(st,wt),le.uniforms=ct.uniforms;const dt=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(dt.clippingPlanes=Ce.uniform),Zn(R,ct),le.needsLights=xt(R),le.lightsStateVersion=Ae,le.needsLights&&(dt.ambientLightColor.value=$.state.ambient,dt.lightProbe.value=$.state.probe,dt.directionalLights.value=$.state.directional,dt.directionalLightShadows.value=$.state.directionalShadow,dt.spotLights.value=$.state.spot,dt.spotLightShadows.value=$.state.spotShadow,dt.rectAreaLights.value=$.state.rectArea,dt.ltc_1.value=$.state.rectAreaLTC1,dt.ltc_2.value=$.state.rectAreaLTC2,dt.pointLights.value=$.state.point,dt.pointLightShadows.value=$.state.pointShadow,dt.hemisphereLights.value=$.state.hemi,dt.directionalShadowMap.value=$.state.directionalShadowMap,dt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,dt.spotShadowMap.value=$.state.spotShadowMap,dt.spotLightMatrix.value=$.state.spotLightMatrix,dt.spotLightMap.value=$.state.spotLightMap,dt.pointShadowMap.value=$.state.pointShadowMap,dt.pointShadowMatrix.value=$.state.pointShadowMatrix),le.currentProgram=wt,le.uniformsList=null,wt}function Wr(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=hc.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Zn(R,X){const ae=qe.get(R);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function jr(R,X,ae,le,$){X.isScene!==!0&&(X=St),I.resetTextureUnits();const De=X.fog,Ae=le.isMeshStandardMaterial?X.environment:null,ct=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Mo,st=(le.isMeshStandardMaterial?K:P).get(le.envMap||Ae),Mt=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,wt=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),dt=!!ae.morphAttributes.position,Nt=!!ae.morphAttributes.normal,kt=!!ae.morphAttributes.color;let Pt=Br;le.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Pt=T.toneMapping);const Tn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Tt=Tn!==void 0?Tn.length:0,pt=qe.get(le),_i=_.state.lights;if(ve===!0&&(Pe===!0||R!==E)){const Dn=R===E&&le.id===N;Ce.setState(le,R,Dn)}let Ft=!1;le.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==_i.state.version||pt.outputColorSpace!==ct||$.isBatchedMesh&&pt.batching===!1||!$.isBatchedMesh&&pt.batching===!0||$.isBatchedMesh&&pt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&pt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&pt.instancing===!1||!$.isInstancedMesh&&pt.instancing===!0||$.isSkinnedMesh&&pt.skinning===!1||!$.isSkinnedMesh&&pt.skinning===!0||$.isInstancedMesh&&pt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&pt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&pt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&pt.instancingMorph===!1&&$.morphTexture!==null||pt.envMap!==st||le.fog===!0&&pt.fog!==De||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Ce.numPlanes||pt.numIntersection!==Ce.numIntersection)||pt.vertexAlphas!==Mt||pt.vertexTangents!==wt||pt.morphTargets!==dt||pt.morphNormals!==Nt||pt.morphColors!==kt||pt.toneMapping!==Pt||pt.morphTargetsCount!==Tt)&&(Ft=!0):(Ft=!0,pt.__version=le.version);let An=pt.currentProgram;Ft===!0&&(An=Xi(le,X,$));let xi=!1,cn=!1,Ii=!1;const Gt=An.getUniforms(),ii=pt.uniforms;if(Ie.useProgram(An.program)&&(xi=!0,cn=!0,Ii=!0),le.id!==N&&(N=le.id,cn=!0),xi||E!==R){Ie.buffers.depth.getReversed()?(Se.copy(R.projectionMatrix),py(Se),my(Se),Gt.setValue(O,"projectionMatrix",Se)):Gt.setValue(O,"projectionMatrix",R.projectionMatrix),Gt.setValue(O,"viewMatrix",R.matrixWorldInverse);const ri=Gt.map.cameraPosition;ri!==void 0&&ri.setValue(O,Xe.setFromMatrixPosition(R.matrixWorld)),We.logarithmicDepthBuffer&&Gt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Gt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,cn=!0,Ii=!0)}if($.isSkinnedMesh){Gt.setOptional(O,$,"bindMatrix"),Gt.setOptional(O,$,"bindMatrixInverse");const Dn=$.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Gt.setValue(O,"boneTexture",Dn.boneTexture,I))}$.isBatchedMesh&&(Gt.setOptional(O,$,"batchingTexture"),Gt.setValue(O,"batchingTexture",$._matricesTexture,I),Gt.setOptional(O,$,"batchingIdTexture"),Gt.setValue(O,"batchingIdTexture",$._indirectTexture,I),Gt.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&Gt.setValue(O,"batchingColorTexture",$._colorsTexture,I));const qi=ae.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&ot.update($,ae,An),(cn||pt.receiveShadow!==$.receiveShadow)&&(pt.receiveShadow=$.receiveShadow,Gt.setValue(O,"receiveShadow",$.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(ii.envMap.value=st,ii.flipEnvMap.value=st.isCubeTexture&&st.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&X.environment!==null&&(ii.envMapIntensity.value=X.environmentIntensity),cn&&(Gt.setValue(O,"toneMappingExposure",T.toneMappingExposure),pt.needsLights&&Ve(ii,Ii),De&&le.fog===!0&&Ge.refreshFogUniforms(ii,De),Ge.refreshMaterialUniforms(ii,le,V,J,_.state.transmissionRenderTarget[R.id]),hc.upload(O,Wr(pt),ii,I)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(hc.upload(O,Wr(pt),ii,I),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Gt.setValue(O,"center",$.center),Gt.setValue(O,"modelViewMatrix",$.modelViewMatrix),Gt.setValue(O,"normalMatrix",$.normalMatrix),Gt.setValue(O,"modelMatrix",$.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Dn=le.uniformsGroups;for(let ri=0,Vn=Dn.length;ri<Vn;ri++){const ba=Dn[ri];H.update(ba,An),H.bind(ba,An)}}return An}function Ve(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function xt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(R,X,ae){qe.get(R.texture).__webglTexture=X,qe.get(R.depthTexture).__webglTexture=ae;const le=qe.get(R);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,X){const ae=qe.get(R);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ae=0){D=R,U=X,F=ae;let le=!0,$=null,De=!1,Ae=!1;if(R){const st=qe.get(R);if(st.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(O.FRAMEBUFFER,null),le=!1;else if(st.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(st.__hasExternalTextures)I.rebindTextures(R,qe.get(R.texture).__webglTexture,qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const dt=R.depthTexture;if(st.__boundDepthTexture!==dt){if(dt!==null&&qe.has(dt)&&(R.width!==dt.image.width||R.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const Mt=R.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(Ae=!0);const wt=qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(wt[X])?$=wt[X][ae]:$=wt[X],De=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?$=qe.get(R).__webglMultisampledFramebuffer:Array.isArray(wt)?$=wt[ae]:$=wt,B.copy(R.viewport),re.copy(R.scissor),Q=R.scissorTest}else B.copy(z).multiplyScalar(V).floor(),re.copy(ce).multiplyScalar(V).floor(),Q=He;if(Ie.bindFramebuffer(O.FRAMEBUFFER,$)&&le&&Ie.drawBuffers(R,$),Ie.viewport(B),Ie.scissor(re),Ie.setScissorTest(Q),De){const st=qe.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,st.__webglTexture,ae)}else if(Ae){const st=qe.get(R.texture),Mt=X||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,st.__webglTexture,ae||0,Mt)}N=-1},this.readRenderTargetPixels=function(R,X,ae,le,$,De,Ae){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(ct=ct[Ae]),ct){Ie.bindFramebuffer(O.FRAMEBUFFER,ct);try{const st=R.texture,Mt=st.format,wt=st.type;if(!We.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-le&&ae>=0&&ae<=R.height-$&&O.readPixels(X,ae,le,$,Ye.convert(Mt),Ye.convert(wt),De)}finally{const st=D!==null?qe.get(D).__webglFramebuffer:null;Ie.bindFramebuffer(O.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(R,X,ae,le,$,De,Ae){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(ct=ct[Ae]),ct){const st=R.texture,Mt=st.format,wt=st.type;if(!We.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=R.width-le&&ae>=0&&ae<=R.height-$){Ie.bindFramebuffer(O.FRAMEBUFFER,ct);const dt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,dt),O.bufferData(O.PIXEL_PACK_BUFFER,De.byteLength,O.STREAM_READ),O.readPixels(X,ae,le,$,Ye.convert(Mt),Ye.convert(wt),0);const Nt=D!==null?qe.get(D).__webglFramebuffer:null;Ie.bindFramebuffer(O.FRAMEBUFFER,Nt);const kt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hy(O,kt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,dt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,De),O.deleteBuffer(dt),O.deleteSync(kt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,X=null,ae=0){R.isTexture!==!0&&(fa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1]);const le=Math.pow(2,-ae),$=Math.floor(R.image.width*le),De=Math.floor(R.image.height*le),Ae=X!==null?X.x:0,ct=X!==null?X.y:0;I.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,ae,0,0,Ae,ct,$,De),Ie.unbindTexture()},this.copyTextureToTexture=function(R,X,ae=null,le=null,$=0){R.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,R=arguments[1],X=arguments[2],$=arguments[3]||0,ae=null);let De,Ae,ct,st,Mt,wt,dt,Nt,kt;const Pt=R.isCompressedTexture?R.mipmaps[$]:R.image;ae!==null?(De=ae.max.x-ae.min.x,Ae=ae.max.y-ae.min.y,ct=ae.isBox3?ae.max.z-ae.min.z:1,st=ae.min.x,Mt=ae.min.y,wt=ae.isBox3?ae.min.z:0):(De=Pt.width,Ae=Pt.height,ct=Pt.depth||1,st=0,Mt=0,wt=0),le!==null?(dt=le.x,Nt=le.y,kt=le.z):(dt=0,Nt=0,kt=0);const Tn=Ye.convert(X.format),Tt=Ye.convert(X.type);let pt;X.isData3DTexture?(I.setTexture3D(X,0),pt=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),pt=O.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),pt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const _i=O.getParameter(O.UNPACK_ROW_LENGTH),Ft=O.getParameter(O.UNPACK_IMAGE_HEIGHT),An=O.getParameter(O.UNPACK_SKIP_PIXELS),xi=O.getParameter(O.UNPACK_SKIP_ROWS),cn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,st),O.pixelStorei(O.UNPACK_SKIP_ROWS,Mt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,wt);const Ii=R.isDataArrayTexture||R.isData3DTexture,Gt=X.isDataArrayTexture||X.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ii=qe.get(R),qi=qe.get(X),Dn=qe.get(ii.__renderTarget),ri=qe.get(qi.__renderTarget);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let Vn=0;Vn<ct;Vn++)Ii&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(R).__webglTexture,$,wt+Vn),R.isDepthTexture?(Gt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(X).__webglTexture,$,kt+Vn),O.blitFramebuffer(st,Mt,De,Ae,dt,Nt,De,Ae,O.DEPTH_BUFFER_BIT,O.NEAREST)):Gt?O.copyTexSubImage3D(pt,$,dt,Nt,kt+Vn,st,Mt,De,Ae):O.copyTexSubImage2D(pt,$,dt,Nt,kt+Vn,st,Mt,De,Ae);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gt?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(pt,$,dt,Nt,kt,De,Ae,ct,Tn,Tt,Pt.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(pt,$,dt,Nt,kt,De,Ae,ct,Tn,Pt.data):O.texSubImage3D(pt,$,dt,Nt,kt,De,Ae,ct,Tn,Tt,Pt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,$,dt,Nt,De,Ae,Tn,Tt,Pt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,$,dt,Nt,Pt.width,Pt.height,Tn,Pt.data):O.texSubImage2D(O.TEXTURE_2D,$,dt,Nt,De,Ae,Tn,Tt,Pt);O.pixelStorei(O.UNPACK_ROW_LENGTH,_i),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft),O.pixelStorei(O.UNPACK_SKIP_PIXELS,An),O.pixelStorei(O.UNPACK_SKIP_ROWS,xi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,cn),$===0&&X.generateMipmaps&&O.generateMipmap(pt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(R,X,ae=null,le=null,$=0){return R.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,R=arguments[2],X=arguments[3],$=arguments[4]||0),fa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,X,ae,le,$)},this.initRenderTarget=function(R){qe.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Ie.unbindTexture()},this.resetState=function(){U=0,F=0,D=null,Ie.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class _c{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Rt(e),this.near=t,this.far=r}clone(){return new _c(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tw extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Aw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kf,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ur()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ur()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const On=new G;class xc{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Bi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ht(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),r=Ht(r,this.array),o=Ht(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),r=Ht(r,this.array),o=Ht(o,this.array),l=Ht(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new gi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jg extends ys{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ro;const aa=new G,so=new G,oo=new G,ao=new Be,la=new Be,Xg=new qt,Kl=new G,ca=new G,Jl=new G,W0=new Be,zd=new Be,j0=new Be;class Cw extends hn{constructor(e=new jg){if(super(),this.isSprite=!0,this.type="Sprite",ro===void 0){ro=new yn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Aw(t,5);ro.setIndex([0,1,2,0,2,3]),ro.setAttribute("position",new xc(r,3,0,!1)),ro.setAttribute("uv",new xc(r,2,3,!1))}this.geometry=ro,this.material=e,this.center=new Be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),Xg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-oo.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const u=this.center;Ql(Kl.set(-.5,-.5,0),oo,u,so,o,l),Ql(ca.set(.5,-.5,0),oo,u,so,o,l),Ql(Jl.set(.5,.5,0),oo,u,so,o,l),W0.set(0,0),zd.set(1,0),j0.set(1,1);let d=e.ray.intersectTriangle(Kl,ca,Jl,!1,aa);if(d===null&&(Ql(ca.set(-.5,.5,0),oo,u,so,o,l),zd.set(0,1),d=e.ray.intersectTriangle(Kl,Jl,ca,!1,aa),d===null))return;const f=e.ray.origin.distanceTo(aa);f<e.near||f>e.far||t.push({distance:f,point:aa.clone(),uv:pi.getInterpolation(aa,Kl,ca,Jl,W0,zd,j0,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ql(s,e,t,r,o,l){ao.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(la.x=l*ao.x-o*ao.y,la.y=o*ao.x+l*ao.y):la.copy(ao),s.copy(e),s.x+=la.x,s.y+=la.y,s.applyMatrix4(Xg)}class qg extends ys{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const X0=new qt,Vf=new Pg,ec=new wc,tc=new G;class bw extends hn{constructor(e=new yn,t=new qg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ec.copy(r.boundingSphere),ec.applyMatrix4(o),ec.radius+=l,e.ray.intersectsSphere(ec)===!1)return;X0.copy(o).invert(),Vf.copy(e.ray).applyMatrix4(X0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=r.index,y=r.attributes.position;if(p!==null){const g=Math.max(0,u.start),x=Math.min(p.count,u.start+u.count);for(let M=g,A=x;M<A;M++){const S=p.getX(M);tc.fromBufferAttribute(y,S),q0(tc,S,f,o,e,t,this)}}else{const g=Math.max(0,u.start),x=Math.min(y.count,u.start+u.count);for(let M=g,A=x;M<A;M++)tc.fromBufferAttribute(y,M),q0(tc,M,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function q0(s,e,t,r,o,l,u){const d=Vf.distanceSqToPoint(s);if(d<t){const f=new G;Vf.closestPointToPoint(s,f),f.applyMatrix4(r);const p=o.ray.origin.distanceTo(f);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Rw extends zn{constructor(e,t,r,o,l,u,d,f,p){super(e,t,r,o,l,u,d,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,f=l-1,p;for(;d<=f;)if(o=Math.floor(d+(f-d)/2),p=r[o]-u,p<0)d=o+1;else if(p>0)f=o-1;else{f=o;break}if(o=f,r[o]===u)return o/(l-1);const m=r[o],g=r[o+1]-m,x=(u-m)/g;return(o+x)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),d=this.getPoint(l),f=t||(u.isVector2?new Be:new G);return f.copy(d).sub(u).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new G,o=[],l=[],u=[],d=new G,f=new qt;for(let x=0;x<=e;x++){const M=x/e;o[x]=this.getTangentAt(M,new G)}l[0]=new G,u[0]=new G;let p=Number.MAX_VALUE;const m=Math.abs(o[0].x),y=Math.abs(o[0].y),g=Math.abs(o[0].z);m<=p&&(p=m,r.set(1,0,0)),y<=p&&(p=y,r.set(0,1,0)),g<=p&&r.set(0,0,1),d.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],d),u[0].crossVectors(o[0],l[0]);for(let x=1;x<=e;x++){if(l[x]=l[x-1].clone(),u[x]=u[x-1].clone(),d.crossVectors(o[x-1],o[x]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(wn(o[x-1].dot(o[x]),-1,1));l[x].applyMatrix4(f.makeRotationAxis(d,M))}u[x].crossVectors(o[x],l[x])}if(t===!0){let x=Math.acos(wn(l[0].dot(l[e]),-1,1));x/=e,o[0].dot(d.crossVectors(l[0],l[e]))>0&&(x=-x);for(let M=1;M<=e;M++)l[M].applyMatrix4(f.makeRotationAxis(o[M],x*M)),u[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class oh extends Wi{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,d=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=f}getPoint(e,t=new Be){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const d=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const m=Math.cos(this.aRotation),y=Math.sin(this.aRotation),g=f-this.aX,x=p-this.aY;f=g*m-x*y+this.aX,p=g*y+x*m+this.aY}return r.set(f,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pw extends oh{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function ah(){let s=0,e=0,t=0,r=0;function o(l,u,d,f){s=l,e=d,t=-3*l+3*u-2*d-f,r=2*l-2*u+d+f}return{initCatmullRom:function(l,u,d,f,p){o(u,d,p*(d-l),p*(f-u))},initNonuniformCatmullRom:function(l,u,d,f,p,m,y){let g=(u-l)/p-(d-l)/(p+m)+(d-u)/m,x=(d-u)/m-(f-u)/(m+y)+(f-d)/y;g*=m,x*=m,o(u,d,g,x)},calc:function(l){const u=l*l,d=u*l;return s+e*l+t*u+r*d}}}const nc=new G,Bd=new ah,Vd=new ah,Hd=new ah;class Yg extends Wi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new G){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),f=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:f===0&&d===l-1&&(d=l-2,f=1);let p,m;this.closed||d>0?p=o[(d-1)%l]:(nc.subVectors(o[0],o[1]).add(o[0]),p=nc);const y=o[d%l],g=o[(d+1)%l];if(this.closed||d+2<l?m=o[(d+2)%l]:(nc.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=nc),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(y),x),A=Math.pow(y.distanceToSquared(g),x),S=Math.pow(g.distanceToSquared(m),x);A<1e-4&&(A=1),M<1e-4&&(M=A),S<1e-4&&(S=A),Bd.initNonuniformCatmullRom(p.x,y.x,g.x,m.x,M,A,S),Vd.initNonuniformCatmullRom(p.y,y.y,g.y,m.y,M,A,S),Hd.initNonuniformCatmullRom(p.z,y.z,g.z,m.z,M,A,S)}else this.curveType==="catmullrom"&&(Bd.initCatmullRom(p.x,y.x,g.x,m.x,this.tension),Vd.initCatmullRom(p.y,y.y,g.y,m.y,this.tension),Hd.initCatmullRom(p.z,y.z,g.z,m.z,this.tension));return r.set(Bd.calc(f),Vd.calc(f),Hd.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new G().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Y0(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,d=s*s,f=s*d;return(2*t-2*r+l+u)*f+(-3*t+3*r-2*l-u)*d+l*s+t}function Lw(s,e){const t=1-s;return t*t*e}function Nw(s,e){return 2*(1-s)*s*e}function Iw(s,e){return s*s*e}function pa(s,e,t,r){return Lw(s,e)+Nw(s,t)+Iw(s,r)}function Dw(s,e){const t=1-s;return t*t*t*e}function Uw(s,e){const t=1-s;return 3*t*t*s*e}function Fw(s,e){return 3*(1-s)*s*s*e}function Ow(s,e){return s*s*s*e}function ma(s,e,t,r,o){return Dw(s,e)+Uw(s,t)+Fw(s,r)+Ow(s,o)}class $g extends Wi{constructor(e=new Be,t=new Be,r=new Be,o=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Be){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(ma(e,o.x,l.x,u.x,d.x),ma(e,o.y,l.y,u.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kw extends Wi{constructor(e=new G,t=new G,r=new G,o=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(ma(e,o.x,l.x,u.x,d.x),ma(e,o.y,l.y,u.y,d.y),ma(e,o.z,l.z,u.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zg extends Wi{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zw extends Wi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kg extends Wi{constructor(e=new Be,t=new Be,r=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Be){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(pa(e,o.x,l.x,u.x),pa(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jg extends Wi{constructor(e=new G,t=new G,r=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(pa(e,o.x,l.x,u.x),pa(e,o.y,l.y,u.y),pa(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qg extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),d=l-u,f=o[u===0?u:u-1],p=o[u],m=o[u>o.length-2?o.length-1:u+1],y=o[u>o.length-3?o.length-1:u+2];return r.set(Y0(d,f.x,p.x,m.x,y.x),Y0(d,f.y,p.y,m.y,y.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Be().fromArray(o))}return this}}var yc=Object.freeze({__proto__:null,ArcCurve:Pw,CatmullRomCurve3:Yg,CubicBezierCurve:$g,CubicBezierCurve3:kw,EllipseCurve:oh,LineCurve:Zg,LineCurve3:zw,QuadraticBezierCurve:Kg,QuadraticBezierCurve3:Jg,SplineCurve:Qg});class Bw extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const u=o[l]-r,d=this.curves[l],f=d.getLength(),p=f===0?0:1-u/f;return d.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const u=l[o],d=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,f=u.getPoints(d);for(let p=0;p<f.length;p++){const m=f[p];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new yc[o.type]().fromJSON(o))}return this}}class Hf extends Bw{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new Zg(this.currentPoint.clone(),new Be(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new Kg(this.currentPoint.clone(),new Be(e,t),new Be(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,u){const d=new $g(this.currentPoint.clone(),new Be(e,t),new Be(r,o),new Be(l,u));return this.curves.push(d),this.currentPoint.set(l,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new Qg(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,u){const d=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+d,t+f,r,o,l,u),this}absarc(e,t,r,o,l,u){return this.absellipse(e,t,r,r,o,l,u),this}ellipse(e,t,r,o,l,u,d,f){const p=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+p,t+m,r,o,l,u,d,f),this}absellipse(e,t,r,o,l,u,d,f){const p=new oh(e,t,r,o,l,u,d,f);if(this.curves.length>0){const y=p.getPoint(0);y.equals(this.currentPoint)||this.lineTo(y.x,y.y)}this.curves.push(p);const m=p.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class lh extends yn{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=wn(o,0,Math.PI*2);const l=[],u=[],d=[],f=[],p=[],m=1/t,y=new G,g=new Be,x=new G,M=new G,A=new G;let S=0,_=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:S=e[L+1].x-e[L].x,_=e[L+1].y-e[L].y,x.x=_*1,x.y=-S,x.z=_*0,A.copy(x),x.normalize(),f.push(x.x,x.y,x.z);break;case e.length-1:f.push(A.x,A.y,A.z);break;default:S=e[L+1].x-e[L].x,_=e[L+1].y-e[L].y,x.x=_*1,x.y=-S,x.z=_*0,M.copy(x),x.x+=A.x,x.y+=A.y,x.z+=A.z,x.normalize(),f.push(x.x,x.y,x.z),A.copy(M)}for(let L=0;L<=t;L++){const C=r+L*m*o,T=Math.sin(C),j=Math.cos(C);for(let U=0;U<=e.length-1;U++){y.x=e[U].x*T,y.y=e[U].y,y.z=e[U].x*j,u.push(y.x,y.y,y.z),g.x=L/t,g.y=U/(e.length-1),d.push(g.x,g.y);const F=f[3*U+0]*T,D=f[3*U+1],N=f[3*U+0]*j;p.push(F,D,N)}}for(let L=0;L<t;L++)for(let C=0;C<e.length-1;C++){const T=C+L*e.length,j=T,U=T+e.length,F=T+e.length+1,D=T+1;l.push(j,U,D),l.push(F,D,U)}this.setIndex(l),this.setAttribute("position",new zt(u,3)),this.setAttribute("uv",new zt(d,2)),this.setAttribute("normal",new zt(p,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lh(e.points,e.segments,e.phiStart,e.phiLength)}}class Sc extends lh{constructor(e=1,t=1,r=4,o=8){const l=new Hf;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),o),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:o}}static fromJSON(e){return new Sc(e.radius,e.length,e.capSegments,e.radialSegments)}}class ln extends yn{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const p=this;o=Math.floor(o),l=Math.floor(l);const m=[],y=[],g=[],x=[];let M=0;const A=[],S=r/2;let _=0;L(),u===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(m),this.setAttribute("position",new zt(y,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(x,2));function L(){const T=new G,j=new G;let U=0;const F=(t-e)/r;for(let D=0;D<=l;D++){const N=[],E=D/l,B=E*(t-e)+e;for(let re=0;re<=o;re++){const Q=re/o,fe=Q*f+d,ne=Math.sin(fe),Z=Math.cos(fe);j.x=B*ne,j.y=-E*r+S,j.z=B*Z,y.push(j.x,j.y,j.z),T.set(ne,F,Z).normalize(),g.push(T.x,T.y,T.z),x.push(Q,1-E),N.push(M++)}A.push(N)}for(let D=0;D<o;D++)for(let N=0;N<l;N++){const E=A[N][D],B=A[N+1][D],re=A[N+1][D+1],Q=A[N][D+1];(e>0||N!==0)&&(m.push(E,B,Q),U+=3),(t>0||N!==l-1)&&(m.push(B,re,Q),U+=3)}p.addGroup(_,U,0),_+=U}function C(T){const j=M,U=new Be,F=new G;let D=0;const N=T===!0?e:t,E=T===!0?1:-1;for(let re=1;re<=o;re++)y.push(0,S*E,0),g.push(0,E,0),x.push(.5,.5),M++;const B=M;for(let re=0;re<=o;re++){const fe=re/o*f+d,ne=Math.cos(fe),Z=Math.sin(fe);F.x=N*Z,F.y=S*E,F.z=N*ne,y.push(F.x,F.y,F.z),g.push(0,E,0),U.x=ne*.5+.5,U.y=Z*.5*E+.5,x.push(U.x,U.y),M++}for(let re=0;re<o;re++){const Q=j+re,fe=B+re;T===!0?m.push(fe,fe+1,Q):m.push(fe+1,fe,Q),D+=3}p.addGroup(_,D,T===!0?1:2),_+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hi extends ln{constructor(e=1,t=1,r=32,o=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,r,o,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new Hi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends yn{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];d(o),p(r),m(),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(l.slice(),3)),this.setAttribute("uv",new zt(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const C=new G,T=new G,j=new G;for(let U=0;U<t.length;U+=3)x(t[U+0],C),x(t[U+1],T),x(t[U+2],j),f(C,T,j,L)}function f(L,C,T,j){const U=j+1,F=[];for(let D=0;D<=U;D++){F[D]=[];const N=L.clone().lerp(T,D/U),E=C.clone().lerp(T,D/U),B=U-D;for(let re=0;re<=B;re++)re===0&&D===U?F[D][re]=N:F[D][re]=N.clone().lerp(E,re/B)}for(let D=0;D<U;D++)for(let N=0;N<2*(U-D)-1;N++){const E=Math.floor(N/2);N%2===0?(g(F[D][E+1]),g(F[D+1][E]),g(F[D][E])):(g(F[D][E+1]),g(F[D+1][E+1]),g(F[D+1][E]))}}function p(L){const C=new G;for(let T=0;T<l.length;T+=3)C.x=l[T+0],C.y=l[T+1],C.z=l[T+2],C.normalize().multiplyScalar(L),l[T+0]=C.x,l[T+1]=C.y,l[T+2]=C.z}function m(){const L=new G;for(let C=0;C<l.length;C+=3){L.x=l[C+0],L.y=l[C+1],L.z=l[C+2];const T=S(L)/2/Math.PI+.5,j=_(L)/Math.PI+.5;u.push(T,1-j)}M(),y()}function y(){for(let L=0;L<u.length;L+=6){const C=u[L+0],T=u[L+2],j=u[L+4],U=Math.max(C,T,j),F=Math.min(C,T,j);U>.9&&F<.1&&(C<.2&&(u[L+0]+=1),T<.2&&(u[L+2]+=1),j<.2&&(u[L+4]+=1))}}function g(L){l.push(L.x,L.y,L.z)}function x(L,C){const T=L*3;C.x=e[T+0],C.y=e[T+1],C.z=e[T+2]}function M(){const L=new G,C=new G,T=new G,j=new G,U=new Be,F=new Be,D=new Be;for(let N=0,E=0;N<l.length;N+=9,E+=6){L.set(l[N+0],l[N+1],l[N+2]),C.set(l[N+3],l[N+4],l[N+5]),T.set(l[N+6],l[N+7],l[N+8]),U.set(u[E+0],u[E+1]),F.set(u[E+2],u[E+3]),D.set(u[E+4],u[E+5]),j.copy(L).add(C).add(T).divideScalar(3);const B=S(j);A(U,E+0,L,B),A(F,E+2,C,B),A(D,E+4,T,B)}}function A(L,C,T,j){j<0&&L.x===1&&(u[C]=L.x-1),T.x===0&&T.z===0&&(u[C]=j/2/Math.PI+.5)}function S(L){return Math.atan2(L.z,-L.x)}function _(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.vertices,e.indices,e.radius,e.details)}}class ch extends Ca{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=1/r,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-r,0,-o,r,0,o,-r,0,o,r,-o,-r,0,-o,r,0,o,-r,0,o,r,0,-r,0,-o,r,0,-o,-r,0,o,r,0,o],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,u,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ch(e.radius,e.detail)}}class ev extends Hf{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new Hf().fromJSON(o))}return this}}const Vw={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=tv(s,0,o,t,!0);const u=[];if(!l||l.next===l.prev)return u;let d,f,p,m,y,g,x;if(r&&(l=Xw(s,e,l,t)),s.length>80*t){d=p=s[0],f=m=s[1];for(let M=t;M<o;M+=t)y=s[M],g=s[M+1],y<d&&(d=y),g<f&&(f=g),y>p&&(p=y),g>m&&(m=g);x=Math.max(p-d,m-f),x=x!==0?32767/x:0}return _a(l,u,t,d,f,x,0),u}};function tv(s,e,t,r,o){let l,u;if(o===iT(s,e,t,r)>0)for(l=e;l<t;l+=r)u=$0(l,s[l],s[l+1],u);else for(l=t-r;l>=e;l-=r)u=$0(l,s[l],s[l+1],u);return u&&Ac(u,u.next)&&(ya(u),u=u.next),u}function xs(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(Ac(t,t.next)||Qt(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function _a(s,e,t,r,o,l,u){if(!s)return;!u&&l&&Kw(s,r,o,l);let d=s,f,p;for(;s.prev!==s.next;){if(f=s.prev,p=s.next,l?Gw(s,r,o,l):Hw(s)){e.push(f.i/t|0),e.push(s.i/t|0),e.push(p.i/t|0),ya(s),s=p.next,d=p.next;continue}if(s=p,s===d){u?u===1?(s=Ww(xs(s),e,t),_a(s,e,t,r,o,l,2)):u===2&&jw(s,e,t,r,o,l):_a(xs(s),e,t,r,o,l,1);break}}}function Hw(s){const e=s.prev,t=s,r=s.next;if(Qt(e,t,r)>=0)return!1;const o=e.x,l=t.x,u=r.x,d=e.y,f=t.y,p=r.y,m=o<l?o<u?o:u:l<u?l:u,y=d<f?d<p?d:p:f<p?f:p,g=o>l?o>u?o:u:l>u?l:u,x=d>f?d>p?d:p:f>p?f:p;let M=r.next;for(;M!==e;){if(M.x>=m&&M.x<=g&&M.y>=y&&M.y<=x&&uo(o,d,l,f,u,p,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Gw(s,e,t,r){const o=s.prev,l=s,u=s.next;if(Qt(o,l,u)>=0)return!1;const d=o.x,f=l.x,p=u.x,m=o.y,y=l.y,g=u.y,x=d<f?d<p?d:p:f<p?f:p,M=m<y?m<g?m:g:y<g?y:g,A=d>f?d>p?d:p:f>p?f:p,S=m>y?m>g?m:g:y>g?y:g,_=Gf(x,M,e,t,r),L=Gf(A,S,e,t,r);let C=s.prevZ,T=s.nextZ;for(;C&&C.z>=_&&T&&T.z<=L;){if(C.x>=x&&C.x<=A&&C.y>=M&&C.y<=S&&C!==o&&C!==u&&uo(d,m,f,y,p,g,C.x,C.y)&&Qt(C.prev,C,C.next)>=0||(C=C.prevZ,T.x>=x&&T.x<=A&&T.y>=M&&T.y<=S&&T!==o&&T!==u&&uo(d,m,f,y,p,g,T.x,T.y)&&Qt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;C&&C.z>=_;){if(C.x>=x&&C.x<=A&&C.y>=M&&C.y<=S&&C!==o&&C!==u&&uo(d,m,f,y,p,g,C.x,C.y)&&Qt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;T&&T.z<=L;){if(T.x>=x&&T.x<=A&&T.y>=M&&T.y<=S&&T!==o&&T!==u&&uo(d,m,f,y,p,g,T.x,T.y)&&Qt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Ww(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!Ac(o,l)&&nv(o,r,r.next,l)&&xa(o,l)&&xa(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ya(r),ya(r.next),r=s=l),r=r.next}while(r!==s);return xs(r)}function jw(s,e,t,r,o,l){let u=s;do{let d=u.next.next;for(;d!==u.prev;){if(u.i!==d.i&&eT(u,d)){let f=iv(u,d);u=xs(u,u.next),f=xs(f,f.next),_a(u,e,t,r,o,l,0),_a(f,e,t,r,o,l,0);return}d=d.next}u=u.next}while(u!==s)}function Xw(s,e,t,r){const o=[];let l,u,d,f,p;for(l=0,u=e.length;l<u;l++)d=e[l]*r,f=l<u-1?e[l+1]*r:s.length,p=tv(s,d,f,r,!1),p===p.next&&(p.steiner=!0),o.push(Qw(p));for(o.sort(qw),l=0;l<o.length;l++)t=Yw(o[l],t);return t}function qw(s,e){return s.x-e.x}function Yw(s,e){const t=$w(s,e);if(!t)return e;const r=iv(t,s);return xs(r,r.next),xs(t,t.next)}function $w(s,e){let t=e,r=-1/0,o;const l=s.x,u=s.y;do{if(u<=t.y&&u>=t.next.y&&t.next.y!==t.y){const g=t.x+(u-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=l&&g>r&&(r=g,o=t.x<t.next.x?t:t.next,g===l))return o}t=t.next}while(t!==e);if(!o)return null;const d=o,f=o.x,p=o.y;let m=1/0,y;t=o;do l>=t.x&&t.x>=f&&l!==t.x&&uo(u<p?l:r,u,f,p,u<p?r:l,u,t.x,t.y)&&(y=Math.abs(u-t.y)/(l-t.x),xa(t,s)&&(y<m||y===m&&(t.x>o.x||t.x===o.x&&Zw(o,t)))&&(o=t,m=y)),t=t.next;while(t!==d);return o}function Zw(s,e){return Qt(s.prev,s,e.prev)<0&&Qt(e.next,s,s.next)<0}function Kw(s,e,t,r){let o=s;do o.z===0&&(o.z=Gf(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,Jw(o)}function Jw(s){let e,t,r,o,l,u,d,f,p=1;do{for(t=s,s=null,l=null,u=0;t;){for(u++,r=t,d=0,e=0;e<p&&(d++,r=r.nextZ,!!r);e++);for(f=p;d>0||f>0&&r;)d!==0&&(f===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,d--):(o=r,r=r.nextZ,f--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,p*=2}while(u>1);return s}function Gf(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Qw(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function uo(s,e,t,r,o,l,u,d){return(o-u)*(e-d)>=(s-u)*(l-d)&&(s-u)*(r-d)>=(t-u)*(e-d)&&(t-u)*(l-d)>=(o-u)*(r-d)}function eT(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!tT(s,e)&&(xa(s,e)&&xa(e,s)&&nT(s,e)&&(Qt(s.prev,s,e.prev)||Qt(s,e.prev,e))||Ac(s,e)&&Qt(s.prev,s,s.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ac(s,e){return s.x===e.x&&s.y===e.y}function nv(s,e,t,r){const o=rc(Qt(s,e,t)),l=rc(Qt(s,e,r)),u=rc(Qt(t,r,s)),d=rc(Qt(t,r,e));return!!(o!==l&&u!==d||o===0&&ic(s,t,e)||l===0&&ic(s,r,e)||u===0&&ic(t,s,r)||d===0&&ic(t,e,r))}function ic(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function rc(s){return s>0?1:s<0?-1:0}function tT(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&nv(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function xa(s,e){return Qt(s.prev,s,s.next)<0?Qt(s,e,s.next)>=0&&Qt(s,s.prev,e)>=0:Qt(s,e,s.prev)<0||Qt(s,s.next,e)<0}function nT(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function iv(s,e){const t=new Wf(s.i,s.x,s.y),r=new Wf(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function $0(s,e,t,r){const o=new Wf(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function ya(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iT(s,e,t,r){let o=0;for(let l=e,u=t-r;l<t;l+=r)o+=(s[u]-s[l])*(s[l+1]+s[u+1]),u=l;return o}class ga{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return ga.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Z0(e),K0(r,e);let u=e.length;t.forEach(Z0);for(let f=0;f<t.length;f++)o.push(u),u+=t[f].length,K0(r,t[f]);const d=Vw.triangulate(r,o);for(let f=0;f<d.length;f+=3)l.push(d.slice(f,f+3));return l}}function Z0(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function K0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class uh extends yn{constructor(e=new ev([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],l=[];for(let d=0,f=e.length;d<f;d++){const p=e[d];u(p)}this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(l,2)),this.computeVertexNormals();function u(d){const f=[],p=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,y=t.depth!==void 0?t.depth:1;let g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:x-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3;const _=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:rT;let C,T=!1,j,U,F,D;_&&(C=_.getSpacedPoints(m),T=!0,g=!1,j=_.computeFrenetFrames(m,!1),U=new G,F=new G,D=new G),g||(S=0,x=0,M=0,A=0);const N=d.extractPoints(p);let E=N.shape;const B=N.holes;if(!ga.isClockWise(E)){E=E.reverse();for(let se=0,Me=B.length;se<Me;se++){const O=B[se];ga.isClockWise(O)&&(B[se]=O.reverse())}}const Q=ga.triangulateShape(E,B),fe=E;for(let se=0,Me=B.length;se<Me;se++){const O=B[se];E=E.concat(O)}function ne(se,Me,O){return Me||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Me,O)}const Z=E.length,J=Q.length;function V(se,Me,O){let Qe,Ee,We;const Ie=se.x-Me.x,ht=se.y-Me.y,qe=O.x-se.x,I=O.y-se.y,P=Ie*Ie+ht*ht,K=Ie*I-ht*qe;if(Math.abs(K)>Number.EPSILON){const ge=Math.sqrt(P),xe=Math.sqrt(qe*qe+I*I),_e=Me.x-ht/ge,tt=Me.y+Ie/ge,Ge=O.x-I/xe,Ke=O.y+qe/xe,yt=((Ge-_e)*I-(Ke-tt)*qe)/(Ie*I-ht*qe);Qe=_e+Ie*yt-se.x,Ee=tt+ht*yt-se.y;const Ce=Qe*Qe+Ee*Ee;if(Ce<=2)return new Be(Qe,Ee);We=Math.sqrt(Ce/2)}else{let ge=!1;Ie>Number.EPSILON?qe>Number.EPSILON&&(ge=!0):Ie<-Number.EPSILON?qe<-Number.EPSILON&&(ge=!0):Math.sign(ht)===Math.sign(I)&&(ge=!0),ge?(Qe=-ht,Ee=Ie,We=Math.sqrt(P)):(Qe=Ie,Ee=ht,We=Math.sqrt(P/2))}return new Be(Qe/We,Ee/We)}const pe=[];for(let se=0,Me=fe.length,O=Me-1,Qe=se+1;se<Me;se++,O++,Qe++)O===Me&&(O=0),Qe===Me&&(Qe=0),pe[se]=V(fe[se],fe[O],fe[Qe]);const ue=[];let z,ce=pe.concat();for(let se=0,Me=B.length;se<Me;se++){const O=B[se];z=[];for(let Qe=0,Ee=O.length,We=Ee-1,Ie=Qe+1;Qe<Ee;Qe++,We++,Ie++)We===Ee&&(We=0),Ie===Ee&&(Ie=0),z[Qe]=V(O[Qe],O[We],O[Ie]);ue.push(z),ce=ce.concat(z)}for(let se=0;se<S;se++){const Me=se/S,O=x*Math.cos(Me*Math.PI/2),Qe=M*Math.sin(Me*Math.PI/2)+A;for(let Ee=0,We=fe.length;Ee<We;Ee++){const Ie=ne(fe[Ee],pe[Ee],Qe);Se(Ie.x,Ie.y,-O)}for(let Ee=0,We=B.length;Ee<We;Ee++){const Ie=B[Ee];z=ue[Ee];for(let ht=0,qe=Ie.length;ht<qe;ht++){const I=ne(Ie[ht],z[ht],Qe);Se(I.x,I.y,-O)}}}const He=M+A;for(let se=0;se<Z;se++){const Me=g?ne(E[se],ce[se],He):E[se];T?(F.copy(j.normals[0]).multiplyScalar(Me.x),U.copy(j.binormals[0]).multiplyScalar(Me.y),D.copy(C[0]).add(F).add(U),Se(D.x,D.y,D.z)):Se(Me.x,Me.y,0)}for(let se=1;se<=m;se++)for(let Me=0;Me<Z;Me++){const O=g?ne(E[Me],ce[Me],He):E[Me];T?(F.copy(j.normals[se]).multiplyScalar(O.x),U.copy(j.binormals[se]).multiplyScalar(O.y),D.copy(C[se]).add(F).add(U),Se(D.x,D.y,D.z)):Se(O.x,O.y,y/m*se)}for(let se=S-1;se>=0;se--){const Me=se/S,O=x*Math.cos(Me*Math.PI/2),Qe=M*Math.sin(Me*Math.PI/2)+A;for(let Ee=0,We=fe.length;Ee<We;Ee++){const Ie=ne(fe[Ee],pe[Ee],Qe);Se(Ie.x,Ie.y,y+O)}for(let Ee=0,We=B.length;Ee<We;Ee++){const Ie=B[Ee];z=ue[Ee];for(let ht=0,qe=Ie.length;ht<qe;ht++){const I=ne(Ie[ht],z[ht],Qe);T?Se(I.x,I.y+C[m-1].y,C[m-1].x+O):Se(I.x,I.y,y+O)}}}ie(),ve();function ie(){const se=o.length/3;if(g){let Me=0,O=Z*Me;for(let Qe=0;Qe<J;Qe++){const Ee=Q[Qe];Fe(Ee[2]+O,Ee[1]+O,Ee[0]+O)}Me=m+S*2,O=Z*Me;for(let Qe=0;Qe<J;Qe++){const Ee=Q[Qe];Fe(Ee[0]+O,Ee[1]+O,Ee[2]+O)}}else{for(let Me=0;Me<J;Me++){const O=Q[Me];Fe(O[2],O[1],O[0])}for(let Me=0;Me<J;Me++){const O=Q[Me];Fe(O[0]+Z*m,O[1]+Z*m,O[2]+Z*m)}}r.addGroup(se,o.length/3-se,0)}function ve(){const se=o.length/3;let Me=0;Pe(fe,Me),Me+=fe.length;for(let O=0,Qe=B.length;O<Qe;O++){const Ee=B[O];Pe(Ee,Me),Me+=Ee.length}r.addGroup(se,o.length/3-se,1)}function Pe(se,Me){let O=se.length;for(;--O>=0;){const Qe=O;let Ee=O-1;Ee<0&&(Ee=se.length-1);for(let We=0,Ie=m+S*2;We<Ie;We++){const ht=Z*We,qe=Z*(We+1),I=Me+Qe+ht,P=Me+Ee+ht,K=Me+Ee+qe,ge=Me+Qe+qe;Xe(I,P,K,ge)}}}function Se(se,Me,O){f.push(se),f.push(Me),f.push(O)}function Fe(se,Me,O){Ze(se),Ze(Me),Ze(O);const Qe=o.length/3,Ee=L.generateTopUV(r,o,Qe-3,Qe-2,Qe-1);St(Ee[0]),St(Ee[1]),St(Ee[2])}function Xe(se,Me,O,Qe){Ze(se),Ze(Me),Ze(Qe),Ze(Me),Ze(O),Ze(Qe);const Ee=o.length/3,We=L.generateSideWallUV(r,o,Ee-6,Ee-3,Ee-2,Ee-1);St(We[0]),St(We[1]),St(We[3]),St(We[1]),St(We[2]),St(We[3])}function Ze(se){o.push(f[se*3+0]),o.push(f[se*3+1]),o.push(f[se*3+2])}function St(se){l.push(se.x),l.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return sT(t,r,e)}static fromJSON(e,t){const r=[];for(let l=0,u=e.shapes.length;l<u;l++){const d=t[e.shapes[l]];r.push(d)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new yc[o.type]().fromJSON(o)),new uh(r,e.options)}}const rT={generateTopUV:function(s,e,t,r,o){const l=e[t*3],u=e[t*3+1],d=e[r*3],f=e[r*3+1],p=e[o*3],m=e[o*3+1];return[new Be(l,u),new Be(d,f),new Be(p,m)]},generateSideWallUV:function(s,e,t,r,o,l){const u=e[t*3],d=e[t*3+1],f=e[t*3+2],p=e[r*3],m=e[r*3+1],y=e[r*3+2],g=e[o*3],x=e[o*3+1],M=e[o*3+2],A=e[l*3],S=e[l*3+1],_=e[l*3+2];return Math.abs(d-m)<Math.abs(u-p)?[new Be(u,1-f),new Be(p,1-y),new Be(g,1-M),new Be(A,1-_)]:[new Be(d,1-f),new Be(m,1-y),new Be(x,1-M),new Be(S,1-_)]}};function sT(s,e,t){if(t.shapes=[],Array.isArray(s))for(let r=0,o=s.length;r<o;r++){const l=s[r];t.shapes.push(l.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class gs extends Ca{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gs(e.radius,e.detail)}}class dh extends Ca{constructor(e=1,t=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dh(e.radius,e.detail)}}class fh extends yn{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const d=[],f=[],p=[],m=[];let y=e;const g=(t-e)/o,x=new G,M=new Be;for(let A=0;A<=o;A++){for(let S=0;S<=r;S++){const _=l+S/r*u;x.x=y*Math.cos(_),x.y=y*Math.sin(_),f.push(x.x,x.y,x.z),p.push(0,0,1),M.x=(x.x/t+1)/2,M.y=(x.y/t+1)/2,m.push(M.x,M.y)}y+=g}for(let A=0;A<o;A++){const S=A*(r+1);for(let _=0;_<r;_++){const L=_+S,C=L,T=L+r+1,j=L+r+2,U=L+1;d.push(C,T,U),d.push(T,j,U)}}this.setIndex(d),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fn extends yn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+d,Math.PI);let p=0;const m=[],y=new G,g=new G,x=[],M=[],A=[],S=[];for(let _=0;_<=r;_++){const L=[],C=_/r;let T=0;_===0&&u===0?T=.5/t:_===r&&f===Math.PI&&(T=-.5/t);for(let j=0;j<=t;j++){const U=j/t;y.x=-e*Math.cos(o+U*l)*Math.sin(u+C*d),y.y=e*Math.cos(u+C*d),y.z=e*Math.sin(o+U*l)*Math.sin(u+C*d),M.push(y.x,y.y,y.z),g.copy(y).normalize(),A.push(g.x,g.y,g.z),S.push(U+T,1-C),L.push(p++)}m.push(L)}for(let _=0;_<r;_++)for(let L=0;L<t;L++){const C=m[_][L+1],T=m[_][L],j=m[_+1][L],U=m[_+1][L+1];(_!==0||u>0)&&x.push(C,T,U),(_!==r-1||f<Math.PI)&&x.push(T,j,U)}this.setIndex(x),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(A,3)),this.setAttribute("uv",new zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sa extends yn{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],d=[],f=[],p=[],m=new G,y=new G,g=new G;for(let x=0;x<=r;x++)for(let M=0;M<=o;M++){const A=M/o*l,S=x/r*Math.PI*2;y.x=(e+t*Math.cos(S))*Math.cos(A),y.y=(e+t*Math.cos(S))*Math.sin(A),y.z=t*Math.sin(S),d.push(y.x,y.y,y.z),m.x=e*Math.cos(A),m.y=e*Math.sin(A),g.subVectors(y,m).normalize(),f.push(g.x,g.y,g.z),p.push(M/o),p.push(x/r)}for(let x=1;x<=r;x++)for(let M=1;M<=o;M++){const A=(o+1)*x+M-1,S=(o+1)*(x-1)+M-1,_=(o+1)*(x-1)+M,L=(o+1)*x+M;u.push(A,S,L),u.push(S,_,L)}this.setIndex(u),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class hh extends yn{constructor(e=new Jg(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,r=1,o=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:o,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const d=new G,f=new G,p=new Be;let m=new G;const y=[],g=[],x=[],M=[];A(),this.setIndex(M),this.setAttribute("position",new zt(y,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(x,2));function A(){for(let C=0;C<t;C++)S(C);S(l===!1?t:0),L(),_()}function S(C){m=e.getPointAt(C/t,m);const T=u.normals[C],j=u.binormals[C];for(let U=0;U<=o;U++){const F=U/o*Math.PI*2,D=Math.sin(F),N=-Math.cos(F);f.x=N*T.x+D*j.x,f.y=N*T.y+D*j.y,f.z=N*T.z+D*j.z,f.normalize(),g.push(f.x,f.y,f.z),d.x=m.x+r*f.x,d.y=m.y+r*f.y,d.z=m.z+r*f.z,y.push(d.x,d.y,d.z)}}function _(){for(let C=1;C<=t;C++)for(let T=1;T<=o;T++){const j=(o+1)*(C-1)+(T-1),U=(o+1)*C+(T-1),F=(o+1)*C+T,D=(o+1)*(C-1)+T;M.push(j,U,D),M.push(U,F,D)}}function L(){for(let C=0;C<=t;C++)for(let T=0;T<=o;T++)p.x=C/t,p.y=T/o,x.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new hh(new yc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class fo extends ys{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tg,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rv extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class oT extends rv{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Gd=new qt,J0=new G,Q0=new G;class aT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rh,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;J0.setFromMatrixPosition(e.matrixWorld),t.position.copy(J0),Q0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Q0),t.updateMatrixWorld(),Gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lT extends aT{constructor(){super(new zg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cT extends rv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new lT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class uT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=eg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function eg(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zf);const ua=new G;function fi(s,e,t,r,o,l){const u=2*Math.PI*o/4,d=Math.max(l-2*o,0),f=Math.PI/4;ua.copy(e),ua[r]=0,ua.normalize();const p=.5*u/(u+d),m=1-ua.angleTo(s)/f;return Math.sign(ua[t])===1?m*p:d/(u+d)+p+p*(1-m)}class mi extends $t{constructor(e=1,t=1,r=1,o=2,l=.1){if(o=o*2+1,l=Math.min(e/2,t/2,r/2,l),super(1,1,1,o,o,o),o===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const d=new G,f=new G,p=new G(e,t,r).divideScalar(2).subScalar(l),m=this.attributes.position.array,y=this.attributes.normal.array,g=this.attributes.uv.array,x=m.length/6,M=new G,A=.5/o;for(let S=0,_=0;S<m.length;S+=3,_+=2)switch(d.fromArray(m,S),f.copy(d),f.x-=Math.sign(f.x)*A,f.y-=Math.sign(f.y)*A,f.z-=Math.sign(f.z)*A,f.normalize(),m[S+0]=p.x*Math.sign(d.x)+f.x*l,m[S+1]=p.y*Math.sign(d.y)+f.y*l,m[S+2]=p.z*Math.sign(d.z)+f.z*l,y[S+0]=f.x,y[S+1]=f.y,y[S+2]=f.z,Math.floor(S/x)){case 0:M.set(1,0,0),g[_+0]=fi(M,f,"z","y",l,r),g[_+1]=1-fi(M,f,"y","z",l,t);break;case 1:M.set(-1,0,0),g[_+0]=1-fi(M,f,"z","y",l,r),g[_+1]=1-fi(M,f,"y","z",l,t);break;case 2:M.set(0,1,0),g[_+0]=1-fi(M,f,"x","z",l,e),g[_+1]=fi(M,f,"z","x",l,r);break;case 3:M.set(0,-1,0),g[_+0]=1-fi(M,f,"x","z",l,e),g[_+1]=1-fi(M,f,"z","x",l,r);break;case 4:M.set(0,0,1),g[_+0]=1-fi(M,f,"x","y",l,e),g[_+1]=1-fi(M,f,"y","x",l,t);break;case 5:M.set(0,0,-1),g[_+0]=fi(M,f,"x","y",l,e),g[_+1]=1-fi(M,f,"y","x",l,t);break}}}function rt(s,e){return new fo({color:s,flatShading:!0,roughness:.78,...e})}function jf(s,e="",t="rgba(20, 38, 56, 0.84)",r="#38bdf8"){const o=document.createElement("canvas");o.width=512,o.height=e?140:96;const l=o.getContext("2d");l.clearRect(0,0,o.width,o.height);const u=28,d=o.width-16,f=o.height-16,p=8,m=8;l.fillStyle=t,l.beginPath(),l.moveTo(p+u,m),l.arcTo(p+d,m,p+d,m+f,u),l.arcTo(p+d,m+f,p,m+f,u),l.arcTo(p,m+f,p,m,u),l.arcTo(p,m,p+d,m,u),l.closePath(),l.fill(),l.strokeStyle=r,l.lineWidth=6,l.stroke(),l.textAlign="center",l.textBaseline="middle",l.fillStyle="#ffffff",l.font='bold 34px "Kanit", "Segoe UI", sans-serif',l.fillText(s,o.width/2,e?52:o.height/2+2),e&&(l.fillStyle="#ffe082",l.font='600 26px "Kanit", "Segoe UI", sans-serif',l.fillText(e,o.width/2,98));const y=new Rw(o);y.colorSpace=Yn;const g=new jg({map:y,transparent:!0,depthTest:!1}),x=new Cw(g);return x.scale.set(2.35,e?.64:.44,1),x.renderOrder=20,x}function Wd(s,e,t){const r=new Zt,o=new Zt;r.add(o);const l=rt(s,{roughness:.58}),u=new fo({color:s,flatShading:!0,roughness:.55});u.color.multiplyScalar(.6);const d=rt("#fffef9",{roughness:.68}),f=new fo({color:"#ffffff",roughness:.14}),p=new fo({color:"#143b57",roughness:.2}),m=rt("#ffcb45",{emissive:"#a66500",emissiveIntensity:.2}),y=rt("#f6a59c"),g=new fo({color:"#247ba6",roughness:.5}),x=new Re(new mi(.46,.42,.34,3,.08),l);x.position.y=.66,o.add(x);const M=new Re(new mi(.32,.075,.36,2,.025),u);M.position.set(0,.49,0),o.add(M);const A=new Re(new fn(.08,8,6),m);A.position.set(0,.69,.18),o.add(A);const S=new Zt;S.position.y=1,o.add(S);const _=new Re(new mi(.7,.62,.49,4,.11),d);_.position.y=.14,S.add(_);const L=new Re(new mi(.55,.38,.04,3,.07),d);L.position.set(0,.14,.255),S.add(L);const C=[];for(const ne of[-.145,.145]){const Z=new Zt,J=new Re(new fn(.108,12,10),f),V=new Re(new fn(.07,10,8),p);V.position.set(.008,-.004,.065);const pe=new Re(new fn(.026,8,6),f);pe.position.set(-.022,.034,.118),Z.add(J,V,pe),Z.position.set(ne,.185,.278),S.add(Z),C.push(Z)}for(const ne of[-.24,.24]){const Z=new Re(new fn(.034,8,6),y);Z.scale.set(1.25,.7,.35),Z.position.set(ne,.045,.285),S.add(Z)}const T=new Yg([new G(-.06,.018,.292),new G(0,-.02,.312),new G(.06,.018,.292)]);S.add(new Re(new hh(T,8,.012,5,!1),g));for(const ne of[-1,1]){const Z=new Re(new mi(.088,.19,.22,2,.035),l);Z.position.set(ne*.365,.13,0),S.add(Z);const J=new Re(new fn(.033,8,6),m);J.position.set(ne*.388,.14,.1),S.add(J)}const j=new Re(new ln(.021,.03,.15,6),u);j.position.set(0,.52,0),S.add(j);const U=new Re(new fn(.066,8,6),m);if(U.position.set(0,.62,0),S.add(U),e==="cap"){const ne=new Re(new fn(.32,10,6,0,Math.PI*2,0,Math.PI/2),l);ne.position.set(0,.41,0),ne.scale.set(1.12,.58,.96);const Z=new Re(new $t(.56,.045,.28),u);Z.position.set(0,.41,.28),S.add(ne,Z)}else if(e==="crown"){const ne=new Re(new ln(.24,.21,.12,6),m);ne.position.set(0,.49,0),S.add(ne);for(let Z=0;Z<5;Z+=1){const J=Z/5*Math.PI*2,V=new Re(new Hi(.055,.14,4),m);V.position.set(Math.cos(J)*.2,.6,Math.sin(J)*.2),S.add(V)}}else if(e==="glasses"){const ne=rt("#24435c");for(const J of[-1,1]){const V=new Re(new Sa(.118,.018,6,12),ne);V.position.set(J*.145,.185,.345),S.add(V)}const Z=new Re(new $t(.08,.02,.02),ne);Z.position.set(0,.19,.345),S.add(Z)}else if(e==="bow"){const ne=rt("#ff6b9d");for(const J of[-1,1]){const V=new Re(new Hi(.11,.18,5),ne);V.rotation.z=J*Math.PI/2,V.position.set(J*.11,.49,.12),S.add(V)}const Z=new Re(new fn(.055,8,6),ne);Z.position.set(0,.49,.12),S.add(Z)}const F=new Zt,D=new Re(new ln(.02,.02,1,6),rt("#755336"));D.position.set(.32,1.25,.08);const N=new Re(new Hi(.68,.32,8),rt("#6b7de8",{emissive:"#3b48c4",emissiveIntensity:.2}));N.position.set(.32,1.76,.08),F.add(D,N),F.visible=!1,o.add(F);const E=new Zt,B=new Re(new fn(.36,10,6,0,Math.PI*2,0,Math.PI/2),rt("#ffbe55"));B.position.set(0,.43,0),B.scale.set(1.14,.62,1.02);const re=new Re(new $t(.62,.05,.34),rt("#e08f16"));re.position.set(0,.42,.32),E.add(B,re),E.visible=!1,S.add(E);const Q=[];for(const ne of[-1,1]){const Z=new Zt;Z.position.set(ne*.255,.78,0);const J=new Re(new Sc(.066,.09,3,6),l);J.position.y=-.08;const V=new Re(new fn(.086,8,6),d);V.position.set(0,-.195,.014),Z.add(J,V),o.add(Z),Q.push(Z)}const fe=[];for(const ne of[-1,1]){const Z=new Zt;Z.position.set(ne*.125,.26,0);const J=new Re(new Sc(.062,.1,3,6),u);J.position.y=-.065;const V=new Re(new fn(.102,8,6),l);V.scale.set(1,.7,1.15),V.position.set(0,-.17,.032),Z.add(J,V),o.add(Z),fe.push(Z)}if(t){const ne=jf(t,"","rgba(18, 36, 52, 0.78)",s);ne.scale.set(1.5,.28,1),ne.position.set(0,2.02,0),r.add(ne)}return r.traverse(ne=>{ne instanceof Re&&(ne.castShadow=!0,ne.receiveShadow=!0)}),r.userData.parts={body:o,headPivot:S,arms:Q,legs:fe,eyes:C,antennaBall:U,equippedUmbrella:F,equippedCap:E},r}function jd(s,e,t,r,o){const l=s.userData.parts;if(!l)return;const{body:u,headPivot:d,arms:f,legs:p,eyes:m,antennaBall:y}=l,g=r>.08&&!o,x=t==="celebrate"||t==="happy",M=r>.75?16:11;u.position.y=x?Math.abs(Math.sin(e*6.5))*(t==="celebrate"?.2:.09):g?Math.abs(Math.sin(e*M))*.06:Math.sin(e*2.3)*.02,u.rotation.z=x?Math.sin(e*8)*.09:g?Math.sin(e*M)*.04:0,d.rotation.x=t==="sad"?.24:o?-.14:Math.sin(e*1.9)*.03,f.forEach((S,_)=>{const L=_===0?-1:1;x?(S.rotation.z=L*(1.95+Math.sin(e*6+_)*.2),S.rotation.x=0):o?(S.rotation.z=L*1.1,S.rotation.x=-.3):g?(S.rotation.x=Math.sin(e*M+_*Math.PI)*.8*Math.min(r,1.2),S.rotation.z=L*.14):(S.rotation.x=Math.sin(e*2+_)*.05,S.rotation.z=L*.08)}),p.forEach((S,_)=>{o?S.rotation.x=_===0?.45:-.35:g?S.rotation.x=Math.sin(e*M+_*Math.PI)*.72*Math.min(r,1.2):S.rotation.x=0});const A=Math.sin(e*1.9)>.985;m.forEach(S=>{S.scale.y=A?.15:1}),y.scale.setScalar(x?1.18+Math.sin(e*10)*.16:1+Math.sin(e*2.5)*.04)}function da(s,e,t,r=1,o=0){const l=new Zt,u=new Re(new ln(.1*r,.15*r,.7*r,5),rt(o===2?"#a96e42":"#965d35"));u.position.y=.35*r,l.add(u),o%2===1?["#2b8a54","#40a85f","#72c96e"].forEach((d,f)=>{const p=new Re(new Hi((.46-f*.09)*r,.72*r,6),rt(d));p.position.y=(.76+f*.3)*r,l.add(p)}):[[-.19,.78,0,.33,"#2b9059"],[.19,.86,.04,.3,"#3fae62"],[0,1.1,0,.28,"#64c671"]].forEach(([d,f,p,m,y])=>{const g=new Re(new gs(m*r,1),rt(y));g.position.set(d*r,f*r,p*r),l.add(g)}),l.position.set(e,0,t),l.traverse(d=>{d instanceof Re&&(d.castShadow=!0,d.receiveShadow=!0)}),s.add(l)}function Xd(s,e,t,r,o,l=0){const u=new Zt,d=new Re(new mi(1.35,1,1.15,2,.06),rt(r));d.position.y=.5;const f=new Re(new Hi(1.12,.76,4),rt(o));f.position.y=1.32,f.rotation.y=Math.PI/4;const p=new Re(new $t(.32,.54,.06),rt("#9c6036"));p.position.set(0,.27,.58);const m=new Re(new $t(.24,.24,.05),rt("#c4f0ff",{emissive:"#6cc8f5",emissiveIntensity:.22}));m.position.set(-.37,.58,.58);const y=m.clone();y.position.x=.37,u.add(d,f,p,m,y),u.position.set(e,0,t),u.rotation.y=l,u.traverse(g=>{g instanceof Re&&(g.castShadow=!0,g.receiveShadow=!0)}),s.add(u)}function qd(s,e,t,r=0){const o=new Zt,l=new Re(new mi(.34,.28,.4,2,.08),rt("#fffdf5"));l.position.y=.26;const u=new Re(new fn(.14,8,6),rt("#fffdf5"));u.position.set(0,.44,.16);const d=new Re(new Hi(.05,.12,4),rt("#ff9f2e"));d.rotation.x=Math.PI/2,d.position.set(0,.43,.31);const f=new Re(new $t(.05,.09,.14),rt("#ef5350"));f.position.set(0,.58,.14),o.add(l,u,d,f);for(const p of[-.07,.07]){const m=new Re(new ln(.018,.018,.16,4),rt("#f29c2b"));m.position.set(p,.08,0),o.add(m)}return o.position.set(e,0,t),o.rotation.y=r,s.add(o),o}function tg(){const s=new ev;for(let e=0;e<10;e+=1){const t=e%2===0?.28:.12,r=e/10*Math.PI*2-Math.PI/2;e===0?s.moveTo(Math.cos(r)*t,Math.sin(r)*t):s.lineTo(Math.cos(r)*t,Math.sin(r)*t)}return s.closePath(),new Re(new uh(s,{depth:.08,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),rt("#ffd43b",{emissive:"#c48900",emissiveIntensity:.35}))}function sv({zone:s,profile:e,scenario:t,worldState:r,completedStations:o,collectedStars:l,equippedItem:u,moodOverride:d,celebrateBurstKey:f,teammates:p=[],virtualInputRef:m,onNearStationChange:y,onCollectStar:g,onInteractRequest:x,compact:M=!1,overrideOutfit:A,spawnResetKey:S=0}){const _=ut.useRef(null),L=ut.useRef({scenario:t,worldState:r,completedStations:o,collectedStars:l,equippedItem:u,moodOverride:d,teammates:p,onNearStationChange:y,onCollectStar:g,onInteractRequest:x});L.current={scenario:t,worldState:r,completedStations:o,collectedStars:l,equippedItem:u,moodOverride:d,teammates:p,onNearStationChange:y,onCollectStar:g,onInteractRequest:x};const C=ut.useRef({x:s.startPos.x,y:0,z:s.startPos.z,vy:0,yaw:Math.PI,camYaw:0,camPitch:.42,camDist:M?5:7.8}),T=ut.useRef(0);ut.useEffect(()=>{C.current.x=s.startPos.x,C.current.y=0,C.current.z=s.startPos.z,C.current.vy=0,C.current.yaw=Math.PI},[s.id,S]),ut.useEffect(()=>{f>0&&(T.current=f)},[f]);const j=(A==null?void 0:A.color)??e.outfitColor,U=(A==null?void 0:A.accessory)??e.accessory;return ut.useEffect(()=>{const F=_.current;if(!F)return;const D=new Tw;D.background=new Rt("#9fdbf8"),D.fog=new _c("#9fdbf8",15,34);const N=new hi(48,1,.1,120),E=new ww({antialias:!0,alpha:!1});E.setPixelRatio(Math.min(window.devicePixelRatio,2)),E.shadowMap.enabled=!0,E.shadowMap.type=dg,E.outputColorSpace=Yn,E.toneMapping=hg,F.appendChild(E.domElement),D.add(new oT("#f2fbff","#557d5a",1.9));const B=new cT("#fff2d1",2.45);B.position.set(-7,12,8),B.castShadow=!0,B.shadow.mapSize.set(1024,1024),B.shadow.camera.left=-10,B.shadow.camera.right=10,B.shadow.camera.top=10,B.shadow.camera.bottom=-10,D.add(B);const re=new Re(new Aa(220,220),new fo({color:"#45ade2",roughness:.35,metalness:.08}));re.rotation.x=-Math.PI/2,re.position.y=-1.7,re.receiveShadow=!0,D.add(re),[[-11,-1.2,-9,2.3],[12,-.5,-8,2.1],[-12,-1.5,6,1.8],[11,-1.1,7,2]].forEach(([ee,me,ke,Le])=>{const nt=new Re(new ln(Le,Le*.55,1.8,7),rt("#946241"));nt.position.set(ee,me,ke);const _t=new Re(new ln(Le*1.05,Le,.32,7),rt("#69c46e"));_t.position.set(ee,me+1,ke),D.add(nt,_t),da(D,ee,ke,.85,1)});const fe=new Re(new ln(5.65,3.2,1.8,10),rt("#996543"));fe.position.y=-1.05,fe.castShadow=!0,fe.receiveShadow=!0,D.add(fe);const ne=new Re(new ln(5.8,5.55,.38,10),rt(s.groundColor));ne.position.y=-.19,ne.receiveShadow=!0,D.add(ne);const Z=new Re(new ln(3.45,3.6,.04,12),rt(s.plazaColor));Z.position.y=.02,Z.receiveShadow=!0,D.add(Z),da(D,-4.4,-2.5,1,0),da(D,4.4,-2.4,.95,1),da(D,-4.5,2.3,.85,2),da(D,4.3,2.4,.9,0);const J=[];[[-6.5,5,-3.2],[6.2,5.4,-4.5],[.4,6.2,-7]].forEach(([ee,me,ke])=>{const Le=new Zt;[[-.4,0,0,.36],[0,.14,0,.48],[.42,0,0,.34]].forEach(([nt,_t,Lt,rn])=>{const sn=new Re(new gs(rn,1),rt("#ffffff"));sn.position.set(nt,_t,Lt),Le.add(sn)}),Le.position.set(ee,me,ke),D.add(Le),J.push(Le)});const V=new Map;for(const ee of s.stations){const me=new Zt;me.position.set(ee.x,.03,ee.z);const ke=new Re(new fh(ee.radius*.52,ee.radius*.72,24),new ih({color:ee.color,side:zi,transparent:!0,opacity:.8}));ke.rotation.x=-Math.PI/2,ke.position.y=.02,me.add(ke);const Le=new Re(new ln(ee.radius*.5,ee.radius*.52,.08,16),rt(ee.color,{transparent:!0,opacity:.25}));Le.position.y=.02,me.add(Le);const nt=new Re(new dh(.18,0),rt(ee.color,{emissive:ee.color,emissiveIntensity:.45}));nt.position.y=1.55,me.add(nt);const _t=jf(`${ee.icon} ${ee.label}`,"","rgba(18, 36, 52, 0.82)",ee.color);_t.position.y=2.08,me.add(_t),D.add(me),V.set(ee.id,{ring:ke,beacon:nt,label:_t})}const pe=new Map;for(const ee of s.collectibles){const me=tg();me.position.set(ee.x,ee.y,ee.z),D.add(me),pe.set(ee.id,me)}let ue=null,z=null,ce=null,He=null,ie=null;const ve=[],Pe=[],Se=[];let Fe=null,Xe=null,Ze=null,St=null,se="",Me=null,O=null,Qe=null;const Ee=[];let We=null;const Ie=()=>{const me=new Float32Array(510);for(let Le=0;Le<170;Le+=1)me[Le*3]=(Math.random()-.5)*9,me[Le*3+1]=Math.random()*5.2,me[Le*3+2]=(Math.random()-.5)*9;const ke=new yn;ke.setAttribute("position",new gi(me,3)),ce=new bw(ke,new qg({color:"#8ad4ff",size:.13,transparent:!0,opacity:.85})),D.add(ce)};if(s.id==="welcome"){const ee=new Zt,me=new Re(new mi(1.25,.72,.85,2,.06),rt("#a3612f"));me.position.y=.36;const ke=new Re(new $t(.2,.75,.88),rt("#f3c44b"));ke.position.y=.37,ue=new Zt,ue.position.set(0,.72,-.4);const Le=new Re(new mi(1.28,.3,.86,2,.06),rt("#be7639"));Le.position.set(0,.13,.4),ue.add(Le),z=new Re(new mi(.32,.34,.2,2,.04),rt("#ffd23f",{emissive:"#b87d00",emissiveIntensity:.45})),z.position.set(0,.56,.46),ee.add(me,ke,ue,z),ee.position.set(.4,.02,-2),D.add(ee);const nt=new Re(new ln(.38,.48,.58,8),rt("#d7e2e8"));nt.position.set(-2,.29,-.6);const _t=new Re(new ln(.28,.28,.16,12),rt("#ff9f43",{emissive:"#d67400",emissiveIntensity:.3}));_t.position.set(-2,.64,-.6),D.add(nt,_t)}if(s.id==="village"){Xd(D,-2.7,-1.8,"#fff4df","#ef767a",.35),Xd(D,2.7,-1.8,"#e8f5ff","#6b7de8",-.35);const ee=new Re(new Hi(.55,.28,8),rt("#6b7de8"));ee.position.set(-2.2,.85,.6);const me=new Re(new fn(.38,10,6,0,Math.PI*2,0,Math.PI/2),rt("#ffbe55"));me.position.set(2.2,.6,.6),D.add(ee,me);const ke=new Re(new $t(.14,1.3,.14),rt("#8d5a38"));ke.position.set(0,.65,-2.15);const Le=new Re(new mi(1.3,.56,.12,2,.04),rt("#22c55e"));Le.position.set(0,1.15,-2.12),D.add(ke,Le),He=new Zt,[[-.7,0,0,.65],[0,.2,0,.82],[.75,0,0,.6]].forEach(([nt,_t,Lt,rn])=>{const sn=new Re(new gs(rn,1),rt("#687d92"));sn.position.set(nt,_t,Lt),He.add(sn)}),He.position.set(0,4.3,-.5),D.add(He),ie=new Re(new gs(.75,1),rt("#ffd94a",{emissive:"#ffa800",emissiveIntensity:.55})),ie.position.set(3.2,4.4,-3.2),D.add(ie),Ie()}if(s.id==="farm"){Xd(D,-2.9,-2.3,"#ffe0b5","#d9534f",.25),ve.push(qd(D,-.6,-.4,.5)),ve.push(qd(D,.7,-.8,-.5)),ve.push(qd(D,1.5,.2,-1.2));const ee=new Re(new $t(1.05,.24,.52),rt("#a66f3a"));ee.position.set(-2.35,.12,1.3),Fe=new Re(new $t(.88,.16,.38),rt("#f7c948")),Fe.position.set(-2.35,.26,1.3),D.add(ee,Fe);const me=new Re(new $t(1.05,.24,.52),rt("#9baab2"));me.position.set(2.35,.12,1.3),Xe=new Re(new $t(.88,.12,.38),rt("#42b7f5",{emissive:"#1e88e5",emissiveIntensity:.25})),Xe.position.set(2.35,.24,1.3),D.add(me,Xe),[[-1.7,-1],[-2.1,-1.4],[-1.45,-1.4]].forEach(([Le,nt])=>{const _t=new Re(new ln(.34,.4,.08,7),rt("#7d5a3b"));_t.position.set(Le,.05,nt),D.add(_t),Pe.push(_t)});const ke=new Re(new Sa(.5,.12,6,12),rt("#d6aa55"));ke.rotation.x=Math.PI/2,ke.position.set(1.8,.08,-1.1),D.add(ke),[[1.65,.22,-1.05],[1.95,.22,-1.05],[1.8,.24,-1.25]].forEach(([Le,nt,_t])=>{const Lt=new Re(new fn(.14,10,8),rt("#fff7e0",{emissive:"#ffe49e",emissiveIntensity:.2}));Lt.scale.set(.88,1.18,.88),Lt.position.set(Le,nt,_t),D.add(Lt),Se.push(Lt)})}if(s.id==="museum"){const ee=new Re(new mi(3.8,1.9,1.4,2,.08),rt("#fff5fa"));ee.position.set(0,.95,-3.15);const me=new Re(new $t(4.15,.3,1.6),rt("#d9639c"));me.position.set(0,2.02,-3.15);const ke=new Re(new $t(1.1,1.15,.08),rt("#68c8f5"));ke.position.set(0,.58,-2.42),D.add(ee,me,ke);const Le=new Re(new $t(1.1,.85,.14),rt("#22c55e"));Le.position.set(-2.25,.42,.1);const nt=new Re(new $t(1.1,.85,.14),rt("#f59e0b"));nt.position.set(2.25,.42,.1),D.add(Le,nt);const _t=new Re(new ln(.35,.42,.55,8),rt("#f3e8ff"));_t.position.set(0,.28,-.95),D.add(_t),Me=new Zt;const Lt=new Re(new ln(.15,.19,.34,8),rt("#ffffff"));Lt.position.y=.17;const rn=new Re(new fn(.16,10,8),rt("#ffe0bd"));rn.position.y=.45;const sn=new Re(new fn(.17,8,6,0,Math.PI*2,0,Math.PI/2),rt("#8b5cf6"));sn.position.y=.48,Me.add(Lt,rn,sn),Me.position.set(0,.62,-.95),D.add(Me),Ze=Wd("#ff8b7b","bow"),Ze.position.set(0,0,1.35),Ze.scale.setScalar(.92),D.add(Ze)}if(s.id==="challenge"){const ee=new Re(new Sa(.55,.08,6,12,Math.PI),rt("#f59e0b"));ee.position.set(0,.65,1.65),D.add(ee),O=new Zt;const me=new Re(new Hi(1.05,.85,4),rt("#7c3aed"));me.position.y=.95,me.rotation.y=Math.PI/4,O.add(me),O.position.set(-2.4,0,.4),D.add(O);const ke=new Re(new ln(.05,.06,2,6),rt("#e4ecf0"));ke.position.set(2.4,1,.4),Qe=new Re(new $t(.8,.42,.06),rt("#22c55e")),Qe.position.set(2.8,.95,.4),D.add(ke,Qe),[[-1.5,-1.4],[-1.85,-1.75],[-1.3,-1.75]].forEach(([Le,nt])=>{const _t=new Re(new ch(.28,0),rt("#c48b3b"));_t.scale.set(1.25,.42,1),_t.position.set(Le,.08,nt),D.add(_t),Ee.push(_t)}),We=tg(),We.position.set(1.6,.85,-1.5),D.add(We),He=new Zt,[[-.7,0,0,.65],[0,.2,0,.82],[.75,0,0,.6]].forEach(([Le,nt,_t,Lt])=>{const rn=new Re(new gs(Lt,1),rt("#687d92"));rn.position.set(Le,nt,_t),He.add(rn)}),He.position.set(0,4.4,-.5),D.add(He),Ie()}const ht=new Zt;D.add(ht);const qe=["#ffd43b","#ff6b9d","#38bdf8","#4ade80","#a78bfa"],I=[],P=()=>{const ee=C.current;for(let me=0;me<36;me+=1){const ke=new Re(new $t(.14,.14,.04),rt(qe[me%qe.length]));ke.position.set(ee.x,ee.y+1.5,ee.z),ht.add(ke),I.push({mesh:ke,vx:(Math.random()-.5)*4.5,vy:3.5+Math.random()*3.5,vz:(Math.random()-.5)*4.5,life:2.2})}},K=Wd(j,U,M?void 0:e.name);K.position.set(s.startPos.x,0,s.startPos.z),D.add(K);const ge=new Map,xe=new Set,_e=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight"]),tt=ee=>{var Le,nt;const me=ee.target;if(me&&["INPUT","TEXTAREA","SELECT"].includes(me.tagName))return;const ke=ee.code;if(_e.has(ke)&&ee.preventDefault(),xe.add(ke),(ke==="KeyE"||ke==="Enter")&&!M){if((me==null?void 0:me.tagName)==="BUTTON"&&ke==="Enter")return;(nt=(Le=L.current).onInteractRequest)==null||nt.call(Le)}ke==="Space"&&C.current.y<=.02&&!M&&((me==null?void 0:me.tagName)==="BUTTON"&&me.blur(),C.current.vy=6.2)},Ge=ee=>{xe.delete(ee.code)},Ke=()=>{xe.clear()};window.addEventListener("keydown",tt,{passive:!1}),window.addEventListener("keyup",Ge),window.addEventListener("blur",Ke);let yt=!1,Ce=0,Je=0;const mt=ee=>{yt=!0,Ce=ee.clientX,Je=ee.clientY,E.domElement.setPointerCapture(ee.pointerId)},ot=ee=>{if(!yt)return;const me=ee.clientX-Ce,ke=ee.clientY-Je;Ce=ee.clientX,Je=ee.clientY,C.current.camYaw-=me*.0075,C.current.camPitch=Math.max(.18,Math.min(1.05,C.current.camPitch+ke*.005))},Y=()=>{yt=!1},Ue=ee=>{C.current.camDist=Math.max(4.5,Math.min(12.5,C.current.camDist+ee.deltaY*.005))};E.domElement.addEventListener("pointerdown",mt),E.domElement.addEventListener("pointermove",ot),E.domElement.addEventListener("pointerup",Y),E.domElement.addEventListener("pointercancel",Y),E.domElement.addEventListener("wheel",Ue,{passive:!0});const Ye=()=>{if(!F)return;const ee=Math.max(F.clientWidth,1),me=Math.max(F.clientHeight,1);N.aspect=ee/me,N.updateProjectionMatrix(),E.setSize(ee,me)},Te=new ResizeObserver(Ye);Te.observe(F),Ye();let H=null,Oe=0;const he=new uT;let ye=0;const je=()=>{var Wr,Zn,jr;ye=requestAnimationFrame(je);const ee=Math.min(he.getDelta(),.05),me=he.elapsedTime,ke=L.current,Le=C.current;T.current!==Oe&&(Oe=T.current,P());let nt=0,_t=0;if(!M){(xe.has("KeyW")||xe.has("ArrowUp"))&&(_t+=1),(xe.has("KeyS")||xe.has("ArrowDown"))&&(_t-=1),(xe.has("KeyD")||xe.has("ArrowRight"))&&(nt+=1),(xe.has("KeyA")||xe.has("ArrowLeft"))&&(nt-=1);const Ve=m==null?void 0:m.current;Ve&&(nt+=Ve.x,_t-=Ve.z,Ve.jumpQueued&&Le.y<=.02&&(Le.vy=6.2),Ve.jumpQueued=!1)}const Lt=Math.hypot(nt,_t),rn=xe.has("ShiftLeft")||xe.has("ShiftRight")||!!((Wr=m==null?void 0:m.current)!=null&&Wr.sprint),sn=rn?6.2:4.2;if(Lt>.05){const Ve=nt/Math.max(1,Lt),xt=_t/Math.max(1,Lt),R=Math.sin(Le.camYaw),X=Math.cos(Le.camYaw),ae=-R*xt+X*Ve,le=-X*xt-R*Ve;let $=Le.x+ae*sn*ee,De=Le.z+le*sn*ee;$=Math.max(s.walkBounds.minX,Math.min(s.walkBounds.maxX,$)),De=Math.max(s.walkBounds.minZ,Math.min(s.walkBounds.maxZ,De));for(const Ae of s.obstacles)if(Math.hypot($-Ae.x,De-Ae.z)<Ae.r){const st=Math.atan2(De-Ae.z,$-Ae.x);$=Ae.x+Math.cos(st)*Ae.r,De=Ae.z+Math.sin(st)*Ae.r}Le.x=$,Le.z=De,Le.yaw=Math.atan2(ae,le)}Le.vy-=17.5*ee,Le.y+=Le.vy*ee,Le.y<0&&(Le.y=0,Le.vy=0),K.position.set(Le.x,Le.y,Le.z);let In=Le.yaw-K.rotation.y;for(;In>Math.PI;)In-=Math.PI*2;for(;In<-Math.PI;)In+=Math.PI*2;K.rotation.y+=In*Math.min(1,ee*14);const Bn=K.userData.parts;Bn.equippedUmbrella&&(Bn.equippedUmbrella.visible=ke.equippedItem==="umbrella"),Bn.equippedCap&&(Bn.equippedCap.visible=ke.equippedItem==="cap");const ji=ke.moodOverride??(Le.y>.1?"jump":Lt>.05?rn?"run":"walk":"idle");if(jd(K,me,ji,Lt>.05?rn?1.2:.7:0,Le.y>.08),!M)for(const Ve of s.collectibles){const xt=pe.get(Ve.id);if(!xt)continue;const R=ke.collectedStars.includes(Ve.id);xt.visible=!R,R||(xt.rotation.y=me*2.2,xt.position.y=Ve.y+Math.sin(me*3+Ve.x)*.1,Math.hypot(Le.x-Ve.x,Le.z-Ve.z)<.85&&Math.abs(Le.y+.5-Ve.y)<1.25&&((Zn=ke.onCollectStar)==null||Zn.call(ke,Ve.id)))}if(!M){let Ve=null,xt=1/0;for(const R of s.stations){const X=Math.hypot(Le.x-R.x,Le.z-R.z);X<=R.radius&&X<xt&&(Ve=R,xt=X)}((Ve==null?void 0:Ve.id)??null)!==H&&(H=(Ve==null?void 0:Ve.id)??null,(jr=ke.onNearStationChange)==null||jr.call(ke,Ve));for(const R of s.stations){const X=V.get(R.id);if(!X)continue;const ae=ke.completedStations.includes(R.id),le=(Ve==null?void 0:Ve.id)===R.id;X.ring.material.color.set(ae?"#22c55e":le?"#ffffff":R.color),X.ring.scale.setScalar(le?1.12+Math.sin(me*8)*.06:1+Math.sin(me*2.5)*.03),X.beacon.position.y=1.5+Math.sin(me*3.5+R.x)*.12,X.beacon.rotation.y=me*2,X.beacon.visible=!ae}}const Sn=ke.worldState,vi=ke.scenario;if(ue&&z){const Ve=Sn.หีบสมบัติ!=="ล็อคอยู่",xt=!!Sn.เปิดแล้ว;z.visible=!Ve,ue.rotation.x+=((xt?-1.15:0)-ue.rotation.x)*.14}const Ni=!!vi.conditions.isRaining;if(He&&(He.visible=Ni),ie&&(ie.visible=!Ni,ie.rotation.y=me*.6),ce&&(ce.visible=Ni,Ni)){const Ve=ce.geometry.getAttribute("position");for(let xt=0;xt<Ve.count;xt+=1){let R=Ve.getY(xt)-.16;R<0&&(R=5),Ve.setY(xt,R)}Ve.needsUpdate=!0}if(s.id==="village"||s.id==="challenge"){const Ve=Ni?"#7ea8c9":"#9fdbf8";D.background=new Rt(Ve),D.fog=new _c(Ve,15,34)}if(ve.forEach((Ve,xt)=>{Ve.position.y=Math.abs(Math.sin(me*3.4+xt*1.3))*.06,Ve.rotation.y+=Math.sin(me*1.2+xt)*.005}),Pe.forEach(Ve=>{Ve.visible=!!Sn.เล้าสกปรก}),Se.forEach((Ve,xt)=>{Ve.visible=!!Sn.มีไข่ในรัง,Ve.position.y=.22+Math.sin(me*3+xt)*.02}),Fe&&(Fe.visible=!!Sn.อาหารไก่),Xe&&(Xe.visible=!!Sn.น้ำไก่),Ze&&s.id==="museum"){jd(Ze,me+1,ke.completedStations.includes("gate_free")||ke.completedStations.includes("gate_pay")?"happy":"idle",0,!1);const Ve=`${vi.badgeText}`;Ve!==se&&(se=Ve,St&&Ze.remove(St),St=jf(String(Sn.ผู้เข้าชม??"ผู้เข้าชม"),Ve,"rgba(35, 22, 58, 0.88)","#f472b6"),St.position.set(0,2.05,0),Ze.add(St))}if(Me&&(Me.rotation.y=me*1.6,ke.completedStations.includes("doll_pedestal")?(Me.position.x+=(.5-Me.position.x)*.08,Me.position.z+=(1.2-Me.position.z)*.08,Me.position.y=.95+Math.sin(me*4)*.06):Me.position.set(0,.62+Math.sin(me*2.5)*.05,-.95)),O&&O.scale.setScalar(ke.completedStations.includes("tent_spot")?1.1:.62),Qe){const Ve=ke.completedStations.includes("flag_spot");Qe.position.y+=((Ve?1.65:.65)-Qe.position.y)*.12}Ee.forEach(Ve=>{Ve.visible=!!Sn.ลานสกปรก}),We&&(We.visible=!!Sn["มี VIP"]&&!ke.completedStations.includes("vip_spot"),We.rotation.y=me*2.2);const Xi=new Set;ke.teammates.forEach((Ve,xt)=>{Xi.add(Ve.id);let R=ge.get(Ve.id);R||(R=Wd(Ve.outfitColor,Ve.accessory,Ve.name),R.scale.setScalar(.9),D.add(R),ge.set(Ve.id,R));const X=Math.sin(me*.45+xt*2.1)*2.6,ae=Math.cos(me*.38+xt*1.9)*2,le=X-R.position.x,$=ae-R.position.z;R.position.x+=le*ee*1.1,R.position.z+=$*ee*1.1,Math.hypot(le,$)>.05&&(R.rotation.y=Math.atan2(le,$)),jd(R,me+xt,Ve.mood,.65,!1)});for(const[Ve,xt]of ge.entries())Xi.has(Ve)||(D.remove(xt),ge.delete(Ve));J.forEach((Ve,xt)=>{Ve.position.x+=Math.sin(me*.2+xt)*.0025});for(let Ve=I.length-1;Ve>=0;Ve-=1){const xt=I[Ve];xt.life-=ee,xt.vy-=9.5*ee,xt.mesh.position.x+=xt.vx*ee,xt.mesh.position.y+=xt.vy*ee,xt.mesh.position.z+=xt.vz*ee,xt.mesh.rotation.x+=ee*6,xt.mesh.rotation.z+=ee*5,xt.life<=0&&(ht.remove(xt.mesh),I.splice(Ve,1))}if(M){const Ve=me*.4+Le.camYaw;N.position.set(Math.sin(Ve)*4.4,2.35,Math.cos(Ve)*4.4),N.lookAt(0,.85,0)}else{const Ve=Math.cos(Le.camPitch)*Le.camDist,xt=Math.sin(Le.camPitch)*Le.camDist+1.35,R=Le.x+Math.sin(Le.camYaw)*Ve,X=Le.y+xt,ae=Le.z+Math.cos(Le.camYaw)*Ve;N.position.lerp(new G(R,X,ae),Math.min(1,ee*8)),N.lookAt(Le.x,Le.y+.9,Le.z)}E.render(D,N)};return je(),()=>{cancelAnimationFrame(ye),Te.disconnect(),window.removeEventListener("keydown",tt),window.removeEventListener("keyup",Ge),window.removeEventListener("blur",Ke),E.domElement.removeEventListener("pointerdown",mt),E.domElement.removeEventListener("pointermove",ot),E.domElement.removeEventListener("pointerup",Y),E.domElement.removeEventListener("pointercancel",Y),E.domElement.removeEventListener("wheel",Ue),D.traverse(ee=>{ee instanceof Re&&(ee.geometry.dispose(),Array.isArray(ee.material)?ee.material.forEach(me=>me.dispose()):ee.material.dispose())}),E.dispose(),E.domElement.remove()}},[s.id,j,U,M]),w.jsx("div",{className:`roblox-canvas-host ${M?"compact":""}`,ref:_})}const dT=[{color:"#57c5ed",name:"ฟ้าสกาย",accent:"#237da5"},{color:"#ff8b7b",name:"คอรัลซันนี่",accent:"#c54e3e"},{color:"#7ed484",name:"เขียวมิ้นต์",accent:"#2f8a42"},{color:"#b194f5",name:"ม่วงลาเวนเดอร์",accent:"#6242b0"},{color:"#ffbe55",name:"เหลืองฮันนี่",accent:"#b77412"}],fT=[{id:"none",name:"แบบดั้งเดิม",emoji:"🤖"},{id:"cap",name:"หมวกนักสำรวจ",emoji:"🧢"},{id:"crown",name:"มงกุฎดาว",emoji:"👑"},{id:"glasses",name:"แว่นอัจฉริยะ",emoji:"👓"},{id:"bow",name:"โบว์น่ารัก",emoji:"🎀"}],ng={welcome_explorer:{name:"นักสำรวจคนแรก",desc:"ผ่านภารกิจ Welcome Island และรู้จักเงื่อนไข",icon:"🧭",color:"#38a7d7"},weather_watcher:{name:"นักสังเกตอากาศ",desc:"เลือกอุปกรณ์ตามสภาพอากาศได้แม่นยำ",icon:"☂️",color:"#6b7de8"},farm_hero:{name:"ผู้พิทักษ์ฟาร์มไก่",desc:"ดูแลไก่และทำเงื่อนไขในฟาร์มได้ครบ",icon:"🐣",color:"#e59a2e"},museum_guide:{name:"มัคคุเทศก์พิพิธภัณฑ์",desc:"ตรวจบัตรนักเรียนและเดือนเกิดได้ถูกต้อง",icon:"🧸",color:"#d9639c"},island_champion:{name:"แชมป์เกาะเงื่อนไข",desc:"พิชิต Challenge Island ครบทุกรอบ",icon:"🏆",color:"#e0a91f"},coop_star:{name:"ทีมเวิร์คยอดเยี่ยม",desc:"เล่นภารกิจ Co-op สำเร็จร่วมกับเพื่อน",icon:"🤝",color:"#39a87b"},star_collector:{name:"นักเก็บดาว",desc:"เก็บดาวทองบนเกาะได้ครบทุกดวงในรอบเดียว",icon:"🌟",color:"#f2b129"}},Vr=[{id:"welcome",order:1,name:"เกาะต้อนรับ",englishName:"Welcome Island",difficulty:"easy",difficultyLabel:"ง่าย",color:"#34a7d9",accent:"#e7f6fd",badgeId:"welcome_explorer",badgeName:"นักสำรวจคนแรก",badgeIcon:"🧭",summary:"วิ่งสำรวจเกาะ สังเกตแม่กุญแจที่หีบสมบัติ ถ้าล็อคให้ไปกดปุ่มปลดล็อคก่อนเปิดหีบ!",missionBanner:"สังเกตหีบสมบัติ ถ้าล็อคอยู่ให้ปลดล็อคก่อนเปิด",conditionTip:"ถ้าหีบมีแม่กุญแจ → กดปุ่มปลดล็อค (E) • ถ้าไม่มีแม่กุญแจ → เดินไปเปิดหีบได้เลย!",groundColor:"#69c96c",plazaColor:"#e9cf9c",stations:[{id:"unlock_btn",label:"ปุ่มปลดล็อค",shortLabel:"ปลดล็อค",icon:"🔑",x:-2,z:-.6,radius:1.2,color:"#f59e0b",role:"action",description:"กดเมื่อหีบสมบัติยังล็อคอยู่เท่านั้น"},{id:"treasure_chest",label:"หีบสมบัติ",shortLabel:"เปิดหีบ",icon:"🎁",x:.4,z:-1.65,radius:1.45,color:"#38bdf8",role:"goal",description:"เปิดหีบสมบัติเพื่อผ่านรอบนี้!"}],scenarios:[{id:"w-locked",title:"รอบ 1/2: หีบสมบัติล็อคอยู่ 🔒",badgeText:"🔒 หีบล็อค!",icon:"🔒",conditions:{chestLocked:!0},initialWorld:{หีบสมบัติ:"ล็อคอยู่",เปิดแล้ว:!1},requiredStations:["unlock_btn"],forbiddenStations:[],goalStationId:"treasure_chest",hint:"ดูที่หน้าหีบมีแม่กุญแจสีทอง! วิ่งไปกดปุ่ม 🔑 ปลดล็อคทางซ้ายก่อนนะ"},{id:"w-unlocked",title:"รอบ 2/2: หีบไม่ได้ล็อค 🔓",badgeText:"🔓 ไม่ล็อค!",icon:"🔓",conditions:{chestLocked:!1},initialWorld:{หีบสมบัติ:"ไม่ล็อค",เปิดแล้ว:!1},requiredStations:[],forbiddenStations:["unlock_btn"],goalStationId:"treasure_chest",hint:"รอบนี้หีบไม่มีแม่กุญแจ! ไม่ต้องกดปลดล็อค เดินไปเปิดหีบ 🎁 ได้เลย!"}],collectibles:[{id:"ws1",x:-2.2,y:.65,z:1.6},{id:"ws2",x:2.4,y:.65,z:1.4},{id:"ws3",x:2.3,y:.95,z:-1.4},{id:"ws4",x:-.6,y:1,z:.3}],reflection:{question:"ถ้าหีบสมบัติไม่ได้ล็อคอยู่ เราควรทำอย่างไร?",options:["ข้ามการปลดล็อค แล้วเดินไปเปิดหีบได้เลย","กดปุ่มปลดล็อคทุกครั้งแม้หีบไม่ล็อค","ไม่ต้องเปิดหีบสมบัติ"],correctIndex:0,explanation:'ใช่เลย! เงื่อนไข "ถ้าหีบล็อค" จะให้เราปลดล็อคเฉพาะตอนที่หีบล็อคอยู่จริง ๆ เท่านั้น'},startPos:{x:0,z:2.6},walkBounds:{minX:-4.1,maxX:4.1,minZ:-3.6,maxZ:3.6},obstacles:[{x:.4,z:-2.15,r:.72}]},{id:"village",order:2,name:"หมู่บ้านเงื่อนไข",englishName:"Condition Village",difficulty:"easy",difficultyLabel:"ง่าย",color:"#6b7de8",accent:"#eef1fe",badgeId:"weather_watcher",badgeName:"นักสังเกตอากาศ",badgeIcon:"☂️",summary:"มองท้องฟ้าแล้วเลือกของให้ถูก! ฝนตกไปหยิบร่ม แดดออกไปหยิบหมวก แล้ววิ่งไปที่ป้ายหมู่บ้าน",missionBanner:"ดูอากาศบนฟ้า แล้วเลือกอุปกรณ์ให้ถูกก่อนไปป้ายหมู่บ้าน",conditionTip:"ถ้าฝนตก → หยิบร่มกันฝน • ถ้าแดดออก → หยิบหมวกกันแดด",groundColor:"#75cf70",plazaColor:"#e8d2a2",stations:[{id:"umbrella_stand",label:"ร่มกันฝน",shortLabel:"หยิบร่ม",icon:"☂️",x:-2.2,z:.6,radius:1.25,color:"#6b7de8",role:"action",description:"ใช้เมื่อฝนตกเพื่อไม่ให้ตัวเปียก"},{id:"cap_stand",label:"หมวกกันแดด",shortLabel:"หยิบหมวก",icon:"🧢",x:2.2,z:.6,radius:1.25,color:"#f59e0b",role:"action",description:"ใช้เมื่อแดดออกสดใส"},{id:"village_sign",label:"ป้ายหมู่บ้าน (เส้นชัย)",shortLabel:"ส่งภารกิจ",icon:"🏡",x:0,z:-2.15,radius:1.45,color:"#22c55e",role:"goal",description:"เดินมาตรวจอุปกรณ์ให้ตรงกับสภาพอากาศ"}],scenarios:[{id:"v-rain",title:"รอบ 1/2: วันนี้ฝนกำลังตก! 🌧️",badgeText:"🌧️ ฝนตก",icon:"🌧️",conditions:{isRaining:!0},initialWorld:{อากาศ:"ฝนตก",อุปกรณ์:"ยังไม่มี"},requiredStations:["umbrella_stand"],forbiddenStations:["cap_stand"],goalStationId:"village_sign",hint:"ฝนตกอยู่! วิ่งไปหยิบ ☂️ ร่มกันฝน ทางซ้าย แล้วค่อยไปป้ายหมู่บ้าน"},{id:"v-sun",title:"รอบ 2/2: วันนี้แดดออกสดใส! ☀️",badgeText:"☀️ แดดออก",icon:"☀️",conditions:{isRaining:!1},initialWorld:{อากาศ:"แดดออก",อุปกรณ์:"ยังไม่มี"},requiredStations:["cap_stand"],forbiddenStations:["umbrella_stand"],goalStationId:"village_sign",hint:"ไม่มีฝนแล้ว! วิ่งไปหยิบ 🧢 หมวกกันแดด ทางขวา แล้วค่อยไปป้ายหมู่บ้าน"}],collectibles:[{id:"vs1",x:-1.4,y:.65,z:-.9},{id:"vs2",x:1.4,y:.65,z:-.9},{id:"vs3",x:0,y:.9,z:.8},{id:"vs4",x:2.9,y:.65,z:2.2}],reflection:{question:"ทำไมรอบฝนตกกับแดดออกต้องเลือกอุปกรณ์ไม่เหมือนกัน?",options:["เพราะเป็นการตัดสินใจแบบ IF/ELSE ตามสถานการณ์จริง","เพราะต้องถือทั้งร่มและหมวกพร้อมกันทุกวัน","เพราะป้ายหมู่บ้านอยู่คนละที่"],correctIndex:0,explanation:"เก่งมาก! IF/ELSE คือการเลือกทำอย่างใดอย่างหนึ่งให้เหมาะกับเงื่อนไขที่เกิดขึ้น"},startPos:{x:0,z:2.7},walkBounds:{minX:-4.1,maxX:4.1,minZ:-3.6,maxZ:3.6},obstacles:[{x:-2.7,z:-1.8,r:.95},{x:2.7,z:-1.8,r:.95}]},{id:"farm",order:3,name:"ฟาร์มไก่",englishName:"Chicken Farm",difficulty:"medium",difficultyLabel:"ปานกลาง",color:"#e59a2e",accent:"#fff6e7",badgeId:"farm_hero",badgeName:"ผู้พิทักษ์ฟาร์มไก่",badgeIcon:"🐣",summary:"ให้อาหาร+น้ำไก่ทุกครั้ง! แล้วดูว่าเล้าสกปรกไหม และไก่ออกไข่หรือเปล่า ก่อนกดกระดิ่งเสร็จงาน",missionBanner:"ให้อาหาร & น้ำทุกครั้ง + ทำความสะอาด/เก็บไข่เมื่อมีเท่านั้น!",conditionTip:"ทำทุกครั้ง: อาหาร & น้ำ • เงื่อนไข: เล้าสกปรก→กวาด | มีไข่→เก็บไข่นับไข่",groundColor:"#86c963",plazaColor:"#e5c991",stations:[{id:"feed_trough",label:"ให้อาหารไก่ (ทุกครั้ง)",shortLabel:"ให้อาหาร",icon:"🌾",x:-2.35,z:1.3,radius:1.25,color:"#22c55e",role:"action",description:"ต้องทำทุกวันเพื่อให้ไก่แข็งแรง"},{id:"water_trough",label:"ให้น้ำไก่ (ทุกครั้ง)",shortLabel:"ให้น้ำ",icon:"💧",x:2.35,z:1.3,radius:1.25,color:"#38bdf8",role:"action",description:"ต้องทำทุกวันเพื่อให้ไก่ดื่มน้ำ"},{id:"dirt_spot",label:"กวาดเล้าไก่",shortLabel:"ทำความสะอาด",icon:"🧹",x:-1.8,z:-1.1,radius:1.3,color:"#f59e0b",role:"action",description:"ทำเฉพาะเมื่อมีกองสกปรกในเล้า!"},{id:"egg_nest",label:"เก็บไข่ & นับไข่",shortLabel:"เก็บไข่",icon:"🥚",x:1.8,z:-1.1,radius:1.3,color:"#a855f7",role:"action",description:"ทำเฉพาะเมื่อไก่ออกไข่ในรัง!"},{id:"farm_bell",label:"กระดิ่งส่งงานฟาร์ม",shortLabel:"ส่งงาน",icon:"🔔",x:0,z:-2.2,radius:1.3,color:"#f97316",role:"goal",description:"กดเมื่อดูแลฟาร์มครบตามเงื่อนไขแล้ว"}],scenarios:[{id:"f-both",title:"รอบ 1/3: เล้าสกปรก + มีไข่ในรัง!",badgeText:"🧹 สกปรก • 🥚 มีไข่",icon:"🥚",conditions:{coopIsDirty:!0,chickenHasEgg:!0},initialWorld:{อาหารไก่:!1,น้ำไก่:!1,เล้าสกปรก:!0,มีไข่ในรัง:!0,ไข่ที่เก็บได้:0},requiredStations:["feed_trough","water_trough","dirt_spot","egg_nest"],forbiddenStations:[],goalStationId:"farm_bell",hint:"รอบนี้ทั้งเล้าสกปรกและมีไข่! อย่าลืมทำครบทั้ง 4 จุดแล้วไปกดกระดิ่ง 🔔"},{id:"f-dirty-only",title:"รอบ 2/3: เล้าสกปรก แต่ไม่มีไข่",badgeText:"🧹 สกปรก • ไม่มีไข่",icon:"🧹",conditions:{coopIsDirty:!0,chickenHasEgg:!1},initialWorld:{อาหารไก่:!1,น้ำไก่:!1,เล้าสกปรก:!0,มีไข่ในรัง:!1,ไข่ที่เก็บได้:0},requiredStations:["feed_trough","water_trough","dirt_spot"],forbiddenStations:["egg_nest"],goalStationId:"farm_bell",hint:"ให้อาหาร+น้ำ+กวาดเล้า! แต่รอบนี้รังไข่ว่างเปล่า ไม่ต้องเก็บไข่นะ"},{id:"f-egg-only",title:"รอบ 3/3: เล้าสะอาด + มีไข่ในรัง!",badgeText:"✨ สะอาด • 🥚 มีไข่",icon:"🐣",conditions:{coopIsDirty:!1,chickenHasEgg:!0},initialWorld:{อาหารไก่:!1,น้ำไก่:!1,เล้าสกปรก:!1,มีไข่ในรัง:!0,ไข่ที่เก็บได้:0},requiredStations:["feed_trough","water_trough","egg_nest"],forbiddenStations:["dirt_spot"],goalStationId:"farm_bell",hint:"เล้าสะอาดอยู่แล้ว! ให้อาหาร+น้ำ+เก็บไข่ 🥚 แล้วไปกดกระดิ่ง 🔔 เลย"}],collectibles:[{id:"fs1",x:0,y:.65,z:.7},{id:"fs2",x:-3.1,y:.7,z:-.2},{id:"fs3",x:3.1,y:.7,z:-.2},{id:"fs4",x:0,y:1,z:-.8}],reflection:{question:'งานไหนในฟาร์มที่ต้องทำ "ทุกครั้ง" ไม่ว่าเงื่อนไขจะเป็นอย่างไร?',options:["ให้อาหารไก่ และ ให้น้ำไก่","ทำความสะอาดเล้าไก่","เก็บไข่ไก่"],correctIndex:0,explanation:"ถูกต้องเลย! อาหารและน้ำไก่เป็นคำสั่งพื้นฐานที่ต้องทำทุกครั้ง ส่วนกวาดเล้าและเก็บไข่ทำเมื่อเกิดเงื่อนไขจริง"},startPos:{x:0,z:2.8},walkBounds:{minX:-4.1,maxX:4.1,minZ:-3.4,maxZ:3.5},obstacles:[{x:-2.9,z:-2.3,r:.9}]},{id:"museum",order:4,name:"พิพิธภัณฑ์ของเล่น",englishName:"Toy Museum",difficulty:"challenge",difficultyLabel:"ท้าทาย",color:"#d9639c",accent:"#fdf0f6",badgeId:"museum_guide",badgeName:"มัคคุเทศก์พิพิธภัณฑ์",badgeIcon:"🧸",summary:"ตรวจบัตรผู้เข้าชม! มีบัตรนักเรียนเข้าชมฟรี ไม่มีบัตรจ่าย 80 บาท และถ้าเกิดเดือน มิ.ย. แจกตุ๊กตา!",missionBanner:"ดูข้อมูลผู้เข้าชม แล้วเลือกช่องบัตรและของขวัญให้ถูก",conditionTip:"มีบัตร→ช่องฟรี | ไม่มีบัตร→ช่อง 80฿ • เกิด มิ.ย.→มอบตุ๊กตานักวิทยาศาสตร์",groundColor:"#72c9a6",plazaColor:"#ebe4d6",stations:[{id:"gate_free",label:"ช่องเข้าชมฟรี",shortLabel:"ให้เข้าชมฟรี",icon:"🎟️",x:-2.25,z:.1,radius:1.3,color:"#22c55e",role:"action",description:"สำหรับผู้ที่มีบัตรนักเรียนเท่านั้น"},{id:"gate_pay",label:"จ่ายค่าเข้า 80 บาท",shortLabel:"เก็บ 80 บาท",icon:"💰",x:2.25,z:.1,radius:1.3,color:"#f59e0b",role:"action",description:"สำหรับผู้ที่ไม่มีบัตรนักเรียน"},{id:"doll_pedestal",label:"มอบตุ๊กตานักวิทยาศาสตร์",shortLabel:"ให้ตุ๊กตา",icon:"🧸",x:0,z:-.95,radius:1.25,color:"#ec4899",role:"action",description:"พิเศษเฉพาะผู้ที่เกิดเดือนมิถุนายน!"},{id:"museum_door",label:"ประตูเข้าชม (ยืนยัน)",shortLabel:"เปิดประตู",icon:"🏛️",x:0,z:-2.2,radius:1.3,color:"#8b5cf6",role:"goal",description:"กดเมื่อจัดการบัตรและของขวัญเรียบร้อยแล้ว"}],scenarios:[{id:"m-card-june",title:"ผู้เข้าชม 1/3: น้องฟ้า (มีบัตร + เกิด มิ.ย.)",badgeText:"🪪 มีบัตร • 🎂 มิ.ย.",icon:"🎉",conditions:{hasStudentCard:!0,bornInJune:!0},initialWorld:{ผู้เข้าชม:"น้องฟ้า",บัตรนักเรียน:!0,"เกิด มิ.ย.":!0},requiredStations:["gate_free","doll_pedestal"],forbiddenStations:["gate_pay"],goalStationId:"museum_door",hint:"น้องฟ้ามีบัตรนักเรียน → ช่องฟรี (ซ้าย) และเกิด มิ.ย. → แจกตุ๊กตา 🧸 ด้วย!"},{id:"m-nocard-june",title:"ผู้เข้าชม 2/3: พี่เมย์ (ไม่มีบัตร + เกิด มิ.ย.)",badgeText:"❌ ไม่มีบัตร • 🎂 มิ.ย.",icon:"🎂",conditions:{hasStudentCard:!1,bornInJune:!0},initialWorld:{ผู้เข้าชม:"พี่เมย์",บัตรนักเรียน:!1,"เกิด มิ.ย.":!0},requiredStations:["gate_pay","doll_pedestal"],forbiddenStations:["gate_free"],goalStationId:"museum_door",hint:"พี่เมย์ไม่มีบัตร → เก็บ 80 บาท (ขวา) แต่เกิด มิ.ย. → ได้รับตุ๊กตา 🧸!"},{id:"m-card-other",title:"ผู้เข้าชม 3/3: น้องภูมิ (มีบัตร + เกิด ต.ค.)",badgeText:"🪪 มีบัตร • ต.ค.",icon:"🪪",conditions:{hasStudentCard:!0,bornInJune:!1},initialWorld:{ผู้เข้าชม:"น้องภูมิ",บัตรนักเรียน:!0,"เกิด มิ.ย.":!1},requiredStations:["gate_free"],forbiddenStations:["gate_pay","doll_pedestal"],goalStationId:"museum_door",hint:"น้องภูมิมีบัตร → ช่องฟรี (ซ้าย) แต่ไม่ได้เกิด มิ.ย. ไม่ต้องแจกตุ๊กตานะ!"}],collectibles:[{id:"ms1",x:-2.8,y:.7,z:2},{id:"ms2",x:2.8,y:.7,z:2},{id:"ms3",x:-1.1,y:.85,z:1.4},{id:"ms4",x:1.1,y:.85,z:1.4}],reflection:{question:'ถ้าผู้เข้าชม "ไม่มีบัตรนักเรียน" แต่ "เกิดเดือนมิถุนายน" จะต้องทำอย่างไร?',options:["จ่ายค่าเข้าชม 80 บาท และมอบตุ๊กตานักวิทยาศาสตร์","ให้เข้าชมฟรี และไม่มอบตุ๊กตา","ไม่ต้องจ่ายเงินและไม่ต้องมอบตุ๊กตา"],correctIndex:0,explanation:"สุดยอดเลย! เพราะเรื่องบัตรเข้าชมกับเรื่องเดือนเกิดเป็นคนละเงื่อนไขกัน จึงต้องแยกตรวจสอบทั้งคู่"},startPos:{x:0,z:2.75},walkBounds:{minX:-4.1,maxX:4.1,minZ:-3.2,maxZ:3.5},obstacles:[{x:0,z:-3.05,r:1.2}]},{id:"challenge",order:5,name:"เกาะท้าทาย",englishName:"Challenge Island",difficulty:"challenge",difficultyLabel:"ท้าทาย",color:"#2fa87d",accent:"#e9f9f2",badgeId:"island_champion",badgeName:"แชมป์เกาะเงื่อนไข",badgeIcon:"🏆",summary:"สนามงานเทศกาลใหญ่! รวมทุกเงื่อนไขพร้อมกัน วิ่งช่วยเพื่อนให้ทันก่อนเปิดงาน",missionBanner:"กดกระดิ่ง + เตรียมงานให้ตรงทั้งอากาศ ความสะอาด และ VIP!",conditionTip:"กดกระดิ่งทุกครั้ง • ฝน→เต็นท์ | แดด→ธง • สกปรก→กวาด • มีดาว VIP→เข็มกลัด",groundColor:"#66c982",plazaColor:"#e9d39f",stations:[{id:"fest_bell",label:"กระดิ่งเปิดงาน (ทุกครั้ง)",shortLabel:"กดกระดิ่ง",icon:"🔔",x:0,z:1.65,radius:1.2,color:"#38bdf8",role:"action",description:"ทำทุกครั้งก่อนเริ่มงานเทศกาล"},{id:"tent_spot",label:"กางเต็นท์กันฝน",shortLabel:"กางเต็นท์",icon:"⛺",x:-2.4,z:.4,radius:1.25,color:"#7c3aed",role:"action",description:"ใช้เมื่อฝนกำลังตก"},{id:"flag_spot",label:"เชิญธงเทศกาล",shortLabel:"เชิญธง",icon:"🚩",x:2.4,z:.4,radius:1.25,color:"#22c55e",role:"action",description:"ใช้เมื่อแดดออกอากาศสดใส"},{id:"sweep_spot",label:"กวาดลานใบไม้",shortLabel:"กวาดลาน",icon:"🧹",x:-1.6,z:-1.5,radius:1.25,color:"#f59e0b",role:"action",description:"ทำเฉพาะเมื่อลานมีใบไม้สกปรก"},{id:"vip_spot",label:"มอบเข็มกลัด VIP",shortLabel:"ให้เข็มกลัด",icon:"🏅",x:1.6,z:-1.5,radius:1.25,color:"#ec4899",role:"action",description:"ทำเฉพาะเมื่อมีเหรียญดาวนักคิด VIP"},{id:"win_gate",label:"ประตูชัย (ส่งภารกิจ)",shortLabel:"เข้าประตูชัย",icon:"🏆",x:0,z:-2.5,radius:1.3,color:"#10b981",role:"goal",description:"เดินเข้าประตูเมื่อเตรียมงานครบแล้ว!"}],scenarios:[{id:"c-1",title:"รอบ 1/2: ฝนตก + ลานสกปรก + มี VIP!",badgeText:"🌧️ ฝน • 🍂 สกปรก • ⭐ VIP",icon:"⛈️",conditions:{isRaining:!0,stageDirty:!0,hasVipStar:!0},initialWorld:{กระดิ่ง:!1,ฝนตก:!0,ลานสกปรก:!0,"มี VIP":!0},requiredStations:["fest_bell","tent_spot","sweep_spot","vip_spot"],forbiddenStations:["flag_spot"],goalStationId:"win_gate",hint:"กดกระดิ่ง 🔔 → กางเต็นท์ ⛺ → กวาดลาน 🧹 → มอบเข็มกลัด 🏅 → เข้าประตูชัย 🏆!"},{id:"c-2",title:"รอบ 2/2: แดดออก + ลานสะอาด + ไม่มี VIP",badgeText:"☀️ แดด • ✨ สะอาด",icon:"☀️",conditions:{isRaining:!1,stageDirty:!1,hasVipStar:!1},initialWorld:{กระดิ่ง:!1,ฝนตก:!1,ลานสกปรก:!1,"มี VIP":!1},requiredStations:["fest_bell","flag_spot"],forbiddenStations:["tent_spot","sweep_spot","vip_spot"],goalStationId:"win_gate",hint:"อากาศดีและลานสะอาดแล้ว! แค่กดกระดิ่ง 🔔 → เชิญธง 🚩 → เข้าประตูชัย 🏆 เลย!"}],collectibles:[{id:"cs1",x:-1.1,y:.75,z:.2},{id:"cs2",x:1.1,y:.75,z:.2},{id:"cs3",x:0,y:1.1,z:-.6},{id:"cs4",x:3.1,y:.7,z:-1.2}],reflection:{question:"เมื่อมีหลายเงื่อนไขในฉากเดียวกัน เราควรสังเกตและตัดสินใจอย่างไร?",options:["ตรวจดูทีละเงื่อนไขแยกกัน เช่น อากาศ ความสะอาด และเหรียญ VIP","ทำทุกปุ่มในฉากทุกครั้งโดยไม่ต้องสังเกตอะไรเลย","เดินเข้าประตูชัยโดยไม่ทำอะไรเลย"],correctIndex:0,explanation:"เยี่ยมยอดมาก! นี่คือหัวใจของการเขียนโปรแกรมแบบมีเงื่อนไขที่แท้จริงในชีวิตประจำวัน"},startPos:{x:0,z:3},walkBounds:{minX:-4.2,maxX:4.2,minZ:-3.5,maxZ:3.6},obstacles:[]}],Xf=Object.fromEntries(Vr.map(s=>[s.id,s]));class ov extends ut.Component{constructor(){super(...arguments);Gs(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(t){return{hasError:!0,message:t.message}}componentDidCatch(t,r){console.error("Code Island ErrorBoundary:",t,r)}render(){return this.state.hasError?w.jsx("div",{className:"error-fallback",children:w.jsxs("div",{className:"error-card",children:[w.jsx("span",{className:"error-emoji",children:"🛠️"}),w.jsx("h3",{children:this.props.fallbackTitle??"ขออภัย เกิดข้อผิดพลาดเล็กน้อย"}),w.jsxs("p",{children:["เบราว์เซอร์อาจไม่รองรับการแสดงผล 3D ในขณะนี้ หรือมีปัญหาชั่วคราว (",this.state.message,")"]}),w.jsx("button",{onClick:()=>this.setState({hasError:!1,message:""}),className:"btn btn-primary",children:"ลองโหลดใหม่อีกครั้ง"})]})}):this.props.children}}function hT({profile:s,onUpdate:e,onBack:t,onConfirm:r}){const o=Xf.welcome;return w.jsx("div",{className:"overlay-page",children:w.jsxs("div",{className:"subpage-shell",children:[w.jsxs("div",{className:"subpage-header",children:[w.jsxs("button",{className:"btn btn-secondary",onClick:t,children:[w.jsx(Ma,{size:16})," กลับเข้าเกาะ"]}),w.jsxs("div",{children:[w.jsx("h2",{children:"แต่งตัว BYTE"}),w.jsx("p",{className:"muted-sm",children:"ทุกชุดมีความสามารถเท่าเทียมกัน 100% เพื่อความยุติธรรม"})]}),w.jsxs("div",{className:"fair-badge",children:[w.jsx(_x,{size:16})," ความสามารถเท่ากัน"]})]}),w.jsxs("div",{className:"char-select-grid",children:[w.jsxs("div",{className:"panel char-preview-panel",children:[w.jsx(ov,{fallbackTitle:"ไม่สามารถแสดงตัวอย่าง 3D ได้",children:w.jsx(sv,{zone:o,profile:s,scenario:o.scenarios[0],worldState:o.scenarios[0].initialWorld,completedStations:[],collectedStars:[],equippedItem:"none",moodOverride:"happy",celebrateBurstKey:0,compact:!0,overrideOutfit:{color:s.outfitColor,accessory:s.accessory}})}),w.jsxs("div",{className:"char-preview-caption",children:[w.jsx("strong",{children:s.name||"น้องนักคิด"}),w.jsx("span",{children:"ลากหมุนดูรอบตัว 360° ได้เลย!"})]})]}),w.jsxs("div",{className:"panel char-options-panel",children:[w.jsxs("label",{className:"field-label",children:["ชื่อผู้เล่น",w.jsx("input",{type:"text",maxLength:20,className:"text-input",value:s.name,onChange:l=>e({...s,name:l.target.value}),placeholder:"พิมพ์ชื่อเล่น เช่น น้องฟ้า"})]}),w.jsxs("div",{className:"option-group",children:[w.jsx("span",{className:"field-label",children:"สีชุดตัวละคร"}),w.jsx("div",{className:"swatch-row",children:dT.map(l=>w.jsxs("button",{className:`swatch-btn ${s.outfitColor===l.color?"selected":""}`,onClick:()=>e({...s,outfitColor:l.color,accentColor:l.accent}),children:[w.jsx("span",{className:"swatch-dot",style:{background:l.color}}),w.jsx("span",{children:l.name}),s.outfitColor===l.color&&w.jsx(ac,{size:14})]},l.color))})]}),w.jsxs("div",{className:"option-group",children:[w.jsx("span",{className:"field-label",children:"เครื่องประดับ"}),w.jsx("div",{className:"swatch-row",children:fT.map(l=>w.jsxs("button",{className:`swatch-btn ${s.accessory===l.id?"selected":""}`,onClick:()=>e({...s,accessory:l.id}),children:[w.jsx("span",{className:"acc-emoji",children:l.emoji}),w.jsx("span",{children:l.name}),s.accessory===l.id&&w.jsx(ac,{size:14})]},l.id))})]}),w.jsxs("button",{className:"btn btn-run btn-lg",onClick:r,children:[w.jsx(ac,{size:18})," บันทึกแล้วกลับไปเล่นเลย!"]})]})]})]})})}function pT({progress:s,onSelectZone:e,onBack:t}){const[r,o]=ut.useState(!1);return w.jsxs("div",{className:"subpage-shell",children:[w.jsxs("div",{className:"subpage-header",children:[w.jsxs("button",{className:"btn btn-secondary",onClick:t,children:[w.jsx(Ma,{size:16})," กลับหน้าหลัก"]}),w.jsxs("div",{children:[w.jsx("h2",{children:"แผนที่เกาะทั้ง 5 โซน"}),w.jsx("p",{className:"muted-sm",children:"เลือกเกาะที่ต้องการผจญภัย ผ่านภารกิจเพื่อสะสมดาวและเหรียญรางวัล"})]}),w.jsxs("button",{className:`btn btn-sm ${r?"btn-active-pill":"btn-secondary"}`,onClick:()=>o(l=>!l),title:"สำหรับครูผู้สอนหรือทดสอบทุกโซนได้ทันที",children:[r?w.jsx(fx,{size:15}):w.jsx(Kd,{size:15}),r?"เปิดครบทุกโซนแล้ว":"โหมดครู: เปิดทุกโซน"]})]}),w.jsx("div",{className:"zone-cards-grid",children:Vr.map((l,u)=>{var y;const d=s.zones[l.id],f=u>0?Vr[u-1]:null,p=r||u===0||(f?(y=s.zones[f.id])==null?void 0:y.completed:!0),m=l.difficulty==="easy"?"diff-easy":l.difficulty==="medium"?"diff-med":"diff-hard";return w.jsxs("div",{className:`panel zone-card ${p?"":"zone-locked"} ${d.completed?"zone-done":""}`,style:{borderTopColor:l.color},children:[w.jsxs("div",{className:"zone-card-top",children:[w.jsxs("span",{className:"zone-order",style:{background:l.accent,color:l.color},children:["โซน ",l.order]}),w.jsxs("span",{className:`diff-badge ${m}`,children:["ระดับ",l.difficultyLabel]})]}),w.jsxs("div",{className:"zone-emoji-row",children:[w.jsx("span",{className:"zone-big-emoji",children:l.badgeIcon}),w.jsxs("div",{children:[w.jsx("h3",{children:l.name}),w.jsx("small",{className:"muted-sm",children:l.englishName})]})]}),w.jsx("p",{className:"zone-summary",children:l.summary}),w.jsxs("div",{className:"zone-meta-row",children:[w.jsx("div",{className:"star-row","aria-label":`ได้ ${d.bestStars} ดาว`,children:[1,2,3].map(g=>w.jsx($f,{size:18,fill:g<=d.bestStars?"#f5be36":"none",color:g<=d.bestStars?"#d99b10":"#cdd8e0"},g))}),d.completed?w.jsxs("span",{className:"zone-status-ok",children:[w.jsx(ox,{size:15})," คะแนนสูงสุด ",d.bestScore]}):w.jsxs("span",{className:"muted-xs",children:["ทดลองแล้ว ",d.attempts," ครั้ง"]})]}),w.jsx("button",{className:"btn btn-run",disabled:!p,style:p?{background:l.color,borderColor:l.color}:void 0,onClick:()=>e(l.id),children:p?w.jsxs(w.Fragment,{children:[w.jsx(ag,{size:16,fill:"currentColor"})," ",d.completed?"เล่นอีกครั้ง":"เข้าสู่เกาะ"]}):w.jsxs(w.Fragment,{children:[w.jsx(Kd,{size:15})," ผ่านโซน ",u," เพื่อปลดล็อก"]})})]},l.id)})}),w.jsxs("section",{className:"panel badges-panel",children:[w.jsxs("h3",{children:["🏅 เหรียญรางวัลความสามารถ (",s.badges.length," / ",Object.keys(ng).length,")"]}),w.jsx("div",{className:"badges-grid",children:Object.entries(ng).map(([l,u])=>{const d=s.badges.includes(l);return w.jsxs("div",{className:`badge-item ${d?"badge-owned":"badge-locked"}`,children:[w.jsx("span",{className:"badge-icon",children:d?u.icon:"❔"}),w.jsxs("div",{children:[w.jsx("strong",{children:u.name}),w.jsx("small",{children:u.desc})]})]},l)})})]})]})}const mT={};function qf(){const s=mT;return!!(s.VITE_FIREBASE_DATABASE_URL&&s.VITE_FIREBASE_API_KEY)}function gT(){return{configured:qf(),requiredEnvVars:["VITE_FIREBASE_API_KEY","VITE_FIREBASE_DATABASE_URL","VITE_FIREBASE_PROJECT_ID"]}}function vT(){return`CODE-${Math.floor(100+Math.random()*899)}`}const Yd=[{name:"น้องมีนา [จำลอง]",color:"#ff8b7b",accessory:"bow",tip:"ดูที่ป้ายเงื่อนไขก่อนกด E นะ!"},{name:"น้องต้นกล้า [จำลอง]",color:"#7ed484",accessory:"cap",tip:"มาช่วยกันเก็บดาวทองให้ครบเลย!"},{name:"น้องพาย [จำลอง]",color:"#b194f5",accessory:"glasses",tip:"ระวังอย่ากดช่องที่ไม่ตรงกับเงื่อนไขนะ"}];function _T(s,e){const t=new Set(s.map(u=>u.name)),r=Yd.find(u=>!t.has(u.name))??Yd[s.length%Yd.length],o=`sim-${Math.random().toString(36).slice(2,7)}`,l=s.length*1.35;return{id:o,name:r.name,outfitColor:r.color,accessory:r.accessory,isHost:!1,isReady:!0,isSimulated:!0,connected:!0,position:{x:Math.cos(l)*2,z:1.8+Math.sin(l)*.6,yaw:0},mood:"happy",submitted:!1,score:0,durationSeconds:0,passed:!1,correctness:0,suggestion:r.tip}}function ig(s,e,t){const r={id:s.id,name:s.name,outfitColor:s.outfitColor,accessory:s.accessory,isHost:!0,isReady:!0,isSimulated:!1,connected:!0,position:{x:0,z:2.5,yaw:0},mood:"idle",submitted:!1,score:0,durationSeconds:0,passed:!1,correctness:0},o=vT();return{code:o,mode:e,zoneId:t,status:"lobby",revision:1,players:[r],suggestions:[{id:`sys-${Date.now()}`,senderId:"system",senderName:"ระบบห้อง",text:`สร้างห้อง ${o} แล้ว (โหมดจำลองในเครื่อง — ยังไม่ได้เชื่อมต่อ Firebase จริง)`,timestamp:Date.now(),isSystem:!0}],startedAt:null,backendType:qf()?"firebase":"local-simulation",notice:qf()?"พบการตั้งค่า Firebase พร้อมเชื่อมต่อ Realtime Database":"โหมดทดสอบจำลอง (Local Simulation): ผู้เล่น [จำลอง] คือบอทสำหรับทดสอบในเครื่องเท่านั้น",lastActionIds:[]}}function xT(s,e,t){return s.lastActionIds.includes(e)?s:{...t(s),revision:s.revision+1,lastActionIds:[...s.lastActionIds,e].slice(-30)}}function yT(s,e){const t=Math.random(),r=t>.25,o=r?t>.6?100:88:65,l=r?t>.6?95:85:60;return{...s,submitted:!0,passed:r,correctness:o,score:l,durationSeconds:Math.max(10,Math.round(e+4+Math.random()*14)),mood:r?"celebrate":"explain"}}class ST{constructor(e){Gs(this,"channel",null);Gs(this,"listeners",new Set);typeof window<"u"&&"BroadcastChannel"in window&&(this.channel=new BroadcastChannel(`code-island-room-${e}`),this.channel.onmessage=t=>{t.data&&typeof t.data=="object"&&"revision"in t.data&&this.listeners.forEach(r=>r(t.data))})}publish(e){var t;try{(t=this.channel)==null||t.postMessage(e)}catch{}}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}close(){var e;(e=this.channel)==null||e.close(),this.channel=null,this.listeners.clear()}}function sc(s,e,t){return{id:`msg-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,senderId:s,senderName:e,text:t,timestamp:Date.now()}}function MT({profile:s,room:e,onCreateRoom:t,onJoinRoom:r,onLeaveRoom:o,onToggleReady:l,onAddSimulatedPlayer:u,onRemovePlayer:d,onChangeRoomZone:f,onChangeRoomMode:p,onStartGame:m,onBack:y}){const[g,x]=ut.useState("coop"),[M,A]=ut.useState("challenge"),[S,_]=ut.useState(""),[L,C]=ut.useState(!1),[T,j]=ut.useState(!1),U=gT(),F=e==null?void 0:e.players.find(E=>E.id===s.id),D=e?e.players.length>=2&&e.players.every(E=>E.isReady):!1,N=async()=>{if(e)try{await navigator.clipboard.writeText(e.code),C(!0),window.setTimeout(()=>C(!1),1800)}catch{}};return w.jsxs("div",{className:"subpage-shell",children:[w.jsxs("div",{className:"subpage-header",children:[w.jsxs("button",{className:"btn btn-secondary",onClick:e?o:y,children:[w.jsx(Ma,{size:16})," ",e?"ออกจากห้อง":"กลับหน้าหลัก"]}),w.jsxs("div",{children:[w.jsx("h2",{children:"ห้องเล่น Multiplayer (2–4 คน)"}),w.jsx("p",{className:"muted-sm",children:"เลือกโหมดร่วมมือ (Co-op) หรือแข่งขันแก้โจทย์ (Competitive)"})]}),w.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>j(E=>!E),children:[w.jsx(vx,{size:15})," สถานะ Backend"]})]}),w.jsxs("div",{className:`backend-banner ${U.configured?"backend-real":"backend-sim"}`,children:[w.jsx(Sx,{size:18}),w.jsxs("div",{children:[w.jsx("strong",{children:U.configured?"เชื่อมต่อ Firebase Realtime Database พร้อมใช้งาน":"โหมดทดสอบจำลอง (Local Simulation) — ยังไม่ได้เชื่อมต่อ Firebase Realtime Database จริง"}),w.jsx("span",{children:U.configured?"ห้องของคุณรองรับการซิงค์ผู้เล่นหลายคนแบบเรียลไทม์":"สามารถทดสอบสร้างห้อง เข้าห้องด้วยรหัส และเพิ่มผู้เล่น [จำลอง] ได้ทันที หรือเปิด 2 แท็บในเบราว์เซอร์เดียวกันเพื่อซิงค์ข้ามแท็บ"})]})]}),T&&w.jsxs("div",{className:"panel setup-card",children:[w.jsx("h4",{children:"⚙️ โครงสร้างสำหรับเชื่อมต่อ Firebase Realtime Database ในภายหลัง"}),w.jsxs("p",{className:"muted-sm",children:["โปรเจกต์ได้แยก Game State และ Revision Guard (`revision`, `lastActionIds`) ไว้ใน"," ",w.jsx("code",{children:"src/game/multiplayer.ts"})," แล้ว เพียงตั้งค่า Environment Variables ในไฟล์ ",w.jsx("code",{children:".env"}),":"]}),w.jsx("pre",{className:"code-snippet",children:`VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app
VITE_FIREBASE_PROJECT_ID=your_project_id`})]}),e?w.jsxs("div",{className:"lobby-active-grid",children:[w.jsxs("div",{className:"panel lobby-room-info",children:[w.jsxs("div",{className:"room-code-card",children:[w.jsx("span",{children:"รหัสห้อง (Room Code)"}),w.jsxs("div",{className:"room-code-row",children:[w.jsx("strong",{children:e.code}),w.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:N,children:[L?w.jsx(ac,{size:14}):w.jsx(lx,{size:14}),L?"คัดลอกแล้ว":"คัดลอก"]})]}),w.jsxs("small",{className:"muted-xs",children:["Revision #",e.revision," • ป้องกันคำสั่งซ้ำเปิดทำงาน"]})]}),w.jsxs("div",{className:"mode-toggle-row",children:[w.jsxs("button",{className:`mode-card ${e.mode==="coop"?"mode-selected":""}`,onClick:()=>p("coop"),children:[w.jsx(mc,{size:18})," ",w.jsx("strong",{children:"Co-op ร่วมมือ"})]}),w.jsxs("button",{className:`mode-card ${e.mode==="competitive"?"mode-selected":""}`,onClick:()=>p("competitive"),children:[w.jsx(Xm,{size:18})," ",w.jsx("strong",{children:"Competitive แข่งขัน"})]})]}),w.jsxs("label",{className:"field-label",children:["โซนภารกิจของห้อง",w.jsx("select",{className:"text-input",value:e.zoneId,onChange:E=>f(E.target.value),children:Vr.map(E=>w.jsxs("option",{value:E.id,children:["โซน ",E.order,": ",E.name," (",E.difficultyLabel,")"]},E.id))})]}),w.jsxs("div",{className:"lobby-btn-row",children:[w.jsx("button",{className:"btn btn-secondary",onClick:l,children:F!=null&&F.isReady?"ยกเลิกพร้อม":"พร้อมแล้ว! (Ready)"}),w.jsxs("button",{className:"btn btn-secondary",onClick:o,children:[w.jsx(hx,{size:16})," ออกจากห้อง"]})]})]}),w.jsxs("div",{className:"panel lobby-players-panel",children:[w.jsxs("div",{className:"panel-head-row",children:[w.jsxs("h3",{children:["รายชื่อผู้เล่น (",e.players.length," / 4 คน)"]}),w.jsxs("button",{className:"btn btn-secondary btn-sm",disabled:e.players.length>=4,onClick:u,children:[w.jsx(jm,{size:15})," เพิ่มเพื่อน [จำลอง]"]})]}),w.jsx("div",{className:"player-list",children:e.players.map(E=>w.jsxs("div",{className:"player-row",children:[w.jsx("span",{className:"player-avatar-dot",style:{background:E.outfitColor}}),w.jsxs("div",{className:"player-copy",children:[w.jsxs("strong",{children:[E.name," ",E.isHost&&w.jsx("span",{className:"tag-host",children:"หัวหน้าห้อง"}),E.isSimulated&&w.jsx("span",{className:"tag-sim",children:"บอทจำลอง"})]}),w.jsx("small",{children:E.connected?"ออนไลน์":"หลุดการเชื่อมต่อ"})]}),w.jsx("span",{className:`ready-pill ${E.isReady?"is-ready":""}`,children:E.isReady?"พร้อมแล้ว ✓":"รออยู่..."}),E.isSimulated&&w.jsx("button",{className:"icon-del",onClick:()=>d(E.id),"aria-label":"นำออก",children:w.jsx(yx,{size:15})})]},E.id))}),e.players.length<2&&w.jsxs("div",{className:"hint-strip",children:["💡 ต้องมีผู้เล่นอย่างน้อย 2 คนก่อนเริ่มเกม — กดปุ่ม ",w.jsx("b",{children:'"เพิ่มเพื่อน [จำลอง]"'})," เพื่อทดสอบได้ทันที"]}),w.jsxs("button",{className:"btn btn-run btn-lg",disabled:!D,onClick:m,children:[w.jsx(ag,{size:18,fill:"currentColor"}),D?"เริ่มภารกิจ Multiplayer!":"รอผู้เล่นครบ 2 คนและกดพร้อม"]})]})]}):w.jsxs("div",{className:"lobby-entry-grid",children:[w.jsxs("div",{className:"panel lobby-box",children:[w.jsx("h3",{children:"🏠 สร้างห้องใหม่"}),w.jsx("p",{className:"muted-sm",children:"เลือกรูปแบบการเล่นและเกาะภารกิจ แล้วแชร์รหัสห้องให้เพื่อน"}),w.jsxs("div",{className:"mode-toggle-row",children:[w.jsxs("button",{className:`mode-card ${g==="coop"?"mode-selected":""}`,onClick:()=>x("coop"),children:[w.jsx(mc,{size:22}),w.jsx("strong",{children:"Co-op Mode"}),w.jsx("small",{children:"ร่วมมือกันสร้างโปรแกรมเดียว ทุกคนเห็นสถานะเดียวกัน"})]}),w.jsxs("button",{className:`mode-card ${g==="competitive"?"mode-selected":""}`,onClick:()=>x("competitive"),children:[w.jsx(Xm,{size:22}),w.jsx("strong",{children:"Competitive Mode"}),w.jsx("small",{children:"แข่งกันแก้โจทย์เดียวกัน วัดความถูกต้องเป็นหลัก"})]})]}),w.jsxs("label",{className:"field-label",children:["เลือกโซนภารกิจ",w.jsx("select",{className:"text-input",value:M,onChange:E=>A(E.target.value),children:Vr.map(E=>w.jsxs("option",{value:E.id,children:["โซน ",E.order,": ",E.name," (",E.englishName,") — ",E.difficultyLabel]},E.id))})]}),w.jsxs("button",{className:"btn btn-run btn-lg",onClick:()=>t(g,M),children:[w.jsx(jm,{size:18})," สร้างห้องเล่นเลย"]})]}),w.jsxs("div",{className:"panel lobby-box",children:[w.jsx("h3",{children:"🔑 เข้าร่วมห้องด้วย Room Code"}),w.jsxs("p",{className:"muted-sm",children:["กรอกรหัสห้อง เช่น ",w.jsx("code",{children:"CODE-482"})," เพื่อเข้าร่วมกับแท็บอื่นบนเครื่องเดียวกัน (Local BroadcastChannel)"]}),w.jsxs("label",{className:"field-label",children:["รหัสห้อง (Room Code)",w.jsx("input",{type:"text",className:"text-input code-input",value:S,onChange:E=>_(E.target.value.toUpperCase()),placeholder:"เช่น CODE-123",maxLength:10})]}),w.jsx("button",{className:"btn btn-secondary btn-lg",disabled:S.trim().length<4,onClick:()=>r(S.trim()),children:"เข้าร่วมห้อง"})]})]})]})}const av="code-island:profile:v1",lv="code-island:progress:v1",lo={completed:!1,bestScore:0,bestStars:0,attempts:0};function $d(){return{id:`player-${Math.random().toString(36).slice(2,8)}`,name:"น้องนักคิด",outfitColor:"#57c5ed",accentColor:"#237da5",accessory:"none",roleLabel:"นักสำรวจโค้ด"}}function pc(){return{zones:{welcome:{...lo},village:{...lo},farm:{...lo},museum:{...lo},challenge:{...lo}},highestUnlockedLevel:1,totalStars:0,totalScore:0,badges:[],history:[]}}function ET(){try{const s=window.localStorage.getItem(av);return s?{...$d(),...JSON.parse(s)}:$d()}catch{return $d()}}function wT(s){try{window.localStorage.setItem(av,JSON.stringify(s))}catch{}}function TT(){try{const s=window.localStorage.getItem(lv);if(!s)return pc();const e=JSON.parse(s),r={...pc().zones,...e.zones??{}},o=Object.values(r).filter(l=>l.completed).length;return{zones:r,highestUnlockedLevel:Math.max(1,e.highestUnlockedLevel??o+1),totalStars:e.totalStars??0,totalScore:e.totalScore??0,badges:Array.isArray(e.badges)?e.badges:[],history:Array.isArray(e.history)?e.history:[]}}catch{return pc()}}function cv(s){try{window.localStorage.setItem(lv,JSON.stringify(s))}catch{}}function AT(s,e,t,r){const o=s.zones[e.zoneId]??{...lo},l={completed:o.completed||e.passed,bestScore:Math.max(o.bestScore,e.score),bestStars:Math.max(o.bestStars,e.stars),attempts:o.attempts+1},u={...s.zones,[e.zoneId]:l},d=Object.values(u).reduce((g,x)=>g+x.bestStars,0),f=Object.values(u).reduce((g,x)=>g+x.bestScore,0),p=new Set([...s.badges,...t]),m=e.passed&&r?Math.max(s.highestUnlockedLevel,r+1):s.highestUnlockedLevel,y={zones:u,highestUnlockedLevel:m,totalStars:d,totalScore:f,badges:Array.from(p),history:[e,...s.history].slice(0,60)};return cv(y),y}function CT(){const s=pc();return cv(s),s}function bT({progress:s,onReset:e,onBack:t}){const r=s.history,o=r.length,l=r.filter(x=>x.passed).length,u=o?Math.round(r.reduce((x,M)=>x+M.score,0)/o):0,d=o?Math.round(r.reduce((x,M)=>x+M.conditionAccuracy,0)/o):0,f=o?Math.round(r.reduce((x,M)=>x+M.orderAccuracy,0)/o):0,p=new Map;for(const x of r)for(const M of x.mistakes)p.set(M,(p.get(M)??0)+1);const m=Array.from(p.entries()).sort((x,M)=>M[1]-x[1]).slice(0,6),y=new Map;for(const x of r){const M=y.get(x.playerName)??{runs:0,passed:0,best:0,condSum:0};M.runs+=1,x.passed&&(M.passed+=1),M.best=Math.max(M.best,x.score),M.condSum+=x.conditionAccuracy,y.set(x.playerName,M)}const g=()=>{const x=["เวลา","ชื่อผู้เล่น","โซน","โหมด","ผ่าน","คะแนน","ดาว","เงื่อนไข%","ลำดับ%","จำนวนสมาชิก"],M=r.map(C=>[new Date(C.timestamp).toLocaleString("th-TH"),C.playerName,C.zoneName,C.mode,C.passed?"ผ่าน":"ยังไม่ผ่าน",C.score,C.stars,C.conditionAccuracy,C.orderAccuracy,C.teamSize]),A=[x,...M].map(C=>C.map(T=>`"${String(T).replace(/"/g,'""')}"`).join(",")).join(`
`),S=new Blob([`\uFEFF${A}`],{type:"text/csv;charset=utf-8;"}),_=URL.createObjectURL(S),L=document.createElement("a");L.href=_,L.download="code-island-teacher-report.csv",L.click(),URL.revokeObjectURL(_)};return w.jsxs("div",{className:"subpage-shell",children:[w.jsxs("div",{className:"subpage-header",children:[w.jsxs("button",{className:"btn btn-secondary",onClick:t,children:[w.jsx(Ma,{size:16})," กลับหน้าหลัก"]}),w.jsxs("div",{children:[w.jsx("h2",{children:"แดชบอร์ดสำหรับครู (Teacher Dashboard)"}),w.jsx("p",{className:"muted-sm",children:"สรุปข้อมูลการเรียนรู้จริงที่บันทึกในเครื่อง พร้อมโครงสร้างต่อยอดเชื่อมฐานข้อมูลโรงเรียน"})]}),w.jsxs("div",{className:"header-btn-group",children:[w.jsxs("button",{className:"btn btn-secondary btn-sm",disabled:r.length===0,onClick:g,children:[w.jsx(cx,{size:15})," ส่งออก CSV"]}),w.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>{window.confirm("ต้องการล้างประวัติการเล่นที่บันทึกไว้ในเครื่องนี้ทั้งหมดหรือไม่?")&&e(CT())},children:[w.jsx(lg,{size:15})," ล้างข้อมูล"]})]})]}),w.jsxs("div",{className:"teacher-kpi-grid",children:[w.jsxs("div",{className:"panel kpi-card",children:[w.jsx("span",{children:"จำนวนการทดลองทั้งหมด"}),w.jsx("strong",{children:o}),w.jsxs("small",{children:["ผ่านสำเร็จ ",l," ครั้ง"]})]}),w.jsxs("div",{className:"panel kpi-card",children:[w.jsx("span",{children:"คะแนนเฉลี่ย"}),w.jsx("strong",{children:u}),w.jsx("small",{children:"/ 100 คะแนน"})]}),w.jsxs("div",{className:"panel kpi-card",children:[w.jsx("span",{children:"ความแม่นยำเลือกเงื่อนไข"}),w.jsxs("strong",{children:[d,"%"]}),w.jsx("small",{children:"IF / IF-ELSE"})]}),w.jsxs("div",{className:"panel kpi-card",children:[w.jsx("span",{children:"ความถูกต้องเรียงลำดับคำสั่ง"}),w.jsxs("strong",{children:[f,"%"]}),w.jsx("small",{children:"ก่อน–หลังตามเหตุการณ์"})]})]}),w.jsxs("div",{className:"teacher-two-col",children:[w.jsxs("div",{className:"panel teacher-section",children:[w.jsxs("h3",{children:[w.jsx(mc,{size:18})," สรุปรายบุคคล"]}),y.size===0?w.jsx("p",{className:"muted-sm",children:"ยังไม่มีประวัติการเล่น ลองเข้าเล่นโซนใดโซนหนึ่งก่อนแล้วกลับมาดูข้อมูลได้เลย"}):w.jsxs("table",{className:"teacher-table",children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"ผู้เรียน"}),w.jsx("th",{children:"ครั้งที่ลอง"}),w.jsx("th",{children:"ผ่าน"}),w.jsx("th",{children:"สูงสุด"}),w.jsx("th",{children:"เงื่อนไขเฉลี่ย"})]})}),w.jsx("tbody",{children:Array.from(y.entries()).map(([x,M])=>w.jsxs("tr",{children:[w.jsx("td",{children:w.jsx("b",{children:x})}),w.jsx("td",{children:M.runs}),w.jsx("td",{children:M.passed}),w.jsx("td",{children:M.best}),w.jsxs("td",{children:[Math.round(M.condSum/M.runs),"%"]})]},x))})]})]}),w.jsxs("div",{className:"panel teacher-section",children:[w.jsx("h3",{children:"🔍 ข้อผิดพลาดที่พบบ่อย"}),m.length===0?w.jsx("p",{className:"muted-sm",children:"ยังไม่พบข้อผิดพลาดที่บันทึกไว้"}):w.jsx("ul",{className:"mistake-list",children:m.map(([x,M])=>w.jsxs("li",{children:[w.jsx("span",{children:x}),w.jsxs("b",{children:[M," ครั้ง"]})]},x))})]})]}),w.jsxs("div",{className:"panel teacher-section",children:[w.jsx("h3",{children:"📋 ประวัติการทำภารกิจ (เดี่ยว & ทีม)"}),r.length===0?w.jsx("p",{className:"muted-sm",children:"ยังไม่มีบันทึกภารกิจ"}):w.jsx("div",{className:"table-scroll",children:w.jsxs("table",{className:"teacher-table",children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"เวลา"}),w.jsx("th",{children:"ผู้เรียน"}),w.jsx("th",{children:"โซน"}),w.jsx("th",{children:"โหมด"}),w.jsx("th",{children:"ผลลัพธ์"}),w.jsx("th",{children:"คะแนน"}),w.jsx("th",{children:"เงื่อนไข"}),w.jsx("th",{children:"ลำดับ"})]})}),w.jsx("tbody",{children:r.slice(0,20).map(x=>w.jsxs("tr",{children:[w.jsx("td",{children:new Date(x.timestamp).toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"})}),w.jsx("td",{children:x.playerName}),w.jsx("td",{children:x.zoneName}),w.jsx("td",{children:x.mode==="solo"?"เดี่ยว":x.mode==="coop"?`Co-op (${x.teamSize})`:`แข่งขัน (${x.teamSize})`}),w.jsx("td",{children:w.jsx("span",{className:x.passed?"pill-pass":"pill-retry",children:x.passed?"ผ่าน":"ลองใหม่"})}),w.jsx("td",{children:w.jsx("b",{children:x.score})}),w.jsxs("td",{children:[x.conditionAccuracy,"%"]}),w.jsxs("td",{children:[x.orderAccuracy,"%"]})]},x.id))})]})})]})]})}function RT({zone:s,levelNumber:e,mode:t,score:r,stars:o,collectedCount:l,totalCollectibles:u,mistakeCount:d,reflectionChoice:f,competitiveBoard:p,onAnswerReflection:m,onReplay:y,onNextLevel:g,onCloseToExplore:x}){const M=f!==null,A=f===s.reflection.correctIndex,S=e+1;ut.useEffect(()=>{const L=C=>{C.code==="Enter"&&(C.preventDefault(),g())};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[g]);const _=p?[...p].sort((L,C)=>C.score!==L.score?C.score-L.score:L.durationSeconds-C.durationSeconds):[];return w.jsx("div",{className:"modal-backdrop",children:w.jsxs("div",{className:"modal-card modal-result",children:[w.jsxs("div",{className:"result-banner banner-win",children:[w.jsx("div",{className:"level-up-pill",children:e>=5?`🔥 ผ่านด่าน ${e} • ปลดล็อกด่านต่อเนื่อง ${S}!`:`🎉 ผ่านด่าน ${e} • ปลดล็อกด่าน ${S}!`}),w.jsx("div",{className:"result-stars",children:[1,2,3].map(L=>w.jsx($f,{size:34,fill:L<=o?"#ffd43b":"rgba(255,255,255,0.28)",color:L<=o?"#f59f00":"rgba(255,255,255,0.6)"},L))}),w.jsxs("h2",{children:["ด่านที่ ",e,": ",s.name]}),w.jsx("p",{children:e<=5?w.jsxs(w.Fragment,{children:["ได้รับเหรียญรางวัล ",s.badgeIcon," ",w.jsx("b",{children:s.badgeName})]}):w.jsxs(w.Fragment,{children:["เก่งสุดยอด! ตะลุยด่านต่อเนื่องไปได้ถึงด่าน ",S," แล้ว!"]})})]}),w.jsxs("div",{className:"result-body",children:[w.jsxs("div",{className:"score-breakdown-grid",children:[w.jsxs("div",{className:"score-tile score-tile-total",children:[w.jsx("span",{children:"คะแนนด่านนี้"}),w.jsx("strong",{children:r}),w.jsx("small",{children:"/ 100"})]}),w.jsxs("div",{className:"score-tile",children:[w.jsx("span",{children:"ดาวบนเกาะ"}),w.jsxs("strong",{children:[l,"/",u]}),w.jsx("small",{children:"เก็บครบยิ่งสนุก!"})]}),w.jsxs("div",{className:"score-tile",children:[w.jsx("span",{children:"ผิดพลาด"}),w.jsx("strong",{children:d}),w.jsx("small",{children:"ครั้ง"})]}),w.jsxs("div",{className:"score-tile",children:[w.jsx("span",{children:"รอบที่ผ่าน"}),w.jsxs("strong",{children:[s.scenarios.length,"/",s.scenarios.length]}),w.jsx("small",{children:"ครบทุกเงื่อนไข!"})]})]}),e<=5&&w.jsxs("div",{className:"reflect-box",children:[w.jsxs("h4",{children:[w.jsx(ax,{size:17})," คำถามชวนคิดก่อนลุยด่าน ",S]}),w.jsx("p",{className:"reflect-q",children:s.reflection.question}),w.jsx("div",{className:"reflect-options",children:s.reflection.options.map((L,C)=>{let T="reflect-opt";return M&&(C===s.reflection.correctIndex?T+=" opt-correct":f===C&&(T+=" opt-wrong")),w.jsx("button",{className:T,disabled:M,onClick:()=>m(C),children:L},L)})}),M&&w.jsxs("div",{className:`reflect-feedback ${A?"rf-ok":"rf-tip"}`,children:[A?"✅ ":"💡 ",s.reflection.explanation]})]}),t==="competitive"&&_.length>0&&w.jsxs("div",{className:"leaderboard-box",children:[w.jsxs("h4",{children:[w.jsx(cg,{size:17})," อันดับคะแนนด่านนี้"]}),w.jsx("div",{className:"lb-list",children:_.map((L,C)=>w.jsxs("div",{className:`lb-row ${C===0?"lb-first":""}`,children:[w.jsxs("span",{className:"lb-rank",children:["#",C+1]}),w.jsx("span",{className:"player-avatar-dot",style:{background:L.outfitColor}}),w.jsx("strong",{className:"lb-name",children:L.name}),w.jsxs("span",{className:"lb-meta",children:[L.durationSeconds," วิ"]}),w.jsxs("b",{className:"lb-score",children:[L.score," คะแนน"]})]},L.id))})]})]}),w.jsxs("div",{className:"result-footer",children:[w.jsx("button",{className:"btn btn-secondary",onClick:x,children:"วิ่งเล่นต่อ"}),w.jsxs("button",{className:"btn btn-secondary",onClick:y,children:[w.jsx(lg,{size:16})," เล่นด่าน ",e," ซ้ำ"]}),w.jsxs("button",{className:"btn btn-run btn-next-level",onClick:g,children:[S>5?`ลุยด่านต่อเนื่อง ${S} ∞`:`ไปด่าน ${S} ต่อเลย!`," ",w.jsx(og,{size:17})]})]})]})})}const Zd=["welcome","village","farm","museum","challenge"];function PT(s,e){const t=[...s];let r=e;for(let o=t.length-1;o>0;o-=1){r=(r*1664525+1013904223)%4294967296;const l=Math.floor(r/4294967296*(o+1));[t[o],t[l]]=[t[l],t[o]]}return t}function LT(s,e,t){const r=[...s.scenarios];s.id==="farm"?r.push({id:`f-clean-noegg-lv${e}`,title:"ฟาร์ม: เล้าสะอาด + ไม่มีไข่",badgeText:"✨ สะอาด • ไม่มีไข่",icon:"🐔",conditions:{coopIsDirty:!1,chickenHasEgg:!1},initialWorld:{อาหารไก่:!1,น้ำไก่:!1,เล้าสกปรก:!1,มีไข่ในรัง:!1,ไข่ที่เก็บได้:0},requiredStations:["feed_trough","water_trough"],forbiddenStations:["dirt_spot","egg_nest"],goalStationId:"farm_bell",hint:"รอบนี้เล้าสะอาดและไม่มีไข่! แค่ให้อาหารและน้ำไก่ แล้วไปกดกระดิ่ง 🔔 เลย"}):s.id==="museum"?r.push({id:`m-nocard-other-lv${e}`,title:"คุณต้น (ไม่มีบัตร + เกิด พ.ค.)",badgeText:"❌ ไม่มีบัตร • พ.ค.",icon:"💰",conditions:{hasStudentCard:!1,bornInJune:!1},initialWorld:{ผู้เข้าชม:"คุณต้น",บัตรนักเรียน:!1,"เกิด มิ.ย.":!1},requiredStations:["gate_pay"],forbiddenStations:["gate_free","doll_pedestal"],goalStationId:"museum_door",hint:"คุณต้นไม่มีบัตรนักเรียนและไม่เกิด มิ.ย. → เก็บ 80 บาท อย่างเดียวนะ!"}):s.id==="challenge"&&(r.push({id:`c-rain-clean-lv${e}`,title:"ฝนตก + ลานสะอาด + ไม่มี VIP",badgeText:"🌧️ ฝน • ✨ สะอาด",icon:"🌧️",conditions:{isRaining:!0,stageDirty:!1,hasVipStar:!1},initialWorld:{กระดิ่ง:!1,ฝนตก:!0,ลานสกปรก:!1,"มี VIP":!1},requiredStations:["fest_bell","tent_spot"],forbiddenStations:["flag_spot","sweep_spot","vip_spot"],goalStationId:"win_gate",hint:"กดกระดิ่ง + กางเต็นท์กันฝน แล้วเข้าประตูชัยได้เลย!"}),r.push({id:`c-sun-dirty-vip-lv${e}`,title:"แดดออก + ลานสกปรก + มี VIP!",badgeText:"☀️ แดด • 🍂 สกปรก • ⭐ VIP",icon:"🌟",conditions:{isRaining:!1,stageDirty:!0,hasVipStar:!0},initialWorld:{กระดิ่ง:!1,ฝนตก:!1,ลานสกปรก:!0,"มี VIP":!0},requiredStations:["fest_bell","flag_spot","sweep_spot","vip_spot"],forbiddenStations:["tent_spot"],goalStationId:"win_gate",hint:"กดกระดิ่ง + เชิญธง + กวาดลาน + ให้เข็มกลัด VIP → เข้าประตูชัย!"}));const o=PT(r,e*97+13),l=[];for(let u=0;u<t;u+=1){const d=o[u%o.length];l.push({...d,id:`${d.id}-e${e}-${u}`,title:`รอบ ${u+1}/${t}: ${d.title.replace(/^รอบ \d+\/\d+:\s*/,"").replace(/^ผู้เข้าชม \d+\/\d+:\s*/,"")}`})}return l}const NT={welcome:"บททดสอบหีบปริศนา",village:"สภาพอากาศแปรปรวน",farm:"ฟาร์มไก่วุ่นวาย",museum:"พิพิธภัณฑ์วันพิเศษ",challenge:"เทศกาลสุดท้าทาย"};function oc(s){const e=Math.max(1,Math.floor(s));if(e<=5){const u=Zd[e-1];return Xf[u]}const t=Zd[(e-1)%Zd.length],r=Xf[t],o=Math.min(4,2+Math.floor((e-4)/2)),l=LT(r,e,o);return{...r,order:e,name:`${NT[t]}`,difficulty:"challenge",difficultyLabel:`ท้าทาย+ (Lv.${e})`,missionBanner:`ด่านต่อเนื่อง ${e} • ผ่านให้ครบ ${o} รอบ!`,scenarios:l}}class IT{constructor(){Gs(this,"ctx",null);Gs(this,"enabled",!0)}ensureContext(){if(!this.enabled||typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}playTone(e,t,r="sine",o=.08,l=0){const u=this.ensureContext();if(!u)return;const d=u.currentTime+l,f=u.createOscillator(),p=u.createGain();f.type=r,f.frequency.setValueAtTime(e,d),p.gain.setValueAtTime(.001,d),p.gain.exponentialRampToValueAtTime(o,d+.015),p.gain.exponentialRampToValueAtTime(.001,d+t),f.connect(p),p.connect(u.destination),f.start(d),f.stop(d+t+.02)}click(){this.playTone(540,.08,"triangle",.06)}addBlock(){this.playTone(480,.09,"triangle",.07),this.playTone(660,.11,"sine",.06,.04)}removeBlock(){this.playTone(340,.09,"triangle",.05),this.playTone(260,.1,"sine",.04,.04)}step(){this.playTone(420,.07,"sine",.05)}condTrue(){this.playTone(620,.12,"triangle",.07),this.playTone(830,.16,"sine",.07,.06)}condFalse(){this.playTone(390,.12,"sine",.06),this.playTone(330,.14,"sine",.05,.06)}retry(){this.playTone(320,.16,"triangle",.06),this.playTone(280,.22,"sine",.05,.1)}success(){[523.25,659.25,783.99,1046.5].forEach((t,r)=>this.playTone(t,.24,"triangle",.08,r*.09))}}const Ri=new IT;function DT(){const[s,e]=ut.useState("game"),[t,r]=ut.useState(!1),[o,l]=ut.useState(()=>ET()),[u,d]=ut.useState(()=>TT()),[f,p]=ut.useState("solo"),[m,y]=ut.useState(1),g=ut.useMemo(()=>oc(m),[m]),[x,M]=ut.useState(0),A=g.scenarios[x]??g.scenarios[0],[S,_]=ut.useState(()=>({...oc(1).scenarios[0].initialWorld})),[L,C]=ut.useState([]),[T,j]=ut.useState([]),[U,F]=ut.useState("none"),[D,N]=ut.useState(null),[E,B]=ut.useState(null),[re,Q]=ut.useState(0),[fe,ne]=ut.useState(0),[Z,J]=ut.useState({kind:"info",text:"เริ่มด่าน 1! กด W/A/S/D หรือลูกศร ↑←↓→ เพื่อเดิน, Space กระโดด, E โต้ตอบ"}),[V,pe]=ut.useState([]),[ue,z]=ut.useState(!1),[ce,He]=ut.useState(null),[ie,ve]=ut.useState({score:0,stars:0}),[Pe,Se]=ut.useState(!1),[Fe,Xe]=ut.useState(!1),[Ze,St]=ut.useState(""),[se,Me]=ut.useState(null),O=ut.useRef(null),Qe=ut.useRef(Date.now()),Ee=ut.useRef(null),We=ut.useRef({x:0,z:0,jumpQueued:!1,sprint:!1}),Ie=ut.useCallback((Y,Ue=1100)=>{B(Y),Ee.current!==null&&window.clearTimeout(Ee.current),Ee.current=window.setTimeout(()=>{B(null),Ee.current=null},Ue)},[]),ht=Y=>{l(Y),wT(Y)},qe=()=>{const Y=!t;r(Y),Ri.enabled=!Y},I=ut.useCallback(Y=>{var Ue;Me(Y),(Ue=O.current)==null||Ue.publish(Y)},[]),P=ut.useCallback(Y=>{var Ye;(Ye=O.current)==null||Ye.close();const Ue=new ST(Y);Ue.subscribe(Te=>{Me(H=>{if(!H||Te.revision>H.revision){if(Te.status==="playing"&&(H==null?void 0:H.status)==="lobby"){const Oe=Math.max(1,Vr.findIndex(he=>he.id===Te.zoneId)+1);y(Oe),p(Te.mode),e("game")}return Te}return H})}),O.current=Ue},[]);ut.useEffect(()=>()=>{var Y;(Y=O.current)==null||Y.close(),Ee.current!==null&&window.clearTimeout(Ee.current)},[]);const K=ut.useCallback((Y,Ue=f)=>{const Ye=Math.max(1,Y),Te=oc(Ye);p(Ue),y(Ye),M(0),_({...Te.scenarios[0].initialWorld}),C([]),j([]),F("none"),N(null),pe([]),z(!1),He(null),Se(!1),ne(H=>H+1),Qe.current=Date.now(),J({kind:"info",text:`${Te.badgeIcon} ด่าน ${Ye}: ${Te.name} — ${Te.scenarios[0].title}`}),e("game"),Ri.click()},[f]),ge=ut.useCallback((Y,Ue="solo")=>{const Ye=Math.max(1,Vr.findIndex(Te=>Te.id===Y)+1);K(Ye,Ue)},[K]),xe=ut.useCallback((Y,Ue)=>{const Te=oc(Y).scenarios[Ue];Te&&(M(Ue),_({...Te.initialWorld}),C([]),F("none"),ne(H=>H+1),Se(!1),J({kind:"info",text:`${Te.icon} ${Te.title} — ลองสังเกตแล้วลงมือได้เลย!`}))},[]),_e=ut.useCallback(Y=>{j(Ue=>Ue.includes(Y)?Ue:(Ri.condTrue(),Ie("happy",650),J({kind:"good",text:`⭐ เก็บดาวทองได้แล้ว! (${Ue.length+1}/${g.collectibles.length})`}),[...Ue,Y]))},[g.collectibles.length,Ie]),tt=ut.useCallback((Y,Ue)=>{const Ye=Math.max(5,Math.round((Date.now()-Qe.current)/1e3)),Te=Math.min(35,Y.length*8),H=Math.round(Ue/Math.max(1,g.collectibles.length)*15),Oe=Math.max(55,Math.min(100,85-Te+H)),he=Oe>=90?3:Oe>=75?2:1,ye=Math.max(50,100-Y.length*15);ve({score:Oe,stars:he}),Q(me=>me+1),Ie("celebrate",2400),Ri.success();const je=[g.badgeId];f==="coop"&&je.push("coop_star"),Ue>=g.collectibles.length&&je.push("star_collector");const ee=AT(u,{id:`run-${Date.now()}`,timestamp:Date.now(),playerName:o.name,zoneId:g.id,zoneName:`ด่าน ${m}: ${g.name}`,mode:f,passed:!0,score:Oe,stars:he,conditionAccuracy:ye,orderAccuracy:100,attempts:1,durationSeconds:Ye,mistakes:Y,teamSize:se?se.players.length:1},je,m);d(ee),se&&f==="competitive"&&I({...se,revision:se.revision+1,status:"finished",players:se.players.map(me=>me.id===o.id?{...me,submitted:!0,passed:!0,correctness:ye,score:Oe,durationSeconds:Ye,mood:"celebrate"}:me.isSimulated?yT(me,Ye):me)}),z(!0)},[g,m,f,u,o.id,o.name,se,I,Ie]),Ge=ut.useCallback(()=>{var Ye;if(s!=="game"||ue||!D)return;const Y=D,Ue=Te=>{pe(H=>[...H,Te]),Ri.retry(),Ie("sad",900),J({kind:"warn",text:Te})};if(Y.id===A.goalStationId){const Te=A.requiredStations.filter(H=>!L.includes(H));if(Te.length>0){const H=((Ye=g.stations.find(Oe=>Oe.id===Te[0]))==null?void 0:Ye.label)??Te[0];Ue(`ยังขาด "${H}"! ลองสังเกตเงื่อนไขของรอบนี้อีกนิดนะ`);return}if(g.id==="welcome"&&_(H=>({...H,เปิดแล้ว:!0})),Q(H=>H+1),Ie("celebrate",1300),Ri.success(),x<g.scenarios.length-1){const H=x+1;J({kind:"good",text:`🎉 ผ่านรอบนี้แล้ว! เตรียมลุยรอบ ${H+1}/${g.scenarios.length}...`}),window.setTimeout(()=>xe(m,H),1050)}else window.setTimeout(()=>tt(V,T.length),600);return}if(A.forbiddenStations.includes(Y.id)){let Te=`ลองดูเงื่อนไขอีกครั้งนะ! รอบนี้ยังไม่ควรใช้ "${Y.label}"`;Y.id==="unlock_btn"&&(Te="🔓 หีบสมบัติไม่ได้ล็อคอยู่แล้วนะ! เดินไปเปิดหีบได้เลย"),Y.id==="umbrella_stand"&&(Te="☀️ วันนี้แดดออกสดใส ไม่ต้องกางร่มนะ ลองหยิบหมวกกันแดด!"),Y.id==="cap_stand"&&(Te="🌧️ ฝนกำลังตกอยู่! ต้องหยิบร่มกันฝนนะ!"),Y.id==="dirt_spot"&&(Te="✨ เล้าไก่สะอาดดีอยู่แล้ว ไม่ต้องกวาดซ้ำนะ!"),Y.id==="egg_nest"&&(Te="รังไข่ว่างเปล่า ไม่มีไข่ให้เก็บในรอบนี้นะ!"),Y.id==="gate_free"&&(Te="❌ ผู้เข้าชมไม่มีบัตรนักเรียน ต้องเก็บค่าเข้า 80 บาท!"),Y.id==="gate_pay"&&(Te="🪪 ผู้เข้าชมมีบัตรนักเรียน ให้เข้าชมฟรีได้เลย!"),Y.id==="doll_pedestal"&&(Te="🎂 ผู้เข้าชมไม่ได้เกิดเดือนมิถุนายน ยังไม่ได้รับตุ๊กตานะ!"),Y.id==="tent_spot"&&(Te="☀️ แดดออกแล้ว ไม่ต้องกางเต็นท์ เชิญธงเทศกาลเลย!"),Y.id==="flag_spot"&&(Te="🌧️ ฝนตกอยู่ กางเต็นท์กันฝนก่อนนะ!"),Y.id==="sweep_spot"&&(Te="✨ ลานกิจกรรมสะอาดแล้ว ไม่ต้องกวาดนะ!"),Y.id==="vip_spot"&&(Te="รอบนี้ไม่มีเหรียญดาว VIP นะ!"),Ue(Te);return}if(L.includes(Y.id)){J({kind:"info",text:`✅ ทำ "${Y.label}" เรียบร้อยแล้ว!`});return}C(Te=>[...Te,Y.id]),Ri.condTrue(),Ie("happy",850),Y.id==="unlock_btn"?(_(Te=>({...Te,หีบสมบัติ:"ปลดล็อคแล้ว"})),J({kind:"good",text:"🔑 ปลดล็อคหีบสมบัติแล้ว! วิ่งไปเปิดหีบเลย!"})):Y.id==="umbrella_stand"?(F("umbrella"),_(Te=>({...Te,อุปกรณ์:"กางร่มกันฝน"})),J({kind:"good",text:"☂️ กางร่มแล้ว! วิ่งไปที่ป้ายหมู่บ้านได้เลย"})):Y.id==="cap_stand"?(F("cap"),_(Te=>({...Te,อุปกรณ์:"สวมหมวกกันแดด"})),J({kind:"good",text:"🧢 สวมหมวกกันแดดแล้ว! วิ่งไปที่ป้ายหมู่บ้านได้เลย"})):Y.id==="feed_trough"?(_(Te=>({...Te,อาหารไก่:!0})),J({kind:"good",text:"🌾 ให้อาหารไก่แล้ว! (ทำทุกครั้ง)"})):Y.id==="water_trough"?(_(Te=>({...Te,น้ำไก่:!0})),J({kind:"good",text:"💧 เติมน้ำไก่แล้ว! (ทำทุกครั้ง)"})):Y.id==="dirt_spot"?(_(Te=>({...Te,เล้าสกปรก:!1})),J({kind:"good",text:"🧹 กวาดทำความสะอาดเล้าไก่เอี่ยมอ่อง!"})):Y.id==="egg_nest"?(_(Te=>({...Te,มีไข่ในรัง:!1,ไข่ที่เก็บได้:1})),J({kind:"good",text:"🥚 เก็บไข่และนับได้ 1 ฟอง!"})):Y.id==="gate_free"?(_(Te=>({...Te,ค่าเข้า:"ฟรี (0฿)"})),J({kind:"good",text:"🎟️ ตรวจบัตรผ่าน! ให้เข้าชมฟรี!"})):Y.id==="gate_pay"?(_(Te=>({...Te,ค่าเข้า:"80 บาท"})),J({kind:"good",text:"💰 เก็บค่าเข้าชม 80 บาท เรียบร้อย!"})):Y.id==="doll_pedestal"?(_(Te=>({...Te,ได้รับตุ๊กตา:!0})),J({kind:"good",text:"🧸 มอบตุ๊กตานักวิทยาศาสตร์ให้ผู้ที่เกิดเดือน มิ.ย.!"})):Y.id==="fest_bell"?(_(Te=>({...Te,กระดิ่ง:!0})),J({kind:"good",text:"🔔 กดกระดิ่งเปิดงานแล้ว!"})):Y.id==="sweep_spot"?(_(Te=>({...Te,ลานสกปรก:!1})),J({kind:"good",text:"🧹 กวาดลานใบไม้เรียบร้อย!"})):J({kind:"good",text:`✅ ${Y.label} เรียบร้อย!`})},[s,ue,D,A,L,g,m,x,V,T.length,xe,tt,Ie]),Ke=(Y,Ue)=>{const Ye=ig(o,Y,Ue);P(Ye.code),I(Ye),Ri.click()},yt=Y=>{const Ue=Y.toUpperCase(),Ye=ig(o,"coop","challenge");P(Ue),I({...Ye,code:Ue,players:[{...Ye.players[0],isHost:!1,isReady:!1}],suggestions:[sc("system","ระบบห้อง",`เข้าร่วมห้อง ${Ue} แล้ว (Local BroadcastChannel)`)]})},Ce=()=>{if(!se||se.players.length>=4)return;const Y=_T(se.players);I(xT(se,`add-${Y.id}`,Ue=>({...Ue,players:[...Ue.players,Y],suggestions:[...Ue.suggestions,sc(Y.id,Y.name,Y.suggestion??"พร้อมเล่นแล้ว!")]})))},Je=()=>{if(!se||!Ze.trim())return;const Y=Ze.trim();St("");const Ue=se.players.find(Te=>Te.isSimulated),Ye=[...se.suggestions,sc(o.id,o.name,Y)];Ue&&Ye.push(sc(Ue.id,Ue.name,Ue.suggestion??"ลองดูป้ายเงื่อนไขนะ!")),I({...se,revision:se.revision+1,suggestions:Ye.slice(-14)})},mt=ut.useMemo(()=>se&&f!=="solo"?se.players.filter(Y=>Y.id!==o.id):[],[se,f,o.id]),ot=(Y,Ue)=>{We.current.x=Y,We.current.z=Ue};return w.jsxs("div",{className:"roblox-root",children:[w.jsx("div",{className:"roblox-stage",children:w.jsx(ov,{fallbackTitle:"ไม่สามารถแสดงฉาก 3D ได้",children:w.jsx(sv,{zone:g,profile:o,scenario:A,worldState:S,completedStations:L,collectedStars:T,equippedItem:U,moodOverride:E,celebrateBurstKey:re,teammates:mt,virtualInputRef:We,onNearStationChange:N,onCollectStar:_e,onInteractRequest:Ge,spawnResetKey:fe})})}),s==="game"&&w.jsxs(w.Fragment,{children:[w.jsxs("div",{className:"hud-tl",children:[w.jsxs("div",{className:"hud-brand-row",children:[w.jsx("span",{className:"hud-level-pill",children:m>5?`ด่าน ${m} ∞`:`ด่านที่ ${m}`}),w.jsxs("span",{className:"hud-zone-badge",style:{background:g.color},children:[g.badgeIcon," ",g.name]}),w.jsx("span",{className:"hud-round-pill",children:A.badgeText}),f!=="solo"&&w.jsxs("span",{className:"hud-mode-pill",children:[f==="coop"?"🤝 Co-op":"⚔️ Competitive"," (จำลอง)"]})]}),w.jsxs("div",{className:"hud-mission-card",children:[w.jsx("strong",{children:A.title}),w.jsx("small",{children:g.missionBanner}),w.jsxs("div",{className:"hud-progress-dots",children:[g.scenarios.map((Y,Ue)=>w.jsx("span",{className:`dot-step ${Ue<x?"done":Ue===x?"now":""}`},Y.id)),w.jsxs("span",{className:"hud-star-mini",children:["⭐ ",T.length,"/",g.collectibles.length]})]})]}),Pe&&w.jsxs("div",{className:"hud-hint-bubble",children:["💡 ",A.hint]})]}),w.jsxs("div",{className:"hud-tr",children:[w.jsxs("div",{className:"hud-score-pill",children:[w.jsx($f,{size:15,fill:"#ffd43b",color:"#d4930f"}),w.jsx("b",{children:u.totalStars}),w.jsx(cg,{size:14}),w.jsxs("span",{children:["สูงสุด ด.",u.highestUnlockedLevel]})]}),w.jsx("button",{className:"hud-icon-btn",onClick:()=>Se(Y=>!Y),title:"คำใบ้",children:w.jsx(dx,{size:18})}),w.jsx("button",{className:"hud-icon-btn",onClick:()=>e("map"),title:"แผนที่ด่าน (โหมดครูปลดล็อกได้)",children:w.jsx(px,{size:18})}),w.jsx("button",{className:"hud-icon-btn",onClick:()=>e("characters"),title:"แต่งตัว BYTE",children:w.jsx(Mx,{size:18})}),w.jsx("button",{className:"hud-icon-btn",onClick:()=>e("lobby"),title:"Multiplayer",children:w.jsx(mc,{size:18})}),w.jsx("button",{className:"hud-icon-btn",onClick:()=>e("teacher"),title:"แดชบอร์ดครู",children:w.jsx(ux,{size:18})}),w.jsx("button",{className:"hud-icon-btn",onClick:qe,title:t?"เปิดเสียง":"ปิดเสียง",children:t?w.jsx(wx,{size:18}):w.jsx(Ex,{size:18})})]}),w.jsxs("div",{className:"hud-zone-switcher",children:[Vr.map(Y=>{const Ue=Y.order<=u.highestUnlockedLevel,Ye=m===Y.order;return w.jsxs("button",{className:`zone-chip-btn ${Ye?"active":""} ${Ue?"":"locked"}`,style:Ye?{background:Y.color,borderColor:Y.color}:void 0,onClick:()=>{if(!Ue){Ri.retry(),J({kind:"warn",text:`🔒 ผ่านด่าน ${Y.order-1} ก่อนเพื่อปลดล็อกด่าน ${Y.order} (${Y.name}) นะ!`});return}K(Y.order,f)},children:[Ue?Y.badgeIcon:w.jsx(Kd,{size:12}),w.jsxs("span",{children:["ด่าน ",Y.order]})]},Y.id)}),u.highestUnlockedLevel>=6&&w.jsxs("button",{className:`zone-chip-btn ${m>=6?"active":""}`,style:m>=6?{background:"#e07a16",borderColor:"#e07a16"}:void 0,onClick:()=>K(Math.max(6,u.highestUnlockedLevel),f),children:["🔥 ",w.jsxs("span",{children:["ด่าน ",Math.max(6,u.highestUnlockedLevel)," ∞"]})]})]}),w.jsxs("div",{className:"hud-bottom-center",children:[D&&!ue&&w.jsxs("button",{className:"roblox-prompt-btn",onClick:Ge,children:[w.jsx("span",{className:"prompt-key",children:"E"}),w.jsx("span",{className:"prompt-icon",children:D.icon}),w.jsx("strong",{children:D.shortLabel})]}),w.jsxs("div",{className:`hud-toast toast-${Z.kind}`,"aria-live":"polite",children:[w.jsx(xx,{size:15})," ",Z.text]}),w.jsxs("div",{className:"hud-key-legend",children:[w.jsxs("span",{children:[w.jsx("kbd",{children:"WASD"})," / ",w.jsx("kbd",{children:"↑←↓→"})," เดิน"]}),w.jsxs("span",{children:[w.jsx("kbd",{children:"Shift"})," วิ่ง"]}),w.jsxs("span",{children:[w.jsx("kbd",{children:"Space"})," กระโดด"]}),w.jsxs("span",{children:[w.jsx("kbd",{children:"E"})," โต้ตอบ"]}),w.jsx("span",{children:"ลากเมาส์หมุนกล้อง"})]})]}),w.jsx("div",{className:"hud-touch-left","aria-label":"ปุ่มควบคุมการเดิน",children:w.jsxs("div",{className:"touch-pad",children:[w.jsx("button",{onPointerDown:()=>ot(0,-1),onPointerUp:()=>ot(0,0),onPointerLeave:()=>ot(0,0),"aria-label":"เดินหน้า",children:w.jsx(sx,{size:20})}),w.jsxs("div",{className:"touch-mid-row",children:[w.jsx("button",{onPointerDown:()=>ot(-1,0),onPointerUp:()=>ot(0,0),onPointerLeave:()=>ot(0,0),"aria-label":"ซ้าย",children:w.jsx(Ma,{size:20})}),w.jsx("button",{onPointerDown:()=>ot(0,1),onPointerUp:()=>ot(0,0),onPointerLeave:()=>ot(0,0),"aria-label":"ถอยหลัง",children:w.jsx(rx,{size:20})}),w.jsx("button",{onPointerDown:()=>ot(1,0),onPointerUp:()=>ot(0,0),onPointerLeave:()=>ot(0,0),"aria-label":"ขวา",children:w.jsx(og,{size:20})})]})]})}),w.jsxs("div",{className:"hud-touch-right",children:[se&&f!=="solo"&&w.jsx("button",{className:"hud-round-action",onClick:()=>Xe(Y=>!Y),title:"แชททีม",children:w.jsx(mx,{size:20})}),w.jsxs("button",{className:"hud-round-action jump-btn",onPointerDown:()=>{We.current.jumpQueued=!0},"aria-label":"กระโดด",children:[w.jsx(Tx,{size:20}),w.jsx("span",{children:"โดด"})]})]}),se&&f!=="solo"&&Fe&&w.jsxs("div",{className:"hud-chat-box",children:[w.jsxs("div",{className:"hud-chat-head",children:[w.jsxs("strong",{children:["ห้อง ",se.code]}),w.jsxs("span",{children:[se.players.length," คน (จำลอง)"]})]}),w.jsx("div",{className:"hud-chat-log",children:se.suggestions.slice(-5).map(Y=>w.jsxs("div",{children:[w.jsxs("b",{children:[Y.senderName,":"]})," ",Y.text]},Y.id))}),w.jsxs("div",{className:"chat-input-row",children:[w.jsx("input",{className:"text-input",value:Ze,onChange:Y=>St(Y.target.value),onKeyDown:Y=>Y.key==="Enter"&&Je(),placeholder:"พิมพ์คุยกับเพื่อน..."}),w.jsx("button",{className:"btn btn-run btn-sm",onClick:Je,children:w.jsx(gx,{size:14})})]})]})]}),s==="characters"&&w.jsx(hT,{profile:o,onUpdate:ht,onBack:()=>e("game"),onConfirm:()=>e("game")}),s==="map"&&w.jsx("div",{className:"overlay-page",children:w.jsx(pT,{progress:u,onSelectZone:Y=>ge(Y,"solo"),onBack:()=>e("game")})}),s==="lobby"&&w.jsx("div",{className:"overlay-page",children:w.jsx(MT,{profile:o,room:se,onCreateRoom:Ke,onJoinRoom:yt,onLeaveRoom:()=>{var Y;(Y=O.current)==null||Y.close(),O.current=null,Me(null),p("solo")},onToggleReady:()=>se&&I({...se,revision:se.revision+1,players:se.players.map(Y=>Y.id===o.id?{...Y,isReady:!Y.isReady}:Y)}),onAddSimulatedPlayer:Ce,onRemovePlayer:Y=>se&&I({...se,revision:se.revision+1,players:se.players.filter(Ue=>Ue.id!==Y)}),onChangeRoomZone:Y=>se&&I({...se,revision:se.revision+1,zoneId:Y}),onChangeRoomMode:Y=>se&&I({...se,revision:se.revision+1,mode:Y}),onStartGame:()=>{se&&(I({...se,revision:se.revision+1,status:"playing",startedAt:Date.now()}),ge(se.zoneId,se.mode))},onBack:()=>e("game")})}),s==="teacher"&&w.jsx("div",{className:"overlay-page",children:w.jsx(bT,{progress:u,onReset:d,onBack:()=>e("game")})}),ue&&w.jsx(RT,{zone:g,levelNumber:m,mode:f,score:ie.score,stars:ie.stars,collectedCount:T.length,totalCollectibles:g.collectibles.length,mistakeCount:V.length,reflectionChoice:ce,competitiveBoard:se==null?void 0:se.players,onAnswerReflection:Y=>{He(Y),Y===g.reflection.correctIndex?Ri.condTrue():Ri.condFalse()},onReplay:()=>K(m,f),onNextLevel:()=>K(m+1,f),onCloseToExplore:()=>z(!1)})]})}ex.createRoot(document.getElementById("root")).render(w.jsx(q_.StrictMode,{children:w.jsx(DT,{})}));
