import{T as C}from"./runtime-dom.esm-bundler-DJ39wY1-.js";import{e as S,y as x}from"./light-COPXbO7S.js";import{f as w}from"./fade-in.cssr-DBYJpWoJ.js";import{b as f,c,a as h,u as T,e as v,f as $,ag as k,z as R}from"./light-DKVm3JJi.js";import{w as O}from"./theme-CFaBscv9.js";import{u as j}from"./use-compitable-EcmuYmTs.js";import{d as B,s as o,u as N,i as u}from"./runtime-core.esm-bundler-zLWekKGG.js";import{r as P}from"./reactivity.esm-bundler-CwTSkzQO.js";const V=f([f("@keyframes spin-rotate",`
 from {
 transform: rotate(0);
 }
 to {
 transform: rotate(360deg);
 }
 `),c("spin-container",`
 position: relative;
 `,[c("spin-body",`
 position: absolute;
 top: 50%;
 left: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[w()])]),c("spin-body",`
 display: inline-flex;
 align-items: center;
 justify-content: center;
 flex-direction: column;
 `),c("spin",`
 display: inline-flex;
 height: var(--n-size);
 width: var(--n-size);
 font-size: var(--n-size);
 color: var(--n-color);
 `,[h("rotate",`
 animation: spin-rotate 2s linear infinite;
 `)]),c("spin-description",`
 display: inline-block;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 margin-top: 8px;
 `),c("spin-content",`
 opacity: 1;
 transition: opacity .3s var(--n-bezier);
 pointer-events: all;
 `,[h("spinning",`
 user-select: none;
 -webkit-user-select: none;
 pointer-events: none;
 opacity: var(--n-opacity-spinning);
 `)])]),I={small:20,medium:18,large:16},W=Object.assign(Object.assign(Object.assign({},v.props),{contentClass:String,contentStyle:[Object,String],description:String,size:{type:[String,Number],default:"medium"},show:{type:Boolean,default:!0},rotate:{type:Boolean,default:!0},spinning:{type:Boolean,validator:()=>!0,default:void 0},delay:Number}),x),Y=B({name:"Spin",props:W,slots:Object,setup(e){const{mergedClsPrefixRef:r,inlineThemeDisabled:t}=T(e),s=v("Spin","-spin",V,O,e,r),d=u(()=>{const{size:i}=e,{common:{cubicBezierEaseInOut:a},self:m}=s.value,{opacitySpinning:y,color:g,textColor:b}=m,z=typeof i=="number"?k(i):m[R("size",i)];return{"--n-bezier":a,"--n-opacity-spinning":y,"--n-size":z,"--n-color":g,"--n-text-color":b}}),n=t?$("spin",u(()=>{const{size:i}=e;return typeof i=="number"?String(i):i[0]}),d,e):void 0,p=j(e,["spinning","show"]),l=P(!1);return N(i=>{let a;if(p.value){const{delay:m}=e;if(m){a=window.setTimeout(()=>{l.value=!0},m),i(()=>{clearTimeout(a)});return}}l.value=p.value}),{mergedClsPrefix:r,active:l,mergedStrokeWidth:u(()=>{const{strokeWidth:i}=e;if(i!==void 0)return i;const{size:a}=e;return I[typeof a=="number"?"medium":a]}),cssVars:t?void 0:d,themeClass:n?.themeClass,onRender:n?.onRender}},render(){var e,r;const{$slots:t,mergedClsPrefix:s,description:d}=this,n=t.icon&&this.rotate,p=(d||t.description)&&o("div",{class:`${s}-spin-description`},d||((e=t.description)===null||e===void 0?void 0:e.call(t))),l=t.icon?o("div",{class:[`${s}-spin-body`,this.themeClass]},o("div",{class:[`${s}-spin`,n&&`${s}-spin--rotate`],style:t.default?"":this.cssVars},t.icon()),p):o("div",{class:[`${s}-spin-body`,this.themeClass]},o(S,{clsPrefix:s,style:t.default?"":this.cssVars,stroke:this.stroke,"stroke-width":this.mergedStrokeWidth,radius:this.radius,scale:this.scale,class:`${s}-spin`}),p);return(r=this.onRender)===null||r===void 0||r.call(this),t.default?o("div",{class:[`${s}-spin-container`,this.themeClass],style:this.cssVars},o("div",{class:[`${s}-spin-content`,this.active&&`${s}-spin-content--spinning`,this.contentClass],style:this.contentStyle},t),o(C,{name:"fade-in-transition"},{default:()=>this.active?l:null})):l}});export{Y as N};
