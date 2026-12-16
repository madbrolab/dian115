# 液态玻璃 v1 · 插件页面

在 ESM 的 `mount(element, ctx)` 或 HTML 的 `window.DIAN115Plugin` 上读取 `ctx.ui?.styles?.liquidGlass?.v1`。这是宿主为当前构建生成的模块地址。直接 `import(url)`，不要拼接路径、保存跨版本地址、复制控制台代码或依赖宿主内部选择器。

| 目标 | 接入方式 |
| --- | --- |
| 保留插件原有设计 | 无需调用任何新入口 |
| 保留瓷白与石墨灰公共样式 | [Porcelain v1](ui-porcelain.md) 仍为 `ctx.ui?.styles?.porcelain?.v1`，原有类名和函数不变 |
| 沿用自己的框架与 DOM | 使用 `mount(root, ctx, { components: false })`，按需使用公共变量、样式类及动效 |
| 使用主控制台的通用组件 | 使用 `mount(root, ctx)` 和 `ui.render(h => …)`，由宿主加载渲染器，插件无需打包 Vue 或组件库 |

样式和动效只面向页面。后台任务和 HTTP 处理器没有 DOM。接入不增加权限，不影响安装、更新、商店资格和任务逻辑。这个可选入口通过能力检测发现，不单独提高清单 `requires.api`。老宿主或资源加载失败时继续显示原界面，或者提供带返回按钮的明确提示。

## 最小 ESM 页面

```js
export async function mount(element, ctx) {
  const root = document.createElement('section')
  element.append(root)
  const back = () => ctx.navigation.close()
  const url = ctx.ui?.styles?.liquidGlass?.v1
  let ui
  try {
    if (!url) throw new Error('当前宿主未提供液态玻璃 v1')
    const glass = await import(url)
    ui = await glass.mount(root, ctx)
    let enabled = true
    function view(h) {
      return h('Card', { title: '提醒设置' }, [
        h('div', { class: 'dg-row' }, [
          h('Button', { onClick: back }, '返回插件中心'),
          ctx.navigation.openSidebar && h('Button', { onClick: () => ctx.navigation.openSidebar() }, '主菜单'),
          h('Switch', {
            value: enabled, 'aria-label': '打开提醒',
            'onUpdate:value': value => { enabled = value; ui.render(view) }
          }),
          h('ActionButton', { onClick: () => ui.toast(enabled ? '提醒已开启' : '提醒已关闭') }, '预览')
        ])
      ])
    }
    ui.render(view)
  } catch (error) {
    ui?.dispose()
    if (!ctx.signal?.aborted) {
      const button = document.createElement('button')
      button.textContent = '返回插件中心'
      button.onclick = back
      root.replaceChildren(button, document.createTextNode(error.message))
    }
  }
  return () => { ui?.dispose(); root.remove() }
}
```

完整示例见[我的片单](../examples/ui-liquid-glass/README.md)。HTML 页面在自己的文档中执行 `import(url)`，用 `window.DIAN115Plugin` 作为 ctx，在文档内的专用容器挂载。可在模块脚本中调用，亦可监听 `dian115:ready`。ESM 与 HTML 共享相同的接口。不要在宿主窗口加载组件后把另一个窗口的节点传进去。

## 模块和生命周期

[SDK 类型声明](../examples/sdk/liquid-glass.d.ts) 导出 `LiquidGlassV1`、`GlassUI`、`GlassSession`、`GlassFactory`、`GlassComponent`、`GlassOptions`、`GlassEffect`。TypeScript 可以使用 `const glass: LiquidGlassV1 = await import(url)`。使用打包工具时，请保留运行时动态导入。

| 接口 | 约定 |
| --- | --- |
| `version`、`components`、`effects` | 版本为 1。后两项为可用名称的只读数组 |
| `await mount(root, ctx, options?)` | 在当前文档的独立 HTMLElement 内加载。已有内容保留。不要使用 html、body，避免与其他会话的根节点重合或嵌套 |
| `components: false` | 仅初始化样式、主题、动效和生命周期，返回 GlassSession。默认加载组件并返回 GlassUI |
| `effects: false` | 关闭自动折射、内容入场和浮层交互增强。保留样式、控件和显式调用的动效。仅需减弱或停用动画时选择 motion，滑动确认仍可用 |
| `ui.theme`、`ui.mode` | 实时明暗主题与有效动效等级。主题跟随宿主。动效取插件请求、宿主与系统偏好中较弱者 |
| `motion`、`ui.setMotion(value)` | 可用 `host`、`full`、`subtle`、`off`，默认 host。插件设置只在本会话生效 |
| `ctx.ui?.motion?.mode`、`ctx.ui?.motion?.subscribe(fn)` | 独立订阅宿主动效。回调立即收到 full、subtle 或 off，返回取消订阅函数。自定义动画也应尊重系统减少动态偏好 |
| `ui.dispose()` | 可重复调用，停止观察、动画与订阅，清除渲染器、浮层并恢复根节点属性。ctx.signal 中止时自动清理。插件自己创建的节点、计时器和请求仍需清理 |
| `createStyles()` | 同步返回作用域 CSS 字符串。mount 已管理共享样式，通常不必再插入。单独使用 CSS 时需要自己准备主题变量和根节点标记，建议用下方轻量挂载 |

