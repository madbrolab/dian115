import{B as Pe,V as Re,a as Ce,r as Ke,N as Ie,p as ce}from"./Popover-M1VDMI-l.js";import{h as ie,p as V,w as Oe,c as k,b as L,j as le,a as C,g as _,u as _e,e as pe,f as ze,m as re,z as F}from"./light-DKVm3JJi.js";import{h as De,p as fe,m as $e,a as Ae,k as Fe}from"./keep-QHhArNQB.js";import{C as Te,m as je,w as de,d as z,s as l,v as T,t as ve,i as w,q as E,F as Be}from"./runtime-core.esm-bundler-zLWekKGG.js";import{r as X}from"./render-CJt7H_Bb.js";import{T as Me}from"./runtime-dom.esm-bundler-DJ39wY1-.js";import{N as Le}from"./locale-BsLapgta.js";import{b as Ee,c as He,r as j,a as K}from"./reactivity.esm-bundler-CwTSkzQO.js";import{h as se,c as Ue}from"./create-Bt47lpe5.js";import{o as W,a as G,X as qe}from"./Scrollbar-DSzZ5VJp.js";import{f as We}from"./light-COPXbO7S.js";import{u as Ge}from"./get-gh-efi_Y.js";import{c as Ve}from"./create-ref-setter-C4J8sofl.js";import{l as Xe}from"./theme-CFaBscv9.js";function Ze(e={},r){const d=He({ctrl:!1,command:!1,win:!1,shift:!1,tab:!1}),{keydown:i,keyup:t}=e,o=a=>{switch(a.key){case"Control":d.ctrl=!0;break;case"Meta":d.command=!0,d.win=!0;break;case"Shift":d.shift=!0;break;case"Tab":d.tab=!0;break}i!==void 0&&Object.keys(i).forEach(b=>{if(b!==a.key)return;const m=i[b];if(typeof m=="function")m(a);else{const{stop:g=!1,prevent:x=!1}=m;g&&a.stopPropagation(),x&&a.preventDefault(),m.handler(a)}})},p=a=>{switch(a.key){case"Control":d.ctrl=!1;break;case"Meta":d.command=!1,d.win=!1;break;case"Shift":d.shift=!1;break;case"Tab":d.tab=!1;break}t!==void 0&&Object.keys(t).forEach(b=>{if(b!==a.key)return;const m=t[b];if(typeof m=="function")m(a);else{const{stop:g=!1,prevent:x=!1}=m;g&&a.stopPropagation(),x&&a.preventDefault(),m.handler(a)}})},v=()=>{(r===void 0||r.value)&&(G("keydown",document,o),G("keyup",document,p)),r!==void 0&&de(r,a=>{a?(G("keydown",document,o),G("keyup",document,p)):(W("keydown",document,o),W("keyup",document,p))})};return De()?(Te(v),je(()=>{(r===void 0||r.value)&&(W("keydown",document,o),W("keyup",document,p))})):v(),Ee(d)}function Je(e,r,d){const i=j(e.value);let t=null;return de(e,o=>{t!==null&&window.clearTimeout(t),o===!0?d&&!d.value?i.value=!0:t=window.setTimeout(()=>{i.value=!0},r):i.value=!1}),i}const Qe=z({name:"ChevronRight",render(){return l("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},l("path",{d:"M5.64645 3.14645C5.45118 3.34171 5.45118 3.65829 5.64645 3.85355L9.79289 8L5.64645 12.1464C5.45118 12.3417 5.45118 12.6583 5.64645 12.8536C5.84171 13.0488 6.15829 13.0488 6.35355 12.8536L10.8536 8.35355C11.0488 8.15829 11.0488 7.84171 10.8536 7.64645L6.35355 3.14645C6.15829 2.95118 5.84171 2.95118 5.64645 3.14645Z",fill:"currentColor"}))}}),ae=ie("n-dropdown-menu"),Z=ie("n-dropdown"),ue=ie("n-dropdown-option"),he=z({name:"DropdownDivider",props:{clsPrefix:{type:String,required:!0}},render(){return l("div",{class:`${this.clsPrefix}-dropdown-divider`})}}),Ye=z({name:"DropdownGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{showIconRef:e,hasSubmenuRef:r}=T(ae),{renderLabelRef:d,labelFieldRef:i,nodePropsRef:t,renderOptionRef:o}=T(Z);return{labelField:i,showIcon:e,hasSubmenu:r,renderLabel:d,nodeProps:t,renderOption:o}},render(){var e;const{clsPrefix:r,hasSubmenu:d,showIcon:i,nodeProps:t,renderLabel:o,renderOption:p}=this,{rawNode:v}=this.tmNode,a=l("div",Object.assign({class:`${r}-dropdown-option`},t?.(v)),l("div",{class:`${r}-dropdown-option-body ${r}-dropdown-option-body--group`},l("div",{"data-dropdown-option":!0,class:[`${r}-dropdown-option-body__prefix`,i&&`${r}-dropdown-option-body__prefix--show-icon`]},X(v.icon)),l("div",{class:`${r}-dropdown-option-body__label`,"data-dropdown-option":!0},o?o(v):X((e=v.title)!==null&&e!==void 0?e:v[this.labelField])),l("div",{class:[`${r}-dropdown-option-body__suffix`,d&&`${r}-dropdown-option-body__suffix--has-submenu`],"data-dropdown-option":!0})));return p?p({node:a,option:v}):a}});function te(e,r){return e.type==="submenu"||e.type===void 0&&e[r]!==void 0}function eo(e){return e.type==="group"}function me(e){return e.type==="divider"}function oo(e){return e.type==="render"}const we=z({name:"DropdownOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null},placement:{type:String,default:"right-start"},props:Object,scrollable:Boolean},setup(e){const r=T(Z),{hoverKeyRef:d,keyboardKeyRef:i,lastToggledSubmenuKeyRef:t,pendingKeyPathRef:o,activeKeyPathRef:p,animatedRef:v,mergedShowRef:a,renderLabelRef:b,renderIconRef:m,labelFieldRef:g,childrenFieldRef:x,renderOptionRef:N,nodePropsRef:P,menuPropsRef:D}=r,S=T(ue,null),I=T(ae),O=T(fe),U=w(()=>e.tmNode.rawNode),H=w(()=>{const{value:n}=x;return te(e.tmNode.rawNode,n)}),J=w(()=>{const{disabled:n}=e.tmNode;return n}),Q=w(()=>{if(!H.value)return!1;const{key:n,disabled:c}=e.tmNode;if(c)return!1;const{value:y}=d,{value:$}=i,{value:ne}=t,{value:A}=o;return y!==null?A.includes(n):$!==null?A.includes(n)&&A[A.length-1]!==n:ne!==null?A.includes(n):!1}),Y=w(()=>i.value===null&&!v.value),ee=Je(Q,300,Y),oe=w(()=>!!S?.enteringSubmenuRef.value),B=j(!1);E(ue,{enteringSubmenuRef:B});function M(){B.value=!0}function q(){B.value=!1}function R(){const{parentKey:n,tmNode:c}=e;c.disabled||a.value&&(t.value=n,i.value=null,d.value=c.key)}function s(){const{tmNode:n}=e;n.disabled||a.value&&d.value!==n.key&&R()}function u(n){if(e.tmNode.disabled||!a.value)return;const{relatedTarget:c}=n;c&&!se({target:c},"dropdownOption")&&!se({target:c},"scrollbarRail")&&(d.value=null)}function f(){const{value:n}=H,{tmNode:c}=e;a.value&&!n&&!c.disabled&&(r.doSelect(c.key,c.rawNode),r.doUpdateShow(!1))}return{labelField:g,renderLabel:b,renderIcon:m,siblingHasIcon:I.showIconRef,siblingHasSubmenu:I.hasSubmenuRef,menuProps:D,popoverBody:O,animated:v,mergedShowSubmenu:w(()=>ee.value&&!oe.value),rawNode:U,hasSubmenu:H,pending:V(()=>{const{value:n}=o,{key:c}=e.tmNode;return n.includes(c)}),childActive:V(()=>{const{value:n}=p,{key:c}=e.tmNode,y=n.findIndex($=>c===$);return y===-1?!1:y<n.length-1}),active:V(()=>{const{value:n}=p,{key:c}=e.tmNode,y=n.findIndex($=>c===$);return y===-1?!1:y===n.length-1}),mergedDisabled:J,renderOption:N,nodeProps:P,handleClick:f,handleMouseMove:s,handleMouseEnter:R,handleMouseLeave:u,handleSubmenuBeforeEnter:M,handleSubmenuAfterEnter:q}},render(){var e,r;const{animated:d,rawNode:i,mergedShowSubmenu:t,clsPrefix:o,siblingHasIcon:p,siblingHasSubmenu:v,renderLabel:a,renderIcon:b,renderOption:m,nodeProps:g,props:x,scrollable:N}=this;let P=null;if(t){const O=(e=this.menuProps)===null||e===void 0?void 0:e.call(this,i,i.children);P=l(be,Object.assign({},O,{clsPrefix:o,scrollable:this.scrollable,tmNodes:this.tmNode.children,parentKey:this.tmNode.key}))}const D={class:[`${o}-dropdown-option-body`,this.pending&&`${o}-dropdown-option-body--pending`,this.active&&`${o}-dropdown-option-body--active`,this.childActive&&`${o}-dropdown-option-body--child-active`,this.mergedDisabled&&`${o}-dropdown-option-body--disabled`],onMousemove:this.handleMouseMove,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onClick:this.handleClick},S=g?.(i),I=l("div",Object.assign({class:[`${o}-dropdown-option`,S?.class],"data-dropdown-option":!0},S),l("div",ve(D,x),[l("div",{class:[`${o}-dropdown-option-body__prefix`,p&&`${o}-dropdown-option-body__prefix--show-icon`]},[b?b(i):X(i.icon)]),l("div",{"data-dropdown-option":!0,class:`${o}-dropdown-option-body__label`},a?a(i):X((r=i[this.labelField])!==null&&r!==void 0?r:i.title)),l("div",{"data-dropdown-option":!0,class:[`${o}-dropdown-option-body__suffix`,v&&`${o}-dropdown-option-body__suffix--has-submenu`]},this.hasSubmenu?l(Le,null,{default:()=>l(Qe,null)}):null)]),this.hasSubmenu?l(Pe,null,{default:()=>[l(Re,null,{default:()=>l("div",{class:`${o}-dropdown-offset-container`},l(Ce,{show:this.mergedShowSubmenu,placement:this.placement,to:N&&this.popoverBody||void 0,teleportDisabled:!N},{default:()=>l("div",{class:`${o}-dropdown-menu-wrapper`},d?l(Me,{onBeforeEnter:this.handleSubmenuBeforeEnter,onAfterEnter:this.handleSubmenuAfterEnter,name:"fade-in-scale-up-transition",appear:!0},{default:()=>P}):P)}))})]}):null);return m?m({node:I,option:i}):I}}),no=z({name:"NDropdownGroup",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null}},render(){const{tmNode:e,parentKey:r,clsPrefix:d}=this,{children:i}=e;return l(Be,null,l(Ye,{clsPrefix:d,tmNode:e,key:e.key}),i?.map(t=>{const{rawNode:o}=t;return o.show===!1?null:me(o)?l(he,{clsPrefix:d,key:t.key}):t.isGroup?(Oe("dropdown","`group` node is not allowed to be put in `group` node."),null):l(we,{clsPrefix:d,tmNode:t,parentKey:r,key:t.key})}))}}),ro=z({name:"DropdownRenderOption",props:{tmNode:{type:Object,required:!0}},render(){const{rawNode:{render:e,props:r}}=this.tmNode;return l("div",r,[e?.()])}}),be=z({name:"DropdownMenu",props:{scrollable:Boolean,showArrow:Boolean,arrowStyle:[String,Object],clsPrefix:{type:String,required:!0},tmNodes:{type:Array,default:()=>[]},parentKey:{type:[String,Number],default:null}},setup(e){const{renderIconRef:r,childrenFieldRef:d}=T(Z);E(ae,{showIconRef:w(()=>{const t=r.value;return e.tmNodes.some(o=>{var p;if(o.isGroup)return(p=o.children)===null||p===void 0?void 0:p.some(({rawNode:a})=>t?t(a):a.icon);const{rawNode:v}=o;return t?t(v):v.icon})}),hasSubmenuRef:w(()=>{const{value:t}=d;return e.tmNodes.some(o=>{var p;if(o.isGroup)return(p=o.children)===null||p===void 0?void 0:p.some(({rawNode:a})=>te(a,t));const{rawNode:v}=o;return te(v,t)})})});const i=j(null);return E($e,null),E(Ae,null),E(fe,i),{bodyRef:i}},render(){const{parentKey:e,clsPrefix:r,scrollable:d}=this,i=this.tmNodes.map(t=>{const{rawNode:o}=t;return o.show===!1?null:oo(o)?l(ro,{tmNode:t,key:t.key}):me(o)?l(he,{clsPrefix:r,key:t.key}):eo(o)?l(no,{clsPrefix:r,tmNode:t,parentKey:e,key:t.key}):l(we,{clsPrefix:r,tmNode:t,parentKey:e,key:t.key,props:o.props,scrollable:d})});return l("div",{class:[`${r}-dropdown-menu`,d&&`${r}-dropdown-menu--scrollable`],ref:"bodyRef"},d?l(qe,{contentClass:`${r}-dropdown-menu__content`},{default:()=>i}):i,this.showArrow?Ke({clsPrefix:r,arrowStyle:this.arrowStyle,arrowClass:void 0,arrowWrapperClass:void 0,arrowWrapperStyle:void 0}):null)}}),to=k("dropdown-menu",`
 transform-origin: var(--v-transform-origin);
 background-color: var(--n-color);
 border-radius: var(--n-border-radius);
 box-shadow: var(--n-box-shadow);
 position: relative;
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
`,[We(),k("dropdown-option",`
 position: relative;
 `,[L("a",`
 text-decoration: none;
 color: inherit;
 outline: none;
 `,[L("&::before",`
 content: "";
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)]),k("dropdown-option-body",`
 display: flex;
 cursor: pointer;
 position: relative;
 height: var(--n-option-height);
 line-height: var(--n-option-height);
 font-size: var(--n-font-size);
 color: var(--n-option-text-color);
 transition: color .3s var(--n-bezier);
 `,[L("&::before",`
 content: "";
 position: absolute;
 top: 0;
 bottom: 0;
 left: 4px;
 right: 4px;
 transition: background-color .3s var(--n-bezier);
 border-radius: var(--n-border-radius);
 `),le("disabled",[C("pending",`
 color: var(--n-option-text-color-hover);
 `,[_("prefix, suffix",`
 color: var(--n-option-text-color-hover);
 `),L("&::before","background-color: var(--n-option-color-hover);")]),C("active",`
 color: var(--n-option-text-color-active);
 `,[_("prefix, suffix",`
 color: var(--n-option-text-color-active);
 `),L("&::before","background-color: var(--n-option-color-active);")]),C("child-active",`
 color: var(--n-option-text-color-child-active);
 `,[_("prefix, suffix",`
 color: var(--n-option-text-color-child-active);
 `)])]),C("disabled",`
 cursor: not-allowed;
 opacity: var(--n-option-opacity-disabled);
 `),C("group",`
 font-size: calc(var(--n-font-size) - 1px);
 color: var(--n-group-header-text-color);
 `,[_("prefix",`
 width: calc(var(--n-option-prefix-width) / 2);
 `,[C("show-icon",`
 width: calc(var(--n-option-icon-prefix-width) / 2);
 `)])]),_("prefix",`
 width: var(--n-option-prefix-width);
 display: flex;
 justify-content: center;
 align-items: center;
 color: var(--n-prefix-color);
 transition: color .3s var(--n-bezier);
 z-index: 1;
 `,[C("show-icon",`
 width: var(--n-option-icon-prefix-width);
 `),k("icon",`
 font-size: var(--n-option-icon-size);
 `)]),_("label",`
 white-space: nowrap;
 flex: 1;
 z-index: 1;
 `),_("suffix",`
 box-sizing: border-box;
 flex-grow: 0;
 flex-shrink: 0;
 display: flex;
 justify-content: flex-end;
 align-items: center;
 min-width: var(--n-option-suffix-width);
 padding: 0 8px;
 transition: color .3s var(--n-bezier);
 color: var(--n-suffix-color);
 z-index: 1;
 `,[C("has-submenu",`
 width: var(--n-option-icon-suffix-width);
 `),k("icon",`
 font-size: var(--n-option-icon-size);
 `)]),k("dropdown-menu","pointer-events: all;")]),k("dropdown-offset-container",`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: -4px;
 bottom: -4px;
 `)]),k("dropdown-divider",`
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-divider-color);
 height: 1px;
 margin: 4px 0;
 `),k("dropdown-menu-wrapper",`
 transform-origin: var(--v-transform-origin);
 width: fit-content;
 `),L(">",[k("scrollbar",`
 height: inherit;
 max-height: inherit;
 `)]),le("scrollable",`
 padding: var(--n-padding);
 `),C("scrollable",[_("content",`
 padding: var(--n-padding);
 `)])]),io={animated:{type:Boolean,default:!0},keyboard:{type:Boolean,default:!0},size:String,inverted:Boolean,placement:{type:String,default:"bottom"},onSelect:[Function,Array],options:{type:Array,default:()=>[]},menuProps:Function,showArrow:Boolean,renderLabel:Function,renderIcon:Function,renderOption:Function,nodeProps:Function,labelField:{type:String,default:"label"},keyField:{type:String,default:"key"},childrenField:{type:String,default:"children"},value:[String,Number]},ao=Object.keys(ce),lo=Object.assign(Object.assign(Object.assign({},ce),io),pe.props),ko=z({name:"Dropdown",inheritAttrs:!1,props:lo,setup(e){const r=j(!1),d=Ge(K(e,"show"),r),i=w(()=>{const{keyField:s,childrenField:u}=e;return Ue(e.options,{getKey(f){return f[s]},getDisabled(f){return f.disabled===!0},getIgnored(f){return f.type==="divider"||f.type==="render"},getChildren(f){return f[u]}})}),t=w(()=>i.value.treeNodes),o=j(null),p=j(null),v=j(null),a=w(()=>{var s,u,f;return(f=(u=(s=o.value)!==null&&s!==void 0?s:p.value)!==null&&u!==void 0?u:v.value)!==null&&f!==void 0?f:null}),b=w(()=>i.value.getPath(a.value).keyPath),m=w(()=>i.value.getPath(e.value).keyPath),g=V(()=>e.keyboard&&d.value);Ze({keydown:{ArrowUp:{prevent:!0,handler:Y},ArrowRight:{prevent:!0,handler:Q},ArrowDown:{prevent:!0,handler:ee},ArrowLeft:{prevent:!0,handler:J},Enter:{prevent:!0,handler:oe},Escape:H}},g);const{mergedClsPrefixRef:x,inlineThemeDisabled:N,mergedComponentPropsRef:P}=_e(e),D=w(()=>{var s,u;return e.size||((u=(s=P?.value)===null||s===void 0?void 0:s.Dropdown)===null||u===void 0?void 0:u.size)||"medium"}),S=pe("Dropdown","-dropdown",to,Xe,e,x);E(Z,{labelFieldRef:K(e,"labelField"),childrenFieldRef:K(e,"childrenField"),renderLabelRef:K(e,"renderLabel"),renderIconRef:K(e,"renderIcon"),hoverKeyRef:o,keyboardKeyRef:p,lastToggledSubmenuKeyRef:v,pendingKeyPathRef:b,activeKeyPathRef:m,animatedRef:K(e,"animated"),mergedShowRef:d,nodePropsRef:K(e,"nodeProps"),renderOptionRef:K(e,"renderOption"),menuPropsRef:K(e,"menuProps"),doSelect:I,doUpdateShow:O}),de(d,s=>{!e.animated&&!s&&U()});function I(s,u){const{onSelect:f}=e;f&&re(f,s,u)}function O(s){const{"onUpdate:show":u,onUpdateShow:f}=e;u&&re(u,s),f&&re(f,s),r.value=s}function U(){o.value=null,p.value=null,v.value=null}function H(){O(!1)}function J(){M("left")}function Q(){M("right")}function Y(){M("up")}function ee(){M("down")}function oe(){const s=B();s?.isLeaf&&d.value&&(I(s.key,s.rawNode),O(!1))}function B(){var s;const{value:u}=i,{value:f}=a;return!u||f===null?null:(s=u.getNode(f))!==null&&s!==void 0?s:null}function M(s){const{value:u}=a,{value:{getFirstAvailableNode:f}}=i;let n=null;if(u===null){const c=f();c!==null&&(n=c.key)}else{const c=B();if(c){let y;switch(s){case"down":y=c.getNext();break;case"up":y=c.getPrev();break;case"right":y=c.getChild();break;case"left":y=c.getParent();break}y&&(n=y.key)}}n!==null&&(o.value=null,p.value=n)}const q=w(()=>{const{inverted:s}=e,u=D.value,{common:{cubicBezierEaseInOut:f},self:n}=S.value,{padding:c,dividerColor:y,borderRadius:$,optionOpacityDisabled:ne,[F("optionIconSuffixWidth",u)]:A,[F("optionSuffixWidth",u)]:ye,[F("optionIconPrefixWidth",u)]:ge,[F("optionPrefixWidth",u)]:xe,[F("fontSize",u)]:Se,[F("optionHeight",u)]:ke,[F("optionIconSize",u)]:Ne}=n,h={"--n-bezier":f,"--n-font-size":Se,"--n-padding":c,"--n-border-radius":$,"--n-option-height":ke,"--n-option-prefix-width":xe,"--n-option-icon-prefix-width":ge,"--n-option-suffix-width":ye,"--n-option-icon-suffix-width":A,"--n-option-icon-size":Ne,"--n-divider-color":y,"--n-option-opacity-disabled":ne};return s?(h["--n-color"]=n.colorInverted,h["--n-option-color-hover"]=n.optionColorHoverInverted,h["--n-option-color-active"]=n.optionColorActiveInverted,h["--n-option-text-color"]=n.optionTextColorInverted,h["--n-option-text-color-hover"]=n.optionTextColorHoverInverted,h["--n-option-text-color-active"]=n.optionTextColorActiveInverted,h["--n-option-text-color-child-active"]=n.optionTextColorChildActiveInverted,h["--n-prefix-color"]=n.prefixColorInverted,h["--n-suffix-color"]=n.suffixColorInverted,h["--n-group-header-text-color"]=n.groupHeaderTextColorInverted):(h["--n-color"]=n.color,h["--n-option-color-hover"]=n.optionColorHover,h["--n-option-color-active"]=n.optionColorActive,h["--n-option-text-color"]=n.optionTextColor,h["--n-option-text-color-hover"]=n.optionTextColorHover,h["--n-option-text-color-active"]=n.optionTextColorActive,h["--n-option-text-color-child-active"]=n.optionTextColorChildActive,h["--n-prefix-color"]=n.prefixColor,h["--n-suffix-color"]=n.suffixColor,h["--n-group-header-text-color"]=n.groupHeaderTextColor),h}),R=N?ze("dropdown",w(()=>`${D.value[0]}${e.inverted?"i":""}`),q,e):void 0;return{mergedClsPrefix:x,mergedTheme:S,mergedSize:D,tmNodes:t,mergedShow:d,handleAfterLeave:()=>{e.animated&&U()},doUpdateShow:O,cssVars:N?void 0:q,themeClass:R?.themeClass,onRender:R?.onRender}},render(){const e=(i,t,o,p,v)=>{var a;const{mergedClsPrefix:b,menuProps:m}=this;(a=this.onRender)===null||a===void 0||a.call(this);const g=m?.(void 0,this.tmNodes.map(N=>N.rawNode))||{},x={ref:Ve(t),class:[i,`${b}-dropdown`,`${b}-dropdown--${this.mergedSize}-size`,this.themeClass],clsPrefix:b,tmNodes:this.tmNodes,style:[...o,this.cssVars],showArrow:this.showArrow,arrowStyle:this.arrowStyle,scrollable:this.scrollable,onMouseenter:p,onMouseleave:v};return l(be,ve(this.$attrs,x,g))},{mergedTheme:r}=this,d={show:this.mergedShow,theme:r.peers.Popover,themeOverrides:r.peerOverrides.Popover,internalOnAfterLeave:this.handleAfterLeave,internalRenderBody:e,onUpdateShow:this.doUpdateShow,"onUpdate:show":void 0};return l(Ie,Object.assign({},Fe(this.$props,ao),d),{trigger:()=>{var i,t;return(t=(i=this.$slots).default)===null||t===void 0?void 0:t.call(i)}})}});export{Qe as C,ko as N,Ze as u};
