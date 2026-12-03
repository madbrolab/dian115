import{b as o,c as a,ae as oo,a as l,g as d,L as eo,M as ro,C as v,u as to,e as k,k as no,f as ao,ai as f,m as io,z,A as lo}from"./light-DKVm3JJi.js";import{S as so}from"./Scrollbar-DSzZ5VJp.js";import{a as co,x as bo}from"./light-COPXbO7S.js";import{k as go}from"./keysOf-HiGXOwLp.js";import{d as vo,s,i as S}from"./runtime-core.esm-bundler-zLWekKGG.js";const y=a("card-content",`
 flex: 1;
 min-width: 0;
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
`),fo=o([a("card",`
 font-size: var(--n-font-size);
 line-height: var(--n-line-height);
 display: flex;
 flex-direction: column;
 width: 100%;
 box-sizing: border-box;
 position: relative;
 border-radius: var(--n-border-radius);
 background-color: var(--n-color);
 color: var(--n-text-color);
 word-break: break-word;
 transition: 
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[oo({background:"var(--n-color-modal)"}),l("hoverable",[o("&:hover","box-shadow: var(--n-box-shadow);")]),l("content-segmented",[o(">",[a("card-content",`
 padding-top: var(--n-padding-bottom);
 `),d("content-scrollbar",[o(">",[a("scrollbar-container",[o(">",[a("card-content",`
 padding-top: var(--n-padding-bottom);
 `)])])])])])]),l("content-soft-segmented",[o(">",[a("card-content",`
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `),d("content-scrollbar",[o(">",[a("scrollbar-container",[o(">",[a("card-content",`
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `)])])])])])]),l("footer-segmented",[o(">",[d("footer",`
 padding-top: var(--n-padding-bottom);
 `)])]),l("footer-soft-segmented",[o(">",[d("footer",`
 padding: var(--n-padding-bottom) 0;
 margin: 0 var(--n-padding-left);
 `)])]),o(">",[a("card-header",`
 box-sizing: border-box;
 display: flex;
 align-items: center;
 font-size: var(--n-title-font-size);
 padding:
 var(--n-padding-top)
 var(--n-padding-left)
 var(--n-padding-bottom)
 var(--n-padding-left);
 `,[d("main",`
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 min-width: 0;
 color: var(--n-title-text-color);
 `),d("extra",`
 display: flex;
 align-items: center;
 font-size: var(--n-font-size);
 font-weight: 400;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),d("close",`
 margin: 0 0 0 8px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),d("action",`
 box-sizing: border-box;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 background-clip: padding-box;
 background-color: var(--n-action-color);
 `),y,a("card-content",[o("&:first-child",`
 padding-top: var(--n-padding-bottom);
 `)]),d("content-scrollbar",`
 display: flex;
 flex-direction: column;
 `,[o(">",[a("scrollbar-container",[o(">",[y])])]),o("&:first-child >",[a("scrollbar-container",[o(">",[a("card-content",`
 padding-top: var(--n-padding-bottom);
 `)])])])]),d("footer",`
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
 `,[o("&:first-child",`
 padding-top: var(--n-padding-bottom);
 `)]),d("action",`
 background-color: var(--n-action-color);
 padding: var(--n-padding-bottom) var(--n-padding-left);
 border-bottom-left-radius: var(--n-border-radius);
 border-bottom-right-radius: var(--n-border-radius);
 `)]),a("card-cover",`
 overflow: hidden;
 width: 100%;
 border-radius: var(--n-border-radius) var(--n-border-radius) 0 0;
 `,[o("img",`
 display: block;
 width: 100%;
 `)]),l("bordered",`
 border: 1px solid var(--n-border-color);
 `,[o("&:target","border-color: var(--n-color-target);")]),l("action-segmented",[o(">",[d("action",[o("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)])])]),l("content-segmented, content-soft-segmented",[o(">",[a("card-content",`
 transition: border-color 0.3s var(--n-bezier);
 `,[o("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)]),d("content-scrollbar",`
 transition: border-color 0.3s var(--n-bezier);
 `,[o("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)])])]),l("footer-segmented, footer-soft-segmented",[o(">",[d("footer",`
 transition: border-color 0.3s var(--n-bezier);
 `,[o("&:not(:first-child)",`
 border-top: 1px solid var(--n-border-color);
 `)])])]),l("embedded",`
 background-color: var(--n-color-embedded);
 `)]),eo(a("card",`
 background: var(--n-color-modal);
 `,[l("embedded",`
 background-color: var(--n-color-embedded-modal);
 `)])),ro(a("card",`
 background: var(--n-color-popover);
 `,[l("embedded",`
 background-color: var(--n-color-embedded-popover);
 `)]))]),$={title:[String,Function],contentClass:String,contentStyle:[Object,String],contentScrollable:Boolean,headerClass:String,headerStyle:[Object,String],headerExtraClass:String,headerExtraStyle:[Object,String],footerClass:String,footerStyle:[Object,String],embedded:Boolean,segmented:{type:[Boolean,Object],default:!1},size:String,bordered:{type:Boolean,default:!0},closable:Boolean,hoverable:Boolean,role:String,onClose:[Function,Array],tag:{type:String,default:"div"},cover:Function,content:[String,Function],footer:Function,action:Function,headerExtra:Function,closeFocusable:Boolean},zo=go($),mo=Object.assign(Object.assign({},k.props),$),So=vo({name:"Card",props:mo,slots:Object,setup(t){const u=()=>{const{onClose:n}=t;n&&io(n)},{inlineThemeDisabled:m,mergedClsPrefixRef:r,mergedRtlRef:x,mergedComponentPropsRef:b}=to(t),h=k("Card","-card",fo,bo,t,r),C=no("Card",x,r),c=S(()=>{var n,g;return t.size||((g=(n=b?.value)===null||n===void 0?void 0:n.Card)===null||g===void 0?void 0:g.size)||"medium"}),i=S(()=>{const n=c.value,{self:{color:g,colorModal:p,colorTarget:w,textColor:B,titleTextColor:E,titleFontWeight:R,borderColor:_,actionColor:P,borderRadius:F,lineHeight:O,closeIconColor:j,closeIconColorHover:M,closeIconColorPressed:T,closeColorHover:I,closeColorPressed:V,closeBorderRadius:H,closeIconSize:N,closeSize:L,boxShadow:A,colorPopover:K,colorEmbedded:W,colorEmbeddedModal:D,colorEmbeddedPopover:q,[z("padding",n)]:G,[z("fontSize",n)]:J,[z("titleFontSize",n)]:Q},common:{cubicBezierEaseInOut:U}}=h.value,{top:X,left:Y,bottom:Z}=lo(G);return{"--n-bezier":U,"--n-border-radius":F,"--n-color":g,"--n-color-modal":p,"--n-color-popover":K,"--n-color-embedded":W,"--n-color-embedded-modal":D,"--n-color-embedded-popover":q,"--n-color-target":w,"--n-text-color":B,"--n-line-height":O,"--n-action-color":P,"--n-title-text-color":E,"--n-title-font-weight":R,"--n-close-icon-color":j,"--n-close-icon-color-hover":M,"--n-close-icon-color-pressed":T,"--n-close-color-hover":I,"--n-close-color-pressed":V,"--n-border-color":_,"--n-box-shadow":A,"--n-padding-top":X,"--n-padding-bottom":Z,"--n-padding-left":Y,"--n-font-size":J,"--n-title-font-size":Q,"--n-close-size":L,"--n-close-icon-size":N,"--n-close-border-radius":H}}),e=m?ao("card",S(()=>c.value[0]),i,t):void 0;return{rtlEnabled:C,mergedClsPrefix:r,mergedTheme:h,handleCloseClick:u,cssVars:m?void 0:i,themeClass:e?.themeClass,onRender:e?.onRender}},render(){const{segmented:t,bordered:u,hoverable:m,mergedClsPrefix:r,rtlEnabled:x,onRender:b,embedded:h,tag:C,$slots:c}=this;return b?.(),s(C,{class:[`${r}-card`,this.themeClass,h&&`${r}-card--embedded`,{[`${r}-card--rtl`]:x,[`${r}-card--content-scrollable`]:this.contentScrollable,[`${r}-card--content${typeof t!="boolean"&&t.content==="soft"?"-soft":""}-segmented`]:t===!0||t!==!1&&t.content,[`${r}-card--footer${typeof t!="boolean"&&t.footer==="soft"?"-soft":""}-segmented`]:t===!0||t!==!1&&t.footer,[`${r}-card--action-segmented`]:t===!0||t!==!1&&t.action,[`${r}-card--bordered`]:u,[`${r}-card--hoverable`]:m}],style:this.cssVars,role:this.role},v(c.cover,i=>{const e=this.cover?f([this.cover()]):i;return e&&s("div",{class:`${r}-card-cover`,role:"none"},e)}),v(c.header,i=>{const{title:e}=this,n=e?f(typeof e=="function"?[e()]:[e]):i;return n||this.closable?s("div",{class:[`${r}-card-header`,this.headerClass],style:this.headerStyle,role:"heading"},s("div",{class:`${r}-card-header__main`,role:"heading"},n),v(c["header-extra"],g=>{const p=this.headerExtra?f([this.headerExtra()]):g;return p&&s("div",{class:[`${r}-card-header__extra`,this.headerExtraClass],style:this.headerExtraStyle},p)}),this.closable&&s(co,{clsPrefix:r,class:`${r}-card-header__close`,onClick:this.handleCloseClick,focusable:this.closeFocusable,absolute:!0})):null}),v(c.default,i=>{const{content:e}=this,n=e?f(typeof e=="function"?[e()]:[e]):i;return n?this.contentScrollable?s(so,{class:`${r}-card__content-scrollbar`,contentClass:[`${r}-card-content`,this.contentClass],contentStyle:this.contentStyle},n):s("div",{class:[`${r}-card-content`,this.contentClass],style:this.contentStyle,role:"none"},n):null}),v(c.footer,i=>{const e=this.footer?f([this.footer()]):i;return e&&s("div",{class:[`${r}-card__footer`,this.footerClass],style:this.footerStyle,role:"none"},e)}),v(c.action,i=>{const e=this.action?f([this.action()]):i;return e&&s("div",{class:`${r}-card__action`,role:"none"},e)}))}});export{So as N,zo as a,$ as c};
