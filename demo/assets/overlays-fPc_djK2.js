import{q as ie,p as re,w as Pe,v as se,x as Se,y as ae,b as y,c as g,g as k,a as p,u as $,k as ce,e as M,f as de,z as R,h as fe,A as Ae}from"./light-DKVm3JJi.js";import{d as j,s as d,v as T,i as C,q as S,F as Z,o as ue,T as ve,u as Le,p as Te}from"./runtime-core.esm-bundler-zLWekKGG.js";import{m as le,d as Ie,r as P,c as ee}from"./reactivity.esm-bundler-CwTSkzQO.js";import{b as $e,d as Me,N as He,c as Ee,e as Ne,f as Fe,g as _e,h as Be,i as Ke}from"./Modal-BtJlbUX-.js";import{k as he}from"./keep-QHhArNQB.js";import{o as ne}from"./omit-DbnPTcif.js";import{c as te,S as De}from"./Scrollbar-DSzZ5VJp.js";import{f as qe,e as ge,g as Ve,h as We,n as Xe}from"./theme-CFaBscv9.js";import{c as Ue,d as Je,a as me,e as Ge,N as pe,E as be,W as xe,S as ye,I as Ce,b as Qe}from"./light-COPXbO7S.js";import{r as L}from"./render-CJt7H_Bb.js";import{T as Ye}from"./runtime-dom.esm-bundler-DJ39wY1-.js";import{k as Ze}from"./keysOf-HiGXOwLp.js";const en={abstract:Boolean,bordered:{type:Boolean,default:void 0},clsPrefix:String,locale:Object,dateLocale:Object,namespace:String,rtl:Array,tag:{type:String,default:"div"},hljs:Object,katex:Object,theme:Object,themeOverrides:Object,componentOptions:Object,icons:Object,breakpoints:Object,preflightStyleDisabled:Boolean,styleMountTarget:Object,inlineThemeDisabled:{type:Boolean,default:void 0},as:{type:String,validator:()=>(Pe("config-provider","`as` is deprecated, please use `tag` instead."),!0),default:void 0}},Tn=j({name:"ConfigProvider",alias:["App"],props:en,setup(n){const e=T(se,null),o=C(()=>{const{theme:i}=n;if(i===null)return;const m=e?.mergedThemeRef.value;return i===void 0?m:m===void 0?i:Object.assign({},m,i)}),t=C(()=>{const{themeOverrides:i}=n;if(i!==null){if(i===void 0)return e?.mergedThemeOverridesRef.value;{const m=e?.mergedThemeOverridesRef.value;return m===void 0?i:Se({},m,i)}}}),s=re(()=>{const{namespace:i}=n;return i===void 0?e?.mergedNamespaceRef.value:i}),f=re(()=>{const{bordered:i}=n;return i===void 0?e?.mergedBorderedRef.value:i}),h=C(()=>{const{icons:i}=n;return i===void 0?e?.mergedIconsRef.value:i}),u=C(()=>{const{componentOptions:i}=n;return i!==void 0?i:e?.mergedComponentPropsRef.value}),r=C(()=>{const{clsPrefix:i}=n;return i!==void 0?i:e?e.mergedClsPrefixRef.value:ie}),l=C(()=>{var i;const{rtl:m}=n;if(m===void 0)return e?.mergedRtlRef.value;const w={};for(const O of m)w[O.name]=le(O),(i=O.peers)===null||i===void 0||i.forEach(z=>{z.name in w||(w[z.name]=le(z))});return w}),a=C(()=>n.breakpoints||e?.mergedBreakpointsRef.value),v=n.inlineThemeDisabled||e?.inlineThemeDisabled,b=n.preflightStyleDisabled||e?.preflightStyleDisabled,x=n.styleMountTarget||e?.styleMountTarget,c=C(()=>{const{value:i}=o,{value:m}=t,w=m&&Object.keys(m).length!==0,O=i?.name;return O?w?`${O}-${ae(JSON.stringify(t.value))}`:O:w?ae(JSON.stringify(t.value)):""});return S(se,{mergedThemeHashRef:c,mergedBreakpointsRef:a,mergedRtlRef:l,mergedIconsRef:h,mergedComponentPropsRef:u,mergedBorderedRef:f,mergedNamespaceRef:s,mergedClsPrefixRef:r,mergedLocaleRef:C(()=>{const{locale:i}=n;if(i!==null)return i===void 0?e?.mergedLocaleRef.value:i}),mergedDateLocaleRef:C(()=>{const{dateLocale:i}=n;if(i!==null)return i===void 0?e?.mergedDateLocaleRef.value:i}),mergedHljsRef:C(()=>{const{hljs:i}=n;return i===void 0?e?.mergedHljsRef.value:i}),mergedKatexRef:C(()=>{const{katex:i}=n;return i===void 0?e?.mergedKatexRef.value:i}),mergedThemeRef:o,mergedThemeOverridesRef:t,inlineThemeDisabled:v||!1,preflightStyleDisabled:b||!1,styleMountTarget:x}),{mergedClsPrefix:r,mergedBordered:f,mergedNamespace:s,mergedTheme:o,mergedThemeOverrides:t}},render(){var n,e,o,t;return this.abstract?(t=(o=this.$slots).default)===null||t===void 0?void 0:t.call(o):d(this.as||this.tag,{class:`${this.mergedClsPrefix||ie}-config-provider`},(e=(n=this.$slots).default)===null||e===void 0?void 0:e.call(n))}}),nn=Object.assign(Object.assign({},Ee),{onAfterEnter:Function,onAfterLeave:Function,transformOrigin:String,blockScroll:{type:Boolean,default:!0},closeOnEsc:{type:Boolean,default:!0},onEsc:Function,autoFocus:{type:Boolean,default:!0},internalStyle:[String,Object],maskClosable:{type:Boolean,default:!0},zIndex:Number,onPositiveClick:Function,onNegativeClick:Function,onClose:Function,onMaskClick:Function,draggable:[Boolean,Object]}),tn=j({name:"DialogEnvironment",props:Object.assign(Object.assign({},nn),{internalKey:{type:String,required:!0},to:[String,Object],onInternalAfterLeave:{type:Function,required:!0}}),setup(n){const e=P(!0);function o(){const{onInternalAfterLeave:a,internalKey:v,onAfterLeave:b}=n;a&&a(v),b&&b()}function t(a){const{onPositiveClick:v}=n;v?Promise.resolve(v(a)).then(b=>{b!==!1&&r()}):r()}function s(a){const{onNegativeClick:v}=n;v?Promise.resolve(v(a)).then(b=>{b!==!1&&r()}):r()}function f(){const{onClose:a}=n;a?Promise.resolve(a()).then(v=>{v!==!1&&r()}):r()}function h(a){const{onMaskClick:v,maskClosable:b}=n;v&&(v(a),b&&r())}function u(){const{onEsc:a}=n;a&&a()}function r(){e.value=!1}function l(a){e.value=a}return{show:e,hide:r,handleUpdateShow:l,handleAfterLeave:o,handleCloseClick:f,handleNegativeClick:s,handlePositiveClick:t,handleMaskClick:h,handleEsc:u}},render(){const{handlePositiveClick:n,handleUpdateShow:e,handleNegativeClick:o,handleCloseClick:t,handleAfterLeave:s,handleMaskClick:f,handleEsc:h,to:u,zIndex:r,maskClosable:l,show:a}=this;return d(He,{show:a,onUpdateShow:e,onMaskClick:f,onEsc:h,to:u,zIndex:r,maskClosable:l,onAfterEnter:this.onAfterEnter,onAfterLeave:s,closeOnEsc:this.closeOnEsc,blockScroll:this.blockScroll,autoFocus:this.autoFocus,transformOrigin:this.transformOrigin,draggable:this.draggable,internalAppear:!0,internalDialog:!0},{default:({draggableClass:v})=>d($e,Object.assign({},he(this.$props,Me),{titleClass:Ie([this.titleClass,v]),style:this.internalStyle,onClose:t,onNegativeClick:o,onPositiveClick:n}))})}}),on={injectionKey:String,to:[String,Object]},In=j({name:"DialogProvider",props:on,setup(){const n=P([]),e={};function o(u={}){const r=te(),l=ee(Object.assign(Object.assign({},u),{key:r,destroy:()=>{var a;(a=e[`n-dialog-${r}`])===null||a===void 0||a.hide()}}));return n.value.push(l),l}const t=["info","success","warning","error"].map(u=>r=>o(Object.assign(Object.assign({},r),{type:u})));function s(u){const{value:r}=n;r.splice(r.findIndex(l=>l.key===u),1)}function f(){Object.values(e).forEach(u=>{u?.hide()})}const h={create:o,destroyAll:f,info:t[0],success:t[1],warning:t[2],error:t[3]};return S(Be,h),S(_e,{clickedRef:Fe(64),clickedPositionRef:Ne()}),S(Ke,n),Object.assign(Object.assign({},h),{dialogList:n,dialogInstRefs:e,handleAfterLeave:s})},render(){var n,e;return d(Z,null,[this.dialogList.map(o=>d(tn,ne(o,["destroy","style"],{internalStyle:o.style,to:this.to,ref:t=>{t===null?delete this.dialogInstRefs[`n-dialog-${o.key}`]:this.dialogInstRefs[`n-dialog-${o.key}`]=t},internalKey:o.key,onInternalAfterLeave:this.handleAfterLeave}))),(e=(n=this.$slots).default)===null||e===void 0?void 0:e.call(n)])}}),we={icon:Function,type:{type:String,default:"info"},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,spinProps:Object,onClose:Function,onMouseenter:Function,onMouseleave:Function},rn=y([g("message-wrapper",`
 margin: var(--n-margin);
 z-index: 0;
 transform-origin: top center;
 display: flex;
 `,[qe({overflow:"visible",originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.85)"}})]),g("message",`
 box-sizing: border-box;
 display: flex;
 align-items: center;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier),
 margin-bottom .3s var(--n-bezier);
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 border: var(--n-border);
 flex-wrap: nowrap;
 overflow: hidden;
 max-width: var(--n-max-width);
 color: var(--n-text-color);
 background-color: var(--n-color);
 box-shadow: var(--n-box-shadow);
 `,[k("content",`
 display: inline-block;
 line-height: var(--n-line-height);
 font-size: var(--n-font-size);
 `),k("icon",`
 position: relative;
 margin: var(--n-icon-margin);
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 flex-shrink: 0;
 `,[["default","info","success","warning","error","loading"].map(n=>p(`${n}-type`,[y("> *",`
 color: var(--n-icon-color-${n});
 transition: color .3s var(--n-bezier);
 `)])),y("> *",`
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `,[Ue()])]),k("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 flex-shrink: 0;
 `,[y("&:hover",`
 color: var(--n-close-icon-color-hover);
 `),y("&:active",`
 color: var(--n-close-icon-color-pressed);
 `)])]),g("message-container",`
 z-index: 6000;
 position: fixed;
 height: 0;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: center;
 `,[p("top",`
 top: 12px;
 left: 0;
 right: 0;
 `),p("top-left",`
 top: 12px;
 left: 12px;
 right: 0;
 align-items: flex-start;
 `),p("top-right",`
 top: 12px;
 left: 0;
 right: 12px;
 align-items: flex-end;
 `),p("bottom",`
 bottom: 4px;
 left: 0;
 right: 0;
 justify-content: flex-end;
 `),p("bottom-left",`
 bottom: 4px;
 left: 12px;
 right: 0;
 justify-content: flex-end;
 align-items: flex-start;
 `),p("bottom-right",`
 bottom: 4px;
 left: 0;
 right: 12px;
 justify-content: flex-end;
 align-items: flex-end;
 `)])]),sn={info:()=>d(Ce,null),success:()=>d(ye,null),warning:()=>d(xe,null),error:()=>d(be,null),default:()=>null},an=j({name:"Message",props:Object.assign(Object.assign({},we),{render:Function}),setup(n){const{inlineThemeDisabled:e,mergedRtlRef:o}=$(n),{props:t,mergedClsPrefixRef:s}=T(ge),f=ce("Message",o,s),h=M("Message","-message",rn,Ve,t,s),u=C(()=>{const{type:l}=n,{common:{cubicBezierEaseInOut:a},self:{padding:v,margin:b,maxWidth:x,iconMargin:c,closeMargin:i,closeSize:m,iconSize:w,fontSize:O,lineHeight:z,borderRadius:A,border:E,iconColorInfo:N,iconColorSuccess:F,iconColorWarning:_,iconColorError:B,iconColorLoading:K,closeIconSize:D,closeBorderRadius:q,[R("textColor",l)]:V,[R("boxShadow",l)]:W,[R("color",l)]:X,[R("closeColorHover",l)]:U,[R("closeColorPressed",l)]:J,[R("closeIconColor",l)]:G,[R("closeIconColorPressed",l)]:Q,[R("closeIconColorHover",l)]:Y}}=h.value;return{"--n-bezier":a,"--n-margin":b,"--n-padding":v,"--n-max-width":x,"--n-font-size":O,"--n-icon-margin":c,"--n-icon-size":w,"--n-close-icon-size":D,"--n-close-border-radius":q,"--n-close-size":m,"--n-close-margin":i,"--n-text-color":V,"--n-color":X,"--n-box-shadow":W,"--n-icon-color-info":N,"--n-icon-color-success":F,"--n-icon-color-warning":_,"--n-icon-color-error":B,"--n-icon-color-loading":K,"--n-close-color-hover":U,"--n-close-color-pressed":J,"--n-close-icon-color":G,"--n-close-icon-color-pressed":Q,"--n-close-icon-color-hover":Y,"--n-line-height":z,"--n-border-radius":A,"--n-border":E}}),r=e?de("message",C(()=>n.type[0]),u,{}):void 0;return{mergedClsPrefix:s,rtlEnabled:f,messageProviderProps:t,handleClose(){var l;(l=n.onClose)===null||l===void 0||l.call(n)},cssVars:e?void 0:u,themeClass:r?.themeClass,onRender:r?.onRender,placement:t.placement}},render(){const{render:n,type:e,closable:o,content:t,mergedClsPrefix:s,cssVars:f,themeClass:h,onRender:u,icon:r,handleClose:l,showIcon:a}=this;u?.();let v;return d("div",{class:[`${s}-message-wrapper`,h],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith("top")?"flex-start":"flex-end"},f]},n?n(this.$props):d("div",{class:[`${s}-message ${s}-message--${e}-type`,this.rtlEnabled&&`${s}-message--rtl`]},(v=ln(r,e,s,this.spinProps))&&a?d("div",{class:`${s}-message__icon ${s}-message__icon--${e}-type`},d(Je,null,{default:()=>v})):null,d("div",{class:`${s}-message__content`},L(t)),o?d(me,{clsPrefix:s,class:`${s}-message__close`,onClick:l,absolute:!0}):null))}});function ln(n,e,o,t){if(typeof n=="function")return n();{const s=e==="loading"?d(Ge,Object.assign({clsPrefix:o,strokeWidth:24,scale:.85},t)):sn[e]();return s?d(pe,{clsPrefix:o,key:e},{default:()=>s}):null}}const cn=j({name:"MessageEnvironment",props:Object.assign(Object.assign({},we),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(n){let e=null;const o=P(!0);ue(()=>{t()});function t(){const{duration:a}=n;a&&(e=window.setTimeout(h,a))}function s(a){a.currentTarget===a.target&&e!==null&&(window.clearTimeout(e),e=null)}function f(a){a.currentTarget===a.target&&t()}function h(){const{onHide:a}=n;o.value=!1,e&&(window.clearTimeout(e),e=null),a&&a()}function u(){const{onClose:a}=n;a&&a(),h()}function r(){const{onAfterLeave:a,onInternalAfterLeave:v,onAfterHide:b,internalKey:x}=n;a&&a(),v&&v(x),b&&b()}function l(){h()}return{show:o,hide:h,handleClose:u,handleAfterLeave:r,handleMouseleave:f,handleMouseenter:s,deactivate:l}},render(){return d(Qe,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?d(an,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,spinProps:this.spinProps,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}}),dn=Object.assign(Object.assign({},M.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:"top"},closable:Boolean,containerClass:String,containerStyle:[String,Object]}),$n=j({name:"MessageProvider",props:dn,setup(n){const{mergedClsPrefixRef:e}=$(n),o=P([]),t=P({}),s={create(r,l){return f(r,Object.assign({type:"default"},l))},info(r,l){return f(r,Object.assign(Object.assign({},l),{type:"info"}))},success(r,l){return f(r,Object.assign(Object.assign({},l),{type:"success"}))},warning(r,l){return f(r,Object.assign(Object.assign({},l),{type:"warning"}))},error(r,l){return f(r,Object.assign(Object.assign({},l),{type:"error"}))},loading(r,l){return f(r,Object.assign(Object.assign({},l),{type:"loading"}))},destroyAll:u};S(ge,{props:n,mergedClsPrefixRef:e}),S(We,s);function f(r,l){const a=te(),v=ee(Object.assign(Object.assign({},l),{content:r,key:a,destroy:()=>{var x;(x=t.value[a])===null||x===void 0||x.hide()}})),{max:b}=n;return b&&o.value.length>=b&&o.value.shift(),o.value.push(v),v}function h(r){o.value.splice(o.value.findIndex(l=>l.key===r),1),delete t.value[r]}function u(){Object.values(t.value).forEach(r=>{r.hide()})}return Object.assign({mergedClsPrefix:e,messageRefs:t,messageList:o,handleAfterLeave:h},s)},render(){var n,e,o;return d(Z,null,(e=(n=this.$slots).default)===null||e===void 0?void 0:e.call(n),this.messageList.length?d(ve,{to:(o=this.to)!==null&&o!==void 0?o:"body"},d("div",{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`,this.containerClass],key:"message-container",style:this.containerStyle},this.messageList.map(t=>d(cn,Object.assign({ref:s=>{s&&(this.messageRefs[t.key]=s)},internalKey:t.key,onInternalAfterLeave:this.handleAfterLeave},ne(t,["destroy"],void 0),{duration:t.duration===void 0?this.duration:t.duration,keepAliveOnHover:t.keepAliveOnHover===void 0?this.keepAliveOnHover:t.keepAliveOnHover,closable:t.closable===void 0?this.closable:t.closable}))))):null)}}),H=fe("n-notification-provider"),fn=j({name:"NotificationContainer",props:{scrollable:{type:Boolean,required:!0},placement:{type:String,required:!0}},setup(){const{mergedThemeRef:n,mergedClsPrefixRef:e,wipTransitionCountRef:o}=T(H),t=P(null);return Le(()=>{var s,f;o.value>0?(s=t?.value)===null||s===void 0||s.classList.add("transitioning"):(f=t?.value)===null||f===void 0||f.classList.remove("transitioning")}),{selfRef:t,mergedTheme:n,mergedClsPrefix:e,transitioning:o}},render(){const{$slots:n,scrollable:e,mergedClsPrefix:o,mergedTheme:t,placement:s}=this;return d("div",{ref:"selfRef",class:[`${o}-notification-container`,e&&`${o}-notification-container--scrollable`,`${o}-notification-container--${s}`]},e?d(De,{theme:t.peers.Scrollbar,themeOverrides:t.peerOverrides.Scrollbar,contentStyle:{overflow:"hidden"}},n):n)}}),un={info:()=>d(Ce,null),success:()=>d(ye,null),warning:()=>d(xe,null),error:()=>d(be,null),default:()=>null},oe={closable:{type:Boolean,default:!0},type:{type:String,default:"default"},avatar:Function,title:[String,Function],description:[String,Function],content:[String,Function],meta:[String,Function],action:[String,Function],onClose:{type:Function,required:!0},keepAliveOnHover:Boolean,onMouseenter:Function,onMouseleave:Function},vn=Ze(oe),hn=j({name:"Notification",props:oe,setup(n){const{mergedClsPrefixRef:e,mergedThemeRef:o,props:t}=T(H),{inlineThemeDisabled:s,mergedRtlRef:f}=$(),h=ce("Notification",f,e),u=C(()=>{const{type:l}=n,{self:{color:a,textColor:v,closeIconColor:b,closeIconColorHover:x,closeIconColorPressed:c,headerTextColor:i,descriptionTextColor:m,actionTextColor:w,borderRadius:O,headerFontWeight:z,boxShadow:A,lineHeight:E,fontSize:N,closeMargin:F,closeSize:_,width:B,padding:K,closeIconSize:D,closeBorderRadius:q,closeColorHover:V,closeColorPressed:W,titleFontSize:X,metaFontSize:U,descriptionFontSize:J,[R("iconColor",l)]:G},common:{cubicBezierEaseOut:Q,cubicBezierEaseIn:Y,cubicBezierEaseInOut:Oe}}=o.value,{left:ke,right:ze,top:je,bottom:Re}=Ae(K);return{"--n-color":a,"--n-font-size":N,"--n-text-color":v,"--n-description-text-color":m,"--n-action-text-color":w,"--n-title-text-color":i,"--n-title-font-weight":z,"--n-bezier":Oe,"--n-bezier-ease-out":Q,"--n-bezier-ease-in":Y,"--n-border-radius":O,"--n-box-shadow":A,"--n-close-border-radius":q,"--n-close-color-hover":V,"--n-close-color-pressed":W,"--n-close-icon-color":b,"--n-close-icon-color-hover":x,"--n-close-icon-color-pressed":c,"--n-line-height":E,"--n-icon-color":G,"--n-close-margin":F,"--n-close-size":_,"--n-close-icon-size":D,"--n-width":B,"--n-padding-left":ke,"--n-padding-right":ze,"--n-padding-top":je,"--n-padding-bottom":Re,"--n-title-font-size":X,"--n-meta-font-size":U,"--n-description-font-size":J}}),r=s?de("notification",C(()=>n.type[0]),u,t):void 0;return{mergedClsPrefix:e,showAvatar:C(()=>n.avatar||n.type!=="default"),handleCloseClick(){n.onClose()},rtlEnabled:h,cssVars:s?void 0:u,themeClass:r?.themeClass,onRender:r?.onRender}},render(){var n;const{mergedClsPrefix:e}=this;return(n=this.onRender)===null||n===void 0||n.call(this),d("div",{class:[`${e}-notification-wrapper`,this.themeClass],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:this.cssVars},d("div",{class:[`${e}-notification`,this.rtlEnabled&&`${e}-notification--rtl`,this.themeClass,{[`${e}-notification--closable`]:this.closable,[`${e}-notification--show-avatar`]:this.showAvatar}],style:this.cssVars},this.showAvatar?d("div",{class:`${e}-notification__avatar`},this.avatar?L(this.avatar):this.type!=="default"?d(pe,{clsPrefix:e},{default:()=>un[this.type]()}):null):null,this.closable?d(me,{clsPrefix:e,class:`${e}-notification__close`,onClick:this.handleCloseClick}):null,d("div",{ref:"bodyRef",class:`${e}-notification-main`},this.title?d("div",{class:`${e}-notification-main__header`},L(this.title)):null,this.description?d("div",{class:`${e}-notification-main__description`},L(this.description)):null,this.content?d("pre",{class:`${e}-notification-main__content`},L(this.content)):null,this.meta||this.action?d("div",{class:`${e}-notification-main-footer`},this.meta?d("div",{class:`${e}-notification-main-footer__meta`},L(this.meta)):null,this.action?d("div",{class:`${e}-notification-main-footer__action`},L(this.action)):null):null)))}}),gn=Object.assign(Object.assign({},oe),{duration:Number,onClose:Function,onLeave:Function,onAfterEnter:Function,onAfterLeave:Function,onHide:Function,onAfterShow:Function,onAfterHide:Function}),mn=j({name:"NotificationEnvironment",props:Object.assign(Object.assign({},gn),{internalKey:{type:String,required:!0},onInternalAfterLeave:{type:Function,required:!0}}),setup(n){const{wipTransitionCountRef:e}=T(H),o=P(!0);let t=null;function s(){o.value=!1,t&&window.clearTimeout(t)}function f(c){e.value++,Te(()=>{c.style.height=`${c.offsetHeight}px`,c.style.maxHeight="0",c.style.transition="none",c.offsetHeight,c.style.transition="",c.style.maxHeight=c.style.height})}function h(c){e.value--,c.style.height="",c.style.maxHeight="";const{onAfterEnter:i,onAfterShow:m}=n;i&&i(),m&&m()}function u(c){e.value++,c.style.maxHeight=`${c.offsetHeight}px`,c.style.height=`${c.offsetHeight}px`,c.offsetHeight}function r(c){const{onHide:i}=n;i&&i(),c.style.maxHeight="0",c.offsetHeight}function l(){e.value--;const{onAfterLeave:c,onInternalAfterLeave:i,onAfterHide:m,internalKey:w}=n;c&&c(),i(w),m&&m()}function a(){const{duration:c}=n;c&&(t=window.setTimeout(s,c))}function v(c){c.currentTarget===c.target&&t!==null&&(window.clearTimeout(t),t=null)}function b(c){c.currentTarget===c.target&&a()}function x(){const{onClose:c}=n;c?Promise.resolve(c()).then(i=>{i!==!1&&s()}):s()}return ue(()=>{n.duration&&(t=window.setTimeout(s,n.duration))}),{show:o,hide:s,handleClose:x,handleAfterLeave:l,handleLeave:r,handleBeforeLeave:u,handleAfterEnter:h,handleBeforeEnter:f,handleMouseenter:v,handleMouseleave:b}},render(){return d(Ye,{name:"notification-transition",appear:!0,onBeforeEnter:this.handleBeforeEnter,onAfterEnter:this.handleAfterEnter,onBeforeLeave:this.handleBeforeLeave,onLeave:this.handleLeave,onAfterLeave:this.handleAfterLeave},{default:()=>this.show?d(hn,Object.assign({},he(this.$props,vn),{onClose:this.handleClose,onMouseenter:this.duration&&this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.duration&&this.keepAliveOnHover?this.handleMouseleave:void 0})):null})}}),pn=y([g("notification-container",`
 z-index: 4000;
 position: fixed;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: flex-end;
 `,[y(">",[g("scrollbar",`
 width: initial;
 overflow: visible;
 height: -moz-fit-content !important;
 height: fit-content !important;
 max-height: 100vh !important;
 `,[y(">",[g("scrollbar-container",`
 height: -moz-fit-content !important;
 height: fit-content !important;
 max-height: 100vh !important;
 `,[g("scrollbar-content",`
 padding-top: 12px;
 padding-bottom: 33px;
 `)])])])]),p("top, top-right, top-left",`
 top: 12px;
 `,[y("&.transitioning >",[g("scrollbar",[y(">",[g("scrollbar-container",`
 min-height: 100vh !important;
 `)])])])]),p("bottom, bottom-right, bottom-left",`
 bottom: 12px;
 `,[y(">",[g("scrollbar",[y(">",[g("scrollbar-container",[g("scrollbar-content",`
 padding-bottom: 12px;
 `)])])])]),g("notification-wrapper",`
 display: flex;
 align-items: flex-end;
 margin-bottom: 0;
 margin-top: 12px;
 `)]),p("top, bottom",`
 left: 50%;
 transform: translateX(-50%);
 `,[g("notification-wrapper",[y("&.notification-transition-enter-from, &.notification-transition-leave-to",`
 transform: scale(0.85);
 `),y("&.notification-transition-leave-from, &.notification-transition-enter-to",`
 transform: scale(1);
 `)])]),p("top",[g("notification-wrapper",`
 transform-origin: top center;
 `)]),p("bottom",[g("notification-wrapper",`
 transform-origin: bottom center;
 `)]),p("top-right, bottom-right",[g("notification",`
 margin-left: 28px;
 margin-right: 16px;
 `)]),p("top-left, bottom-left",[g("notification",`
 margin-left: 16px;
 margin-right: 28px;
 `)]),p("top-right",`
 right: 0;
 `,[I("top-right")]),p("top-left",`
 left: 0;
 `,[I("top-left")]),p("bottom-right",`
 right: 0;
 `,[I("bottom-right")]),p("bottom-left",`
 left: 0;
 `,[I("bottom-left")]),p("scrollable",[p("top-right",`
 top: 0;
 `),p("top-left",`
 top: 0;
 `),p("bottom-right",`
 bottom: 0;
 `),p("bottom-left",`
 bottom: 0;
 `)]),g("notification-wrapper",`
 margin-bottom: 12px;
 `,[y("&.notification-transition-enter-from, &.notification-transition-leave-to",`
 opacity: 0;
 margin-top: 0 !important;
 margin-bottom: 0 !important;
 `),y("&.notification-transition-leave-from, &.notification-transition-enter-to",`
 opacity: 1;
 `),y("&.notification-transition-leave-active",`
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier-ease-in),
 max-height .3s var(--n-bezier),
 margin-top .3s linear,
 margin-bottom .3s linear,
 box-shadow .3s var(--n-bezier);
 `),y("&.notification-transition-enter-active",`
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier-ease-out),
 max-height .3s var(--n-bezier),
 margin-top .3s linear,
 margin-bottom .3s linear,
 box-shadow .3s var(--n-bezier);
 `)]),g("notification",`
 background-color: var(--n-color);
 color: var(--n-text-color);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 font-family: inherit;
 font-size: var(--n-font-size);
 font-weight: 400;
 position: relative;
 display: flex;
 overflow: hidden;
 flex-shrink: 0;
 padding-left: var(--n-padding-left);
 padding-right: var(--n-padding-right);
 width: var(--n-width);
 max-width: calc(100vw - 16px - 16px);
 border-radius: var(--n-border-radius);
 box-shadow: var(--n-box-shadow);
 box-sizing: border-box;
 opacity: 1;
 `,[k("avatar",[g("icon",`
 color: var(--n-icon-color);
 `),g("base-icon",`
 color: var(--n-icon-color);
 `)]),p("show-avatar",[g("notification-main",`
 margin-left: 40px;
 width: calc(100% - 40px); 
 `)]),p("closable",[g("notification-main",[y("> *:first-child",`
 padding-right: 20px;
 `)]),k("close",`
 position: absolute;
 top: 0;
 right: 0;
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),k("avatar",`
 position: absolute;
 top: var(--n-padding-top);
 left: var(--n-padding-left);
 width: 28px;
 height: 28px;
 font-size: 28px;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[g("icon","transition: color .3s var(--n-bezier);")]),g("notification-main",`
 padding-top: var(--n-padding-top);
 padding-bottom: var(--n-padding-bottom);
 box-sizing: border-box;
 display: flex;
 flex-direction: column;
 margin-left: 8px;
 width: calc(100% - 8px);
 `,[g("notification-main-footer",`
 display: flex;
 align-items: center;
 justify-content: space-between;
 margin-top: 12px;
 `,[k("meta",`
 font-size: var(--n-meta-font-size);
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-description-text-color);
 `),k("action",`
 cursor: pointer;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-action-text-color);
 `)]),k("header",`
 font-weight: var(--n-title-font-weight);
 font-size: var(--n-title-font-size);
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-title-text-color);
 `),k("description",`
 margin-top: 8px;
 font-size: var(--n-description-font-size);
 white-space: pre-wrap;
 word-wrap: break-word;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-description-text-color);
 `),k("content",`
 line-height: var(--n-line-height);
 margin: 12px 0 0 0;
 font-family: inherit;
 white-space: pre-wrap;
 word-wrap: break-word;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-text-color);
 `,[y("&:first-child","margin: 0;")])])])])]);function I(n){const o=n.split("-")[1]==="left"?"calc(-100%)":"calc(100%)";return g("notification-wrapper",[y("&.notification-transition-enter-from, &.notification-transition-leave-to",`
 transform: translate(${o}, 0);
 `),y("&.notification-transition-leave-from, &.notification-transition-enter-to",`
 transform: translate(0, 0);
 `)])}const bn=fe("n-notification-api"),xn=Object.assign(Object.assign({},M.props),{containerClass:String,containerStyle:[String,Object],to:[String,Object],scrollable:{type:Boolean,default:!0},max:Number,placement:{type:String,default:"top-right"},keepAliveOnHover:Boolean}),Mn=j({name:"NotificationProvider",props:xn,setup(n){const{mergedClsPrefixRef:e}=$(n),o=P([]),t={},s=new Set;function f(x){const c=te(),i=()=>{s.add(c),t[c]&&t[c].hide()},m=ee(Object.assign(Object.assign({},x),{key:c,destroy:i,hide:i,deactivate:i})),{max:w}=n;if(w&&o.value.length-s.size>=w){let O=!1,z=0;for(const A of o.value){if(!s.has(A.key)){t[A.key]&&(A.destroy(),O=!0);break}z++}O||o.value.splice(z,1)}return o.value.push(m),m}const h=["info","success","warning","error"].map(x=>c=>f(Object.assign(Object.assign({},c),{type:x})));function u(x){s.delete(x),o.value.splice(o.value.findIndex(c=>c.key===x),1)}const r=M("Notification","-notification",pn,Xe,n,e),l={create:f,info:h[0],success:h[1],warning:h[2],error:h[3],open:v,destroyAll:b},a=P(0);S(bn,l),S(H,{props:n,mergedClsPrefixRef:e,mergedThemeRef:r,wipTransitionCountRef:a});function v(x){return f(x)}function b(){Object.values(o.value).forEach(x=>{x.hide()})}return Object.assign({mergedClsPrefix:e,notificationList:o,notificationRefs:t,handleAfterLeave:u},l)},render(){var n,e,o;const{placement:t}=this;return d(Z,null,(e=(n=this.$slots).default)===null||e===void 0?void 0:e.call(n),this.notificationList.length?d(ve,{to:(o=this.to)!==null&&o!==void 0?o:"body"},d(fn,{class:this.containerClass,style:this.containerStyle,scrollable:this.scrollable&&t!=="top"&&t!=="bottom",placement:t},{default:()=>this.notificationList.map(s=>d(mn,Object.assign({ref:f=>{const h=s.key;f===null?delete this.notificationRefs[h]:this.notificationRefs[h]=f}},ne(s,["destroy","hide","deactivate"]),{internalKey:s.key,onInternalAfterLeave:this.handleAfterLeave,keepAliveOnHover:s.keepAliveOnHover===void 0?this.keepAliveOnHover:s.keepAliveOnHover})))})):null)}});export{Mn as N,$n as a,In as b,Tn as c};
