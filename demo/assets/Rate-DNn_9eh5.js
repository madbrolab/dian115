import{s as f,d as F,z as A,i as M}from"./runtime-core.esm-bundler-zLWekKGG.js";import{d as P,c as T,b as z,g as C,a as _,j as U,u as H,e as I,f as j,m as p,z as k}from"./light-DKVm3JJi.js";import{N as E,v as O,j as D}from"./light-COPXbO7S.js";import{u as W}from"./get-gh-efi_Y.js";import{r as x,a as K}from"./reactivity.esm-bundler-CwTSkzQO.js";function X(t){const{railColor:l}=t;return{itemColor:l,itemColorActive:"#FFCC33",sizeSmall:"16px",sizeMedium:"20px",sizeLarge:"24px"}}const q={common:P,self:X},G=()=>f("svg",{viewBox:"0 0 512 512"},f("path",{d:"M394 480a16 16 0 01-9.39-3L256 383.76 127.39 477a16 16 0 01-24.55-18.08L153 310.35 23 221.2a16 16 0 019-29.2h160.38l48.4-148.95a16 16 0 0130.44 0l48.4 149H480a16 16 0 019.05 29.2L359 310.35l50.13 148.53A16 16 0 01394 480z"})),J=T("rate",{display:"inline-flex",flexWrap:"nowrap"},[z("&:hover",[C("item",`
 transition:
 transform .1s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),C("item",`
 position: relative;
 display: flex;
 transition:
 transform .1s var(--n-bezier),
 color .3s var(--n-bezier);
 transform: scale(1);
 font-size: var(--n-item-size);
 color: var(--n-item-color);
 `,[z("&:not(:first-child)",`
 margin-left: 6px;
 `),_("active",`
 color: var(--n-item-color-active);
 `)]),U("readonly",`
 cursor: pointer;
 `,[C("item",[z("&:hover",`
 transform: scale(1.05);
 `),z("&:active",`
 transform: scale(0.96);
 `)])]),C("half",`
 display: flex;
 transition: inherit;
 position: absolute;
 top: 0;
 left: 0;
 bottom: 0;
 width: 50%;
 overflow: hidden;
 color: rgba(255, 255, 255, 0);
 `,[_("active",`
 color: var(--n-item-color-active);
 `)])]),Q=Object.assign(Object.assign({},I.props),{allowHalf:Boolean,count:{type:Number,default:5},value:Number,defaultValue:{type:Number,default:null},readonly:Boolean,size:[String,Number],clearable:Boolean,color:String,onClear:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array]}),ae=F({name:"Rate",props:Q,setup(t){const{mergedClsPrefixRef:l,inlineThemeDisabled:m,mergedComponentPropsRef:r}=H(t),i=I("Rate","-rate",J,q,t,l),g=K(t,"value"),b=x(t.defaultValue),n=x(null),v=O(t,{mergedSize(e){var o,a;if(t.size!==void 0)return t.size;if(e)return e.mergedSize.value;const s=(a=(o=r?.value)===null||o===void 0?void 0:o.Rate)===null||a===void 0?void 0:a.size;return s!==void 0?s:"medium"}}),h=W(g,b);function u(e){const{"onUpdate:value":o,onUpdateValue:a}=t,{nTriggerFormChange:s,nTriggerFormInput:d}=v;o&&p(o,e),a&&p(a,e),b.value=e,s(),d()}function S(e,o){return t.allowHalf?o.offsetX>=Math.floor(o.currentTarget.offsetWidth/2)?e+1:e+.5:e+1}let R=!1;function L(e,o){R||(n.value=S(e,o))}function N(){n.value=null}function $(e,o){var a;const{clearable:s}=t,d=S(e,o);s&&d===h.value?(R=!0,(a=t.onClear)===null||a===void 0||a.call(t),n.value=null,u(null)):u(d)}function w(){R=!1}const{mergedSizeRef:B}=v,y=M(()=>{const e=B.value,{self:o}=i.value;return typeof e=="number"?`${e}px`:o[k("size",e)]}),V=M(()=>{const{common:{cubicBezierEaseInOut:e},self:o}=i.value,{itemColor:a,itemColorActive:s}=o,{color:d}=t;return{"--n-bezier":e,"--n-item-color":a,"--n-item-color-active":d||s,"--n-item-size":y.value}}),c=m?j("rate",M(()=>{const e=y.value,{color:o}=t;let a="";return e&&(a+=e[0]),o&&(a+=D(o)),a}),V,t):void 0;return{mergedClsPrefix:l,mergedValue:h,hoverIndex:n,handleMouseMove:L,handleClick:$,handleMouseLeave:N,handleMouseEnterSomeStar:w,cssVars:m?void 0:V,themeClass:c?.themeClass,onRender:c?.onRender}},render(){const{readonly:t,hoverIndex:l,mergedValue:m,mergedClsPrefix:r,onRender:i,$slots:{default:g}}=this;return i?.(),f("div",{class:[`${r}-rate`,{[`${r}-rate--readonly`]:t},this.themeClass],style:this.cssVars,onMouseleave:this.handleMouseLeave},A(this.count,(b,n)=>{const v=g?g({index:n}):f(E,{clsPrefix:r},{default:G}),h=l!==null?n+1<=l:n+1<=(m||0);return f("div",{key:n,class:[`${r}-rate__item`,h&&`${r}-rate__item--active`],onClick:t?void 0:u=>{this.handleClick(n,u)},onMouseenter:this.handleMouseEnterSomeStar,onMousemove:t?void 0:u=>{this.handleMouseMove(n,u)}},v,this.allowHalf?f("div",{class:[`${r}-rate__half`,{[`${r}-rate__half--active`]:!h&&l!==null?n+.5<=l:n+.5<=(m||0)}]},v):null)}))}});export{ae as N};
