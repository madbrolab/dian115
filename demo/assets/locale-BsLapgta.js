import{b as p,l as de,c as b,a as x,g as C,d as Y,o as _,B as L,r as F,C as ue,u as W,e as E,k as q,f as j,A as me,z as k,D as fe,w as he,t as pe}from"./light-DKVm3JJi.js";import{i as ge,f as be,j as ve,h as ye}from"./theme-CFaBscv9.js";import{g as xe,u as Ce,b as G,a as we,N as $e,E as Se,W as ke,I as ze,S as Ie,f as U,h as Re,j as _e}from"./light-COPXbO7S.js";import{d as M,w as X,s as i,i as $,p as D,t as Z,o as K,v as Le,a as Ne}from"./runtime-core.esm-bundler-zLWekKGG.js";import{r as w,a as B}from"./reactivity.esm-bundler-CwTSkzQO.js";import{b as Ee,T as Me}from"./runtime-dom.esm-bundler-DJ39wY1-.js";import{f as Pe}from"./format-length-B-p6aW7q.js";import{c as S}from"./film-CJOhPVFc.js";import{getActivePinia as Te}from"./pinia-BqZRphb0.js";import{u as Ae,D as Be}from"./locale-Cybh8jsR.js";function Oe(e){switch(typeof e){case"string":return e||void 0;case"number":return String(e);default:return}}const V=M({name:"SlotMachineNumber",props:{clsPrefix:{type:String,required:!0},value:{type:[Number,String],required:!0},oldOriginalNumber:{type:Number,default:void 0},newOriginalNumber:{type:Number,default:void 0}},setup(e){const o=w(null),n=w(e.value),s=w(e.value),r=w("up"),t=w(!1),u=$(()=>t.value?`${e.clsPrefix}-base-slot-machine-current-number--${r.value}-scroll`:null),d=$(()=>t.value?`${e.clsPrefix}-base-slot-machine-old-number--${r.value}-scroll`:null);X(B(e,"value"),(a,f)=>{n.value=f,s.value=a,D(l)});function l(){const a=e.newOriginalNumber,f=e.oldOriginalNumber;f===void 0||a===void 0||(a>f?m("up"):f>a&&m("down"))}function m(a){r.value=a,t.value=!1,D(()=>{var f;(f=o.value)===null||f===void 0||f.offsetWidth,t.value=!0})}return()=>{const{clsPrefix:a}=e;return i("span",{ref:o,class:`${a}-base-slot-machine-number`},n.value!==null?i("span",{class:[`${a}-base-slot-machine-old-number ${a}-base-slot-machine-old-number--top`,d.value]},n.value):null,i("span",{class:[`${a}-base-slot-machine-current-number`,u.value]},i("span",{ref:"numberWrapper",class:[`${a}-base-slot-machine-current-number__inner`,typeof e.value!="number"&&`${a}-base-slot-machine-current-number__inner--not-number`]},s.value)),n.value!==null?i("span",{class:[`${a}-base-slot-machine-old-number ${a}-base-slot-machine-old-number--bottom`,d.value]},n.value):null)}}}),{cubicBezierEaseOut:N}=de;function We({duration:e=".2s"}={}){return[p("&.fade-up-width-expand-transition-leave-active",{transition:`
 opacity ${e} ${N},
 max-width ${e} ${N},
 transform ${e} ${N}
 `}),p("&.fade-up-width-expand-transition-enter-active",{transition:`
 opacity ${e} ${N},
 max-width ${e} ${N},
 transform ${e} ${N}
 `}),p("&.fade-up-width-expand-transition-enter-to",{opacity:1,transform:"translateX(0) translateY(0)"}),p("&.fade-up-width-expand-transition-enter-from",{maxWidth:"0 !important",opacity:0,transform:"translateY(60%)"}),p("&.fade-up-width-expand-transition-leave-from",{opacity:1,transform:"translateY(0)"}),p("&.fade-up-width-expand-transition-leave-to",{maxWidth:"0 !important",opacity:0,transform:"translateY(60%)"})]}const je=p([p("@keyframes n-base-slot-machine-fade-up-in",`
 from {
 transform: translateY(60%);
 opacity: 0;
 }
 to {
 transform: translateY(0);
 opacity: 1;
 }
 `),p("@keyframes n-base-slot-machine-fade-down-in",`
 from {
 transform: translateY(-60%);
 opacity: 0;
 }
 to {
 transform: translateY(0);
 opacity: 1;
 }
 `),p("@keyframes n-base-slot-machine-fade-up-out",`
 from {
 transform: translateY(0%);
 opacity: 1;
 }
 to {
 transform: translateY(-60%);
 opacity: 0;
 }
 `),p("@keyframes n-base-slot-machine-fade-down-out",`
 from {
 transform: translateY(0%);
 opacity: 1;
 }
 to {
 transform: translateY(60%);
 opacity: 0;
 }
 `),b("base-slot-machine",`
 overflow: hidden;
 white-space: nowrap;
 display: inline-block;
 height: 18px;
 line-height: 18px;
 `,[b("base-slot-machine-number",`
 display: inline-block;
 position: relative;
 height: 18px;
 width: .6em;
 max-width: .6em;
 `,[We({duration:".2s"}),xe({duration:".2s",delay:"0s"}),b("base-slot-machine-old-number",`
 display: inline-block;
 opacity: 0;
 position: absolute;
 left: 0;
 right: 0;
 `,[x("top",{transform:"translateY(-100%)"}),x("bottom",{transform:"translateY(100%)"}),x("down-scroll",{animation:"n-base-slot-machine-fade-down-out .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1}),x("up-scroll",{animation:"n-base-slot-machine-fade-up-out .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1})]),b("base-slot-machine-current-number",`
 display: inline-block;
 position: absolute;
 left: 0;
 top: 0;
 bottom: 0;
 right: 0;
 opacity: 1;
 transform: translateY(0);
 width: .6em;
 `,[x("down-scroll",{animation:"n-base-slot-machine-fade-down-in .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1}),x("up-scroll",{animation:"n-base-slot-machine-fade-up-in .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1}),C("inner",`
 display: inline-block;
 position: absolute;
 right: 0;
 top: 0;
 width: .6em;
 `,[x("not-number",`
 right: unset;
 left: 0;
 `)])])])])]),He=M({name:"BaseSlotMachine",props:{clsPrefix:{type:String,required:!0},value:{type:[Number,String],default:0},max:{type:Number,default:void 0},appeared:{type:Boolean,required:!0}},setup(e){Ce("-base-slot-machine",je,B(e,"clsPrefix"));const o=w(),n=w(),s=$(()=>{if(typeof e.value=="string")return[];if(e.value<1)return[0];const r=[];let t=e.value;for(e.max!==void 0&&(t=Math.min(e.max,t));t>=1;)r.push(t%10),t/=10,t=Math.floor(t);return r.reverse(),r});return X(B(e,"value"),(r,t)=>{typeof r=="string"?(n.value=void 0,o.value=void 0):typeof t=="string"?(n.value=r,o.value=void 0):(n.value=r,o.value=t)}),()=>{const{value:r,clsPrefix:t}=e;return typeof r=="number"?i("span",{class:`${t}-base-slot-machine`},i(Ee,{name:"fade-up-width-expand-transition",tag:"span"},{default:()=>s.value.map((u,d)=>i(V,{clsPrefix:t,key:s.value.length-d-1,oldOriginalNumber:o.value,newOriginalNumber:n.value,value:u}))}),i(G,{key:"+",width:!0},{default:()=>e.max!==void 0&&e.max<r?i(V,{clsPrefix:t,value:"+"}):null})):i("span",{class:`${t}-base-slot-machine`},r)}}});function Ue(e){const{lineHeight:o,borderRadius:n,fontWeightStrong:s,baseColor:r,dividerColor:t,actionColor:u,textColor1:d,textColor2:l,closeColorHover:m,closeColorPressed:a,closeIconColor:f,closeIconColorHover:g,closeIconColorPressed:h,infoColor:c,successColor:v,warningColor:y,errorColor:I,fontSize:R}=e;return Object.assign(Object.assign({},ge),{fontSize:R,lineHeight:o,titleFontWeight:s,borderRadius:n,border:`1px solid ${t}`,color:u,titleTextColor:d,iconColor:l,contentTextColor:l,closeBorderRadius:n,closeColorHover:m,closeColorPressed:a,closeIconColor:f,closeIconColorHover:g,closeIconColorPressed:h,borderInfo:`1px solid ${_(r,L(c,{alpha:.25}))}`,colorInfo:_(r,L(c,{alpha:.08})),titleTextColorInfo:d,iconColorInfo:c,contentTextColorInfo:l,closeColorHoverInfo:m,closeColorPressedInfo:a,closeIconColorInfo:f,closeIconColorHoverInfo:g,closeIconColorPressedInfo:h,borderSuccess:`1px solid ${_(r,L(v,{alpha:.25}))}`,colorSuccess:_(r,L(v,{alpha:.08})),titleTextColorSuccess:d,iconColorSuccess:v,contentTextColorSuccess:l,closeColorHoverSuccess:m,closeColorPressedSuccess:a,closeIconColorSuccess:f,closeIconColorHoverSuccess:g,closeIconColorPressedSuccess:h,borderWarning:`1px solid ${_(r,L(y,{alpha:.33}))}`,colorWarning:_(r,L(y,{alpha:.08})),titleTextColorWarning:d,iconColorWarning:y,contentTextColorWarning:l,closeColorHoverWarning:m,closeColorPressedWarning:a,closeIconColorWarning:f,closeIconColorHoverWarning:g,closeIconColorPressedWarning:h,borderError:`1px solid ${_(r,L(I,{alpha:.25}))}`,colorError:_(r,L(I,{alpha:.08})),titleTextColorError:d,iconColorError:I,contentTextColorError:l,closeColorHoverError:m,closeColorPressedError:a,closeIconColorError:f,closeIconColorHoverError:g,closeIconColorPressedError:h})}const De={common:Y,self:Ue},Ve=b("alert",`
 line-height: var(--n-line-height);
 border-radius: var(--n-border-radius);
 position: relative;
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-color);
 text-align: start;
 word-break: break-word;
`,[C("border",`
 border-radius: inherit;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 transition: border-color .3s var(--n-bezier);
 border: var(--n-border);
 pointer-events: none;
 `),x("closable",[b("alert-body",[C("title",`
 padding-right: 24px;
 `)])]),C("icon",{color:"var(--n-icon-color)"}),b("alert-body",{padding:"var(--n-padding)"},[C("title",{color:"var(--n-title-text-color)"}),C("content",{color:"var(--n-content-text-color)"})]),be({originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.9)"}}),C("icon",`
 position: absolute;
 left: 0;
 top: 0;
 align-items: center;
 justify-content: center;
 display: flex;
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 margin: var(--n-icon-margin);
 `),C("close",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 position: absolute;
 right: 0;
 top: 0;
 margin: var(--n-close-margin);
 `),x("show-icon",[b("alert-body",{paddingLeft:"calc(var(--n-icon-margin-left) + var(--n-icon-size) + var(--n-icon-margin-right))"})]),x("right-adjust",[b("alert-body",{paddingRight:"calc(var(--n-close-size) + var(--n-padding) + 2px)"})]),b("alert-body",`
 border-radius: var(--n-border-radius);
 transition: border-color .3s var(--n-bezier);
 `,[C("title",`
 transition: color .3s var(--n-bezier);
 font-size: 16px;
 line-height: 19px;
 font-weight: var(--n-title-font-weight);
 `,[p("& +",[C("content",{marginTop:"9px"})])]),C("content",{transition:"color .3s var(--n-bezier)",fontSize:"var(--n-font-size)"})]),C("icon",{transition:"color .3s var(--n-bezier)"})]),Ye=Object.assign(Object.assign({},E.props),{title:String,showIcon:{type:Boolean,default:!0},type:{type:String,default:"default"},bordered:{type:Boolean,default:!0},closable:Boolean,onClose:Function,onAfterLeave:Function,onAfterHide:Function}),wo=M({name:"Alert",inheritAttrs:!1,props:Ye,slots:Object,setup(e){const{mergedClsPrefixRef:o,mergedBorderedRef:n,inlineThemeDisabled:s,mergedRtlRef:r}=W(e),t=E("Alert","-alert",Ve,De,e,o),u=q("Alert",r,o),d=$(()=>{const{common:{cubicBezierEaseInOut:h},self:c}=t.value,{fontSize:v,borderRadius:y,titleFontWeight:I,lineHeight:R,iconSize:A,iconMargin:T,iconMarginRtl:oe,closeIconSize:te,closeBorderRadius:ne,closeSize:re,closeMargin:ae,closeMarginRtl:se,padding:ie}=c,{type:z}=e,{left:le,right:ce}=me(T);return{"--n-bezier":h,"--n-color":c[k("color",z)],"--n-close-icon-size":te,"--n-close-border-radius":ne,"--n-close-color-hover":c[k("closeColorHover",z)],"--n-close-color-pressed":c[k("closeColorPressed",z)],"--n-close-icon-color":c[k("closeIconColor",z)],"--n-close-icon-color-hover":c[k("closeIconColorHover",z)],"--n-close-icon-color-pressed":c[k("closeIconColorPressed",z)],"--n-icon-color":c[k("iconColor",z)],"--n-border":c[k("border",z)],"--n-title-text-color":c[k("titleTextColor",z)],"--n-content-text-color":c[k("contentTextColor",z)],"--n-line-height":R,"--n-border-radius":y,"--n-font-size":v,"--n-title-font-weight":I,"--n-icon-size":A,"--n-icon-margin":T,"--n-icon-margin-rtl":oe,"--n-close-size":re,"--n-close-margin":ae,"--n-close-margin-rtl":se,"--n-padding":ie,"--n-icon-margin-left":le,"--n-icon-margin-right":ce}}),l=s?j("alert",$(()=>e.type[0]),d,e):void 0,m=w(!0),a=()=>{const{onAfterLeave:h,onAfterHide:c}=e;h&&h(),c&&c()};return{rtlEnabled:u,mergedClsPrefix:o,mergedBordered:n,visible:m,handleCloseClick:()=>{var h;Promise.resolve((h=e.onClose)===null||h===void 0?void 0:h.call(e)).then(c=>{c!==!1&&(m.value=!1)})},handleAfterLeave:()=>{a()},mergedTheme:t,cssVars:s?void 0:d,themeClass:l?.themeClass,onRender:l?.onRender}},render(){var e;return(e=this.onRender)===null||e===void 0||e.call(this),i(G,{onAfterLeave:this.handleAfterLeave},{default:()=>{const{mergedClsPrefix:o,$slots:n}=this,s={class:[`${o}-alert`,this.themeClass,this.closable&&`${o}-alert--closable`,this.showIcon&&`${o}-alert--show-icon`,!this.title&&this.closable&&`${o}-alert--right-adjust`,this.rtlEnabled&&`${o}-alert--rtl`],style:this.cssVars,role:"alert"};return this.visible?i("div",Object.assign({},Z(this.$attrs,s)),this.closable&&i(we,{clsPrefix:o,class:`${o}-alert__close`,onClick:this.handleCloseClick}),this.bordered&&i("div",{class:`${o}-alert__border`}),this.showIcon&&i("div",{class:`${o}-alert__icon`,"aria-hidden":"true"},F(n.icon,()=>[i($e,{clsPrefix:o},{default:()=>{switch(this.type){case"success":return i(Ie,null);case"info":return i(ze,null);case"warning":return i(ke,null);case"error":return i(Se,null);default:return null}}})])),i("div",{class:[`${o}-alert-body`,this.mergedBordered&&`${o}-alert-body--bordered`]},ue(n.header,r=>{const t=r||this.title;return t?i("div",{class:`${o}-alert-body__title`},t):null}),n.default&&i("div",{class:`${o}-alert-body__content`},n))):null}})}});function Fe(e){const{errorColor:o,infoColor:n,successColor:s,warningColor:r,fontFamily:t}=e;return{color:o,colorInfo:n,colorSuccess:s,colorError:o,colorWarning:r,fontSize:"12px",fontFamily:t}}const qe={common:Y,self:Fe},Ge=p([p("@keyframes badge-wave-spread",{from:{boxShadow:"0 0 0.5px 0px var(--n-ripple-color)",opacity:.6},to:{boxShadow:"0 0 0.5px 4.5px var(--n-ripple-color)",opacity:0}}),b("badge",`
 display: inline-flex;
 position: relative;
 vertical-align: middle;
 font-family: var(--n-font-family);
 `,[x("as-is",[b("badge-sup",{position:"static",transform:"translateX(0)"},[U({transformOrigin:"left bottom",originalTransform:"translateX(0)"})])]),x("dot",[b("badge-sup",`
 height: 8px;
 width: 8px;
 padding: 0;
 min-width: 8px;
 left: 100%;
 bottom: calc(100% - 4px);
 `,[p("::before","border-radius: 4px;")])]),b("badge-sup",`
 background: var(--n-color);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 color: #FFF;
 position: absolute;
 height: 18px;
 line-height: 18px;
 border-radius: 9px;
 padding: 0 6px;
 text-align: center;
 font-size: var(--n-font-size);
 transform: translateX(-50%);
 left: 100%;
 bottom: calc(100% - 9px);
 font-variant-numeric: tabular-nums;
 z-index: 2;
 display: flex;
 align-items: center;
 `,[U({transformOrigin:"left bottom",originalTransform:"translateX(-50%)"}),b("base-wave",{zIndex:1,animationDuration:"2s",animationIterationCount:"infinite",animationDelay:"1s",animationTimingFunction:"var(--n-ripple-bezier)",animationName:"badge-wave-spread"}),p("&::before",`
 opacity: 0;
 transform: scale(1);
 border-radius: 9px;
 content: "";
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)])])]),Xe=Object.assign(Object.assign({},E.props),{value:[String,Number],max:Number,dot:Boolean,type:{type:String,default:"default"},show:{type:Boolean,default:!0},showZero:Boolean,processing:Boolean,color:String,offset:Array}),$o=M({name:"Badge",props:Xe,setup(e,{slots:o}){const{mergedClsPrefixRef:n,inlineThemeDisabled:s,mergedRtlRef:r}=W(e),t=E("Badge","-badge",Ge,qe,e,n),u=w(!1),d=()=>{u.value=!0},l=()=>{u.value=!1},m=$(()=>e.show&&(e.dot||e.value!==void 0&&!(!e.showZero&&Number(e.value)<=0)||!fe(o.value)));K(()=>{m.value&&(u.value=!0)});const a=q("Badge",r,n),f=$(()=>{const{type:c,color:v}=e,{common:{cubicBezierEaseInOut:y,cubicBezierEaseOut:I},self:{[k("color",c)]:R,fontFamily:A,fontSize:T}}=t.value;return{"--n-font-size":T,"--n-font-family":A,"--n-color":v||R,"--n-ripple-color":v||R,"--n-bezier":y,"--n-ripple-bezier":I}}),g=s?j("badge",$(()=>{let c="";const{type:v,color:y}=e;return v&&(c+=v[0]),y&&(c+=_e(y)),c}),f,e):void 0,h=$(()=>{const{offset:c}=e;if(!c)return;const[v,y]=c,I=typeof v=="number"?`${v}px`:v,R=typeof y=="number"?`${y}px`:y;return{transform:`translate(calc(${a?.value?"50%":"-50%"} + ${I}), ${R})`}});return{rtlEnabled:a,mergedClsPrefix:n,appeared:u,showBadge:m,handleAfterEnter:d,handleAfterLeave:l,cssVars:s?void 0:f,themeClass:g?.themeClass,onRender:g?.onRender,offsetStyle:h}},render(){var e;const{mergedClsPrefix:o,onRender:n,themeClass:s,$slots:r}=this;n?.();const t=(e=r.default)===null||e===void 0?void 0:e.call(r);return i("div",{class:[`${o}-badge`,this.rtlEnabled&&`${o}-badge--rtl`,s,{[`${o}-badge--dot`]:this.dot,[`${o}-badge--as-is`]:!t}],style:this.cssVars},t,i(Me,{name:"fade-in-scale-up-transition",onAfterEnter:this.handleAfterEnter,onAfterLeave:this.handleAfterLeave},{default:()=>this.showBadge?i("sup",{class:`${o}-badge-sup`,title:Oe(this.value),style:this.offsetStyle},F(r.value,()=>[this.dot?null:i(He,{clsPrefix:o,appeared:this.appeared,max:this.max,value:this.value})]),this.processing?i(Re,{clsPrefix:o}):null):null}))}}),Ze=b("icon",`
 height: 1em;
 width: 1em;
 line-height: 1em;
 text-align: center;
 display: inline-block;
 position: relative;
 fill: currentColor;
`,[x("color-transition",{transition:"color .3s var(--n-bezier)"}),x("depth",{color:"var(--n-color)"},[p("svg",{opacity:"var(--n-opacity)",transition:"opacity .3s var(--n-bezier)"})]),p("svg",{height:"1em",width:"1em"})]),Ke=Object.assign(Object.assign({},E.props),{depth:[String,Number],size:[Number,String],color:String,component:[Object,Function]}),So=M({_n_icon__:!0,name:"Icon",inheritAttrs:!1,props:Ke,setup(e){const{mergedClsPrefixRef:o,inlineThemeDisabled:n}=W(e),s=E("Icon","-icon",Ze,ve,e,o),r=$(()=>{const{depth:u}=e,{common:{cubicBezierEaseInOut:d},self:l}=s.value;if(u!==void 0){const{color:m,[`opacity${u}Depth`]:a}=l;return{"--n-bezier":d,"--n-color":m,"--n-opacity":a}}return{"--n-bezier":d,"--n-color":"","--n-opacity":""}}),t=n?j("icon",$(()=>`${e.depth||"d"}`),r,e):void 0;return{mergedClsPrefix:o,mergedStyle:$(()=>{const{size:u,color:d}=e;return{fontSize:Pe(u),color:d}}),cssVars:n?void 0:r,themeClass:t?.themeClass,onRender:t?.onRender}},render(){var e;const{$parent:o,depth:n,mergedClsPrefix:s,component:r,onRender:t,themeClass:u}=this;return!((e=o?.$options)===null||e===void 0)&&e._n_icon__&&he("icon","don't wrap `n-icon` inside `n-icon`"),t?.(),i("i",Z(this.$attrs,{role:"img",class:[`${s}-icon`,u,{[`${s}-icon--depth`]:n,[`${s}-icon--color-transition`]:n!==void 0}],style:[this.cssVars,this.mergedStyle]}),r?i(r):this.$slots)}});function ko(){const e=Le(ye,null);return e===null&&pe("use-message","No outer <n-message-provider /> founded. See prerequisite in https://www.naiveui.com/en-US/os-theme/components/message for more details. If you want to use `useMessage` outside setup, please check https://www.naiveui.com/zh-CN/os-theme/components/message#Q-&-A."),e}const Qe=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],zo=S("bell",Qe);const Je=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",key:"kmsa83"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Io=S("circle-play",Je);const eo=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],Ro=S("cloud",eo);const oo=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],_o=S("database",oo);const to=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],Lo=S("message-circle",to);const no=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],No=S("moon",no);const ro=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Eo=S("send",ro);const ao=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],Mo=S("server",ao);const so=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Po=S("sparkles",so);const io=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],To=S("sun",io);const lo=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Ao=S("user",lo);const co=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],Bo=S("video",co);function Oo(){const e=w(!1),o=w(!1),n=window.matchMedia("(max-width: 768px)"),s=window.matchMedia("(max-height: 500px) and (hover: none) and (pointer: coarse)"),r=window.matchMedia("(max-width: 480px)");function t(){e.value=n.matches||s.matches}function u(d){o.value=d.matches}return K(()=>{t(),u(r),n.addEventListener("change",t),s.addEventListener("change",t),r.addEventListener("change",u)}),Ne(()=>{n.removeEventListener("change",t),s.removeEventListener("change",t),r.removeEventListener("change",u)}),t(),o.value=r.matches,{isMobile:e,isSmallMobile:o}}const Q="https://image.tmdb.org",J="dian115-tmdb-image-url";let ee="";if(typeof window<"u")try{ee=window.localStorage.getItem(J)||""}catch{}const O=w(ee||Q);function Wo(e){const o=String(e||"").trim().replace(/\/$/,"");if(O.value=o||Q,typeof window<"u")try{window.localStorage.setItem(J,O.value)}catch{}}function jo(e,o="w500"){if(!e)return"";const n=String(e);if(/^(?:data:|blob:)/i.test(n)||n.startsWith("./static/")||n.startsWith("/api/"))return n;const s=String(o||"original").replace(/^\/+|\/+$/g,"")||"original",r=O.value,t=d=>{try{const l=new URL(r),m=l.searchParams.get("url");if(m){const a=new URL(m);return a.pathname=`${a.pathname.replace(/\/+$/,"")}/t/p/${s}/${d.replace(/^\/+/,"")}`,l.searchParams.set("url",a.toString()),l.toString()}return l.pathname=`${l.pathname.replace(/\/+$/,"")}/t/p/${s}/${d.replace(/^\/+/,"")}`,l.toString()}catch{return`${r.replace(/\/+$/,"")}/t/p/${s}/${d.replace(/^\/+/,"")}`}},u=n.match(/^https?:\/\/[^/]+(\/t\/p\/[^/?#]+\/[^?#]*)/i);if(u)return t(u[1].replace(/^\/t\/p\/[^/]+\//,""));try{const l=new URL(n).searchParams.get("url");if(l){const m=new URL(l),a="/t/p/",f=m.pathname.indexOf(a);if(f>=0){const g=m.pathname.slice(f+a.length),h=g.indexOf("/");if(h>=0&&h+1<g.length)return t(g.slice(h+1))}}}catch{}return/^https?:\/\//i.test(n)?n:t(n)}function P(){const e=Te();if(e)return Ae(e).language;const o=typeof document>"u"?"":document.documentElement.lang;return o==="zh-TW"||o==="zh-HK"||o==="en-US"?o:Be}function Ho(e,o){return e.toLocaleString(P(),o)}function Uo(e,o){return e.toLocaleString(P(),H(o))}function Do(e,o){return e.toLocaleDateString(P(),H(o))}function Vo(e,o){return e.toLocaleTimeString(P(),H(o))}const uo="Asia/Shanghai";function H(e){return{...e,timeZone:uo}}function Yo(e,o,n){return e.localeCompare(o,P(),n)}export{zo as B,Io as C,_o as D,No as M,So as N,Eo as S,Ao as U,Bo as V,wo as a,Po as b,Mo as c,Ro as d,Lo as e,To as f,ko as g,Uo as h,$o as i,Do as j,Vo as k,Ho as l,jo as m,Oe as n,Yo as o,P as p,Wo as s,Oo as u};