## 为现有页面使用样式和动效

```js
const glass = await import(ctx.ui.styles.liquidGlass.v1)
const ui = await glass.mount(root, ctx, { components: false })
const button = document.createElement('button')
button.className = 'dg-button dg-primary'
button.textContent = '刷新'
root.append(button)
button.onclick = () => ui.animate(button, 'press')
// 页面卸载时调用 ui.dispose() 并清理自己创建的内容。
```

| 公开类 | 作用 |
| --- | --- |
| `dg-canvas`、`dg-card`、`dg-surface`、`dg-floating` | 页面背景、可交互卡片、普通面板和带模糊的浮层材质 |
| `dg-toolbar`、`dg-actions`、`dg-grid`、`dg-row` | 工具栏、靠右的操作组、响应式网格和可换行横排 |
| `dg-button`、`dg-primary`、`dg-input`、`dg-badge` | 原生按钮、主按钮修饰、输入框、标记 |
| `data-page-reveal`、`data-liquid-pane` | 首次进入可见区域、面板重新显示时的入场效果 |
| `data-liquid-skip` | 局部排除自动折射和交互增强，例如播放器和自绘画布 |

会话管理 `data-dian-glass="v1"`、`data-theme` 和 `data-motion`。类放在根节点内的子元素上。可复用 `--dg-canvas`、`--dg-panel`、`--dg-floating`、`--dg-well`、`--dg-cap`、`--dg-shine`、`--dg-blur`、`--dg-spring`、`--dg-rim`、`--dg-shadow`、`--dg-text`、`--dg-muted`、`--dg-accent`。混用瓷配色与液态玻璃时使用相邻的独立区域。ESM 和宿主共用一份文档，插件自有 CSS 仍须限制在自己的根节点。

## 渲染与组件目录

`ui.render(view)` 调用 `view(h)`。用 `h(名称, 属性或 null, 子节点或插槽)` 创建节点，返回单节点或数组。名称区分大小写。小写标签是原生元素。普通字符串按文本渲染。自定义状态更新后再次调用 `ui.render(view)`，列表用稳定的 key。插槽对象使用 `{ default: () => …, trigger: () => … }`。渲染器拥有自己的节点，避免在别的框架内同时管理这些节点。

### 基础组件

以下名称使用 Naive UI 对应组件的属性与插槽习惯，调用时不加 N 前缀。例如 `Button` 支持 type、disabled、loading、onClick，`Switch` 和 `Select` 使用 value 与 `'onUpdate:value'`，`Checkbox` 使用 checked 与 `'onUpdate:checked'`。弹窗使用 show 与 `'onUpdate:show'`。浮层挂在当前插件的容器内。

- `Alert`、`AutoComplete`、`Avatar`、`BackTop`、`Badge`、`Breadcrumb`、`BreadcrumbItem`、`Button`、`ButtonGroup`、`Card`
- `Cascader`、`Checkbox`、`CheckboxGroup`、`Code`、`Collapse`、`CollapseItem`、`ColorPicker`、`DataTable`、`DatePicker`、`Descriptions`
- `DescriptionsItem`、`Dialog`、`Divider`、`Drawer`、`DrawerContent`、`Dropdown`、`DynamicInput`、`DynamicTags`、`Ellipsis`、`Empty`
- `Form`、`FormItem`、`Gi`、`Grid`、`GridItem`、`Icon`、`Image`、`ImageGroup`、`Input`、`InputGroup`
- `InputGroupLabel`、`InputNumber`、`Layout`、`LayoutContent`、`LayoutFooter`、`LayoutHeader`、`LayoutSider`、`List`、`ListItem`、`Log`
- `Menu`、`Mention`、`Modal`、`NumberAnimation`、`Pagination`、`Popconfirm`、`Popover`、`Progress`、`Radio`、`RadioButton`
- `RadioGroup`、`Rate`、`Result`、`Scrollbar`、`Select`、`Skeleton`、`Slider`、`Space`、`Spin`、`Statistic`
- `Step`、`Steps`、`Switch`、`Tab`、`TabPane`、`Table`、`Tabs`、`Tag`、`Text`、`Thing`
- `TimePicker`、`Timeline`、`TimelineItem`、`Tooltip`、`Tree`、`TreeSelect`、`Upload`、`UploadDragger`、`VirtualList`、`Watermark`

