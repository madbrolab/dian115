# 推荐前端样式：瓷白与石墨灰

这是一套**建议使用、并非强制**的插件前端样式。希望页面与 DIAN115 主控制台一致时，可以采用全部文件、只复用配色，或按自己的产品需要调整。开发者可以使用其他布局、配色和组件库；是否采用这套样式不影响插件安装、更新、权限或商店资格。通用的页面生命周期、手机导航和容器适配仍见 [页面与主题](ui-theme.md)。

材质参考 [Glisse](https://glisse.kelvinzhang.ca/)，布局参考 [Apple 社区分析](https://github.com/VoltAgent/awesome-design-md/blob/2f5d1079d7401716c2fc6f49a7fa4e0974c28e61/design-md/apple/DESIGN.md)，并按宿主后台的信息密度调整。这里提供的是独立编写的公开 CSS 示例，不包含宿主组件实现；不是 Glisse React 组件，也不实现折射。Vue、原生 JavaScript 和 HTML 项目可直接采用，已有 React Glisse 项目则使用该库公开的属性和主题变量映射配色，避免改写库的内部样式。

本页的函数、路径和 `dp-*` 类继续保留。需要控制台交互组件、折射和动效时，另行加载[液态玻璃 v1](ui-liquid-glass.md)。两者按需独立接入，建议使用相邻容器。

## 可选的宿主公共入口

推荐愿意采用本风格的插件调用宿主的 **Porcelain v1**，公共配色与组件规则只由宿主维护，插件保留自身布局、业务组件和必要的局部覆盖。入口不自动加载、不改变未接入插件，也不是安装、权限或商店准入条件。

| 入口／文件 | 用途 |
| --- | --- |
| `ctx.ui?.styles.porcelain.v1` | 宿主注入的同源 ESM 地址，通常为 `/plugin-ui/porcelain/v1/index.js` |
| `createStyles(options?)` | 异步返回配色与组件 CSS 字符串；默认使用 `data-dian-ui="porcelain"` 与 `dp-*` 类 |
| `bindPorcelainTheme(root, ctx)` | 绑定宿主主题并提供 `dispose()` 与本地主题偏好 |
| `/plugin-ui/porcelain/v1/tokens.css` | 可单独引用的配色、圆角、间距、阴影和字体变量 |
| `/plugin-ui/porcelain/v1/components.css` | 可单独引用的公共组件样式 |

入口由宿主静态资源提供，不要求外网 CDN 或额外插件权限。v1 保持变量、角色与接口的兼容性；破坏性修改新增 v2，保留 v1。兼容性修正可以更新 v1，资源应正常重新验证缓存，不按永久不可变资源缓存。一次文档中复用已加载模块和 CSS；一个插件的卸载不取消其他插件的资源读取。

页面可以先检测 `ctx.ui?.styles?.porcelain?.v1`。旧页面桥或完整 HTML 可用 `new URL('/plugin-ui/porcelain/v1/index.js', document.baseURI).href` 定位同一个入口；这**不表示旧版宿主已有该资源**。未提供 v1 的宿主须先更新，或由开发者选择随包提供自己的兼容样式；加载失败应给出明确提示，不显示一页失去配色的控件。采用这套风格不会要求框架迁移或增加 React。

本目录的 [公开源文件](../examples/ui-porcelain/) 与宿主 v1 文件同步，含 [类型声明](../examples/ui-porcelain/index.d.ts)；也可复制到自己的插件，独立维护。请勿导入宿主内部 Vue 组件或其他插件资源。公开样式不是宿主组件实现。

## 配色与材质

| 语义变量 | 瓷白 | 石墨灰 |
| --- | --- | --- |
| `--dp-bg` 画布 | `#eeefed` | `#18191c` |
| `--dp-panel` 面板 | `#fdfefc` | `#24262a` |
| `--dp-recess` 凹槽 | `#f1f2ef` | `#1c1d20` |
| `--dp-hover` 悬停 | `#f2f4f7` | `#303238` |
| `--dp-selected` 选中胶囊 | `#fdfefc` | `#34363b` |
| `--dp-border` 边线 | `#e0e3dc` | `#383b41` |
| `--dp-text` 主文字 | `#25272c` | `#eef0f4` |
| `--dp-muted` 辅助文字 | `#606670` | `#b0b5bf` |
| `--dp-accent` 链接／选中提示 | `#315bba` | `#a9bfff` |
| `--dp-fill` 主操作 | `#292c32` | `#e4e7ec` |
| `--dp-on-fill` 主操作文字 | `#ffffff` | `#212328` |
| `--dp-success` 成功 | `#187c5b` | `#75dbb5` |
| `--dp-warning` 警告 | `#8e651e` | `#ebc583` |
| `--dp-danger` 危险／错误 | `#b33445` | `#ffadb8` |

面板用实色、1px 高光边缘、贴近阴影与柔和外阴影表达层次。控件不依赖背景模糊、装饰渐变或折射。主操作为中性实心按钮，蓝色用于链接与选中提示，危险操作使用语义色和明确文案。媒体海报、视频、图表和书籍内容可以保留自身颜色。

推荐面板圆角 20px、输入框 12px、按钮和分段导航为胶囊；间距以 8/12/16/24px 为主。页标题 28px/600，正文 13–14px，辅助说明 12px。小屏和粗指针主要操作至少 44px，编辑控件文字至少 16px，减少误触和输入时的页面缩放。

## 组件样式与宿主对应关系

这些是样式角色，不是宿主组件的导出名称。开发者负责表单绑定、弹窗开关、异步状态及键盘交互。

| 宿主视觉习惯 | 可选样式类 |
| --- | --- |
| 公共页头 | `dp-page-header`、`dp-heading` |
| 面板、工具栏 | `dp-surface`、`dp-toolbar` |
| 按钮 | `dp-button`，组合 `dp-primary` / `dp-danger` / `dp-icon-button` |
| 分段／分区导航 | `dp-segments`、`dp-segment`；原生按钮配合 `aria-pressed` 或符合实际语义的选中属性 |
| 输入、搜索 | `dp-field`、`dp-search` |
| 统计卡 | `dp-metrics`、`dp-metric`、`dp-metric-value` |
| 表格 | `dp-table-wrap`、`dp-table`；横向滚动留在包裹元素内 |
| 弹窗 | `dp-dialog`、`dp-dialog-header`、`dp-dialog-footer`；建议使用原生 `dialog` |

可保留项目原有组件，按上述角色添加类或建立局部适配层。页面内容组织由插件自行决定，例如番剧日历、资源卡片、书籍列表、任务和配置表单无需使用相同布局。

## ESM / Vue 接入

按需动态加载宿主提供的 ESM。Vite 等构建器要保留运行时 URL，避免把宿主公共样式重新打进插件：

```js
export async function mount(element, ctx) {
  const url = ctx.ui?.styles?.porcelain?.v1
  if (!url) throw new Error('当前宿主未提供公共样式 v1，请先更新宿主')
  const { createStyles, bindPorcelainTheme } = await import(/* @vite-ignore */ url)
  const css = await createStyles()
  ctx.signal?.throwIfAborted()
  const root = document.createElement('section')
  const style = document.createElement('style')
  style.textContent = css
  const view = document.createElement('div')
  root.append(style, view)
  element.append(root)
  const theme = bindPorcelainTheme(root, ctx)
  // 在 view 内挂载 Vue 或创建页面，使用 dp-* 类；局部布局样式放在公共样式之后。
  // Vue 应挂载到 view，避免清空包含公共 style 的 root。
  return () => { theme.dispose(); root.remove() }
}
```

资源加载完成后再挂载页面，避免闪烁和卸载后的迟到挂载。清理时卸载框架、样式节点、监听和订阅；页面请求继续使用 `ctx.signal`。

```html
<header class="dp-page-header">
  <div><h1 class="dp-heading">我的订阅</h1><p>查看进度与待处理内容</p></div>
  <button class="dp-button dp-primary" type="button">新增订阅</button>
</header>
<nav class="dp-segments" aria-label="订阅筛选">
  <button class="dp-segment" type="button" aria-pressed="true">全部</button>
  <button class="dp-segment" type="button" aria-pressed="false">进行中</button>
</nav>
```

CSS 仅在 `data-dian-ui="porcelain"` 范围生效。ESM 页面将此标记放在自己的根节点，不标记宿主 `html` / `body`。弹层继续留在插件节点内，使用原生顶层弹窗也能继承变量。清理时同时卸载框架、事件和页面请求。

## 完整 HTML 接入

在自己的文档中声明 `<meta name="color-scheme" content="light dark">`，收到 `window.DIAN115Plugin` 后使用相同的 `createStyles()`，把返回值写入自己的 `style` 节点，再调用 `bindPorcelainTheme(document.documentElement, window.DIAN115Plugin)`。这是 iframe 内自己的 `html`，不会更改宿主。也可用两个 `link` 直接引用上述 v1 CSS 路径，并单独绑定主题；使用 `document.baseURI` 解析地址，避免把 `about:srcdoc` 当作接口根。

主题以宿主 `ctx.theme.mode` / `subscribe` 为准，同时接收字符串和 `{mode}` 值，浅深模式变化立即更新。`color-scheme` 随所选主题同步，浏览器原生输入和滚动条也随之变化；不要仅依赖 iframe 内的 `prefers-color-scheme` 推断宿主选择。没有宿主变量时使用文件里的静态配色；设置本地明暗偏好时使用对应静态配色，避免继承另一主题的文字颜色。

## 已有组件的局部适配

已有项目不必把所有组件改名。`createStyles` 可接受以下选择器配置，将公共角色映射到现有组件，并返回相同作用域内的 CSS：

```js
const css = await createStyles({
  root: '.my-plugin',
  dark: '.my-plugin[data-mode="dark"]',
  followHost: '.my-plugin',
  followHostDark: '.my-plugin[data-mode="dark"]',
  roles: { heading: 'h1', surface: '.card', button: '.button', primary: '.button.primary' }
})
```

`roles` 未传时保留全部 `dp-*` 类；传入时只为列出的角色适配，不会给其他角色套样式。选择器来自插件静态代码，不能用外部输入拼接。`root` 及明暗选择器必须限定在该插件自己的根节点；ESM 不得使用宿主 `:root`、`html`、`body`，完整 HTML 可以使用自己文档的 `:root`。原有业务变量可在根节点映射为 `--my-text: var(--dp-text)`，布局覆盖放在公共样式之后。新插件优先直接使用 `dp-*` 类，通常不需要此适配层。

## 交互与验证建议

- 保留可见的返回和手机主菜单入口，沿用宿主导航 API；满高布局依赖挂载容器，不重复增加宿主安全区。
- 保留控件的加载、错误、禁用、选中状态和可访问名称。样式类不会替代这些行为。原生复选框等通过 `accent-color` 着色，不支持时保留浏览器默认控件。
- 示例沿用宿主的手动输入与焦点外观偏好，不主动聚焦输入框。键盘操作、选中状态和关闭弹层后的焦点恢复仍需保留；有不同辅助需求时可以在插件内部增加焦点提示。
- 本地检查明暗主题、320px/390px 与桌面宽度、长标题、加载／错误状态、弹窗操作可达性和减少动态效果。浏览器模拟与真机验证应分别记录；真机操作仅在用户当前明确要求时进行。

采用其他视觉方案同样受支持。这份文件提供推荐样式，不新增平台准入条件。
