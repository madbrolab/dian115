import{T as vn,v as Un}from"./runtime-dom.esm-bundler-DJ39wY1-.js";import{N as qn,f as hn,e as Gn,v as Yn}from"./light-COPXbO7S.js";import{p as qe,c as x,g as T,a as U,b as te,j as Xe,C as ln,r as Jn,u as en,k as gn,e as Se,f as nn,ad as Qn,z as ge,A as Be,i as Xn,m as ne}from"./light-DKVm3JJi.js";import{i as tn,d as Zn,N as et,B as nt,V as tt,a as ot,u as Ze}from"./Popover-M1VDMI-l.js";import{b as Ge,S as lt,W as it,g as rt}from"./Scrollbar-DSzZ5VJp.js";import{a as at}from"./Suffix-4vCYiqm2.js";import{N as Ye}from"./Tag-Cq7vTYOj.js";import{h as Ie,a as st,V as rn,c as dt}from"./create-Bt47lpe5.js";import{n as an}from"./locale-BsLapgta.js";import{r as Fe,m as ut}from"./render-CJt7H_Bb.js";import{y as ct,z as ft,A as vt}from"./theme-CFaBscv9.js";import{o as on,w as pe,m as pn,d as be,s as r,v as bn,i as P,p as mn,q as sn,F as ht,u as gt,x as pt}from"./runtime-core.esm-bundler-zLWekKGG.js";import{r as O,a as V}from"./reactivity.esm-bundler-CwTSkzQO.js";import{c as dn}from"./keep-QHhArNQB.js";import{V as bt}from"./VirtualList-BnnCumf-.js";import{N as mt}from"./Empty-CbMGdKK4.js";import{u as un}from"./get-gh-efi_Y.js";import{u as wt}from"./use-locale-Dc20LnmE.js";import{u as yt}from"./use-compitable-EcmuYmTs.js";function wn(e,a){a&&(on(()=>{const{value:d}=e;d&&Ge.registerHandler(d,a)}),pe(e,(d,u)=>{u&&Ge.unregisterHandler(u)},{deep:!1}),pn(()=>{const{value:d}=e;d&&Ge.unregisterHandler(d)}))}function Je(e){const a=e.filter(d=>d!==void 0);if(a.length!==0)return a.length===1?a[0]:d=>{e.forEach(u=>{u&&u(d)})}}const xt=be({name:"Checkmark",render(){return r("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16"},r("g",{fill:"none"},r("path",{d:"M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032z",fill:"currentColor"})))}}),Ct=be({props:{onFocus:Function,onBlur:Function},setup(e){return()=>r("div",{style:"width: 0; height: 0",tabindex:0,onFocus:e.onFocus,onBlur:e.onBlur})}}),cn=be({name:"NBaseSelectGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{renderLabelRef:e,renderOptionRef:a,labelFieldRef:d,nodePropsRef:u}=bn(tn);return{labelField:d,nodeProps:u,renderLabel:e,renderOption:a}},render(){const{clsPrefix:e,renderLabel:a,renderOption:d,nodeProps:u,tmNode:{rawNode:v}}=this,p=u?.(v),f=a?a(v,!1):Fe(v[this.labelField],v,!1),i=r("div",Object.assign({},p,{class:[`${e}-base-select-group-header`,p?.class]}),f);return v.render?v.render({node:i,option:v}):d?d({node:i,option:v,selected:!1}):i}});function Ot(e,a){return r(vn,{name:"fade-in-scale-up-transition"},{default:()=>e?r(qn,{clsPrefix:a,class:`${a}-base-select-option__check`},{default:()=>r(xt)}):null})}const fn=be({name:"NBaseSelectOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(e){const{valueRef:a,pendingTmNodeRef:d,multipleRef:u,valueSetRef:v,renderLabelRef:p,renderOptionRef:f,labelFieldRef:i,valueFieldRef:k,showCheckmarkRef:z,nodePropsRef:_,handleOptionClick:C,handleOptionMouseEnter:$}=bn(tn),S=qe(()=>{const{value:R}=d;return R?e.tmNode.key===R.key:!1});function g(R){const{tmNode:F}=e;F.disabled||C(R,F)}function M(R){const{tmNode:F}=e;F.disabled||$(R,F)}function j(R){const{tmNode:F}=e,{value:D}=S;F.disabled||D||$(R,F)}return{multiple:u,isGrouped:qe(()=>{const{tmNode:R}=e,{parent:F}=R;return F&&F.rawNode.type==="group"}),showCheckmark:z,nodeProps:_,isPending:S,isSelected:qe(()=>{const{value:R}=a,{value:F}=u;if(R===null)return!1;const D=e.tmNode.rawNode[k.value];if(F){const{value:W}=v;return W.has(D)}else return R===D}),labelField:i,renderLabel:p,renderOption:f,handleMouseMove:j,handleMouseEnter:M,handleClick:g}},render(){const{clsPrefix:e,tmNode:{rawNode:a},isSelected:d,isPending:u,isGrouped:v,showCheckmark:p,nodeProps:f,renderOption:i,renderLabel:k,handleClick:z,handleMouseEnter:_,handleMouseMove:C}=this,$=Ot(d,e),S=k?[k(a,d),p&&$]:[Fe(a[this.labelField],a,d),p&&$],g=f?.(a),M=r("div",Object.assign({},g,{class:[`${e}-base-select-option`,a.class,g?.class,{[`${e}-base-select-option--disabled`]:a.disabled,[`${e}-base-select-option--selected`]:d,[`${e}-base-select-option--grouped`]:v,[`${e}-base-select-option--pending`]:u,[`${e}-base-select-option--show-checkmark`]:p}],style:[g?.style||"",a.style||""],onClick:Je([z,g?.onClick]),onMouseenter:Je([_,g?.onMouseenter]),onMousemove:Je([C,g?.onMousemove])}),r("div",{class:`${e}-base-select-option__content`},S));return a.render?a.render({node:M,option:a,selected:d}):i?i({node:M,option:a,selected:d}):M}}),Ft=x("base-select-menu",`
 line-height: 1.5;
 outline: none;
 z-index: 0;
 position: relative;
 border-radius: var(--n-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 background-color: var(--n-color);
`,[x("scrollbar",`
 max-height: var(--n-height);
 `),x("virtual-list",`
 max-height: var(--n-height);
 `),x("base-select-option",`
 min-height: var(--n-option-height);
 font-size: var(--n-option-font-size);
 display: flex;
 align-items: center;
 `,[T("content",`
 z-index: 1;
 white-space: nowrap;
 text-overflow: ellipsis;
 overflow: hidden;
 `)]),x("base-select-group-header",`
 min-height: var(--n-option-height);
 font-size: .93em;
 display: flex;
 align-items: center;
 `),x("base-select-menu-option-wrapper",`
 position: relative;
 width: 100%;
 `),T("loading, empty",`
 display: flex;
 padding: 12px 32px;
 flex: 1;
 justify-content: center;
 `),T("loading",`
 color: var(--n-loading-color);
 font-size: var(--n-loading-size);
 `),T("header",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),T("action",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-top: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),x("base-select-group-header",`
 position: relative;
 cursor: default;
 padding: var(--n-option-padding);
 color: var(--n-group-header-text-color);
 `),x("base-select-option",`
 cursor: pointer;
 position: relative;
 padding: var(--n-option-padding);
 transition:
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 box-sizing: border-box;
 color: var(--n-option-text-color);
 opacity: 1;
 `,[U("show-checkmark",`
 padding-right: calc(var(--n-option-padding-right) + 20px);
 `),te("&::before",`
 content: "";
 position: absolute;
 left: 4px;
 right: 4px;
 top: 0;
 bottom: 0;
 border-radius: var(--n-border-radius);
 transition: background-color .3s var(--n-bezier);
 `),te("&:active",`
 color: var(--n-option-text-color-pressed);
 `),U("grouped",`
 padding-left: calc(var(--n-option-padding-left) * 1.5);
 `),U("pending",[te("&::before",`
 background-color: var(--n-option-color-pending);
 `)]),U("selected",`
 color: var(--n-option-text-color-active);
 `,[te("&::before",`
 background-color: var(--n-option-color-active);
 `),U("pending",[te("&::before",`
 background-color: var(--n-option-color-active-pending);
 `)])]),U("disabled",`
 cursor: not-allowed;
 `,[Xe("selected",`
 color: var(--n-option-text-color-disabled);
 `),U("selected",`
 opacity: var(--n-option-opacity-disabled);
 `)]),T("check",`
 font-size: 16px;
 position: absolute;
 right: calc(var(--n-option-padding-right) - 4px);
 top: calc(50% - 7px);
 color: var(--n-option-check-color);
 transition: color .3s var(--n-bezier);
 `,[hn({enterScale:"0.5"})])])]),St=be({name:"InternalSelectMenu",props:Object.assign(Object.assign({},Se.props),{clsPrefix:{type:String,required:!0},scrollable:{type:Boolean,default:!0},treeMate:{type:Object,required:!0},multiple:Boolean,size:{type:String,default:"medium"},value:{type:[String,Number,Array],default:null},autoPending:Boolean,virtualScroll:{type:Boolean,default:!0},show:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},loading:Boolean,focusable:Boolean,renderLabel:Function,renderOption:Function,nodeProps:Function,showCheckmark:{type:Boolean,default:!0},onMousedown:Function,onScroll:Function,onFocus:Function,onBlur:Function,onKeyup:Function,onKeydown:Function,onTabOut:Function,onMouseenter:Function,onMouseleave:Function,onResize:Function,resetMenuOnOptionsChange:{type:Boolean,default:!0},inlineThemeDisabled:Boolean,scrollbarProps:Object,onToggle:Function}),setup(e){const{mergedClsPrefixRef:a,mergedRtlRef:d,mergedComponentPropsRef:u}=en(e),v=gn("InternalSelectMenu",d,a),p=Se("InternalSelectMenu","-internal-select-menu",Ft,ct,e,V(e,"clsPrefix")),f=O(null),i=O(null),k=O(null),z=P(()=>e.treeMate.getFlattenedNodes()),_=P(()=>st(z.value)),C=O(null);function $(){const{treeMate:o}=e;let c=null;const{value:I}=e;I===null?c=o.getFirstAvailableNode():(e.multiple?c=o.getNode((I||[])[(I||[]).length-1]):c=o.getNode(I),(!c||c.disabled)&&(c=o.getFirstAvailableNode())),X(c||null)}function S(){const{value:o}=C;o&&!e.treeMate.getNode(o.key)&&(C.value=null)}let g;pe(()=>e.show,o=>{o?g=pe(()=>e.treeMate,()=>{e.resetMenuOnOptionsChange?(e.autoPending?$():S(),mn(le)):S()},{immediate:!0}):g?.()},{immediate:!0}),pn(()=>{g?.()});const M=P(()=>Qn(p.value.self[ge("optionHeight",e.size)])),j=P(()=>Be(p.value.self[ge("padding",e.size)])),R=P(()=>e.multiple&&Array.isArray(e.value)?new Set(e.value):new Set),F=P(()=>{const o=z.value;return o&&o.length===0}),D=P(()=>{var o,c;return(c=(o=u?.value)===null||o===void 0?void 0:o.Select)===null||c===void 0?void 0:c.renderEmpty});function W(o){const{onToggle:c}=e;c&&c(o)}function E(o){const{onScroll:c}=e;c&&c(o)}function B(o){var c;(c=k.value)===null||c===void 0||c.sync(),E(o)}function oe(){var o;(o=k.value)===null||o===void 0||o.sync()}function G(){const{value:o}=C;return o||null}function de(o,c){c.disabled||X(c,!1)}function me(o,c){c.disabled||W(c)}function q(o){var c;Ie(o,"action")||(c=e.onKeyup)===null||c===void 0||c.call(e,o)}function Y(o){var c;Ie(o,"action")||(c=e.onKeydown)===null||c===void 0||c.call(e,o)}function A(o){var c;(c=e.onMousedown)===null||c===void 0||c.call(e,o),!e.focusable&&o.preventDefault()}function ue(){const{value:o}=C;o&&X(o.getNext({loop:!0}),!0)}function we(){const{value:o}=C;o&&X(o.getPrev({loop:!0}),!0)}function X(o,c=!1){C.value=o,c&&le()}function le(){var o,c;const I=C.value;if(!I)return;const Z=_.value(I.key);Z!==null&&(e.virtualScroll?(o=i.value)===null||o===void 0||o.scrollTo({index:Z}):(c=k.value)===null||c===void 0||c.scrollTo({index:Z,elSize:M.value}))}function Re(o){var c,I;!((c=f.value)===null||c===void 0)&&c.contains(o.target)&&((I=e.onFocus)===null||I===void 0||I.call(e,o))}function re(o){var c,I;!((c=f.value)===null||c===void 0)&&c.contains(o.relatedTarget)||(I=e.onBlur)===null||I===void 0||I.call(e,o)}sn(tn,{handleOptionMouseEnter:de,handleOptionClick:me,valueSetRef:R,pendingTmNodeRef:C,nodePropsRef:V(e,"nodeProps"),showCheckmarkRef:V(e,"showCheckmark"),multipleRef:V(e,"multiple"),valueRef:V(e,"value"),renderLabelRef:V(e,"renderLabel"),renderOptionRef:V(e,"renderOption"),labelFieldRef:V(e,"labelField"),valueFieldRef:V(e,"valueField")}),sn(Zn,f),on(()=>{const{value:o}=k;o&&o.sync()});const ce=P(()=>{const{size:o}=e,{common:{cubicBezierEaseInOut:c},self:{height:I,borderRadius:Z,color:ye,groupHeaderTextColor:ie,actionDividerColor:H,optionTextColorPressed:xe,optionTextColor:ae,optionTextColorDisabled:Te,optionTextColorActive:Pe,optionOpacityDisabled:Me,optionCheckColor:ve,actionTextColor:he,optionColorPending:ze,optionColorActive:ke,loadingColor:_e,loadingSize:Ce,optionColorActivePending:Oe,[ge("optionFontSize",o)]:Q,[ge("optionHeight",o)]:t,[ge("optionPadding",o)]:s}}=p.value;return{"--n-height":I,"--n-action-divider-color":H,"--n-action-text-color":he,"--n-bezier":c,"--n-border-radius":Z,"--n-color":ye,"--n-option-font-size":Q,"--n-group-header-text-color":ie,"--n-option-check-color":ve,"--n-option-color-pending":ze,"--n-option-color-active":ke,"--n-option-color-active-pending":Oe,"--n-option-height":t,"--n-option-opacity-disabled":Me,"--n-option-text-color":ae,"--n-option-text-color-active":Pe,"--n-option-text-color-disabled":Te,"--n-option-text-color-pressed":xe,"--n-option-padding":s,"--n-option-padding-left":Be(s,"left"),"--n-option-padding-right":Be(s,"right"),"--n-loading-color":_e,"--n-loading-size":Ce}}),{inlineThemeDisabled:K}=e,J=K?nn("internal-select-menu",P(()=>e.size[0]),ce,e):void 0,fe={selfRef:f,next:ue,prev:we,getPendingTmNode:G};return wn(f,e.onResize),Object.assign({mergedTheme:p,mergedClsPrefix:a,rtlEnabled:v,virtualListRef:i,scrollbarRef:k,itemSize:M,padding:j,flattenedNodes:z,empty:F,mergedRenderEmpty:D,virtualListContainer(){const{value:o}=i;return o?.listElRef},virtualListContent(){const{value:o}=i;return o?.itemsElRef},doScroll:E,handleFocusin:Re,handleFocusout:re,handleKeyUp:q,handleKeyDown:Y,handleMouseDown:A,handleVirtualListResize:oe,handleVirtualListScroll:B,cssVars:K?void 0:ce,themeClass:J?.themeClass,onRender:J?.onRender},fe)},render(){const{$slots:e,virtualScroll:a,clsPrefix:d,mergedTheme:u,themeClass:v,onRender:p}=this;return p?.(),r("div",{ref:"selfRef",tabindex:this.focusable?0:-1,class:[`${d}-base-select-menu`,`${d}-base-select-menu--${this.size}-size`,this.rtlEnabled&&`${d}-base-select-menu--rtl`,v,this.multiple&&`${d}-base-select-menu--multiple`],style:this.cssVars,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onKeyup:this.handleKeyUp,onKeydown:this.handleKeyDown,onMousedown:this.handleMouseDown,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},ln(e.header,f=>f&&r("div",{class:`${d}-base-select-menu__header`,"data-header":!0,key:"header"},f)),this.loading?r("div",{class:`${d}-base-select-menu__loading`},r(Gn,{clsPrefix:d,strokeWidth:20})):this.empty?r("div",{class:`${d}-base-select-menu__empty`,"data-empty":!0},Jn(e.empty,()=>{var f;return[((f=this.mergedRenderEmpty)===null||f===void 0?void 0:f.call(this))||r(mt,{theme:u.peers.Empty,themeOverrides:u.peerOverrides.Empty,size:this.size})]})):r(lt,Object.assign({ref:"scrollbarRef",theme:u.peers.Scrollbar,themeOverrides:u.peerOverrides.Scrollbar,scrollable:this.scrollable,container:a?this.virtualListContainer:void 0,content:a?this.virtualListContent:void 0,onScroll:a?void 0:this.doScroll},this.scrollbarProps),{default:()=>a?r(bt,{ref:"virtualListRef",class:`${d}-virtual-list`,items:this.flattenedNodes,itemSize:this.itemSize,showScrollbar:!1,paddingTop:this.padding.top,paddingBottom:this.padding.bottom,onResize:this.handleVirtualListResize,onScroll:this.handleVirtualListScroll,itemResizable:!0},{default:({item:f})=>f.isGroup?r(cn,{key:f.key,clsPrefix:d,tmNode:f}):f.ignored?null:r(fn,{clsPrefix:d,key:f.key,tmNode:f})}):r("div",{class:`${d}-base-select-menu-option-wrapper`,style:{paddingTop:this.padding.top,paddingBottom:this.padding.bottom}},this.flattenedNodes.map(f=>f.isGroup?r(cn,{key:f.key,clsPrefix:d,tmNode:f}):r(fn,{clsPrefix:d,key:f.key,tmNode:f})))}),ln(e.action,f=>f&&[r("div",{class:`${d}-base-select-menu__action`,"data-action":!0,key:"action"},f),r(Ct,{onFocus:this.onTabOut,key:"focus-detector"})]))}}),Rt=te([x("base-selection",`
 --n-padding-single: var(--n-padding-single-top) var(--n-padding-single-right) var(--n-padding-single-bottom) var(--n-padding-single-left);
 --n-padding-multiple: var(--n-padding-multiple-top) var(--n-padding-multiple-right) var(--n-padding-multiple-bottom) var(--n-padding-multiple-left);
 position: relative;
 z-index: auto;
 box-shadow: none;
 width: 100%;
 max-width: 100%;
 display: inline-block;
 vertical-align: bottom;
 border-radius: var(--n-border-radius);
 min-height: var(--n-height);
 line-height: 1.5;
 font-size: var(--n-font-size);
 `,[x("base-loading",`
 color: var(--n-loading-color);
 `),x("base-selection-tags","min-height: var(--n-height);"),T("border, state-border",`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border: var(--n-border);
 border-radius: inherit;
 transition:
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),T("state-border",`
 z-index: 1;
 border-color: #0000;
 `),x("base-suffix",`
 cursor: pointer;
 position: absolute;
 top: 50%;
 transform: translateY(-50%);
 right: 10px;
 `,[T("arrow",`
 font-size: var(--n-arrow-size);
 color: var(--n-arrow-color);
 transition: color .3s var(--n-bezier);
 `)]),x("base-selection-overlay",`
 display: flex;
 align-items: center;
 white-space: nowrap;
 pointer-events: none;
 position: absolute;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 padding: var(--n-padding-single);
 transition: color .3s var(--n-bezier);
 `,[T("wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 overflow: hidden;
 text-overflow: ellipsis;
 `)]),x("base-selection-placeholder",`
 color: var(--n-placeholder-color);
 `,[T("inner",`
 max-width: 100%;
 overflow: hidden;
 `)]),x("base-selection-tags",`
 cursor: pointer;
 outline: none;
 box-sizing: border-box;
 position: relative;
 z-index: auto;
 display: flex;
 padding: var(--n-padding-multiple);
 flex-wrap: wrap;
 align-items: center;
 width: 100%;
 vertical-align: bottom;
 background-color: var(--n-color);
 border-radius: inherit;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),x("base-selection-label",`
 height: var(--n-height);
 display: inline-flex;
 width: 100%;
 vertical-align: bottom;
 cursor: pointer;
 outline: none;
 z-index: auto;
 box-sizing: border-box;
 position: relative;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 border-radius: inherit;
 background-color: var(--n-color);
 align-items: center;
 `,[x("base-selection-input",`
 font-size: inherit;
 line-height: inherit;
 outline: none;
 cursor: pointer;
 box-sizing: border-box;
 border:none;
 width: 100%;
 padding: var(--n-padding-single);
 background-color: #0000;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 caret-color: var(--n-caret-color);
 `,[T("content",`
 text-overflow: ellipsis;
 overflow: hidden;
 white-space: nowrap; 
 `)]),T("render-label",`
 color: var(--n-text-color);
 `)]),Xe("disabled",[te("&:hover",[T("state-border",`
 box-shadow: var(--n-box-shadow-hover);
 border: var(--n-border-hover);
 `)]),U("focus",[T("state-border",`
 box-shadow: var(--n-box-shadow-focus);
 border: var(--n-border-focus);
 `)]),U("active",[T("state-border",`
 box-shadow: var(--n-box-shadow-active);
 border: var(--n-border-active);
 `),x("base-selection-label","background-color: var(--n-color-active);"),x("base-selection-tags","background-color: var(--n-color-active);")])]),U("disabled","cursor: not-allowed;",[T("arrow",`
 color: var(--n-arrow-color-disabled);
 `),x("base-selection-label",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `,[x("base-selection-input",`
 cursor: not-allowed;
 color: var(--n-text-color-disabled);
 `),T("render-label",`
 color: var(--n-text-color-disabled);
 `)]),x("base-selection-tags",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `),x("base-selection-placeholder",`
 cursor: not-allowed;
 color: var(--n-placeholder-color-disabled);
 `)]),x("base-selection-input-tag",`
 height: calc(var(--n-height) - 6px);
 line-height: calc(var(--n-height) - 6px);
 outline: none;
 display: none;
 position: relative;
 margin-bottom: 3px;
 max-width: 100%;
 vertical-align: bottom;
 `,[T("input",`
 font-size: inherit;
 font-family: inherit;
 min-width: 1px;
 padding: 0;
 background-color: #0000;
 outline: none;
 border: none;
 max-width: 100%;
 overflow: hidden;
 width: 1em;
 line-height: inherit;
 cursor: pointer;
 color: var(--n-text-color);
 caret-color: var(--n-caret-color);
 `),T("mirror",`
 position: absolute;
 left: 0;
 top: 0;
 white-space: pre;
 visibility: hidden;
 user-select: none;
 -webkit-user-select: none;
 opacity: 0;
 `)]),["warning","error"].map(e=>U(`${e}-status`,[T("state-border",`border: var(--n-border-${e});`),Xe("disabled",[te("&:hover",[T("state-border",`
 box-shadow: var(--n-box-shadow-hover-${e});
 border: var(--n-border-hover-${e});
 `)]),U("active",[T("state-border",`
 box-shadow: var(--n-box-shadow-active-${e});
 border: var(--n-border-active-${e});
 `),x("base-selection-label",`background-color: var(--n-color-active-${e});`),x("base-selection-tags",`background-color: var(--n-color-active-${e});`)]),U("focus",[T("state-border",`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)])])]))]),x("base-selection-popover",`
 margin-bottom: -3px;
 display: flex;
 flex-wrap: wrap;
 margin-right: -8px;
 `),x("base-selection-tag-wrapper",`
 max-width: 100%;
 display: inline-flex;
 padding: 0 7px 3px 0;
 `,[te("&:last-child","padding-right: 0;"),x("tag",`
 font-size: 14px;
 max-width: 100%;
 `,[T("content",`
 line-height: 1.25;
 text-overflow: ellipsis;
 overflow: hidden;
 `)])])]),Tt=be({name:"InternalSelection",props:Object.assign(Object.assign({},Se.props),{clsPrefix:{type:String,required:!0},bordered:{type:Boolean,default:void 0},active:Boolean,pattern:{type:String,default:""},placeholder:String,selectedOption:{type:Object,default:null},selectedOptions:{type:Array,default:null},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},multiple:Boolean,filterable:Boolean,clearable:Boolean,disabled:Boolean,size:{type:String,default:"medium"},loading:Boolean,autofocus:Boolean,showArrow:{type:Boolean,default:!0},inputProps:Object,focused:Boolean,renderTag:Function,onKeydown:Function,onClick:Function,onBlur:Function,onFocus:Function,onDeleteOption:Function,maxTagCount:[String,Number],ellipsisTagPopoverProps:Object,onClear:Function,onPatternInput:Function,onPatternFocus:Function,onPatternBlur:Function,renderLabel:Function,status:String,inlineThemeDisabled:Boolean,ignoreComposition:{type:Boolean,default:!0},onResize:Function}),setup(e){const{mergedClsPrefixRef:a,mergedRtlRef:d}=en(e),u=gn("InternalSelection",d,a),v=O(null),p=O(null),f=O(null),i=O(null),k=O(null),z=O(null),_=O(null),C=O(null),$=O(null),S=O(null),g=O(!1),M=O(!1),j=O(!1),R=Se("InternalSelection","-internal-selection",Rt,ft,e,V(e,"clsPrefix")),F=P(()=>e.clearable&&!e.disabled&&(j.value||e.active)),D=P(()=>e.selectedOption?e.renderTag?e.renderTag({option:e.selectedOption,handleClose:()=>{}}):e.renderLabel?e.renderLabel(e.selectedOption,!0):Fe(e.selectedOption[e.labelField],e.selectedOption,!0):e.placeholder),W=P(()=>{const t=e.selectedOption;if(t)return t[e.labelField]}),E=P(()=>e.multiple?!!(Array.isArray(e.selectedOptions)&&e.selectedOptions.length):e.selectedOption!==null);function B(){var t;const{value:s}=v;if(s){const{value:N}=p;N&&(N.style.width=`${s.offsetWidth}px`,e.maxTagCount!=="responsive"&&((t=$.value)===null||t===void 0||t.sync({showAllItemsBeforeCalculate:!1})))}}function oe(){const{value:t}=S;t&&(t.style.display="none")}function G(){const{value:t}=S;t&&(t.style.display="inline-block")}pe(V(e,"active"),t=>{t||oe()}),pe(V(e,"pattern"),()=>{e.multiple&&mn(B)});function de(t){const{onFocus:s}=e;s&&s(t)}function me(t){const{onBlur:s}=e;s&&s(t)}function q(t){const{onDeleteOption:s}=e;s&&s(t)}function Y(t){const{onClear:s}=e;s&&s(t)}function A(t){const{onPatternInput:s}=e;s&&s(t)}function ue(t){var s;(!t.relatedTarget||!(!((s=f.value)===null||s===void 0)&&s.contains(t.relatedTarget)))&&de(t)}function we(t){var s;!((s=f.value)===null||s===void 0)&&s.contains(t.relatedTarget)||me(t)}function X(t){Y(t)}function le(){j.value=!0}function Re(){j.value=!1}function re(t){!e.active||!e.filterable||t.target!==p.value&&t.preventDefault()}function ce(t){q(t)}const K=O(!1);function J(t){if(t.key==="Backspace"&&!K.value&&!e.pattern.length){const{selectedOptions:s}=e;s?.length&&ce(s[s.length-1])}}let fe=null;function o(t){const{value:s}=v;if(s){const N=t.target.value;s.textContent=N,B()}e.ignoreComposition&&K.value?fe=t:A(t)}function c(){K.value=!0}function I(){K.value=!1,e.ignoreComposition&&A(fe),fe=null}function Z(t){var s;M.value=!0,(s=e.onPatternFocus)===null||s===void 0||s.call(e,t)}function ye(t){var s;M.value=!1,(s=e.onPatternBlur)===null||s===void 0||s.call(e,t)}function ie(){var t,s;if(e.filterable)M.value=!1,(t=z.value)===null||t===void 0||t.blur(),(s=p.value)===null||s===void 0||s.blur();else if(e.multiple){const{value:N}=i;N?.blur()}else{const{value:N}=k;N?.blur()}}function H(){var t,s,N;e.filterable?(M.value=!1,(t=z.value)===null||t===void 0||t.focus()):e.multiple?(s=i.value)===null||s===void 0||s.focus():(N=k.value)===null||N===void 0||N.focus()}function xe(){const{value:t}=p;t&&(G(),t.focus())}function ae(){const{value:t}=p;t&&t.blur()}function Te(t){const{value:s}=_;s&&s.setTextContent(`+${t}`)}function Pe(){const{value:t}=C;return t}function Me(){return p.value}let ve=null;function he(){ve!==null&&window.clearTimeout(ve)}function ze(){e.active||(he(),ve=window.setTimeout(()=>{E.value&&(g.value=!0)},100))}function ke(){he()}function _e(t){t||(he(),g.value=!1)}pe(E,t=>{t||(g.value=!1)}),on(()=>{gt(()=>{const t=z.value;t&&(e.disabled?t.removeAttribute("tabindex"):t.tabIndex=M.value?-1:0)})}),wn(f,e.onResize);const{inlineThemeDisabled:Ce}=e,Oe=P(()=>{const{size:t}=e,{common:{cubicBezierEaseInOut:s},self:{fontWeight:N,borderRadius:je,color:We,placeholderColor:Ke,textColor:$e,paddingSingle:Ee,paddingMultiple:Ae,caretColor:He,colorDisabled:Ue,textColorDisabled:Ne,placeholderColorDisabled:se,colorActive:n,boxShadowFocus:l,boxShadowActive:h,boxShadowHover:w,border:b,borderFocus:m,borderHover:y,borderActive:L,arrowColor:ee,arrowColorDisabled:xn,loadingColor:Cn,colorActiveWarning:On,boxShadowFocusWarning:Fn,boxShadowActiveWarning:Sn,boxShadowHoverWarning:Rn,borderWarning:Tn,borderFocusWarning:Pn,borderHoverWarning:Mn,borderActiveWarning:zn,colorActiveError:kn,boxShadowFocusError:_n,boxShadowActiveError:Bn,boxShadowHoverError:In,borderError:$n,borderFocusError:En,borderHoverError:An,borderActiveError:Nn,clearColor:Dn,clearColorHover:Ln,clearColorPressed:Vn,clearSize:jn,arrowSize:Wn,[ge("height",t)]:Kn,[ge("fontSize",t)]:Hn}}=R.value,De=Be(Ee),Le=Be(Ae);return{"--n-bezier":s,"--n-border":b,"--n-border-active":L,"--n-border-focus":m,"--n-border-hover":y,"--n-border-radius":je,"--n-box-shadow-active":h,"--n-box-shadow-focus":l,"--n-box-shadow-hover":w,"--n-caret-color":He,"--n-color":We,"--n-color-active":n,"--n-color-disabled":Ue,"--n-font-size":Hn,"--n-height":Kn,"--n-padding-single-top":De.top,"--n-padding-multiple-top":Le.top,"--n-padding-single-right":De.right,"--n-padding-multiple-right":Le.right,"--n-padding-single-left":De.left,"--n-padding-multiple-left":Le.left,"--n-padding-single-bottom":De.bottom,"--n-padding-multiple-bottom":Le.bottom,"--n-placeholder-color":Ke,"--n-placeholder-color-disabled":se,"--n-text-color":$e,"--n-text-color-disabled":Ne,"--n-arrow-color":ee,"--n-arrow-color-disabled":xn,"--n-loading-color":Cn,"--n-color-active-warning":On,"--n-box-shadow-focus-warning":Fn,"--n-box-shadow-active-warning":Sn,"--n-box-shadow-hover-warning":Rn,"--n-border-warning":Tn,"--n-border-focus-warning":Pn,"--n-border-hover-warning":Mn,"--n-border-active-warning":zn,"--n-color-active-error":kn,"--n-box-shadow-focus-error":_n,"--n-box-shadow-active-error":Bn,"--n-box-shadow-hover-error":In,"--n-border-error":$n,"--n-border-focus-error":En,"--n-border-hover-error":An,"--n-border-active-error":Nn,"--n-clear-size":jn,"--n-clear-color":Dn,"--n-clear-color-hover":Ln,"--n-clear-color-pressed":Vn,"--n-arrow-size":Wn,"--n-font-weight":N}}),Q=Ce?nn("internal-selection",P(()=>e.size[0]),Oe,e):void 0;return{mergedTheme:R,mergedClearable:F,mergedClsPrefix:a,rtlEnabled:u,patternInputFocused:M,filterablePlaceholder:D,label:W,selected:E,showTagsPanel:g,isComposing:K,counterRef:_,counterWrapperRef:C,patternInputMirrorRef:v,patternInputRef:p,selfRef:f,multipleElRef:i,singleElRef:k,patternInputWrapperRef:z,overflowRef:$,inputTagElRef:S,handleMouseDown:re,handleFocusin:ue,handleClear:X,handleMouseEnter:le,handleMouseLeave:Re,handleDeleteOption:ce,handlePatternKeyDown:J,handlePatternInputInput:o,handlePatternInputBlur:ye,handlePatternInputFocus:Z,handleMouseEnterCounter:ze,handleMouseLeaveCounter:ke,handleFocusout:we,handleCompositionEnd:I,handleCompositionStart:c,onPopoverUpdateShow:_e,focus:H,focusInput:xe,blur:ie,blurInput:ae,updateCounter:Te,getCounter:Pe,getTail:Me,renderLabel:e.renderLabel,cssVars:Ce?void 0:Oe,themeClass:Q?.themeClass,onRender:Q?.onRender}},render(){const{status:e,multiple:a,size:d,disabled:u,filterable:v,maxTagCount:p,bordered:f,clsPrefix:i,ellipsisTagPopoverProps:k,onRender:z,renderTag:_,renderLabel:C}=this;z?.();const $=p==="responsive",S=typeof p=="number",g=$||S,M=r(it,null,{default:()=>r(at,{clsPrefix:i,loading:this.loading,showArrow:this.showArrow,showClear:this.mergedClearable&&this.selected,onClear:this.handleClear},{default:()=>{var R,F;return(F=(R=this.$slots).arrow)===null||F===void 0?void 0:F.call(R)}})});let j;if(a){const{labelField:R}=this,F=A=>r("div",{class:`${i}-base-selection-tag-wrapper`,key:A.value},_?_({option:A,handleClose:()=>{this.handleDeleteOption(A)}}):r(Ye,{size:d,closable:!A.disabled,disabled:u,onClose:()=>{this.handleDeleteOption(A)},internalCloseIsButtonTag:!1,internalCloseFocusable:!1},{default:()=>C?C(A,!0):Fe(A[R],A,!0)})),D=()=>(S?this.selectedOptions.slice(0,p):this.selectedOptions).map(F),W=v?r("div",{class:`${i}-base-selection-input-tag`,ref:"inputTagElRef",key:"__input-tag__"},r("input",Object.assign({},this.inputProps,{ref:"patternInputRef",tabindex:-1,disabled:u,value:this.pattern,autofocus:this.autofocus,class:`${i}-base-selection-input-tag__input`,onBlur:this.handlePatternInputBlur,onFocus:this.handlePatternInputFocus,onKeydown:this.handlePatternKeyDown,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),r("span",{ref:"patternInputMirrorRef",class:`${i}-base-selection-input-tag__mirror`},this.pattern)):null,E=$?()=>r("div",{class:`${i}-base-selection-tag-wrapper`,ref:"counterWrapperRef"},r(Ye,{size:d,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,onMouseleave:this.handleMouseLeaveCounter,disabled:u})):void 0;let B;if(S){const A=this.selectedOptions.length-p;A>0&&(B=r("div",{class:`${i}-base-selection-tag-wrapper`,key:"__counter__"},r(Ye,{size:d,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,disabled:u},{default:()=>`+${A}`})))}const oe=$?v?r(rn,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,getTail:this.getTail,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:D,counter:E,tail:()=>W}):r(rn,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:D,counter:E}):S&&B?D().concat(B):D(),G=g?()=>r("div",{class:`${i}-base-selection-popover`},$?D():this.selectedOptions.map(F)):void 0,de=g?Object.assign({show:this.showTagsPanel,trigger:"hover",overlap:!0,placement:"top",width:"trigger",onUpdateShow:this.onPopoverUpdateShow,theme:this.mergedTheme.peers.Popover,themeOverrides:this.mergedTheme.peerOverrides.Popover},k):null,q=(this.selected?!1:this.active?!this.pattern&&!this.isComposing:!0)?r("div",{class:`${i}-base-selection-placeholder ${i}-base-selection-overlay`},r("div",{class:`${i}-base-selection-placeholder__inner`},this.placeholder)):null,Y=v?r("div",{ref:"patternInputWrapperRef",class:`${i}-base-selection-tags`},oe,$?null:W,M):r("div",{ref:"multipleElRef",class:`${i}-base-selection-tags`,tabindex:u?void 0:0},oe,M);j=r(ht,null,g?r(et,Object.assign({},de,{scrollable:!0,style:"max-height: calc(var(--v-target-height) * 6.6);"}),{trigger:()=>Y,default:G}):Y,q)}else if(v){const R=this.pattern||this.isComposing,F=this.active?!R:!this.selected,D=this.active?!1:this.selected;j=r("div",{ref:"patternInputWrapperRef",class:`${i}-base-selection-label`,title:this.patternInputFocused?void 0:an(this.label)},r("input",Object.assign({},this.inputProps,{ref:"patternInputRef",class:`${i}-base-selection-input`,value:this.active?this.pattern:"",placeholder:"",readonly:u,disabled:u,tabindex:-1,autofocus:this.autofocus,onFocus:this.handlePatternInputFocus,onBlur:this.handlePatternInputBlur,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),D?r("div",{class:`${i}-base-selection-label__render-label ${i}-base-selection-overlay`,key:"input"},r("div",{class:`${i}-base-selection-overlay__wrapper`},_?_({option:this.selectedOption,handleClose:()=>{}}):C?C(this.selectedOption,!0):Fe(this.label,this.selectedOption,!0))):null,F?r("div",{class:`${i}-base-selection-placeholder ${i}-base-selection-overlay`,key:"placeholder"},r("div",{class:`${i}-base-selection-overlay__wrapper`},this.filterablePlaceholder)):null,M)}else j=r("div",{ref:"singleElRef",class:`${i}-base-selection-label`,tabindex:this.disabled?void 0:0},this.label!==void 0?r("div",{class:`${i}-base-selection-input`,title:an(this.label),key:"input"},r("div",{class:`${i}-base-selection-input__content`},_?_({option:this.selectedOption,handleClose:()=>{}}):C?C(this.selectedOption,!0):Fe(this.label,this.selectedOption,!0))):r("div",{class:`${i}-base-selection-placeholder ${i}-base-selection-overlay`,key:"placeholder"},r("div",{class:`${i}-base-selection-placeholder__inner`},this.placeholder)),M);return r("div",{ref:"selfRef",class:[`${i}-base-selection`,this.rtlEnabled&&`${i}-base-selection--rtl`,this.themeClass,e&&`${i}-base-selection--${e}-status`,{[`${i}-base-selection--active`]:this.active,[`${i}-base-selection--selected`]:this.selected||this.active&&this.pattern,[`${i}-base-selection--disabled`]:this.disabled,[`${i}-base-selection--multiple`]:this.multiple,[`${i}-base-selection--focus`]:this.focused}],style:this.cssVars,onClick:this.onClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onKeydown:this.onKeydown,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onMousedown:this.handleMouseDown},j,f?r("div",{class:`${i}-base-selection__border`}):null,f?r("div",{class:`${i}-base-selection__state-border`}):null)}});function Ve(e){return e.type==="group"}function yn(e){return e.type==="ignored"}function Qe(e,a){try{return!!(1+a.toString().toLowerCase().indexOf(e.trim().toLowerCase()))}catch{return!1}}function Pt(e,a){return{getIsGroup:Ve,getIgnored:yn,getKey(u){return Ve(u)?u.name||u.key||"key-required":u[e]},getChildren(u){return u[a]}}}function Mt(e,a,d,u){if(!a)return e;function v(p){if(!Array.isArray(p))return[];const f=[];for(const i of p)if(Ve(i)){const k=v(i[u]);k.length&&f.push(Object.assign({},i,{[u]:k}))}else{if(yn(i))continue;a(d,i)&&f.push(i)}return f}return v(e)}function zt(e,a,d){const u=new Map;return e.forEach(v=>{Ve(v)?v[d].forEach(p=>{u.set(p[a],p)}):u.set(v[a],v)}),u}const kt=te([x("select",`
 z-index: auto;
 outline: none;
 width: 100%;
 position: relative;
 font-weight: var(--n-font-weight);
 `),x("select-menu",`
 margin: 4px 0;
 box-shadow: var(--n-menu-box-shadow);
 `,[hn({originalTransition:"background-color .3s var(--n-bezier), box-shadow .3s var(--n-bezier)"})])]),_t=Object.assign(Object.assign({},Se.props),{to:Ze.propTo,bordered:{type:Boolean,default:void 0},clearable:Boolean,clearCreatedOptionsOnClear:{type:Boolean,default:!0},clearFilterAfterSelect:{type:Boolean,default:!0},options:{type:Array,default:()=>[]},defaultValue:{type:[String,Number,Array],default:null},keyboard:{type:Boolean,default:!0},value:[String,Number,Array],placeholder:String,menuProps:Object,multiple:Boolean,size:String,menuSize:{type:String},filterable:Boolean,disabled:{type:Boolean,default:void 0},remote:Boolean,loading:Boolean,filter:Function,placement:{type:String,default:"bottom-start"},widthMode:{type:String,default:"trigger"},tag:Boolean,onCreate:Function,fallbackOption:{type:[Function,Boolean],default:void 0},show:{type:Boolean,default:void 0},showArrow:{type:Boolean,default:!0},maxTagCount:[Number,String],ellipsisTagPopoverProps:Object,consistentMenuWidth:{type:Boolean,default:!0},virtualScroll:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},childrenField:{type:String,default:"children"},renderLabel:Function,renderOption:Function,renderTag:Function,"onUpdate:value":[Function,Array],inputProps:Object,nodeProps:Function,ignoreComposition:{type:Boolean,default:!0},showOnFocus:Boolean,onUpdateValue:[Function,Array],onBlur:[Function,Array],onClear:[Function,Array],onFocus:[Function,Array],onScroll:[Function,Array],onSearch:[Function,Array],onUpdateShow:[Function,Array],"onUpdate:show":[Function,Array],displayDirective:{type:String,default:"show"},resetMenuOnOptionsChange:{type:Boolean,default:!0},status:String,showCheckmark:{type:Boolean,default:!0},scrollbarProps:Object,onChange:[Function,Array],items:Array}),Xt=be({name:"Select",props:_t,slots:Object,setup(e){const{mergedClsPrefixRef:a,mergedBorderedRef:d,namespaceRef:u,inlineThemeDisabled:v,mergedComponentPropsRef:p}=en(e),f=Se("Select","-select",kt,vt,e,a),i=O(e.defaultValue),k=V(e,"value"),z=un(k,i),_=O(!1),C=O(""),$=yt(e,["items","options"]),S=O([]),g=O([]),M=P(()=>g.value.concat(S.value).concat($.value)),j=P(()=>{const{filter:n}=e;if(n)return n;const{labelField:l,valueField:h}=e;return(w,b)=>{if(!b)return!1;const m=b[l];if(typeof m=="string")return Qe(w,m);const y=b[h];return typeof y=="string"?Qe(w,y):typeof y=="number"?Qe(w,String(y)):!1}}),R=P(()=>{if(e.remote)return $.value;{const{value:n}=M,{value:l}=C;return!l.length||!e.filterable?n:Mt(n,j.value,l,e.childrenField)}}),F=P(()=>{const{valueField:n,childrenField:l}=e,h=Pt(n,l);return dt(R.value,h)}),D=P(()=>zt(M.value,e.valueField,e.childrenField)),W=O(!1),E=un(V(e,"show"),W),B=O(null),oe=O(null),G=O(null),{localeRef:de}=wt("Select"),me=P(()=>{var n;return(n=e.placeholder)!==null&&n!==void 0?n:de.value.placeholder}),q=[],Y=O(new Map),A=P(()=>{const{fallbackOption:n}=e;if(n===void 0){const{labelField:l,valueField:h}=e;return w=>({[l]:String(w),[h]:w})}return n===!1?!1:l=>Object.assign(n(l),{value:l})});function ue(n){const l=e.remote,{value:h}=Y,{value:w}=D,{value:b}=A,m=[];return n.forEach(y=>{if(w.has(y))m.push(w.get(y));else if(l&&h.has(y))m.push(h.get(y));else if(b){const L=b(y);L&&m.push(L)}}),m}const we=P(()=>{if(e.multiple){const{value:n}=z;return Array.isArray(n)?ue(n):[]}return null}),X=P(()=>{const{value:n}=z;return!e.multiple&&!Array.isArray(n)?n===null?null:ue([n])[0]||null:null}),le=Yn(e,{mergedSize:n=>{var l,h;const{size:w}=e;if(w)return w;const{mergedSize:b}=n||{};if(b?.value)return b.value;const m=(h=(l=p?.value)===null||l===void 0?void 0:l.Select)===null||h===void 0?void 0:h.size;return m||"medium"}}),{mergedSizeRef:Re,mergedDisabledRef:re,mergedStatusRef:ce}=le;function K(n,l){const{onChange:h,"onUpdate:value":w,onUpdateValue:b}=e,{nTriggerFormChange:m,nTriggerFormInput:y}=le;h&&ne(h,n,l),b&&ne(b,n,l),w&&ne(w,n,l),i.value=n,m(),y()}function J(n){const{onBlur:l}=e,{nTriggerFormBlur:h}=le;l&&ne(l,n),h()}function fe(){const{onClear:n}=e;n&&ne(n)}function o(n){const{onFocus:l,showOnFocus:h}=e,{nTriggerFormFocus:w}=le;l&&ne(l,n),w(),h&&ie()}function c(n){const{onSearch:l}=e;l&&ne(l,n)}function I(n){const{onScroll:l}=e;l&&ne(l,n)}function Z(){var n;const{remote:l,multiple:h}=e;if(l){const{value:w}=Y;if(h){const{valueField:b}=e;(n=we.value)===null||n===void 0||n.forEach(m=>{w.set(m[b],m)})}else{const b=X.value;b&&w.set(b[e.valueField],b)}}}function ye(n){const{onUpdateShow:l,"onUpdate:show":h}=e;l&&ne(l,n),h&&ne(h,n),W.value=n}function ie(){re.value||(ye(!0),W.value=!0,e.filterable&&Ae())}function H(){ye(!1)}function xe(){C.value="",g.value=q}const ae=O(!1);function Te(){e.filterable&&(ae.value=!0)}function Pe(){e.filterable&&(ae.value=!1,E.value||xe())}function Me(){re.value||(E.value?e.filterable?Ae():H():ie())}function ve(n){var l,h;!((h=(l=G.value)===null||l===void 0?void 0:l.selfRef)===null||h===void 0)&&h.contains(n.relatedTarget)||(_.value=!1,J(n),H())}function he(n){o(n),_.value=!0}function ze(){_.value=!0}function ke(n){var l;!((l=B.value)===null||l===void 0)&&l.$el.contains(n.relatedTarget)||(_.value=!1,J(n),H())}function _e(){var n;(n=B.value)===null||n===void 0||n.focus(),H()}function Ce(n){var l;E.value&&(!((l=B.value)===null||l===void 0)&&l.$el.contains(rt(n))||H())}function Oe(n){if(!Array.isArray(n))return[];if(A.value)return Array.from(n);{const{remote:l}=e,{value:h}=D;if(l){const{value:w}=Y;return n.filter(b=>h.has(b)||w.has(b))}else return n.filter(w=>h.has(w))}}function Q(n){t(n.rawNode)}function t(n){if(re.value)return;const{tag:l,remote:h,clearFilterAfterSelect:w,valueField:b}=e;if(l&&!h){const{value:m}=g,y=m[0]||null;if(y){const L=S.value;L.length?L.push(y):S.value=[y],g.value=q}}if(h&&Y.value.set(n[b],n),e.multiple){const m=Oe(z.value),y=m.findIndex(L=>L===n[b]);if(~y){if(m.splice(y,1),l&&!h){const L=s(n[b]);~L&&(S.value.splice(L,1),w&&(C.value=""))}}else m.push(n[b]),w&&(C.value="");K(m,ue(m))}else{if(l&&!h){const m=s(n[b]);~m?S.value=[S.value[m]]:S.value=q}Ee(),H(),K(n[b],n)}}function s(n){return S.value.findIndex(h=>h[e.valueField]===n)}function N(n){E.value||ie();const{value:l}=n.target;C.value=l;const{tag:h,remote:w}=e;if(c(l),h&&!w){if(!l){g.value=q;return}const{onCreate:b}=e,m=b?b(l):{[e.labelField]:l,[e.valueField]:l},{valueField:y,labelField:L}=e;$.value.some(ee=>ee[y]===m[y]||ee[L]===m[L])||S.value.some(ee=>ee[y]===m[y]||ee[L]===m[L])?g.value=q:g.value=[m]}}function je(n){n.stopPropagation();const{multiple:l,tag:h,remote:w,clearCreatedOptionsOnClear:b}=e;!l&&e.filterable&&H(),h&&!w&&b&&(S.value=q),fe(),l?K([],[]):K(null,null)}function We(n){!Ie(n,"action")&&!Ie(n,"empty")&&!Ie(n,"header")&&n.preventDefault()}function Ke(n){I(n)}function $e(n){var l,h,w,b,m;if(!e.keyboard){n.preventDefault();return}switch(n.key){case" ":if(e.filterable)break;n.preventDefault();case"Enter":if(!(!((l=B.value)===null||l===void 0)&&l.isComposing)){if(E.value){const y=(h=G.value)===null||h===void 0?void 0:h.getPendingTmNode();y?Q(y):e.filterable||(H(),Ee())}else if(ie(),e.tag&&ae.value){const y=g.value[0];if(y){const L=y[e.valueField],{value:ee}=z;e.multiple&&Array.isArray(ee)&&ee.includes(L)||t(y)}}}n.preventDefault();break;case"ArrowUp":if(n.preventDefault(),e.loading)return;E.value&&((w=G.value)===null||w===void 0||w.prev());break;case"ArrowDown":if(n.preventDefault(),e.loading)return;E.value?(b=G.value)===null||b===void 0||b.next():ie();break;case"Escape":E.value&&(ut(n),H()),(m=B.value)===null||m===void 0||m.focus();break}}function Ee(){var n;(n=B.value)===null||n===void 0||n.focus()}function Ae(){var n;(n=B.value)===null||n===void 0||n.focusInput()}function He(){var n;E.value&&((n=oe.value)===null||n===void 0||n.syncPosition())}Z(),pe(V(e,"options"),Z);const Ue={focus:()=>{var n;(n=B.value)===null||n===void 0||n.focus()},focusInput:()=>{var n;(n=B.value)===null||n===void 0||n.focusInput()},blur:()=>{var n;(n=B.value)===null||n===void 0||n.blur()},blurInput:()=>{var n;(n=B.value)===null||n===void 0||n.blurInput()}},Ne=P(()=>{const{self:{menuBoxShadow:n}}=f.value;return{"--n-menu-box-shadow":n}}),se=v?nn("select",void 0,Ne,e):void 0;return Object.assign(Object.assign({},Ue),{mergedStatus:ce,mergedClsPrefix:a,mergedBordered:d,namespace:u,treeMate:F,isMounted:Xn(),triggerRef:B,menuRef:G,pattern:C,uncontrolledShow:W,mergedShow:E,adjustedTo:Ze(e),uncontrolledValue:i,mergedValue:z,followerRef:oe,localizedPlaceholder:me,selectedOption:X,selectedOptions:we,mergedSize:Re,mergedDisabled:re,focused:_,activeWithoutMenuOpen:ae,inlineThemeDisabled:v,onTriggerInputFocus:Te,onTriggerInputBlur:Pe,handleTriggerOrMenuResize:He,handleMenuFocus:ze,handleMenuBlur:ke,handleMenuTabOut:_e,handleTriggerClick:Me,handleToggle:Q,handleDeleteOption:t,handlePatternInput:N,handleClear:je,handleTriggerBlur:ve,handleTriggerFocus:he,handleKeydown:$e,handleMenuAfterLeave:xe,handleMenuClickOutside:Ce,handleMenuScroll:Ke,handleMenuKeydown:$e,handleMenuMousedown:We,mergedTheme:f,cssVars:v?void 0:Ne,themeClass:se?.themeClass,onRender:se?.onRender})},render(){return r("div",{class:`${this.mergedClsPrefix}-select`},r(nt,null,{default:()=>[r(tt,null,{default:()=>r(Tt,{ref:"triggerRef",inlineThemeDisabled:this.inlineThemeDisabled,status:this.mergedStatus,inputProps:this.inputProps,clsPrefix:this.mergedClsPrefix,showArrow:this.showArrow,maxTagCount:this.maxTagCount,ellipsisTagPopoverProps:this.ellipsisTagPopoverProps,bordered:this.mergedBordered,active:this.activeWithoutMenuOpen||this.mergedShow,pattern:this.pattern,placeholder:this.localizedPlaceholder,selectedOption:this.selectedOption,selectedOptions:this.selectedOptions,multiple:this.multiple,renderTag:this.renderTag,renderLabel:this.renderLabel,filterable:this.filterable,clearable:this.clearable,disabled:this.mergedDisabled,size:this.mergedSize,theme:this.mergedTheme.peers.InternalSelection,labelField:this.labelField,valueField:this.valueField,themeOverrides:this.mergedTheme.peerOverrides.InternalSelection,loading:this.loading,focused:this.focused,onClick:this.handleTriggerClick,onDeleteOption:this.handleDeleteOption,onPatternInput:this.handlePatternInput,onClear:this.handleClear,onBlur:this.handleTriggerBlur,onFocus:this.handleTriggerFocus,onKeydown:this.handleKeydown,onPatternBlur:this.onTriggerInputBlur,onPatternFocus:this.onTriggerInputFocus,onResize:this.handleTriggerOrMenuResize,ignoreComposition:this.ignoreComposition},{arrow:()=>{var e,a;return[(a=(e=this.$slots).arrow)===null||a===void 0?void 0:a.call(e)]}})}),r(ot,{ref:"followerRef",show:this.mergedShow,to:this.adjustedTo,teleportDisabled:this.adjustedTo===Ze.tdkey,containerClass:this.namespace,width:this.consistentMenuWidth?"target":void 0,minWidth:"target",placement:this.placement},{default:()=>r(vn,{name:"fade-in-scale-up-transition",appear:this.isMounted,onAfterLeave:this.handleMenuAfterLeave},{default:()=>{var e,a,d;return this.mergedShow||this.displayDirective==="show"?((e=this.onRender)===null||e===void 0||e.call(this),pt(r(St,Object.assign({},this.menuProps,{ref:"menuRef",onResize:this.handleTriggerOrMenuResize,inlineThemeDisabled:this.inlineThemeDisabled,virtualScroll:this.consistentMenuWidth&&this.virtualScroll,class:[`${this.mergedClsPrefix}-select-menu`,this.themeClass,(a=this.menuProps)===null||a===void 0?void 0:a.class],clsPrefix:this.mergedClsPrefix,focusable:!0,labelField:this.labelField,valueField:this.valueField,autoPending:!0,nodeProps:this.nodeProps,theme:this.mergedTheme.peers.InternalSelectMenu,themeOverrides:this.mergedTheme.peerOverrides.InternalSelectMenu,treeMate:this.treeMate,multiple:this.multiple,size:this.menuSize,renderOption:this.renderOption,renderLabel:this.renderLabel,value:this.mergedValue,style:[(d=this.menuProps)===null||d===void 0?void 0:d.style,this.cssVars],onToggle:this.handleToggle,onScroll:this.handleMenuScroll,onFocus:this.handleMenuFocus,onBlur:this.handleMenuBlur,onKeydown:this.handleMenuKeydown,onTabOut:this.handleMenuTabOut,onMousedown:this.handleMenuMousedown,show:this.mergedShow,showCheckmark:this.showCheckmark,resetMenuOnOptionsChange:this.resetMenuOnOptionsChange,scrollbarProps:this.scrollbarProps}),{empty:()=>{var u,v;return[(v=(u=this.$slots).empty)===null||v===void 0?void 0:v.call(u)]},header:()=>{var u,v;return[(v=(u=this.$slots).header)===null||v===void 0?void 0:v.call(u)]},action:()=>{var u,v;return[(v=(u=this.$slots).action)===null||v===void 0?void 0:v.call(u)]}}),this.displayDirective==="show"?[[Un,this.mergedShow],[dn,this.handleMenuClickOutside,void 0,{capture:!0}]]:[[dn,this.handleMenuClickOutside,void 0,{capture:!0}]])):null}})})]}))}});export{Ct as F,Xt as N,St as a,Pt as c,Je as m};