### 控制台通用组件

- `AppCardHeading`、`AppDataTable`、`AppDateTimePicker`、`AppDrawer`、`AppEmptyState`
- `AppFormField`、`AppFormGrid`、`AppIconButton`、`AppMetricGroup`、`AppMetricItem`
- `AppModal`、`AppPageHeader`、`AppPaginationBar`、`AppSaveBar`、`AppSectionNav`
- `AppSegmentControl`、`AppSegmentTabs`、`AppSettingRow`、`AppSurface`、`AppToolbar`

页头 `AppPageHeader` 使用 title、description 和 actions 插槽，插件自行提供返回与手机菜单。统计项使用 label 与 value。分段选择 `AppSegmentControl` 传入 label、options、modelValue 和 `'onUpdate:modelValue'`。表格使用 columns、data 和 rowKey。公共卡片弹窗和抽屉使用 title、show、busy、`'onUpdate:show'` 和 footer 插槽。带滚轮的日期时间输入传入 `type: 'datetime'` 和毫秒时间戳。

### 列表、内容和过渡

| 名称 | 使用方式 |
| --- | --- |
| `CacheStatGrid`、`CacheStatCard` | 用 cols 指定网格列数，在 Gi 内放带 label、value、tone 的统计卡片 |
| `CacheTabShell`、`CacheToolbar` | 带 title 和 header-extra 插槽的分区，以及按窄屏宽度换行的工具栏 |
| `CalendarDateInput` | value 为 yyyy-MM-dd 字符串，使用 `'onUpdate:value'`。允许只输入年或年月时传 allowPartial |
| `MediaLibrarySelect` | options 由插件传入，value 为已选字符串数组。全选限本次提供的选项，不访问宿主媒体库 |
| `MediaPosterGrid` | items 每项含唯一 id，使用 `{ card: ({ item }) => h('Card', { title: item.title }) }`。loading 可显示带流光的占位图。也可在原生布局中使用 `poster-card-grid` 和 `sub-card` |
| `ChatMarkdown`、`ResourceBadgeIcon` | 分别传入 content 与 src、alt。仅显示插件提供的内容，图片使用原地址。外部图片会产生网络请求 |
| `Transition`、`TransitionGroup` | name 选 `page`、`selection` 或 `feedback`。前者用一个随状态改变 key 的子节点，后者为每个列表项指定 key |

### 交互组件与反馈

| 名称 | 用法 |
| --- | --- |
| `ActionButton` | 主操作按钮，带按压融入的箭头。支持 Button 属性 |
| `Search` | 带清除操作的搜索输入。搜索范围、建议和数据源由插件提供 |
| `SlideConfirm` | positive、negative、onConfirm、onCancel、disabled、loading。滑到底并松开或点击确认按钮时触发同一回调。滑动手势是辅助操作 |
| `DateReel` | mode 为 date、time 或 datetime。传 value、disabled、onPick。onPick 收到确认后的毫秒时间戳，取消不提交 |
| `Accordion`、`AccordionItem` | 用 name 和 title 标识折叠项，可在父级设置 defaultExpandedNames |
| `DropdownMenu` | options 使用 label、key，onSelect 接收 key。默认插槽返回触发按钮 |
| `ui.toast(text, tone?)`、`ui.notify(title, content, tone?)` | 轻提示和通知，返回关闭函数。tone 可选 info、success、warning、error |
| `await ui.confirm(text, options?)` | 仅确认返回 true，取消、关闭或卸载返回 false。可传 title、positive、negative 和 tone |

### 动效

按钮按压、卡片边缘、徽标流光、选中透镜、滑块拖动、开关、勾选、下拉展开、折叠和通知反馈随组件自动启用。`ui.animate(target, name, origin?)` 可主动播放下列效果，返回取消函数。目标和可选的触发节点必须在当前根节点内。

| 名称 | 用途 |
| --- | --- |
| `sweep`、`ripple` | 页面扫光、从触发点扩散 |
| `unfold`、`slide`、`reveal` | 从按钮展开、横向切入、内容浮现 |
| `press`、`pulse` | 按压回弹、状态强调 |
| `toast`、`dismiss` | 消息入场、离开反馈。播放结束不改变业务状态或删除节点 |

关闭动效时直接显示最终状态。轻柔模式减少位移。无 WebGL2 或减少透明度时保留 CSS 控件和操作。浏览器原生文件选择器、系统提示及控制台专属业务服务不属于组件接口。组件不代替任务提交、权限判断或错误处理。

请按照[页面与主题](ui-theme.md)检查窄屏、键盘操控、明暗切换、卸载和重复进入。不要把业务提交绑定到动画完成事件。
