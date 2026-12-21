(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var ph={exports:{}},ul={};var u_;function uE(){if(u_)return ul;u_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:f}}return ul.Fragment=t,ul.jsx=i,ul.jsxs=i,ul}var c_;function cE(){return c_||(c_=1,ph.exports=uE()),ph.exports}var ge=cE(),mh={exports:{}},ct={};var f_;function fE(){if(f_)return ct;f_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(D){return D===null||typeof D!="object"?null:(D=E&&D[E]||D["@@iterator"],typeof D=="function"?D:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function w(D,X,pe){this.props=D,this.context=X,this.refs=x,this.updater=pe||C}w.prototype.isReactComponent={},w.prototype.setState=function(D,X){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,X,"setState")},w.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function O(){}O.prototype=w.prototype;function U(D,X,pe){this.props=D,this.context=X,this.refs=x,this.updater=pe||C}var z=U.prototype=new O;z.constructor=U,M(z,w.prototype),z.isPureReactComponent=!0;var P=Array.isArray;function y(){}var N={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function H(D,X,pe){var ye=pe.ref;return{$$typeof:o,type:D,key:X,ref:ye!==void 0?ye:null,props:pe}}function Z(D,X){return H(D.type,X,D.props)}function ie(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function de(D){var X={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(pe){return X[pe]})}var F=/\/+/g;function se(D,X){return typeof D=="object"&&D!==null&&D.key!=null?de(""+D.key):X.toString(36)}function q(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(y,y):(D.status="pending",D.then(function(X){D.status==="pending"&&(D.status="fulfilled",D.value=X)},function(X){D.status==="pending"&&(D.status="rejected",D.reason=X)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function W(D,X,pe,ye,Se){var Ie=typeof D;(Ie==="undefined"||Ie==="boolean")&&(D=null);var et=!1;if(D===null)et=!0;else switch(Ie){case"bigint":case"string":case"number":et=!0;break;case"object":switch(D.$$typeof){case o:case t:et=!0;break;case _:return et=D._init,W(et(D._payload),X,pe,ye,Se)}}if(et)return Se=Se(D),et=ye===""?"."+se(D,0):ye,P(Se)?(pe="",et!=null&&(pe=et.replace(F,"$&/")+"/"),W(Se,X,pe,"",function(Et){return Et})):Se!=null&&(ie(Se)&&(Se=Z(Se,pe+(Se.key==null||D&&D.key===Se.key?"":(""+Se.key).replace(F,"$&/")+"/")+et)),X.push(Se)),1;et=0;var Te=ye===""?".":ye+":";if(P(D))for(var ke=0;ke<D.length;ke++)ye=D[ke],Ie=Te+se(ye,ke),et+=W(ye,X,pe,Ie,Se);else if(ke=T(D),typeof ke=="function")for(D=ke.call(D),ke=0;!(ye=D.next()).done;)ye=ye.value,Ie=Te+se(ye,ke++),et+=W(ye,X,pe,Ie,Se);else if(Ie==="object"){if(typeof D.then=="function")return W(q(D),X,pe,ye,Se);throw X=String(D),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.")}return et}function le(D,X,pe){if(D==null)return D;var ye=[],Se=0;return W(D,ye,"","",function(Ie){return X.call(pe,Ie,Se++)}),ye}function k(D){if(D._status===-1){var X=D._result,pe=X();pe.then(function(ye){(D._status===0||D._status===-1)&&(D._status=1,D._result=ye,pe.status===void 0&&(pe.status="fulfilled",pe.value=ye))},function(ye){(D._status===0||D._status===-1)&&(D._status=2,D._result=ye,pe.status===void 0&&(pe.status="rejected",pe.reason=ye))}),D._status===-1&&(D._status=0,D._result=pe)}if(D._status===1)return D._result.default;throw D._result}var j=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var X=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(X))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function ue(D){var X=N.T,pe={};pe.types=X!==null?X.types:null,N.T=pe;try{var ye=D(),Se=N.S;Se!==null&&Se(pe,ye),typeof ye=="object"&&ye!==null&&typeof ye.then=="function"&&ye.then(y,j)}catch(Ie){j(Ie)}finally{X!==null&&pe.types!==null&&(X.types=pe.types),N.T=X}}function Ce(D){var X=N.T;if(X!==null){var pe=X.types;pe===null?X.types=[D]:pe.indexOf(D)===-1&&pe.push(D)}else ue(Ce.bind(null,D))}var Fe={map:le,forEach:function(D,X,pe){le(D,function(){X.apply(this,arguments)},pe)},count:function(D){var X=0;return le(D,function(){X++}),X},toArray:function(D){return le(D,function(X){return X})||[]},only:function(D){if(!ie(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return ct.Activity=v,ct.Children=Fe,ct.Component=w,ct.Fragment=i,ct.Profiler=l,ct.PureComponent=U,ct.StrictMode=r,ct.Suspense=m,ct.ViewTransition=S,ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,ct.__COMPILER_RUNTIME={__proto__:null,c:function(D){return N.H.useMemoCache(D)}},ct.addTransitionType=Ce,ct.cache=function(D){return function(){return D.apply(null,arguments)}},ct.cacheSignal=function(){return null},ct.cloneElement=function(D,X,pe){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ye=M({},D.props),Se=D.key;if(X!=null)for(Ie in X.key!==void 0&&(Se=""+X.key),X)!$.call(X,Ie)||Ie==="key"||Ie==="__self"||Ie==="__source"||Ie==="ref"&&X.ref===void 0||(ye[Ie]=X[Ie]);var Ie=arguments.length-2;if(Ie===1)ye.children=pe;else if(1<Ie){for(var et=Array(Ie),Te=0;Te<Ie;Te++)et[Te]=arguments[Te+2];ye.children=et}return H(D.type,Se,ye)},ct.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},ct.createElement=function(D,X,pe){var ye,Se={},Ie=null;if(X!=null)for(ye in X.key!==void 0&&(Ie=""+X.key),X)$.call(X,ye)&&ye!=="key"&&ye!=="__self"&&ye!=="__source"&&(Se[ye]=X[ye]);var et=arguments.length-2;if(et===1)Se.children=pe;else if(1<et){for(var Te=Array(et),ke=0;ke<et;ke++)Te[ke]=arguments[ke+2];Se.children=Te}if(D&&D.defaultProps)for(ye in et=D.defaultProps,et)Se[ye]===void 0&&(Se[ye]=et[ye]);return H(D,Ie,Se)},ct.createRef=function(){return{current:null}},ct.forwardRef=function(D){return{$$typeof:h,render:D}},ct.isValidElement=ie,ct.lazy=function(D){return{$$typeof:_,_payload:{_status:-1,_result:D},_init:k}},ct.memo=function(D,X){return{$$typeof:p,type:D,compare:X===void 0?null:X}},ct.startTransition=ue,ct.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},ct.use=function(D){return N.H.use(D)},ct.useActionState=function(D,X,pe){return N.H.useActionState(D,X,pe)},ct.useCallback=function(D,X){return N.H.useCallback(D,X)},ct.useContext=function(D){return N.H.useContext(D)},ct.useDebugValue=function(){},ct.useDeferredValue=function(D,X){return N.H.useDeferredValue(D,X)},ct.useEffect=function(D,X){return N.H.useEffect(D,X)},ct.useEffectEvent=function(D){return N.H.useEffectEvent(D)},ct.useId=function(){return N.H.useId()},ct.useImperativeHandle=function(D,X,pe){return N.H.useImperativeHandle(D,X,pe)},ct.useInsertionEffect=function(D,X){return N.H.useInsertionEffect(D,X)},ct.useLayoutEffect=function(D,X){return N.H.useLayoutEffect(D,X)},ct.useMemo=function(D,X){return N.H.useMemo(D,X)},ct.useOptimistic=function(D,X){return N.H.useOptimistic(D,X)},ct.useReducer=function(D,X,pe){return N.H.useReducer(D,X,pe)},ct.useRef=function(D){return N.H.useRef(D)},ct.useState=function(D){return N.H.useState(D)},ct.useSyncExternalStore=function(D,X,pe){return N.H.useSyncExternalStore(D,X,pe)},ct.useTransition=function(){return N.H.useTransition()},ct.version="19.3.1",ct}var d_;function Xp(){return d_||(d_=1,mh.exports=fE()),mh.exports}var ft=Xp(),gh={exports:{}},cl={},vh={exports:{}},_h={};var h_;function dE(){return h_||(h_=1,(function(o){function t(q,W){var le=q.length;q.push(W);e:for(;0<le;){var k=le-1>>>1,j=q[k];if(0<l(j,W))q[k]=W,q[le]=j,le=k;else break e}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var W=q[0],le=q.pop();if(le!==W){q[0]=le;e:for(var k=0,j=q.length,ue=j>>>1;k<ue;){var Ce=2*(k+1)-1,Fe=q[Ce],D=Ce+1,X=q[D];if(0>l(Fe,le))D<j&&0>l(X,Fe)?(q[k]=X,q[D]=le,k=D):(q[k]=Fe,q[Ce]=le,k=Ce);else if(D<j&&0>l(X,le))q[k]=X,q[D]=le,k=D;else break e}}return W}function l(q,W){var le=q.sortIndex-W.sortIndex;return le!==0?le:q.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],_=1,v=null,S=3,E=!1,T=!1,C=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function U(q){for(var W=i(p);W!==null;){if(W.callback===null)r(p);else if(W.startTime<=q)r(p),W.sortIndex=W.expirationTime,t(m,W);else break;W=i(p)}}function z(q){if(C=!1,U(q),!T)if(i(m)!==null)T=!0,P||(P=!0,ie());else{var W=i(p);W!==null&&se(z,W.startTime-q)}}var P=!1,y=-1,N=5,$=-1;function H(){return M?!0:!(o.unstable_now()-$<N)}function Z(){if(M=!1,P){var q=o.unstable_now();$=q;var W=!0;try{e:{T=!1,C&&(C=!1,w(y),y=-1),E=!0;var le=S;try{t:{for(U(q),v=i(m);v!==null&&!(v.expirationTime>q&&H());){var k=v.callback;if(typeof k=="function"){v.callback=null,S=v.priorityLevel;var j=k(v.expirationTime<=q);if(q=o.unstable_now(),typeof j=="function"){v.callback=j,U(q),W=!0;break t}v===i(m)&&r(m),U(q)}else r(m);v=i(m)}if(v!==null)W=!0;else{var ue=i(p);ue!==null&&se(z,ue.startTime-q),W=!1}}break e}finally{v=null,S=le,E=!1}W=void 0}}finally{W?ie():P=!1}}}var ie;if(typeof O=="function")ie=function(){O(Z)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,F=de.port2;de.port1.onmessage=Z,ie=function(){F.postMessage(null)}}else ie=function(){x(Z,0)};function se(q,W){y=x(function(){q(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var W=3;break;default:W=S}var le=S;S=W;try{return q()}finally{S=le}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,W){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var le=S;S=q;try{return W()}finally{S=le}},o.unstable_scheduleCallback=function(q,W,le){var k=o.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?k+le:k):le=k,q){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=le+j,q={id:_++,callback:W,priorityLevel:q,startTime:le,expirationTime:j,sortIndex:-1},le>k?(q.sortIndex=le,t(p,q),i(m)===null&&q===i(p)&&(C?(w(y),y=-1):C=!0,se(z,le-k))):(q.sortIndex=j,t(m,q),T||E||(T=!0,P||(P=!0,ie()))),q},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(q){var W=S;return function(){var le=S;S=W;try{return q.apply(this,arguments)}finally{S=le}}}})(_h)),_h}var p_;function hE(){return p_||(p_=1,vh.exports=dE()),vh.exports}var xh={exports:{}},zn={};var m_;function pE(){if(m_)return zn;m_=1;var o=Xp();function t(_){var v="https://react.dev/errors/"+_;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)v+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,v,S){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:_,containerInfo:v,implementation:S}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,v){if(_==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,zn.browser=function(_){return{$$typeof:f,_reason:_}},zn.createPortal=function(_,v){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return h(_,v,null,S)},zn.flushSync=function(_){var v=m.T,S=r.p;try{if(m.T=null,r.p=2,_)return _()}finally{m.T=v,r.p=S,r.d.f()}},zn.preconnect=function(_,v){typeof _=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,r.d.C(_,v))},zn.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},zn.preinit=function(_,v){if(typeof _=="string"&&v&&typeof v.as=="string"){var S=v.as,E=p(S,v.crossOrigin),T=typeof v.integrity=="string"?v.integrity:void 0,C=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;S==="style"?r.d.S(_,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:C}):S==="script"&&r.d.X(_,{crossOrigin:E,integrity:T,fetchPriority:C,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},zn.preinitModule=function(_,v){if(typeof _=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var S=p(v.as,v.crossOrigin);r.d.M(_,{crossOrigin:S,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&r.d.M(_)},zn.preload=function(_,v){if(typeof _=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var S=v.as,E=p(S,v.crossOrigin);r.d.L(_,S,{crossOrigin:E,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},zn.preloadModule=function(_,v){if(typeof _=="string")if(v){var S=p(v.as,v.crossOrigin);r.d.m(_,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:S,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else r.d.m(_)},zn.requestFormReset=function(_){r.d.r(_)},zn.unstable_batchedUpdates=function(_,v){return _(v)},zn.useFormState=function(_,v,S){return m.H.useFormState(_,v,S)},zn.useFormStatus=function(){return m.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var g_;function mE(){if(g_)return xh.exports;g_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),xh.exports=pE(),xh.exports}var v_;function gE(){if(v_)return cl;v_=1;var o=hE(),t=Xp(),i=mE();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(f(e)!==e)throw Error(r(188))}function p(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return m(u),e;if(c===s)return m(u),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=c;else{for(var g=!1,A=u.child;A;){if(A===a){g=!0,a=u,s=c;break}if(A===s){g=!0,s=u,a=c;break}A=A.sibling}if(!g){for(A=c.child;A;){if(A===a){g=!0,a=c,s=u;break}if(A===s){g=!0,s=c,a=u;break}A=A.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,s,u,c){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,s,u,c)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,s,u,c))return!0;e=e.sibling}return!1}function S(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=S(e);return a===null||C(n,e,a.child,{foundSelf:!1}),n}function C(e,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(e,n,a.child,s))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,w=null;function O(e,n,a){return e===a?!0:e===n?(x=e,!0):!1}function U(e,n,a){return e===a?(w=e,!1):e===n?(w!==null&&(x=e),!0):!1}function z(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,n,a){for(var s=0,u=e;u;u=a(u))s++;u=0;for(var c=n;c;c=a(c))u++;for(;0<s-u;)e=a(e),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var y=Object.assign,N=Symbol.for("react.element"),$=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),Z=Symbol.for("react.fragment"),ie=Symbol.for("react.strict_mode"),de=Symbol.for("react.profiler"),F=Symbol.for("react.consumer"),se=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),k=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),ue=Symbol.for("react.activity"),Ce=Symbol.for("react.legacy_hidden"),Fe=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),X=Symbol.for("react.recoverable"),pe=Symbol.iterator;function ye(e){return e===null||typeof e!="object"?null:(e=pe&&e[pe]||e["@@iterator"],typeof e=="function"?e:null)}var Se=Symbol.for("react.client.reference");function Ie(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Z:return"Fragment";case de:return"Profiler";case ie:return"StrictMode";case W:return"Suspense";case le:return"SuspenseList";case ue:return"Activity";case D:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case H:return"Portal";case se:return e.displayName||"Context";case F:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case k:return n=e.displayName||null,n!==null?n:Ie(e.type)||"Memo";case j:n=e._payload,e=e._init;try{return Ie(e(n))}catch{}}return null}var et=Array.isArray,Te=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ke=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Et={pending:!1,data:null,method:null,action:null},be=[],Ye=-1;function ut(e){return{current:e}}function vt(e){0>Ye||(e.current=be[Ye],be[Ye]=null,Ye--)}function at(e,n){Ye++,be[Ye]=e.current,e.current=n}var fn=ut(null),$t=ut(null),dn=ut(null),wn=ut(null);function Dn(e,n){switch(at(dn,n),at($t,e),at(fn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?_v(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=_v(n),e=xv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}vt(fn),at(fn,e)}function Y(){vt(fn),vt($t),vt(dn)}function Fn(e){var n=e.memoizedState;n!==null&&(Vs._currentValue=n.memoizedState,at(wn,e)),n=fn.current;var a=xv(n,e.type);n!==a&&(at($t,e),at(fn,a))}function Ht(e){$t.current===e&&(vt(fn),vt($t)),wn.current===e&&(vt(wn),Vs._currentValue=Et)}var Wt,He;function Yt(e){if(Wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",He=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+e+He}var nt=!1;function ot(e,n){if(!e||nt)return"";nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Me=function(){throw Error()};if(Object.defineProperty(Me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Me,[])}catch(Ve){var K=Ve}Reflect.construct(e,[],Me)}else{try{Me.call()}catch(Ve){K=Ve}Me=!1;try{var re=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Me=!0,new e}finally{Me&&(re!==void 0?Object.defineProperty(e.prototype,"props",re):delete e.prototype.props)}}}else{try{throw Error()}catch(Ve){K=Ve}(Me=e())&&typeof Me.catch=="function"&&Me.catch(function(){})}}catch(Ve){if(Ve&&K&&typeof Ve.stack=="string")return[Ve.stack,K.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),g=c[0],A=c[1];if(g&&A){var I=g.split(`
`),J=A.split(`
`);for(u=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(s===I.length||u===J.length)for(s=I.length-1,u=J.length-1;1<=s&&0<=u&&I[s]!==J[u];)u--;for(;1<=s&&0<=u;s--,u--)if(I[s]!==J[u]){if(s!==1||u!==1)do if(s--,u--,0>u||I[s]!==J[u]){var oe=`
`+I[s].replace(" at new "," at ");return e.displayName&&oe.includes("<anonymous>")&&(oe=oe.replace("<anonymous>",e.displayName)),oe}while(1<=s&&0<=u);break}}}finally{nt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Yt(a):""}function L(e,n){switch(e.tag){case 26:case 27:case 5:return Yt(e.type);case 16:return Yt("Lazy");case 13:return e.child!==n&&n!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return ot(e.type,!1);case 11:return ot(e.type.render,!1);case 1:return ot(e.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function b(e){try{var n="",a=null;do n+=L(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var te=Object.prototype.hasOwnProperty,Re=o.unstable_scheduleCallback,Ee=o.unstable_cancelCallback,Ue=o.unstable_shouldYield,ze=o.unstable_requestPaint,he=o.unstable_now,_e=o.unstable_getCurrentPriorityLevel,Le=o.unstable_ImmediatePriority,B=o.unstable_UserBlockingPriority,ve=o.unstable_NormalPriority,me=o.unstable_LowPriority,Oe=o.unstable_IdlePriority,we=o.log,Pe=o.unstable_setDisableYieldValue,$e=null,it=null;function Ae(e){if(typeof we=="function"&&Pe(e),it&&typeof it.setStrictMode=="function")try{it.setStrictMode($e,e)}catch{}}var Ze=Math.clz32?Math.clz32:Ot,pt=Math.log,Xe=Math.LN2;function Ot(e){return e>>>=0,e===0?32:31-(pt(e)/Xe|0)|0}var tn=256,ri=262144,Er=4194304;function Ui(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ts(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,c=e.suspendedLanes,g=e.pingedLanes;e=e.warmLanes;var A=s&134217727;return A!==0?(s=A&~c,s!==0?u=Ui(s):(g&=A,g!==0?u=Ui(g):a||(a=A&~e,a!==0&&(u=Ui(a))))):(A=s&~c,A!==0?u=Ui(A):g!==0?u=Ui(g):a||(a=s&~e,a!==0&&(u=Ui(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function za(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function go(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var s=31-Ze(a),u=1<<s;n|=e[s],a&=~u}return n}function da(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ns(){var e=Er;return Er<<=1,(Er&62914560)===0&&(Er=4194304),e}function is(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ba(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function as(e,n,a,s,u,c){var g=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,I=e.expirationTimes,J=e.hiddenUpdates;for(a=g&~a;0<a;){var oe=31-Ze(a),Me=1<<oe;A[oe]=0,I[oe]=-1;var K=J[oe];if(K!==null)for(J[oe]=null,oe=0;oe<K.length;oe++){var re=K[oe];re!==null&&(re.lane&=-536870913)}a&=~Me}s!==0&&vo(e,s,0),c!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=c&~(g&~n))}function vo(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Ze(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function _o(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-Ze(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function Fa(e,n){var a=n&-n;return a=(a&42)!==0?1:xo(a),(a&(e.suspendedLanes|n))!==0?0:a}function xo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function rs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function So(){var e=ke.p;return e!==0?e:(e=window.event,e===void 0?32:n_(e.type))}function Dl(e,n){var a=ke.p;try{return ke.p=e,n()}finally{ke.p=a}}var Li=Math.random().toString(36).slice(2),xn="__reactFiber$"+Li,Nn="__reactProps$"+Li,R="__reactContainer$"+Li,G="__reactEvents$"+Li,fe="__reactListeners$"+Li,ne="__reactHandles$"+Li,ae="__reactResources$"+Li,De="__reactMarker$"+Li,We="__reactLoad$"+Li;function Ne(e){delete e[xn],delete e[Nn],delete e[fe],delete e[ne]}function Ge(e){var n;if(n=e[xn])return n;for(var a=e.parentNode;a;){if(n=a[R]||a[xn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Iv(e);e!==null;){if(a=e[xn])return a;e=Iv(e)}return n}e=a,a=e.parentNode}return null}function Qe(e){if(e=e[xn]||e[R]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function rt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function mt(e){var n=e[ae];return n||(n=e[ae]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Be(e){e[De]=!0}function Mt(e){e[We]=void 0}var nn=new Set,Gt={};function wt(e,n){an(e,n),an(e+"Capture",n)}function an(e,n){for(Gt[e]=n,e=0;e<n.length;e++)nn.add(n[e])}var Je=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tn={},Ut={};function ha(e){return te.call(Ut,e)?!0:te.call(Tn,e)?!1:Je.test(e)?Ut[e]=!0:(Tn[e]=!0,!1)}var lt=!1;function Tr(){var e=lt;return lt=!1,e}function si(e,n,a){if(ha(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function _i(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function gt(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,s)}}function Pt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Kn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function jt(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,c=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function on(e){if(!e._valueTracker){var n=Kn(e)?"checked":"value";e._valueTracker=jt(e,n,""+e[n])}}function xi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=Kn(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}var Nl=/[\n"\\]/g;function Si(e){return e.replace(Nl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xc(e,n,a,s,u,c,g,A){e.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.type=g:e.removeAttribute("type"),n!=null?g==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Pt(n)):e.value!==""+Pt(n)&&(e.value=""+Pt(n)):g!=="submit"&&g!=="reset"||e.removeAttribute("value"),n!=null?g==="number"&&e.value==n?qc(e,Pt(e.value)):qc(e,Pt(n)):a!=null?qc(e,Pt(a)):s!=null&&e.removeAttribute("value"),u==null&&c!=null&&(e.defaultChecked=!!c),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+Pt(A):e.removeAttribute("name")}function om(e,n,a,s,u,c,g,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){on(e);return}a=a!=null?""+Pt(a):"",n=n!=null?""+Pt(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=A?e.checked:!!s,e.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.name=g),on(e)}function qc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ss(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+Pt(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function lm(e,n,a){if(n!=null&&(n=""+Pt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Pt(a):""}function um(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(et(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Pt(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),on(e)}function os(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var NS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cm(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||NS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function fm(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="",lt=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(cm(e,u,s),lt=!0)}else for(var c in n)n.hasOwnProperty(c)&&cm(e,c,n[c])}function Wc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var US=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),LS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(e){return LS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Yi(){}var Yc=null;function Zc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ls=null,us=null;function dm(e){var n=Qe(e);if(n&&(e=n.stateNode)){var a=e[Nn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Xc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Si(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[Nn]||null;if(!u)throw Error(r(90));Xc(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&xi(s)}break e;case"textarea":lm(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&ss(e,!!a.multiple,n,!1)}}}var Kc=!1;function hm(e,n,a){if(Kc)return e(n,a);Kc=!0;try{var s=e(n);return s}finally{if(Kc=!1,(ls!==null||us!==null)&&(Uu(),ls&&(n=ls,e=us,us=ls=null,dm(n),e)))for(n=0;n<e.length;n++)dm(e[n])}}function Mo(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Nn]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qc=!1;if(pa)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Qc=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Qc=!1}var Ha=null,Jc=null,Ll=null;function pm(){if(Ll)return Ll;var e,n=Jc,a=n.length,s,u="value"in Ha?Ha.value:Ha.textContent,c=u.length;for(e=0;e<a&&n[e]===u[e];e++);var g=a-e;for(s=1;s<=g&&n[a-s]===u[c-s];s++);return Ll=u.slice(e,1<s?1-s:void 0)}function Ol(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Pl(){return!0}function mm(){return!1}function Xn(e){function n(a,s,u,c,g){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Pl:mm,this.isPropagationStopped=mm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),n}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=Xn(Ga),Eo=y({},Ga,{view:0,detail:0}),OS=Xn(Eo),jc,$c,To,zl=y({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==To&&(To&&e.type==="mousemove"?(jc=e.screenX-To.screenX,$c=e.screenY-To.screenY):$c=jc=0,To=e),jc)},movementY:function(e){return"movementY"in e?e.movementY:$c}}),gm=Xn(zl),PS=y({},zl,{dataTransfer:0}),IS=Xn(PS),zS=y({},Eo,{relatedTarget:0}),ef=Xn(zS),BS=y({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),FS=Xn(BS),HS=y({},Ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),GS=Xn(HS),VS=y({},Ga,{data:0}),vm=Xn(VS),kS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},XS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function WS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=qS[e])?!!n[e]:!1}function tf(){return WS}var YS=y({},Eo,{key:function(e){if(e.key){var n=kS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ol(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?XS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(e){return e.type==="keypress"?Ol(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ol(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ZS=Xn(YS),KS=y({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_m=Xn(KS),QS=y({},Ga,{submitter:0}),JS=Xn(QS),jS=y({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),$S=Xn(jS),eM=y({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),tM=Xn(eM),nM=y({},zl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),iM=Xn(nM),aM=y({},Ga,{newState:0,oldState:0,source:0}),rM=Xn(aM),sM=[9,13,27,32],nf=pa&&"CompositionEvent"in window,bo=null;pa&&"documentMode"in document&&(bo=document.documentMode);var oM=pa&&"TextEvent"in window&&!bo,xm=pa&&(!nf||bo&&8<bo&&11>=bo),Sm=" ",Mm=!1;function ym(e,n){switch(e){case"keyup":return sM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Em(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var cs=!1;function lM(e,n){switch(e){case"compositionend":return Em(n);case"keypress":return n.which!==32?null:(Mm=!0,Sm);case"textInput":return e=n.data,e===Sm&&Mm?null:e;default:return null}}function uM(e,n){if(cs)return e==="compositionend"||!nf&&ym(e,n)?(e=pm(),Ll=Jc=Ha=null,cs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xm&&n.locale!=="ko"?null:n.data;default:return null}}var cM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!cM[e.type]:n==="textarea"}function bm(e,n,a,s){ls?us?us.push(s):us=[s]:ls=s,n=Bu(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var Ao=null,Ro=null;function fM(e){dv(e,0)}function Bl(e){var n=rt(e);if(xi(n))return e}function Am(e,n){if(e==="change")return n}var Rm=!1;if(pa){var af;if(pa){var rf="oninput"in document;if(!rf){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),rf=typeof Cm.oninput=="function"}af=rf}else af=!1;Rm=af&&(!document.documentMode||9<document.documentMode)}function wm(){Ao&&(Ao.detachEvent("onpropertychange",Dm),Ro=Ao=null)}function Dm(e){if(e.propertyName==="value"&&Bl(Ro)){var n=[];bm(n,Ro,e,Zc(e)),hm(fM,n)}}function dM(e,n,a){e==="focusin"?(wm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Dm)):e==="focusout"&&wm()}function hM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bl(Ro)}function pM(e,n){if(e==="click")return Bl(n)}function mM(e,n){if(e==="input"||e==="change")return Bl(n)}function gM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var oi=typeof Object.is=="function"?Object.is:gM;function Co(e,n){if(oi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!te.call(n,u)||!oi(e[u],n[u]))return!1}return!0}function sf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Nm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Um(e,n){var a=Nm(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Nm(a)}}function Lm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Lm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Om(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=sf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=sf(e.document)}return n}function of(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var vM=pa&&"documentMode"in document&&11>=document.documentMode,fs=null,lf=null,wo=null,uf=!1;function Pm(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uf||fs==null||fs!==sf(s)||(s=fs,"selectionStart"in s&&of(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),wo&&Co(wo,s)||(wo=s,s=Bu(lf,"onSelect"),0<s.length&&(n=new Il("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=fs)))}function br(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var ds={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionrun:br("Transition","TransitionRun"),transitionstart:br("Transition","TransitionStart"),transitioncancel:br("Transition","TransitionCancel"),transitionend:br("Transition","TransitionEnd")},cf={},Im={};pa&&(Im=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function Ar(e){if(cf[e])return cf[e];if(!ds[e])return e;var n=ds[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Im)return cf[e]=n[a];return e}var zm=Ar("animationend"),Bm=Ar("animationiteration"),Fm=Ar("animationstart"),_M=Ar("transitionrun"),xM=Ar("transitionstart"),SM=Ar("transitioncancel"),Hm=Ar("transitionend"),Gm=new Map,ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ff.push("scrollEnd");function Oi(e,n){Gm.set(e,n),wt(n,[e])}var MM=0;function ma(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Bi.identifierPrefix;var a=MM++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Vm(e){if(e==null||typeof e=="string")return e;var n=null,a=Us;if(a!==null)for(var s=0;s<a.length;s++){var u=e[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function ga(e,n){return e=Vm(e),n=Vm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Fl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Mi=[],hs=0,df=0;function Hl(){for(var e=hs,n=df=hs=0;n<e;){var a=Mi[n];Mi[n++]=null;var s=Mi[n];Mi[n++]=null;var u=Mi[n];Mi[n++]=null;var c=Mi[n];if(Mi[n++]=null,s!==null&&u!==null){var g=s.pending;g===null?u.next=u:(u.next=g.next,g.next=u),s.pending=u}c!==0&&km(a,u,c)}}function Gl(e,n,a,s){Mi[hs++]=e,Mi[hs++]=n,Mi[hs++]=a,Mi[hs++]=s,df|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function hf(e,n,a,s){return Gl(e,n,a,s),Vl(e)}function Rr(e,n){return Gl(e,null,null,n),Vl(e)}function km(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,c=e.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(e=c.stateNode,e===null||e._visibility&1||(u=!0)),e=c,c=c.return;return e.tag===3?(c=e.stateNode,u&&n!==null&&(u=31-Ze(a),e=c.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),c):null}function Vl(e){if(50<Jo)throw Jo=0,Nu=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ps={};function yM(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,n,a,s){return new yM(e,n,a,s)}function pf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function va(e,n){var a=e.alternate;return a===null?(a=Qn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Xm(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function kl(e,n,a,s,u,c){var g=0;if(s=e,typeof s=="function")pf(s)&&(g=1);else if(typeof s=="string")g=Qy(e,a,fn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(s){case ue:return e=Qn(31,a,n,u),e.elementType=ue,e.lanes=c,e;case Z:return Cr(a.children,u,c,n);case ie:g=8,u|=24;break;case de:return e=Qn(12,a,n,u|2),e.elementType=de,e.lanes=c,e;case W:return e=Qn(13,a,n,u),e.elementType=W,e.lanes=c,e;case le:return e=Qn(19,a,n,u),e.elementType=le,e.lanes=c,e;case Ce:case D:return e=u|32,e=Qn(30,a,n,e),e.elementType=D,e.lanes=c,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case se:g=10;break e;case F:g=9;break e;case q:g=11;break e;case k:g=14;break e;case j:g=16,s=null;break e}g=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=Qn(g,a,n,u),n.elementType=e,n.type=s,n.lanes=c,n}function Cr(e,n,a,s){return e=Qn(7,e,s,n),e.lanes=a,e}function mf(e,n,a){return e=Qn(6,e,null,n),e.lanes=a,e}function qm(e){var n=Qn(18,null,null,0);return n.stateNode=e,n}function gf(e,n,a){return n=Qn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Wm=new WeakMap;function yi(e,n){if(typeof e=="object"&&e!==null){var a=Wm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:b(n)},Wm.set(e,n),n)}return{value:e,source:n,stack:b(n)}}var ms=[],gs=0,Xl=null,Do=0,Ei=[],Ti=0,Va=null,Zi=1,Ki="";function _a(e,n){ms[gs++]=Do,ms[gs++]=Xl,Xl=e,Do=n}function Ym(e,n,a){Ei[Ti++]=Zi,Ei[Ti++]=Ki,Ei[Ti++]=Va,Va=e;var s=Zi;e=Ki;var u=32-Ze(s)-1;s&=~(1<<u),a+=1;var c=32-Ze(n)+u;if(30<c){var g=u-u%5;c=(s&(1<<g)-1).toString(32),s>>=g,u-=g,Zi=1<<32-Ze(n)+u|a<<u|s,Ki=c+e}else Zi=1<<c|a<<u|s,Ki=e}function ql(e){e.return!==null&&(_a(e,1),Ym(e,1,0))}function vf(e){for(;e===Xl;)Xl=ms[--gs],ms[gs]=null,Do=ms[--gs],ms[gs]=null;for(;e===Va;)Va=Ei[--Ti],Ei[Ti]=null,Ki=Ei[--Ti],Ei[Ti]=null,Zi=Ei[--Ti],Ei[Ti]=null}function Zm(e,n){Ei[Ti++]=Zi,Ei[Ti++]=Ki,Ei[Ti++]=Va,Zi=n.id,Ki=n.overflow,Va=e}var bn=null,Qt=null,yt=!1,ka=null,bi=!1,_f=Error(r(519));function Xa(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(yi(n,e)),_f}function Km(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[xn]=e,n[Nn]=s,a){case"dialog":bt("cancel",n),bt("close",n);break;case"iframe":case"object":case"embed":bt("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)bt($o[a],n);break;case"source":bt("error",n);break;case"img":case"image":case"link":bt("error",n),bt("load",n);break;case"details":bt("toggle",n);break;case"input":bt("invalid",n),om(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":bt("invalid",n);break;case"textarea":bt("invalid",n),um(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||gv(n.textContent,a)?(s.popover!=null&&(bt("beforetoggle",n),bt("toggle",n)),s.onScroll!=null&&bt("scroll",n),s.onScrollEnd!=null&&bt("scrollend",n),s.onClick!=null&&(n.onclick=Yi),n=!0):n=!1,n||Xa(e,!0)}function Wl(e){for(bn=e.return;bn;)switch(bn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:bn=bn.return}}function vs(e){if(e!==bn)return!1;if(!yt)return Wl(e),yt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Zd(e.type,e.memoizedProps)),a=!a),a&&Qt&&Xa(e),Wl(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Qt=Pv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Qt=Pv(e)}else n===27?(n=Qt,sr(e.type)?(e=ih,ih=null,Qt=e):Qt=n):Qt=bn?Ri(e.stateNode.nextSibling):null;return!0}function wr(){Qt=bn=null,yt=!1}function xf(){var e=ka;return e!==null&&($n===null?$n=e:$n.push.apply($n,e),ka=null),e}function No(e){ka===null?ka=[e]:ka.push(e)}var Sf=ut(null),Dr=null,xa=null;function qa(e,n,a){at(Sf,n._currentValue),n._currentValue=a}function Sa(e){e._currentValue=Sf.current,vt(Sf)}function Yl(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function Mf(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var c=u.dependencies;if(c!==null){var g=u.child;c=c.firstContext;e:for(;c!==null;){var A=c;c=u;for(var I=0;I<n.length;I++)if(A.context===n[I]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),Yl(c.return,a,e),s||(g=null);break e}c=A.next}}else if(u.tag===18){if(g=u.return,g===null)throw Error(r(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),Yl(g,a,e),g=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,g=u.alternate,g!==null&&(g.lanes|=a),Yl(u.return,a,e),g=u.child,g=g!==null?g.sibling:null):g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===e){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}}function Nr(e,n,a,s){e=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var g=u.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var A=u.type;oi(u.pendingProps.value,g.value)||(e!==null?e.push(A):e=[A])}}else if(u===wn.current){if(g=u.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Vs):e=[Vs])}u=u.return}return e!==null&&Mf(n,e,a,s),n.flags|=262144,e!==null}function Zl(e){for(e=e.firstContext;e!==null;){if(!oi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ur(e){Dr=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Un(e){return Qm(Dr,e)}function Kl(e,n){return Dr===null&&Ur(e),Qm(e,n)}function Qm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},xa===null){if(e===null)throw Error(r(308));xa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else xa=xa.next=n;return a}var EM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},TM=o.unstable_scheduleCallback,bM=o.unstable_NormalPriority,pn={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new EM,data:new Map,refCount:0}}function Uo(e){e.refCount--,e.refCount===0&&TM(bM,function(){e.controller.abort()})}function Jm(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var s=n[e];a.indexOf(s)===-1&&a.push(s)}}}var Lo=null;function AM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Oo=null,Ef=0,Lr=0,_s=null;function RM(e,n){if(Oo===null){var a=Oo=[];Ef=0,Lr=Fd(),_s={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Ef++,n.then(jm,jm),n}function jm(){if(--Ef===0&&(Lo=null,Oo!==null)){_s!==null&&(_s.status="fulfilled");var e=Oo;Oo=null,Lr=0,_s=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function CM(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var $m=Te.S;Te.S=function(e,n){if(q0=he(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&RM(e,n),Lo!==null)for(var a=Is;a!==null;)Jm(a,Lo),a=a.next;if(a=e.types,a!==null){for(var s=Is;s!==null;)Jm(s,a),s=s.next;if(Lr!==0){s=Lo,s===null&&(s=Lo=[]);for(var u=0;u<a.length;u++){var c=a[u];s.indexOf(c)===-1&&s.push(c)}}}$m!==null&&$m(e,n)};var Or=ut(null);function Tf(){var e=Or.current;return e!==null?e:Kt.pooledCache}function Ql(e,n){n===null?at(Or,Or.current):at(Or,n.pool)}function eg(){var e=Tf();return e===null?null:{parent:pn._currentValue,pool:e}}var xs=Error(r(460)),bf=Error(r(474)),Jl=Error(r(542)),jl={then:function(){}};function tg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ng(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Yi,Yi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,ag(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(Yi,Yi);else{if(e=Kt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,ag(e),e}throw Ir=n,xs}}function Pr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ir=a,xs):a}}var Ir=null;function ig(){if(Ir===null)throw Error(r(459));var e=Ir;return Ir=null,e}function ag(e){if(e===xs||e===Jl)throw Error(r(483))}var Ss=null,Po=0;function $l(e){var n=Po;return Po+=1,Ss===null&&(Ss=[]),ng(Ss,e,n)}function Wa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function eu(e,n){throw n.$$typeof===N?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function rg(e){function n(Q,V){if(e){var ee=Q.deletions;ee===null?(Q.deletions=[V],Q.flags|=16):ee.push(V)}}function a(Q,V){if(!e)return null;for(;V!==null;)n(Q,V),V=V.sibling;return null}function s(Q){for(var V=new Map;Q!==null;)Q.key===null?V.set(Q.index,Q):V.set(Q.key,Q),Q=Q.sibling;return V}function u(Q,V){return Q=va(Q,V),Q.index=0,Q.sibling=null,Q}function c(Q,V,ee){return Q.index=ee,e?(ee=Q.alternate,ee!==null?(ee=ee.index,ee<V?(Q.flags|=2,V):ee):(Q.flags|=134217730,V)):(Q.flags|=1048576,V)}function g(Q){return e&&Q.alternate===null&&(Q.flags|=134217730),Q}function A(Q,V,ee,xe){return V===null||V.tag!==6?(V=mf(ee,Q.mode,xe),V.return=Q,V):(V=u(V,ee),V.return=Q,V)}function I(Q,V,ee,xe){var Ke=ee.type;return Ke===Z?(Q=oe(Q,V,ee.props.children,xe,ee.key),Wa(Q,ee),Q):V!==null&&(V.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===j&&Pr(Ke)===V.type)?(V=u(V,ee.props),Wa(V,ee),V.return=Q,V):(V=kl(ee.type,ee.key,ee.props,null,Q.mode,xe),Wa(V,ee),V.return=Q,V)}function J(Q,V,ee,xe){return V===null||V.tag!==4||V.stateNode.containerInfo!==ee.containerInfo||V.stateNode.implementation!==ee.implementation?(V=gf(ee,Q.mode,xe),V.return=Q,V):(V=u(V,ee.children||[]),V.return=Q,V)}function oe(Q,V,ee,xe,Ke){return V===null||V.tag!==7?(V=Cr(ee,Q.mode,xe,Ke),V.return=Q,V):(V=u(V,ee),V.return=Q,V)}function Me(Q,V,ee){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=mf(""+V,Q.mode,ee),V.return=Q,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case $:return ee=kl(V.type,V.key,V.props,null,Q.mode,ee),Wa(ee,V),ee.return=Q,ee;case H:return V=gf(V,Q.mode,ee),V.return=Q,V;case j:return V=Pr(V),Me(Q,V,ee)}if(et(V)||ye(V))return V=Cr(V,Q.mode,ee,null),V.return=Q,V;if(typeof V.then=="function")return Me(Q,$l(V),ee);if(V.$$typeof===se)return Me(Q,Kl(Q,V),ee);eu(Q,V)}return null}function K(Q,V,ee,xe){var Ke=V!==null?V.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return Ke!==null?null:A(Q,V,""+ee,xe);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case $:return ee.key===Ke?I(Q,V,ee,xe):null;case H:return ee.key===Ke?J(Q,V,ee,xe):null;case j:return ee=Pr(ee),K(Q,V,ee,xe)}if(et(ee)||ye(ee))return Ke!==null?null:oe(Q,V,ee,xe,null);if(typeof ee.then=="function")return K(Q,V,$l(ee),xe);if(ee.$$typeof===se)return K(Q,V,Kl(Q,ee),xe);eu(Q,ee)}return null}function re(Q,V,ee,xe,Ke){if(typeof xe=="string"&&xe!==""||typeof xe=="number"||typeof xe=="bigint")return Q=Q.get(ee)||null,A(V,Q,""+xe,Ke);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case $:return Q=Q.get(xe.key===null?ee:xe.key)||null,I(V,Q,xe,Ke);case H:return Q=Q.get(xe.key===null?ee:xe.key)||null,J(V,Q,xe,Ke);case j:return xe=Pr(xe),re(Q,V,ee,xe,Ke)}if(et(xe)||ye(xe))return Q=Q.get(ee)||null,oe(V,Q,xe,Ke,null);if(typeof xe.then=="function")return re(Q,V,ee,$l(xe),Ke);if(xe.$$typeof===se)return re(Q,V,ee,Kl(V,xe),Ke);eu(V,xe)}return null}function Ve(Q,V,ee,xe){for(var Ke=null,Rt=null,tt=V,st=V=0,vn=null;tt!==null&&st<ee.length;st++){tt.index>st?(vn=tt,tt=null):vn=tt.sibling;var Lt=K(Q,tt,ee[st],xe);if(Lt===null){tt===null&&(tt=vn);break}e&&tt&&Lt.alternate===null&&n(Q,tt),V=c(Lt,V,st),Rt===null?Ke=Lt:Rt.sibling=Lt,Rt=Lt,tt=vn}if(st===ee.length)return a(Q,tt),yt&&_a(Q,st),Ke;if(tt===null){for(;st<ee.length;st++)tt=Me(Q,ee[st],xe),tt!==null&&(V=c(tt,V,st),Rt===null?Ke=tt:Rt.sibling=tt,Rt=tt);return yt&&_a(Q,st),Ke}for(tt=s(tt);st<ee.length;st++)vn=re(tt,Q,st,ee[st],xe),vn!==null&&(e&&(Lt=vn.alternate,Lt!==null&&tt.delete(Lt.key===null?st:Lt.key)),V=c(vn,V,st),Rt===null?Ke=vn:Rt.sibling=vn,Rt=vn);return e&&tt.forEach(function(fr){return n(Q,fr)}),yt&&_a(Q,st),Ke}function je(Q,V,ee,xe){if(ee==null)throw Error(r(151));for(var Ke=null,Rt=null,tt=V,st=V=0,vn=null,Lt=ee.next();tt!==null&&!Lt.done;st++,Lt=ee.next()){tt.index>st?(vn=tt,tt=null):vn=tt.sibling;var fr=K(Q,tt,Lt.value,xe);if(fr===null){tt===null&&(tt=vn);break}e&&tt&&fr.alternate===null&&n(Q,tt),V=c(fr,V,st),Rt===null?Ke=fr:Rt.sibling=fr,Rt=fr,tt=vn}if(Lt.done)return a(Q,tt),yt&&_a(Q,st),Ke;if(tt===null){for(;!Lt.done;st++,Lt=ee.next())Lt=Me(Q,Lt.value,xe),Lt!==null&&(V=c(Lt,V,st),Rt===null?Ke=Lt:Rt.sibling=Lt,Rt=Lt);return yt&&_a(Q,st),Ke}for(tt=s(tt);!Lt.done;st++,Lt=ee.next())Lt=re(tt,Q,st,Lt.value,xe),Lt!==null&&(e&&(vn=Lt.alternate,vn!==null&&tt.delete(vn.key===null?st:vn.key)),V=c(Lt,V,st),Rt===null?Ke=Lt:Rt.sibling=Lt,Rt=Lt);return e&&tt.forEach(function(lE){return n(Q,lE)}),yt&&_a(Q,st),Ke}function xt(Q,V,ee,xe){if(typeof ee=="object"&&ee!==null&&ee.type===Z&&ee.key===null&&ee.props.ref===void 0&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case $:e:{for(var Ke=ee.key;V!==null;){if(V.key===Ke){if(Ke=ee.type,Ke===Z){if(V.tag===7){a(Q,V.sibling),xe=u(V,ee.props.children),Wa(xe,ee),xe.return=Q,Q=xe;break e}}else if(V.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===j&&Pr(Ke)===V.type){a(Q,V.sibling),xe=u(V,ee.props),Wa(xe,ee),xe.return=Q,Q=xe;break e}a(Q,V);break}else n(Q,V);V=V.sibling}ee.type===Z?(xe=Cr(ee.props.children,Q.mode,xe,ee.key),Wa(xe,ee),xe.return=Q,Q=xe):(xe=kl(ee.type,ee.key,ee.props,null,Q.mode,xe),Wa(xe,ee),xe.return=Q,Q=xe)}return g(Q);case H:e:{for(Ke=ee.key;V!==null;){if(V.key===Ke)if(V.tag===4&&V.stateNode.containerInfo===ee.containerInfo&&V.stateNode.implementation===ee.implementation){a(Q,V.sibling),xe=u(V,ee.children||[]),xe.return=Q,Q=xe;break e}else{a(Q,V);break}else n(Q,V);V=V.sibling}xe=gf(ee,Q.mode,xe),xe.return=Q,Q=xe}return g(Q);case j:return ee=Pr(ee),xt(Q,V,ee,xe)}if(et(ee))return Ve(Q,V,ee,xe);if(ye(ee)){if(Ke=ye(ee),typeof Ke!="function")throw Error(r(150));return ee=Ke.call(ee),je(Q,V,ee,xe)}if(typeof ee.then=="function")return xt(Q,V,$l(ee),xe);if(ee.$$typeof===se)return xt(Q,V,Kl(Q,ee),xe);eu(Q,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,V!==null&&V.tag===6?(a(Q,V.sibling),xe=u(V,ee),xe.return=Q,Q=xe):(a(Q,V),xe=mf(ee,Q.mode,xe),xe.return=Q,Q=xe),g(Q)):a(Q,V)}return function(Q,V,ee,xe){try{Po=0;var Ke=xt(Q,V,ee,xe);return Ss=null,Ke}catch(tt){if(tt===xs||tt===Jl)throw tt;var Rt=Qn(29,tt,null,Q.mode);return Rt.lanes=xe,Rt.return=Q,Rt}}}var zr=rg(!0),sg=rg(!1),Ya=!1;function Af(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(It&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Vl(e),km(e,null,a),n}return Gl(e,s,n,a),Vl(e)}function Io(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,_o(e,a)}}function Cf(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var wf=!1;function zo(){if(wf){var e=_s;if(e!==null)throw e}}function Bo(e,n,a,s){wf=!1;var u=e.updateQueue;Ya=!1;var c=u.firstBaseUpdate,g=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var I=A,J=I.next;I.next=null,g===null?c=J:g.next=J,g=I;var oe=e.alternate;oe!==null&&(oe=oe.updateQueue,A=oe.lastBaseUpdate,A!==g&&(A===null?oe.firstBaseUpdate=J:A.next=J,oe.lastBaseUpdate=I))}if(c!==null){var Me=u.baseState;g=0,oe=J=I=null,A=c;do{var K=A.lane&-536870913,re=K!==A.lane;if(re?(At&K)===K:(s&K)===K){K!==0&&K===Lr&&(wf=!0),oe!==null&&(oe=oe.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Ve=e,je=A;K=n;var xt=a;switch(je.tag){case 1:if(Ve=je.payload,typeof Ve=="function"){Me=Ve.call(xt,Me,K);break e}Me=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=je.payload,K=typeof Ve=="function"?Ve.call(xt,Me,K):Ve,K==null)break e;Me=y({},Me,K);break e;case 2:Ya=!0}}K=A.callback,K!==null&&(e.flags|=64,re&&(e.flags|=8192),re=u.callbacks,re===null?u.callbacks=[K]:re.push(K))}else re={lane:K,tag:A.tag,payload:A.payload,callback:A.callback,next:null},oe===null?(J=oe=re,I=Me):oe=oe.next=re,g|=K;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;re=A,A=re.next,re.next=null,u.lastBaseUpdate=re,u.shared.pending=null}}while(!0);oe===null&&(I=Me),u.baseState=I,u.firstBaseUpdate=J,u.lastBaseUpdate=oe,c===null&&(u.shared.lanes=0),nr|=g,e.lanes=g,e.memoizedState=Me}}function og(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function lg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)og(a[e],n)}var Qa=ut(null),tu=ut(0);function ug(e,n){e=ba,at(tu,e),at(Qa,n),ba=e|n.baseLanes}function Df(){at(tu,ba),at(Qa,Qa.current)}function Nf(){ba=tu.current,vt(Qa),vt(tu)}var Ln=ut(null),Hn=null;function Ja(e){var n=e.alternate;at(On,On.current&1),at(Ln,e),Hn===null&&(n===null||Qa.current!==null||n.memoizedState!==null)&&(Hn=e)}function Uf(e){at(On,On.current),at(Ln,e),Hn===null&&(Hn=e)}function cg(e){e.tag===22?(at(On,On.current),at(Ln,e),Hn===null&&(Hn=e)):ja()}function ja(){at(On,On.current),at(Ln,Ln.current)}function li(e){vt(Ln),Hn===e&&(Hn=null),vt(On)}var On=ut(0);function Fo(e,n){at(Ln,Ln.current),at(On,n)}function Lf(e){vt(On),vt(Ln),Hn===e&&(Hn=null)}function nu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||th(a)||nh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,_t=null,Zt=null,mn=null,iu=!1,Ms=!1,Br=!1,au=0,Ho=0,ys=null,wM=0;function ln(){throw Error(r(321))}function Of(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!oi(e[a],n[a]))return!1;return!0}function Pf(e,n,a,s,u,c){return Ma=c,_t=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Te.H=e===null||e.memoizedState===null?Yg:Zg,Br=!1,c=a(s,u),Br=!1,Ms&&(c=dg(n,a,s,u)),fg(e),c}function fg(e){Te.H=fu;var n=Zt!==null&&Zt.next!==null;if(Ma=0,mn=Zt=_t=null,iu=!1,Ho=0,ys=null,n)throw Error(r(300));e===null||gn||(e=e.dependencies,e!==null&&Zl(e)&&(gn=!0))}function dg(e,n,a,s){_t=e;var u=0;do{if(Ms&&(ys=null),Ho=0,Ms=!1,25<=u)throw Error(r(301));if(u+=1,mn=Zt=null,e.updateQueue!=null){var c=e.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Te.H=zM,c=n(a,s)}while(Ms);return c}function DM(){var e=Te.H,n=e.useState()[0];return n=typeof n.then=="function"?Go(n):n,e=e.useState()[0],(Zt!==null?Zt.memoizedState:null)!==e&&(_t.flags|=1024),n}function If(){var e=au!==0;return au=0,e}function zf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Bf(e){if(iu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}iu=!1}Ma=0,mn=Zt=_t=null,Ms=!1,Ho=au=0,ys=null}function qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?_t.memoizedState=mn=e:mn=mn.next=e,mn}function hn(){if(Zt===null){var e=_t.alternate;e=e!==null?e.memoizedState:null}else e=Zt.next;var n=mn===null?_t.memoizedState:mn.next;if(n!==null)mn=n,Zt=e;else{if(e===null)throw _t.alternate===null?Error(r(467)):Error(r(310));Zt=e,e={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},mn===null?_t.memoizedState=mn=e:mn=mn.next=e}return mn}function ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(e){var n=Ho;return Ho+=1,ys===null&&(ys=[]),e=ng(ys,e,n),n=_t,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Te.H=n===null||n.memoizedState===null?Yg:Zg),e}function su(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Go(e);if(e.$$typeof===X)return;if(e.$$typeof===se)return Un(e)}throw Error(r(438,String(e)))}function Ff(e){var n=null,a=_t.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=_t.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ru(),_t.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=Fe;return n.index++,a}function ya(e,n){return typeof n=="function"?n(e):n}function ou(e){var n=hn();return Hf(n,Zt,e)}function Hf(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,c=s.pending;if(c!==null){if(u!==null){var g=u.next;u.next=c.next,c.next=g}n.baseQueue=u=c,s.pending=null}if(c=e.baseState,u===null)e.memoizedState=c;else{n=u.next;var A=g=null,I=null,J=n,oe=!1;do{var Me=J.lane&-536870913;if(Me!==J.lane?(At&Me)===Me:(Ma&Me)===Me){var K=J.revertLane;if(K===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),Me===Lr&&(oe=!0);else if((Ma&K)===K){J=J.next,K===Lr&&(oe=!0);continue}else Me={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(A=I=Me,g=c):I=I.next=Me,_t.lanes|=K,nr|=K;Me=J.action,Br&&a(c,Me),c=J.hasEagerState?J.eagerState:a(c,Me)}else K={lane:Me,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(A=I=K,g=c):I=I.next=K,_t.lanes|=Me,nr|=Me;J=J.next}while(J!==null&&J!==n);if(I===null?g=c:I.next=A,!oi(c,e.memoizedState)&&(gn=!0,oe&&(a=_s,a!==null)))throw a;e.memoizedState=c,e.baseState=g,e.baseQueue=I,s.lastRenderedState=c}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Gf(e){var n=hn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var g=u=u.next;do c=e(c,g.action),g=g.next;while(g!==u);oi(c,n.memoizedState)||(gn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function hg(e,n,a){var s=_t,u=hn(),c=yt;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!oi((Zt||u).memoizedState,a);if(g&&(u.memoizedState=a,gn=!0),u=u.queue,Xf(gg.bind(null,s,u,e),[e]),e=u.getSnapshot!==n||g||mn!==null&&(mn.memoizedState.tag&1)!==0,Es(e?9:8,{destroy:void 0},mg.bind(null,s,u,a,n),null),e){if(s.flags|=2048,Kt===null)throw Error(r(349));c||(Ma&127)!==0||pg(s,n,a)}return a}function pg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=_t.updateQueue,n===null?(n=ru(),_t.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function mg(e,n,a,s){n.value=a,n.getSnapshot=s,vg(n)&&_g(e)}function gg(e,n,a){return a(function(){vg(n)&&_g(e)})}function vg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!oi(e,a)}catch{return!0}}function _g(e){var n=Rr(e,2);n!==null&&ei(n,e,2)}function Vf(e){var n=qn();if(typeof e=="function"){var a=e;if(e=a(),Br){Ae(!0);try{a()}finally{Ae(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},n}function xg(e,n,a,s){return e.baseState=a,Hf(e,Zt,typeof s=="function"?s:ya)}function NM(e,n,a,s,u){if(cu(e))throw Error(r(485));if(e=n.action,e!==null){var c={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Te.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,Sg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Sg(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var c=Te.T,g={};g.types=c!==null?c.types:null,Te.T=g;try{var A=a(u,s),I=Te.S;I!==null&&I(g,A),Mg(e,n,A)}catch(J){kf(e,n,J)}finally{c!==null&&g.types!==null&&(c.types=g.types),Te.T=c}}else try{c=a(u,s),Mg(e,n,c)}catch(J){kf(e,n,J)}}function Mg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){yg(e,n,s)},function(s){return kf(e,n,s)}):yg(e,n,a)}function yg(e,n,a){n.status="fulfilled",n.value=a,Eg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Sg(e,a)))}function kf(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Eg(n),n=n.next;while(n!==s)}e.action=null}function Eg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Tg(e,n){return n}function bg(e,n){if(yt){var a=Kt.formState;if(a!==null){e:{var s=_t;if(yt){if(Qt){t:{for(var u=Qt,c=bi;u.nodeType!==8;){if(!c){u=null;break t}if(u=Ri(u.nextSibling),u===null){u=null;break t}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Qt=Ri(u.nextSibling),s=u.data==="F!";break e}}Xa(s)}s=!1}s&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tg,lastRenderedState:n},a.queue=s,a=Xg.bind(null,_t,s),s.dispatch=a,s=Vf(!1),c=Kf.bind(null,_t,!1,s.queue),s=qn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=NM.bind(null,_t,u,c,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function Ag(e){var n=hn();return Rg(n,Zt,e)}function Rg(e,n,a){if(n=Hf(e,n,Tg)[0],e=ou(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Go(n)}catch(g){throw g===xs?Jl:g}else s=n;n=hn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(_t.flags|=2048,Es(9,{destroy:void 0},UM.bind(null,u,a),null)),[s,c,e]}function UM(e,n){e.action=n}function Cg(e){var n=hn(),a=Zt;if(a!==null)return Rg(n,a,e);hn(),n=n.memoizedState,a=hn();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function Es(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=_t.updateQueue,n===null&&(n=ru(),_t.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function wg(){return hn().memoizedState}function lu(e,n,a,s){var u=qn();_t.flags|=e,u.memoizedState=Es(1|n,{destroy:void 0},a,s===void 0?null:s)}function uu(e,n,a,s){var u=hn();s=s===void 0?null:s;var c=u.memoizedState.inst;Zt!==null&&s!==null&&Of(s,Zt.memoizedState.deps)?u.memoizedState=Es(n,c,a,s):(_t.flags|=e,u.memoizedState=Es(1|n,c,a,s))}function Dg(e,n){lu(8390656,8,e,n)}function Xf(e,n){uu(2048,8,e,n)}function LM(e){_t.flags|=4;var n=_t.updateQueue;if(n===null)n=ru(),_t.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Ng(e){var n=hn().memoizedState;return LM({ref:n,nextImpl:e}),function(){if((It&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Ug(e,n){return uu(4,2,e,n)}function Lg(e,n){return uu(4,4,e,n)}function Og(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Pg(e,n,a){a=a!=null?a.concat([e]):null,uu(4,4,Og.bind(null,n,e),a)}function qf(){}function Ig(e,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Of(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function zg(e,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Of(n,s[1]))return s[0];if(s=e(),Br){Ae(!0);try{e()}finally{Ae(!1)}}return a.memoizedState=[s,n],s}function Wf(e,n,a){return a===void 0||(Ma&1073741824)!==0&&(At&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Y0(),_t.lanes|=e,nr|=e,a)}function Bg(e,n,a,s){return oi(a,n)?a:Qa.current!==null?(e=Wf(e,a,s),oi(e,n)||(gn=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(At&261930)===0?(gn=!0,e.memoizedState=a):(e=Y0(),_t.lanes|=e,nr|=e,n)}function Fg(e,n,a,s,u){var c=ke.p;ke.p=c!==0&&8>c?c:8;var g=Te.T,A={};A.types=g!==null?g.types:null,Te.T=A,Kf(e,!1,n,a);try{var I=u(),J=Te.S;if(J!==null&&J(A,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var oe=CM(I,s);Vo(e,n,oe,di(e))}else Vo(e,n,s,di(e))}catch(Me){Vo(e,n,{then:function(){},status:"rejected",reason:Me},di())}finally{ke.p=c,g!==null&&A.types!==null&&(g.types=A.types),Te.T=g}}function OM(){}function Yf(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=Hg(e).queue;Fg(e,u,n,Et,a===null?OM:function(){return Gg(e),a(s)})}function Hg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Et,baseState:Et,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:Et},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Gg(e){var n=Hg(e);n.next===null&&(n=e.alternate.memoizedState),Vo(e,n.next.queue,{},di())}function Zf(){return Un(Vs)}function Vg(){return hn().memoizedState}function kg(){return hn().memoizedState}function PM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=di();e=Za(a);var s=Ka(n,e,a);s!==null&&(ei(s,n,a),Io(s,n,a)),n={cache:yf()},e.payload=n;return}n=n.return}}function IM(e,n,a){var s=di();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cu(e)?qg(n,a):(a=hf(e,n,a,s),a!==null&&(ei(a,e,s),Wg(a,n,s)))}function Xg(e,n,a){var s=di();Vo(e,n,a,s)}function Vo(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cu(e))qg(n,u);else{var c=e.alternate;if(e.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,A=c(g,a);if(u.hasEagerState=!0,u.eagerState=A,oi(A,g))return Gl(e,n,u,0),Kt===null&&Hl(),!1}catch{}if(a=hf(e,n,u,s),a!==null)return ei(a,e,s),Wg(a,n,s),!0}return!1}function Kf(e,n,a,s){if(s={lane:2,revertLane:Fd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},cu(e)){if(n)throw Error(r(479))}else n=hf(e,a,s,2),n!==null&&ei(n,e,2)}function cu(e){var n=e.alternate;return e===_t||n!==null&&n===_t}function qg(e,n){Ms=iu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Wg(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,_o(e,a)}}var fu={readContext:Un,use:su,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},Yg={readContext:Un,use:su,useCallback:function(e,n){return qn().memoizedState=[e,n===void 0?null:n],e},useContext:Un,useEffect:Dg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,lu(4194308,4,Og.bind(null,n,e),a)},useLayoutEffect:function(e,n){return lu(4194308,4,e,n)},useInsertionEffect:function(e,n){lu(4,2,e,n)},useMemo:function(e,n){var a=qn();n=n===void 0?null:n;var s=e();if(Br){Ae(!0);try{e()}finally{Ae(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=qn();if(a!==void 0){var u=a(n);if(Br){Ae(!0);try{a(n)}finally{Ae(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=IM.bind(null,_t,e),[s.memoizedState,e]},useRef:function(e){var n=qn();return e={current:e},n.memoizedState=e},useState:function(e){e=Vf(e);var n=e.queue,a=Xg.bind(null,_t,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(e,n){var a=qn();return Wf(a,e,n)},useTransition:function(){var e=Vf(!1);return e=Fg.bind(null,_t,e.queue,!0,!1),qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=_t,u=qn();if(yt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Kt===null)throw Error(r(349));(At&127)!==0||pg(s,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Dg(gg.bind(null,s,c,e),[e]),s.flags|=2048,Es(9,{destroy:void 0},mg.bind(null,s,c,a,n),null),a},useId:function(){var e=qn(),n=Kt.identifierPrefix;if(yt){var a=Ki,s=Zi;a=(s&~(1<<32-Ze(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=au++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=wM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Zf,useFormState:bg,useActionState:bg,useOptimistic:function(e){var n=qn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Kf.bind(null,_t,!0,a),a.dispatch=n,[e,n]},useMemoCache:Ff,useCacheRefresh:function(){return qn().memoizedState=PM.bind(null,_t)},useEffectEvent:function(e){var n=qn(),a={impl:e};return n.memoizedState=a,function(){if((It&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Zg={readContext:Un,use:su,useCallback:Ig,useContext:Un,useEffect:Xf,useImperativeHandle:Pg,useInsertionEffect:Ug,useLayoutEffect:Lg,useMemo:zg,useReducer:ou,useRef:wg,useState:function(){return ou(ya)},useDebugValue:qf,useDeferredValue:function(e,n){var a=hn();return Bg(a,Zt.memoizedState,e,n)},useTransition:function(){var e=ou(ya)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Go(e),n]},useSyncExternalStore:hg,useId:Vg,useHostTransitionStatus:Zf,useFormState:Ag,useActionState:Ag,useOptimistic:function(e,n){var a=hn();return xg(a,Zt,e,n)},useMemoCache:Ff,useCacheRefresh:kg,useEffectEvent:Ng},zM={readContext:Un,use:su,useCallback:Ig,useContext:Un,useEffect:Xf,useImperativeHandle:Pg,useInsertionEffect:Ug,useLayoutEffect:Lg,useMemo:zg,useReducer:Gf,useRef:wg,useState:function(){return Gf(ya)},useDebugValue:qf,useDeferredValue:function(e,n){var a=hn();return Zt===null?Wf(a,e,n):Bg(a,Zt.memoizedState,e,n)},useTransition:function(){var e=Gf(ya)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Go(e),n]},useSyncExternalStore:hg,useId:Vg,useHostTransitionStatus:Zf,useFormState:Cg,useActionState:Cg,useOptimistic:function(e,n){var a=hn();return Zt!==null?xg(a,Zt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:kg,useEffectEvent:Ng};function Qf(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Jf={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=di(),u=Za(s);u.payload=n,a!=null&&(u.callback=a),n=Ka(e,u,s),n!==null&&(ei(n,e,s),Io(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=di(),u=Za(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ka(e,u,s),n!==null&&(ei(n,e,s),Io(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=di(),s=Za(a);s.tag=2,n!=null&&(s.callback=n),n=Ka(e,s,a),n!==null&&(ei(n,e,a),Io(n,e,a))}};function Kg(e,n,a,s,u,c,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,c,g):n.prototype&&n.prototype.isPureReactComponent?!Co(a,s)||!Co(u,c):!0}function Qg(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&Jf.enqueueReplaceState(n,n.state,null)}function Fr(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Jg(e){Fl(e)}function jg(e){console.error(e)}function $g(e){Fl(e)}function du(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function e0(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function jf(e,n,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){du(e,n)},a}function t0(e){return e=Za(e),e.tag=3,e}function n0(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=s.value;e.payload=function(){return u(c)},e.callback=function(){e0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(e.callback=function(){e0(n,a,s),typeof u!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function BM(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Nr(n,a,u,!0),a=Ln.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Hn===null?Lu():a.alternate===null&&un===0&&(un=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Id(e,s,u)),!1;case 22:return a.flags|=65536,s===jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Id(e,s,u)),!1}throw Error(r(435,a.tag))}return Id(e,s,u),Lu(),!1}if(yt)return n=Ln.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==_f&&(e=Error(r(422),{cause:s}),No(yi(e,a)))):(s!==_f&&(n=Error(r(423),{cause:s}),No(yi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=yi(s,a),u=jf(e.stateNode,s,u),Cf(e,u),un!==4&&(un=2)),!1;var c=Error(r(520),{cause:s});if(c=yi(c,a),Qo===null?Qo=[c]:Qo.push(c),un!==4&&(un=2),n===null)return!0;s=yi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=jf(a.stateNode,s,e),Cf(a,e),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ir===null||!ir.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=t0(u),n0(u,e,a,s),Cf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $f=Error(r(461)),gn=!1;function Sn(e,n,a,s){n.child=e===null?sg(n,null,a,s):zr(n,e.child,a,s)}function i0(e,n,a,s,u){a=a.render;var c=n.ref;if("ref"in s){var g={};for(var A in s)A!=="ref"&&(g[A]=s[A])}else g=s;return Ur(n),s=Pf(e,n,a,g,c,u),A=If(),e!==null&&!gn?(zf(e,n,u),Ea(e,n,u)):(yt&&A&&ql(n),n.flags|=1,Sn(e,n,s,u),n.child)}function a0(e,n,a,s,u){if(e===null){var c=a.type;return typeof c=="function"&&!pf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,r0(e,n,c,s,u)):(e=kl(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(c=e.child,!od(e,u)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(g,s)&&e.ref===n.ref)return Ea(e,n,u)}return n.flags|=1,e=va(c,s),e.ref=n.ref,e.return=n,n.child=e}function r0(e,n,a,s,u){if(e!==null){var c=e.memoizedProps;if(Co(c,s)&&e.ref===n.ref)if(gn=!1,n.pendingProps=s=c,od(e,u))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,Ea(e,n,u)}return ed(e,n,a,s,u)}function s0(e,n,a,s){var u=s.children,c=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~c}else s=0,n.child=null;return o0(e,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ql(n,c!==null?c.cachePool:null),c!==null?ug(n,c):Df(),cg(n);else return s=n.lanes=536870912,o0(e,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(Ql(n,c.cachePool),ug(n,c),ja(),n.memoizedState=null):(e!==null&&Ql(n,null),Df(),ja());return Sn(e,n,u,a),n.child}function ko(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function o0(e,n,a,s,u){var c=Tf();return c=c===null?null:{parent:pn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},e!==null&&Ql(n,null),Df(),cg(n),e!==null&&Nr(e,n,s,!0),n.childLanes=u,null}function hu(e,n){return n=pu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function l0(e,n,a){return zr(n,e.child,null,a),e=hu(n,n.pendingProps),e.flags|=2,li(n),n.memoizedState=null,e}function FM(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(yt){if(s.mode==="hidden")return e=hu(n,s),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ko(null,e);if(Uf(n),(e=Qt)?(e=Ov(e,bi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Va!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=qm(e),a.return=n,n.child=a,bn=n,Qt=null)):e=null,e===null)throw Xa(n);return n.lanes=536870912,null}return hu(n,s)}var c=e.memoizedState;if(c!==null){var g=c.dehydrated;if(Uf(n),u)if(n.flags&256)n.flags&=-257,n=l0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(gn||Nr(e,n,a,!1),u=(a&e.childLanes)!==0,gn||u){if(Qa.current===null){if(s=Kt,s!==null&&(g=Fa(s,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Rr(e,g),ei(s,e,g),$f;Lu()}n=l0(e,n,a)}else e=c.treeContext,Qt=Ri(g.nextSibling),bn=n,yt=!0,ka=null,bi=!1,e!==null&&Zm(n,e),n=hu(n,s),n.flags|=134221824;return n}return e=va(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ts(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ed(e,n,a,s,u){return Ur(n),a=Pf(e,n,a,s,void 0,u),s=If(),e!==null&&!gn?(zf(e,n,u),Ea(e,n,u)):(yt&&s&&ql(n),n.flags|=1,Sn(e,n,a,u),n.child)}function u0(e,n,a,s,u,c){return Ur(n),n.updateQueue=null,a=dg(n,s,a,u),fg(e),s=If(),e!==null&&!gn?(zf(e,n,c),Ea(e,n,c)):(yt&&s&&ql(n),n.flags|=1,Sn(e,n,a,c),n.child)}function c0(e,n,a,s,u){if(Ur(n),n.stateNode===null){var c=ps,g=a.contextType;typeof g=="object"&&g!==null&&(c=Un(g)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Jf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Af(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?Un(g):ps,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Qf(n,a,g,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Jf.enqueueReplaceState(c,c.state,null),Bo(n,s,c,u),zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){c=n.stateNode;var A=n.memoizedProps,I=Fr(a,A);c.props=I;var J=c.context,oe=a.contextType;g=ps,typeof oe=="object"&&oe!==null&&(g=Un(oe));var Me=a.getDerivedStateFromProps;oe=typeof Me=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,oe||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||J!==g)&&Qg(n,c,s,g),Ya=!1;var K=n.memoizedState;c.state=K,Bo(n,s,c,u),zo(),J=n.memoizedState,A||K!==J||Ya?(typeof Me=="function"&&(Qf(n,a,Me,s),J=n.memoizedState),(I=Ya||Kg(n,a,I,s,K,J,g))?(oe||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=J),c.props=s,c.state=J,c.context=g,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Rf(e,n),g=n.memoizedProps,oe=Fr(a,g),c.props=oe,Me=n.pendingProps,K=c.context,J=a.contextType,I=ps,typeof J=="object"&&J!==null&&(I=Un(J)),A=a.getDerivedStateFromProps,(J=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==Me||K!==I)&&Qg(n,c,s,I),Ya=!1,K=n.memoizedState,c.state=K,Bo(n,s,c,u),zo();var re=n.memoizedState;g!==Me||K!==re||Ya||e!==null&&e.dependencies!==null&&Zl(e.dependencies)?(typeof A=="function"&&(Qf(n,a,A,s),re=n.memoizedState),(oe=Ya||Kg(n,a,oe,s,K,re,I)||e!==null&&e.dependencies!==null&&Zl(e.dependencies))?(J||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,re,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,re,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=re),c.props=s,c.state=re,c.context=I,s=oe):(typeof c.componentDidUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),s=!1)}return c=s,Ts(e,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,e!==null&&s?(n.child=zr(n,e.child,null,u),n.child=zr(n,null,a,u)):Sn(e,n,a,u),n.memoizedState=c.state,e=n.child):e=Ea(e,n,u),e}function f0(e,n,a,s){return wr(),n.flags|=256,Sn(e,n,a,s),n.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nd(e){return{baseLanes:e,cachePool:eg()}}function id(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=fi),e}function d0(e,n,a){var s=n.pendingProps,u=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=e!==null&&e.memoizedState===null?!1:(On.current&2)!==0),g&&(u=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,e===null){if(yt){if(u?Ja(n):ja(),(e=Qt)?(e=Ov(e,bi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Va!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=qm(e),a.return=n,n.child=a,bn=n,Qt=null)):e=null,e===null)throw Xa(n);return nh(e)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,u?(ja(),u=n.mode,c=pu({mode:"hidden",children:c},u),s=Cr(s,u,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=nd(a),s.childLanes=id(e,g,a),n.memoizedState=td,ko(null,s)):(Ja(n),ad(n,c))}var A=e.memoizedState;if(A!==null){var I=A.dehydrated;if(I!==null)return HM(e,n,c,g,s,I,A,a)}return u?(ja(),u=s.fallback,c=n.mode,A=e.child,I=A.sibling,s=va(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,I!==null?u=va(I,u):(u=Cr(u,c,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,ko(null,s),s=n.child,u=e.child.memoizedState,u===null?u=nd(a):(c=u.cachePool,c!==null?(A=pn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=eg(),u={baseLanes:u.baseLanes|a,cachePool:c}),s.memoizedState=u,s.childLanes=id(e,g,a),n.memoizedState=td,ko(e.child,s)):(Ja(n),a=e.child,e=a.sibling,a=va(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(g=n.deletions,g===null?(n.deletions=[e],n.flags|=16):g.push(e)),n.child=a,n.memoizedState=null,a)}function ad(e,n){return n=pu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function pu(e,n){return e=Qn(22,e,null,n),e.lanes=0,e}function mu(e,n,a){return zr(n,e.child,null,a),e=ad(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function HM(e,n,a,s,u,c,g,A){if(a)return n.flags&256?(Ja(n),n.flags&=-257,mu(e,n,A)):n.memoizedState!==null?(ja(),n.child=e.child,n.flags|=128,null):(ja(),c=u.fallback,g=n.mode,u=pu({mode:"visible",children:u.children},g),c=Cr(c,g,A,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,zr(n,e.child,null,A),u=n.child,u.memoizedState=nd(A),u.childLanes=id(e,s,A),n.memoizedState=td,ko(null,u));if(Ja(n),nh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,No({value:u,source:null,stack:null})),mu(e,n,A)}if(gn||Nr(e,n,A,!1),s=(A&e.childLanes)!==0,gn||s){if(Qa.current!==null)return mu(e,n,A);if(s=Kt,s!==null&&(u=Fa(s,A),u!==0&&u!==g.retryLane))throw g.retryLane=u,Rr(e,u),ei(s,e,u),$f;return th(c)||Lu(),mu(e,n,A)}return th(c)?(n.flags|=192,n.child=e.child,null):(e=g.treeContext,Qt=Ri(c.nextSibling),bn=n,yt=!0,ka=null,bi=!1,e!==null&&Zm(n,e),n=ad(n,u.children),n.flags|=134221824,n)}function h0(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),Yl(e.return,n,a)}function p0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&nu(a)===null&&(n=e),e=e.sibling}return n}function gu(e,n,a,s,u,c){var g=e.memoizedState;g===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=u,g.treeForkCount=c)}function rd(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function sd(e,n,a){var s=n.pendingProps,u=s.revealOrder,c=s.tail;s=s.children;var g=On.current;if(n.flags&128)return Fo(n,g),null;var A=(g&2)!==0;if(A?(g=g&1|2,n.flags|=128):g&=1,Fo(n,g),u==="backwards"&&e!==null?(rd(e),Sn(e,n,s,a),rd(e)):Sn(e,n,s,a),s=yt?Do:0,!A&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&h0(e,a,n);else if(e.tag===19)h0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=p0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,rd(n)),gu(n,!0,u,null,c,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&nu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}gu(n,!0,a,null,c,s);break;case"together":gu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=p0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),gu(n,!1,u,a,c,s)}return n.child}function m0(e,n,a){var s=n.pendingProps;return qa(n,n.type,s.value),Sn(e,n,s.children,a),n.child}function Ea(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),nr|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Nr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=va(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=va(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function od(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Zl(e)))}function GM(e,n,a){switch(n.tag){case 3:Dn(n,n.stateNode.containerInfo),qa(n,pn,e.memoizedState.cache),wr();break;case 27:case 5:Fn(n);break;case 4:Dn(n,n.stateNode.containerInfo);break;case 10:qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ja(n),n.flags|=128,null;s=Nr(e,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?d0(e,n,a):(Ja(n),e=Ea(e,n,a),e!==null?e.sibling:null)}Ja(n);break;case 19:if(n.flags&128)return sd(e,n,a);if(u=(e.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Nr(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return sd(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Fo(n,On.current),s)break;return null;case 22:return n.lanes=0,s0(e,n,a,n.pendingProps);case 24:qa(n,pn,e.memoizedState.cache)}return Ea(e,n,a)}function g0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!od(e,a)&&(n.flags&128)===0)return gn=!1,GM(e,n,a);gn=(e.flags&131072)!==0}else gn=!1,yt&&(n.flags&1048576)!==0&&Ym(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=Pr(n.elementType),n.type=e,typeof e=="function")pf(e)?(s=Fr(e,s),n.tag=1,n=c0(null,n,e,s,a)):(n.tag=0,n=ed(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===q){n.tag=11,n=i0(null,n,e,s,a);break e}else if(u===k){n.tag=14,n=a0(null,n,e,s,a);break e}else if(u===se){n.tag=10,n.type=e,n=m0(null,n,a);break e}}throw n=Ie(e)||e,Error(r(306,n,""))}}return n;case 0:return ed(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Fr(s,n.pendingProps),c0(e,n,s,u,a);case 3:e:{if(Dn(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;u=c.element,Rf(e,n),Bo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,qa(n,pn,s),s!==c.cache&&Mf(n,[pn],a,!0),zo(),s=g.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=f0(e,n,s,a);break e}else if(s!==u){u=yi(Error(r(424)),n),No(u),n=f0(e,n,s,a);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Qt=Ri(e.firstChild),bn=n,yt=!0,ka=null,bi=!0,a=sg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(wr(),s===u){n=Ea(e,n,a);break e}Sn(e,n,s,a)}n=n.child}return n;case 26:return Ts(e,n),e===null?(a=Gv(n.type,null,n.pendingProps,null))?n.memoizedState=a:yt||(n.stateNode=Sv(n.type,n.pendingProps,dn.current,n)):n.memoizedState=Gv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Fn(n),e===null&&yt&&(s=n.stateNode=zv(n.type,n.pendingProps,dn.current),bn=n,bi=!0,u=Qt,sr(n.type)?(ih=u,Qt=Ri(s.firstChild)):Qt=u),Sn(e,n,n.pendingProps.children,a),Ts(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&yt&&((u=s=Qt)&&(s=Py(s,n.type,n.pendingProps,bi),s!==null?(n.stateNode=s,bn=n,Qt=Ri(s.firstChild),bi=!1,u=!0):u=!1),u||Xa(n)),Fn(n),u=n.type,c=n.pendingProps,g=e!==null?e.memoizedProps:null,s=c.children,Zd(u,c)?s=null:g!==null&&Zd(u,g)&&(n.flags|=32),n.memoizedState!==null&&(u=Pf(e,n,DM,null,null,a),Vs._currentValue=u),Ts(e,n),Sn(e,n,s,a),n.child;case 6:return e===null&&yt&&((e=a=Qt)&&(a=Iy(a,n.pendingProps,bi),a!==null?(n.stateNode=a,bn=n,Qt=null,e=!0):e=!1),e||Xa(n)),null;case 13:return d0(e,n,a);case 4:return Dn(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=zr(n,null,s,a):Sn(e,n,s,a),n.child;case 11:return i0(e,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Ts(e,n),Sn(e,n,s,a),n.child;case 8:return Sn(e,n,n.pendingProps.children,a),n.child;case 12:return Sn(e,n,n.pendingProps.children,a),n.child;case 10:return m0(e,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Ur(n),u=Un(u),s=s(u),n.flags|=1,Sn(e,n,s,a),n.child;case 14:return a0(e,n,n.type,n.pendingProps,a);case 15:return r0(e,n,n.type,n.pendingProps,a);case 19:return sd(e,n,a);case 31:return FM(e,n,a);case 22:return s0(e,n,a,n.pendingProps);case 24:return Ur(n),s=Un(pn),e===null?(u=Tf(),u===null&&(u=Kt,c=yf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:s,cache:u},Af(n),qa(n,pn,u)):((e.lanes&a)!==0&&(Rf(e,n),Bo(n,null,null,a),zo()),u=e.memoizedState,c=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),qa(n,pn,s)):(s=c.cache,qa(n,pn,s),s!==u.cache&&Mf(n,[pn],a,!0))),Sn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=e===null?18882560:18874368:yt&&ql(n),e!==null&&e.memoizedProps.name!==s.name?n.flags|=4194816:Ts(e,n),Sn(e,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ta(e){e.flags|=4}function ld(e,n,a,s,u){var c;if((c=(e.mode&32)!==0)&&(c=a===null?qv(n,s):qv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(J0())e.flags|=8192;else throw Ir=jl,bf}else e.flags&=-16777217}function v0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Wv(n))if(J0())e.flags|=8192;else throw Ir=jl,bf}function vu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ns():536870912,e.lanes|=n,ws|=n)}function Xo(e,n){if(!yt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Jt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function VM(e,n,a){var s=n.pendingProps;switch(vf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Jt(n),null;case 1:return Jt(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Sa(pn),Y(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(vs(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xf())),Jt(n),null;case 26:var u=n.type,c=n.memoizedState;return e===null?(Ta(n),c!==null?(Jt(n),v0(n,c)):(Jt(n),ld(n,u,null,s,a))):c?c!==e.memoizedState?(Ta(n),Jt(n),v0(n,c)):(Jt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Ta(n),Jt(n),ld(n,u,e,s,a)),null;case 27:if(Ht(n),a=dn.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ta(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Jt(n),n.subtreeFlags&=-33554433,null}e=fn.current,vs(n)?Km(n):(e=zv(u,s,a),n.stateNode=e,Ta(n))}return Jt(n),n.subtreeFlags&=-33554433,null;case 5:if(Ht(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ta(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Jt(n),n.subtreeFlags&=-33554433,null}if(c=fn.current,vs(n))Km(n);else{var g=tl(dn.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?g.createElement(u,{is:s.is}):g.createElement(u)}}c[xn]=n,c[Nn]=s;e:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break e;for(;g.sibling===null;){if(g.return===null||g.return===n)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;e:switch(In(c,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Ta(n)}}return Jt(n),n.subtreeFlags&=-33554433,ld(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Ta(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=dn.current,vs(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=bn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[xn]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||gv(e.nodeValue,a)),e||Xa(n,!0)}else e=tl(e).createTextNode(s),e[xn]=n,n.stateNode=e}return Jt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=vs(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[xn]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Jt(n),e=!1}else a=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(li(n),n):(li(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Jt(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=vs(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[xn]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Jt(n),u=!1}else u=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(li(n),n):(li(n),null)}return li(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),vu(n,n.updateQueue),Jt(n),null);case 4:return Y(),e===null&&kd(n.stateNode.containerInfo),n.flags|=67108864,Jt(n),null;case 10:return Sa(n.type),Jt(n),null;case 19:if(Lf(n),s=n.memoizedState,s===null)return Jt(n),null;if(u=(n.flags&128)!==0,c=s.rendering,c===null)if(u)Xo(s,!1);else{if(un!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(c=nu(e),c!==null){for(n.flags|=128,Xo(s,!1),e=c.updateQueue,n.updateQueue=e,vu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Xm(a,e),a=a.sibling;return Fo(n,On.current&1|2),yt&&_a(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&he()>wu&&(n.flags|=128,u=!0,Xo(s,!1),n.lanes=4194304)}else{if(!u)if(e=nu(c),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,vu(n,e),Xo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!yt)return Jt(n),null}else 2*he()-s.renderingStartTime>wu&&a!==536870912&&(n.flags|=128,u=!0,Xo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(e=s.last,e!==null?e.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){e=s.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return s.rendering=e,s.tail=e.sibling,s.renderingStartTime=he(),e.sibling=null,c=On.current,c=u?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||yt?Fo(n,c):(a=c,at(Ln,n),at(On,a),Hn===null&&(Hn=n)),yt&&_a(n,s.treeForkCount),e}return Jt(n),null;case 22:case 23:return li(n),Nf(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Jt(n),n.subtreeFlags&6&&(n.flags|=8192)):Jt(n),a=n.updateQueue,a!==null&&vu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&vt(Or),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Sa(pn),Jt(n),null;case 25:return null;case 30:return n.flags|=33554432,Jt(n),null}throw Error(r(156,n.tag))}function kM(e,n){switch(vf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Sa(pn),Y(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ht(n),null;case 31:if(n.memoizedState!==null){if(li(n),n.alternate===null)throw Error(r(340));wr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(li(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));wr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Lf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Y(),null;case 10:return Sa(n.type),null;case 22:case 23:return li(n),Nf(),e!==null&&vt(Or),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Sa(pn),null;case 25:return null;default:return null}}function _0(e,n){switch(vf(n),n.tag){case 3:Sa(pn),Y();break;case 26:case 27:case 5:Ht(n);break;case 4:Y();break;case 31:n.memoizedState!==null&&li(n);break;case 13:li(n);break;case 19:Lf(n);break;case 10:Sa(n.type);break;case 22:case 23:li(n),Nf(),e!==null&&vt(Or);break;case 24:Sa(pn)}}function qo(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var c=a.create,g=a.inst;s=c(),g.destroy=s}a=a.next}while(a!==u)}}catch(A){kt(n,n.return,A)}}function $a(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var c=u.next;s=c;do{if((s.tag&e)===e){var g=s.inst,A=g.destroy;if(A!==void 0){g.destroy=void 0,u=n;var I=a,J=A;try{J()}catch(oe){kt(u,I,oe)}}}s=s.next}while(s!==c)}}catch(oe){kt(n,n.return,oe)}}function x0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{lg(n,a)}catch(s){kt(e,e.return,s)}}}function S0(e,n,a){a.props=Fr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){kt(e,n,s)}}function Qi(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:var u=e.stateNode,c=ma(e.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=Rv(c)),s=u.ref;break;case 7:if(e.stateNode===null){var g=new hi(e);v(e.child,!1,Ly,g,void 0,void 0),e.stateNode=g}s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(A){kt(e,n,A)}}function Pn(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){kt(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){kt(e,n,u)}else a.current=null}function _u(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Lv(e.stateNode,n[a])}function M0(e){for(var n=e.return;n!==null&&(cd(n)&&Lv(e.stateNode,n.stateNode),!ud(n));)n=n.return}function Wo(e){for(var n=e.return;n!==null&&(cd(n)&&Oy(e.stateNode,n.stateNode),!ud(n));)n=n.return}function ud(e){return e.tag===5||e.tag===3||e.tag===27}function cd(e){return e&&e.tag===7&&e.stateNode!==null}function fd(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){kt(e,e.return,u)}}function dd(e,n,a){try{var s=e.stateNode;my(s,e.type,a,n),s[Nn]=n}catch(u){kt(e,e.return,u)}}function y0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&sr(e.type)||e.tag===4}function hd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||y0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&sr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pd(e,n,a,s){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Yi)),_u(e,s),lt=!0;else if(u!==4&&(u===27&&(_u(e,s),s=null,sr(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(pd(e,n,a,s),e=e.sibling;e!==null;)pd(e,n,a,s),e=e.sibling}function xu(e,n,a,s){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),_u(e,s),lt=!0;else if(u!==4&&(u===27&&(_u(e,s),s=null,sr(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(xu(e,n,a,s),e=e.sibling;e!==null;)xu(e,n,a,s),e=e.sibling}function E0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);In(n,s,a),n[xn]=e,n[Nn]=a}catch(c){kt(e,e.return,c)}}var Su=!1,ui=null;function T0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Su=!0)}var Ji=null;function b0(){var e=Ji;return Ji=null,e}var Jn=0;function bs(e,n,a,s,u){return Jn=0,A0(e.child,n,a,s,u)}function A0(e,n,a,s,u){for(var c=!1;e!==null;){if(e.tag===5){var g=e.stateNode;if(s!==null){var A=Jd(g);s.push(A),A.view&&(c=!0)}else c||Jd(g).view&&(c=!0);Su=!0,bv(g,Jn===0?n:n+"_"+Jn,a),Jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||A0(e.child,n,a,s,u)&&(c=!0));e=e.sibling}return c}function ji(e,n){for(;e!==null;)e.tag===5?Av(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ji(e.child,n)),e=e.sibling}function Mu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Mu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ga(n.default,n.share),n!=="none"&&(bs(e,a,n,null,!1)||ji(e.child,!1))}e=e.sibling}}function md(e,n){if(e.tag===30){var a=e.stateNode,s=e.memoizedProps,u=ma(s,a),c=ga(s.default,a.paired?s.share:s.enter);c!=="none"?bs(e,u,c,null,!1)?(Mu(e),a.paired||n||Ls(e,s.onEnter)):ji(e.child,!1):Mu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)md(e,n),e=e.sibling;else Mu(e)}function gd(e){if(ui!==null&&ui.size!==0){var n=ui;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var c=ga(a.default,a.share);if(c!=="none"&&(bs(e,s,c,null,!1)?(c=e.stateNode,u.paired=c,c.paired=u,Ls(e,a.onShare)):ji(e.child,!1)),n.delete(s),n.size===0)break}}}gd(e)}e=e.sibling}}}function vd(e){if(e.tag===30){var n=e.memoizedProps,a=ma(n,e.stateNode),s=ui!==null?ui.get(a):void 0,u=ga(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(bs(e,a,u,null,!1)?s!==void 0?(u=e.stateNode,s.paired=u,u.paired=s,ui.delete(a),Ls(e,n.onShare)):Ls(e,n.onExit):ji(e.child,!1)),ui!==null&&gd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vd(e),e=e.sibling;else ui!==null&&gd(e)}function R0(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ma(n,e.stateNode);n=ga(n.default,n.update),e.flags&=-5,n!=="none"&&bs(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&R0(e);e=e.sibling}}function _d(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ji(e.child,!1))}_d(e)}e=e.sibling}}function yu(e){if(e.tag===30)e.stateNode.paired=null,ji(e.child,!1),_d(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yu(e),e=e.sibling;else _d(e)}function C0(e){for(e=e.child;e!==null;)e.tag===30?ji(e.child,!1):(e.subtreeFlags&33554432)!==0&&C0(e),e=e.sibling}function xd(e,n,a,s,u,c,g){for(var A=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&Jn<c.length){var J=c[Jn],oe=Jd(I);(J.view||oe.view)&&(A=!0);var Me;if(Me=(e.flags&4)===0)if(oe.clip)Me=!0;else{Me=J.rect;var K=oe.rect;Me=Me.y!==K.y||Me.x!==K.x||Me.height!==K.height||Me.width!==K.width}Me&&(e.flags|=4),oe.abs?oe=!J.abs:(J=J.rect,oe=oe.rect,oe=J.height!==oe.height||J.width!==oe.width),oe&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&bv(I,Jn===0?a:a+"_"+Jn,u),A&&(e.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(I,Jn===0?s:s+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?e.flags|=n.flags&32:xd(e,n.child,a,s,u,c,g)&&(A=!0));n=n.sibling}return A}function w0(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,s=e.stateNode,u=ma(a,s),c=ga(a.default,a.update),g;g=e.memoizedState,e.memoizedState=null,s=e;var A=e.child;Jn=0,u=xd(s,A,u,u,c,g,!1),(e.flags&4)!==0&&u&&Ls(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&w0(e);e=e.sibling}}var An=!1,Bt=!1,$i=!1,Sd=!1,D0=typeof WeakSet=="function"?WeakSet:Set,Rn=null,ea=!1,Yo=!1,Eu=!1,Md=!1;function XM(e,n,a){if(e=e.containerInfo,Wd=ks,e=Om(e),of(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var c=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break e}var A=0,I=-1,J=-1,oe=0,Me=0,K=e,re=null;t:for(;;){for(var Ve;K!==s||c!==0&&K.nodeType!==3||(I=A+c),K!==g||u!==0&&K.nodeType!==3||(J=A+u),K.nodeType===3&&(A+=K.nodeValue.length),(Ve=K.firstChild)!==null;)re=K,K=Ve;for(;;){if(K===e)break t;if(re===s&&++oe===c&&(I=A),re===g&&++Me===u&&(J=A),(Ve=K.nextSibling)!==null)break;K=re,re=K.parentNode}K=Ve}s=I===-1||J===-1?null:{start:I,end:J}}else s=null}s=s||{start:0,end:0}}else s=null;for(Yd={focusedElem:e,selectionRange:s},ks=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(e=Rn,a&&(s=e.deletions,s!==null))for(c=0;c<s.length;c++)a&&vd(s[c]);if(e.alternate===null&&(e.flags&2)!==0)a&&T0(e),Tu(a);else{if(e.tag===22){if(s=e.alternate,e.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&vd(s),Tu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&T0(e),Tu(a);continue}}s=e.child,(e.subtreeFlags&n)!==0&&s!==null?(s.return=e,Rn=s):(a&&R0(e),Tu(a))}}ui=null}function Tu(e){for(;Rn!==null;){var n=Rn,a=e,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var g=Fr(n.type,u);a=c.getSnapshotBeforeUpdate(g,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){kt(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)eh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":eh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ma(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=ga(u.default,u.update),u!=="none"&&bs(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Rn=s;break}Rn=n.return}}function N0(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),s&4&&qo(5,a);break;case 1:if(ta(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(g){kt(a,a.return,g)}else{var u=Fr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(g){kt(a,a.return,g)}}s&64&&x0(a),s&512&&Qi(a,a.return);break;case 3:if(ta(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{lg(e,n)}catch(g){kt(a,a.return,g)}}break;case 27:n===null&&s&4&&E0(a);case 26:case 5:ta(e,a),n===null&&s&4&&fd(a),s&512&&Qi(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),s&4&&P0(e,a);break;case 13:ta(e,a),s&4&&I0(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ny.bind(null,a),zy(e,a))));break;case 22:if(s=a.memoizedState!==null||An,!s){var c=n!==null&&n.memoizedState!==null||Bt;n=An,u=Bt,An=s,(Bt=c)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),zi(e,a,s)):ta(e,a),An=n,Bt=u}break;case 30:ta(e,a),s&512&&Qi(a,a.return);break;case 7:s&512&&Qi(a,a.return);default:ta(e,a)}}function yd(e,n){for(e=e.child;e!==null;)U0(e,n),e=e.sibling}function U0(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=e.stateNode,c=e.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){kt(e,e.return,I)}Ed(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,lt=!0}catch(I){kt(e,e.return,I)}break;case 18:try{var A=e.stateNode;n?Tv(A,!0):Tv(e.stateNode,!1)}catch(I){kt(e,e.return,I)}break;case 22:case 23:e.memoizedState===null&&yd(e,n);break;default:yd(e,n)}}function Ed(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,s=n;switch(a.tag){case 4:U0(a,s);break e;case 22:a.memoizedState===null&&Ed(a,s);break e;default:Ed(a,s)}}e=e.sibling}}function L0(e){var n=e.alternate;n!==null&&(e.alternate=null,L0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ne(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var en=null,jn=!1;function Pi(e,n,a){for(a=a.child;a!==null;)O0(e,n,a),a=a.sibling}function O0(e,n,a){if(it&&typeof it.onCommitFiberUnmount=="function")try{it.onCommitFiberUnmount($e,a)}catch{}switch(a.tag){case 26:Bt||Pn(a,n),Pi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Bt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Bt||Pn(a,n),Wo(a);var s=en,u=jn;sr(a.type)&&(en=a.stateNode,jn=!1),Pi(e,n,a),Bv(a.stateNode,a.type,a.memoizedProps),en=s,jn=u;break;case 5:Bt||Pn(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),s=en,u=jn,en=null,Pi(e,n,a),en=s,jn=u,en!==null)if(jn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),lt=!0}catch(c){kt(a,n,c)}else try{en.removeChild(a.stateNode),lt=!0}catch(c){kt(a,n,c)}break;case 18:en!==null&&(jn?(e=en,Ev(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Xs(e)):Ev(en,a.stateNode));break;case 4:s=en,u=jn,en=a.stateNode.containerInfo,jn=!0,Pi(e,n,a),en=s,jn=u;break;case 0:case 11:case 14:case 15:$a(2,a,n),Bt||$a(4,a,n),Pi(e,n,a);break;case 1:Bt||(Pn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&S0(a,n,s)),Pi(e,n,a);break;case 21:Pi(e,n,a);break;case 22:Bt=(s=Bt)||a.memoizedState!==null,Pi(e,n,a),Bt=s;break;case 30:Pn(a,n),Pi(e,n,a);break;case 7:Bt||Pn(a,n),Pi(e,n,a);break;default:Pi(e,n,a)}}function P0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Xs(e)}catch(a){kt(n,n.return,a)}}}function I0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Xs(e)}catch(a){kt(n,n.return,a)}}function qM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new D0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new D0),n;default:throw Error(r(435,e.tag))}}function bu(e,n){var a=qM(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=iy.bind(null,e,s);s.then(u,u)}})}function Wn(e,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var c=s[u],g=e,A=n,I=A;e:for(;I!==null;){switch(I.tag){case 27:if(sr(I.type)){en=I.stateNode,jn=!1;break e}break;case 5:en=I.stateNode,jn=!1;break e;case 3:case 4:en=I.stateNode.containerInfo,jn=!0;break e}I=I.return}if(en===null)throw Error(r(160));O0(g,A,c),en=null,jn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)z0(n,e,a),n=n.sibling}var Ii=null;function z0(e,n,a){var s=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=e.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var g=s[c];g.ref.impl=g.nextImpl}Wn(n,e,a),Yn(e),u&4&&($a(3,e,e.return),qo(3,e),$a(5,e,e.return));break;case 1:Wn(n,e,a),Yn(e),u&512&&(Bt||s===null||Pn(s,s.return)),u&64&&An&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ii,Wn(n,e,a),Yn(e),u&512&&(Bt||s===null||Pn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=e.memoizedState,s===null)if(a===null)if(e.stateNode===null)if(An)e.stateNode=Sv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,u=c.ownerDocument||c;t:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[De]||s[xn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),In(s,n,a),s[xn]=e,Be(s),n=s;break e;case"link":if(c=Xv("link","href",u).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break t}}s=u.createElement(n),In(s,n,a),u.head.appendChild(s);break;case"meta":if(c=Xv("meta","content",u).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break t}}s=u.createElement(n),In(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[xn]=e,Be(s),n=s}e.stateNode=n}else An||oh(c,e.type,e.stateNode);else e.stateNode=kv(c,a,e.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Bt||n.parentNode.removeChild(n)):u.count--,a===null?An||oh(c,e.type,e.stateNode):kv(c,a,e.memoizedProps)):a===null&&e.stateNode!==null&&dd(e,e.memoizedProps,s.memoizedProps);break;case 27:Wn(n,e,a),Yn(e),u&512&&(Bt||s===null||Pn(s,s.return)),s!==null&&u&4&&dd(e,e.memoizedProps,s.memoizedProps);break;case 5:if(c=$i,$i=!1,Wn(n,e,a),$i=c,Yn(e),u&512&&(Bt||s===null||Pn(s,s.return)),e.flags&32){n=e.stateNode;try{os(n,""),lt=!0}catch(oe){kt(e,e.return,oe)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,dd(e,n,s!==null?s.memoizedProps:n)),u&1024&&(Sd=!0);break;case 6:if(Wn(n,e,a),Yn(e),u&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,lt=!0}catch(oe){kt(e,e.return,oe)}}break;case 3:if(lt=!1,Hu=null,c=Ii,Ii=nl(n.containerInfo),Wn(n,e,a),Ii=c,Yn(e),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Xs(n.containerInfo)}catch(oe){kt(e,e.return,oe)}Sd&&(Sd=!1,B0(e)),lt=!1;break;case 4:u=$i,$i=An,s=Tr(),c=Ii,Ii=nl(e.stateNode.containerInfo),Wn(n,e,a),Yn(e),Ii=c,lt&&Yo&&(Eu=!0),lt=s,$i=u;break;case 12:Wn(n,e,a),Yn(e);break;case 31:Wn(n,e,a),Yn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 13:Wn(n,e,a),Yn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Cu=he()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 22:c=e.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var A=An,I=Bt,J=$i;An=A||c,$i=J||c,Bt=I||g,Wn(n,e,a),Bt=I,$i=J,An=A,Yn(e),u&8192&&(n=e.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||g||An||Bt||(n=g||Bt,a=An,s=Bt,An=c||An,Bt=n,er(e,2),An=a,Bt=s),!c&&$i||yd(e,c)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bu(e,a))));break;case 19:Wn(n,e,a),Yn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 30:u&512&&(Bt||s===null||Pn(s,s.return)),u=Tr(),c=Yo,g=(a&335544064)===a,A=e.memoizedProps,Yo=g&&ga(A.default,A.update)!=="none",Wn(n,e,a),Yn(e),g&&s!==null&&lt&&(e.flags|=4),Yo=c,lt=u;break;case 21:break;case 7:u&512&&(Bt||s===null||Pn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:Wn(n,e,a),Yn(e)}}function Yn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(y0(s)){a=s;break}s=s.return}s=null;for(var u=e.return;u!==null;){if(cd(u)){var c=u.stateNode;s===null?s=[c]:s.push(c)}if(ud(u))break;u=u.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,I=hd(e);xu(e,I,A,g);break;case 5:var J=a.stateNode;a.flags&32&&(os(J,""),a.flags&=-33);var oe=hd(e);xu(e,oe,J,g);break;case 3:case 4:var Me=a.stateNode.containerInfo,K=hd(e);pd(e,K,Me,g);break;default:throw Error(r(161))}}catch(re){kt(e,e.return,re)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function B0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;B0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ks=!0,n.reset(),ks=!1),e=e.sibling}}function As(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)F0(n,e),n=n.sibling;else w0(n)}function F0(e,n){var a=e.alternate;if(a===null)md(e,!1);else switch(e.tag){case 3:if(Md=ea=!1,b0(),As(n,e),!ea&&!Eu){if(e=Ji,e!==null)for(var s=0;s<e.length;s+=3){a=e[s];var u=e[s+1];Av(a,e[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Md=!0}Ji=null;break;case 5:As(n,e);break;case 4:s=ea,ea=!1,As(n,e),ea&&(Eu=!0),ea=s;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?md(e,!1):As(n,e));break;case 30:s=ea,u=b0(),ea=!1,As(n,e),ea&&(e.flags|=4);var c=e.memoizedProps,g=e.stateNode;n=ma(c,g),g=ma(a.memoizedProps,g);var A=ga(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=e.child,Jn=0,n=xd(e,a,n,g,A,c,!0),Jn!==(c===null?0:c.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Ls(e,e.memoizedProps.onUpdate),Ji=u):u!==null&&(u.push.apply(u,Ji),Ji=u),ea=(e.flags&32)!==0?!0:s;break;default:As(n,e)}}function ta(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)N0(e,n.alternate,n),n=n.sibling}function er(e,n){for(e=e.child;e!==null;){var a=e,s=n;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),er(a,s);break;case 1:Pn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&S0(a,a.return,u),er(a,s);break;case 27:(s&2)!==0&&Bv(a.stateNode,a.type,a.memoizedProps);case 5:Pn(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),er(a,s);break;case 6:Wo(a);break;case 26:Pn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Bt||u.parentNode.removeChild(u),er(a,s);break;case 22:a.memoizedState===null&&er(a,s);break;case 30:Pn(a,a.return),er(a,s);break;case 7:Pn(a,a.return);default:er(a,s)}e=e.sibling}}function zi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=e,c=n,g=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:zi(u,c,a),qo(4,c);break;case 1:if(zi(u,c,a),s=c,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(oe){kt(s,s.return,oe)}if(s=c,u=s.updateQueue,u!==null){var I=s.stateNode;try{var J=u.shared.hiddenCallbacks;if(J!==null)for(u.shared.hiddenCallbacks=null,u=0;u<J.length;u++)og(J[u],I)}catch(oe){kt(s,s.return,oe)}}A&&g&64&&x0(c),Qi(c,c.return);break;case 27:(a&2)!==0&&E0(c);case 5:c.tag!==5&&c.tag!==27||M0(c),zi(u,c,a),A&&s===null&&g&4&&fd(c),Qi(c,c.return);break;case 6:M0(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||An||oh(nl(I.ownerDocument),c.type,I),zi(u,c,a),A&&s===null&&g&4&&fd(c),Qi(c,c.return);break;case 12:zi(u,c,a);break;case 31:zi(u,c,a),A&&g&4&&P0(u,c);break;case 13:zi(u,c,a),A&&g&4&&I0(u,c);break;case 22:c.memoizedState===null&&zi(u,c,a),Qi(c,c.return);break;case 30:zi(u,c,a),Qi(c,c.return);break;case 7:Qi(c,c.return);default:zi(u,c,a)}n=n.sibling}}function Td(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Uo(a))}function bd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Uo(e))}function Ai(e,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)H0(e,n,a,s),n=n.sibling;else u&&C0(n)}function H0(e,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&yu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(e,n,a,s),c&2048&&qo(9,n);break;case 1:Ai(e,n,a,s);break;case 3:Ai(e,n,a,s),u&&Md&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Uo(c)));break;case 12:if(c&2048){Ai(e,n,a,s),c=n.stateNode;try{var g=n.memoizedProps,A=g.id,I=g.onPostCommit;typeof I=="function"&&I(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(J){kt(n,n.return,J)}}else Ai(e,n,a,s);break;case 31:Ai(e,n,a,s);break;case 13:Ai(e,n,a,s);break;case 23:break;case 22:g=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&yu(A),g._visibility&2?Ai(e,n,a,s):Zo(e,n)):(u&&A!==null&&A.memoizedState!==null&&yu(n),g._visibility&2?Ai(e,n,a,s):(g._visibility|=2,Rs(e,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Td(A,n);break;case 24:Ai(e,n,a,s),c&2048&&bd(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(ji(c.child,!0),ji(n.child,!0))),Ai(e,n,a,s);break;default:Ai(e,n,a,s)}}function Rs(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=e,g=n,A=a,I=s,J=g.flags;switch(g.tag){case 0:case 11:case 15:Rs(c,g,A,I,u),qo(8,g);break;case 23:break;case 22:var oe=g.stateNode;g.memoizedState!==null?oe._visibility&2?Rs(c,g,A,I,u):Zo(c,g):(oe._visibility|=2,Rs(c,g,A,I,u)),u&&J&2048&&Td(g.alternate,g);break;case 24:Rs(c,g,A,I,u),u&&J&2048&&bd(g.alternate,g);break;default:Rs(c,g,A,I,u)}n=n.sibling}}function Zo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:Zo(a,s),u&2048&&Td(s.alternate,s);break;case 24:Zo(a,s),u&2048&&bd(s.alternate,s);break;default:Zo(a,s)}n=n.sibling}}var Hr=8192;function Gr(e,n,a){if(e.subtreeFlags&Hr)for(e=e.child;e!==null;)G0(e,n,a),e=e.sibling}function G0(e,n,a){switch(e.tag){case 26:Gr(e,n,a),e.flags&Hr&&(e.memoizedState!==null?Jy(a,Ii,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Zv(a,e)));break;case 5:Gr(e,n,a),e.flags&Hr&&(e=e.stateNode,(n&335544128)===n&&Zv(a,e));break;case 3:case 4:var s=Ii;Ii=nl(e.stateNode.containerInfo),Gr(e,n,a),Ii=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Hr,Hr=16777216,Gr(e,n,a),Hr=s):Gr(e,n,a));break;case 30:if((e.flags&Hr)!==0&&(s=e.memoizedProps.name,s!=null&&s!=="auto")){var u=e.stateNode;u.paired=null,ui===null&&(ui=new Map),ui.set(s,u)}Gr(e,n,a);break;default:Gr(e,n,a)}}function V0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Ko(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,X0(s,e)}V0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)k0(e),e=e.sibling}function k0(e){switch(e.tag){case 0:case 11:case 15:Ko(e),e.flags&2048&&$a(9,e,e.return);break;case 3:Ko(e);break;case 12:Ko(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Au(e)):Ko(e);break;default:Ko(e)}}function Au(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,X0(s,e)}V0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:$a(8,n,n.return),Au(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Au(n));break;default:Au(n)}e=e.sibling}}function X0(e,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:$a(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Rn=s;else e:for(a=e;Rn!==null;){s=Rn;var u=s.sibling,c=s.return;if(L0(s),s===a){Rn=null;break e}if(u!==null){u.return=c,Rn=u;break e}Rn=c}}}var WM={getCacheForType:function(e){var n=Un(pn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Un(pn).controller.signal}},YM=typeof WeakMap=="function"?WeakMap:Map,It=0,Kt=null,Tt=null,At=0,Vt=0,ci=null,tr=!1,Cs=!1,Ad=!1,ba=0,un=0,nr=0,Vr=0,Ru=0,fi=0,ws=0,Qo=null,$n=null,Rd=!1,Cu=0,q0=0,wu=1/0,Du=null,ir=null,rn=0,Bi=null,kr=null,na=0,Cd=0,wd=null,W0=null,Ds=null,Ns=null,Us=null,Jo=0,Nu=null;function di(){return(It&2)!==0&&At!==0?At&-At:Te.T!==null?Fd():So()}function Y0(){if(fi===0)if((At&536870912)===0||yt){var e=ri;ri<<=1,(ri&3932160)===0&&(ri=262144),fi=e}else fi=536870912;return e=Ln.current,e!==null&&(e.flags|=32),fi}function Ls(e,n){if(n!=null){var a=e.stateNode,s=a.ref;s===null&&(s=a.ref=Rv(ma(e.memoizedProps,a))),Ns===null&&(Ns=[]),Ns.push(n.bind(null,s))}}function ei(e,n,a){(e===Kt&&(Vt===2||Vt===9)||e.cancelPendingCommit!==null)&&(Os(e,0),ar(e,At,fi,!1)),Ba(e,a),((It&2)===0||e!==Kt)&&(e===Kt&&((It&2)===0&&(Vr|=a),un===4&&ar(e,At,fi,!1)),ia(e))}function Z0(e,n,a){if((It&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||za(e,n),u=s?QM(e,n):Nd(e,n,!0),c=s;do{if(u===0){Cs&&!s&&ar(e,n,0,!1);break}else{if(a=e.current.alternate,c&&!ZM(a)){u=Nd(e,n,!1),c=!1;continue}if(u===2){if(c=n,e.errorRecoveryDisabledLanes&c)var g=0;else g=e.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;e:{var A=e;u=Qo;var I=A.current.memoizedState.isDehydrated;if(I&&(Os(A,g).flags|=256),g=Nd(A,g,!1),g!==2&&g!==6){if(Ad&&!I){A.errorRecoveryDisabledLanes|=c,Vr|=c,u=4;break e}c=$n,$n=u,c!==null&&($n===null?$n=c:$n.push.apply($n,c))}u=g}if(c=!1,u!==2)continue}}if(u===1){Os(e,0),ar(e,n,0,!0);break}e:{switch(s=e,c=u,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ar(s,n,fi,!tr);break e;case 2:$n=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Cu+300-he(),10<u)){if(ar(s,n,fi,!tr),ts(s,0,!0)!==0)break e;na=n,s.timeoutHandle=Qd(K0.bind(null,s,a,$n,Du,Rd,n,fi,Vr,ws,tr,c,"Throttled",-0,0),u);break e}K0(s,a,$n,Du,Rd,n,fi,Vr,ws,tr,c,null,-0,0)}}break}while(!0);ia(e)}function K0(e,n,a,s,u,c,g,A,I,J,oe,Me,K,re){e.timeoutHandle=-1;var Ve=n.subtreeFlags,je=(c&335544064)===c;if(Me=null,(je||Ve&8192||(Ve&16785408)===16785408)&&(Me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yi},ui=null,G0(n,c,Me),je&&(Ve=Me,je=e.containerInfo,je=(je.nodeType===9?je:je.ownerDocument).__reactViewTransition,je!=null&&(Ve.count++,Ve.waitingForViewTransition=!0,Ve=rl.bind(Ve),je.finished.then(Ve,Ve))),Ve=(c&62914560)===c?Cu-he():(c&4194048)===c?q0-he():0,Ve=jy(Me,Ve),Ve!==null)){na=c,e.cancelPendingCommit=Ve(iv.bind(null,e,n,c,a,s,u,g,A,I,J,oe,Me,null,K,re)),ar(e,c,g,!J);return}iv(e,n,c,a,s,u,g,A,I,J,oe,Me)}function ZM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],c=u.getSnapshot;u=u.value;try{if(!oi(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ar(e,n,a,s){n=go(e,n),n&=~Ru,n&=~Vr,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var c=31-Ze(u),g=1<<c;s[c]=-1,u&=~g}a!==0&&vo(e,a,n)}function Uu(){return(It&6)===0?(jo(0),!1):!0}function Dd(){if(Tt!==null){if(Vt===0)var e=Tt.return;else e=Tt,xa=Dr=null,Bf(e),Ss=null,Po=0,e=Tt;for(;e!==null;)_0(e.alternate,e),e=e.return;Tt=null}}function Os(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,_y(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,Dd(),Kt=e,Tt=a=va(e.current,null),At=n,Vt=0,ci=null,tr=!1,Cs=za(e,n),Ad=!1,ws=fi=Ru=Vr=nr=un=0,$n=Qo=null,Rd=!1,ba=go(e,n),Hl(),a}function Q0(e,n){_t=null,Te.H=fu,n===xs||n===Jl?(n=ig(),Vt=3):n===bf?(n=ig(),Vt=4):Vt=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ci=n,Tt===null&&(un=1,du(e,yi(n,e.current)))}function J0(){var e=Ln.current;return e===null?!0:(At&4194048)===At?Hn===null:(At&62914560)===At||(At&536870912)!==0?e===Hn:!1}function j0(){var e=Te.H;return Te.H=fu,e===null?fu:e}function $0(){var e=Te.A;return Te.A=WM,e}function Lu(){un=4,tr||(At&4194048)!==At&&Ln.current!==null||(Cs=!0),(nr&134217727)===0&&(Vr&134217727)===0||Kt===null||ar(Kt,At,fi,!1)}function Nd(e,n,a){var s=It;It|=2;var u=j0(),c=$0();(Kt!==e||At!==n)&&(Du=null,Os(e,n)),n=!1;var g=un;e:do try{if(Vt!==0&&Tt!==null){var A=Tt,I=ci;switch(Vt){case 8:Dd(),g=6;break e;case 3:case 2:case 9:case 6:Ln.current===null&&(n=!0);var J=Vt;if(Vt=0,ci=null,Ps(e,A,I,J),a&&Cs){g=0;break e}break;default:J=Vt,Vt=0,ci=null,Ps(e,A,I,J)}}KM(),g=un;break}catch(oe){Q0(e,oe)}while(!0);return n&&e.shellSuspendCounter++,xa=Dr=null,It=s,Te.H=u,Te.A=c,Tt===null&&(Kt=null,At=0,Hl()),g}function KM(){for(;Tt!==null;)ev(Tt)}function QM(e,n){var a=It;It|=2;var s=j0(),u=$0();Kt!==e||At!==n?(Du=null,wu=he()+500,Os(e,n)):Cs=za(e,n);e:do try{if(Vt!==0&&Tt!==null){n=Tt;var c=ci;t:switch(Vt){case 1:Vt=0,ci=null,Ps(e,n,c,1);break;case 2:case 9:if(tg(c)){Vt=0,ci=null,tv(n);break}n=function(){Vt!==2&&Vt!==9||Kt!==e||(Vt=7),ia(e)},c.then(n,n);break e;case 3:Vt=7;break e;case 4:Vt=5;break e;case 7:tg(c)?(Vt=0,ci=null,tv(n)):(Vt=0,ci=null,Ps(e,n,c,7));break;case 5:var g=null;switch(Tt.tag){case 26:g=Tt.memoizedState;case 5:case 27:var A=Tt;if(g?Wv(g):A.stateNode.complete){Vt=0,ci=null;var I=A.sibling;if(I!==null)Tt=I;else{var J=A.return;J!==null?(Tt=J,Ou(J)):Tt=null}break t}}Vt=0,ci=null,Ps(e,n,c,5);break;case 6:Vt=0,ci=null,Ps(e,n,c,6);break;case 8:Dd(),un=6;break e;default:throw Error(r(462))}}JM();break}catch(oe){Q0(e,oe)}while(!0);return xa=Dr=null,Te.H=s,Te.A=u,It=a,Tt!==null?0:(Kt=null,At=0,Hl(),un)}function JM(){for(;Tt!==null&&!Ue();)ev(Tt)}function ev(e){var n=g0(e.alternate,e,ba);e.memoizedProps=e.pendingProps,n===null?Ou(e):Tt=n}function tv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=u0(a,n,n.pendingProps,n.type,void 0,At);break;case 11:n=u0(a,n,n.pendingProps,n.type.render,n.ref,At);break;case 5:Bf(n);var s=n;s===bn&&(yt?(Wl(s),s.tag===5&&s.stateNode!=null&&(Qt=s.stateNode)):(Wl(s),yt=!0));default:_0(a,n),n=Tt=Xm(n,ba),n=g0(a,n,ba)}e.memoizedProps=e.pendingProps,n===null?Ou(e):Tt=n}function Ps(e,n,a,s){xa=Dr=null,Bf(n),Ss=null,Po=0;var u=n.return;try{if(BM(e,u,n,a,At)){un=1,du(e,yi(a,e.current)),Tt=null;return}}catch(c){if(u!==null)throw Tt=u,c;un=1,du(e,yi(a,e.current)),Tt=null;return}n.flags&32768?(yt||s===1?e=!0:Cs||(At&536870912)!==0?e=!1:(tr=e=!0,(s===2||s===9||s===3||s===6)&&(s=Ln.current,s!==null&&s.tag===13&&(s.flags|=16384))),nv(n,e)):Ou(n)}function Ou(e){var n=e;do{if((n.flags&32768)!==0){nv(n,tr);return}e=n.return;var a=VM(n.alternate,n,ba);if(a!==null){Tt=a;return}if(n=n.sibling,n!==null){Tt=n;return}Tt=n=e}while(n!==null);un===0&&(un=5)}function nv(e,n){do{var a=kM(e.alternate,e);if(a!==null){a.flags&=32767,Tt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Tt=e;return}Tt=e=a}while(e!==null);un=6,Tt=null}function iv(e,n,a,s,u,c,g,A,I,J,oe,Me){e.cancelPendingCommit=null;do Pu();while(rn!==0);if((It&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===Kt&&(Tt=Kt=null,At=0),kr=n,Bi=e,na=a,wd=u,W0=s,jM(e,n,a,g,A,I,Me)}}function jM(e,n,a,s,u,c,g){var A=n.lanes|n.childLanes;if(Cd=A,A|=df,as(e,a,A,s,u,c),Ns=null,(a&335544064)===a?(Us=AM(e),s=10262):(Us=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(e.callbackNode=null,e.callbackPriority=0,ay(ve,function(){return Pd(),null})):(e.callbackNode=null,e.callbackPriority=0),Su=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Te.T,Te.T=null,u=ke.p,ke.p=2,c=It,It|=4;try{XM(e,n,a)}finally{It=c,ke.p=u,Te.T=s}}rn=1,Su?Ds=Ty(g,e.containerInfo,Us,Ud,Ld,ey,Od,Pd,$M):(Ud(),Ld(),Od())}function $M(e){if(rn!==0){var n=Bi.onRecoverableError;n(e,{componentStack:null})}}function ey(){rn===3&&(rn=0,F0(kr,Bi),rn=4)}function Ud(){if(rn===1){rn=0;var e=Bi,n=kr,a=na,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Te.T,Te.T=null;var u=ke.p;ke.p=2;var c=It;It|=4;try{Yo=Eu=!1,z0(n,e,a),a=Yd;var g=Om(e.containerInfo),A=a.focusedElem,I=a.selectionRange;if(g!==A&&A&&A.ownerDocument&&Lm(A.ownerDocument.documentElement,A)){if(I!==null&&of(A)){var J=I.start,oe=I.end;if(oe===void 0&&(oe=J),"selectionStart"in A)A.selectionStart=J,A.selectionEnd=Math.min(oe,A.value.length);else{var Me=A.ownerDocument||document,K=Me&&Me.defaultView||window;if(K.getSelection){var re=K.getSelection(),Ve=A.textContent.length,je=Math.min(I.start,Ve),xt=I.end===void 0?je:Math.min(I.end,Ve);!re.extend&&je>xt&&(g=xt,xt=je,je=g);var Q=Um(A,je),V=Um(A,xt);if(Q&&V&&(re.rangeCount!==1||re.anchorNode!==Q.node||re.anchorOffset!==Q.offset||re.focusNode!==V.node||re.focusOffset!==V.offset)){var ee=Me.createRange();ee.setStart(Q.node,Q.offset),re.removeAllRanges(),je>xt?(re.addRange(ee),re.extend(V.node,V.offset)):(ee.setEnd(V.node,V.offset),re.addRange(ee))}}}}for(Me=[],re=A;re=re.parentNode;)re.nodeType===1&&Me.push({element:re,left:re.scrollLeft,top:re.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<Me.length;A++){var xe=Me[A];xe.element.scrollLeft=xe.left,xe.element.scrollTop=xe.top}}ks=!!Wd,Yd=Wd=null}finally{It=c,ke.p=u,Te.T=s}}e.current=n,rn=2}}function Ld(){if(rn===2){rn=0;var e=Bi,n=kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Te.T,Te.T=null;var s=ke.p;ke.p=2;var u=It;It|=4;try{N0(e,n.alternate,n)}finally{It=u,ke.p=s,Te.T=a}}rn=3}}function Od(){if(rn===4||rn===3){rn=0;var e=Ds;Ds=null,ze();var n=Bi,a=kr,s=na,u=W0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?rn=5:(rn=0,kr=Bi=null,av(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ir=null),rs(s),a=a.stateNode,it&&typeof it.onCommitFiberRoot=="function")try{it.onCommitFiberRoot($e,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Te.T,c=ke.p,ke.p=2,Te.T=null;try{for(var g=n.onRecoverableError,A=0;A<u.length;A++){var I=u[A];g(I.value,{componentStack:I.stack})}}finally{Te.T=a,ke.p=c}}if(u=Ns,g=Us,Us=null,u!==null&&(Ns=null,g===null&&(g=[]),e!==null))for(I=0;I<u.length;I++)a=(0,u[I])(g),a!==void 0&&e.finished.finally(a);(na&3)!==0&&Pu(),ia(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Nu?Jo++:(Jo=0,Nu=n):(Jo=0,Nu=null),jo(0)}}function av(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Uo(n)))}function Pu(){return Ds!==null&&(Ds.skipTransition(),Ds=null),Ud(),Ld(),Od(),Pd()}function Pd(){if(rn!==5)return!1;var e=Bi,n=Cd;Cd=0;var a=rs(na),s=Te.T,u=ke.p;try{ke.p=32>a?32:a,Te.T=null,a=wd,wd=null;var c=Bi,g=na;if(rn=0,kr=Bi=null,na=0,(It&6)!==0)throw Error(r(331));var A=It;if(It|=4,k0(c.current),H0(c,c.current,g,a),It=A,jo(0,!1),it&&typeof it.onPostCommitFiberRoot=="function")try{it.onPostCommitFiberRoot($e,c)}catch{}return!0}finally{ke.p=u,Te.T=s,av(e,n)}}function rv(e,n,a){n=yi(a,n),n=jf(e.stateNode,n,2),e=Ka(e,n,2),e!==null&&(Ba(e,2),ia(e))}function kt(e,n,a){if(e.tag===3)rv(e,e,a);else for(;n!==null;){if(n.tag===3){rv(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ir===null||!ir.has(s))){e=yi(a,e),a=t0(2),s=Ka(n,a,2),s!==null&&(n0(a,s,n,e),Ba(s,2),ia(s));break}}n=n.return}}function Id(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new YM;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Ad=!0,u.add(a),e=ty.bind(null,e,n,a),n.then(e,e))}function ty(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Kt===e&&(At&a)===a&&((un===4||un===3&&(At&62914560)===At&&300>he()-Cu)&&(It&2)===0?Os(e,0):Ru|=a,ws===At&&(ws=0)),ia(e)}function sv(e,n){n===0&&(n=ns()),e=Rr(e,n),e!==null&&(Ba(e,n),ia(e))}function ny(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),sv(e,a)}function iy(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),sv(e,a)}function ay(e,n){return Re(e,n)}var Is=null,zs=null,zd=!1,Iu=!1,Bd=!1,rr=0;function ia(e){e!==zs&&e.next===null&&(zs===null?Is=zs=e:zs=zs.next=e),Iu=!0,zd||(zd=!0,sy())}function jo(e,n){if(!Bd&&Iu){Bd=!0;do for(var a=!1,s=Is;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var c=0;else{var g=s.suspendedLanes,A=s.pingedLanes;c=(1<<31-Ze(42|e)+1)-1,c&=u&~(g&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,cv(s,c))}else c=At,c=ts(s,s===Kt?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||za(s,c)||(a=!0,cv(s,c));s=s.next}while(a);Bd=!1}}function ry(){ov()}function ov(){Iu=zd=!1;var e=0;rr!==0&&vy()&&(e=rr);for(var n=he(),a=null,s=Is;s!==null;){var u=s.next,c=lv(s,n);c===0?(s.next=null,a===null?Is=u:a.next=u,u===null&&(zs=a)):(a=s,(e!==0||(c&3)!==0)&&(Iu=!0)),s=u}rn!==0&&rn!==5||jo(e),rr!==0&&(rr=0)}function lv(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,c=e.pendingLanes&-62914561;0<c;){var g=31-Ze(c),A=1<<g,I=u[g];I===-1?((A&a)===0||(A&s)!==0)&&(u[g]=da(A,n)):I<=n&&(e.expiredLanes|=A),c&=~A}if(n=Kt,a=At,a=ts(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Vt===2||Vt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&Ee(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||za(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&Ee(s),rs(a)){case 2:case 8:a=B;break;case 32:a=ve;break;case 268435456:a=Oe;break;default:a=ve}return s=uv.bind(null,e),a=Re(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&Ee(s),e.callbackPriority=2,e.callbackNode=null,2}function uv(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Pu()&&e.callbackNode!==a)return null;var s=At;return s=ts(e,e===Kt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Z0(e,s,n),lv(e,he()),e.callbackNode!=null&&e.callbackNode===a?uv.bind(null,e):null)}function cv(e,n){if(Pu())return null;Z0(e,n,!0)}function sy(){xy(function(){(It&6)!==0?Re(Le,ry):ov()})}function Fd(){if(rr===0){var e=Lr;e===0&&(e=tn,tn<<=1,(tn&261888)===0&&(tn=256)),rr=e}return rr}function fv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ul(e)}function oy(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var c=fv((u[Nn]||null).action),g=s.submitter;g&&(n=(n=g[Nn]||null)?fv(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var A=new Il("action","action",null,s,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(rr!==0){var I=new FormData(u,g);Yf(a,{pending:!0,data:I,method:u.method,action:c},null,I)}}else typeof c=="function"&&(A.preventDefault(),I=new FormData(u,g),Yf(a,{pending:!0,data:I,method:u.method,action:c},c,I))},currentTarget:u}]})}}for(var Hd=0;Hd<ff.length;Hd++){var Gd=ff[Hd],ly=Gd.toLowerCase(),uy=Gd[0].toUpperCase()+Gd.slice(1);Oi(ly,"on"+uy)}Oi(zm,"onAnimationEnd"),Oi(Bm,"onAnimationIteration"),Oi(Fm,"onAnimationStart"),Oi("dblclick","onDoubleClick"),Oi("focusin","onFocus"),Oi("focusout","onBlur"),Oi(_M,"onTransitionRun"),Oi(xM,"onTransitionStart"),Oi(SM,"onTransitionCancel"),Oi(Hm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),wt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wt("onBeforeInput",["compositionend","keypress","textInput","paste"]),wt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function dv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;e:{var c=void 0;if(n)for(var g=s.length-1;0<=g;g--){var A=s[g],I=A.instance,J=A.currentTarget;if(A=A.listener,I!==c&&u.isPropagationStopped())break e;c=A,u.currentTarget=J;try{c(u)}catch(oe){Fl(oe)}u.currentTarget=null,c=I}else for(g=0;g<s.length;g++){if(A=s[g],I=A.instance,J=A.currentTarget,A=A.listener,I!==c&&u.isPropagationStopped())break e;c=A,u.currentTarget=J;try{c(u)}catch(oe){Fl(oe)}u.currentTarget=null,c=I}}}}function bt(e,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var s=e+"__bubble";a.has(s)||(hv(n,e,2,!1),a.add(s))}function Vd(e,n,a){var s=0;n&&(s|=4),hv(a,e,s,n)}var zu="_reactListening"+Math.random().toString(36).slice(2);function kd(e){if(!e[zu]){e[zu]=!0,nn.forEach(function(a){a!=="selectionchange"&&(cy.has(a)||Vd(a,!1,e),Vd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[zu]||(n[zu]=!0,Vd("selectionchange",!1,n))}}function hv(e,n,a,s){switch(n_(n)){case 2:var u=nE;break;case 8:u=iE;break;default:u=uh}a=u.bind(null,n,a,e),u=void 0,!Qc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Xd(e,n,a,s,u){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var A=s.stateNode.containerInfo;if(A===u)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===u)return;g=g.return}for(;A!==null;){if(g=Ge(A),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=c=g;continue e}A=A.parentNode}}s=s.return}hm(function(){var J=c,oe=Zc(a),Me=[];e:{var K=Gm.get(e);if(K!==void 0){var re=Il,Ve=e;switch(e){case"keypress":if(Ol(a)===0)break e;case"keydown":case"keyup":re=ZS;break;case"focusin":Ve="focus",re=ef;break;case"focusout":Ve="blur",re=ef;break;case"beforeblur":case"afterblur":re=ef;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":re=gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":re=IS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":re=$S;break;case zm:case Bm:case Fm:re=FS;break;case Hm:re=tM;break;case"scroll":case"scrollend":re=OS;break;case"wheel":re=iM;break;case"copy":case"cut":case"paste":re=GS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":re=_m;break;case"submit":re=JS;break;case"toggle":case"beforetoggle":re=rM}var je=(n&4)!==0,xt=!je&&(e==="scroll"||e==="scrollend"),Q=je?K!==null?K+"Capture":null:K;je=[];for(var V=J,ee;V!==null;){var xe=V;if(ee=xe.stateNode,xe=xe.tag,xe!==5&&xe!==26&&xe!==27||ee===null||Q===null||(xe=Mo(V,Q),xe!=null&&je.push(el(V,xe,ee))),xt)break;V=V.return}0<je.length&&(K=new re(K,Ve,null,a,oe),Me.push({event:K,listeners:je}))}}if((n&7)===0){e:{if(re=e==="mouseover"||e==="pointerover",K=e==="mouseout"||e==="pointerout",re&&a!==Yc&&(Ve=a.relatedTarget||a.fromElement)&&(Ge(Ve)||Ve[R]))break e;(K||re)&&(Ve=oe.window===oe?oe:(re=oe.ownerDocument)?re.defaultView||re.parentWindow:window,K?(re=a.relatedTarget||a.toElement,K=J,re=re?Ge(re):null,re!==null&&(xt=f(re),je=re.tag,re!==xt||je!==5&&je!==27&&je!==6)&&(re=null)):(K=null,re=J),K!==re&&(je=gm,xe="onMouseLeave",Q="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(je=_m,xe="onPointerLeave",Q="onPointerEnter",V="pointer"),xt=K==null?Ve:rt(K),ee=re==null?Ve:rt(re),Ve=new je(xe,V+"leave",K,a,oe),Ve.target=xt,Ve.relatedTarget=ee,xe=null,Ge(oe)===J&&(je=new je(Q,V+"enter",re,a,oe),je.target=ee,je.relatedTarget=xt,xe=je),xt=xe,je=K&&re?P(K,re,fy):null,K!==null&&pv(Me,Ve,K,je,!1),re!==null&&xt!==null&&pv(Me,xt,re,je,!0)))}e:{if(K=J?rt(J):window,re=K.nodeName&&K.nodeName.toLowerCase(),re==="select"||re==="input"&&K.type==="file")var Ke=Am;else if(Tm(K))if(Rm)Ke=mM;else{Ke=hM;var Rt=dM}else re=K.nodeName,!re||re.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?J&&Wc(J.elementType)&&(Ke=Am):Ke=pM;if(Ke&&(Ke=Ke(e,J))){bm(Me,Ke,a,oe);break e}Rt&&Rt(e,K,J)}switch(Rt=J?rt(J):window,e){case"focusin":(Tm(Rt)||Rt.contentEditable==="true")&&(fs=Rt,lf=J,wo=null);break;case"focusout":wo=lf=fs=null;break;case"mousedown":uf=!0;break;case"contextmenu":case"mouseup":case"dragend":uf=!1,Pm(Me,a,oe);break;case"selectionchange":if(vM)break;case"keydown":case"keyup":Pm(Me,a,oe)}var tt;if(nf)e:{switch(e){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else cs?ym(e,a)&&(st="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(xm&&a.locale!=="ko"&&(cs||st!=="onCompositionStart"?st==="onCompositionEnd"&&cs&&(tt=pm()):(Ha=oe,Jc="value"in Ha?Ha.value:Ha.textContent,cs=!0)),Rt=Bu(J,st),0<Rt.length&&(st=new vm(st,e,null,a,oe),Me.push({event:st,listeners:Rt}),tt?st.data=tt:(tt=Em(a),tt!==null&&(st.data=tt)))),(tt=oM?lM(e,a):uM(e,a))&&(st=Bu(J,"onBeforeInput"),0<st.length&&(Rt=new vm("onBeforeInput","beforeinput",null,a,oe),Me.push({event:Rt,listeners:st}),Rt.data=tt)),oy(Me,e,J,a,oe)}dv(Me,n)})}function el(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Bu(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Mo(e,a),u!=null&&s.unshift(el(e,u,c)),u=Mo(e,n),u!=null&&s.push(el(e,u,c))),e.tag===3)return s;e=e.return}return[]}function fy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function pv(e,n,a,s,u){for(var c=n._reactName,g=[];a!==null&&a!==s;){var A=a,I=A.alternate,J=A.stateNode;if(A=A.tag,I!==null&&I===s)break;A!==5&&A!==26&&A!==27||J===null||(I=J,u?(J=Mo(a,c),J!=null&&g.unshift(el(a,J,I))):u||(J=Mo(a,c),J!=null&&g.push(el(a,J,I)))),a=a.return}g.length!==0&&e.push({event:n,listeners:g})}var dy=/\r\n?/g,hy=/\u0000|\uFFFD/g;function mv(e){return(typeof e=="string"?e:""+e).replace(dy,`
`).replace(hy,"")}function gv(e,n){return n=mv(n),mv(e)===n}function Xt(e,n,a,s,u,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||os(e,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&os(e,""+s);else return;break;case"className":_i(e,"class",s);break;case"tabIndex":_i(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":_i(e,a,s);break;case"style":fm(e,s,c);return;case"data":if(n!=="object"){_i(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Ul(s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Xt(e,n,"name",u.name,u,null),Xt(e,n,"formEncType",u.formEncType,u,null),Xt(e,n,"formMethod",u.formMethod,u,null),Xt(e,n,"formTarget",u.formTarget,u,null)):(Xt(e,n,"encType",u.encType,u,null),Xt(e,n,"method",u.method,u,null),Xt(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Ul(s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=Yi);return;case"onScroll":s!=null&&bt("scroll",e);return;case"onScrollEnd":s!=null&&bt("scrollend",e);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));c?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Ul(s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":bt("beforetoggle",e),bt("toggle",e),si(e,"popover",s);break;case"xlinkActuate":gt(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":gt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":gt(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":gt(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":gt(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":gt(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":gt(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":gt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":gt(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":si(e,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=US.get(a)||a,si(e,a,s);else return}lt=!0}function qd(e,n,a,s,u,c){switch(a){case"style":fm(e,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));c?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof s=="string")os(e,s);else if(typeof s=="number"||typeof s=="bigint")os(e,""+s);else return;break;case"onScroll":s!=null&&bt("scroll",e);return;case"onScrollEnd":s!=null&&bt("scrollend",e);return;case"onClick":s!=null&&(e.onclick=Yi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=e[Nn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(c,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(c,s,u);break e}lt=!0,a in e?e[a]=s:s===!0?e.setAttribute(a,""):si(e,a,s)}return}lt=!0}function In(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":bt("error",e),bt("load",e);var s=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xt(e,n,c,g,a,null)}}u&&Xt(e,n,"srcSet",a.srcSet,a,null),s&&Xt(e,n,"src",a.src,a,null);return;case"input":bt("invalid",e);var A=c=g=u=null,I=null,J=null;for(s in a)if(a.hasOwnProperty(s)){var oe=a[s];if(oe!=null)switch(s){case"name":u=oe;break;case"type":g=oe;break;case"checked":I=oe;break;case"defaultChecked":J=oe;break;case"value":c=oe;break;case"defaultValue":A=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(r(137,n));break;default:Xt(e,n,s,oe,a,null)}}om(e,c,A,I,J,g,u,!1);return;case"select":bt("invalid",e),s=g=c=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":c=A;break;case"defaultValue":g=A;break;case"multiple":s=A;default:Xt(e,n,u,A,a,null)}n=c,a=g,e.multiple=!!s,n!=null?ss(e,!!s,n,!1):a!=null&&ss(e,!!s,a,!0);return;case"textarea":bt("invalid",e),c=u=s=null;for(g in a)if(a.hasOwnProperty(g)&&(A=a[g],A!=null))switch(g){case"value":s=A;break;case"defaultValue":u=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Xt(e,n,g,A,a,null)}um(e,s,u,c);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":Xt(e,n,I,s,a,null));return;case"dialog":bt("beforetoggle",e),bt("toggle",e),bt("cancel",e),bt("close",e);break;case"iframe":case"object":bt("load",e);break;case"video":case"audio":for(s=0;s<$o.length;s++)bt($o[s],e);break;case"image":bt("error",e),bt("load",e);break;case"details":bt("toggle",e);break;case"embed":case"source":case"link":bt("error",e),bt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(s=a[J],s!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xt(e,n,J,s,a,null)}return;default:if(Wc(n)){for(oe in a)a.hasOwnProperty(oe)&&(s=a[oe],s!==void 0&&qd(e,n,oe,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&Xt(e,n,A,s,a,null))}var py={};function my(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,g=null,A=null,I=null,J=null,oe=null;for(re in a){var Me=a[re];if(a.hasOwnProperty(re)&&Me!=null)switch(re){case"checked":break;case"value":break;case"defaultValue":I=Me;default:s.hasOwnProperty(re)||Xt(e,n,re,null,s,Me)}}for(var K in s){var re=s[K];if(Me=a[K],s.hasOwnProperty(K)&&(re!=null||Me!=null))switch(K){case"type":re!==Me&&(lt=!0),c=re;break;case"name":re!==Me&&(lt=!0),u=re;break;case"checked":re!==Me&&(lt=!0),J=re;break;case"defaultChecked":re!==Me&&(lt=!0),oe=re;break;case"value":re!==Me&&(lt=!0),g=re;break;case"defaultValue":re!==Me&&(lt=!0),A=re;break;case"children":case"dangerouslySetInnerHTML":if(re!=null)throw Error(r(137,n));break;default:re!==Me&&Xt(e,n,K,re,s,Me)}}Xc(e,g,A,I,J,oe,c,u);return;case"select":re=g=A=K=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":re=I;default:s.hasOwnProperty(c)||Xt(e,n,c,null,s,I)}for(u in s)if(c=s[u],I=a[u],s.hasOwnProperty(u)&&(c!=null||I!=null))switch(u){case"value":c!==I&&(lt=!0),K=c;break;case"defaultValue":c!==I&&(lt=!0),A=c;break;case"multiple":c!==I&&(lt=!0),g=c;default:c!==I&&Xt(e,n,u,c,s,I)}n=A,a=g,s=re,K!=null?ss(e,!!a,K,!1):!!s!=!!a&&(n!=null?ss(e,!!a,n,!0):ss(e,!!a,a?[]:"",!1));return;case"textarea":re=K=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Xt(e,n,A,null,s,u)}for(g in s)if(u=s[g],c=a[g],s.hasOwnProperty(g)&&(u!=null||c!=null))switch(g){case"value":u!==c&&(lt=!0),K=u;break;case"defaultValue":u!==c&&(lt=!0),re=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==c&&Xt(e,n,g,u,s,c)}lm(e,K,re);return;case"option":for(var Ve in a)K=a[Ve],a.hasOwnProperty(Ve)&&K!=null&&!s.hasOwnProperty(Ve)&&(Ve==="selected"?e.selected=!1:Xt(e,n,Ve,null,s,K));for(I in s)K=s[I],re=a[I],s.hasOwnProperty(I)&&K!==re&&(K!=null||re!=null)&&(I==="selected"?(K!==re&&(lt=!0),e.selected=K&&typeof K!="function"&&typeof K!="symbol"):Xt(e,n,I,K,s,re));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var je in a)K=a[je],a.hasOwnProperty(je)&&K!=null&&!s.hasOwnProperty(je)&&Xt(e,n,je,null,s,K);for(J in s)if(K=s[J],re=a[J],s.hasOwnProperty(J)&&K!==re&&(K!=null||re!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(r(137,n));break;default:Xt(e,n,J,K,s,re)}return;default:if(Wc(n)){for(var xt in a)K=a[xt],a.hasOwnProperty(xt)&&K!==void 0&&!s.hasOwnProperty(xt)&&qd(e,n,xt,void 0,s,K);for(oe in s)K=s[oe],re=a[oe],!s.hasOwnProperty(oe)||K===re||K===void 0&&re===void 0||qd(e,n,oe,K,s,re);return}}for(var Q in a)K=a[Q],a.hasOwnProperty(Q)&&K!=null&&!s.hasOwnProperty(Q)&&Xt(e,n,Q,null,s,K);for(Me in s)K=s[Me],re=a[Me],!s.hasOwnProperty(Me)||K===re||K==null&&re==null||Xt(e,n,Me,K,s,re)}function vv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function gy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],c=u.transferSize,g=u.initiatorType,A=u.duration;if(c&&A&&vv(g)){for(g=0,A=u.responseEnd,s+=1;s<a.length;s++){var I=a[s],J=I.startTime;if(J>A)break;var oe=I.transferSize,Me=I.initiatorType;oe&&vv(Me)&&(I=I.responseEnd,g+=oe*(I<A?1:(A-J)/(I-J)))}if(--s,n+=8*(c+g)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wd=null,Yd=null;function tl(e){return e.nodeType===9?e:e.ownerDocument}function _v(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Sv(e,n,a,s){return a=tl(a).createElement(e),a[xn]=s,a[Nn]=n,In(a,e,n),Be(a),a}function Zd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kd=null;function vy(){var e=window.event;return e&&e.type==="popstate"?e===Kd?!1:(Kd=e,!0):(Kd=null,!1)}var Qd=typeof setTimeout=="function"?setTimeout:void 0,_y=typeof clearTimeout=="function"?clearTimeout:void 0,Mv=typeof Promise=="function"?Promise:void 0,yv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qd,xy=typeof queueMicrotask=="function"?queueMicrotask:typeof Mv<"u"?function(e){return Mv.resolve(null).then(e).catch(Sy)}:Qd;function Sy(e){setTimeout(function(){throw e})}function sr(e){return e==="head"}function Ev(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),Xs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ah(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ah(a);for(var c=a.firstChild;c;){var g=c.nextSibling,A=c.nodeName;c[De]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&ah(e.ownerDocument.body);a=u}while(a);Xs(n)}function Tv(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function bv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&s++}s===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Av(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function My(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Jd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return My(n,a,e)}function yy(e){return e.documentElement.clientHeight}function Ey(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ty(e,n,a,s,u,c,g,A,I){var J=n.nodeType===9?n:n.ownerDocument;try{var oe=J.startViewTransition({update:function(){var K=J.defaultView,re=K.navigation&&K.navigation.transition,Ve=J.fonts.status;s();var je=[];if(Ve==="loaded"&&(yy(J),J.fonts.status==="loading"&&je.push(J.fonts.ready)),Ve=je.length,e!==null)for(var xt=e.suspenseyImages,Q=0,V=0;V<xt.length;V++){var ee=xt[V];if(!ee.complete){var xe=ee.getBoundingClientRect();if(0<xe.bottom&&0<xe.right&&xe.top<K.innerHeight&&xe.left<K.innerWidth){if(Q+=Yv(ee),Q>Gu){je.length=Ve;break}ee=new Promise(Ey.bind(ee)),je.push(ee)}}}if(0<je.length)return K=Promise.race([Promise.all(je),new Promise(function(Ke){return setTimeout(Ke,500)})]).then(u,u),(re?Promise.allSettled([re.finished,K]):K).then(c,c);if(u(),re)return re.finished.then(c,c);c()},types:a});J.__reactViewTransition=oe;var Me=[];return oe.ready.then(function(){for(var K=J.documentElement.getAnimations({subtree:!0}),re=0;re<K.length;re++){var Ve=K[re],je=Ve.effect,xt=je.pseudoElement;if(xt!=null&&xt.startsWith("::view-transition")){Me.push(Ve),Ve=je.getKeyframes();for(var Q=xt=void 0,V=!0,ee=0;ee<Ve.length;ee++){var xe=Ve[ee],Ke=xe.width;if(xt===void 0)xt=Ke;else if(xt!==Ke){V=!1;break}if(Ke=xe.height,Q===void 0)Q=Ke;else if(Q!==Ke){V=!1;break}delete xe.width,delete xe.height,xe.transform==="none"&&delete xe.transform}V&&xt!==void 0&&Q!==void 0&&(je.setKeyframes(Ve),V=getComputedStyle(je.target,je.pseudoElement),V.width!==xt||V.height!==Q)&&(V=Ve[0],V.width=xt,V.height=Q,V=Ve[Ve.length-1],V.width=xt,V.height=Q,je.setKeyframes(Ve))}}g()},function(K){J.__reactViewTransition===oe&&(J.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&I(K)}finally{s(),u(),g()}}),oe.finished.finally(function(){for(var K=0;K<Me.length;K++)Me[K].cancel();J.__reactViewTransition===oe&&(J.__reactViewTransition=null),A()}),oe}catch{return s(),u(),g(),null}}function Xr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Xr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Xr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===e&&c.pseudoElement===n&&s.push(a[u])}return s},Xr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Rv(e){return{name:e,group:new Xr("group",e),imagePair:new Xr("image-pair",e),old:new Xr("old",e),new:new Xr("new",e)}}function hi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(e,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(wv(c,e,n,a)===-1){var g=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(I){g.removeEventListener(e,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(u=g.removeEventListener.bind(g,e,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Bs(a),c.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),v(this._fragmentFiber.child,!1,by,e,A,s)}this._eventListeners=c}};function by(e,n,a,s){return M(e).addEventListener(n,a,s),!1}hi.prototype.removeEventListener=function(e,n,a){var s=this._eventListeners;if(s!==null&&(n=wv(s,e,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var c=u.cleanup;u=Bs(u.optionsOrUseCapture),v(this._fragmentFiber.child,!1,Ay,e,a,u),s.splice(n,1),c!==null&&c()}};function Ay(e,n,a,s){return M(e).removeEventListener(n,a,s),!1}function Bs(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Cv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function wv(e,n,a,s){if(e.length===0)return-1;s=Cv(s);for(var u=0;u<e.length;u++){var c=e[u];if(c.type===n&&c.listener===a&&Cv(c.optionsOrUseCapture)===s)return u}return-1}hi.prototype.dispatchEvent=function(e){var n=S(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];s.addEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture))}if(n.appendChild(s),e=s.dispatchEvent(e),a)for(u=0;u<a.length;u++)c=a[u],s.removeEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture));return n.removeChild(s),e}return n.dispatchEvent(e)},hi.prototype.focus=function(e){v(this._fragmentFiber.child,!0,Dv,e,void 0,void 0)};function Dv(e,n){return e.tag===6?!1:(e=M(e),By(e,n))}hi.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,jd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Dv(n[a],e);a--);};function jd(e,n){return n.push(e),!1}hi.prototype.blur=function(){var e=S(this._fragmentFiber);e!==null&&(e=M(e),e=tl(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,Ry,e,void 0,void 0))};function Ry(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}hi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,Cy,e,void 0,void 0)};function Cy(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}hi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,wy,e,void 0,void 0);for(var a=n=0;a<Fi.length;a++){var s=Fi[a];s.fragmentInstance===this&&s.observer===e?e.unobserve(s.instance):Fi[n++]=s}Fi.length=n}};function wy(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Fi=[],$d=!1;function Dy(e,n,a){Fi.push({fragmentInstance:e,observer:n,instance:a}),$d||($d=!0,Fy(function(){$d=!1;var s=Fi;Fi=[];for(var u=0;u<s.length;u++){var c=s[u];c.observer.unobserve(c.instance)}}))}hi.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,Ny,e,void 0,void 0),e};function Ny(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}hi.prototype.getRootNode=function(e){var n=S(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},hi.prototype.compareDocumentPosition=function(e){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,jd,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(e),A=u.compareDocumentPosition(e),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===e||c&&u===e||I||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===e||!c&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Uy(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Uy(e,n,a,s,u){var c=Ge(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)e:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break e}c=c.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;e:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break e}c=c.return}c=!1}return c}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,z),n===null?n=!1:(v(n,!0,O,c,a),c=x,x=null,n=c!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=P(s,c,z),n===null?n=!1:(v(n,!0,U,c,s),c=x,w=x=null,n=c!==null)),n):!1}function Nv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];v(this._fragmentFiber.child,!1,jd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){e=M(s),Nv(e,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(e);return}s.scrollIntoView(e)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),Nv(u,a)):M(u).scrollIntoView(e),s+=a?-1:1}};function Ly(e,n){return e=M(e),Uv(e,n),!1}function Uv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Lv(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];e.addEventListener(u.type,u.attachedListener,Bs(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,A=0;A<Fi.length;A++){var I=Fi[A];(I.fragmentInstance!==n||I.observer!==c||I.instance!==e)&&(Fi[g++]=I)}Fi.length=g,c.observe(e)}),Uv(e,n))}function Oy(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];e.removeEventListener(u.type,u.attachedListener,Bs(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Dy(n,c,e):c.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function eh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":eh(a),Ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Py(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[De])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(c=e.getAttribute("rel"),c==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(c!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(c=e.getAttribute("src"),(c!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===c)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function Iy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ri(e.nextSibling),e===null))return null;return e}function Ov(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function th(e){return e.data==="$?"||e.data==="$~"}function nh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function Ri(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var ih=null;function Pv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ri(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Iv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function By(e,n){function a(){s=!0}if(e.ownerDocument.activeElement===e)return!0;var s=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return s}function Fy(e){yv(function(){yv(function(n){return e(n)})})}function zv(e,n,a){switch(n=tl(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Bv(e,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Xt(e,n,s,null,py,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Yi&&(e.onclick=null),Ne(e)}function ah(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ne(e)}var Ci=new Map,Fv=new Set;function nl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Aa=ke.d;ke.d={f:Hy,r:Gy,D:Vy,C:ky,L:Xy,m:qy,X:Yy,S:Wy,M:Zy};function Hy(){var e=Aa.f(),n=Uu();return e||n}function Gy(e){var n=Qe(e);n!==null&&n.tag===5&&n.type==="form"?Gg(n):Aa.r(e)}var Fs=typeof document>"u"?null:document;function Hv(e,n,a){var s=Fs;if(s&&typeof n=="string"&&n){var u=Si(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Fv.has(u)||(Fv.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),In(n,"link",e),Be(n),s.head.appendChild(n)))}}function Vy(e){Aa.D(e),Hv("dns-prefetch",e,null)}function ky(e,n){Aa.C(e,n),Hv("preconnect",e,n)}function Xy(e,n,a){Aa.L(e,n,a);var s=Fs;if(s&&e&&n){var u='link[rel="preload"][as="'+Si(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Si(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Si(a.imageSizes)+'"]')):u+='[href="'+Si(e)+'"]';var c=u;switch(n){case"style":c=Hs(e);break;case"script":c=Gs(e)}if(!(Ci.has(c)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ci.set(c,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(il(c))||n==="script"&&s.querySelector(al(c))))){var g=s.createElement("link");In(g,"link",e),n==="style"&&(g[We]=!0,g.onload=g.onerror=function(){Mt(g)}),Be(g),s.head.appendChild(g)}}}function qy(e,n){Aa.m(e,n);var a=Fs;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Si(s)+'"][href="'+Si(e)+'"]',c=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Gs(e)}if(!Ci.has(c)&&(e=y({rel:"modulepreload",href:e},n),Ci.set(c,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(c)))return}s=a.createElement("link"),In(s,"link",e),Be(s),a.head.appendChild(s)}}}function Wy(e,n,a){Aa.S(e,n,a);var s=Fs;if(s&&e){var u=mt(s).hoistableStyles,c=Hs(e);n=n||"default";var g=u.get(c);if(!g){var A={loading:0,preload:null};if(g=s.querySelector(il(c)))A.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ci.get(c))&&rh(e,a);var I=g=s.createElement("link");Be(I),In(I,"link",e),I._p=new Promise(function(J,oe){I.onload=J,I.onerror=oe}),I.addEventListener("load",function(){A.loading|=1}),I.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Fu(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:A},u.set(c,g)}}}function Yy(e,n){Aa.X(e,n);var a=Fs;if(a&&e){var s=mt(a).hoistableScripts,u=Gs(e),c=s.get(u);c||(c=a.querySelector(al(u)),c||(e=y({src:e,async:!0},n),(n=Ci.get(u))&&sh(e,n),c=a.createElement("script"),Be(c),In(c,"link",e),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function Zy(e,n){Aa.M(e,n);var a=Fs;if(a&&e){var s=mt(a).hoistableScripts,u=Gs(e),c=s.get(u);c||(c=a.querySelector(al(u)),c||(e=y({src:e,async:!0,type:"module"},n),(n=Ci.get(u))&&sh(e,n),c=a.createElement("script"),Be(c),In(c,"link",e),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function Gv(e,n,a,s){var u=(u=dn.current)?nl(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hs(a.href),n=mt(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Hs(a.href);var c=mt(u).hoistableStyles,g=c.get(e);if(g||(u=u.ownerDocument||u,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(e,g),(c=u.querySelector(il(e)))?c._p||(g.instance=c,g.state.loading=5):(c=Ci.get(e),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(e,c)),Ky(u,e,c,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Gs(a),n=mt(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Hs(e){return'href="'+Si(e)+'"'}function il(e){return'link[rel="stylesheet"]['+e+"]"}function Vv(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function Ky(e,n,a,s){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[We]!==!0){s.loading=1;return}}else n=e.createElement("link"),n[We]=!0,n.onload=n.onerror=Mt.bind(null,n),In(n,"link",a),Be(n),e.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Gs(e){return'[src="'+Si(e)+'"]'}function al(e){return"script[async]"+e}function kv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+Si(a.href)+'"]');if(s)return n.instance=s,Be(s),s;var u=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Be(s),In(s,"style",u),Fu(s,a.precedence,e),n.instance=s;case"stylesheet":u=Hs(a.href);var c=e.querySelector(il(u));if(c)return n.state.loading|=4,n.instance=c,Be(c),c;s=Vv(a),(u=Ci.get(u))&&rh(s,u),c=(e.ownerDocument||e).createElement("link"),Be(c);var g=c;return g._p=new Promise(function(A,I){g.onload=A,g.onerror=I}),In(c,"link",s),n.state.loading|=4,Fu(c,a.precedence,e),n.instance=c;case"script":return c=Gs(a.src),(u=e.querySelector(al(c)))?(n.instance=u,Be(u),u):(s=a,(u=Ci.get(c))&&(s=y({},a),sh(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Be(u),In(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Fu(s,a.precedence,e));return n.instance}function Fu(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,c=u,g=0;g<s.length;g++){var A=s[g];if(A.dataset.precedence===n)c=A;else if(c!==u)break}c?c.parentNode.insertBefore(e,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function rh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function sh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Hu=null;function Xv(e,n,a){if(Hu===null){var s=new Map,u=Hu=new Map;u.set(a,s)}else u=Hu,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var c=a[u];if(!(c[De]||c[xn]||e==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=e+g;var A=s.get(g);A?A.push(c):s.set(g,[c])}}return s}function oh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Qy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function qv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Wv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Yv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Zv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Yv(n),e.suspenseyImages.push(n)),e=$y.bind(e),n.decode().then(e,e))}function Jy(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Hs(s.href),c=n.querySelector(il(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=rl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=c,Be(c);return}c=n.ownerDocument||n,s=Vv(s),(u=Ci.get(u))&&rh(s,u),c=c.createElement("link"),Be(c);var g=c;g._p=new Promise(function(A,I){g.onload=A,g.onerror=I}),In(c,"link",s),a.instance=c}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=rl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gu=0;function jy(e,n){return e.stylesheets&&e.count===0&&ku(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&ku(e,e.stylesheets),e.unsuspend){var c=e.unsuspend;e.unsuspend=null,c()}},6e4+n);0<e.imgBytes&&Gu===0&&(Gu=62500*gy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ku(e,e.stylesheets),e.unsuspend)){var c=e.unsuspend;e.unsuspend=null,c()}},(e.imgBytes>Gu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Kv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ku(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function rl(){this.count--,Kv(this)}function $y(){this.imgCount--,Kv(this)}var Vu=null;function ku(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vu=new Map,n.forEach(eE,e),Vu=null,rl.call(e))}function eE(e,n){if(!(n.state.loading&4)){var a=Vu.get(e);if(a)var s=a.get(null);else{a=new Map,Vu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var g=u[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}u=n.instance,g=u.getAttribute("data-precedence"),c=a.get(g)||s,c===s&&a.set(null,u),a.set(g,u),this.count++,s=rl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),c?c.parentNode.insertBefore(u,c.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Vs={$$typeof:se,Provider:null,Consumer:null,_currentValue:Et,_currentValue2:Et,_threadCount:0};function tE(e,n,a,s,u,c,g,A,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=is(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=is(0),this.hiddenUpdates=is(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Qv(e,n,a,s,u,c,g,A,I,J,oe,Me){return e=new tE(e,n,a,g,I,J,oe,Me,A),n=1,c===!0&&(n|=24),c=Qn(3,null,null,n),e.current=c,c.stateNode=e,n=yf(),n.refCount++,e.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Af(c),e}function Jv(e){return e?(e=ps,e):ps}function jv(e,n,a,s,u,c){u=Jv(u),s.context===null?s.context=u:s.pendingContext=u,s=Za(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ka(e,s,n),a!==null&&(ei(a,e,n),Io(a,e,n))}function $v(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function lh(e,n){$v(e,n),(e=e.alternate)&&$v(e,n)}function e_(e){if(e.tag===13||e.tag===31){var n=Rr(e,67108864);n!==null&&ei(n,e,67108864),lh(e,67108864)}}function t_(e){if(e.tag===13||e.tag===31){var n=di();n=xo(n);var a=Rr(e,n);a!==null&&ei(a,e,n),lh(e,n)}}var ks=!0;function nE(e,n,a,s){var u=Te.T;Te.T=null;var c=ke.p;try{ke.p=2,uh(e,n,a,s)}finally{ke.p=c,Te.T=u}}function iE(e,n,a,s){var u=Te.T;Te.T=null;var c=ke.p;try{ke.p=8,uh(e,n,a,s)}finally{ke.p=c,Te.T=u}}function uh(e,n,a,s){if(ks){var u=ch(s);if(u===null)Xd(e,n,s,Xu,a),i_(e,s);else if(rE(u,e,n,a,s))s.stopPropagation();else if(i_(e,s),n&4&&-1<aE.indexOf(e)){for(;u!==null;){var c=Qe(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Ui(c.pendingLanes);if(g!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;g;){var I=1<<31-Ze(g);A.entanglements[1]|=I,g&=~I}ia(c),(It&6)===0&&(wu=he()+500,jo(0))}}break;case 31:case 13:A=Rr(c,2),A!==null&&ei(A,c,2),Uu(),lh(c,2)}if(c=ch(s),c===null&&Xd(e,n,s,Xu,a),c===u)break;u=c}u!==null&&s.stopPropagation()}else Xd(e,n,s,null,a)}}function ch(e){return e=Zc(e),fh(e)}var Xu=null;function fh(e){if(Xu=null,e=Ge(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Xu=e,null}function n_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_e()){case Le:return 2;case B:return 8;case ve:case me:return 32;case Oe:return 268435456;default:return 32}default:return 32}}var dh=!1,or=null,lr=null,ur=null,sl=new Map,ol=new Map,cr=[],aE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function i_(e,n){switch(e){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(e,n,a,s,u,c){return e===null||e.nativeEvent!==c?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Qe(n),n!==null&&e_(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function rE(e,n,a,s,u){switch(n){case"focusin":return or=ll(or,e,n,a,s,u),!0;case"dragenter":return lr=ll(lr,e,n,a,s,u),!0;case"mouseover":return ur=ll(ur,e,n,a,s,u),!0;case"pointerover":var c=u.pointerId;return sl.set(c,ll(sl.get(c)||null,e,n,a,s,u)),!0;case"gotpointercapture":return c=u.pointerId,ol.set(c,ll(ol.get(c)||null,e,n,a,s,u)),!0}return!1}function a_(e){var n=Ge(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Dl(e.priority,function(){t_(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Dl(e.priority,function(){t_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function qu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ch(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);Yc=s,a.target.dispatchEvent(s),Yc=null}else return n=Qe(a),n!==null&&e_(n),e.blockedOn=a,!1;n.shift()}return!0}function r_(e,n,a){qu(e)&&a.delete(n)}function sE(){dh=!1,or!==null&&qu(or)&&(or=null),lr!==null&&qu(lr)&&(lr=null),ur!==null&&qu(ur)&&(ur=null),sl.forEach(r_),ol.forEach(r_)}function Wu(e,n){e.blockedOn===n&&(e.blockedOn=null,dh||(dh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,sE)))}var Yu=null;function s_(e){Yu!==e&&(Yu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yu===e&&(Yu=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(fh(s||a)===null)continue;break}var c=Qe(a);c!==null&&(e.splice(n,3),n-=3,Yf(c,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Xs(e){function n(I){return Wu(I,e)}or!==null&&Wu(or,e),lr!==null&&Wu(lr,e),ur!==null&&Wu(ur,e),sl.forEach(n),ol.forEach(n);for(var a=0;a<cr.length;a++){var s=cr[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<cr.length&&(a=cr[0],a.blockedOn===null);)a_(a),a.blockedOn===null&&cr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],c=a[s+1],g=u[Nn]||null;if(typeof c=="function")g||s_(a);else if(g){var A=null;if(c&&c.hasAttribute("formAction")){if(u=c,g=c[Nn]||null)A=g.formAction;else if(fh(u)!==null)continue}else A=g.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),s_(a)}}}function o_(){function e(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return u=g})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function hh(e){this._internalRoot=e}Zu.prototype.render=hh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=di();jv(a,s,e,n,null,null)},Zu.prototype.unmount=hh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;jv(e.current,2,null,e,null,null),Uu(),n[R]=null}};function Zu(e){this._internalRoot=e}Zu.prototype.unstable_scheduleHydration=function(e){if(e){var n=So();e={blockedOn:null,target:e,priority:n};for(var a=0;a<cr.length&&n!==0&&n<cr[a].priority;a++);cr.splice(a,0,e),a===0&&a_(e)}};var l_=t.version;if(l_!=="19.3.1")throw Error(r(527,l_,"19.3.1"));ke.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var oE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Te,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ku=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ku.isDisabled&&Ku.supportsFiber)try{$e=Ku.inject(oE),it=Ku}catch{}}return cl.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=Jg,c=jg,g=$g;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Qv(e,1,!1,null,null,a,s,null,u,c,g,o_),e[R]=n.current,kd(e),new hh(n)},cl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",c=Jg,g=jg,A=$g,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Qv(e,1,!0,n,a??null,s,u,I,c,g,A,o_),n.context=Jv(null),a=n.current,s=di(),s=xo(s),u=Za(s),u.callback=null,Ka(a,u,s),a=s,n.current.lanes=a,Ba(n,a),ia(n),e[R]=n.current,kd(e),new Zu(n)},cl.version="19.3.1",cl}var __;function vE(){if(__)return gh.exports;__=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),gh.exports=gE(),gh.exports}var _E=vE();const qp="187",xE=0,x_=1,SE=2,Ec=1,ME=2,_l=3,Qr=0,ni=1,Ni=2,so=0,Sl=1,S_=2,M_=3,y_=4,wx=5,Kr=100,yE=101,EE=102,TE=103,bE=104,AE=200,Jh=201,RE=202,CE=203,Dx=204,Nx=205,wE=206,DE=207,NE=208,UE=209,LE=210,OE=211,PE=212,IE=213,zE=214,jh=0,$h=1,ep=2,Ml=3,tp=4,np=5,ip=6,ap=7,Ux=0,BE=1,FE=2,Pa=0,Lx=1,Ox=2,Px=3,Ix=4,zx=5,Bx=6,Fx=7,Hx=300,lo=301,yl=302,Sh=303,Mh=304,rp=1e3,Oa=1001,sp=1002,Bn=1003,HE=1004,Qu=1005,Mn=1006,yh=1007,la=1008,gi=1009,Gx=1010,Vx=1011,El=1012,Wp=1013,ca=1014,ua=1015,Wi=1016,Yp=1017,Zp=1018,uo=1020,kx=35902,Xx=35899,qx=1021,Wx=1022,Xi=1023,Mr=1026,_r=1027,Yx=1028,Kp=1029,Jr=1030,Qp=1031,Jp=1033,Tc=33776,bc=33777,Ac=33778,Rc=33779,op=35840,lp=35841,up=35842,cp=35843,fp=36196,dp=37492,hp=37496,pp=37488,mp=37489,Uc=37490,gp=37491,vp=37808,_p=37809,xp=37810,Sp=37811,Mp=37812,yp=37813,Ep=37814,Tp=37815,bp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Np=36492,Up=36494,Lp=36495,Op=36283,Pp=36284,Lc=36285,Ip=36286,GE=3200,E_=0,VE=1,La="",Di="srgb",Tl="srgb-linear",Oc="linear",qt="srgb",Eh=7680,kE=519,XE=512,qE=513,WE=514,Zx=515,YE=516,ZE=517,Kx=518,Qx=519,KE=35044,QE=35048,T_="300 es",qi=2e3,Pc=2001;function JE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ic(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function jE(){const o=Ic("canvas");return o.style.display="block",o}const b_={};function A_(...o){const t="THREE."+o.shift();console.log(t,...o)}function Jx(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ht(...o){o=Jx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function zt(...o){o=Jx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Cc(...o){const t=o.join(" ");t in b_||(b_[t]=!0,ht(...o))}function $E(o,t,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const eT={[jh]:jh,[ep]:ip,[tp]:tp,[Ml]:np,[$h]:$h,[ip]:ep,[ap]:ap,[np]:Ml};class es{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=Math.PI/180,zp=180/Math.PI;function bl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[i&63|128]+Gn[i>>8&255]+"-"+Gn[i>>16&255]+Gn[i>>24&255]+Gn[r&255]+Gn[r>>8&255]+Gn[r>>16&255]+Gn[r>>24&255]).toLowerCase()}function Dt(o,t,i){return Math.max(t,Math.min(i,o))}function tT(o,t){return(o%t+t)%t}function bh(o,t,i){return(1-i)*o+i*t}function nT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function jp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iT(o,t){if(t.constructor===Float32Array)return o;const i=jp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function aT(o,t){if(t.constructor===Float32Array)return o;const i=jp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const im=class im{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Dt(this.x,t.x,i.x),this.y=Dt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Dt(this.x,t,i),this.y=Dt(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Dt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Dt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*r-d*l+t.x,this.y=f*l+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};im.prototype.isVector2=!0;let Nt=im;class po{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,f,d,h){let m=r[l+0],p=r[l+1],_=r[l+2],v=r[l+3],S=f[d+0],E=f[d+1],T=f[d+2],C=f[d+3];if(v!==C||m!==S||p!==E||_!==T){let M=m*S+p*E+_*T+v*C;M<0&&(S=-S,E=-E,T=-T,C=-C,M=-M);let x=1-h;if(M<.9995){const w=Math.acos(M),O=Math.sin(w);x=Math.sin(x*w)/O,h=Math.sin(h*w)/O,m=m*x+S*h,p=p*x+E*h,_=_*x+T*h,v=v*x+C*h}else{m=m*x+S*h,p=p*x+E*h,_=_*x+T*h,v=v*x+C*h;const w=1/Math.sqrt(m*m+p*p+_*_+v*v);m*=w,p*=w,_*=w,v*=w}}t[i]=m,t[i+1]=p,t[i+2]=_,t[i+3]=v}static multiplyQuaternionsFlat(t,i,r,l,f,d){const h=r[l],m=r[l+1],p=r[l+2],_=r[l+3],v=f[d],S=f[d+1],E=f[d+2],T=f[d+3];return t[i]=h*T+_*v+m*E-p*S,t[i+1]=m*T+_*S+p*v-h*E,t[i+2]=p*T+_*E+h*S-m*v,t[i+3]=_*T-h*v-m*S-p*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,f=t._z,d=t._order,h=Math.cos,m=Math.sin,p=h(r/2),_=h(l/2),v=h(f/2),S=m(r/2),E=m(l/2),T=m(f/2);switch(d){case"XYZ":this._x=S*_*v+p*E*T,this._y=p*E*v-S*_*T,this._z=p*_*T+S*E*v,this._w=p*_*v-S*E*T;break;case"YXZ":this._x=S*_*v+p*E*T,this._y=p*E*v-S*_*T,this._z=p*_*T-S*E*v,this._w=p*_*v+S*E*T;break;case"ZXY":this._x=S*_*v-p*E*T,this._y=p*E*v+S*_*T,this._z=p*_*T+S*E*v,this._w=p*_*v-S*E*T;break;case"ZYX":this._x=S*_*v-p*E*T,this._y=p*E*v+S*_*T,this._z=p*_*T-S*E*v,this._w=p*_*v+S*E*T;break;case"YZX":this._x=S*_*v+p*E*T,this._y=p*E*v+S*_*T,this._z=p*_*T-S*E*v,this._w=p*_*v-S*E*T;break;case"XZY":this._x=S*_*v-p*E*T,this._y=p*E*v-S*_*T,this._z=p*_*T+S*E*v,this._w=p*_*v+S*E*T;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],f=i[8],d=i[1],h=i[5],m=i[9],p=i[2],_=i[6],v=i[10],S=r+h+v;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(_-m)*E,this._y=(f-p)*E,this._z=(d-l)*E}else if(r>h&&r>v){const E=2*Math.sqrt(1+r-h-v);this._w=(_-m)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(f+p)/E}else if(h>v){const E=2*Math.sqrt(1+h-r-v);this._w=(f-p)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(m+_)/E}else{const E=2*Math.sqrt(1+v-r-h);this._w=(d-l)/E,this._x=(f+p)/E,this._y=(m+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dt(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,f=t._z,d=t._w,h=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+d*h+l*p-f*m,this._y=l*_+d*m+f*h-r*p,this._z=f*_+d*p+r*m-l*h,this._w=d*_-r*h-l*m-f*p,this._onChangeCallback(),this}slerp(t,i){let r=t._x,l=t._y,f=t._z,d=t._w,h=this.dot(t);h<0&&(r=-r,l=-l,f=-f,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),_=Math.sin(p);m=Math.sin(m*p)/_,i=Math.sin(i*p)/_,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const am=class am{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(R_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(R_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,f=t.elements,d=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,f=t.x,d=t.y,h=t.z,m=t.w,p=2*(d*l-h*r),_=2*(h*i-f*l),v=2*(f*r-d*i);return this.x=i+m*p+d*v-h*_,this.y=r+m*_+h*p-f*v,this.z=l+m*v+f*_-d*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Dt(this.x,t.x,i.x),this.y=Dt(this.y,t.y,i.y),this.z=Dt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Dt(this.x,t,i),this.y=Dt(this.y,t,i),this.z=Dt(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Dt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,f=t.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-f*h,this.y=f*d-r*m,this.z=r*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Ah.copy(this).projectOnVector(t),this.sub(Ah)}reflect(t){return this.sub(Ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Dt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};am.prototype.isVector3=!0;let ce=am;const Ah=new ce,R_=new po,rm=class rm{constructor(t,i,r,l,f,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,f,d,h,m,p)}set(t,i,r,l,f,d,h,m,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=h,_[3]=i,_[4]=f,_[5]=m,_[6]=r,_[7]=d,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,f=this.elements,d=r[0],h=r[3],m=r[6],p=r[1],_=r[4],v=r[7],S=r[2],E=r[5],T=r[8],C=l[0],M=l[3],x=l[6],w=l[1],O=l[4],U=l[7],z=l[2],P=l[5],y=l[8];return f[0]=d*C+h*w+m*z,f[3]=d*M+h*O+m*P,f[6]=d*x+h*U+m*y,f[1]=p*C+_*w+v*z,f[4]=p*M+_*O+v*P,f[7]=p*x+_*U+v*y,f[2]=S*C+E*w+T*z,f[5]=S*M+E*O+T*P,f[8]=S*x+E*U+T*y,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8];return i*d*_-i*h*p-r*f*_+r*h*m+l*f*p-l*d*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8],v=_*d-h*p,S=h*m-_*f,E=p*f-d*m,T=i*v+r*S+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=v*C,t[1]=(l*p-_*r)*C,t[2]=(h*r-l*d)*C,t[3]=S*C,t[4]=(_*i-l*m)*C,t[5]=(l*f-h*i)*C,t[6]=E*C,t[7]=(r*m-p*i)*C,t[8]=(d*i-r*f)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,f,d,h){const m=Math.cos(f),p=Math.sin(f);return this.set(r*m,r*p,-r*(m*d+p*h)+d+t,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(t,i){return Cc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rh.makeScale(t,i)),this}rotate(t){return Cc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rh.makeRotation(-t)),this}translate(t,i){return Cc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rm.prototype.isMatrix3=!0;let dt=rm;const Rh=new dt,C_=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),w_=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rT(){const o={enabled:!0,workingColorSpace:Tl,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qt&&(l.r=Ia(l.r),l.g=Ia(l.g),l.b=Ia(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qt&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===La?Oc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Tl]:{primaries:t,whitePoint:r,transfer:Oc,toXYZ:C_,fromXYZ:w_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:r,transfer:qt,toXYZ:C_,fromXYZ:w_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),o}const Ct=rT();function Ia(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let qs;class sT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{qs===void 0&&(qs=Ic("canvas")),qs.width=t.width,qs.height=t.height;const l=qs.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=qs}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ic("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Ia(f[d]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ia(i[r]/255)*255):i[r]=Ia(i[r]);return{data:i,width:t.width,height:t.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let oT=0;class $p{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=bl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Ch(l[d].image)):f.push(Ch(l[d]))}else f=Ch(l);r.url=f}return i||(t.images[this.uuid]=r),r}}function Ch(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?sT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let lT=0;const wh=new ce;class kn extends es{constructor(t=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,r=Oa,l=Oa,f=Mn,d=la,h=Xi,m=gi,p=kn.DEFAULT_ANISOTROPY,_=La){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=bl(),this.name="",this.source=new $p(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){ht(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ht(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rp:t.x=t.x-Math.floor(t.x);break;case Oa:t.x=t.x<0?0:1;break;case sp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rp:t.y=t.y-Math.floor(t.y);break;case Oa:t.y=t.y<0?0:1;break;case sp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Hx;kn.DEFAULT_ANISOTROPY=1;const sm=class sm{constructor(t=0,i=0,r=0,l=1){this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,f;const m=t.elements,p=m[0],_=m[4],v=m[8],S=m[1],E=m[5],T=m[9],C=m[2],M=m[6],x=m[10];if(Math.abs(_-S)<.01&&Math.abs(v-C)<.01&&Math.abs(T-M)<.01){if(Math.abs(_+S)<.1&&Math.abs(v+C)<.1&&Math.abs(T+M)<.1&&Math.abs(p+E+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(p+1)/2,U=(E+1)/2,z=(x+1)/2,P=(_+S)/4,y=(v+C)/4,N=(T+M)/4;return O>U&&O>z?O<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(O),l=P/r,f=y/r):U>z?U<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),r=P/l,f=N/l):z<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),r=y/f,l=N/f),this.set(r,l,f,i),this}let w=Math.sqrt((M-T)*(M-T)+(v-C)*(v-C)+(S-_)*(S-_));return Math.abs(w)<.001&&(w=1),this.x=(M-T)/w,this.y=(v-C)/w,this.z=(S-_)/w,this.w=Math.acos((p+E+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Dt(this.x,t.x,i.x),this.y=Dt(this.y,t.y,i.y),this.z=Dt(this.z,t.z,i.z),this.w=Dt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Dt(this.x,t,i),this.y=Dt(this.y,t,i),this.z=Dt(this.z,t,i),this.w=Dt(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Dt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sm.prototype.isVector4=!0;let cn=sm;class uT extends es{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new cn(0,0,t,i),this.scissorTest=!1,this.viewport=new cn(0,0,t,i),this.textures=[];const l=r.count;for(let f=0;f<l;f++)this.textures[f]=new kn({width:t,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new $p(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends uT{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class jx extends kn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cT extends kn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Hc=class Hc{constructor(t,i,r,l,f,d,h,m,p,_,v,S,E,T,C,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,f,d,h,m,p,_,v,S,E,T,C,M)}set(t,i,r,l,f,d,h,m,p,_,v,S,E,T,C,M){const x=this.elements;return x[0]=t,x[4]=i,x[8]=r,x[12]=l,x[1]=f,x[5]=d,x[9]=h,x[13]=m,x[2]=p,x[6]=_,x[10]=v,x[14]=S,x[3]=E,x[7]=T,x[11]=C,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hc().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,r=t.elements,l=1/Ws.setFromMatrixColumn(t,0).length(),f=1/Ws.setFromMatrixColumn(t,1).length(),d=1/Ws.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,f=t.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),p=Math.sin(l),_=Math.cos(f),v=Math.sin(f);if(t.order==="XYZ"){const S=d*_,E=d*v,T=h*_,C=h*v;i[0]=m*_,i[4]=-m*v,i[8]=p,i[1]=E+T*p,i[5]=S-C*p,i[9]=-h*m,i[2]=C-S*p,i[6]=T+E*p,i[10]=d*m}else if(t.order==="YXZ"){const S=m*_,E=m*v,T=p*_,C=p*v;i[0]=S+C*h,i[4]=T*h-E,i[8]=d*p,i[1]=d*v,i[5]=d*_,i[9]=-h,i[2]=E*h-T,i[6]=C+S*h,i[10]=d*m}else if(t.order==="ZXY"){const S=m*_,E=m*v,T=p*_,C=p*v;i[0]=S-C*h,i[4]=-d*v,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*_,i[9]=C-S*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(t.order==="ZYX"){const S=d*_,E=d*v,T=h*_,C=h*v;i[0]=m*_,i[4]=T*p-E,i[8]=S*p+C,i[1]=m*v,i[5]=C*p+S,i[9]=E*p-T,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(t.order==="YZX"){const S=d*m,E=d*p,T=h*m,C=h*p;i[0]=m*_,i[4]=C-S*v,i[8]=T*v+E,i[1]=v,i[5]=d*_,i[9]=-h*_,i[2]=-p*_,i[6]=E*v+T,i[10]=S-C*v}else if(t.order==="XZY"){const S=d*m,E=d*p,T=h*m,C=h*p;i[0]=m*_,i[4]=-v,i[8]=p*_,i[1]=S*v+C,i[5]=d*_,i[9]=E*v-T,i[2]=T*v-E,i[6]=h*_,i[10]=C*v+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fT,t,dT)}lookAt(t,i,r){const l=this.elements;return pi.subVectors(t,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),dr.crossVectors(r,pi),dr.lengthSq()===0&&(Math.abs(r.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),dr.crossVectors(r,pi)),dr.normalize(),Ju.crossVectors(pi,dr),l[0]=dr.x,l[4]=Ju.x,l[8]=pi.x,l[1]=dr.y,l[5]=Ju.y,l[9]=pi.y,l[2]=dr.z,l[6]=Ju.z,l[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,f=this.elements,d=r[0],h=r[4],m=r[8],p=r[12],_=r[1],v=r[5],S=r[9],E=r[13],T=r[2],C=r[6],M=r[10],x=r[14],w=r[3],O=r[7],U=r[11],z=r[15],P=l[0],y=l[4],N=l[8],$=l[12],H=l[1],Z=l[5],ie=l[9],de=l[13],F=l[2],se=l[6],q=l[10],W=l[14],le=l[3],k=l[7],j=l[11],ue=l[15];return f[0]=d*P+h*H+m*F+p*le,f[4]=d*y+h*Z+m*se+p*k,f[8]=d*N+h*ie+m*q+p*j,f[12]=d*$+h*de+m*W+p*ue,f[1]=_*P+v*H+S*F+E*le,f[5]=_*y+v*Z+S*se+E*k,f[9]=_*N+v*ie+S*q+E*j,f[13]=_*$+v*de+S*W+E*ue,f[2]=T*P+C*H+M*F+x*le,f[6]=T*y+C*Z+M*se+x*k,f[10]=T*N+C*ie+M*q+x*j,f[14]=T*$+C*de+M*W+x*ue,f[3]=w*P+O*H+U*F+z*le,f[7]=w*y+O*Z+U*se+z*k,f[11]=w*N+O*ie+U*q+z*j,f[15]=w*$+O*de+U*W+z*ue,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],f=t[12],d=t[1],h=t[5],m=t[9],p=t[13],_=t[2],v=t[6],S=t[10],E=t[14],T=t[3],C=t[7],M=t[11],x=t[15],w=m*E-p*S,O=h*E-p*v,U=h*S-m*v,z=d*E-p*_,P=d*S-m*_,y=d*v-h*_;return i*(C*w-M*O+x*U)-r*(T*w-M*z+x*P)+l*(T*O-C*z+x*y)-f*(T*U-C*P+M*y)}determinantAffine(){const t=this.elements,i=t[0],r=t[4],l=t[8],f=t[1],d=t[5],h=t[9],m=t[2],p=t[6],_=t[10];return i*(d*_-h*p)-r*(f*_-h*m)+l*(f*p-d*m)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],f=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8],v=t[9],S=t[10],E=t[11],T=t[12],C=t[13],M=t[14],x=t[15],w=i*h-r*d,O=i*m-l*d,U=i*p-f*d,z=r*m-l*h,P=r*p-f*h,y=l*p-f*m,N=_*C-v*T,$=_*M-S*T,H=_*x-E*T,Z=v*M-S*C,ie=v*x-E*C,de=S*x-E*M,F=w*de-O*ie+U*Z+z*H-P*$+y*N;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const se=1/F;return t[0]=(h*de-m*ie+p*Z)*se,t[1]=(l*ie-r*de-f*Z)*se,t[2]=(C*y-M*P+x*z)*se,t[3]=(S*P-v*y-E*z)*se,t[4]=(m*H-d*de-p*$)*se,t[5]=(i*de-l*H+f*$)*se,t[6]=(M*U-T*y-x*O)*se,t[7]=(_*y-S*U+E*O)*se,t[8]=(d*ie-h*H+p*N)*se,t[9]=(r*H-i*ie-f*N)*se,t[10]=(T*P-C*U+x*w)*se,t[11]=(v*U-_*P-E*w)*se,t[12]=(h*$-d*Z-m*N)*se,t[13]=(i*Z-r*$+l*N)*se,t[14]=(C*O-T*z-M*w)*se,t[15]=(_*z-v*O+S*w)*se,this}scale(t){const i=this.elements,r=t.x,l=t.y,f=t.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,d=t.x,h=t.y,m=t.z,p=f*d,_=f*h;return this.set(p*d+r,p*h-l*m,p*m+l*h,0,p*h+l*m,_*h+r,_*m-l*d,0,p*m-l*h,_*m+l*d,f*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,f,d){return this.set(1,r,f,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,f=i._x,d=i._y,h=i._z,m=i._w,p=f+f,_=d+d,v=h+h,S=f*p,E=f*_,T=f*v,C=d*_,M=d*v,x=h*v,w=m*p,O=m*_,U=m*v,z=r.x,P=r.y,y=r.z;return l[0]=(1-(C+x))*z,l[1]=(E+U)*z,l[2]=(T-O)*z,l[3]=0,l[4]=(E-U)*P,l[5]=(1-(S+x))*P,l[6]=(M+w)*P,l[7]=0,l[8]=(T+O)*y,l[9]=(M-w)*y,l[10]=(1-(S+C))*y,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=Ws.set(l[0],l[1],l[2]).length();const h=Ws.set(l[4],l[5],l[6]).length(),m=Ws.set(l[8],l[9],l[10]).length();f<0&&(d=-d),Hi.copy(this);const p=1/d,_=1/h,v=1/m;return Hi.elements[0]*=p,Hi.elements[1]*=p,Hi.elements[2]*=p,Hi.elements[4]*=_,Hi.elements[5]*=_,Hi.elements[6]*=_,Hi.elements[8]*=v,Hi.elements[9]*=v,Hi.elements[10]*=v,i.setFromRotationMatrix(Hi),r.x=d,r.y=h,r.z=m,this}makePerspective(t,i,r,l,f,d,h=qi,m=!1){const p=this.elements,_=2*f/(i-t),v=2*f/(r-l),S=(i+t)/(i-t),E=(r+l)/(r-l);let T,C;if(m)T=f/(d-f),C=d*f/(d-f);else if(h===qi)T=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(h===Pc)T=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=v,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,l,f,d,h=qi,m=!1){const p=this.elements,_=2/(i-t),v=2/(r-l),S=-(i+t)/(i-t),E=-(r+l)/(r-l);let T,C;if(m)T=1/(d-f),C=d/(d-f);else if(h===qi)T=-2/(d-f),C=-(d+f)/(d-f);else if(h===Pc)T=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=v,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};Hc.prototype.isMatrix4=!0;let sn=Hc;const Ws=new ce,Hi=new sn,fT=new ce(0,0,0),dT=new ce(1,1,1),dr=new ce,Ju=new ce,pi=new ce,D_=new sn,N_=new po;class jr{constructor(t=0,i=0,r=0,l=jr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,f=l[0],d=l[4],h=l[8],m=l[1],p=l[5],_=l[9],v=l[2],S=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,f),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Dt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Dt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-v,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,E),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return D_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(D_,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return N_.setFromEuler(this),this.setFromQuaternion(N_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jr.DEFAULT_ORDER="XYZ";class $x{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hT=0;const U_=new ce,Ys=new po,Ra=new sn,ju=new ce,fl=new ce,pT=new ce,mT=new po,L_=new ce(1,0,0),O_=new ce(0,1,0),P_=new ce(0,0,1),I_={type:"added"},gT={type:"removed"},Zs={type:"childadded",child:null},Dh={type:"childremoved",child:null};class ii extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hT++}),this.uuid=bl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ii.DEFAULT_UP.clone();const t=new ce,i=new jr,r=new po,l=new ce(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new sn},normalMatrix:{value:new dt}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=ii.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $x,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ys.setFromAxisAngle(t,i),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,i){return Ys.setFromAxisAngle(t,i),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(L_,t)}rotateY(t){return this.rotateOnAxis(O_,t)}rotateZ(t){return this.rotateOnAxis(P_,t)}translateOnAxis(t,i){return U_.copy(t).applyQuaternion(this.quaternion),this.position.add(U_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(L_,t)}translateY(t){return this.translateOnAxis(O_,t)}translateZ(t){return this.translateOnAxis(P_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ju.copy(t):ju.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(fl,ju,this.up):Ra.lookAt(ju,fl,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),Ys.setFromRotationMatrix(Ra),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(I_),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(gT),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(I_),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,t,pT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,mT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,r=t.y,l=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*l,f[13]+=r-f[1]*i-f[5]*r-f[9]*l,f[14]+=l-f[2]*i-f[6]*r-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const v=m[p];f(t.shapes,v)}else f(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(f(t.materials,this.material[m]));l.material=h}else l.material=f(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(f(t.animations,m))}}if(i){const h=d(t.geometries),m=d(t.materials),p=d(t.textures),_=d(t.images),v=d(t.shapes),S=d(t.skeletons),E=d(t.animations),T=d(t.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),v.length>0&&(r.shapes=v),S.length>0&&(r.skeletons=S),E.length>0&&(r.animations=E),T.length>0&&(r.nodes=T)}return r.object=l,r;function d(h){const m=[];for(const p in h){const _=h[p];delete _.metadata,m.push(_)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ii.DEFAULT_UP=new ce(0,1,0);ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $u extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vT={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $u,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $u,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $u,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,f=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){d=!0;for(const C of t.hand.values()){const M=i.getJointPose(C,r),x=this._getHandJoint(p,C);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const _=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],S=_.position.distanceTo(v.position),E=.02,T=.005;p.inputState.pinching&&S>E+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&S<=E-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,r),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(vT)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new $u;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const eS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},ec={h:0,s:0,l:0};function Uh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Ft{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ct.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=Ct.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ct.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=Ct.workingColorSpace){if(t=tT(t,1),i=Dt(i,0,1),r=Dt(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Uh(d,f,t+1/3),this.g=Uh(d,f,t),this.b=Uh(d,f,t-1/3)}return Ct.colorSpaceToWorking(this,l),this}setStyle(t,i=Di){function r(f){f!==void 0&&parseFloat(f)<1&&ht("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ht("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Di){const r=eS[t.toLowerCase()];return r!==void 0?this.setHex(r,i):ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return Ct.workingToColorSpace(Vn.copy(this),t),Math.round(Dt(Vn.r*255,0,255))*65536+Math.round(Dt(Vn.g*255,0,255))*256+Math.round(Dt(Vn.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ct.workingColorSpace){Ct.workingToColorSpace(Vn.copy(this),i);const r=Vn.r,l=Vn.g,f=Vn.b,d=Math.max(r,l,f),h=Math.min(r,l,f);let m,p;const _=(h+d)/2;if(h===d)m=0,p=0;else{const v=d-h;switch(p=_<=.5?v/(d+h):v/(2-d-h),d){case r:m=(l-f)/v+(l<f?6:0);break;case l:m=(f-r)/v+2;break;case f:m=(r-l)/v+4;break}m/=6}return t.h=m,t.s=p,t.l=_,t}getRGB(t,i=Ct.workingColorSpace){return Ct.workingToColorSpace(Vn.copy(this),i),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Di){Ct.workingToColorSpace(Vn.copy(this),t);const i=Vn.r,r=Vn.g,l=Vn.b;return t!==Di?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(hr),this.setHSL(hr.h+t,hr.s+i,hr.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(hr),t.getHSL(ec);const r=bh(hr.h,ec.h,i),l=bh(hr.s,ec.s,i),f=bh(hr.l,ec.l,i);return this.setHSL(r,l,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,f=t.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new Ft;Ft.NAMES=eS;class tc extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jr,this.environmentIntensity=1,this.environmentRotation=new jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Gi=new ce,Ca=new ce,Lh=new ce,wa=new ce,Ks=new ce,Qs=new ce,z_=new ce,Oh=new ce,Ph=new ce,Ih=new ce,zh=new cn,Bh=new cn,Fh=new cn;class ki{constructor(t=new ce,i=new ce,r=new ce){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Gi.subVectors(t,i),l.cross(Gi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(t,i,r,l,f){Gi.subVectors(l,i),Ca.subVectors(r,i),Lh.subVectors(t,i);const d=Gi.dot(Gi),h=Gi.dot(Ca),m=Gi.dot(Lh),p=Ca.dot(Ca),_=Ca.dot(Lh),v=d*p-h*h;if(v===0)return f.set(0,0,0),null;const S=1/v,E=(p*m-h*_)*S,T=(d*_-h*m)*S;return f.set(1-E-T,T,E)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(t,i,r,l,f,d,h,m){return this.getBarycoord(t,i,r,l,wa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,wa.x),m.addScaledVector(d,wa.y),m.addScaledVector(h,wa.z),m)}static getInterpolatedAttribute(t,i,r,l,f,d){return zh.setScalar(0),Bh.setScalar(0),Fh.setScalar(0),zh.fromBufferAttribute(t,i),Bh.fromBufferAttribute(t,r),Fh.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(zh,f.x),d.addScaledVector(Bh,f.y),d.addScaledVector(Fh,f.z),d}static isFrontFacing(t,i,r,l){return Gi.subVectors(r,i),Ca.subVectors(t,i),Gi.cross(Ca).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Gi.cross(Ca).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ki.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,f){return ki.getInterpolation(t,this.a,this.b,this.c,i,r,l,f)}containsPoint(t){return ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,f=this.c;let d,h;Ks.subVectors(l,r),Qs.subVectors(f,r),Oh.subVectors(t,r);const m=Ks.dot(Oh),p=Qs.dot(Oh);if(m<=0&&p<=0)return i.copy(r);Ph.subVectors(t,l);const _=Ks.dot(Ph),v=Qs.dot(Ph);if(_>=0&&v<=_)return i.copy(l);const S=m*v-_*p;if(S<=0&&m>=0&&_<=0&&m-_>0)return d=m/(m-_),i.copy(r).addScaledVector(Ks,d);Ih.subVectors(t,f);const E=Ks.dot(Ih),T=Qs.dot(Ih);if(T>=0&&E<=T)return i.copy(f);const C=E*p-m*T;if(C<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(r).addScaledVector(Qs,h);const M=_*T-E*v;if(M<=0&&v-_>=0&&E-T>=0)return z_.subVectors(f,l),h=(v-_)/(v-_+(E-T)),i.copy(l).addScaledVector(z_,h);const x=1/(M+C+S);return d=C*x,h=S*x,i.copy(r).addScaledVector(Ks,d).addScaledVector(Qs,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Al{constructor(t=new ce(1/0,1/0,1/0),i=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Vi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Vi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Vi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Vi):Vi.fromBufferAttribute(f,d),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),nc.copy(r.boundingBox)),nc.applyMatrix4(t.matrixWorld),this.union(nc)}const l=t.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dl),ic.subVectors(this.max,dl),Js.subVectors(t.a,dl),js.subVectors(t.b,dl),$s.subVectors(t.c,dl),pr.subVectors(js,Js),mr.subVectors($s,js),qr.subVectors(Js,$s);let i=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-qr.z,qr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,qr.z,0,-qr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-qr.y,qr.x,0];return!Hh(i,Js,js,$s,ic)||(i=[1,0,0,0,1,0,0,0,1],!Hh(i,Js,js,$s,ic))?!1:(ac.crossVectors(pr,mr),i=[ac.x,ac.y,ac.z],Hh(i,Js,js,$s,ic))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Da=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],Vi=new ce,nc=new Al,Js=new ce,js=new ce,$s=new ce,pr=new ce,mr=new ce,qr=new ce,dl=new ce,ic=new ce,ac=new ce,Wr=new ce;function Hh(o,t,i,r,l){for(let f=0,d=o.length-3;f<=d;f+=3){Wr.fromArray(o,f);const h=l.x*Math.abs(Wr.x)+l.y*Math.abs(Wr.y)+l.z*Math.abs(Wr.z),m=t.dot(Wr),p=i.dot(Wr),_=r.dot(Wr);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>h)return!1}return!0}const _n=new ce,rc=new Nt;let _T=0;class Sr extends es{constructor(t,i,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_T++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=KE,this.updateRanges=[],this.gpuType=ua,this.version=0,this._normalizationScale=t!==void 0?jp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)rc.fromBufferAttribute(this,i),rc.applyMatrix3(t),this.setXY(i,rc.x,rc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix3(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix4(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyNormalMatrix(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.transformDirection(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):iT(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):aT(t,this.array)}}class tS extends Sr{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class nS extends Sr{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class ai extends Sr{constructor(t,i,r){super(new Float32Array(t),i,r)}}const xT=new Al,hl=new ce,Gh=new ce;class em{constructor(t=new ce,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):xT.setFromPoints(t).getCenter(r);let l=0;for(let f=0,d=t.length;f<d;f++)l=Math.max(l,r.distanceToSquared(t[f]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hl.subVectors(t,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(hl,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hl.copy(t.center).add(Gh)),this.expandByPoint(hl.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ST=0;const wi=new sn,Vh=new ii,eo=new ce,mi=new Al,pl=new Al,Cn=new ce;class yr extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=bl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(JE(t)?nS:tS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new dt().getNormalMatrix(t);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,i,r){return wi.makeTranslation(t,i,r),this.applyMatrix4(wi),this}scale(t,i,r){return wi.makeScale(t,i,r),this.applyMatrix4(wi),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=t.length;l<f;l++){const d=t[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ai(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const f=t[l];i.setXYZ(l,f.x,f.y,f.z||0)}t.length>i.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];mi.setFromBufferAttribute(f),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new em);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(t){const r=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];pl.setFromBufferAttribute(h),this.morphTargetsRelative?(Cn.addVectors(mi.min,pl.min),mi.expandByPoint(Cn),Cn.addVectors(mi.max,pl.max),mi.expandByPoint(Cn)):(mi.expandByPoint(pl.min),mi.expandByPoint(pl.max))}mi.getCenter(r);let l=0;for(let f=0,d=t.count;f<d;f++)Cn.fromBufferAttribute(t,f),l=Math.max(l,r.distanceToSquared(Cn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],m=this.morphTargetsRelative;for(let p=0,_=h.count;p<_;p++)Cn.fromBufferAttribute(h,p),m&&(eo.fromBufferAttribute(t,p),Cn.add(eo)),l=Math.max(l,r.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new Sr(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],m=[],p=new Uint8Array(r.count);for(let $=0;$<r.count;$++)h[$]=new ce,m[$]=new ce;const _=new ce,v=new ce,S=new ce,E=new Nt,T=new Nt,C=new Nt,M=new ce,x=new ce;function w($,H,Z){p[$]=p[H]=p[Z]=1,_.fromBufferAttribute(r,$),v.fromBufferAttribute(r,H),S.fromBufferAttribute(r,Z),E.fromBufferAttribute(f,$),T.fromBufferAttribute(f,H),C.fromBufferAttribute(f,Z),v.sub(_),S.sub(_),T.sub(E),C.sub(E);const ie=1/(T.x*C.y-C.x*T.y);isFinite(ie)&&(M.copy(v).multiplyScalar(C.y).addScaledVector(S,-T.y).multiplyScalar(ie),x.copy(S).multiplyScalar(T.x).addScaledVector(v,-C.x).multiplyScalar(ie),h[$].add(M),h[H].add(M),h[Z].add(M),m[$].add(x),m[H].add(x),m[Z].add(x))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let $=0,H=O.length;$<H;++$){const Z=O[$],ie=Z.start,de=Z.count;for(let F=ie,se=ie+de;F<se;F+=3)w(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const U=new ce,z=new ce,P=new ce,y=new ce;function N($){P.fromBufferAttribute(l,$),y.copy(P);const H=h[$];U.copy(H),U.sub(P.multiplyScalar(P.dot(H))).normalize(),z.crossVectors(y,H);const ie=z.dot(m[$])<0?-1:1;d.setXYZW($,U.x,U.y,U.z,ie)}for(let $=0,H=r.count;$<H;++$)p[$]&&N($);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Sr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,E=r.count;S<E;S++)r.setXYZ(S,0,0,0);const l=new ce,f=new ce,d=new ce,h=new ce,m=new ce,p=new ce,_=new ce,v=new ce;if(t)for(let S=0,E=t.count;S<E;S+=3){const T=t.getX(S+0),C=t.getX(S+1),M=t.getX(S+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,M),_.subVectors(d,f),v.subVectors(l,f),_.cross(v),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),h.add(_),m.add(_),p.add(_),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(C,m.x,m.y,m.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let S=0,E=i.count;S<E;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),d.fromBufferAttribute(i,S+2),_.subVectors(d,f),v.subVectors(l,f),_.cross(v),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Cn.fromBufferAttribute(t,i),Cn.normalize(),t.setXYZ(i,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(h,m){const p=h.array,_=h.itemSize,v=h.normalized,S=new p.constructor(m.length*_);let E=0,T=0;for(let C=0,M=m.length;C<M;C++){h.isInterleavedBufferAttribute?E=m[C]*h.data.stride+h.offset:E=m[C]*_;for(let x=0;x<_;x++)S[T++]=p[E++]}return new Sr(S,_,v)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new yr,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=t(m,r);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const m=[],p=f[h];for(let _=0,v=p.length;_<v;_++){const S=p[_],E=t(S,r);m.push(E)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let f=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let v=0,S=p.length;v<S;v++){const E=p[v];_.push(E.toJSON(t.data))}_.length>0&&(l[m]=_,f=!0)}f&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const f=t.morphAttributes;for(const p in f){const _=[],v=f[p];for(let S=0,E=v.length;S<E;S++)_.push(v[S].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let p=0,_=d.length;p<_;p++){const v=d[p];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kh=new ce,MT=new ce,yT=new dt;class vr{constructor(t=new ce(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=kh.subVectors(r,i).cross(MT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,r=!0){const l=t.delta(kh),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||yT.getNormalMatrix(t),l=this.coplanarPoint(kh).applyMatrix4(t),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ET=0;class Gc extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=bl(),this.name="",this.type="Material",this.blending=Sl,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dx,this.blendDst=Nx,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ml,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eh,this.stencilZFail=Eh,this.stencilZPass=Eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){ht(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ht(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}if(i){const f=l(t.textures),d=l(t.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new vr().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Nt().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Na=new ce,Xh=new ce,sc=new ce,oc=new ce;class TT{constructor(t=new ce,i=new ce(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){Xh.copy(t).add(i).multiplyScalar(.5),sc.copy(i).sub(t).normalize(),oc.copy(this.origin).sub(Xh);const f=t.distanceTo(i)*.5,d=-this.direction.dot(sc),h=oc.dot(this.direction),m=-oc.dot(sc),p=oc.lengthSq(),_=Math.abs(1-d*d);let v,S,E,T;if(_>0)if(v=d*m-h,S=d*h-m,T=f*_,v>=0)if(S>=-T)if(S<=T){const C=1/_;v*=C,S*=C,E=v*(v+d*S+2*h)+S*(d*v+S+2*m)+p}else S=f,v=Math.max(0,-(d*S+h)),E=-v*v+S*(S+2*m)+p;else S=-f,v=Math.max(0,-(d*S+h)),E=-v*v+S*(S+2*m)+p;else S<=-T?(v=Math.max(0,-(-d*f+h)),S=v>0?-f:Math.min(Math.max(-f,-m),f),E=-v*v+S*(S+2*m)+p):S<=T?(v=0,S=Math.min(Math.max(-f,-m),f),E=S*(S+2*m)+p):(v=Math.max(0,-(d*f+h)),S=v>0?f:Math.min(Math.max(-f,-m),f),E=-v*v+S*(S+2*m)+p);else S=d>0?-f:f,v=Math.max(0,-(d*S+h)),E=-v*v+S*(S+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Xh).addScaledVector(sc,S),E}intersectSphere(t,i){if(t.radius<0)return null;Na.subVectors(t.center,this.origin);const r=Na.dot(this.direction),l=Na.dot(Na)-r*r,f=t.radius*t.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,f,d,h,m;const p=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,S=this.origin;return p>=0?(r=(t.min.x-S.x)*p,l=(t.max.x-S.x)*p):(r=(t.max.x-S.x)*p,l=(t.min.x-S.x)*p),_>=0?(f=(t.min.y-S.y)*_,d=(t.max.y-S.y)*_):(f=(t.max.y-S.y)*_,d=(t.min.y-S.y)*_),r>d||f>l||((f>r||isNaN(r))&&(r=f),(d<l||isNaN(l))&&(l=d),v>=0?(h=(t.min.z-S.z)*v,m=(t.max.z-S.z)*v):(h=(t.max.z-S.z)*v,m=(t.min.z-S.z)*v),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,Na)!==null}intersectTriangle(t,i,r,l,f){const d=this.origin,h=this.direction,m=h.x,p=h.y,_=h.z,v=t.x-d.x,S=t.y-d.y,E=t.z-d.z,T=i.x-d.x,C=i.y-d.y,M=i.z-d.z,x=r.x-d.x,w=r.y-d.y,O=r.z-d.z,U=Math.abs(m),z=Math.abs(p),P=Math.abs(_);let y,N,$,H,Z,ie,de,F,se,q,W,le;if(U>=z&&U>=P?($=m,ie=v,se=T,le=x,m>=0?(y=p,N=_,H=S,Z=E,de=C,F=M,q=w,W=O):(y=_,N=p,H=E,Z=S,de=M,F=C,q=O,W=w)):z>=P?($=p,ie=S,se=C,le=w,p>=0?(y=_,N=m,H=E,Z=v,de=M,F=T,q=O,W=x):(y=m,N=_,H=v,Z=E,de=T,F=M,q=x,W=O)):($=_,ie=E,se=M,le=O,_>=0?(y=m,N=p,H=v,Z=S,de=T,F=C,q=x,W=w):(y=p,N=m,H=S,Z=v,de=C,F=T,q=w,W=x)),$===0)return null;const k=y/$,j=N/$,ue=1/$,Ce=H-k*ie,Fe=Z-j*ie,D=de-k*se,X=F-j*se,pe=q-k*le,ye=W-j*le,Se=pe*X-ye*D,Ie=Ce*ye-Fe*pe,et=D*Fe-X*Ce;if(l){if(Se<0||Ie<0||et<0)return null}else if((Se<0||Ie<0||et<0)&&(Se>0||Ie>0||et>0))return null;const Te=Se+Ie+et;if(Te===0)return null;const ke=ue*(Se*ie+Ie*se+et*le);return(Te>0?ke<0:ke>0)?null:this.at(ke/Te,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bT extends Gc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=Ux,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const B_=new sn,Yr=new TT,lc=new em,F_=new ce,uc=new ce,cc=new ce,fc=new ce,qh=new ce,dc=new ce,H_=new ce,hc=new ce;class fa extends ii{constructor(t=new yr,i=new bT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(f&&h){dc.set(0,0,0);for(let m=0,p=f.length;m<p;m++){const _=h[m],v=f[m];_!==0&&(qh.fromBufferAttribute(v,t),d?dc.addScaledVector(qh,_):dc.addScaledVector(qh.sub(i),_))}i.add(dc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),lc.copy(r.boundingSphere),lc.applyMatrix4(f),Yr.copy(t.ray).recast(t.near),!(lc.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(lc,F_)===null||Yr.origin.distanceToSquared(F_)>(t.far-t.near)**2))&&(B_.copy(f).invert(),Yr.copy(t.ray).applyMatrix4(B_),!(r.boundingBox!==null&&Yr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,Yr)))}_computeIntersections(t,i,r){let l;const f=this.geometry,d=this.material,h=f.index,m=f.attributes.position,p=f.attributes.uv,_=f.attributes.uv1,v=f.attributes.normal,S=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,C=S.length;T<C;T++){const M=S[T],x=d[M.materialIndex],w=Math.max(M.start,E.start),O=Math.min(h.count,Math.min(M.start+M.count,E.start+E.count));for(let U=w,z=O;U<z;U+=3){const P=h.getX(U),y=h.getX(U+1),N=h.getX(U+2);l=pc(this,x,t,r,p,_,v,P,y,N),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),C=Math.min(h.count,E.start+E.count);for(let M=T,x=C;M<x;M+=3){const w=h.getX(M),O=h.getX(M+1),U=h.getX(M+2);l=pc(this,d,t,r,p,_,v,w,O,U),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,C=S.length;T<C;T++){const M=S[T],x=d[M.materialIndex],w=Math.max(M.start,E.start),O=Math.min(m.count,Math.min(M.start+M.count,E.start+E.count));for(let U=w,z=O;U<z;U+=3){const P=U,y=U+1,N=U+2;l=pc(this,x,t,r,p,_,v,P,y,N),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),C=Math.min(m.count,E.start+E.count);for(let M=T,x=C;M<x;M+=3){const w=M,O=M+1,U=M+2;l=pc(this,d,t,r,p,_,v,w,O,U),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function AT(o,t,i,r,l,f,d,h){let m;if(t.side===ni?m=r.intersectTriangle(d,f,l,!0,h):m=r.intersectTriangle(l,f,d,t.side===Qr,h),m===null)return null;hc.copy(h),hc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(hc);return p<i.near||p>i.far?null:{distance:p,point:hc.clone(),object:o}}function pc(o,t,i,r,l,f,d,h,m,p){o.getVertexPosition(h,uc),o.getVertexPosition(m,cc),o.getVertexPosition(p,fc);const _=AT(o,t,i,r,uc,cc,fc,H_);if(_){const v=new ce;ki.getBarycoord(H_,uc,cc,fc,v),l&&(_.uv=ki.getInterpolatedAttribute(l,h,m,p,v,new Nt)),f&&(_.uv1=ki.getInterpolatedAttribute(f,h,m,p,v,new Nt)),d&&(_.normal=ki.getInterpolatedAttribute(d,h,m,p,v,new ce),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:h,b:m,c:p,normal:new ce,materialIndex:0};ki.getNormal(uc,cc,fc,S.normal),_.face=S,_.barycoord=v}return _}class iS extends kn{constructor(t=null,i=1,r=1,l,f,d,h,m,p=Bn,_=Bn,v,S){super(null,d,h,m,p,_,l,f,v,S),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class RT extends Sr{constructor(t,i,r,l=1){super(t,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zr=new em,CT=new Nt(.5,.5),mc=new ce;class zc{constructor(t=new vr,i=new vr,r=new vr,l=new vr,f=new vr,d=new vr){this.planes=[t,i,r,l,f,d]}set(t,i,r,l,f,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=qi,r=!1){const l=this.planes,f=t.elements,d=f[0],h=f[1],m=f[2],p=f[3],_=f[4],v=f[5],S=f[6],E=f[7],T=f[8],C=f[9],M=f[10],x=f[11],w=f[12],O=f[13],U=f[14],z=f[15];if(l[0].setComponents(p-d,E-_,x-T,z-w).normalize(),l[1].setComponents(p+d,E+_,x+T,z+w).normalize(),l[2].setComponents(p+h,E+v,x+C,z+O).normalize(),l[3].setComponents(p-h,E-v,x-C,z-O).normalize(),r)l[4].setComponents(m,S,M,U).normalize(),l[5].setComponents(p-m,E-S,x-M,z-U).normalize();else if(l[4].setComponents(p-m,E-S,x-M,z-U).normalize(),i===qi)l[5].setComponents(p+m,E+S,x+M,z+U).normalize();else if(i===Pc)l[5].setComponents(m,S,M,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(t){Zr.center.set(0,0,0);const i=CT.distanceTo(t.center);return Zr.radius=.7071067811865476+i,Zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(mc.x=l.normal.x>0?t.max.x:t.min.x,mc.y=l.normal.y>0?t.max.y:t.min.y,mc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const G_=new sn;class tm{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,r=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];G_.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[l]===void 0&&(r[l]=new zc),r[l].setFromProjectionMatrix(G_,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,r=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new zc),i[l].copy(r[l]);return this._count=t._count,this}clone(){return new tm().copy(this)}}class aS extends kn{constructor(t=[],i=lo,r,l,f,d,h,m,p,_){super(t,i,r,l,f,d,h,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class co extends kn{constructor(t,i,r=ca,l,f,d,h=Bn,m=Bn,p,_=Mr,v=1){if(_!==Mr&&_!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:t,height:i,depth:v};super(S,l,f,d,h,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $p(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class rS extends co{constructor(t,i=ca,r=lo,l,f,d=Bn,h=Bn,m,p=Mr){const _={width:t,height:t,depth:1},v=[_,_,_,_,_,_];super(t,t,i,r,l,f,d,h,m,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class sS extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Rl extends yr{constructor(t=1,i=1,r=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const m=[],p=[],_=[],v=[];let S=0,E=0;T("z","y","x",-1,-1,r,i,t,d,f,0),T("z","y","x",1,-1,r,i,-t,d,f,1),T("x","z","y",1,1,t,r,i,l,d,2),T("x","z","y",1,-1,t,r,-i,l,d,3),T("x","y","z",1,-1,t,i,r,l,f,4),T("x","y","z",-1,-1,t,i,-r,l,f,5),this.setIndex(m),this.setAttribute("position",new ai(p,3)),this.setAttribute("normal",new ai(_,3)),this.setAttribute("uv",new ai(v,2));function T(C,M,x,w,O,U,z,P,y,N,$){const H=U/y,Z=z/N,ie=U/2,de=z/2,F=P/2,se=y+1,q=N+1;let W=0,le=0;const k=new ce;for(let j=0;j<q;j++){const ue=j*Z-de;for(let Ce=0;Ce<se;Ce++){const Fe=Ce*H-ie;k[C]=Fe*w,k[M]=ue*O,k[x]=F,p.push(k.x,k.y,k.z),k[C]=0,k[M]=0,k[x]=P>0?1:-1,_.push(k.x,k.y,k.z),v.push(Ce/y),v.push(1-j/N),W+=1}}for(let j=0;j<N;j++)for(let ue=0;ue<y;ue++){const Ce=S+ue+se*j,Fe=S+ue+se*(j+1),D=S+(ue+1)+se*(j+1),X=S+(ue+1)+se*j;m.push(Ce,Fe,X),m.push(Fe,D,X),le+=6}h.addGroup(E,le,$),E+=le,S+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class fo extends yr{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const f=t/2,d=i/2,h=Math.floor(r),m=Math.floor(l),p=h+1,_=m+1,v=t/h,S=i/m,E=[],T=[],C=[],M=[];for(let x=0;x<_;x++){const w=x*S-d;for(let O=0;O<p;O++){const U=O*v-f;T.push(U,-w,0),C.push(0,0,1),M.push(O/h),M.push(1-x/m)}}for(let x=0;x<m;x++)for(let w=0;w<h;w++){const O=w+p*x,U=w+p*(x+1),z=w+1+p*(x+1),P=w+1+p*x;E.push(O,U,P),E.push(U,z,P)}this.setIndex(E),this.setAttribute("position",new ai(T,3)),this.setAttribute("normal",new ai(C,3)),this.setAttribute("uv",new ai(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fo(t.width,t.height,t.widthSegments,t.heightSegments)}}function ho(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];if(V_(l))l.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone();else if(Array.isArray(l))if(V_(l[0])){const f=[];for(let d=0,h=l.length;d<h;d++)f[d]=l[d].clone();t[i][r]=f}else t[i][r]=l.slice();else t[i][r]=l}}return t}function Zn(o){const t={};for(let i=0;i<o.length;i++){const r=ho(o[i]);for(const l in r)t[l]=r[l]}return t}function V_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function wT(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function oS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ct.workingColorSpace}const DT={clone:ho,merge:Zn};var NT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends Gc{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NT,this.fragmentShader=UT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=wT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const r in t.uniforms){const l=t.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new Ft().setHex(l.value);break;case"v2":this.uniforms[r].value=new Nt().fromArray(l.value);break;case"v3":this.uniforms[r].value=new ce().fromArray(l.value);break;case"v4":this.uniforms[r].value=new cn().fromArray(l.value);break;case"m3":this.uniforms[r].value=new dt().fromArray(l.value);break;case"m4":this.uniforms[r].value=new sn().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class LT extends vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class OT extends Gc{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=GE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class PT extends Gc{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gc=new ce,vc=new po,aa=new ce;class lS extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gc,vc,aa),aa.x===1&&aa.y===1&&aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,vc,aa.set(1,1,1)).invert()}updateWorldMatrix(t,i,r=!1){super.updateWorldMatrix(t,i,r),this.matrixWorld.decompose(gc,vc,aa),aa.x===1&&aa.y===1&&aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,vc,aa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gr=new ce,k_=new Nt,X_=new Nt;class sa extends lS{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=zp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Th*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zp*2*Math.atan(Math.tan(Th*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-t/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(gr.x,gr.y).multiplyScalar(-t/gr.z)}getViewSize(t,i){return this.getViewBounds(t,k_,X_),i.subVectors(X_,k_)}setViewOffset(t,i,r,l,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Th*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;f+=d.offsetX*l/m,i-=d.offsetY*r/p,l*=d.width/m,r*=d.height/p}const h=this.filmOffset;h!==0&&(f+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class wc extends lS{constructor(t=-1,i=1,r=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-t,d=r+t,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=_*this.view.offsetY,m=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class uS extends yr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const to=-90,no=1;class Bp extends ii{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new sa(to,no,t,i);l.layers=this.layers,this.add(l);const f=new sa(to,no,t,i);f.layers=this.layers,this.add(f);const d=new sa(to,no,t,i);d.layers=this.layers,this.add(d);const h=new sa(to,no,t,i);h.layers=this.layers,this.add(h);const m=new sa(to,no,t,i);m.layers=this.layers,this.add(m);const p=new sa(to,no,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,f,d,h,m]=i;for(const p of i)this.remove(p);if(t===qi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Pc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,m,p,_]=this.children,v=t.getRenderTarget(),S=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const C=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(r,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(r,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(r,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(r,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(r,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),r.texture.mipmapsAutoUpdate=C,t.setRenderTarget(r,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(v,S,E),t.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class IT extends sa{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function q_(o,t,i,r){const l=zT(r);switch(i){case qx:return o*t;case Yx:return o*t/l.components*l.byteLength;case Kp:return o*t/l.components*l.byteLength;case Jr:return o*t*2/l.components*l.byteLength;case Qp:return o*t*2/l.components*l.byteLength;case Wx:return o*t*3/l.components*l.byteLength;case Xi:return o*t*4/l.components*l.byteLength;case Jp:return o*t*4/l.components*l.byteLength;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ac:case Rc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case lp:case cp:return Math.max(o,16)*Math.max(t,8)/4;case op:case up:return Math.max(o,8)*Math.max(t,8)/2;case fp:case dp:case pp:case mp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case hp:case Uc:case gp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case vp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Np:case Up:case Lp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Lc:case Ip:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function zT(o){switch(o){case gi:case Gx:return{byteLength:1,components:1};case El:case Vx:case Wi:return{byteLength:2,components:1};case Yp:case Zp:return{byteLength:2,components:4};case ca:case Wp:case ua:return{byteLength:4,components:1};case kx:case Xx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);function cS(){let o=null,t=!1,i=null,r=null;function l(f,d){r=o.requestAnimationFrame(l),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function BT(o){const t=new WeakMap;function i(h,m){const p=h.array,_=h.usage,v=p.byteLength,S=o.createBuffer();o.bindBuffer(m,S),o.bufferData(m,p,_),h.onUploadCallback();let E;if(p instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=o.SHORT;else if(p instanceof Uint32Array)E=o.UNSIGNED_INT;else if(p instanceof Int32Array)E=o.INT;else if(p instanceof Int8Array)E=o.BYTE;else if(p instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,m,p){const _=m.array,v=m.updateRanges;if(o.bindBuffer(p,h),v.length===0)o.bufferSubData(p,0,_);else{v.sort((E,T)=>E.start-T.start);let S=0;for(let E=1;E<v.length;E++){const T=v[S],C=v[E];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++S,v[S]=C)}v.length=S+1;for(let E=0,T=v.length;E<T;E++){const C=v[E];o.bufferSubData(p,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(o.deleteBuffer(m.buffer),t.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:l,remove:f,update:d}}var FT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HT=`#ifdef USE_ALPHAHASH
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
#endif`,GT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qT=`#ifdef USE_AOMAP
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
#endif`,WT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YT=`#ifdef USE_BATCHING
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
#endif`,ZT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jT=`#ifdef USE_IRIDESCENCE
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
#endif`,$T=`#ifdef USE_BUMPMAP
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
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lb=`#define PI 3.141592653589793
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
} // validated`,ub=`vec3 transformedNormal = objectNormal;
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
#endif`,cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,db=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pb="gl_FragColor = linearToOutputTexel( gl_FragColor );",mb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gb=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bb=`#ifdef USE_GRADIENTMAP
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
}`,Ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Db=`#ifdef USE_ENVMAP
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
#endif`,Nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pb=`PhysicalMaterial material;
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
#endif`,Ib=`uniform sampler2D dfgLUT;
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
}`,zb=`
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
#endif`,Bb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zb=`#if defined( USE_POINTS_UV )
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
#endif`,Kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jb=`#if defined( USE_MORPHCOLORS )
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
#endif`,$b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eA=`#ifdef USE_MORPHTARGETS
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
#endif`,tA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,aA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oA=`#ifdef USE_NORMALMAP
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
#endif`,lA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_A=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EA=`float getShadowMask() {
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
}`,TA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bA=`#ifdef USE_SKINNING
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
#endif`,AA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RA=`#ifdef USE_SKINNING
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
#endif`,CA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UA=`#ifdef USE_TRANSMISSION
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
#endif`,LA=`#ifdef USE_TRANSMISSION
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
#endif`,OA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const BA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FA=`uniform sampler2D t2D;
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
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GA=`uniform float backgroundBlurriness;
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
}`,VA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XA=`#include <common>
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
}`,qA=`#if DEPTH_PACKING == 3200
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
}`,WA=`#define DISTANCE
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
}`,YA=`#define DISTANCE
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`uniform float scale;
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
}`,JA=`uniform vec3 diffuse;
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
}`,jA=`#include <common>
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
}`,$A=`uniform vec3 diffuse;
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
}`,e1=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,l1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,f1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:FT,alphahash_pars_fragment:HT,alphamap_fragment:GT,alphamap_pars_fragment:VT,alphatest_fragment:kT,alphatest_pars_fragment:XT,aomap_fragment:qT,aomap_pars_fragment:WT,batching_pars_vertex:YT,batching_vertex:ZT,begin_vertex:KT,beginnormal_vertex:QT,bsdfs:JT,iridescence_fragment:jT,bumpmap_pars_fragment:$T,clipping_planes_fragment:eb,clipping_planes_pars_fragment:tb,clipping_planes_pars_vertex:nb,clipping_planes_vertex:ib,color_fragment:ab,color_pars_fragment:rb,color_pars_vertex:sb,color_vertex:ob,common:lb,defaultnormal_vertex:ub,displacementmap_pars_vertex:cb,displacementmap_vertex:fb,emissivemap_fragment:db,emissivemap_pars_fragment:hb,colorspace_fragment:pb,colorspace_pars_fragment:mb,envmap_fragment:gb,envmap_common_pars_fragment:vb,envmap_pars_fragment:_b,envmap_pars_vertex:xb,envmap_physical_pars_fragment:Db,envmap_vertex:Sb,fog_vertex:Mb,fog_pars_vertex:yb,fog_fragment:Eb,fog_pars_fragment:Tb,gradientmap_pars_fragment:bb,lightmap_pars_fragment:Ab,lights_lambert_fragment:Rb,lights_lambert_pars_fragment:Cb,lights_pars_begin:wb,lights_toon_fragment:Nb,lights_toon_pars_fragment:Ub,lights_phong_fragment:Lb,lights_phong_pars_fragment:Ob,lights_physical_fragment:Pb,lights_physical_pars_fragment:Ib,lights_fragment_begin:zb,lights_fragment_maps:Bb,lights_fragment_end:Fb,lightprobes_pars_fragment:Hb,logdepthbuf_fragment:Gb,logdepthbuf_pars_fragment:Vb,logdepthbuf_pars_vertex:kb,logdepthbuf_vertex:Xb,map_fragment:qb,map_pars_fragment:Wb,map_particle_fragment:Yb,map_particle_pars_fragment:Zb,metalnessmap_fragment:Kb,metalnessmap_pars_fragment:Qb,morphinstance_vertex:Jb,morphcolor_vertex:jb,morphnormal_vertex:$b,morphtarget_pars_vertex:eA,morphtarget_vertex:tA,normal_fragment_begin:nA,normal_fragment_maps:iA,normal_pars_fragment:aA,normal_pars_vertex:rA,normal_vertex:sA,normalmap_pars_fragment:oA,clearcoat_normal_fragment_begin:lA,clearcoat_normal_fragment_maps:uA,clearcoat_pars_fragment:cA,iridescence_pars_fragment:fA,opaque_fragment:dA,packing:hA,premultiplied_alpha_fragment:pA,project_vertex:mA,dithering_fragment:gA,dithering_pars_fragment:vA,roughnessmap_fragment:_A,roughnessmap_pars_fragment:xA,shadowmap_pars_fragment:SA,shadowmap_pars_vertex:MA,shadowmap_vertex:yA,shadowmask_pars_fragment:EA,skinbase_vertex:TA,skinning_pars_vertex:bA,skinning_vertex:AA,skinnormal_vertex:RA,specularmap_fragment:CA,specularmap_pars_fragment:wA,tonemapping_fragment:DA,tonemapping_pars_fragment:NA,transmission_fragment:UA,transmission_pars_fragment:LA,uv_pars_fragment:OA,uv_pars_vertex:PA,uv_vertex:IA,worldpos_vertex:zA,background_vert:BA,background_frag:FA,backgroundCube_vert:HA,backgroundCube_frag:GA,cube_vert:VA,cube_frag:kA,depth_vert:XA,depth_frag:qA,distance_vert:WA,distance_frag:YA,equirect_vert:ZA,equirect_frag:KA,linedashed_vert:QA,linedashed_frag:JA,meshbasic_vert:jA,meshbasic_frag:$A,meshlambert_vert:e1,meshlambert_frag:t1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:a1,meshnormal_frag:r1,meshphong_vert:s1,meshphong_frag:o1,meshphysical_vert:l1,meshphysical_frag:u1,meshtoon_vert:c1,meshtoon_frag:f1,points_vert:d1,points_frag:h1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:v1},qe={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},oa={basic:{uniforms:Zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Zn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Zn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Zn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Zn([qe.points,qe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Zn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Zn([qe.common,qe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Zn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Zn([qe.sprite,qe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Zn([qe.common,qe.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Zn([qe.lights,qe.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};oa.physical={uniforms:Zn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const _c={r:0,b:0,g:0},_1=new sn,fS=new dt;fS.set(-1,0,0,0,1,0,0,0,1);function x1(o,t,i,r,l,f){const d=new Ft(0);let h=l===!0?0:1,m,p,_=null,v=0,S=null;function E(w){let O=w.isScene===!0?w.background:null;if(O&&O.isTexture){const U=w.backgroundBlurriness>0;O=t.get(O,U)}return O}function T(w){let O=!1;const U=E(w);U===null?M(d,h):U&&U.isColor&&(M(U,1),O=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,f):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(w,O){const U=E(O);U&&U.isCubeTexture?(p===void 0&&(p=new fa(new Rl(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:ho(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(z,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=U,p.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(O.backgroundRotation)).transpose(),U.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(fS),p.material.toneMapped=Ct.getTransfer(U.colorSpace)!==qt,(_!==U||v!==U.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,_=U,v=U.version,S=o.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new fa(new fo(2,2),new vi({name:"BackgroundMaterial",uniforms:ho(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=Ct.getTransfer(U.colorSpace)!==qt,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(_!==U||v!==U.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,_=U,v=U.version,S=o.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function M(w,O){w.getRGB(_c,oS(o)),i.buffers.color.setClear(_c.r,_c.g,_c.b,O,f)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(w,O=1){d.set(w),h=O,M(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(w){h=w,M(d,h)},render:T,addToRenderList:C,dispose:x}}function S1(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=S(null);let f=l,d=!1;function h(Z,ie,de,F,se){let q=!1;const W=v(Z,F,de,ie);f!==W&&(f=W,p(f.object)),q=E(Z,F,de,se),q&&T(Z,F,de,se),se!==null&&t.update(se,o.ELEMENT_ARRAY_BUFFER),(q||d)&&(d=!1,U(Z,ie,de,F),se!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(se).buffer))}function m(){return o.createVertexArray()}function p(Z){return o.bindVertexArray(Z)}function _(Z){return o.deleteVertexArray(Z)}function v(Z,ie,de,F){const se=F.wireframe===!0;let q=r[ie.id];q===void 0&&(q={},r[ie.id]=q);const W=Z.isInstancedMesh===!0?Z.id:0;let le=q[W];le===void 0&&(le={},q[W]=le);let k=le[de.id];k===void 0&&(k={},le[de.id]=k);let j=k[se];return j===void 0&&(j=S(m()),k[se]=j),j}function S(Z){const ie=[],de=[],F=[];for(let se=0;se<i;se++)ie[se]=0,de[se]=0,F[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:de,attributeDivisors:F,object:Z,attributes:{},index:null}}function E(Z,ie,de,F){const se=f.attributes,q=ie.attributes;let W=0;const le=de.getAttributes();for(const k in le)if(le[k].location>=0){const ue=se[k];let Ce=q[k];if(Ce===void 0&&(k==="instanceMatrix"&&Z.instanceMatrix&&(Ce=Z.instanceMatrix),k==="instanceColor"&&Z.instanceColor&&(Ce=Z.instanceColor)),ue===void 0||ue.attribute!==Ce||Ce&&ue.data!==Ce.data)return!0;W++}return f.attributesNum!==W||f.index!==F}function T(Z,ie,de,F){const se={},q=ie.attributes;let W=0;const le=de.getAttributes();for(const k in le)if(le[k].location>=0){let ue=q[k];ue===void 0&&(k==="instanceMatrix"&&Z.instanceMatrix&&(ue=Z.instanceMatrix),k==="instanceColor"&&Z.instanceColor&&(ue=Z.instanceColor));const Ce={};Ce.attribute=ue,ue&&ue.data&&(Ce.data=ue.data),se[k]=Ce,W++}f.attributes=se,f.attributesNum=W,f.index=F}function C(){const Z=f.newAttributes;for(let ie=0,de=Z.length;ie<de;ie++)Z[ie]=0}function M(Z){x(Z,0)}function x(Z,ie){const de=f.newAttributes,F=f.enabledAttributes,se=f.attributeDivisors;de[Z]=1,F[Z]===0&&(o.enableVertexAttribArray(Z),F[Z]=1),se[Z]!==ie&&(o.vertexAttribDivisor(Z,ie),se[Z]=ie)}function w(){const Z=f.newAttributes,ie=f.enabledAttributes;for(let de=0,F=ie.length;de<F;de++)ie[de]!==Z[de]&&(o.disableVertexAttribArray(de),ie[de]=0)}function O(Z,ie,de,F,se,q,W){W===!0?o.vertexAttribIPointer(Z,ie,de,se,q):o.vertexAttribPointer(Z,ie,de,F,se,q)}function U(Z,ie,de,F){C();const se=F.attributes,q=de.getAttributes(),W=ie.defaultAttributeValues;for(const le in q){const k=q[le];if(k.location>=0){let j=se[le];if(j===void 0&&(le==="instanceMatrix"&&Z.instanceMatrix&&(j=Z.instanceMatrix),le==="instanceColor"&&Z.instanceColor&&(j=Z.instanceColor)),j!==void 0){const ue=j.normalized,Ce=j.itemSize,Fe=t.get(j);if(Fe===void 0)continue;const D=Fe.buffer,X=Fe.type,pe=Fe.bytesPerElement,ye=X===o.INT||X===o.UNSIGNED_INT||j.gpuType===Wp;if(j.isInterleavedBufferAttribute){const Se=j.data,Ie=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,et=j.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Te=0;Te<k.locationSize;Te++)x(k.location+Te,Se.meshPerAttribute);Z.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Te=0;Te<k.locationSize;Te++)M(k.location+Te);o.bindBuffer(o.ARRAY_BUFFER,D);for(let Te=0;Te<k.locationSize;Te++)O(k.location+Te,Ce/k.locationSize,X,ue,Ie*pe,(et+Ce/k.locationSize*Te)*pe,ye)}else{if(j.isInstancedBufferAttribute){for(let Se=0;Se<k.locationSize;Se++)x(k.location+Se,j.meshPerAttribute);Z.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Se=0;Se<k.locationSize;Se++)M(k.location+Se);o.bindBuffer(o.ARRAY_BUFFER,D);for(let Se=0;Se<k.locationSize;Se++)O(k.location+Se,Ce/k.locationSize,X,ue,Ce*pe,Ce/k.locationSize*Se*pe,ye)}}else if(W!==void 0){const ue=W[le];if(ue!==void 0)switch(ue.length){case 2:o.vertexAttrib2fv(k.location,ue);break;case 3:o.vertexAttrib3fv(k.location,ue);break;case 4:o.vertexAttrib4fv(k.location,ue);break;default:o.vertexAttrib1fv(k.location,ue)}}}}w()}function z(){$();for(const Z in r){const ie=r[Z];for(const de in ie){const F=ie[de];for(const se in F){const q=F[se];for(const W in q)_(q[W].object),delete q[W];delete F[se]}}delete r[Z]}}function P(Z){if(r[Z.id]===void 0)return;const ie=r[Z.id];for(const de in ie){const F=ie[de];for(const se in F){const q=F[se];for(const W in q)_(q[W].object),delete q[W];delete F[se]}}delete r[Z.id]}function y(Z){for(const ie in r){const de=r[ie];for(const F in de){const se=de[F];if(se[Z.id]===void 0)continue;const q=se[Z.id];for(const W in q)_(q[W].object),delete q[W];delete se[Z.id]}}}function N(Z){for(const ie in r){const de=r[ie],F=Z.isInstancedMesh===!0?Z.id:0,se=de[F];if(se!==void 0){for(const q in se){const W=se[q];for(const le in W)_(W[le].object),delete W[le];delete se[q]}delete de[F],Object.keys(de).length===0&&delete r[ie]}}}function $(){H(),d=!0,f!==l&&(f=l,p(f.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:$,resetDefaultState:H,dispose:z,releaseStatesOfGeometry:P,releaseStatesOfObject:N,releaseStatesOfProgram:y,initAttributes:C,enableAttribute:M,disableUnusedAttributes:w}}function M1(o,t,i){let r;function l(m){r=m}function f(m,p){o.drawArrays(r,m,p),i.update(p,r,1)}function d(m,p,_){_!==0&&(o.drawArraysInstanced(r,m,p,_),i.update(p,r,_))}function h(m,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,_);let S=0;for(let E=0;E<_;E++)S+=p[E];i.update(S,r,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function y1(o,t,i,r){let l;function f(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(y){return!(y!==Xi&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const N=y===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==gi&&y!==ua&&!N&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(ht("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),w=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:v,maxTextures:E,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:w,maxVaryings:O,maxFragmentUniforms:U,maxSamples:z,samples:P}}function E1(o){const t=this;let i=null,r=0,l=!1,f=!1;const d=new vr,h=new dt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,S){const E=v.length!==0||S||r!==0||l;return l=S,r=v.length,E},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(v,S){i=_(v,S,0)},this.setState=function(v,S,E){const T=v.clippingPlanes,C=v.clipIntersection,M=v.clipShadows,x=o.get(v);if(!l||T===null||T.length===0||f&&!M)f?_(null):p();else{const w=f?0:r,O=w*4;let U=x.clippingState||null;m.value=U,U=_(T,S,O,E);for(let z=0;z!==O;++z)U[z]=i[z];x.clippingState=U,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function _(v,S,E,T){const C=v!==null?v.length:0;let M=null;if(C!==0){if(M=m.value,T!==!0||M===null){const x=E+C*4,w=S.matrixWorldInverse;h.getNormalMatrix(w),(M===null||M.length<x)&&(M=new Float32Array(x));for(let O=0,U=E;O!==C;++O,U+=4)d.copy(v[O]).applyMatrix4(w,h),d.normal.toArray(M,U),M[U+3]=d.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,M}}class nm extends ti{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new aS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Rl(5,5,5),f=new vi({name:"CubemapFromEquirect",uniforms:ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ni,blending:so});f.uniforms.tEquirect.value=i;const d=new fa(l,f),h=i.minFilter;return i.minFilter===la&&(i.minFilter=Mn),new Bp(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,l);t.setRenderTarget(f)}}const W_=256,T1=3,b1=20,dS=256,hS=16,A1=3,R1=new ce,C1=new Ft;class Bc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bp(1,10,null),this._boxMesh=new fa(new Rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,l=100,f={}){const{size:d=256,position:h=R1}=f,m=this._renderer;this._setSize(d);const p=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const v=m.autoClear,S=m.autoClearColor,E=m.autoClearDepth,T=m.autoClearStencil,C=t.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,C===null&&(t.background=m.getClearColor(C1));const M=new Bp(r,l,_);return M.position.copy(h),M.update(m,t),m.autoClear=v,m.autoClearColor=S,m.autoClearDepth=E,m.autoClearStencil=T,t.background=C,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(W_,nT(t))}_fromTexture(t,i){t.mapping===lo||t.mapping===yl?this._setSize(t.image.length===0?W_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){const t=this._cubeSize,i=Y_(t,!1,!1),r=Math.log2(t)-T1;for(let l=0;l<=r;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Y_(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){const l=this._boxMesh,f=this._cubeCamera;l.material=r,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===lo||t.mapping===yl?(this._cubemapMaterial===null&&(this._cubemapMaterial=K_()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Z_()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w1(),this._integrationMaterial=D1());const i=this._cubeSize,r=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/hS);for(let d=0;d<=r;d++){const h=Bc.lodToRoughness(d,r);if(d>r-A1)f.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(dS*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=N1());const r=this._blurMaterial,l=r.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(t,0,r),l.envMap.value=t.texture,this._renderCube(f,0,r)}}function Y_(o,t,i){return new nm(o,{minFilter:la,generateMipmaps:t,type:Wi,colorSpace:Tl,depthBuffer:i})}function Cl(o,t,i){return new vi({name:o,uniforms:t,vertexShader:St.cube_vert,fragmentShader:i,side:ni,blending:so,depthTest:!1,depthWrite:!1})}function w1(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dS}u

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
	`)}function D1(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hS}},`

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
	`)}function N1(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b1}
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
	`)}function Z_(){return Cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function K_(){return Cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function U1(o){let t=new WeakMap,i=new WeakMap,r=null;function l(S,E=!1){return S==null?null:E?d(S):f(S)}function f(S){if(S&&S.isTexture){const E=S.mapping;if(E===Sh||E===Mh)if(t.has(S)){const T=t.get(S).texture;return h(T,S.mapping)}else{const T=S.image;if(T&&T.height>0){const C=new nm(T.height);return C.fromEquirectangularTexture(o,S),t.set(S,C),S.addEventListener("dispose",p),h(C.texture,S.mapping)}else return null}}return S}function d(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const E=S.mapping,T=E===Sh||E===Mh,C=E===lo||E===yl;if(T||C){let M=i.get(S);const x=M!==void 0?M.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==x)return r===null&&(r=new Bc(o)),M=T?r.fromEquirectangular(S,M):r.fromCubemap(S,M),M.texture.pmremVersion=S.pmremVersion,i.set(S,M),M.texture;if(M!==void 0)return M.texture;{const w=S.image;return T&&w&&w.height>0||C&&w&&m(w)?(r===null&&(r=new Bc(o)),M=T?r.fromEquirectangular(S):r.fromCubemap(S),M.texture.pmremVersion=S.pmremVersion,i.set(S,M),S.addEventListener("dispose",_),M.texture):null}}}return S}function h(S,E){return E===Sh?S.mapping=lo:E===Mh&&(S.mapping=yl),S}function m(S){let E=0;const T=6;for(let C=0;C<T;C++)S[C]!==void 0&&E++;return E===T}function p(S){const E=S.target;E.removeEventListener("dispose",p);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function _(S){const E=S.target;E.removeEventListener("dispose",_);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function v(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:v}}function L1(o){const t={};function i(r){if(t[r]!==void 0)return t[r];const l=o.getExtension(r);return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Cc("WebGLRenderer: "+r+" extension not supported."),l}}}function O1(o,t,i,r){const l={},f=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){m(T.target)}function m(T){T.index!==null&&t.remove(T.index);for(const M in T.attributes)t.remove(T.attributes[M]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const C=f.get(T);C&&(t.remove(C),f.delete(T)),r.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function p(T,C){return l[C.id]!==void 0||(C.addEventListener("dispose",h),l[C.id]=new WeakRef(C),d.register(C,C.id,C),i.memory.geometries++),C}function _(T){const C=T.attributes;for(const M in C)t.update(C[M],o.ARRAY_BUFFER)}function v(T){const C=T.index,M=T.attributes.position;let x=0;if(M===void 0)return;const w=C!==null?C.array.length:M.array.length/3-1,O=M.count>=65535?nS:tS,U=new O(Math.ceil(w/3)*6,1),z=U.array;if(C!==null){const y=C.array;x=C.version;for(let N=0,$=0;N<w;N+=3){const H=y[N+0],Z=y[N+1],ie=y[N+2];z[$++]=H,z[$++]=Z,z[$++]=Z,z[$++]=ie,z[$++]=ie,z[$++]=H}}else{x=M.version;for(let y=0,N=0;y<w;y+=3){const $=y+0,H=y+1,Z=y+2;z[N++]=$,z[N++]=H,z[N++]=H,z[N++]=Z,z[N++]=Z,z[N++]=$}}U.version=x;const P=f.get(T);P&&t.remove(P),f.set(T,U)}function S(T){const C=f.get(T);if(C){const M=T.index;M!==null&&C.version<M.version&&v(T)}else v(T);return f.get(T)}function E(){for(const T in l){const C=l[T].deref();C!==void 0&&m(C)}}return{get:p,update:_,getWireframeAttribute:S,dispose:E}}function P1(o,t,i){let r;function l(v){r=v}let f,d;function h(v){f=v.type,d=v.bytesPerElement}function m(v,S){o.drawElements(r,S,f,v*d),i.update(S,r,1)}function p(v,S,E){E!==0&&(o.drawElementsInstanced(r,S,f,v*d,E),i.update(S,r,E))}function _(v,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,f,v,0,E);let C=0;for(let M=0;M<E;M++)C+=S[M];i.update(C,r,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=_}function I1(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:zt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function z1(o,t,i){const r=new WeakMap,l=new cn;function f(d,h,m){const p=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=_!==void 0?_.length:0;let S=r.get(h);if(S===void 0||S.count!==v){let $=function(){y.dispose(),r.delete(h),h.removeEventListener("dispose",$)};S!==void 0&&S.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],w=h.morphAttributes.color||[];let O=0;E===!0&&(O=1),T===!0&&(O=2),C===!0&&(O=3);let U=h.attributes.position.count*O,z=1;U>t.maxTextureSize&&(z=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const P=new Float32Array(U*z*4*v),y=new jx(P,U,z,v);y.type=ua,y.needsUpdate=!0;const N=O*4;for(let H=0;H<v;H++){const Z=M[H],ie=x[H],de=w[H],F=U*z*4*H;for(let se=0;se<Z.count;se++){const q=se*N;E===!0&&(l.fromBufferAttribute(Z,se),P[F+q+0]=l.x,P[F+q+1]=l.y,P[F+q+2]=l.z,P[F+q+3]=0),T===!0&&(l.fromBufferAttribute(ie,se),P[F+q+4]=l.x,P[F+q+5]=l.y,P[F+q+6]=l.z,P[F+q+7]=0),C===!0&&(l.fromBufferAttribute(de,se),P[F+q+8]=l.x,P[F+q+9]=l.y,P[F+q+10]=l.z,P[F+q+11]=de.itemSize===4?l.w:1)}}S={count:v,texture:y,size:new Nt(U,z)},r.set(h,S),h.addEventListener("dispose",$)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let C=0;C<p.length;C++)E+=p[C];const T=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",T),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function B1(o,t,i,r,l){let f=new WeakMap;function d(p){const _=l.render.frame,v=p.geometry,S=t.get(p,v);if(f.get(S)!==_&&(t.update(S),f.set(S,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),f.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,_))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==_&&(E.update(),f.set(E,_))}return S}function h(){f=new WeakMap}function m(p){const _=p.target;_.removeEventListener("dispose",m),r.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const F1={[Lx]:"LINEAR_TONE_MAPPING",[Ox]:"REINHARD_TONE_MAPPING",[Px]:"CINEON_TONE_MAPPING",[Ix]:"ACES_FILMIC_TONE_MAPPING",[Bx]:"AGX_TONE_MAPPING",[Fx]:"NEUTRAL_TONE_MAPPING",[zx]:"CUSTOM_TONE_MAPPING"};function H1(o,t,i,r,l,f){const d=new ti(t,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const _=new yr;_.setAttribute("position",new ai([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new ai([0,2,0,0,2,0],2));const v=new LT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new fa(_,v),E=new wc(-1,1,1,-1,0,1);let T=null,C=null,M=!1,x,w=null,O=[],U=!1;this.setSize=function(z,P){d.setSize(z,P),h!==null&&h.setSize(z,P),m!==null&&m.setSize(z,P);for(let y=0;y<O.length;y++){const N=O[y];N.setSize&&N.setSize(z,P)}},this.setEffects=function(z){O=z,U=O.length>0&&O[0].isRenderPass===!0;const P=d.width,y=d.height;O.length>0&&h===null&&(h=new ti(P,y,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),m=new ti(P,y,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));const N=l===!0&&O.some($=>$.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&p===null&&(p=new co(P,y),f===!0&&(p.format=_r,p.type=uo)),d.dispose(),d.depthTexture=N?p:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let $=0;$<O.length;$++){const H=O[$];H.setSize&&H.setSize(P,y),N&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(p)}},this.begin=function(z,P){if(M||z.toneMapping===Pa&&O.length===0)return!1;if(w=P,P!==null){const y=P.width,N=P.height;(d.width!==y||d.height!==N)&&this.setSize(y,N)}return U===!1&&z.setRenderTarget(d),x=z.toneMapping,z.toneMapping=Pa,!0},this.hasRenderPass=function(){return U},this.end=function(z,P){z.toneMapping=x,M=!0;let y=d,N=h;for(let $=0;$<O.length;$++){const H=O[$];H.enabled!==!1&&(H.render(z,N,y,P),H.needsSwap!==!1&&(y=N,N=N===h?m:h))}if(T!==z.outputColorSpace||C!==z.toneMapping){T=z.outputColorSpace,C=z.toneMapping,v.defines={},Ct.getTransfer(T)===qt&&(v.defines.SRGB_TRANSFER="");const $=F1[C];$&&(v.defines[$]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=y.texture,z.setRenderTarget(w),z.render(S,E),w=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),_.dispose(),v.dispose()}}const pS=new kn,mS=new co(1,1),gS=new rS(1),vS=new jx,_S=new cT,xS=new aS,Q_=[],J_=[],j_=new Float32Array(16),$_=new Float32Array(9),ex=new Float32Array(4);function mo(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let f=Q_[l];if(f===void 0&&(f=new Float32Array(l),Q_[l]=f),t!==0){r.toArray(f,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(f,h)}return f}function yn(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function En(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function Vc(o,t){let i=J_[t];i===void 0&&(i=new Int32Array(t),J_[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function G1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function V1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2fv(this.addr,t),En(i,t)}}function k1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(yn(i,t))return;o.uniform3fv(this.addr,t),En(i,t)}}function X1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4fv(this.addr,t),En(i,t)}}function q1(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(yn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),En(i,t)}else{if(yn(i,r))return;ex.set(r),o.uniformMatrix2fv(this.addr,!1,ex),En(i,r)}}function W1(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(yn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),En(i,t)}else{if(yn(i,r))return;$_.set(r),o.uniformMatrix3fv(this.addr,!1,$_),En(i,r)}}function Y1(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(yn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),En(i,t)}else{if(yn(i,r))return;j_.set(r),o.uniformMatrix4fv(this.addr,!1,j_),En(i,r)}}function Z1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function K1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2iv(this.addr,t),En(i,t)}}function Q1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;o.uniform3iv(this.addr,t),En(i,t)}}function J1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4iv(this.addr,t),En(i,t)}}function j1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function $1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2uiv(this.addr,t),En(i,t)}}function eR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;o.uniform3uiv(this.addr,t),En(i,t)}}function tR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4uiv(this.addr,t),En(i,t)}}function kc(o){return o.version===0&&(o.compareFunction=Qx,o.needsUpdate=!0),o}function nR(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=kc(mS):f=pS,i.setTexture2D(t||f,l)}function iR(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||_S,l)}function aR(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=kc(gS):f=xS,i.setTextureCube(t||f,l)}function rR(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||vS,l)}function sR(o){switch(o){case 5126:return G1;case 35664:return V1;case 35665:return k1;case 35666:return X1;case 35674:return q1;case 35675:return W1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return K1;case 35668:case 35672:return Q1;case 35669:case 35673:return J1;case 5125:return j1;case 36294:return $1;case 36295:return eR;case 36296:return tR;case 35678:case 36198:case 36298:case 36306:case 35682:return nR;case 35679:case 36299:case 36307:return iR;case 35680:case 36300:case 36308:case 36293:return aR;case 36289:case 36303:case 36311:case 36292:return rR}}function oR(o,t){o.uniform1fv(this.addr,t)}function lR(o,t){const i=mo(t,this.size,2);o.uniform2fv(this.addr,i)}function uR(o,t){const i=mo(t,this.size,3);o.uniform3fv(this.addr,i)}function cR(o,t){const i=mo(t,this.size,4);o.uniform4fv(this.addr,i)}function fR(o,t){const i=mo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function dR(o,t){const i=mo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function hR(o,t){const i=mo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function pR(o,t){o.uniform1iv(this.addr,t)}function mR(o,t){o.uniform2iv(this.addr,t)}function gR(o,t){o.uniform3iv(this.addr,t)}function vR(o,t){o.uniform4iv(this.addr,t)}function _R(o,t){o.uniform1uiv(this.addr,t)}function xR(o,t){o.uniform2uiv(this.addr,t)}function SR(o,t){o.uniform3uiv(this.addr,t)}function MR(o,t){o.uniform4uiv(this.addr,t)}function yR(o,t,i){const r=this.cache,l=t.length,f=Vc(i,l);yn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=kc(mS):d=pS;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,f[h])}function ER(o,t,i){const r=this.cache,l=t.length,f=Vc(i,l);yn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||_S,f[d])}function TR(o,t,i){const r=this.cache,l=t.length,f=Vc(i,l);yn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=kc(gS):d=xS;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,f[h])}function bR(o,t,i){const r=this.cache,l=t.length,f=Vc(i,l);yn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||vS,f[d])}function AR(o){switch(o){case 5126:return oR;case 35664:return lR;case 35665:return uR;case 35666:return cR;case 35674:return fR;case 35675:return dR;case 35676:return hR;case 5124:case 35670:return pR;case 35667:case 35671:return mR;case 35668:case 35672:return gR;case 35669:case 35673:return vR;case 5125:return _R;case 36294:return xR;case 36295:return SR;case 36296:return MR;case 35678:case 36198:case 36298:case 36306:case 35682:return yR;case 35679:case 36299:case 36307:return ER;case 35680:case 36300:case 36308:case 36293:return TR;case 36289:case 36303:case 36311:case 36292:return bR}}class RR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=sR(i.type)}}class CR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=AR(i.type)}}class wR{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(t,i[h.id],r)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function tx(o,t){o.seq.push(t),o.map[t.id]=t}function DR(o,t,i){const r=o.name,l=r.length;for(Wh.lastIndex=0;;){const f=Wh.exec(r),d=Wh.lastIndex;let h=f[1];const m=f[2]==="]",p=f[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){tx(i,p===void 0?new RR(h,o,t):new CR(h,o,t));break}else{let v=i.map[h];v===void 0&&(v=new wR(h),tx(i,v)),i=v}}}class Dc{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=t.getActiveUniform(i,d),m=t.getUniformLocation(i,h.name);DR(h,m,this)}const l=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(t,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],m=r[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,f=t.length;l!==f;++l){const d=t[l];d.id in i&&r.push(d)}return r}}function nx(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const NR=37297;let UR=0;function LR(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=l;d<f;d++){const h=d+1;r.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const ix=new dt;function OR(o){Ct._getMatrix(ix,Ct.workingColorSpace,o);const t=`mat3( ${ix.elements.map(i=>i.toFixed(4))} )`;switch(Ct.getTransfer(o)){case Oc:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function ax(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+LR(o.getShaderSource(t),h)}else return f}function PR(o,t){const i=OR(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const IR={[Lx]:"Linear",[Ox]:"Reinhard",[Px]:"Cineon",[Ix]:"ACESFilmic",[Bx]:"AgX",[Fx]:"Neutral",[zx]:"Custom"};function zR(o,t){const i=IR[t];return i===void 0?(ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xc=new ce;function BR(){Ct.getLuminanceCoefficients(xc);const o=xc.x.toFixed(4),t=xc.y.toFixed(4),i=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function HR(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function GR(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(t,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function xl(o){return o!==""}function rx(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sx(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const VR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace(VR,kR)}function kR(o,t){const i=St[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fp(i)}const XR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(o){return o.replace(XR,qR)}function qR(o,t,i,r){let l="";for(let f=parseInt(t);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function lx(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const WR={[Ec]:"SHADOWMAP_TYPE_PCF",[_l]:"SHADOWMAP_TYPE_VSM"};function YR(o){return WR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ZR={[yl]:"ENVMAP_MODE_REFRACTION"};function KR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":ZR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const QR={[Ux]:"ENVMAP_BLENDING_MULTIPLY",[BE]:"ENVMAP_BLENDING_MIX",[FE]:"ENVMAP_BLENDING_ADD"};function JR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":QR[o.combine]||"ENVMAP_BLENDING_NONE"}function jR(o,t,i,r){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=YR(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=KR(i),v=JR(i),S=FR(i),E=HR(f),T=l.createProgram();let C,M,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(C=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(xl).join(`
`),C.length>0&&(C+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(xl).join(`
`),M.length>0&&(M+=`
`)):(C=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),M=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Pa?"#define TONE_MAPPING":"",i.toneMapping!==Pa?St.tonemapping_pars_fragment:"",i.toneMapping!==Pa?zR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,PR("linearToOutputTexel",i.outputColorSpace),BR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(xl).join(`
`)),d=Fp(d),d=rx(d,i),d=sx(d,i),h=Fp(h),h=rx(h,i),h=sx(h,i),d=ox(d),h=ox(h),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,C=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,M=["#define varying in",i.glslVersion===T_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===T_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const w=x+C+d,O=x+M+h,U=nx(l,l.VERTEX_SHADER,w),z=nx(l,l.FRAGMENT_SHADER,O);l.attachShader(T,U),l.attachShader(T,z),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(H){if(o.debug.checkShaderErrors){const Z=l.getProgramInfoLog(T)||"",ie=l.getShaderInfoLog(U)||"",de=l.getShaderInfoLog(z)||"",F=Z.trim(),se=ie.trim(),q=de.trim();let W=!0,le=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,U,z);else{const k=ax(l,U,"vertex"),j=ax(l,z,"fragment");zt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+F+`
`+k+`
`+j)}else F!==""?ht("WebGLProgram: Program Info Log:",F):(se===""||q==="")&&(le=!1);le&&(H.diagnostics={runnable:W,programLog:F,vertexShader:{log:se,prefix:C},fragmentShader:{log:q,prefix:M}})}l.deleteShader(U),l.deleteShader(z),y=new Dc(l,T),N=GR(l,T)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let $=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=l.getProgramParameter(T,NR)),$},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=UR++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=U,this.fragmentShader=z,this}let $R=0;class eC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,r){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new tC(t),i.set(t,r)),r}}class tC{constructor(t){this.id=$R++,this.code=t,this.usedTimes=0}}function nC(o){return o===Jr||o===Uc||o===Lc}function iC(o,t,i,r,l,f){const d=new $x,h=new eC,m=new Set,p=[],_=new Map,v=r.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return m.add(y),y===0?"uv":`uv${y}`}function T(y,N,$,H,Z,ie){const de=H.fog,F=Z.geometry,se=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=t.get(y.envMap||se,q),le=S[y.type];let k=r.precision;y.precision!==null&&(k=r.getMaxPrecision(y.precision),k!==y.precision&&ht("WebGLProgram.getParameters:",y.precision,"not supported, using",k,"instead."));const j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ue=j!==void 0?j.length:0;let Ce=0;F.morphAttributes.position!==void 0&&(Ce=1),F.morphAttributes.normal!==void 0&&(Ce=2),F.morphAttributes.color!==void 0&&(Ce=3);let Fe,D,X,pe;if(le){const Xe=oa[le];Fe=Xe.vertexShader,D=Xe.fragmentShader}else{Fe=y.vertexShader,D=y.fragmentShader;const Xe=h.getVertexShaderStage(y),Ot=h.getFragmentShaderStage(y);h.update(y,Xe,Ot),X=Xe.id,pe=Ot.id}const ye=o.getRenderTarget(),Se=o.state.buffers.depth.getReversed(),Ie=Z.isInstancedMesh===!0,et=Z.isBatchedMesh===!0,Te=!!y.map,ke=!!y.matcap,Et=!!W,be=Et&&W.isPMREMTexture===!0,Ye=!!y.aoMap,ut=!!y.lightMap,vt=!!y.bumpMap&&y.wireframe===!1,at=!!y.normalMap,fn=!!y.displacementMap,$t=!!y.emissiveMap,dn=!!y.metalnessMap,wn=!!y.roughnessMap,Dn=y.anisotropy>0,Y=y.clearcoat>0,Fn=y.diffuseRoughness>0,Ht=y.dispersion>0,Wt=y.retroreflectivity>0,He=y.iridescence>0,Yt=y.sheen>0,nt=y.transmission>0,ot=Dn&&!!y.anisotropyMap,L=Y&&!!y.clearcoatMap,b=Y&&!!y.clearcoatNormalMap,te=Y&&!!y.clearcoatRoughnessMap,Re=Fn&&!!y.diffuseRoughnessMap,Ee=He&&!!y.iridescenceMap,Ue=He&&!!y.iridescenceThicknessMap,ze=Yt&&!!y.sheenColorMap,he=Yt&&!!y.sheenRoughnessMap,_e=!!y.specularMap,Le=!!y.specularColorMap,B=!!y.specularIntensityMap,ve=nt&&!!y.transmissionMap,me=nt&&!!y.thicknessMap,Oe=!!y.gradientMap,we=!!y.alphaMap,Pe=y.alphaTest>0,$e=!!y.alphaHash,it=!!y.extensions;let Ae=Pa;y.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Ae=o.toneMapping);const Ze=be?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,pt={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:Fe,fragmentShader:D,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:k,batching:et,batchingColor:et&&Z._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&Z.instanceColor!==null,instancingMorph:Ie&&Z.morphTexture!==null,outputColorSpace:ye===null?o.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Te,matcap:ke,envMap:Et,envMapMode:Et&&W.mapping,envMapPMREM:be,envMapMaxLod:be?Ze.length-1:null,envMapSize:be?Ze[0].width:null,aoMap:Ye,lightMap:ut,bumpMap:vt,normalMap:at,displacementMap:fn,emissiveMap:$t,normalMapObjectSpace:at&&y.normalMapType===VE,normalMapTangentSpace:at&&y.normalMapType===E_,packedNormalMap:at&&y.normalMapType===E_&&nC(y.normalMap.format),metalnessMap:dn,roughnessMap:wn,anisotropy:Dn,anisotropyMap:ot,clearcoat:Y,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:te,diffuseRoughness:Fn,diffuseRoughnessMap:Re,dispersion:Ht,retroreflection:Wt,iridescence:He,iridescenceMap:Ee,iridescenceThicknessMap:Ue,sheen:Yt,sheenColorMap:ze,sheenRoughnessMap:he,specularMap:_e,specularColorMap:Le,specularIntensityMap:B,transmission:nt,transmissionMap:ve,thicknessMap:me,gradientMap:Oe,opaque:y.transparent===!1&&y.blending===Sl&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:Pe,alphaHash:$e,combine:y.combine,mapUv:Te&&E(y.map.channel),aoMapUv:Ye&&E(y.aoMap.channel),lightMapUv:ut&&E(y.lightMap.channel),bumpMapUv:vt&&E(y.bumpMap.channel),normalMapUv:at&&E(y.normalMap.channel),displacementMapUv:fn&&E(y.displacementMap.channel),emissiveMapUv:$t&&E(y.emissiveMap.channel),metalnessMapUv:dn&&E(y.metalnessMap.channel),roughnessMapUv:wn&&E(y.roughnessMap.channel),anisotropyMapUv:ot&&E(y.anisotropyMap.channel),clearcoatMapUv:L&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Re&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:he&&E(y.sheenRoughnessMap.channel),specularMapUv:_e&&E(y.specularMap.channel),specularColorMapUv:Le&&E(y.specularColorMap.channel),specularIntensityMapUv:B&&E(y.specularIntensityMap.channel),transmissionMapUv:ve&&E(y.transmissionMap.channel),thicknessMapUv:me&&E(y.thicknessMap.channel),alphaMapUv:we&&E(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(at||Dn),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!F.attributes.uv&&(Te||we),fog:!!de,useFog:y.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&at===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Se,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ce,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:ie.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&$.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Te&&y.map.isVideoTexture===!0&&Ct.getTransfer(y.map.colorSpace)===qt,decodeVideoTextureEmissive:$t&&y.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(y.emissiveMap.colorSpace)===qt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ni,flipSided:y.side===ni,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:it&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&y.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pt.vertexUv1s=m.has(1),pt.vertexUv2s=m.has(2),pt.vertexUv3s=m.has(3),m.clear(),pt}function C(y){const N=[];if(y.shaderID?N.push(y.shaderID):(N.push(y.customVertexShaderID),N.push(y.customFragmentShaderID)),y.defines!==void 0)for(const $ in y.defines)N.push($),N.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(M(N,y),x(N,y),N.push(o.outputColorSpace)),N.push(y.customProgramCacheKey),N.join()}function M(y,N){y.push(N.precision),y.push(N.outputColorSpace),y.push(N.envMapMode),y.push(N.envMapPMREM),y.push(N.envMapMaxLod),y.push(N.envMapSize),y.push(N.mapUv),y.push(N.alphaMapUv),y.push(N.lightMapUv),y.push(N.aoMapUv),y.push(N.bumpMapUv),y.push(N.normalMapUv),y.push(N.displacementMapUv),y.push(N.emissiveMapUv),y.push(N.metalnessMapUv),y.push(N.roughnessMapUv),y.push(N.anisotropyMapUv),y.push(N.clearcoatMapUv),y.push(N.clearcoatNormalMapUv),y.push(N.clearcoatRoughnessMapUv),y.push(N.diffuseRoughnessMapUv),y.push(N.iridescenceMapUv),y.push(N.iridescenceThicknessMapUv),y.push(N.sheenColorMapUv),y.push(N.sheenRoughnessMapUv),y.push(N.specularMapUv),y.push(N.specularColorMapUv),y.push(N.specularIntensityMapUv),y.push(N.transmissionMapUv),y.push(N.thicknessMapUv),y.push(N.combine),y.push(N.fogExp2),y.push(N.sizeAttenuation),y.push(N.morphTargetsCount),y.push(N.numSunLights),y.push(N.numDirLights),y.push(N.numPointLights),y.push(N.numSpotLights),y.push(N.numSpotLightMaps),y.push(N.numHemiLights),y.push(N.numRectAreaLights),y.push(N.numSunLightShadows),y.push(N.numDirLightShadows),y.push(N.numPointLightShadows),y.push(N.numSpotLightShadows),y.push(N.numSpotLightShadowsWithMaps),y.push(N.numLightProbes),y.push(N.numLightProbeGrids),y.push(N.shadowMapType),y.push(N.toneMapping),y.push(N.numClippingPlanes),y.push(N.numClipIntersection),y.push(N.depthPacking)}function x(y,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function w(y){const N=S[y.type];let $;if(N){const H=oa[N];$=DT.clone(H.uniforms)}else $=y.uniforms;return $}function O(y,N){let $=_.get(N);return $!==void 0?++$.usedTimes:($=new jR(o,N,y,l),p.push($),_.set(N,$)),$}function U(y){if(--y.usedTimes===0){const N=p.indexOf(y);p[N]=p[p.length-1],p.pop(),_.delete(y.cacheKey),y.destroy()}}function z(y){h.remove(y)}function P(){h.dispose()}return{getParameters:T,getProgramCacheKey:C,getUniforms:w,acquireProgram:O,releaseProgram:U,releaseShaderCache:z,programs:p,dispose:P}}function aC(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function f(){o=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:f}}function rC(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function ux(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function cx(){const o=[];let t=0;const i=[],r=[],l=[];function f(){t=0,i.length=0,r.length=0,l.length=0}function d(S){let E=0;return S.isInstancedMesh&&(E+=2),S.isSkinnedMesh&&(E+=1),E}function h(S,E,T,C,M,x){let w=o[t];return w===void 0?(w={id:S.id,object:S,geometry:E,material:T,materialVariant:d(S),groupOrder:C,renderOrder:S.renderOrder,z:M,group:x},o[t]=w):(w.id=S.id,w.object=S,w.geometry=E,w.material=T,w.materialVariant=d(S),w.groupOrder=C,w.renderOrder=S.renderOrder,w.z=M,w.group=x),t++,w}function m(S,E,T,C,M,x,w){w.reversedDepth===!0&&(M=-M);const O=h(S,E,T,C,M,x);T.transmission>0?r.push(O):T.transparent===!0?l.push(O):i.push(O)}function p(S,E,T,C,M,x){const w=h(S,E,T,C,M,x);T.transmission>0?r.unshift(w):T.transparent===!0?l.unshift(w):i.unshift(w)}function _(S,E){i.length>1&&i.sort(S||rC),r.length>1&&r.sort(E||ux),l.length>1&&l.sort(E||ux)}function v(){for(let S=t,E=o.length;S<E;S++){const T=o[S];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:m,unshift:p,finish:v,sort:_}}function sC(){let o=new WeakMap;function t(r,l){const f=o.get(r);let d;return f===void 0?(d=new cx,o.set(r,[d])):l>=f.length?(d=new cx,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function oC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ce,color:new Ft};break;case"SpotLight":i={position:new ce,direction:new ce,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ce,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ce,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":i={color:new Ft,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return o[t.id]=i,i}}}function lC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let uC=0;function cC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function fC(o){const t=new oC,i=lC(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ce);const l=new ce,f=new sn,d=new sn;function h(p){let _=0,v=0,S=0;for(let ie=0;ie<9;ie++)r.probe[ie].set(0,0,0);let E=0,T=0,C=0,M=0,x=0,w=0,O=0,U=0,z=0,P=0,y=0,N=0,$=0,H=0;p.sort(cC);for(let ie=0,de=p.length;ie<de;ie++){const F=p[ie],se=F.color,q=F.intensity,W=F.distance;let le=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Jr?le=F.shadow.map.texture:le=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)_+=se.r*q,v+=se.g*q,S+=se.b*q;else if(F.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(F.sh.coefficients[k],q);H++}else if(F.isSunLight){const k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const j=F.shadow,ue=i.get(F);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),r.sunShadow[T]=ue,r.sunShadowMap[T]=le;const Ce=j.getViewportCount();for(let Fe=0;Fe<Ce;Fe++)r.sunShadowMatrix[C+Fe]=j.getMatrix(Fe),r.sunShadowCascade[C+Fe]=j._cascadeData[Fe];C+=Ce,T++}r.sun[E]=k,E++}else if(F.isDirectionalLight){const k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const j=F.shadow,ue=i.get(F);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize=j.mapSize,r.directionalShadow[M]=ue,r.directionalShadowMap[M]=le,r.directionalShadowMatrix[M]=F.shadow.matrix,z++}r.directional[M]=k,M++}else if(F.isSpotLight){const k=t.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(se).multiplyScalar(q),k.distance=W,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,r.spot[w]=k;const j=F.shadow;if(F.map&&(r.spotLightMap[N]=F.map,N++,j.updateMatrices(F),F.castShadow&&$++),r.spotLightMatrix[w]=j.matrix,F.castShadow){const ue=i.get(F);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize=j.mapSize,r.spotShadow[w]=ue,r.spotShadowMap[w]=le,y++}w++}else if(F.isRectAreaLight){const k=t.get(F);k.color.copy(se).multiplyScalar(q),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),r.rectArea[O]=k,O++}else if(F.isPointLight){const k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const j=F.shadow,ue=i.get(F);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize=j.mapSize,ue.shadowCameraNear=j.camera.near,ue.shadowCameraFar=j.camera.far,r.pointShadow[x]=ue,r.pointShadowMap[x]=le,r.pointShadowMatrix[x]=F.shadow.matrix,P++}r.point[x]=k,x++}else if(F.isHemisphereLight){const k=t.get(F);k.skyColor.copy(F.color).multiplyScalar(q),k.groundColor.copy(F.groundColor).multiplyScalar(q),r.hemi[U]=k,U++}}O>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qe.LTC_FLOAT_1,r.rectAreaLTC2=qe.LTC_FLOAT_2):(r.rectAreaLTC1=qe.LTC_HALF_1,r.rectAreaLTC2=qe.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=v,r.ambient[2]=S;const Z=r.hash;(Z.sunLength!==E||Z.directionalLength!==M||Z.pointLength!==x||Z.spotLength!==w||Z.rectAreaLength!==O||Z.hemiLength!==U||Z.numSunShadows!==T||Z.numDirectionalShadows!==z||Z.numPointShadows!==P||Z.numSpotShadows!==y||Z.numSpotMaps!==N||Z.numLightProbes!==H)&&(r.sun.length=E,r.directional.length=M,r.spot.length=w,r.rectArea.length=O,r.point.length=x,r.hemi.length=U,r.sunShadow.length=T,r.sunShadowMap.length=T,r.sunShadowMatrix.length=C,r.sunShadowCascade.length=C,r.directionalShadow.length=z,r.directionalShadowMap.length=z,r.directionalShadowMatrix.length=z,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+N-$,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=$,r.numLightProbes=H,Z.sunLength=E,Z.directionalLength=M,Z.pointLength=x,Z.spotLength=w,Z.rectAreaLength=O,Z.hemiLength=U,Z.numSunShadows=T,Z.numDirectionalShadows=z,Z.numPointShadows=P,Z.numSpotShadows=y,Z.numSpotMaps=N,Z.numLightProbes=H,r.version=uC++)}function m(p,_){let v=0,S=0,E=0,T=0,C=0,M=0;const x=_.matrixWorldInverse;for(let w=0,O=p.length;w<O;w++){const U=p[w];if(U.isSunLight){const z=r.sun[v];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(x),v++}else if(U.isDirectionalLight){const z=r.directional[S];z.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(x),S++}else if(U.isSpotLight){const z=r.spot[T];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(x),z.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(x),T++}else if(U.isRectAreaLight){const z=r.rectArea[C];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(x),d.identity(),f.copy(U.matrixWorld),f.premultiply(x),d.extractRotation(f),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),C++}else if(U.isPointLight){const z=r.point[E];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(x),E++}else if(U.isHemisphereLight){const z=r.hemi[M];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(x),M++}}}return{setup:h,setupView:m,state:r}}function fx(o){const t=new fC(o),i=[],r=[],l=[];function f(v){_.camera=v,i.length=0,r.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){r.push(v)}function m(){t.setup(i),l.sort((v,S)=>v.priority-S.priority||v.id-S.id)}function p(v){t.setupView(i,v)}const _={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:_,setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function dC(o){let t=new WeakMap;function i(l,f=0){const d=t.get(l);let h;return d===void 0?(h=new fx(o),t.set(l,[h])):f>=d.length?(h=new fx(o),d.push(h)):h=d[f],h}function r(){t=new WeakMap}return{get:i,dispose:r}}const hC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pC=`uniform sampler2D shadow_pass;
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
}`,mC=[new ce(1,0,0),new ce(-1,0,0),new ce(0,1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1)],gC=[new ce(0,-1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1),new ce(0,-1,0),new ce(0,-1,0)],dx=new sn,ml=new ce,Yh=new ce;function vC(o,t,i){let r=new zc;const l=new Nt,f=new Nt,d=new cn,h=new OT,m=new PT,p={},_=i.maxTextureSize,v={[Qr]:ni,[ni]:Qr,[Ni]:Ni},S=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:hC,fragmentShader:pC}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const T=new yr;T.setAttribute("position",new Sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new fa(T,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let x=this.type;this.render=function(P,y,N){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;this.type===ME&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ec);const $=o.getRenderTarget(),H=o.getActiveCubeFace(),Z=o.getActiveMipmapLevel(),ie=o.state;ie.setBlending(so),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const de=x!==this.type;de&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(se=>se.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,se=P.length;F<se;F++){const q=P[F],W=q.shadow;if(W===void 0){ht("WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const le=W.getFrameExtents();l.multiply(le),f.copy(W.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(f.x=Math.floor(_/le.x),l.x=f.x*le.x,W.mapSize.x=f.x),l.y>_&&(f.y=Math.floor(_/le.y),l.y=f.y*le.y,W.mapSize.y=f.y));const k=o.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||de===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===_l){if(q.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ti(l.x,l.y,{format:Jr,type:Wi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),W.map.texture.name=q.name+".shadowMap",W.map.depthTexture=new co(l.x,l.y,ua),W.map.depthTexture.name=q.name+".shadowMapDepth",W.map.depthTexture.format=Mr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Bn,W.map.depthTexture.magFilter=Bn}else q.isPointLight?(W.map=new nm(l.x),W.map.depthTexture=new rS(l.x,ca)):(W.map=new ti(l.x,l.y),W.map.depthTexture=new co(l.x,l.y,ca)),W.map.depthTexture.name=q.name+".shadowMap",W.map.depthTexture.format=Mr,this.type===Ec?(W.map.depthTexture.compareFunction=k?Kx:Zx,W.map.depthTexture.minFilter=Mn,W.map.depthTexture.magFilter=Mn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Bn,W.map.depthTexture.magFilter=Bn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==l.x||W.map.height!==l.y)&&W.map.setSize(l.x,l.y);const j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();q.isPointLight!==!0&&W.updateMatrices(q,N);const ue=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:N.layers;for(let Ce=0;Ce<j;Ce++){const Fe=W.getCamera(Ce);if(q.isPointLight){const D=W.camera,X=W.matrix,pe=q.distance||D.far;pe!==D.far&&(D.far=pe,D.updateProjectionMatrix()),ml.setFromMatrixPosition(q.matrixWorld),D.position.copy(ml),Yh.copy(D.position),Yh.add(mC[Ce]),D.up.copy(gC[Ce]),D.lookAt(Yh),D.updateMatrixWorld(),X.makeTranslation(-ml.x,-ml.y,-ml.z),dx.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),W._frustum.setFromProjectionMatrix(dx,D.coordinateSystem,D.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)o.setRenderTarget(W.map,Ce),o.clear();else{Ce===0&&(o.setRenderTarget(W.map),o.clear());const D=W.getViewport(Ce);d.set(f.x*D.x,f.y*D.y,f.x*D.z,f.y*D.w),ie.viewport(d)}r=W.getFrustum(Ce),U(y,N,Fe,q,ue,this.type)}W.isPointLightShadow!==!0&&this.type===_l&&w(W,N),W.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget($,H,Z)};function w(P,y){const N=t.update(C);S.defines.VSM_SAMPLES!==P.blurSamples&&(S.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null?P.mapPass=new ti(l.x,l.y,{format:Jr,type:Wi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),S.uniforms.shadow_pass.value=P.map.depthTexture,S.uniforms.resolution.value.set(P.map.width,P.map.height),S.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(y,null,N,S,C,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(y,null,N,E,C,null)}function O(P,y,N,$){let H=null;const Z=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(Z!==void 0)H=Z;else if(H=N.isPointLight===!0?m:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const ie=H.uuid,de=y.uuid;let F=p[ie];F===void 0&&(F={},p[ie]=F);let se=F[de];se===void 0&&(se=H.clone(),F[de]=se,y.addEventListener("dispose",z)),H=se}if(H.visible=y.visible,H.wireframe=y.wireframe,$===_l?H.side=y.shadowSide!==null?y.shadowSide:y.side:H.side=y.shadowSide!==null?y.shadowSide:v[y.side],H.alphaMap=y.alphaMap,H.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,H.map=y.map,H.clipShadows=y.clipShadows,H.clippingPlanes=y.clippingPlanes,H.clipIntersection=y.clipIntersection,H.displacementMap=y.displacementMap,H.displacementScale=y.displacementScale,H.displacementBias=y.displacementBias,H.wireframeLinewidth=y.wireframeLinewidth,H.linewidth=y.linewidth,N.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const ie=o.properties.get(H);ie.light=N}return H}function U(P,y,N,$,H,Z){if(P.visible===!1)return;if(P.layers.test(H)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Z===_l)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const F=t.update(P),se=P.material;if(Array.isArray(se)){const q=F.groups;for(let W=0,le=q.length;W<le;W++){const k=q[W],j=se[k.materialIndex];if(j&&j.visible){const ue=O(P,j,$,Z);P.onBeforeShadow(o,P,y,N,F,ue,k),o.renderBufferDirect(N,null,F,ue,P,k),P.onAfterShadow(o,P,y,N,F,ue,k)}}}else if(se.visible){const q=O(P,se,$,Z);P.onBeforeShadow(o,P,y,N,F,q,null),o.renderBufferDirect(N,null,F,q,P,null),P.onAfterShadow(o,P,y,N,F,q,null)}}const de=P.children;for(let F=0,se=de.length;F<se;F++)U(de[F],y,N,$,H,Z)}function z(P){P.target.removeEventListener("dispose",z);for(const N in p){const $=p[N],H=P.target.uuid;H in $&&($[H].dispose(),delete $[H])}}}function _C(o,t){function i(){let B=!1;const ve=new cn;let me=null;const Oe=new cn(0,0,0,0);return{setMask:function(we){me!==we&&!B&&(o.colorMask(we,we,we,we),me=we)},setLocked:function(we){B=we},setClear:function(we,Pe,$e,it,Ae){Ae===!0&&(we*=it,Pe*=it,$e*=it),ve.set(we,Pe,$e,it),Oe.equals(ve)===!1&&(o.clearColor(we,Pe,$e,it),Oe.copy(ve))},reset:function(){B=!1,me=null,Oe.set(-1,0,0,0)}}}function r(){let B=!1,ve=!1,me=null,Oe=null,we=null;return{setReversed:function(Pe){if(ve!==Pe){const $e=t.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ve=Pe;const it=we;we=null,this.setClear(it)}},getReversed:function(){return ve},setTest:function(Pe){Pe?Se(o.DEPTH_TEST):Ie(o.DEPTH_TEST)},setMask:function(Pe){me!==Pe&&!B&&(o.depthMask(Pe),me=Pe)},setFunc:function(Pe){if(ve&&(Pe=eT[Pe]),Oe!==Pe){switch(Pe){case jh:o.depthFunc(o.NEVER);break;case $h:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case Ml:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case np:o.depthFunc(o.GEQUAL);break;case ip:o.depthFunc(o.GREATER);break;case ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Oe=Pe}},setLocked:function(Pe){B=Pe},setClear:function(Pe){we!==Pe&&(we=Pe,ve&&(Pe=1-Pe),o.clearDepth(Pe))},reset:function(){B=!1,me=null,Oe=null,we=null,ve=!1}}}function l(){let B=!1,ve=null,me=null,Oe=null,we=null,Pe=null,$e=null,it=null,Ae=null;return{setTest:function(Ze){B||(Ze?Se(o.STENCIL_TEST):Ie(o.STENCIL_TEST))},setMask:function(Ze){ve!==Ze&&!B&&(o.stencilMask(Ze),ve=Ze)},setFunc:function(Ze,pt,Xe){(me!==Ze||Oe!==pt||we!==Xe)&&(o.stencilFunc(Ze,pt,Xe),me=Ze,Oe=pt,we=Xe)},setOp:function(Ze,pt,Xe){(Pe!==Ze||$e!==pt||it!==Xe)&&(o.stencilOp(Ze,pt,Xe),Pe=Ze,$e=pt,it=Xe)},setLocked:function(Ze){B=Ze},setClear:function(Ze){Ae!==Ze&&(o.clearStencil(Ze),Ae=Ze)},reset:function(){B=!1,ve=null,me=null,Oe=null,we=null,Pe=null,$e=null,it=null,Ae=null}}}const f=new i,d=new r,h=new l;let m={};const p=new WeakMap;let _={},v={},S={},E=new WeakMap,T=[],C=null,M=!1,x=null,w=null,O=null,U=null,z=null,P=null,y=null,N=new Ft(0,0,0),$=0,H=!1,Z=null,ie=null,de=null,F=null,se=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,le=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=le>=1):k.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=le>=2);let j=null,ue={};const Ce=o.getParameter(o.SCISSOR_BOX),Fe=o.getParameter(o.VIEWPORT),D=new cn().fromArray(Ce),X=new cn().fromArray(Fe);function pe(B,ve,me,Oe){const we=new Uint8Array(4),Pe=o.createTexture();o.bindTexture(B,Pe),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $e=0;$e<me;$e++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(ve,0,o.RGBA,1,1,Oe,0,o.RGBA,o.UNSIGNED_BYTE,we):o.texImage2D(ve+$e,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,we);return Pe}const ye={};ye[o.TEXTURE_2D]=pe(o.TEXTURE_2D,o.TEXTURE_2D,1),ye[o.TEXTURE_CUBE_MAP]=pe(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[o.TEXTURE_2D_ARRAY]=pe(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ye[o.TEXTURE_3D]=pe(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Se(o.DEPTH_TEST),d.setFunc(Ml),vt(!1),at(x_),Se(o.CULL_FACE),Ye(so);function Se(B){_[B]!==!0&&(o.enable(B),_[B]=!0)}function Ie(B){_[B]!==!1&&(o.disable(B),_[B]=!1)}function et(B,ve){return S[B]!==ve?(o.bindFramebuffer(B,ve),S[B]=ve,B===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=ve),B===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=ve),!0):!1}function Te(B,ve){let me=T,Oe=!1;if(B){me=E.get(ve),me===void 0&&(me=[],E.set(ve,me));const we=B.textures;if(me.length!==we.length||me[0]!==o.COLOR_ATTACHMENT0){for(let Pe=0,$e=we.length;Pe<$e;Pe++)me[Pe]=o.COLOR_ATTACHMENT0+Pe;me.length=we.length,Oe=!0}}else me[0]!==o.BACK&&(me[0]=o.BACK,Oe=!0);Oe&&o.drawBuffers(me)}function ke(B){return C!==B?(o.useProgram(B),C=B,!0):!1}const Et={[Kr]:o.FUNC_ADD,[yE]:o.FUNC_SUBTRACT,[EE]:o.FUNC_REVERSE_SUBTRACT};Et[TE]=o.MIN,Et[bE]=o.MAX;const be={[AE]:o.ZERO,[Jh]:o.ONE,[RE]:o.SRC_COLOR,[Dx]:o.SRC_ALPHA,[LE]:o.SRC_ALPHA_SATURATE,[NE]:o.DST_COLOR,[wE]:o.DST_ALPHA,[CE]:o.ONE_MINUS_SRC_COLOR,[Nx]:o.ONE_MINUS_SRC_ALPHA,[UE]:o.ONE_MINUS_DST_COLOR,[DE]:o.ONE_MINUS_DST_ALPHA,[OE]:o.CONSTANT_COLOR,[PE]:o.ONE_MINUS_CONSTANT_COLOR,[IE]:o.CONSTANT_ALPHA,[zE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ye(B,ve,me,Oe,we,Pe,$e,it,Ae,Ze){if(B===so){M===!0&&(Ie(o.BLEND),M=!1);return}if(M===!1&&(Se(o.BLEND),M=!0),B!==wx){if(B!==x||Ze!==H){if((w!==Kr||z!==Kr)&&(o.blendEquation(o.FUNC_ADD),w=Kr,z=Kr),Ze)switch(B){case Sl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case S_:o.blendFunc(o.ONE,o.ONE);break;case M_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case y_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:zt("WebGLState: Invalid blending: ",B);break}else switch(B){case Sl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case S_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case M_:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case y_:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",B);break}O=null,U=null,P=null,y=null,N.set(0,0,0),$=0,x=B,H=Ze}return}we=we||ve,Pe=Pe||me,$e=$e||Oe,(ve!==w||we!==z)&&(o.blendEquationSeparate(Et[ve],Et[we]),w=ve,z=we),(me!==O||Oe!==U||Pe!==P||$e!==y)&&(o.blendFuncSeparate(be[me],be[Oe],be[Pe],be[$e]),O=me,U=Oe,P=Pe,y=$e),(it.equals(N)===!1||Ae!==$)&&(o.blendColor(it.r,it.g,it.b,Ae),N.copy(it),$=Ae),x=B,H=!1}function ut(B,ve){B.side===Ni?Ie(o.CULL_FACE):Se(o.CULL_FACE);let me=B.side===ni;ve&&(me=!me),vt(me),B.blending===Sl&&B.transparent===!1?Ye(so):Ye(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),d.setFunc(B.depthFunc),d.setTest(B.depthTest),d.setMask(B.depthWrite),f.setMask(B.colorWrite);const Oe=B.stencilWrite;h.setTest(Oe),Oe&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),$t(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Se(o.SAMPLE_ALPHA_TO_COVERAGE):Ie(o.SAMPLE_ALPHA_TO_COVERAGE)}function vt(B){Z!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),Z=B)}function at(B){B!==xE?(Se(o.CULL_FACE),B!==ie&&(B===x_?o.cullFace(o.BACK):B===SE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ie(o.CULL_FACE),ie=B}function fn(B){B!==de&&(W&&o.lineWidth(B),de=B)}function $t(B,ve,me){B?(Se(o.POLYGON_OFFSET_FILL),(F!==ve||se!==me)&&(F=ve,se=me,d.getReversed()&&(ve=-ve,me=-me),o.polygonOffset(ve,me))):Ie(o.POLYGON_OFFSET_FILL)}function dn(B){B?Se(o.SCISSOR_TEST):Ie(o.SCISSOR_TEST)}function wn(B){B===void 0&&(B=o.TEXTURE0+q-1),j!==B&&(o.activeTexture(B),j=B)}function Dn(B,ve,me){me===void 0&&(j===null?me=o.TEXTURE0+q-1:me=j);let Oe=ue[me];Oe===void 0&&(Oe={type:void 0,texture:void 0},ue[me]=Oe),(Oe.type!==B||Oe.texture!==ve)&&(j!==me&&(o.activeTexture(me),j=me),o.bindTexture(B,ve||ye[B]),Oe.type=B,Oe.texture=ve)}function Y(){const B=ue[j];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Fn(){try{o.compressedTexImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function Ht(){try{o.compressedTexImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function Wt(){try{o.texSubImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function He(){try{o.texSubImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function Yt(){try{o.compressedTexSubImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function nt(){try{o.compressedTexSubImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function ot(){try{o.texStorage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function L(){try{o.texStorage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function b(){try{o.texImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function te(){try{o.texImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function Re(B){return v[B]!==void 0?v[B]:o.getParameter(B)}function Ee(B,ve){v[B]!==ve&&(o.pixelStorei(B,ve),v[B]=ve)}function Ue(B){D.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),D.copy(B))}function ze(B){X.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),X.copy(B))}function he(B,ve){let me=p.get(ve);me===void 0&&(me=new WeakMap,p.set(ve,me));let Oe=me.get(B);Oe===void 0&&(Oe=o.getUniformBlockIndex(ve,B.name),o.uniformBlockBinding(ve,Oe,Oe),me.set(B,Oe))}function _e(B,ve,me){const we=p.get(ve).get(B);m[we]!==me&&(o.bindBufferBase(o.UNIFORM_BUFFER,we,me),m[we]=me)}function Le(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},v={},j=null,ue={},S={},m={},E=new WeakMap,T=[],C=null,M=!1,x=null,w=null,O=null,U=null,z=null,P=null,y=null,N=new Ft(0,0,0),$=0,H=!1,Z=null,ie=null,de=null,F=null,se=null,D.set(0,0,o.canvas.width,o.canvas.height),X.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Se,disable:Ie,bindFramebuffer:et,drawBuffers:Te,useProgram:ke,setBlending:Ye,setMaterial:ut,setFlipSided:vt,setCullFace:at,setLineWidth:fn,setPolygonOffset:$t,setScissorTest:dn,activeTexture:wn,bindTexture:Dn,unbindTexture:Y,compressedTexImage2D:Fn,compressedTexImage3D:Ht,texImage2D:b,texImage3D:te,pixelStorei:Ee,getParameter:Re,updateUBOMapping:he,uniformBlockBinding:_e,texStorage2D:ot,texStorage3D:L,texSubImage2D:Wt,texSubImage3D:He,compressedTexSubImage2D:Yt,compressedTexSubImage3D:nt,scissor:Ue,viewport:ze,reset:Le}}function xC(o,t,i,r,l,f,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Nt,_=new WeakMap,v=new Set;let S;const E=new WeakMap,T=new Set,C=new FinalizationRegistry(L=>T.delete(L));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,b){return M?new OffscreenCanvas(L,b):Ic("canvas")}function w(L,b,te){let Re=1;const Ee=ot(L);if((Ee.width>te||Ee.height>te)&&(Re=te/Math.max(Ee.width,Ee.height)),Re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ue=Math.floor(Re*Ee.width),ze=Math.floor(Re*Ee.height);S===void 0&&(S=x(Ue,ze));const he=b?x(Ue,ze):S;return he.width=Ue,he.height=ze,he.getContext("2d").drawImage(L,0,0,Ue,ze),ht("WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Ue+"x"+ze+")."),he}else return"data"in L&&ht("WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),L;return L}function O(L){return L.generateMipmaps}function U(L){o.generateMipmap(L)}function z(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(L,b,te,Re,Ee,Ue=!1){if(L!==null){if(o[L]!==void 0)return o[L];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ze;Re&&(ze=t.get("EXT_texture_norm16"),ze||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=b;if(b===o.RED&&(te===o.FLOAT&&(he=o.R32F),te===o.HALF_FLOAT&&(he=o.R16F),te===o.UNSIGNED_BYTE&&(he=o.R8),te===o.UNSIGNED_SHORT&&ze&&(he=ze.R16_EXT),te===o.SHORT&&ze&&(he=ze.R16_SNORM_EXT)),b===o.RED_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.R8UI),te===o.UNSIGNED_SHORT&&(he=o.R16UI),te===o.UNSIGNED_INT&&(he=o.R32UI),te===o.BYTE&&(he=o.R8I),te===o.SHORT&&(he=o.R16I),te===o.INT&&(he=o.R32I)),b===o.RG&&(te===o.FLOAT&&(he=o.RG32F),te===o.HALF_FLOAT&&(he=o.RG16F),te===o.UNSIGNED_BYTE&&(he=o.RG8),te===o.UNSIGNED_SHORT&&ze&&(he=ze.RG16_EXT),te===o.SHORT&&ze&&(he=ze.RG16_SNORM_EXT)),b===o.RG_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RG8UI),te===o.UNSIGNED_SHORT&&(he=o.RG16UI),te===o.UNSIGNED_INT&&(he=o.RG32UI),te===o.BYTE&&(he=o.RG8I),te===o.SHORT&&(he=o.RG16I),te===o.INT&&(he=o.RG32I)),b===o.RGB_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RGB8UI),te===o.UNSIGNED_SHORT&&(he=o.RGB16UI),te===o.UNSIGNED_INT&&(he=o.RGB32UI),te===o.BYTE&&(he=o.RGB8I),te===o.SHORT&&(he=o.RGB16I),te===o.INT&&(he=o.RGB32I)),b===o.RGBA_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RGBA8UI),te===o.UNSIGNED_SHORT&&(he=o.RGBA16UI),te===o.UNSIGNED_INT&&(he=o.RGBA32UI),te===o.BYTE&&(he=o.RGBA8I),te===o.SHORT&&(he=o.RGBA16I),te===o.INT&&(he=o.RGBA32I)),b===o.RGB&&(te===o.UNSIGNED_SHORT&&ze&&(he=ze.RGB16_EXT),te===o.SHORT&&ze&&(he=ze.RGB16_SNORM_EXT),te===o.UNSIGNED_INT_5_9_9_9_REV&&(he=o.RGB9_E5),te===o.UNSIGNED_INT_10F_11F_11F_REV&&(he=o.R11F_G11F_B10F)),b===o.RGBA){const _e=Ue?Oc:Ct.getTransfer(Ee);te===o.FLOAT&&(he=o.RGBA32F),te===o.HALF_FLOAT&&(he=o.RGBA16F),te===o.UNSIGNED_BYTE&&(he=_e===qt?o.SRGB8_ALPHA8:o.RGBA8),te===o.UNSIGNED_SHORT&&ze&&(he=ze.RGBA16_EXT),te===o.SHORT&&ze&&(he=ze.RGBA16_SNORM_EXT),te===o.UNSIGNED_SHORT_4_4_4_4&&(he=o.RGBA4),te===o.UNSIGNED_SHORT_5_5_5_1&&(he=o.RGB5_A1)}return(he===o.R16F||he===o.R32F||he===o.RG16F||he===o.RG32F||he===o.RGBA16F||he===o.RGBA32F)&&t.get("EXT_color_buffer_float"),he}function y(L,b){let te;return L?b===null||b===ca||b===uo?te=o.DEPTH24_STENCIL8:b===ua?te=o.DEPTH32F_STENCIL8:b===El&&(te=o.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ca||b===uo?te=o.DEPTH_COMPONENT24:b===ua?te=o.DEPTH_COMPONENT32F:b===El&&(te=o.DEPTH_COMPONENT16),te}function N(L,b){return O(L)===!0||L.isFramebufferTexture&&L.minFilter!==Bn&&L.minFilter!==Mn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function $(L){const b=new WeakRef(L);r.get(L).__ref=b,T.add(b),C.register(L,b,b)}function H(L){const b=r.get(L).__ref;b!==void 0&&(T.delete(b),C.unregister(b))}function Z(L){de(L.target)}function ie(L){F(L.target)}function de(L){L.removeEventListener("dispose",Z),H(L),q(L),L.isVideoTexture&&_.delete(L),L.isHTMLTexture&&v.delete(L)}function F(L){L.removeEventListener("dispose",ie),H(L),le(L)}function se(){for(const L of T){const b=L.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):de(b))}T.clear(),v.clear()}function q(L){const b=r.get(L);if(b.__webglInit===void 0)return;const te=L.source,Re=E.get(te);if(Re){const Ee=Re[b.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&W(L),Object.keys(Re).length===0&&E.delete(te)}r.remove(L)}function W(L){const b=r.get(L);o.deleteTexture(b.__webglTexture);const te=L.source,Re=E.get(te);delete Re[b.__cacheKey],d.memory.textures--}function le(L){const b=r.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();const te=L.depthTexture;if(te&&te.renderTarget===L&&de(te),L.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(b.__webglFramebuffer[Ee]))for(let Ue=0;Ue<b.__webglFramebuffer[Ee].length;Ue++)o.deleteFramebuffer(b.__webglFramebuffer[Ee][Ue]);else o.deleteFramebuffer(b.__webglFramebuffer[Ee]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[Ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let Ee=0;Ee<b.__webglFramebuffer.length;Ee++)o.deleteFramebuffer(b.__webglFramebuffer[Ee]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Ee=0;Ee<b.__webglColorRenderbuffer.length;Ee++)b.__webglColorRenderbuffer[Ee]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[Ee]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Re=L.textures;for(let Ee=0,Ue=Re.length;Ee<Ue;Ee++){const ze=r.get(Re[Ee]);ze.__webglTexture&&(o.deleteTexture(ze.__webglTexture),d.memory.textures--),r.remove(Re[Ee])}r.remove(L)}let k=0;function j(){k=0}function ue(){return k}function Ce(L){k=L}function Fe(){const L=k;return L>=l.maxTextures&&ht("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+l.maxTextures),k+=1,L}function D(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function X(L,b){const te=r.get(L);if(L.isVideoTexture&&Yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&te.__version!==L.version){const Re=L.image;if(Re===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(te,L,b);return}}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,te.__webglTexture,o.TEXTURE0+b)}function pe(L,b){const te=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){ut(te,L,b);return}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,te.__webglTexture,o.TEXTURE0+b)}function ye(L,b){const te=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){ut(te,L,b);return}i.bindTexture(o.TEXTURE_3D,te.__webglTexture,o.TEXTURE0+b)}function Se(L,b){const te=r.get(L);if(L.version>0&&te.__version!==L.version){vt(te,L,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,te.__webglTexture,o.TEXTURE0+b)}const Ie={[rp]:o.REPEAT,[Oa]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},et={[Bn]:o.NEAREST,[HE]:o.NEAREST_MIPMAP_NEAREST,[Qu]:o.NEAREST_MIPMAP_LINEAR,[Mn]:o.LINEAR,[yh]:o.LINEAR_MIPMAP_NEAREST,[la]:o.LINEAR_MIPMAP_LINEAR},Te={[XE]:o.NEVER,[Qx]:o.ALWAYS,[qE]:o.LESS,[Zx]:o.LEQUAL,[WE]:o.EQUAL,[Kx]:o.GEQUAL,[YE]:o.GREATER,[ZE]:o.NOTEQUAL};function ke(L,b){if(b.type===ua&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Mn||b.magFilter===yh||b.magFilter===Qu||b.magFilter===la||b.minFilter===Mn||b.minFilter===yh||b.minFilter===Qu||b.minFilter===la)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Ie[b.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Ie[b.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Ie[b.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,et[b.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,et[b.minFilter]),b.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bn||b.minFilter!==Qu&&b.minFilter!==la||b.type===ua&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const te=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Et(L,b){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",Z),$(b));const Re=b.source;let Ee=E.get(Re);Ee===void 0&&(Ee={},E.set(Re,Ee));const Ue=D(b);if(Ue!==L.__cacheKey){Ee[Ue]===void 0&&(Ee[Ue]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,te=!0),Ee[Ue].usedTimes++;const ze=Ee[L.__cacheKey];ze!==void 0&&(Ee[L.__cacheKey].usedTimes--,ze.usedTimes===0&&W(b)),L.__cacheKey=Ue,L.__webglTexture=Ee[Ue].texture}return te}function be(L,b,te){return Math.floor(Math.floor(L/te)/b)}function Ye(L,b,te,Re){const Ue=L.updateRanges;if(Ue.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,te,Re,b.data);else{Ue.sort((B,ve)=>B.start-ve.start);let ze=0;for(let B=1;B<Ue.length;B++){const ve=Ue[ze],me=Ue[B],Oe=ve.start+ve.count,we=be(me.start,b.width,4),Pe=be(ve.start,b.width,4);me.start<=Oe+1&&we===Pe&&be(me.start+me.count-1,b.width,4)===we?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++ze,Ue[ze]=me)}Ue.length=ze+1;const he=i.getParameter(o.UNPACK_ROW_LENGTH),_e=i.getParameter(o.UNPACK_SKIP_PIXELS),Le=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let B=0,ve=Ue.length;B<ve;B++){const me=Ue[B],Oe=Math.floor(me.start/4),we=Math.ceil(me.count/4),Pe=Oe%b.width,$e=Math.floor(Oe/b.width),it=we,Ae=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(o.UNPACK_SKIP_ROWS,$e),i.texSubImage2D(o.TEXTURE_2D,0,Pe,$e,it,Ae,te,Re,b.data)}L.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,he),i.pixelStorei(o.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(o.UNPACK_SKIP_ROWS,Le)}}function ut(L,b,te){let Re=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Re=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Re=o.TEXTURE_3D);const Ee=Et(L,b),Ue=b.source;i.bindTexture(Re,L.__webglTexture,o.TEXTURE0+te);const ze=r.get(Ue);if(Ue.version!==ze.__version||Ee===!0){if(i.activeTexture(o.TEXTURE0+te),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Ae=Ct.getPrimaries(Ct.workingColorSpace),Ze=b.colorSpace===La?null:Ct.getPrimaries(b.colorSpace),pt=b.colorSpace===La||Ae===Ze?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let _e=w(b.image,!1,l.maxTextureSize);_e=nt(b,_e);const Le=f.convert(b.format,b.colorSpace),B=f.convert(b.type);let ve=P(b.internalFormat,Le,B,b.normalized,b.colorSpace,b.isVideoTexture);ke(Re,b);let me;const Oe=b.mipmaps,we=b.isVideoTexture!==!0,Pe=ze.__version===void 0||Ee===!0,$e=Ue.dataReady,it=N(b,_e);if(b.isDepthTexture)ve=y(b.format===_r,b.type),Pe&&(we?i.texStorage2D(o.TEXTURE_2D,1,ve,_e.width,_e.height):i.texImage2D(o.TEXTURE_2D,0,ve,_e.width,_e.height,0,Le,B,null));else if(b.isDataTexture)if(Oe.length>0){we&&Pe&&i.texStorage2D(o.TEXTURE_2D,it,ve,Oe[0].width,Oe[0].height);for(let Ae=0,Ze=Oe.length;Ae<Ze;Ae++)me=Oe[Ae],we?$e&&i.texSubImage2D(o.TEXTURE_2D,Ae,0,0,me.width,me.height,Le,B,me.data):i.texImage2D(o.TEXTURE_2D,Ae,ve,me.width,me.height,0,Le,B,me.data);b.generateMipmaps=!1}else we?(Pe&&i.texStorage2D(o.TEXTURE_2D,it,ve,_e.width,_e.height),$e&&Ye(b,_e,Le,B)):i.texImage2D(o.TEXTURE_2D,0,ve,_e.width,_e.height,0,Le,B,_e.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,it,ve,Oe[0].width,Oe[0].height,_e.depth);for(let Ae=0,Ze=Oe.length;Ae<Ze;Ae++)if(me=Oe[Ae],b.format!==Xi)if(Le!==null)if(we){if($e)if(b.layerUpdates.size>0){const pt=q_(me.width,me.height,b.format,b.type);for(const Xe of b.layerUpdates){const Ot=me.data.subarray(Xe*pt/me.data.BYTES_PER_ELEMENT,(Xe+1)*pt/me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ae,0,0,Xe,me.width,me.height,1,Le,Ot)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,_e.depth,Le,me.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ae,ve,me.width,me.height,_e.depth,0,me.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?$e&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,_e.depth,Le,B,me.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ae,ve,me.width,me.height,_e.depth,0,Le,B,me.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{we&&Pe&&i.texStorage2D(o.TEXTURE_2D,it,ve,Oe[0].width,Oe[0].height);for(let Ae=0,Ze=Oe.length;Ae<Ze;Ae++)me=Oe[Ae],b.format!==Xi?Le!==null?we?$e&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ae,0,0,me.width,me.height,Le,me.data):i.compressedTexImage2D(o.TEXTURE_2D,Ae,ve,me.width,me.height,0,me.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?$e&&i.texSubImage2D(o.TEXTURE_2D,Ae,0,0,me.width,me.height,Le,B,me.data):i.texImage2D(o.TEXTURE_2D,Ae,ve,me.width,me.height,0,Le,B,me.data)}else if(b.isDataArrayTexture)if(we){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,it,ve,_e.width,_e.height,_e.depth),$e)if(b.layerUpdates.size>0){const Ae=q_(_e.width,_e.height,b.format,b.type);for(const Ze of b.layerUpdates){const pt=_e.data.subarray(Ze*Ae/_e.data.BYTES_PER_ELEMENT,(Ze+1)*Ae/_e.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ze,_e.width,_e.height,1,Le,B,pt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Le,B,_e.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ve,_e.width,_e.height,_e.depth,0,Le,B,_e.data);else if(b.isData3DTexture)we?(Pe&&i.texStorage3D(o.TEXTURE_3D,it,ve,_e.width,_e.height,_e.depth),$e&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Le,B,_e.data)):i.texImage3D(o.TEXTURE_3D,0,ve,_e.width,_e.height,_e.depth,0,Le,B,_e.data);else if(b.isFramebufferTexture){if(Pe)if(we)i.texStorage2D(o.TEXTURE_2D,it,ve,_e.width,_e.height);else{let Ae=_e.width,Ze=_e.height;for(let pt=0;pt<it;pt++)i.texImage2D(o.TEXTURE_2D,pt,ve,Ae,Ze,0,Le,B,null),Ae>>=1,Ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in o){const Ae=o.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),_e.parentNode!==Ae){Ae.appendChild(_e),v.add(b),Ae.onpaint=Ze=>{const pt=Ze.changedElements;for(const Xe of v)pt.includes(Xe.image)&&(Xe.needsUpdate=!0)},Ae.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_e);else{const pt=o.RGBA,Xe=o.RGBA,Ot=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,pt,Xe,Ot,_e)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(we&&Pe){const Ae=ot(Oe[0]);i.texStorage2D(o.TEXTURE_2D,it,ve,Ae.width,Ae.height)}for(let Ae=0,Ze=Oe.length;Ae<Ze;Ae++)me=Oe[Ae],we?$e&&i.texSubImage2D(o.TEXTURE_2D,Ae,0,0,Le,B,me):i.texImage2D(o.TEXTURE_2D,Ae,ve,Le,B,me);b.generateMipmaps=!1}else if(we){if(Pe){const Ae=ot(_e);i.texStorage2D(o.TEXTURE_2D,it,ve,Ae.width,Ae.height)}$e&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Le,B,_e)}else i.texImage2D(o.TEXTURE_2D,0,ve,Le,B,_e);O(b)&&b.mipmapsAutoUpdate===!0&&U(Re),ze.__version=Ue.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function vt(L,b,te){if(b.image.length!==6)return;const Re=Et(L,b),Ee=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+te);const Ue=r.get(Ee);if(Ee.version!==Ue.__version||Re===!0){i.activeTexture(o.TEXTURE0+te);const ze=Ct.getPrimaries(Ct.workingColorSpace),he=b.colorSpace===La?null:Ct.getPrimaries(b.colorSpace),_e=b.colorSpace===La||ze===he?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Le=b.isCompressedTexture||b.image[0].isCompressedTexture,B=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let Xe=0;Xe<6;Xe++)!Le&&!B?ve[Xe]=w(b.image[Xe],!0,l.maxCubemapSize):ve[Xe]=B?b.image[Xe].image:b.image[Xe],ve[Xe]=nt(b,ve[Xe]);const me=ve[0],Oe=f.convert(b.format,b.colorSpace),we=f.convert(b.type);let Pe=P(b.internalFormat,Oe,we,b.normalized,b.colorSpace);const $e=b.isVideoTexture!==!0,it=Ue.__version===void 0||Re===!0,Ae=Ee.dataReady;let Ze=N(b,me);ke(o.TEXTURE_CUBE_MAP,b);let pt;if(b.isDepthTexture){if(Pe=y(b.format===_r,b.type),it)if($e)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pe,me.width,me.height);else for(let Xe=0;Xe<6;Xe++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Pe,me.width,me.height,0,Oe,we,null)}else if(Le){$e&&it&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ze,Pe,me.width,me.height);for(let Xe=0;Xe<6;Xe++){pt=ve[Xe].mipmaps;for(let Ot=0;Ot<pt.length;Ot++){const tn=pt[Ot];b.format!==Xi?Oe!==null?$e?Ae&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot,0,0,tn.width,tn.height,Oe,tn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot,Pe,tn.width,tn.height,0,tn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Ae&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot,0,0,tn.width,tn.height,Oe,we,tn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot,Pe,tn.width,tn.height,0,Oe,we,tn.data)}}}else{if(pt=b.mipmaps,$e&&it){pt.length>0&&Ze++;const Xe=ot(ve[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ze,Pe,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(B){$e?Ae&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,ve[Xe].width,ve[Xe].height,Oe,we,ve[Xe].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Pe,ve[Xe].width,ve[Xe].height,0,Oe,we,ve[Xe].data);for(let Ot=0;Ot<pt.length;Ot++){const ri=pt[Ot].image[Xe].image;$e?Ae&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot+1,0,0,ri.width,ri.height,Oe,we,ri.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot+1,Pe,ri.width,ri.height,0,Oe,we,ri.data)}}else{$e?Ae&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Oe,we,ve[Xe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Pe,Oe,we,ve[Xe]);for(let Ot=0;Ot<pt.length;Ot++){const tn=pt[Ot];$e?Ae&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot+1,0,0,Oe,we,tn.image[Xe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ot+1,Pe,Oe,we,tn.image[Xe])}}}O(b)&&b.mipmapsAutoUpdate===!0&&U(o.TEXTURE_CUBE_MAP),Ue.__version=Ee.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function at(L,b,te,Re,Ee,Ue){const ze=f.convert(te.format,te.colorSpace),he=f.convert(te.type),_e=P(te.internalFormat,ze,he,te.normalized,te.colorSpace),Le=r.get(b),B=r.get(te);if(B.__renderTarget=b,!Le.__hasExternalTextures){const ve=Math.max(1,b.width>>Ue),me=Math.max(1,b.height>>Ue);Ee===o.TEXTURE_3D||Ee===o.TEXTURE_2D_ARRAY?i.texImage3D(Ee,Ue,_e,ve,me,b.depth,0,ze,he,null):i.texImage2D(Ee,Ue,_e,ve,me,0,ze,he,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),He(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Re,Ee,B.__webglTexture,0,Wt(b)):(Ee===o.TEXTURE_2D||Ee>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Re,Ee,B.__webglTexture,Ue),i.bindFramebuffer(o.FRAMEBUFFER,null)}function fn(L,b,te){if(o.bindRenderbuffer(o.RENDERBUFFER,L),b.depthBuffer){const Re=b.depthTexture,Ee=Re&&Re.isDepthTexture?Re.type:null,Ue=y(b.stencilBuffer,Ee),ze=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;He(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt(b),Ue,b.width,b.height):te?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt(b),Ue,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Ue,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,ze,o.RENDERBUFFER,L)}else{const Re=b.textures;for(let Ee=0;Ee<Re.length;Ee++){const Ue=Re[Ee],ze=f.convert(Ue.format,Ue.colorSpace),he=f.convert(Ue.type),_e=P(Ue.internalFormat,ze,he,Ue.normalized,Ue.colorSpace);He(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt(b),_e,b.width,b.height):te?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt(b),_e,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,_e,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function $t(L,b,te){const Re=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Ee=r.get(b.depthTexture);Ee.__renderTarget=b;const Ue=Re?b.depthTexture.image[0]:b.depthTexture.image;(!Ee.__webglTexture||Ue.width!==b.width||Ue.height!==b.height)&&(Ue.width=b.width,Ue.height=b.height,b.depthTexture.needsUpdate=!0),Re?Se(b.depthTexture,0):X(b.depthTexture,0);const ze=Ee.__webglTexture,he=Wt(b),_e=Re?o.TEXTURE_CUBE_MAP_POSITIVE_X+te:o.TEXTURE_2D,Le=b.depthTexture.format===_r?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===Mr)He(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Le,_e,ze,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Le,_e,ze,0);else if(b.depthTexture.format===_r)He(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Le,_e,ze,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Le,_e,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(L){const b=r.get(L),te=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const Re=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Re){const Ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Re.removeEventListener("dispose",Ee)};Re.addEventListener("dispose",Ee),b.__depthDisposeCallback=Ee}b.__boundDepthTexture=Re}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(te)for(let Re=0;Re<6;Re++)$t(b.__webglFramebuffer[Re],L,Re);else L.texture.mipmaps.length>0?$t(b.__webglFramebuffer[0],L,0):$t(b.__webglFramebuffer,L,0);else if(te){b.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[Re]),b.__webglDepthbuffer[Re]===void 0)b.__webglDepthbuffer[Re]=o.createRenderbuffer(),fn(b.__webglDepthbuffer[Re],L,!1);else{const Ee=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ue=b.__webglDepthbuffer[Re];o.bindRenderbuffer(o.RENDERBUFFER,Ue),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ee,o.RENDERBUFFER,Ue)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),fn(b.__webglDepthbuffer,L,!1);else{const Ee=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ue=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ue),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ee,o.RENDERBUFFER,Ue)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function wn(L,b,te){const Re=r.get(L);b!==void 0&&at(Re.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),te!==void 0&&dn(L)}function Dn(L){const b=L.texture,te=r.get(L),Re=r.get(b);L.addEventListener("dispose",ie),$(L);const Ee=L.textures,Ue=L.isWebGLCubeRenderTarget===!0,ze=Ee.length>1;if(ze||(Re.__webglTexture===void 0&&(Re.__webglTexture=o.createTexture()),Re.__version=b.version,d.memory.textures++),Ue){te.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps.length>0){te.__webglFramebuffer[he]=[];for(let _e=0;_e<b.mipmaps.length;_e++)te.__webglFramebuffer[he][_e]=o.createFramebuffer()}else te.__webglFramebuffer[he]=o.createFramebuffer()}else{if(b.mipmaps.length>0){te.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)te.__webglFramebuffer[he]=o.createFramebuffer()}else te.__webglFramebuffer=o.createFramebuffer();if(ze)for(let he=0,_e=Ee.length;he<_e;he++){const Le=r.get(Ee[he]);Le.__webglTexture===void 0&&(Le.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&He(L)===!1){te.__webglMultisampledFramebuffer=o.createFramebuffer(),te.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let he=0;he<Ee.length;he++){const _e=Ee[he];te.__webglColorRenderbuffer[he]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,te.__webglColorRenderbuffer[he]);const Le=f.convert(_e.format,_e.colorSpace),B=f.convert(_e.type),ve=P(_e.internalFormat,Le,B,_e.normalized,_e.colorSpace,L.isXRRenderTarget===!0),me=Wt(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,me,ve,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+he,o.RENDERBUFFER,te.__webglColorRenderbuffer[he])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=o.createRenderbuffer(),fn(te.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ue){i.bindTexture(o.TEXTURE_CUBE_MAP,Re.__webglTexture),ke(o.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)at(te.__webglFramebuffer[he][_e],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,_e);else at(te.__webglFramebuffer[he],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);O(b)?U(o.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}else if(ze){for(let he=0,_e=Ee.length;he<_e;he++){const Le=Ee[he],B=r.get(Le);let ve=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ve,B.__webglTexture),ke(ve,Le),at(te.__webglFramebuffer,L,Le,o.COLOR_ATTACHMENT0+he,ve,0),O(Le)&&U(ve)}i.unbindTexture()}else{let he=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(he,Re.__webglTexture),ke(he,b),b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)at(te.__webglFramebuffer[_e],L,b,o.COLOR_ATTACHMENT0,he,_e);else at(te.__webglFramebuffer,L,b,o.COLOR_ATTACHMENT0,he,0);O(b)?U(he):b.mipmaps.length>0&&o.texParameteri(he,o.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&dn(L)}function Y(L){const b=L.textures;for(let te=0,Re=b.length;te<Re;te++){const Ee=b[te];if(O(Ee)&&Ee.mipmapsAutoUpdate===!0){const Ue=z(L),ze=r.get(Ee).__webglTexture;i.bindTexture(Ue,ze),U(Ue),i.unbindTexture()}}}const Fn=[];function Ht(L){if(L.samples>0){if(He(L)===!1){const b=L.textures,te=L.width,Re=L.height;let Ee=o.COLOR_BUFFER_BIT;const Ue=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ze=r.get(L),he=b.length>1;if(he)for(let Le=0;Le<b.length;Le++)i.bindFramebuffer(o.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Le,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,ze.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Le,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Ee|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Ee|=o.STENCIL_BUFFER_BIT)),he){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,ze.__webglColorRenderbuffer[Le]);const B=r.get(b[Le]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,B,0)}o.blitFramebuffer(0,0,te,Re,0,0,te,Re,Ee,o.NEAREST),m===!0&&(Fn.length=0,Fn.push(o.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Fn.push(Ue),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Fn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),he)for(let Le=0;Le<b.length;Le++){i.bindFramebuffer(o.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Le,o.RENDERBUFFER,ze.__webglColorRenderbuffer[Le]);const B=r.get(b[Le]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,ze.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Le,o.TEXTURE_2D,B,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&m){const b=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function Wt(L){return Math.min(l.maxSamples,L.samples)}function He(L){const b=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Yt(L){const b=d.render.frame;_.get(L)!==b&&(_.set(L,b),L.update())}function nt(L,b){const te=L.colorSpace,Re=L.format,Ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==Tl&&te!==La&&(Ct.getTransfer(te)===qt?(Re!==Xi||Ee!==gi)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",te)),b}function ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=Fe,this.resetTextureUnits=j,this.getTextureUnits=ue,this.setTextureUnits=Ce,this.setTexture2D=X,this.setTexture2DArray=pe,this.setTexture3D=ye,this.setTextureCube=Se,this.rebindTextures=wn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=at,this.useMultisampledRTT=He,this.dispose=se}function SC(o,t){function i(r,l=La){let f;const d=Ct.getTransfer(l);if(r===gi)return o.UNSIGNED_BYTE;if(r===Yp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Zp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===kx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Xx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Gx)return o.BYTE;if(r===Vx)return o.SHORT;if(r===El)return o.UNSIGNED_SHORT;if(r===Wp)return o.INT;if(r===ca)return o.UNSIGNED_INT;if(r===ua)return o.FLOAT;if(r===Wi)return o.HALF_FLOAT;if(r===qx)return o.ALPHA;if(r===Wx)return o.RGB;if(r===Xi)return o.RGBA;if(r===Mr)return o.DEPTH_COMPONENT;if(r===_r)return o.DEPTH_STENCIL;if(r===Yx)return o.RED;if(r===Kp)return o.RED_INTEGER;if(r===Jr)return o.RG;if(r===Qp)return o.RG_INTEGER;if(r===Jp)return o.RGBA_INTEGER;if(r===Tc||r===bc||r===Ac||r===Rc)if(d===qt)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Tc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ac)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Tc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ac)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===op||r===lp||r===up||r===cp)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===op)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===up)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fp||r===dp||r===hp||r===pp||r===mp||r===Uc||r===gp)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(r===fp||r===dp)return d===qt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===hp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===pp)return f.COMPRESSED_R11_EAC;if(r===mp)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Uc)return f.COMPRESSED_RG11_EAC;if(r===gp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===vp||r===_p||r===xp||r===Sp||r===Mp||r===yp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(r===vp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ep)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Np||r===Up||r===Lp)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(r===Np)return d===qt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Up)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Pp||r===Lc||r===Ip)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(r===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Lc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===uo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const MC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yC=`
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

}`;class EC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new sS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new vi({vertexShader:MC,fragmentShader:yC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new fa(new fo(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TC extends es{constructor(t,i){super();const r=this;let l=null,f=1,d=null,h="local-floor",m=1,p=null,_=null,v=null,S=null,E=null,T=null;const C=typeof XRWebGLBinding<"u",M=new EC,x={},w=i.getContextAttributes();let O=null,U=null;const z=[],P=[],y=new Nt;let N=null,$=null;const H=new sa;H.viewport=new cn;const Z=new sa;Z.viewport=new cn;const ie=[H,Z],de=new IT;let F=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let X=z[D];return X===void 0&&(X=new Nh,z[D]=X),X.getTargetRaySpace()},this.getControllerGrip=function(D){let X=z[D];return X===void 0&&(X=new Nh,z[D]=X),X.getGripSpace()},this.getHand=function(D){let X=z[D];return X===void 0&&(X=new Nh,z[D]=X),X.getHandSpace()};function q(D){const X=P.indexOf(D.inputSource);if(X===-1)return;const pe=z[X];pe!==void 0&&(pe.update(D.inputSource,D.frame,p||d),pe.dispatchEvent({type:D.type,data:D.inputSource}))}function W(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",le);for(let D=0;D<z.length;D++){const X=P[D];X!==null&&(P[D]=null,z[D].disconnect(X))}F=null,se=null,M.reset();for(const D in x)delete x[D];if(t.setRenderTarget(O),E=null,S=null,v=null,l=null,U=null,Fe.stop(),r.isPresenting=!1,t.setPixelRatio(N),t.setSize(y.width,y.height,!1),$!==null){const D=$.camera;D.fov=$.fov,D.zoom=$.zoom,D.updateProjectionMatrix(),$=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,r.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){h=D,r.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(D){p=D},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return v===null&&C&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(O=t.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",W),l.addEventListener("inputsourceschange",le),w.xrCompatible!==!0&&await i.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(y),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ye=null,Se=null;w.depth&&(Se=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pe=w.stencil?_r:Mr,ye=w.stencil?uo:ca);const Ie={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:f};v=this.getBinding(),S=v.createProjectionLayer(Ie),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),U=new ti(S.textureWidth,S.textureHeight,{format:Xi,type:gi,depthTexture:new co(S.textureWidth,S.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const pe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(l,i,pe),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),U=new ti(E.framebufferWidth,E.framebufferHeight,{format:Xi,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),Fe.setContext(l),Fe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function le(D){for(let X=0;X<D.removed.length;X++){const pe=D.removed[X],ye=P.indexOf(pe);ye>=0&&(P[ye]=null,z[ye].disconnect(pe))}for(let X=0;X<D.added.length;X++){const pe=D.added[X];let ye=P.indexOf(pe);if(ye===-1){for(let Ie=0;Ie<z.length;Ie++)if(Ie>=P.length){P.push(pe),ye=Ie;break}else if(P[Ie]===null){P[Ie]=pe,ye=Ie;break}if(ye===-1)break}const Se=z[ye];Se&&Se.connect(pe)}}function k(D,X){X===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(X.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let X=D.near,pe=D.far;M.texture!==null&&(M.depthNear>0&&(X=M.depthNear),M.depthFar>0&&(pe=M.depthFar)),de.near=Z.near=H.near=X,de.far=Z.far=H.far=pe,(F!==de.near||se!==de.far)&&(l.updateRenderState({depthNear:de.near,depthFar:de.far}),F=de.near,se=de.far),de.layers.mask=D.layers.mask|6,H.layers.mask=de.layers.mask&-5,Z.layers.mask=de.layers.mask&-3;const ye=D.parent,Se=de.cameras;k(de,ye);for(let Ie=0;Ie<Se.length;Ie++)k(Se[Ie],ye);de.projectionMatrix.copy(H.projectionMatrix),de.projectionMatrixInverse.copy(H.projectionMatrixInverse),$===null&&D.isPerspectiveCamera&&($={camera:D,fov:D.fov,zoom:D.zoom}),j(D,de,ye)};function j(D,X,pe){pe===null?D.matrix.copy(X.matrixWorld):(D.matrix.copy(pe.matrixWorld),D.matrix.invert(),D.matrix.multiply(X.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(X.projectionMatrix),D.projectionMatrixInverse.copy(X.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=zp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return de},this.getFoveation=function(){if(!(S===null&&E===null))return m},this.setFoveation=function(D){m=D,S!==null&&(S.fixedFoveation=D),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=D)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(de)},this.getCameraTexture=function(D){return x[D]};let ue=null;function Ce(D,X){if(_=X.getViewerPose(p||d),T=X,_!==null){const pe=_.views;E!==null&&(t.setRenderTargetFramebuffer(U,E.framebuffer),t.setRenderTarget(U));let ye=!1;pe.length!==de.cameras.length&&(de.cameras.length=0,ye=!0);for(let Te=0;Te<pe.length;Te++){const ke=pe[Te];let Et=null;if(E!==null)Et=E.getViewport(ke);else{const Ye=v.getViewSubImage(S,ke);Et=Ye.viewport,Te===0&&(t.setRenderTargetTextures(U,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(U))}let be=ie[Te];be===void 0&&(be=new sa,be.layers.enable(Te),be.viewport=new cn,ie[Te]=be),be.matrix.fromArray(ke.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ke.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Et.x,Et.y,Et.width,Et.height),Te===0&&(de.matrix.copy(be.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale)),ye===!0&&de.cameras.push(be)}const Se=l.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){v=r.getBinding();const Te=v.getDepthInformation(pe[0]);Te&&Te.isValid&&Te.texture&&M.init(Te,l.renderState)}if(Se&&Se.includes("camera-access")&&C){t.state.unbindTexture(),v=r.getBinding();for(let Te=0;Te<pe.length;Te++){const ke=pe[Te].camera;if(ke){let Et=x[ke];Et||(Et=new sS,x[ke]=Et);const be=v.getCameraImage(ke);Et.sourceTexture=be}}}}for(let pe=0;pe<z.length;pe++){const ye=P[pe],Se=z[pe];ye!==null&&Se!==void 0&&Se.update(ye,X,p||d)}ue&&ue(D,X),X.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:X}),T=null}const Fe=new cS;Fe.setAnimationLoop(Ce),this.setAnimationLoop=function(D){ue=D},this.dispose=function(){}}}const bC=new sn,SS=new dt;SS.set(-1,0,0,0,1,0,0,0,1);function AC(o,t){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function r(M,x){x.color.getRGB(M.fogColor.value,oS(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,w,O,U){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?f(M,x):x.isMeshLambertMaterial?(f(M,x),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(f(M,x),v(M,x)):x.isMeshPhongMaterial?(f(M,x),_(M,x),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(f(M,x),S(M,x),x.isMeshPhysicalMaterial&&E(M,x,U)):x.isMeshMatcapMaterial?(f(M,x),T(M,x)):x.isMeshDepthMaterial?f(M,x):x.isMeshDistanceMaterial?(f(M,x),C(M,x)):x.isMeshNormalMaterial?f(M,x):x.isLineBasicMaterial?(d(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?m(M,x,w,O):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ni&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ni&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const w=t.get(x),O=w.envMap,U=w.envMapRotation;O&&(M.envMap.value=O,M.envMapRotation.value.setFromMatrix4(bC.makeRotationFromEuler(U)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(SS),M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function m(M,x,w,O){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*w,M.scale.value=O*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function _(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function v(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function S(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function E(M,x,w){M.ior.value=x.ior,x.diffuseRoughness>0&&(M.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=x.diffuseRoughnessMap,i(x.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ni&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.retroreflectivity>0&&(M.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=w.texture,M.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,x){x.matcap&&(M.matcap.value=x.matcap)}function C(M,x){const w=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(w.matrixWorld),M.nearDistance.value=w.shadow.camera.near,M.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function RC(o,t,i,r){let l={},f={};function d(w,O){const U=O.program;r.uniformBlockBinding(w,U,l[w.id])}function h(w,O){let U=l[w.id];U===void 0&&(T(w),U=m(w),l[w.id]=U,w.addEventListener("dispose",M));const z=O.program;r.updateUBOMapping(w,z);const P=t.render.frame;f[w.id]!==P&&(p(w),f[w.id]=P)}function m(w){const O=o.createBuffer(),U=w.__size,z=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,U,z),o.bindBuffer(o.UNIFORM_BUFFER,null),O}function p(w){const O=l[w.id],U=w.uniforms,z=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let P=0,y=U.length;P<y;P++){const N=U[P];if(Array.isArray(N))for(let $=0,H=N.length;$<H;$++)_(N[$],P,$,z);else _(N,P,0,z)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(w,O,U,z){if(S(w,O,U,z)===!0){const P=w.__offset,y=w.value;if(Array.isArray(y)){let N=0;for(let $=0;$<y.length;$++){const H=y[$],Z=C(H,!0);v(H,w.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else v(y,w.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,w.__data)}}function v(w,O,U){typeof w=="number"||typeof w=="boolean"?O[U]=w:w.isMatrix3?(O[U]=w.elements[0],O[U+1]=w.elements[1],O[U+2]=w.elements[2],O[U+3]=0,O[U+4]=w.elements[3],O[U+5]=w.elements[4],O[U+6]=w.elements[5],O[U+7]=0,O[U+8]=w.elements[6],O[U+9]=w.elements[7],O[U+10]=w.elements[8],O[U+11]=0):ArrayBuffer.isView(w)?O.set(w.subarray(0,O.length-U),U):w.toArray(O,U)}function S(w,O,U,z){const P=w.value,y=O+"_"+U;if(Array.isArray(P)){z[y]===void 0&&(z[y]=[]);const N=z[y];let $=!1;for(let H=0;H<P.length;H++)E(P[H],N,H)===!0&&($=!0);return $}return E(P,z,y)}function E(w,O,U){if(O[U]===void 0)return typeof w=="number"||typeof w=="boolean"?O[U]=w:ArrayBuffer.isView(w)?O[U]=w.slice():O[U]=w.clone(),!0;{const z=O[U];if(typeof w=="number"||typeof w=="boolean"){if(z!==w)return O[U]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(z.equals(w)===!1)return z.copy(w),!0}}return!1}function T(w){const O=w.uniforms;let U=0;const z=16;for(let y=0,N=O.length;y<N;y++){const $=Array.isArray(O[y])?O[y]:[O[y]];for(let H=0,Z=$.length;H<Z;H++){const ie=$[H],de=Array.isArray(ie.value)?ie.value:[ie.value],F=Array.isArray(O[y])||Array.isArray(ie.value);let se=U;for(let W=0,le=de.length;W<le;W++){const k=de[W],j=C(k,F),ue=U%z,Ce=ue%j.boundary,Fe=ue+Ce;U+=Ce,Fe!==0&&z-Fe<j.storage&&(U+=z-Fe),W===0&&(se=U),U+=j.storage}const q=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new q((U-se)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=se}}const P=U%z;return P>0&&(U+=z-P),w.__size=U,w.__cache={},this}function C(w,O){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=16,U.storage=48):w.isMatrix4?(U.boundary=16,U.storage=64):w.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(U.boundary=16,U.storage=w.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",w),O===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function M(w){const O=w.target;O.removeEventListener("dispose",M),o.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function x(){for(const w in l)o.deleteBuffer(l[w]);l={},f={}}return{bind:d,update:h,dispose:x}}const CC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function wC(){return ra===null&&(ra=new iS(CC,16,16,Jr,Wi),ra.name="DFG_LUT",ra.minFilter=Mn,ra.magFilter=Mn,ra.wrapS=Oa,ra.wrapT=Oa,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class DC{constructor(t={}){const{canvas:i=jE(),context:r=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:S=!1,outputBufferType:E=gi}=t;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=d;const C=E,M=new Set([Jp,Qp,Kp]),x=new Set([gi,ca,El,uo,Yp,Zp]),w=new Uint32Array(4),O=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[]};let z=null,P=null;const y=[],N=[];let $=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let Z=!1,ie=null,de=null,F=null,se=null;this._outputColorSpace=Di;let q=0,W=0,le=null,k=-1,j=null;const ue=new cn,Ce=new cn;let Fe=null;const D=new Ft(0);let X=0,pe=i.width,ye=i.height,Se=1,Ie=null,et=null;const Te=new cn(0,0,pe,ye),ke=new cn(0,0,pe,ye);let Et=!1;const be=new zc,Ye=new tm;let ut=!1,vt=!1;const at=new sn,fn=new ce,$t=new cn,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wn=!1;function Dn(){return le===null?Se:1}let Y=r;function Fn(R,G){return i.getContext(R,G)}let Ht,Wt,He,Yt,nt,ot,L,b,te,Re,Ee,Ue,ze,he,_e,Le,B,ve,me,Oe,we,Pe,$e;try{const R={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qp}`),i.addEventListener("webglcontextlost",Ze,!1),i.addEventListener("webglcontextrestored",pt,!1),i.addEventListener("webglcontextcreationerror",Xe,!1),Y===null){const G="webgl2";if(Y=Fn(G,R),Y===null)throw Fn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(R){throw i.removeEventListener("webglcontextlost",Ze,!1),i.removeEventListener("webglcontextrestored",pt,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),zt("WebGLRenderer: "+R.message),R}function it(){Ht=new L1(Y),Ht.init(),we=new SC(Y,Ht),Wt=new y1(Y,Ht,t,we),He=new _C(Y,Ht),Wt.reversedDepthBuffer&&S&&He.buffers.depth.setReversed(!0),de=Y.createFramebuffer(),F=Y.createFramebuffer(),se=Y.createFramebuffer(),Yt=new I1(Y),nt=new aC,ot=new xC(Y,Ht,He,nt,Wt,we,Yt),L=new U1(H),b=new BT(Y),Pe=new S1(Y,b),te=new O1(Y,b,Yt,Pe),Re=new B1(Y,te,b,Pe,Yt),ve=new z1(Y,Wt,ot),_e=new E1(nt),Ee=new iC(H,L,Ht,Wt,Pe,_e),Ue=new AC(H,nt),ze=new sC,he=new dC(Ht),B=new x1(H,L,He,Re,T,m),Le=new vC(H,Re,Wt),$e=new RC(Y,Yt,Wt,He),me=new M1(Y,Ht,Yt),Oe=new P1(Y,Ht,Yt),Yt.programs=Ee.programs,H.capabilities=Wt,H.extensions=Ht,H.properties=nt,H.renderLists=ze,H.shadowMap=Le,H.state=He,H.info=Yt}C!==gi&&($=new H1(C,i.width,i.height,h,l,f));const Ae=new TC(H,Y);this.xr=Ae,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const R=Ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(R){R!==void 0&&(Se=R,this.setSize(pe,ye,!1))},this.getSize=function(R){return R.set(pe,ye)},this.setSize=function(R,G,fe=!0){if(Ae.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=R,ye=G,i.width=Math.floor(R*Se),i.height=Math.floor(G*Se),fe===!0&&(i.style.width=R+"px",i.style.height=G+"px"),$!==null&&$.setSize(i.width,i.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(pe*Se,ye*Se).floor()},this.setDrawingBufferSize=function(R,G,fe){pe=R,ye=G,Se=fe,i.width=Math.floor(R*fe),i.height=Math.floor(G*fe),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(C===gi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ue)},this.getViewport=function(R){return R.copy(Te)},this.setViewport=function(R,G,fe,ne){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,G,fe,ne),He.viewport(ue.copy(Te).multiplyScalar(Dn()).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,G,fe,ne){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,G,fe,ne),He.scissor(Ce.copy(ke).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(R){He.setScissorTest(Et=R)},this.setOpaqueSort=function(R){Ie=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,fe=!0){let ne=0;if(R){let ae=!1;if(le!==null){const De=le.texture.format;ae=M.has(De)}if(ae){const De=le.texture.type,We=x.has(De),Ne=B.getClearColor(),Ge=B.getClearAlpha(),Qe=Ne.r,rt=Ne.g,mt=Ne.b;We?(w[0]=Qe,w[1]=rt,w[2]=mt,w[3]=Ge,Y.clearBufferuiv(Y.COLOR,0,w)):(O[0]=Qe,O[1]=rt,O[2]=mt,O[3]=Ge,Y.clearBufferiv(Y.COLOR,0,O))}else ne|=Y.COLOR_BUFFER_BIT}G&&(ne|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ne|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Y.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),ie=R},this.dispose=function(){i.removeEventListener("webglcontextlost",Ze,!1),i.removeEventListener("webglcontextrestored",pt,!1),i.removeEventListener("webglcontextcreationerror",Xe,!1),B.dispose(),ze.dispose(),he.dispose(),ot.dispose(),nt.dispose(),L.dispose(),Re.dispose(),te.dispose(),Pe.dispose(),$e.dispose(),Ee.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",za),Ae.removeEventListener("sessionend",go),da.stop()};function Ze(R){R.preventDefault(),A_("WebGLRenderer: Context Lost."),Z=!0}function pt(){A_("WebGLRenderer: Context Restored."),Z=!1;const R=Yt.autoReset,G=Le.enabled,fe=Le.autoUpdate,ne=Le.needsUpdate,ae=Le.type;it(),Yt.autoReset=R,Le.enabled=G,Le.autoUpdate=fe,Le.needsUpdate=ne,Le.type=ae}function Xe(R){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ot(R){const G=R.target;G.removeEventListener("dispose",Ot),tn(G)}function tn(R){ri(R),nt.remove(R)}function ri(R){const G=nt.get(R).programs;G!==void 0&&(G.forEach(function(fe){Ee.releaseProgram(fe)}),R.isShaderMaterial&&Ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,fe,ne,ae,De){G===null&&(G=dn);const We=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ne=Dl(R,G,fe,ne,ae);He.setMaterial(ne,We);let Ge=fe.index,Qe=1;if(ne.wireframe===!0){if(Ge=te.getWireframeAttribute(fe),Ge===void 0)return;Qe=2}const rt=fe.drawRange,mt=fe.attributes.position;let Be=rt.start*Qe,Mt=(rt.start+rt.count)*Qe;De!==null&&(Be=Math.max(Be,De.start*Qe),Mt=Math.min(Mt,(De.start+De.count)*Qe)),Ge!==null?(Be=Math.max(Be,0),Mt=Math.min(Mt,Ge.count)):mt!=null&&(Be=Math.max(Be,0),Mt=Math.min(Mt,mt.count));const nn=Mt-Be;if(nn<0||nn===1/0)return;Pe.setup(ae,ne,Ne,fe,Ge);let Gt,wt=me;if(Ge!==null&&(Gt=b.get(Ge),wt=Oe,wt.setIndex(Gt)),ae.isMesh)ne.wireframe===!0?(He.setLineWidth(ne.wireframeLinewidth*Dn()),wt.setMode(Y.LINES)):wt.setMode(Y.TRIANGLES);else if(ae.isLine){let an=ne.linewidth;an===void 0&&(an=1),He.setLineWidth(an*Dn()),ae.isLineSegments?wt.setMode(Y.LINES):ae.isLineLoop?wt.setMode(Y.LINE_LOOP):wt.setMode(Y.LINE_STRIP)}else ae.isPoints?wt.setMode(Y.POINTS):ae.isSprite&&wt.setMode(Y.TRIANGLES);if(ae.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))wt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const an=ae._multiDrawStarts,Je=ae._multiDrawCounts,Tn=ae._multiDrawCount,Ut=Ge?b.get(Ge).bytesPerElement:1,ha=nt.get(ne).currentProgram.getUniforms();for(let lt=0;lt<Tn;lt++)ha.setValue(Y,"_gl_DrawID",lt),wt.render(an[lt]/Ut,Je[lt])}else if(ae.isInstancedMesh)wt.renderInstances(Be,nn,ae.count);else if(fe.isInstancedBufferGeometry){const an=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Je=Math.min(fe.instanceCount,an);wt.renderInstances(Be,nn,Je)}else wt.render(Be,nn)};function Er(R,G,fe,ne){ie!==null&&R.isNodeMaterial&&ie.setObject(ne,R),ut===!0&&_e.setState(R,fe,!1),R.transparent===!0&&R.side===Ni&&R.forceSinglePass===!1?(R.side=ni,R.needsUpdate=!0,Fa(R,G,ne),R.side=Qr,R.needsUpdate=!0,Fa(R,G,ne),R.side=Ni):Fa(R,G,ne)}this.compile=function(R,G,fe=null){fe===null&&(fe=R),ie!==null&&ie.renderStart(R,G,fe),P=he.get(fe),P.init(G),N.push(P),fe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(G.layers)&&(P.pushLight(ae),ae.castShadow&&P.pushShadow(ae))}),R!==fe&&R.traverseVisible(function(ae){ae.isLight&&ae.layers.test(G.layers)&&(P.pushLight(ae),ae.castShadow&&P.pushShadow(ae))}),P.setupLights(),ie!==null&&ie.updateLights(P.state.lightsArray),vt=this.localClippingEnabled,ut=_e.init(this.clippingPlanes,vt),ut===!0&&_e.setGlobalState(this.clippingPlanes,G),ie!==null&&Le.render(P.state.shadowsArray,fe,G);const ne=new Set;return R.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const De=ae.material;if(De)if(Array.isArray(De))for(let We=0;We<De.length;We++){const Ne=De[We];Er(Ne,fe,G,ae),ne.add(Ne)}else Er(De,fe,G,ae),ne.add(De)}),P=N.pop(),ie!==null&&ie.renderEnd(),ne},this.compileAsync=function(R,G,fe=null){const ne=this.compile(R,G,fe);return new Promise(ae=>{function De(){if(ne.forEach(function(We){const Ge=nt.get(We).currentProgram;(Ge===void 0||Ge.isReady())&&ne.delete(We)}),ne.size===0){ae(R);return}setTimeout(De,10)}Ht.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ui=null;function ts(R){Ui&&Ui(R)}function za(){da.stop()}function go(){da.start()}const da=new cS;da.setAnimationLoop(ts),typeof self<"u"&&da.setContext(self),this.setAnimationLoop=function(R){Ui=R,Ae.setAnimationLoop(R),R===null?da.stop():da.start()},Ae.addEventListener("sessionstart",za),Ae.addEventListener("sessionend",go),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;ie!==null&&ie.renderStart(R,G);const fe=Ae.enabled===!0&&Ae.isPresenting===!0,ne=$!==null&&(le===null||fe)&&$.begin(H,le);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(G),G=Ae.getCamera()),R.isScene===!0&&R.onBeforeRender(H,R,G,le),P=he.get(R,N.length),P.init(G),P.state.textureUnits=ot.getTextureUnits(),N.push(P),at.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ye.setFromArrayCamera(G):be.setFromProjectionMatrix(at,qi,G.reversedDepth),vt=this.localClippingEnabled,ut=_e.init(this.clippingPlanes,vt),z=ze.get(R,y.length),z.init(),y.push(z),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){const We=H.xr.getDepthSensingMesh();We!==null&&ns(We,G,-1/0,H.sortObjects)}ns(R,G,0,H.sortObjects),z.finish(),ie!==null&&ie.updateLights(P.state.lightsArray),H.sortObjects===!0&&z.sort(Ie,et),wn=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,wn&&B.addToRenderList(z,R),this.info.autoReset===!0&&this.info.reset(),ut===!0&&_e.beginShadows();const ae=P.state.shadowsArray;if(Le.render(ae,R,G),ut===!0&&_e.endShadows(),(ne&&$.hasRenderPass())===!1){const We=z.opaque,Ne=z.transmissive;if(P.setupLights(),G.isArrayCamera){const Ge=G.cameras;if(Ne.length>0)for(let Qe=0,rt=Ge.length;Qe<rt;Qe++){const mt=Ge[Qe];Ba(We,Ne,R,mt)}wn&&B.render(R);for(let Qe=0,rt=Ge.length;Qe<rt;Qe++){const mt=Ge[Qe];is(z,R,mt,mt.viewport)}}else Ne.length>0&&Ba(We,Ne,R,G),wn&&B.render(R),is(z,R,G)}le!==null&&W===0&&(ot.updateMultisampleRenderTarget(le),ot.updateRenderTargetMipmap(le)),ne&&$.end(H),R.isScene===!0&&R.onAfterRender(H,R,G),Pe.resetDefaultState(),k=-1,j=null,N.pop(),N.length>0?(P=N[N.length-1],ot.setTextureUnits(P.state.textureUnits),ut===!0&&_e.setGlobalState(H.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?z=y[y.length-1]:z=null,ie!==null&&ie.renderEnd()};function ns(R,G,fe,ne){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)P.pushLight(R),R.castShadow&&P.pushShadow(R);else if(R.isSprite){const We=G.isArrayCamera?Ye:be;if(!R.frustumCulled||R.intersectsFrustum(We)){ne&&$t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);const Ne=Re.update(R),Ge=R.material;Ge.visible&&z.push(R,Ne,Ge,fe,$t.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const We=G.isArrayCamera?Ye:be;if(!R.frustumCulled||R.intersectsFrustum(We)){const Ne=Re.update(R),Ge=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$t.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),$t.copy(Ne.boundingSphere.center)),$t.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(Ge)){const Qe=Ne.groups;for(let rt=0,mt=Qe.length;rt<mt;rt++){const Be=Qe[rt],Mt=Ge[Be.materialIndex];Mt&&Mt.visible&&z.push(R,Ne,Mt,fe,$t.z,Be,G)}}else Ge.visible&&z.push(R,Ne,Ge,fe,$t.z,null,G)}}}const De=R.children;for(let We=0,Ne=De.length;We<Ne;We++)ns(De[We],G,fe,ne)}function is(R,G,fe,ne){const{opaque:ae,transmissive:De,transparent:We}=R;P.setupLightsView(fe),ut===!0&&_e.setGlobalState(H.clippingPlanes,fe),ne&&He.viewport(ue.copy(ne)),ae.length>0&&as(ae,G,fe),De.length>0&&as(De,G,fe),We.length>0&&as(We,G,fe),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Ba(R,G,fe,ne){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ne.id]===void 0){const Be=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ne.id]=new ti(1,1,{generateMipmaps:!0,type:Be?Wi:gi,minFilter:la,samples:Math.max(4,Wt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const De=P.state.transmissionRenderTarget[ne.id],We=ne.viewport||ue;De.setSize(We.z*H.transmissionResolutionScale,We.w*H.transmissionResolutionScale);const Ne=H.getRenderTarget(),Ge=H.getActiveCubeFace(),Qe=H.getActiveMipmapLevel();H.setRenderTarget(De),H.getClearColor(D),X=H.getClearAlpha(),X<1&&H.setClearColor(16777215,.5),H.clear(),wn&&B.render(fe);const rt=H.toneMapping;H.toneMapping=Pa;const mt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),P.setupLightsView(ne),ut===!0&&_e.setGlobalState(H.clippingPlanes,ne),as(R,fe,ne),ot.updateMultisampleRenderTarget(De),ot.updateRenderTargetMipmap(De),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Mt=0,nn=G.length;Mt<nn;Mt++){const Gt=G[Mt],{object:wt,geometry:an,material:Je,group:Tn}=Gt;if(Je.side===Ni&&wt.layers.test(ne.layers)){const Ut=Je.side;Je.side=ni,Je.needsUpdate=!0,vo(wt,fe,ne,an,Je,Tn),Je.side=Ut,Je.needsUpdate=!0,Be=!0}}Be===!0&&(ot.updateMultisampleRenderTarget(De),ot.updateRenderTargetMipmap(De))}H.setRenderTarget(Ne,Ge,Qe),H.setClearColor(D,X),mt!==void 0&&(ne.viewport=mt),H.toneMapping=rt}function as(R,G,fe){const ne=G.isScene===!0?G.overrideMaterial:null;for(let ae=0,De=R.length;ae<De;ae++){const We=R[ae],{object:Ne,geometry:Ge,group:Qe}=We;let rt=We.material;rt.allowOverride===!0&&ne!==null&&(rt=ne),Ne.layers.test(fe.layers)&&vo(Ne,G,fe,Ge,rt,Qe)}}function vo(R,G,fe,ne,ae,De){ie!==null&&ae.isNodeMaterial&&ie.setObject(R,ae),R.onBeforeRender(H,G,fe,ne,ae,De),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ae.onBeforeRender(H,G,fe,ne,R,De),ae.transparent===!0&&ae.side===Ni&&ae.forceSinglePass===!1?(ae.side=ni,ae.needsUpdate=!0,H.renderBufferDirect(fe,G,ne,ae,R,De),ae.side=Qr,ae.needsUpdate=!0,H.renderBufferDirect(fe,G,ne,ae,R,De),ae.side=Ni):H.renderBufferDirect(fe,G,ne,ae,R,De),R.onAfterRender(H,G,fe,ne,ae,De)}function _o(R){let G=0;for(const fe of R)fe.texture!==null&&G++;return G}function Fa(R,G,fe){G.isScene!==!0&&(G=dn);const ne=nt.get(R),ae=P.state.lights,De=P.state.shadowsArray,We=ae.state.version,Ne=Ee.getParameters(R,ae.state,De,G,fe,P.state.lightProbeGridArray),Ge=Ee.getProgramCacheKey(Ne);let Qe=ne.programs;ne.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,ne.fog=G.fog;const rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ne.envMap=L.get(R.envMap||ne.environment,rt),ne.envMapRotation=ne.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",Ot),Qe=new Map,ne.programs=Qe,ne.programVariants=new Map);let mt=Qe.get(Ge);if(mt!==void 0){if(ne.currentProgram===mt&&ne.lightsStateVersion===We)return So(R,Ne),mt}else Ne.uniforms=Ee.getUniforms(R),ie!==null&&R.isNodeMaterial&&ie.build(R,fe,Ne),R.onBeforeCompile(Ne,H),mt=Ee.acquireProgram(Ne,Ge),Qe.set(Ge,mt),ne.uniforms=Ne.uniforms;const Be=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=_e.uniform),So(R,Ne),ne.needsLights=xn(R),ne.lightsStateVersion=We,ne.needsLights&&(Be.ambientLightColor.value=ae.state.ambient,Be.lightProbe.value=ae.state.probe,Be.sunLights.value=ae.state.sun,Be.sunLightShadows.value=ae.state.sunShadow,Be.directionalLights.value=ae.state.directional,Be.directionalLightShadows.value=ae.state.directionalShadow,Be.spotLights.value=ae.state.spot,Be.spotLightShadows.value=ae.state.spotShadow,Be.rectAreaLights.value=ae.state.rectArea,Be.ltc_1.value=ae.state.rectAreaLTC1,Be.ltc_2.value=ae.state.rectAreaLTC2,Be.pointLights.value=ae.state.point,Be.pointLightShadows.value=ae.state.pointShadow,Be.hemisphereLights.value=ae.state.hemi,Be.sunShadowMatrix.value=ae.state.sunShadowMatrix,Be.sunShadowCascade.value=ae.state.sunShadowCascade,Be.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Be.spotLightMatrix.value=ae.state.spotLightMatrix,Be.spotLightMap.value=ae.state.spotLightMap,Be.pointShadowMatrix.value=ae.state.pointShadowMatrix),ne.numLightProbeGrids=_o(P.state.lightProbeGridArray),ne.currentProgram=mt,ne.uniformsList=null,mt}function xo(R,G,fe,ne,ae){const De=nt.get(R),We=De.currentProgram.id+","+ne+","+ae;let Ne=De.programVariants.get(We);return Ne===void 0?(Ne=Fa(R,G,fe),De.programVariants.set(We,Ne)):(De.currentProgram=Ne,De.uniformsList=null,De.outputColorSpace=ne,De.toneMapping=ae),Ne}function rs(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Dc.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function So(R,G){const fe=nt.get(R);fe.outputColorSpace=G.outputColorSpace,fe.batching=G.batching,fe.batchingColor=G.batchingColor,fe.instancing=G.instancing,fe.instancingColor=G.instancingColor,fe.instancingMorph=G.instancingMorph,fe.skinning=G.skinning,fe.morphTargets=G.morphTargets,fe.morphNormals=G.morphNormals,fe.morphColors=G.morphColors,fe.morphTargetsCount=G.morphTargetsCount,fe.numClippingPlanes=G.numClippingPlanes,fe.numIntersection=G.numClipIntersection,fe.vertexAlphas=G.vertexAlphas,fe.vertexTangents=G.vertexTangents,fe.toneMapping=G.toneMapping}function Dl(R,G,fe,ne,ae){G.isScene!==!0&&(G=dn),ot.resetTextureUnits();const De=G.fog,We=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?G.environment:null,Ne=le===null?H.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ct.workingColorSpace,Ge=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Qe=L.get(ne.envMap||We,Ge),rt=ne.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,mt=!!fe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Be=!!fe.morphAttributes.position,Mt=!!fe.morphAttributes.normal,nn=!!fe.morphAttributes.color;let Gt=Pa;ne.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Gt=H.toneMapping);const wt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,an=wt!==void 0?wt.length:0,Je=nt.get(ne),Tn=P.state.lights;if(ut===!0&&(vt===!0||R!==j)){const jt=R===j&&ne.id===k;_e.setState(ne,R,jt)}let Ut=!1,ha=!1;ne.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Tn.state.version||ae.isBatchedMesh&&Je.batching===!1||!ae.isBatchedMesh&&Je.batching===!0||ae.isBatchedMesh&&Je.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Je.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Je.instancing===!1||!ae.isInstancedMesh&&Je.instancing===!0||ae.isSkinnedMesh&&Je.skinning===!1||!ae.isSkinnedMesh&&Je.skinning===!0||ae.isInstancedMesh&&Je.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Je.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Je.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Je.instancingMorph===!1&&ae.morphTexture!==null||Je.envMap!==Qe||ne.fog===!0&&Je.fog!==De||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==_e.numPlanes||Je.numIntersection!==_e.numIntersection)||Je.vertexAlphas!==rt||Je.vertexTangents!==mt||Je.morphTargets!==Be||Je.morphNormals!==Mt||Je.morphColors!==nn||Je.morphTargetsCount!==an||Je.numLightProbeGrids!==_o(P.state.lightProbeGridArray)?Ut=!0:(Je.outputColorSpace!==Ne||Je.toneMapping!==Gt)&&(ha=!0):(Ut=!0,Je.__version=ne.version);let lt=Je.currentProgram;(Ut===!0||ha===!0)&&(lt=ha===!0?xo(ne,G,ae,Ne,Gt):Fa(ne,G,ae),ie&&ne.isNodeMaterial&&ie.onUpdateProgram(ne,lt,Je));let Tr=!1,si=!1,_i=!1;const gt=lt.getUniforms(),Pt=Je.uniforms;if(He.useProgram(lt.program)&&(Tr=!0,si=!0,_i=!0),ne.id!==k&&(k=ne.id,si=!0),Tr||j!==R){He.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(Y,"projectionMatrix",R.projectionMatrix),gt.setValue(Y,"viewMatrix",R.matrixWorldInverse);const on=gt.map.cameraPosition;on!==void 0&&on.setValue(Y,fn.setFromMatrixPosition(R.matrixWorld)),Wt.logarithmicDepthBuffer&&gt.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&gt.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,si=!0,_i=!0)}if(Je.needsLights&&(Tn.state.sunShadowMap.length>0&&gt.setValue(Y,"sunShadowMap",Tn.state.sunShadowMap,ot),Tn.state.directionalShadowMap.length>0&&gt.setValue(Y,"directionalShadowMap",Tn.state.directionalShadowMap,ot),Tn.state.spotShadowMap.length>0&&gt.setValue(Y,"spotShadowMap",Tn.state.spotShadowMap,ot),Tn.state.pointShadowMap.length>0&&gt.setValue(Y,"pointShadowMap",Tn.state.pointShadowMap,ot)),ae.isSkinnedMesh){gt.setOptional(Y,ae,"bindMatrix"),gt.setOptional(Y,ae,"bindMatrixInverse");const jt=ae.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),gt.setValue(Y,"boneTexture",jt.boneTexture,ot))}ae.isBatchedMesh&&(gt.setOptional(Y,ae,"batchingTexture"),gt.setValue(Y,"batchingTexture",ae._matricesTexture,ot),gt.setOptional(Y,ae,"batchingIdTexture"),gt.setValue(Y,"batchingIdTexture",ae._indirectTexture,ot),gt.setOptional(Y,ae,"batchingColorTexture"),ae._colorsTexture!==null&&gt.setValue(Y,"batchingColorTexture",ae._colorsTexture,ot));const Kn=fe.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&ve.update(ae,fe,lt),(si||Je.receiveShadow!==ae.receiveShadow)&&(Je.receiveShadow=ae.receiveShadow,gt.setValue(Y,"receiveShadow",ae.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&G.environment!==null&&(Pt.envMapIntensity.value=G.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=wC()),si){if(gt.setValue(Y,"toneMappingExposure",H.toneMappingExposure),Je.needsLights&&Li(Pt,_i),De&&ne.fog===!0&&Ue.refreshFogUniforms(Pt,De),Ue.refreshMaterialUniforms(Pt,ne,Se,ye,P.state.transmissionRenderTarget[R.id]),Je.needsLights&&Je.numLightProbeGrids>0){const jt=U;let on=0;for(const xi of P.state.lightProbeGridArray)xi.texture!==null&&(jt.textures[on]=xi.texture,jt.min[on]=xi.boundingBox.min,jt.max[on]=xi.boundingBox.max,jt.resolution[on]=xi.resolution,on++);for(const xi in jt)jt[xi].length=on;Pt.probesSH.value=jt.textures,Pt.probesMin.value=jt.min,Pt.probesMax.value=jt.max,Pt.probesResolution.value=jt.resolution}Dc.upload(Y,rs(Je),Pt,ot)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Dc.upload(Y,rs(Je),Pt,ot),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&gt.setValue(Y,"center",ae.center),gt.setValue(Y,"modelViewMatrix",ae.modelViewMatrix),gt.setValue(Y,"normalMatrix",ae.normalMatrix),gt.setValue(Y,"modelMatrix",ae.matrixWorld),ne.uniformsGroups!==void 0){const jt=ne.uniformsGroups;for(let on=0,xi=jt.length;on<xi;on++){const Nl=jt[on];$e.update(Nl,lt),$e.bind(Nl,lt)}}return lt}function Li(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function xn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(R,G,fe){const ne=nt.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),nt.get(R.texture).__webglTexture=G,nt.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:fe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const fe=nt.get(R);fe.__webglFramebuffer=G,fe.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,fe=0){le=R,q=G,W=fe;let ne=null,ae=!1,De=!1;if(R){const Ne=nt.get(R);if(Ne.__useDefaultFramebuffer!==void 0){He.bindFramebuffer(Y.FRAMEBUFFER,Ne.__webglFramebuffer),ue.copy(R.viewport),Ce.copy(R.scissor),Fe=R.scissorTest,He.viewport(ue),He.scissor(Ce),He.setScissorTest(Fe),k=-1;return}else if(Ne.__webglFramebuffer===void 0)ot.setupRenderTarget(R);else if(Ne.__hasExternalTextures)ot.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const rt=R.depthTexture;if(Ne.__boundDepthTexture!==rt){if(rt!==null&&nt.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(R)}}const Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(De=!0);const Qe=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[G])?ne=Qe[G][fe]:ne=Qe[G],ae=!0):R.samples>0&&ot.useMultisampledRTT(R)===!1?ne=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?ne=Qe[fe]:ne=Qe,ue.copy(R.viewport),Ce.copy(R.scissor),Fe=R.scissorTest}else ue.copy(Te).multiplyScalar(Se).floor(),Ce.copy(ke).multiplyScalar(Se).floor(),Fe=Et;if(fe!==0&&(ne=de),He.bindFramebuffer(Y.FRAMEBUFFER,ne)&&He.drawBuffers(R,ne),He.viewport(ue),He.scissor(Ce),He.setScissorTest(Fe),ae){const Ne=nt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,fe)}else if(De){const Ne=G;for(let Ge=0;Ge<R.textures.length;Ge++){const Qe=nt.get(R.textures[Ge]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ge,Qe.__webglTexture,fe,Ne)}}else if(R!==null&&fe!==0){const Ne=nt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ne.__webglTexture,fe)}k=-1};function Nn(R){const G=nt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=Wt.textureFormatReadable(R.format),G.__typeReadable=Wt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,fe,ne,ae,De,We,Ne=0){if(!(R&&R.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){He.bindFramebuffer(Y.FRAMEBUFFER,Ge);try{const Qe=R.textures[Ne],rt=Qe.format,mt=Qe.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);const Be=Nn(Qe);if(Be.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-ne&&fe>=0&&fe<=R.height-ae&&Y.readPixels(G,fe,ne,ae,we.convert(rt),we.convert(mt),De)}finally{const Qe=le!==null?nt.get(le).__webglFramebuffer:null;He.bindFramebuffer(Y.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,G,fe,ne,ae,De,We,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(G>=0&&G<=R.width-ne&&fe>=0&&fe<=R.height-ae){He.bindFramebuffer(Y.FRAMEBUFFER,Ge);const Qe=R.textures[Ne],rt=Qe.format,mt=Qe.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);const Be=Nn(Qe);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Mt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Mt),Y.bufferData(Y.PIXEL_PACK_BUFFER,De.byteLength,Y.STREAM_READ),Y.readPixels(G,fe,ne,ae,we.convert(rt),we.convert(mt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const nn=le!==null?nt.get(le).__webglFramebuffer:null;He.bindFramebuffer(Y.FRAMEBUFFER,nn);const Gt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await $E(Y,Gt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Mt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,De),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Mt),Y.deleteSync(Gt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,fe=0){const ne=Math.pow(2,-fe),ae=Math.floor(R.image.width*ne),De=Math.floor(R.image.height*ne),We=G!==null?G.x:0,Ne=G!==null?G.y:0;ot.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,fe,0,0,We,Ne,ae,De),He.unbindTexture()},this.copyTextureToTexture=function(R,G,fe=null,ne=null,ae=0,De=0){let We,Ne,Ge,Qe,rt,mt,Be,Mt,nn;const Gt=R.isCompressedTexture?R.mipmaps[De]:R.image;if(fe!==null)We=fe.max.x-fe.min.x,Ne=fe.max.y-fe.min.y,Ge=fe.isBox3?fe.max.z-fe.min.z:1,Qe=fe.min.x,rt=fe.min.y,mt=fe.isBox3?fe.min.z:0;else{const gt=Math.pow(2,-ae);We=Math.floor(Gt.width*gt),Ne=Math.floor(Gt.height*gt),R.isDataArrayTexture?Ge=Gt.depth:R.isData3DTexture?Ge=Math.floor(Gt.depth*gt):Ge=1,Qe=0,rt=0,mt=0}ne!==null?(Be=ne.x,Mt=ne.y,nn=ne.z):(Be=0,Mt=0,nn=0);const wt=we.convert(G.format),an=we.convert(G.type);let Je;G.isData3DTexture?(ot.setTexture3D(G,0),Je=Y.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ot.setTexture2DArray(G,0),Je=Y.TEXTURE_2D_ARRAY):(ot.setTexture2D(G,0),Je=Y.TEXTURE_2D),He.activeTexture(Y.TEXTURE0),He.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,G.flipY),He.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),He.pixelStorei(Y.UNPACK_ALIGNMENT,G.unpackAlignment);const Tn=He.getParameter(Y.UNPACK_ROW_LENGTH),Ut=He.getParameter(Y.UNPACK_IMAGE_HEIGHT),ha=He.getParameter(Y.UNPACK_SKIP_PIXELS),lt=He.getParameter(Y.UNPACK_SKIP_ROWS),Tr=He.getParameter(Y.UNPACK_SKIP_IMAGES);He.pixelStorei(Y.UNPACK_ROW_LENGTH,Gt.width),He.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Gt.height),He.pixelStorei(Y.UNPACK_SKIP_PIXELS,Qe),He.pixelStorei(Y.UNPACK_SKIP_ROWS,rt),He.pixelStorei(Y.UNPACK_SKIP_IMAGES,mt);const si=R.isDataArrayTexture||R.isData3DTexture,_i=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const gt=nt.get(R),Pt=nt.get(G),Kn=nt.get(gt.__renderTarget),jt=nt.get(Pt.__renderTarget);He.bindFramebuffer(Y.READ_FRAMEBUFFER,Kn.__webglFramebuffer),He.bindFramebuffer(Y.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let on=0;on<Ge;on++)si&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,nt.get(R).__webglTexture,ae,mt+on),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,nt.get(G).__webglTexture,De,nn+on)),Y.blitFramebuffer(Qe,rt,Qe+We,rt+Ne,Be,Mt,Be+We,Mt+Ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);He.bindFramebuffer(Y.READ_FRAMEBUFFER,null),He.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ae!==0||R.isRenderTargetTexture||nt.has(R)){const gt=nt.get(R),Pt=nt.get(G);He.bindFramebuffer(Y.READ_FRAMEBUFFER,F),He.bindFramebuffer(Y.DRAW_FRAMEBUFFER,se);for(let Kn=0;Kn<Ge;Kn++)si?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,gt.__webglTexture,ae,mt+Kn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,gt.__webglTexture,ae),_i?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Pt.__webglTexture,De,nn+Kn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Pt.__webglTexture,De),ae!==0?Y.blitFramebuffer(Qe,rt,Qe+We,rt+Ne,Be,Mt,Be+We,Mt+Ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):_i?Y.copyTexSubImage3D(Je,De,Be,Mt,nn+Kn,Qe,rt,We,Ne):Y.copyTexSubImage2D(Je,De,Be,Mt,Qe,rt,We,Ne);He.bindFramebuffer(Y.READ_FRAMEBUFFER,null),He.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else _i?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Je,De,Be,Mt,nn,We,Ne,Ge,wt,an,Gt.data):G.isCompressedArrayTexture?Y.compressedTexSubImage3D(Je,De,Be,Mt,nn,We,Ne,Ge,wt,Gt.data):Y.texSubImage3D(Je,De,Be,Mt,nn,We,Ne,Ge,wt,an,Gt):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,De,Be,Mt,We,Ne,wt,an,Gt.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,De,Be,Mt,Gt.width,Gt.height,wt,Gt.data):Y.texSubImage2D(Y.TEXTURE_2D,De,Be,Mt,We,Ne,wt,an,Gt);He.pixelStorei(Y.UNPACK_ROW_LENGTH,Tn),He.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ut),He.pixelStorei(Y.UNPACK_SKIP_PIXELS,ha),He.pixelStorei(Y.UNPACK_SKIP_ROWS,lt),He.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tr),De===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&Y.generateMipmap(Je),He.unbindTexture()},this.initRenderTarget=function(R){nt.get(R).__webglFramebuffer===void 0&&ot.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ot.setTextureCube(R,0):R.isData3DTexture?ot.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ot.setTexture2DArray(R,0):ot.setTexture2D(R,0),He.unbindTexture()},this.resetState=function(){q=0,W=0,le=null,He.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ct._getUnpackColorSpace()}}class NC extends ii{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Nt(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(i){i.element&&i.element instanceof i.element.ownerDocument.defaultView.Element&&i.element.parentNode!==null&&i.element.remove()})})}copy(t,i){return super.copy(t,i),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}}const io=new ce,hx=new sn,px=new sn,mx=new ce,gx=new ce;class UC{constructor(t={}){const i=this;let r,l,f,d;const h={objects:new WeakMap},m=t.element!==void 0?t.element:document.createElement("div");m.style.overflow="hidden",this.domElement=m,this.sortObjects=!0,this.getSize=function(){return{width:r,height:l}},this.render=function(T,C){T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),hx.copy(C.matrixWorldInverse),px.multiplyMatrices(C.projectionMatrix,hx),_(T,T,C),this.sortObjects&&E(T)},this.setSize=function(T,C){r=T,l=C,f=r/2,d=l/2,m.style.width=T+"px",m.style.height=C+"px"};function p(T){T.isCSS2DObject&&(T.element.style.display="none");for(let C=0,M=T.children.length;C<M;C++)p(T.children[C])}function _(T,C,M){if(T.visible===!1){p(T);return}if(T.isCSS2DObject){io.setFromMatrixPosition(T.matrixWorld),io.applyMatrix4(px);const x=io.z>=-1&&io.z<=1&&T.layers.test(M.layers)===!0,w=T.element;if(w.style.display=x===!0?"":"none",x===!0){T.onBeforeRender(i,C,M);const U=100*T.center.x,z=100*T.center.y;w.style.transformOrigin=`${U}% ${z}%`;const P=-T.rotation2D,y=io.x*f+f,N=-io.y*d+d;w.style.transform=`translate(${-U}%, ${-z}%) translate(${y}px, ${N}px) rotate(${P}rad)`,w.parentNode!==m&&m.appendChild(w),T.onAfterRender(i,C,M)}const O={distanceToCameraSquared:v(M,T)};h.objects.set(T,O)}for(let x=0,w=T.children.length;x<w;x++)_(T.children[x],C,M)}function v(T,C){return mx.setFromMatrixPosition(T.matrixWorld),gx.setFromMatrixPosition(C.matrixWorld),mx.distanceToSquared(gx)}function S(T){const C=[];return T.traverseVisible(function(M){M.isCSS2DObject&&C.push(M)}),C}function E(T){const C=S(T).sort(function(x,w){if(x.renderOrder!==w.renderOrder)return w.renderOrder-x.renderOrder;const O=h.objects.get(x).distanceToCameraSquared,U=h.objects.get(w).distanceToCameraSquared;return O-U}),M=C.length;for(let x=0,w=C.length;x<w;x++)C[x].element.style.zIndex=M-x}}}const MS=`
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }`,vx=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0); // quad is already in clip space (-1..1)
}`,LC=`
uniform sampler2D uSrc;
uniform vec2 uStep;     // one texel along the blur direction
uniform float uSigma;   // Gaussian standard deviation, in texels
varying vec2 vUv;
void main() {
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
  for (int i = -12; i <= 12; i++) {
    float x = float(i);
    if (abs(x) > 3.0 * uSigma) continue;           // kernel radius = 3 sigma
    float w = exp(-(x * x) / (2.0 * uSigma * uSigma));
    sum += texture2D(uSrc, vUv + uStep * x).rgb * w;
    wsum += w;
  }
  gl_FragColor = vec4(sum / wsum, 1.0);
}`,OC=`
uniform sampler2D uSrc;
uniform vec2 uTexel;
uniform float uGain;
varying vec2 vUv;
${MS}
float L(vec2 o) { return luma(texture2D(uSrc, vUv + o * uTexel).rgb); }
void main() {
  // 3x3 Sobel kernels:  Gx = [-1 0 1; -2 0 2; -1 0 1],  Gy = Gx transposed
  float tl = L(vec2(-1, 1)), t = L(vec2(0, 1)), tr = L(vec2(1, 1));
  float l  = L(vec2(-1, 0)),                     r = L(vec2(1, 0));
  float bl = L(vec2(-1,-1)), b = L(vec2(0,-1)), br = L(vec2(1,-1));
  float gx = (tr + 2.0 * r + br) - (tl + 2.0 * l + bl);
  float gy = (tl + 2.0 * t + tr) - (bl + 2.0 * b + br);
  float mag = length(vec2(gx, gy)) * uGain;
  gl_FragColor = vec4(vec3(smoothstep(0.1, 0.5, mag)), 1.0);
}`,PC=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,IC=`
uniform sampler2D uImage;   // the photo (mipmapped)
uniform sampler2D uBlur;    // Gaussian-blurred photo (render target)
uniform sampler2D uEdges;   // Sobel edges (render target)
uniform sampler2D uHeat;    // accumulated detection heat (render target)
uniform sampler2D uLut;     // histogram-equalization lookup table, 256 x 1
uniform vec2 uTexSize;
uniform bool uNearest;      // show true pixels when zoomed in
uniform bool uFxReady;
uniform bool uEqualize;
uniform int uMode;          // 0 colour, 1 grayscale, 2 parasite stain
uniform mat3 uStainInv;     // inverse of the stain matrix (colour deconvolution)
uniform vec3 uStainColor;  // parasite stain, OD per unit amount
uniform vec3 uOtherColor;  // cell / background stain
uniform float uBrightness, uContrast, uGamma, uSaturation, uSharpen, uEdgeAmt, uHeatAmt;
varying vec2 vUv;
${MS}

// Polynomial fit of the 'inferno' colour map (perceptually uniform, readable in grayscale).
vec3 inferno(float t) {
  const vec3 c0 = vec3(0.0002189, 0.0016510, -0.0195483);
  const vec3 c1 = vec3(0.1065134, 0.5639564, 3.9327123);
  const vec3 c2 = vec3(11.6024930, -3.9728532, -15.9423941);
  const vec3 c3 = vec3(-41.7039961, 17.4363995, 44.3541452);
  const vec3 c4 = vec3(77.1629356, -33.4023589, -81.8073092);
  const vec3 c5 = vec3(-71.3194282, 32.6260677, 73.2095198);
  const vec3 c6 = vec3(25.1311262, -12.2426645, -23.0703250);
  return clamp(c0 + t * (c1 + t * (c2 + t * (c3 + t * (c4 + t * (c5 + t * c6))))), 0.0, 1.0);
}

void main() {
  // Texture filtering: snap to the texel centre for nearest-neighbour sampling when zoomed in.
  vec2 uv = uNearest ? (floor(vUv * uTexSize) + 0.5) / uTexSize : vUv;
  vec3 c = texture2D(uImage, uv).rgb;

  // Unsharp mask: original + amount * (original - blurred). Boosts detail smaller than the blur.
  if (uFxReady && uSharpen > 0.0) {
    vec3 blurred = texture2D(uBlur, uv).rgb;
    c = clamp(c + uSharpen * (c - blurred), 0.0, 1.0);
  }

  // Histogram equalization: remap luminance through the CDF lookup table, keep the hue.
  if (uEqualize) {
    float y = luma(c);
    float y2 = texture2D(uLut, vec2(y * (255.0 / 256.0) + 0.5 / 256.0, 0.5)).r;
    c = clamp(c * (y2 / max(y, 1e-3)), 0.0, 1.0);
  }

  if (uMode == 1) {
    c = vec3(luma(c));
  } else if (uMode == 2) {
    // Colour deconvolution (Ruifrok & Johnston): light absorbed by stains adds up in
    // optical-density space, OD = -ln(I). Solve OD = M * amounts, then re-render with
    // Beer-Lambert: the parasite stain at full strength, the cell stain faintly for context.
    vec3 od = -log(max(c, vec3(1.0 / 255.0)));
    vec3 conc = uStainInv * od;
    c = exp(-(1.5 * max(conc.x, 0.0) * uStainColor + 0.25 * max(conc.y, 0.0) * uOtherColor));
  }

  c = mix(vec3(luma(c)), c, uSaturation);            // saturation
  c = (c - 0.5) * uContrast + 0.5 + uBrightness;     // contrast and brightness
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / uGamma));   // gamma

  if (uFxReady && uEdgeAmt > 0.0) {
    float e = texture2D(uEdges, vUv).r;
    c = mix(c, vec3(0.1, 0.95, 1.0), e * uEdgeAmt);
  }

  if (uHeatAmt > 0.0) {
    float v = texture2D(uHeat, vUv).r;
    float t = 1.0 - exp(-v);                          // soft saturation of summed confidences
    c = mix(c, inferno(t), uHeatAmt * smoothstep(0.03, 0.3, t));
  }
  gl_FragColor = vec4(c, 1.0);
}`,zC=`
attribute vec2 aCorner;    // 0/1: use x1 or x2, y1 or y2
attribute vec2 aOffset;    // -1/+1: outer or inner edge of the line
attribute vec4 aRect;      // per instance: x1, y1, x2, y2 in image pixels
attribute vec3 aColor;     // per instance
attribute vec2 aStyle;     // per instance: dashed, selected
uniform float uPx;         // image pixels per screen pixel (1 / zoom)
varying vec3 vColor;
varying float vDashed;
void main() {
  float halfWidth = (aStyle.y > 0.5 ? 1.6 : 1.0) * uPx;
  vec2 img = vec2(mix(aRect.x, aRect.z, aCorner.x), mix(aRect.y, aRect.w, aCorner.y));
  img += aOffset * halfWidth;
  // Image y points down, world y points up.
  gl_Position = projectionMatrix * modelViewMatrix * vec4(img.x, -img.y, 0.0, 1.0);
  vColor = aColor;
  vDashed = aStyle.x;
}`,BC=`
uniform float uDpr;
varying vec3 vColor;
varying float vDashed;
void main() {
  // Dashes in screen space: diagonal stripes cut both horizontal and vertical edges.
  if (vDashed > 0.5 && mod(gl_FragCoord.x + gl_FragCoord.y, 12.0 * uDpr) < 5.0 * uDpr) discard;
  gl_FragColor = vec4(vColor, 1.0);
}`,FC=`
attribute vec2 aCorner;
attribute vec4 aRect;
attribute vec3 aColor;
uniform float uPx;
uniform float uGrow;
varying vec3 vColor;
varying vec2 vLocal;
void main() {
  vec2 img = vec2(mix(aRect.x, aRect.z, aCorner.x), mix(aRect.y, aRect.w, aCorner.y));
  img += (aCorner * 2.0 - 1.0) * uGrow * uPx;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(img.x, -img.y, 0.0, 1.0);
  vColor = aColor;
  vLocal = aCorner;
}`,HC=`
uniform float uAlpha;
uniform bool uHandle;  // draw as a white square with a coloured border
varying vec3 vColor;
varying vec2 vLocal;
void main() {
  if (uHandle) {
    vec2 d = min(vLocal, 1.0 - vLocal);
    float border = step(min(d.x, d.y), 0.2);
    gl_FragColor = vec4(mix(vec3(1.0), vColor, border), 1.0);
  } else {
    gl_FragColor = vec4(vColor, uAlpha);
  }
}`,GC=`
attribute vec2 aCorner;    // -1..1
attribute vec4 aRect;
attribute float aWeight;
varying vec2 vR;
varying float vWeight;
void main() {
  vec2 c = 0.5 * (aRect.xy + aRect.zw);
  vec2 sigma = max(0.5 * (aRect.zw - aRect.xy), vec2(4.0));
  vec2 img = c + aCorner * 3.0 * sigma;            // quad covers +-3 sigma
  gl_Position = projectionMatrix * modelViewMatrix * vec4(img.x, -img.y, 0.0, 1.0);
  vR = aCorner * 3.0;
  vWeight = aWeight;
}`,VC=`
varying vec2 vR;
varying float vWeight;
void main() {
  gl_FragColor = vec4(vWeight * exp(-0.5 * dot(vR, vR)), 0.0, 0.0, 1.0);
}`,Ua=20,yS=(o,t,i)=>.299*o+.587*t+.114*i;function kC(o,t=3){const i=new Float64Array(256);for(let p=0;p<o.length;p+=4)i[Math.round(yS(o[p],o[p+1],o[p+2]))]++;const r=256-Ua;let l=0;for(let p=Ua;p<256;p++)l+=i[p];const f=t*l/r;let d=0;for(let p=Ua;p<256;p++)i[p]>f&&(d+=i[p]-f,i[p]=f);for(let p=Ua;p<256;p++)i[p]+=d/r;const h=new Uint8Array(256);let m=0;for(let p=0;p<256;p++)p>=Ua&&(m+=i[p]),h[p]=p<Ua?p:Math.round(Ua+m/Math.max(l,1)*(255-Ua));return h}const _x=o=>{const t=Math.hypot(...o)||1;return o.map(i=>i/t)},XC=(o,t)=>Math.acos(Math.min(1,o[0]*t[0]+o[1]*t[1]+o[2]*t[2]))*180/Math.PI;function qC(o){const t=[],i=[];for(let E=0;E<o.length;E+=4){const T=o[E],C=o[E+1],M=o[E+2];if(yS(T,C,M)<Ua)continue;const x=[-Math.log((T+1)/256),-Math.log((C+1)/256),-Math.log((M+1)/256)];t.push(x),i.push(x[0]+x[1]+x[2])}if(t.length<1e3)return null;const r=Float64Array.from(i).sort(),l=E=>r[Math.round(E*(r.length-1))],f=l(.85),d=l(.995),h=[0,0,0],m=[0,0,0];let p=0,_=0;for(let E=0;E<t.length;E++){const T=i[E]<f?h:i[E]>=d?m:null;if(T){for(let C=0;C<3;C++)T[C]+=t[E][C];T===h?p++:_++}}if(!p||!_)return null;const v=_x(m),S=_x(h);return XC(v,S)<5?null:{parasite:v,other:S}}let WC=1;const wl=()=>WC++,Hp="new",xr=(o,t,i)=>Math.max(t,Math.min(i,o));function $r(o,t,i){return{...o,x1:xr(Math.min(o.x1,o.x2),0,t),x2:xr(Math.max(o.x1,o.x2),0,t),y1:xr(Math.min(o.y1,o.y2),0,i),y2:xr(Math.max(o.y1,o.y2),0,i)}}const YC=(o,t,i)=>o.map(r=>({...r,x1:r.x1*t,x2:r.x2*t,y1:r.y1*i,y2:r.y2*i})),Fc=o=>o.source==="model"&&!o.edited;function ZC(o){return o.source==="model"?o.edited?"model, edited":"model":o.source==="user"?"added by you":"imported"}function KC(o){return Fc(o)&&o.confidence!=null?o.confidence.toFixed(2):o.source==="user"?"new":o.edited?"edited":"file"}Ct.enabled=!1;const xx=4.5,QC=3,Zh=["nw","n","ne","e","se","s","sw","w"],Kh=15728640,Sx=855309,ES="#999999",Gp=o=>[(o>>16&255)/255,(o>>8&255)/255,(o&255)/255],JC=o=>Gp(parseInt((o||ES).slice(1),16)),jC=o=>o<.5?4*o*o*o:1-(-2*o+2)**3/2,Mx={parasite:[.532,.756,.381],other:[.463,.672,.578]};function yx({parasite:o,other:t}){const i=new ce(...o).normalize(),r=new ce(...t).normalize(),l=new ce().crossVectors(i,r).normalize();return{inv:new dt().set(i.x,r.x,l.x,i.y,r.y,l.y,i.z,r.z,l.z).invert(),color:i,other:r}}function $C(){const o=[[0,0],[1,0],[1,1],[0,1]],t=[[-1,-1],[1,-1],[1,1],[-1,1]],i=[...o.flat(),...o.flat()],r=[...t.flat(),...t.flat().map(d=>-d)],l=[];for(let d=0;d<4;d++){const h=(d+1)%4;l.push(d,h,4+h,d,4+h,4+d)}const f=new uS;return f.setAttribute("position",new ai(new Array(24).fill(0),3)),f.setAttribute("aCorner",new ai(i,2)),f.setAttribute("aOffset",new ai(r,2)),f.setIndex(l),f}function gl(o=0,t=1){const i=new uS;return i.setAttribute("position",new ai(new Array(12).fill(0),3)),i.setAttribute("aCorner",new ai([o,o,t,o,t,t,o,t],2)),i.setIndex([0,1,2,0,2,3]),i}function Sc(o,{grow:t=0,alpha:i=1,handle:r=!1,transparent:l=!1}={}){return new vi({uniforms:{uPx:o,uGrow:{value:t},uAlpha:{value:i},uHandle:{value:r}},vertexShader:FC,fragmentShader:HC,transparent:l,depthTest:!1,side:Ni})}class ao{constructor(t,i,r){this.geometry=t,this.attrs=r,this.capacity=0,this.mesh=new fa(t,i),this.mesh.frustumCulled=!1,this.set([])}set(t){const i=t.length;if(i>this.capacity||this.capacity===0){this.capacity=Math.max(16,i,this.capacity*2);for(const[r,l]of Object.entries(this.attrs)){const f=new RT(new Float32Array(this.capacity*l),l);f.setUsage(QE),this.geometry.setAttribute(r,f)}}for(const[r,l]of Object.entries(this.attrs)){const f=this.geometry.getAttribute(r);for(let d=0;d<i;d++){const h=t[d][r];if(l===1)f.array[d]=h;else for(let m=0;m<l;m++)f.array[d*l+m]=h[m]}f.needsUpdate=!0}this.geometry.instanceCount=i,this.mesh.visible=i>0}}class e3{constructor(t,{onViewChange:i}={}){this.container=t,this.onViewChange=i,this.size={w:1,h:1},this.image=null,this.view={cx:0,cy:0,scale:1},this.anim=null,this.frame=0,this.renderer=new DC({antialias:!0}),this.renderer.setPixelRatio(window.devicePixelRatio||1),this.renderer.outputColorSpace=Tl,this.renderer.setClearColor(Sx,1),t.appendChild(this.renderer.domElement),this.maxAniso=this.renderer.capabilities.getMaxAnisotropy(),this.labelRenderer=new UC,Object.assign(this.labelRenderer.domElement.style,{position:"absolute",top:"0",left:"0",pointerEvents:"none"}),t.appendChild(this.labelRenderer.domElement),this.labels=new Map,this.camera=new wc(-1,1,1,-1,-10,10),this.scene=new tc;const r=yx(Mx);this.imageUniforms={uImage:{value:null},uBlur:{value:null},uEdges:{value:null},uHeat:{value:null},uLut:{value:null},uTexSize:{value:new Nt(1,1)},uNearest:{value:!1},uFxReady:{value:!1},uEqualize:{value:!1},uMode:{value:0},uStainInv:{value:r.inv},uStainColor:{value:r.color},uOtherColor:{value:r.other},uBrightness:{value:0},uContrast:{value:1},uGamma:{value:1},uSaturation:{value:1},uSharpen:{value:0},uEdgeAmt:{value:0},uHeatAmt:{value:0}},this.imageMesh=new fa(new fo(1,1),new vi({uniforms:this.imageUniforms,vertexShader:PC,fragmentShader:IC})),this.imageMesh.visible=!1,this.imageMesh.renderOrder=0,this.scene.add(this.imageMesh),this.pxUniform={value:1},this.boxes=new ao($C(),new vi({uniforms:{uPx:this.pxUniform,uDpr:{value:this.renderer.getPixelRatio()}},vertexShader:zC,fragmentShader:BC,depthTest:!1,side:Ni}),{aRect:4,aColor:3,aStyle:2}),this.boxes.mesh.renderOrder=2,this.fill=new ao(gl(),Sc(this.pxUniform,{alpha:.14,transparent:!0}),{aRect:4,aColor:3}),this.fill.mesh.renderOrder=1,this.handles=new ao(gl(),Sc(this.pxUniform,{grow:xx,handle:!0}),{aRect:4,aColor:3}),this.handles.mesh.renderOrder=3,this.scene.add(this.boxes.mesh,this.fill.mesh,this.handles.mesh),this.pickScene=new tc,this.pickBoxes=new ao(gl(),Sc(this.pxUniform,{grow:QC}),{aRect:4,aColor:3}),this.pickHandles=new ao(gl(),Sc(this.pxUniform,{grow:xx+2}),{aRect:4,aColor:3}),this.pickHandles.mesh.renderOrder=1,this.pickScene.add(this.pickBoxes.mesh,this.pickHandles.mesh),this.pickTarget=new ti(1,1,{depthBuffer:!1}),this.pickBuf=new Uint8Array(4),this.pickIds=[],this.passScene=new tc,this.passCam=new wc(-1,1,1,-1,0,1),this.passQuad=new fa(new fo(2,2)),this.passScene.add(this.passQuad),this.blurMat=new vi({uniforms:{uSrc:{value:null},uStep:{value:new Nt},uSigma:{value:2}},vertexShader:vx,fragmentShader:LC}),this.sobelMat=new vi({uniforms:{uSrc:{value:null},uTexel:{value:new Nt},uGain:{value:1}},vertexShader:vx,fragmentShader:OC}),this.heatScene=new tc,this.splats=new ao(gl(-1,1),new vi({vertexShader:GC,fragmentShader:VC,depthTest:!1,depthWrite:!1,side:Ni,transparent:!0,blending:wx,blendEquation:Kr,blendSrc:Jh,blendDst:Jh}),{aRect:4,aWeight:1}),this.heatScene.add(this.splats.mesh),this.heatCam=new wc(0,1,0,-1,-1,1),this.display={}}setSize(t,i){t<1||i<1||(this.size={w:t,h:i},this.renderer.setSize(t,i),this.labelRenderer.setSize(t,i),Object.assign(this.camera,{left:-t/2,right:t/2,top:i/2,bottom:-i/2}),this.applyView())}fitView(){if(!this.image)return this.view;const{w:t,h:i}=this.size,r=Math.min(t/this.image.width,i/this.image.height)*.96;return{cx:this.image.width/2,cy:this.image.height/2,scale:r}}setView(t){this.anim=null,this.view={...t},this.applyView()}applyView(){const{cx:t,cy:i,scale:r}=this.view;this.camera.position.set(t,-i,5),this.camera.zoom=r,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.pxUniform.value=1/r,this.imageUniforms.uNearest.value=r>=2,this.onViewChange?.(this.view),this.requestRender()}zoomAt(t,i,r){const l=this.screenToImage(i,r),f=Math.max(.02,Math.min(40,this.view.scale*t)),{w:d,h}=this.size;this.setView({scale:f,cx:l.x-(i-d/2)/f,cy:l.y-(r-h/2)/f})}animateTo(t,i=420){const r={...this.view},l=performance.now(),f={};this.anim=f;const d=h=>{if(this.anim!==f)return;const m=Math.min(1,(h-l)/i),p=jC(m);this.view={cx:r.cx+(t.cx-r.cx)*p,cy:r.cy+(t.cy-r.cy)*p,scale:r.scale*Math.pow(t.scale/r.scale,p)},this.applyView(),m<1?requestAnimationFrame(d):this.anim=null};requestAnimationFrame(d)}fit(t=!0){t?this.animateTo(this.fitView()):this.setView(this.fitView())}flyTo(t){const{w:i,h:r}=this.size,l=Math.max(t.x2-t.x1,8),f=Math.max(t.y2-t.y1,8),d=Math.max(this.fitView().scale,Math.min(i/(l*5),r/(f*5),8));this.animateTo({cx:(t.x1+t.x2)/2,cy:(t.y1+t.y2)/2,scale:d})}screenToImage(t,i){const{w:r,h:l}=this.size,f=new ce(t/r*2-1,-(i/l)*2+1,0).unproject(this.camera);return{x:f.x,y:-f.y}}imageToScreen(t,i){const{w:r,h:l}=this.size,f=new ce(t,-i,0).project(this.camera);return{x:(f.x+1)/2*r,y:(1-f.y)/2*l}}setImage(t){if(this.disposeImage(),!t){this.image=null,this.imageMesh.visible=!1,this.requestRender();return}const i=t.naturalWidth,r=t.naturalHeight;this.image={width:i,height:r};const l=new kn(t);l.colorSpace=La,l.generateMipmaps=!0,l.minFilter=la,l.magFilter=Mn,l.anisotropy=this.maxAniso,l.needsUpdate=!0,this.texture=l,this.imageMesh.scale.set(i,r,1),this.imageMesh.position.set(i/2,-r/2,0),this.imageMesh.visible=!0,this.imageUniforms.uImage.value=l,this.imageUniforms.uTexSize.value.set(i,r),this.analyze(t),this.imageUniforms.uFxReady.value=!1;const f=Math.min(1,1024/Math.max(i,r));this.heatTarget=new ti(Math.round(i*f),Math.round(r*f),{type:Wi,depthBuffer:!1,minFilter:Mn,magFilter:Mn}),this.imageUniforms.uHeat.value=this.heatTarget.texture,this.heatCam.right=i,this.heatCam.bottom=-r,this.heatCam.updateProjectionMatrix(),this.setView(this.fitView()),(this.display.sharpen>0||this.display.edges>0)&&this.runFilters()}runFilters(){if(!this.image||this.imageUniforms.uFxReady.value)return;const{width:t,height:i}=this.image,r={depthBuffer:!1,generateMipmaps:!0,minFilter:la,magFilter:Mn};this.rtA=new ti(t,i,r),this.rtB=new ti(t,i,r);const l=Math.min(4,Math.max(1,t/1300)),f=(d,h)=>{this.passQuad.material=d,this.renderer.setRenderTarget(h),this.renderer.render(this.passScene,this.passCam)};this.blurMat.uniforms.uSigma.value=l,this.blurMat.uniforms.uSrc.value=this.texture,this.blurMat.uniforms.uStep.value.set(1/t,0),f(this.blurMat,this.rtA),this.blurMat.uniforms.uSrc.value=this.rtA.texture,this.blurMat.uniforms.uStep.value.set(0,1/i),f(this.blurMat,this.rtB),this.sobelMat.uniforms.uSrc.value=this.rtB.texture,this.sobelMat.uniforms.uTexel.value.set(l/t,l/i),this.sobelMat.uniforms.uGain.value=3,f(this.sobelMat,this.rtA),this.renderer.setRenderTarget(null),this.imageUniforms.uBlur.value=this.rtB.texture,this.imageUniforms.uEdges.value=this.rtA.texture,this.imageUniforms.uFxReady.value=!0,this.requestRender()}analyze(t){const i=Math.min(1,800/t.naturalWidth),r=document.createElement("canvas");r.width=Math.round(t.naturalWidth*i),r.height=Math.round(t.naturalHeight*i);const l=r.getContext("2d",{willReadFrequently:!0});l.drawImage(t,0,0,r.width,r.height);const f=l.getImageData(0,0,r.width,r.height).data,d=kC(f),h=new Uint8Array(256*4);for(let _=0;_<256;_++)h.set([d[_],d[_],d[_],255],_*4);const m=new iS(h,256,1,Xi,gi);m.minFilter=m.magFilter=Mn,m.needsUpdate=!0,this.imageUniforms.uLut.value=m,this.stains=qC(f)??Mx;const p=yx(this.stains);this.imageUniforms.uStainInv.value=p.inv,this.imageUniforms.uStainColor.value=p.color,this.imageUniforms.uOtherColor.value=p.other}setDisplay(t){this.display=t;const i=this.imageUniforms;i.uBrightness.value=t.brightness,i.uContrast.value=t.contrast,i.uGamma.value=t.gamma,i.uSaturation.value=t.saturation,i.uMode.value={color:0,gray:1,stain:2}[t.mode]??0,i.uEqualize.value=!!t.equalize,i.uSharpen.value=t.sharpen,i.uEdgeAmt.value=t.edges,i.uHeatAmt.value=t.heat,(t.sharpen>0||t.edges>0)&&this.runFilters(),this.requestRender()}setHeatBoxes(t){this.splats.set(t.map(i=>({aRect:[i.x1,i.y1,i.x2,i.y2],aWeight:i.weight}))),this.heatTarget&&(this.renderOffscreen(this.heatScene,this.heatCam,this.heatTarget),this.requestRender())}setBoxes(t,{selectedId:i,classById:r,showLabels:l}){const f=C=>JC(r[C.classId]?.color),d=C=>[C.x1,C.y1,C.x2,C.y2],h=C=>C.id===Hp,m=[...t].sort((C,M)=>(C.id===i)-(M.id===i)),p=C=>[Fc(C)?0:1,C.id===i||h(C)?1:0];this.boxes.set(m.map(C=>({aRect:d(C),aColor:f(C),aStyle:p(C)})));const _=t.find(C=>C.id===i)??t.find(h);this.fill.set(_?[{aRect:d(_),aColor:f(_)}]:[]);const v=_&&!h(_)?t3(_):null;this.handles.set(v?Zh.map(C=>({aRect:[...v[C],...v[C]],aColor:f(_)})):[]);const S=C=>(C.x2-C.x1)*(C.y2-C.y1),E=t.filter(C=>!h(C)).sort((C,M)=>S(M)-S(C));this.pickIds=E.map(C=>C.id),this.pickBoxes.set(E.map((C,M)=>({aRect:d(C),aColor:Gp(M+1)}))),this.pickHandles.set(v?Zh.map((C,M)=>({aRect:[...v[C],...v[C]],aColor:Gp(Kh+M)})):[]),this.pickSelectedId=v?_.id:null;const T=l?t:t.filter(C=>C.id===i||h(C));this.updateLabels(T,r),this.requestRender()}updateLabels(t,i){const r=new Set;for(const l of t){const f=String(l.id);r.add(f);let d=this.labels.get(f);if(!d){const _=document.createElement("div");_.className="box-label",d=new NC(_),d.center.set(0,1),this.labels.set(f,d),this.scene.add(d)}const h=i[l.classId],m=Fc(l)&&l.confidence!=null,p=`${h?.name??l.classId}${m?` ${l.confidence.toFixed(2)}`:""}`;d.element.textContent!==p&&(d.element.textContent=p),d.element.style.background=h?.color??ES,d.position.set(Math.min(l.x1,l.x2),-Math.min(l.y1,l.y2),0)}for(const[l,f]of this.labels)r.has(l)||(this.scene.remove(f),f.element.remove(),this.labels.delete(l))}pick(t,i){if(!this.image||!this.pickIds.length&&!this.pickSelectedId)return null;const{w:r,h:l}=this.size;this.camera.setViewOffset(r,l,Math.floor(t),Math.floor(i),1,1),this.renderOffscreen(this.pickScene,this.camera,this.pickTarget),this.renderer.readRenderTargetPixels(this.pickTarget,0,0,1,1,this.pickBuf),this.camera.clearViewOffset(),this.camera.updateProjectionMatrix();const[f,d,h]=this.pickBuf,m=f<<16|d<<8|h;if(!m)return null;if(m>=Kh)return{kind:"handle",id:this.pickSelectedId,handle:Zh[m-Kh]};const p=this.pickIds[m-1];return p!=null?{kind:"box",id:p}:null}renderOffscreen(t,i,r){this.renderer.setRenderTarget(r),this.renderer.setClearColor(0,0),this.renderer.clear(),this.renderer.render(t,i),this.renderer.setRenderTarget(null),this.renderer.setClearColor(Sx,1)}requestRender(){this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.renderer.render(this.scene,this.camera),this.labelRenderer.render(this.scene,this.camera)}))}disposeImage(){this.texture?.dispose(),this.rtA?.dispose(),this.rtB?.dispose(),this.heatTarget?.dispose(),this.imageUniforms.uLut.value?.dispose(),this.texture=this.rtA=this.rtB=this.heatTarget=null}dispose(){cancelAnimationFrame(this.frame),this.anim=null,this.disposeImage();for(const t of this.labels.values())t.element.remove();this.renderer.dispose(),this.renderer.domElement.remove(),this.labelRenderer.domElement.remove()}}function t3(o){const t=(o.x1+o.x2)/2,i=(o.y1+o.y2)/2;return{nw:[o.x1,o.y1],n:[t,o.y1],ne:[o.x2,o.y1],e:[o.x2,i],se:[o.x2,o.y2],s:[t,o.y2],sw:[o.x1,o.y2],w:[o.x1,i]}}const n3=["checkbox","radio","range","button","file"];function TS(o){return o.tagName==="SELECT"||o.tagName==="TEXTAREA"?!0:o.tagName==="INPUT"&&!n3.includes(o.type)}const Ex=3,Tx=.5,i3={nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize",n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize"};function a3(o,t,i,r){const l={...o};return t.includes("w")&&(l.x1+=i),t.includes("e")&&(l.x2+=i),t.includes("n")&&(l.y1+=r),t.includes("s")&&(l.y2+=r),l}const r3=(o,t)=>["x1","y1","x2","y2"].every(i=>Math.abs(o[i]-t[i])<=1e-6);function s3({ref:o,image:t,width:i,height:r,boxes:l,heatBoxes:f,classById:d,selectedId:h,onSelect:m,mode:p,drawClass:_,onAddBox:v,onUpdateBox:S,showLabels:E,display:T}){const C=ft.useRef(null),M=ft.useRef(null),[x,w]=ft.useState({scale:1}),O=ft.useRef(null),[U,z]=ft.useState(null),[P,y]=ft.useState("default"),[N,$]=ft.useState(null),H=ft.useRef(!1);ft.useImperativeHandle(o,()=>({fit:()=>M.current.fit(!0),flyTo:k=>M.current.flyTo(k)})),ft.useEffect(()=>{const k=new e3(C.current,{onViewChange:ue=>w({...ue})});M.current=k;const j=new ResizeObserver(([ue])=>k.setSize(ue.contentRect.width,ue.contentRect.height));return j.observe(C.current),()=>{j.disconnect(),k.dispose(),M.current=null}},[]),ft.useEffect(()=>M.current.setImage(t),[t]),ft.useEffect(()=>M.current.setDisplay(T),[T,t]),ft.useEffect(()=>{const k=l.map(j=>U?.id===j.id?U:j);U?.id===Hp&&k.push(U),M.current.setBoxes(k,{selectedId:h,classById:d,showLabels:E})},[l,U,h,d,E,t]),ft.useEffect(()=>M.current.setHeatBoxes(f),[f,t]),ft.useEffect(()=>{const k=C.current,j=ue=>{ue.preventDefault();const Ce=k.getBoundingClientRect(),Fe=ue.ctrlKey?.01:.0015;M.current.zoomAt(Math.exp(-ue.deltaY*Fe),ue.clientX-Ce.left,ue.clientY-Ce.top)};return k.addEventListener("wheel",j,{passive:!1}),()=>k.removeEventListener("wheel",j)},[]),ft.useEffect(()=>{const k=ue=>{ue.code==="Space"&&!TS(ue.target)&&(H.current=!0,ue.preventDefault())},j=ue=>{ue.code==="Space"&&(H.current=!1)};return window.addEventListener("keydown",k),window.addEventListener("keyup",j),()=>{window.removeEventListener("keydown",k),window.removeEventListener("keyup",j)}},[]);const Z=k=>{const j=C.current.getBoundingClientRect();return[k.clientX-j.left,k.clientY-j.top]},ie=k=>({x:xr(k.x,0,i),y:xr(k.y,0,r)}),de=k=>l.find(j=>j.id===k);function F(k){O.current={kind:"pan",...k},y("grabbing")}function se(k){if(!t)return;const j=M.current;C.current.setPointerCapture(k.pointerId);const[ue,Ce]=Z(k),Fe={sx:ue,sy:Ce,view:{...j.view}};if(k.button===1||k.button===2||H.current)return F(Fe);if(p==="draw"){const ye=ie(j.screenToImage(ue,Ce));O.current={kind:"draw",...Fe},z({id:Hp,classId:_,source:"user",x1:ye.x,y1:ye.y,x2:ye.x,y2:ye.y});return}const X=j.pick(ue,Ce),pe=X&&de(X.id);X?.kind==="handle"&&pe?O.current={kind:"resize",...Fe,box:pe,handle:X.handle}:X?.kind==="box"&&pe?(m(X.id),O.current={kind:"move",...Fe,box:pe},y("move")):(m(null),F(Fe))}function q(k,j){if(H.current)return"grab";if(p==="draw")return"crosshair";const ue=M.current.pick(k,j);return ue?.kind==="handle"?i3[ue.handle]:ue?"move":"default"}function W(k){const j=M.current,[ue,Ce]=Z(k),Fe=j.screenToImage(ue,Ce),D=t&&Fe.x>=0&&Fe.y>=0&&Fe.x<=i&&Fe.y<=r;$(D?Fe:null);const X=O.current;if(!X){t&&y(q(ue,Ce));return}const pe=(ue-X.sx)/X.view.scale,ye=(Ce-X.sy)/X.view.scale;if(X.kind==="pan")j.setView({...X.view,cx:X.view.cx-pe,cy:X.view.cy-ye});else if(X.kind==="draw"){const Se=ie(Fe);z(Ie=>({...Ie,x2:Se.x,y2:Se.y}))}else if(X.kind==="move"){const Se=X.box,Ie=xr(pe,-Se.x1,i-Se.x2),et=xr(ye,-Se.y1,r-Se.y2);z({...Se,x1:Se.x1+Ie,x2:Se.x2+Ie,y1:Se.y1+et,y2:Se.y2+et})}else X.kind==="resize"&&z($r(a3(X.box,X.handle,pe,ye),i,r))}function le(k){const j=O.current;if(O.current=null,C.current.hasPointerCapture(k.pointerId)&&C.current.releasePointerCapture(k.pointerId),!j)return;const ue=U;if(z(null),y(p==="draw"?"crosshair":"default"),!ue)return;const{x1:Ce,y1:Fe,x2:D,y2:X}=$r(ue,i,r);if(j.kind==="draw"){const pe=M.current.view.scale;(D-Ce)*pe>=Ex&&(X-Fe)*pe>=Ex&&v({classId:_,x1:Ce,y1:Fe,x2:D,y2:X})}else if(j.kind==="move"||j.kind==="resize"){const pe=!r3({x1:Ce,y1:Fe,x2:D,y2:X},j.box),ye=D-Ce>Tx&&X-Fe>Tx;pe&&ye&&S(j.box.id,{x1:Ce,y1:Fe,x2:D,y2:X})}}return ge.jsx("div",{className:"viewer",ref:C,style:{cursor:P},onPointerDown:se,onPointerMove:W,onPointerUp:le,onPointerCancel:le,onPointerLeave:()=>$(null),onContextMenu:k=>k.preventDefault(),children:t&&ge.jsxs("div",{className:"viewer-status",children:[Math.round(x.scale*100),"%",N&&` · x ${Math.round(N.x)}, y ${Math.round(N.y)}`," · ",i,"×",r,x.scale>=2&&" · true pixels"]})})}const o3=(o,t)=>o.classId-t.classId||(t.confidence??2)-(o.confidence??2);function l3({boxes:o,classById:t,selectedId:i,onPick:r}){const l=ft.useMemo(()=>[...o].sort(o3),[o]);return ge.jsxs("section",{className:"list",children:[ge.jsxs("h2",{children:["Boxes (",o.length,")"]}),ge.jsx("ul",{children:l.map(f=>ge.jsxs("li",{className:f.id===i?"current":"",onClick:()=>r(f),title:"Select and fly to this box",children:[ge.jsx("span",{className:"swatch",style:{background:t[f.classId]?.color}}),ge.jsx("span",{className:"grow",children:t[f.classId]?.name??f.classId}),ge.jsx("span",{className:"mono muted",children:KC(f)})]},f.id))})]})}function u3({classes:o,counts:t,cutoffFor:i,onCutoffChange:r,hideLow:l,onHideLowChange:f,showLabels:d,onShowLabelsChange:h}){return ge.jsxs("section",{children:[ge.jsx("h2",{children:"Classes and cutoffs"}),ge.jsxs("label",{className:"check",children:[ge.jsx("input",{type:"checkbox",checked:l,onChange:m=>f(m.target.checked)})," Hide predictions below cutoff (H)"]}),ge.jsxs("label",{className:"check",children:[ge.jsx("input",{type:"checkbox",checked:d,onChange:m=>h(m.target.checked)})," Show labels (L)"]}),o.map(m=>{const{shown:p,total:_}=t[m.id]??{shown:0,total:0},v=i(m.id);return ge.jsxs("div",{className:"cls",children:[ge.jsxs("div",{className:"cls-head",children:[ge.jsx("span",{className:"swatch",style:{background:m.color}}),ge.jsxs("span",{className:"cls-name",children:[m.id+1,". ",m.name]}),ge.jsxs("span",{className:"count",children:[p,l&&_!==p&&ge.jsxs("span",{className:"muted",children:[" / ",_]})]})]}),ge.jsxs("div",{className:"cls-slider",children:[ge.jsx("input",{type:"range",min:"0.01",max:"0.95",step:"0.01",value:v,disabled:!l,onChange:S=>r(m.id,Number(S.target.value))}),ge.jsx("span",{className:"mono",children:v.toFixed(2)})]})]},m.id)}),ge.jsx("p",{className:"hint",children:"Exports contain exactly the boxes shown. Boxes you add or edit are always kept."})]})}const bx={brightness:0,contrast:1,gamma:1,saturation:1,mode:"color",equalize:!1,sharpen:0,edges:0,heat:0,heatClass:"all"},c3=[{key:"color",label:"Colour"},{key:"gray",label:"Gray"},{key:"stain",label:"Stain (S)",title:"Colour deconvolution: show only the purple stain that marks parasites"}],f3=[{key:"brightness",label:"Brightness",min:-.5,max:.5,step:.01},{key:"contrast",label:"Contrast",min:.3,max:3,step:.01},{key:"gamma",label:"Gamma",min:.3,max:3,step:.01},{key:"saturation",label:"Saturation",min:0,max:3,step:.01},{key:"sharpen",label:"Sharpen",min:0,max:4,step:.05},{key:"edges",label:"Edges (E)",min:0,max:1,step:.05},{key:"heat",label:"Heatmap (M)",min:0,max:1,step:.05}],d3=.8,h3=.7;function p3({display:o,classes:t,onChange:i,onReset:r}){return ge.jsxs("section",{className:"display",children:[ge.jsxs("h2",{children:["Display ",ge.jsx("span",{className:"muted",children:"(screen only, exports unchanged)"})]}),ge.jsx("div",{className:"seg small",children:c3.map(l=>ge.jsx("button",{className:o.mode===l.key?"on":"",onClick:()=>i("mode",l.key),title:l.title,children:l.label},l.key))}),f3.map(l=>ge.jsxs("label",{className:"slider",children:[ge.jsx("span",{children:l.label}),ge.jsx("input",{type:"range",min:l.min,max:l.max,step:l.step,value:o[l.key],onChange:f=>i(l.key,Number(f.target.value))}),ge.jsx("span",{className:"mono",children:o[l.key].toFixed(2)})]},l.key)),ge.jsxs("label",{className:"check",children:[ge.jsx("input",{type:"checkbox",checked:o.equalize,onChange:l=>i("equalize",l.target.checked)})," Equalize histogram (auto contrast)"]}),ge.jsxs("label",{className:"slider",children:[ge.jsx("span",{children:"Heatmap of"}),ge.jsxs("select",{value:o.heatClass,onChange:l=>i("heatClass",l.target.value),children:[ge.jsx("option",{value:"all",children:"all predictions"}),t.map(l=>ge.jsx("option",{value:l.id,children:l.name},l.id))]})]}),ge.jsx("button",{onClick:r,children:"Reset display"})]})}function m3(o,t){if(o.status==="predicting")return"Running model…";if(o.status==="error")return"Error";const i=`${o.boxes.filter(t).length} boxes`;return o.dirty?`${i} · edited`:o.draftSavedAt?`${i} · draft`:i}function g3({images:o,currentKey:t,isVisible:i,onSelect:r,onRemove:l}){return ge.jsxs("aside",{className:"images",children:[ge.jsxs("h2",{children:["Images (",o.length,")"]}),o.length===0&&ge.jsx("p",{className:"hint",children:"Drop microscope photos here or use “Open images…”."}),ge.jsx("ul",{children:o.map(f=>ge.jsxs("li",{className:f.key===t?"current":"",onClick:()=>r(f.key),children:[ge.jsx("img",{src:f.url,alt:""}),ge.jsxs("div",{children:[ge.jsx("div",{className:"name",title:f.name,children:f.name}),ge.jsx("div",{className:"sub",children:m3(f,i)})]}),ge.jsx("button",{className:"x",title:"Close image",onClick:d=>{d.stopPropagation(),l(f.key)},children:"×"})]},f.key))})]})}function bS({classes:o,value:t,onChange:i,title:r}){return ge.jsx("select",{value:t,onChange:l=>i(Number(l.target.value)),title:r,children:o.map(l=>ge.jsxs("option",{value:l.id,children:[l.id+1,". ",l.name]},l.id))})}const ro=Math.round;function v3({box:o,classes:t,onClassChange:i,onDelete:r}){return ge.jsxs("section",{children:[ge.jsx("h2",{children:"Selected box"}),o?ge.jsxs("div",{className:"selected",children:[ge.jsx(bS,{classes:t,value:o.classId,onChange:i}),ge.jsxs("dl",{children:[ge.jsx("dt",{children:"Source"}),ge.jsx("dd",{children:ZC(o)}),ge.jsx("dt",{children:"Confidence"}),ge.jsx("dd",{children:o.confidence!=null?o.confidence.toFixed(3):"—"}),ge.jsx("dt",{children:"Box (px)"}),ge.jsxs("dd",{className:"mono",children:[ro(o.x1),", ",ro(o.y1)," → ",ro(o.x2),", ",ro(o.y2)]}),ge.jsx("dt",{children:"Size"}),ge.jsxs("dd",{className:"mono",children:[ro(o.x2-o.x1)," × ",ro(o.y2-o.y1)]})]}),ge.jsx("button",{className:"danger",onClick:r,children:"Delete box (Del)"})]}):ge.jsx("p",{className:"hint",children:"Click a box to select it. Drag to move, drag the handles to resize."})]})}function _3({numClasses:o}){return ge.jsxs("section",{className:"keys",children:[ge.jsx("h2",{children:"Shortcuts"}),ge.jsxs("p",{children:[ge.jsx("kbd",{children:"V"})," select · ",ge.jsx("kbd",{children:"N"})," draw · ",ge.jsx("kbd",{children:"1"}),"–",ge.jsx("kbd",{children:Math.max(o,1)})," class · ",ge.jsx("kbd",{children:"Del"})," delete ·"," ",ge.jsx("kbd",{children:"⌘Z"})," undo · ",ge.jsx("kbd",{children:"⇧⌘Z"})," redo · ",ge.jsx("kbd",{children:"F"})," fit · ",ge.jsx("kbd",{children:"S"})," stain view · ",ge.jsx("kbd",{children:"E"})," edges · ",ge.jsx("kbd",{children:"M"})," ","heatmap · ",ge.jsx("kbd",{children:"H"})," hide low · ",ge.jsx("kbd",{children:"L"})," labels · scroll to zoom · drag empty space or hold ",ge.jsx("kbd",{children:"Space"})," to pan ·"," ",ge.jsx("kbd",{children:"↑"}),"/",ge.jsx("kbd",{children:"↓"})," previous/next image"]})]})}function Ax({accept:o,multiple:t=!1,onFiles:i,children:r,...l}){const f=ft.useRef(null),d=h=>{i(h.target.files),h.target.value=""};return ge.jsxs(ge.Fragment,{children:[ge.jsx("button",{...l,onClick:()=>f.current.click(),children:r}),ge.jsx("input",{ref:f,type:"file",accept:o,multiple:t,hidden:!0,onChange:d})]})}function x3({classes:o,mode:t,onModeChange:i,drawClass:r,onDrawClassChange:l,current:f,actions:d}){const h=f?.status==="ready";return ge.jsxs("header",{className:"toolbar",children:[ge.jsx("h1",{children:"MALIS"}),ge.jsx(Ax,{accept:"image/*",multiple:!0,onFiles:d.openImages,children:"Open images…"}),ge.jsx("span",{className:"sep"}),ge.jsxs("div",{className:"seg",children:[ge.jsx("button",{className:t==="select"?"on":"",onClick:()=>i("select"),title:"Select, move, resize (V)",children:"Select"}),ge.jsx("button",{className:t==="draw"?"on":"",onClick:()=>i("draw"),title:"Draw a new box (N)",children:"Draw box"})]}),ge.jsx(bS,{classes:o,value:r,onChange:l,title:`Class for new boxes (1–${o.length})`}),ge.jsx("span",{className:"sep"}),ge.jsx("button",{onClick:d.undo,disabled:!f?.past.length,title:"Undo (⌘Z)",children:"Undo"}),ge.jsx("button",{onClick:d.redo,disabled:!f?.future.length,title:"Redo (⇧⌘Z)",children:"Redo"}),ge.jsx("button",{onClick:d.fit,disabled:!f,title:"Fit image to window (F)",children:"Fit"}),ge.jsx("button",{onClick:d.rerunModel,disabled:!f||f.status==="predicting",title:"Replace boxes with fresh model predictions",children:"Re-run model"}),ge.jsx("span",{className:"grow"}),ge.jsx(Ax,{accept:".txt,.json",onFiles:m=>d.importLabels(m[0]),disabled:!f,title:"Load a YOLO .txt or JSON export onto this image",children:"Import labels…"}),ge.jsx("button",{className:"primary",onClick:()=>d.exportAs("txt"),disabled:!h,children:"Export YOLO TXT"}),ge.jsx("button",{className:"primary",onClick:()=>d.exportAs("json"),disabled:!h,children:"Export JSON"})]})}function S3(o){return new Promise((t,i)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>i(new Error("The browser could not open this image.")),r.src=o})}function Rx(o,t,i){const r=URL.createObjectURL(new Blob([t],{type:i})),l=document.createElement("a");l.href=r,l.download=o,l.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function AS(o,t,i){return[(o.x1+o.x2)/2/t,(o.y1+o.y2)/2/i,(o.x2-o.x1)/t,(o.y2-o.y1)/i]}function RS([o,t,i,r],l,f){return{x1:(o-i/2)*l,y1:(t-r/2)*f,x2:(o+i/2)*l,y2:(t+r/2)*f}}function M3(o){return o.boxes.map(t=>({id:wl(),classId:t.class_id,confidence:t.confidence,source:"model",edited:!1,x1:t.x1,y1:t.y1,x2:t.x2,y2:t.y2}))}function y3(o,t,i){const r=o.map(l=>{const f=$r(l,t,i),d=AS(f,t,i).map(h=>h.toFixed(6));return[f.classId,...d].join(" ")});return r.length?r.join(`
`)+`
`:""}function E3(o,t,i,r){const l=[];return o.split(/\r?\n/).forEach((f,d)=>{const h=f.trim();if(!h)return;const m=h.split(/\s+/);if(m.length<5)throw new Error(`Line ${d+1}: expected "class cx cy w h", got "${h}"`);const p=Number(m[0]),_=m.slice(1,5).map(Number);if(!Number.isInteger(p)||p<0||r!=null&&p>=r)throw new Error(`Line ${d+1}: unknown class "${m[0]}"`);if(_.some(E=>!Number.isFinite(E)))throw new Error(`Line ${d+1}: coordinates are not numbers`);const v=m.length>=6&&Number.isFinite(Number(m[5]))?Number(m[5]):null,S={id:wl(),classId:p,confidence:v,source:"file",edited:!1,...RS(_,t,i)};l.push($r(S,t,i))}),l}const Mc=o=>Math.round(o*100)/100,T3=o=>+o.toFixed(6);function b3({filename:o,width:t,height:i,classes:r,boxes:l}){return{format:"malaria-annotations/v1",filename:o,width:t,height:i,classes:r.map(f=>({id:f.id,name:f.name})),boxes:l.map(f=>{const d=$r(f,t,i);return{class_id:d.classId,class_name:r.find(h=>h.id===d.classId)?.name??String(d.classId),x1:Mc(d.x1),y1:Mc(d.y1),x2:Mc(d.x2),y2:Mc(d.y2),yolo:AS(d,t,i).map(T3),confidence:d.confidence??null,source:d.source,edited:!!d.edited}})}}function A3(o,t,i){if(!o||!Array.isArray(o.boxes))throw new Error("Not an annotation JSON file (no boxes list)");const r=t/(o.width||t),l=i/(o.height||i),f=o.boxes.map((d,h)=>{const m=Number(d.class_id);if(!Number.isInteger(m))throw new Error(`Box ${h+1}: missing class_id`);let p;if([d.x1,d.y1,d.x2,d.y2].every(Number.isFinite))[p]=YC([{x1:d.x1,y1:d.y1,x2:d.x2,y2:d.y2}],r,l);else if(Array.isArray(d.yolo)&&d.yolo.length===4)p=RS(d.yolo,t,i);else throw new Error(`Box ${h+1}: no coordinates`);const _={id:wl(),classId:m,confidence:Number.isFinite(d.confidence)?d.confidence:null,source:d.source||"file",edited:!!d.edited,...p};return $r(_,t,i)});return{filename:o.filename,width:o.width,height:o.height,boxes:f}}const Vp=o=>o.replace(/\.[^./\\]+$/,""),R3=o=>o.type.startsWith("image/")||/\.(jpe?g|png|bmp|tiff?|webp)$/i.test(o.name),C3=o=>/\.(txt|json)$/i.test(o.name);async function w3(o,t,i){const r=await o.text(),l=[];if(/\.json$/i.test(o.name)){const f=A3(JSON.parse(r),t.width,t.height);return f.filename&&f.filename!==t.name&&l.push(`Note: this JSON was made for ${f.filename}, not ${t.name}.`),f.width&&(f.width!==t.width||f.height!==t.height)&&l.push(`Note: JSON image size ${f.width}×${f.height} differs; boxes were rescaled.`),{boxes:f.boxes,warnings:l}}return Vp(o.name)!==Vp(t.name)&&l.push(`Note: ${o.name} does not match ${t.name} by name.`),{boxes:E3(r,t.width,t.height,i||void 0),warnings:l}}const CS=o=>`malaria-draft:${o.name}:${o.size}`;function yc(o,t){try{const i={savedAt:Date.now(),width:o.width,height:o.height,boxes:t};localStorage.setItem(CS(o),JSON.stringify(i))}catch{}}function D3(o){let t;try{t=JSON.parse(localStorage.getItem(CS(o))||"null")}catch{return null}return t&&Array.isArray(t.boxes)&&t.width===o.width&&t.height===o.height?{boxes:t.boxes.map(r=>({...r,id:wl()})),savedAt:new Date(t.savedAt)}:null}const wS=o=>new URL(`./model/${o}`,location.href).href,N3=wS("best.onnx"),DS=wS("model.json");let vl=null,U3=1;const kp=new Map;function L3(){return vl||(vl=new Worker(new URL(""+new URL("worker-DcHK5irw.js",import.meta.url).href,import.meta.url),{type:"module"}),vl.onmessage=({data:{id:o,result:t,error:i}})=>{const r=kp.get(o);kp.delete(o),i?r?.reject(new Error(i)):r?.resolve(t)},vl)}async function O3(){const o=await fetch(DS);if(!o.ok)throw new Error(`model.json: HTTP ${o.status}`);return(await o.json()).classes}async function P3(o){const t=await createImageBitmap(o),i=U3++;return new Promise((r,l)=>{kp.set(i,{resolve:r,reject:l}),L3().postMessage({id:i,bitmap:t,modelUrl:N3,metaUrl:DS},[t])})}const Qh=(o,t)=>[...o,t].slice(-200),Nc=o=>`${o.name}:${o.size}:${o.lastModified}`;function I3(o,t,i){return{key:Nc(o),name:o.name,size:o.size,file:o,url:t,img:i,width:i.naturalWidth,height:i.naturalHeight,boxes:[],past:[],future:[],status:"predicting",error:null,draftSavedAt:null,dirty:!1}}function z3({numClasses:o,notify:t}){const[i,r]=ft.useState([]),[l,f]=ft.useState(null),d=ft.useRef(new Set),h=i.find(x=>x.key===l)??null,m=(x,w)=>r(O=>O.map(U=>U.key===x?{...U,...typeof w=="function"?w(U):w}:U)),p=(x,w)=>{m(x.key,O=>({boxes:w,past:Qh(O.past,O.boxes),future:[],dirty:!0})),yc(x,w)},_=x=>h&&p(h,x),v=()=>{if(!h?.past.length)return;const x=h.past.at(-1);m(h.key,w=>({boxes:x,past:w.past.slice(0,-1),future:[w.boxes,...w.future]})),yc(h,x)},S=()=>{if(!h?.future.length)return;const x=h.future[0];m(h.key,w=>({boxes:x,past:Qh(w.past,w.boxes),future:w.future.slice(1)})),yc(h,x)};async function E(x,{asUndoStep:w=!1}={}){m(x.key,{status:"predicting",error:null});try{const O=M3(await P3(x.img));m(x.key,U=>({status:"ready",boxes:O,past:w?Qh(U.past,U.boxes):[],future:[],draftSavedAt:null})),yc(x,O)}catch(O){m(x.key,{status:"error",error:`Prediction failed: ${O.message}`})}}async function T(x,w=h){if(!(!x||!w))try{const{boxes:O,warnings:U}=await w3(x,w,o);U.forEach(z=>t(z,"warn")),p(w,O),t(`Loaded ${O.length} boxes from ${x.name}. Undo (⌘Z) to go back.`)}catch(O){t(`Could not read ${x.name}: ${O.message}`,"error")}}async function C(x,{labelFile:w=null}={}){const O=[];for(const z of x)!R3(z)||d.current.has(Nc(z))||(d.current.add(Nc(z)),O.push(z));w&&O.length===0&&T(w),w&&O.length>1&&t(`Drop one image at a time with ${w.name} to import it.`,"warn");const U=w&&O.length===1?O[0]:null;for(const z of O){const P=URL.createObjectURL(z);let y;try{y=await S3(P)}catch(H){URL.revokeObjectURL(P),d.current.delete(Nc(z)),t(`${z.name}: ${H.message}`,"error");continue}const N=I3(z,P,y),$=D3(N);$&&Object.assign(N,{boxes:$.boxes,status:"ready",draftSavedAt:$.savedAt}),z===U&&(N.status="ready"),r(H=>[...H,N]),z===U?(f(N.key),T(w,N)):(f(H=>H??N.key),N.status!=="ready"&&E(N))}}function M(x){const w=i.find(U=>U.key===x);w&&URL.revokeObjectURL(w.url),d.current.delete(x);const O=i.filter(U=>U.key!==x);r(O),l===x&&f(O[0]?.key??null)}return{images:i,current:h,currentKey:l,setCurrentKey:f,addFiles:C,removeImage:M,commit:_,undo:v,redo:S,runModel:E,importLabels:T}}const B3=5e3;function F3(){const[o,t]=ft.useState(null),i=ft.useCallback((r,l="info")=>{t({text:r,kind:l}),setTimeout(()=>t(f=>f?.text===r?null:f),B3)},[]);return[o,i]}const Cx={n:"drawMode",b:"drawMode",v:"selectMode",Escape:"cancel",e:"toggleEdges",s:"toggleStain",m:"toggleHeat",f:"fit",h:"toggleHideLow",l:"toggleLabels"};function H3(o){const t=ft.useRef(o);ft.useEffect(()=>{t.current=o}),ft.useEffect(()=>{const i=r=>{const l=t.current;if(!(!l.enabled||TS(r.target))){if(r.metaKey||r.ctrlKey){const f=r.key.toLowerCase();(f==="z"||f==="y")&&(r.preventDefault(),f==="z"&&!r.shiftKey?l.undo():l.redo());return}r.key==="Delete"||r.key==="Backspace"?l.hasSelection&&(r.preventDefault(),l.deleteSelected()):/^[1-9]$/.test(r.key)&&l.isClass(Number(r.key)-1)?l.pressClass(Number(r.key)-1):Cx[r.key]?l[Cx[r.key]]():(r.key==="ArrowDown"||r.key==="ArrowUp")&&r.target.type!=="range"&&l.stepImage(r.key==="ArrowDown"?1:-1)&&r.preventDefault()}};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[])}const G3=.25,V3=2;function k3(){const[o,t]=ft.useState([]),[i,r]=ft.useState(null),[l,f]=F3(),{images:d,current:h,currentKey:m,setCurrentKey:p,addFiles:_,removeImage:v,commit:S,undo:E,redo:T,runModel:C,importLabels:M}=z3({numClasses:o.length,notify:f}),[x,w]=ft.useState(null),[O,U]=ft.useState("select"),[z,P]=ft.useState(V3),[y,N]=ft.useState({}),[$,H]=ft.useState(!0),[Z,ie]=ft.useState(!0),[de,F]=ft.useState(bx),se=(be,Ye)=>F(ut=>({...ut,[be]:Ye})),[q,W]=ft.useState(!1),le=ft.useRef(null),k=ft.useMemo(()=>Object.fromEntries(o.map(be=>[be.id,be])),[o]);ft.useEffect(()=>{O3().then(be=>{t(be),N(Object.fromEntries(be.map(Ye=>[Ye.id,Ye.default_cutoff])))}).catch(be=>r(`Could not load the model (${be.message}). Export it with: python scripts/export_web_model.py`))},[]),ft.useEffect(()=>w(null),[m]);const j=ft.useCallback(be=>y[be]??G3,[y]),ue=ft.useCallback(be=>!$||!Fc(be)||be.confidence==null?!0:be.confidence>=j(be.classId),[$,j]),Ce=ft.useMemo(()=>h?.boxes.filter(ue)??[],[h,ue]),Fe=Ce.find(be=>be.id===x)??null,D=ft.useMemo(()=>{const be=Ye=>Ye.source==="model"&&(de.heatClass==="all"||Ye.classId===Number(de.heatClass));return(h?.boxes??[]).filter(be).map(Ye=>({x1:Ye.x1,y1:Ye.y1,x2:Ye.x2,y2:Ye.y2,weight:Ye.confidence??1}))},[h,de.heatClass]),X=ft.useMemo(()=>{const be=Object.fromEntries(o.map(Ye=>[Ye.id,{shown:0,total:0}]));for(const Ye of h?.boxes??[])be[Ye.classId]&&(be[Ye.classId].total++,ue(Ye)&&be[Ye.classId].shown++);return be},[h,o,ue]),pe=be=>{const Ye=$r({id:wl(),confidence:null,source:"user",edited:!1,...be},h.width,h.height);S([...h.boxes,Ye]),w(Ye.id)},ye=(be,Ye)=>{const ut=vt=>({...vt,...Ye,edited:vt.source==="model"||vt.edited});S(h.boxes.map(vt=>vt.id===be?ut(vt):vt))},Se=be=>{S(h.boxes.filter(Ye=>Ye.id!==be)),w(null)},Ie=(be,Ye)=>{const ut=h.boxes.find(vt=>vt.id===be);ut&&ut.classId!==Ye&&ye(be,{classId:Ye})},et=be=>{const Ye=`${Vp(h.name)}.${be}`;if(be==="txt")Rx(Ye,y3(Ce,h.width,h.height),"text/plain");else{const ut=b3({filename:h.name,width:h.width,height:h.height,classes:o,boxes:Ce});Rx(Ye,JSON.stringify(ut,null,2),"application/json")}f(`Saved ${Ye} (${Ce.length} boxes)`)},Te=be=>{w(null),M(be)},ke=be=>{be.preventDefault(),W(!1);const Ye=[...be.dataTransfer.files],ut=Ye.filter(C3);ut.length===1&&w(null),_(Ye,{labelFile:ut.length===1?ut[0]:null})};return H3({enabled:!!h,undo:E,redo:T,hasSelection:!!Fe,deleteSelected:()=>Se(Fe.id),isClass:be=>be in k,pressClass:be=>Fe?Ie(Fe.id,be):P(be),drawMode:()=>U("draw"),selectMode:()=>U("select"),cancel:()=>{U("select"),w(null)},toggleEdges:()=>se("edges",de.edges>0?0:d3),toggleStain:()=>se("mode",de.mode==="stain"?"color":"stain"),toggleHeat:()=>se("heat",de.heat>0?0:h3),fit:()=>le.current?.fit(),toggleHideLow:()=>H(be=>!be),toggleLabels:()=>ie(be=>!be),stepImage:be=>{const Ye=d[d.findIndex(ut=>ut.key===m)+be];return Ye&&p(Ye.key),!!Ye}}),ge.jsxs("div",{className:`app ${q?"drag-over":""}`,onDragOver:be=>{be.preventDefault(),W(!0)},onDragLeave:be=>be.currentTarget===be.target&&W(!1),onDrop:ke,children:[ge.jsx(x3,{classes:o,mode:O,onModeChange:U,drawClass:z,onDrawClassChange:P,current:h,actions:{openImages:_,undo:E,redo:T,fit:()=>le.current?.fit(),rerunModel:()=>C(h,{asUndoStep:!0}),importLabels:Te,exportAs:et}}),ge.jsx(g3,{images:d,currentKey:m,isVisible:ue,onSelect:p,onRemove:v}),ge.jsxs("main",{className:"stage",children:[ge.jsxs("div",{className:"banners",children:[i&&ge.jsx("div",{className:"banner error",children:i}),h?.error&&ge.jsx("div",{className:"banner error",children:h.error}),h?.draftSavedAt&&!h.dirty&&ge.jsxs("div",{className:"banner info",children:["Restored your saved edits from ",h.draftSavedAt.toLocaleString(),". Use “Re-run model” to start from fresh predictions."]}),l&&ge.jsx("div",{className:`banner ${l.kind}`,children:l.text})]}),h?.status==="predicting"&&ge.jsx("div",{className:"spinner",children:"Running model…"}),!h&&ge.jsxs("div",{className:"empty",children:[ge.jsx("p",{children:"Drop one or more thin-smear photos (JPG/PNG) anywhere, or click “Open images…”."}),ge.jsx("p",{className:"hint",children:"The Phase 1 model suggests boxes; you correct them and export YOLO TXT or JSON."})]}),ge.jsx(s3,{ref:le,image:h?.img??null,width:h?.width??0,height:h?.height??0,boxes:Ce,classById:k,selectedId:x,onSelect:w,mode:O,drawClass:z,onAddBox:pe,onUpdateBox:ye,showLabels:Z,display:de,heatBoxes:D})]}),ge.jsxs("aside",{className:"panel",children:[ge.jsx(u3,{classes:o,counts:X,cutoffFor:j,onCutoffChange:(be,Ye)=>N(ut=>({...ut,[be]:Ye})),hideLow:$,onHideLowChange:H,showLabels:Z,onShowLabelsChange:ie}),ge.jsx(p3,{display:de,classes:o,onChange:se,onReset:()=>F(bx)}),ge.jsx(v3,{box:Fe,classes:o,onClassChange:be=>Ie(Fe.id,be),onDelete:()=>Se(Fe.id)}),ge.jsx(l3,{boxes:Ce,classById:k,selectedId:x,onPick:be=>{w(be.id),le.current?.flyTo(be)}}),ge.jsx(_3,{numClasses:o.length})]}),ge.jsx("footer",{children:"AI predictions are suggestions for human review, not validated malaria diagnoses."})]})}_E.createRoot(document.getElementById("root")).render(ge.jsx(ft.StrictMode,{children:ge.jsx(k3,{})}));
