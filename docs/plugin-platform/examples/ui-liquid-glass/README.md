# 我的片单

这个示例使用宿主的[液态玻璃 v1](../../reference/ui-liquid-glass.md)，不依赖 npm、后台任务、第三方服务或额外权限。片单和偏好只保留到关页。

## 使用

1. 默认入口是 `ui/page.js`，由宿主调用 `mount(element, ctx)`。要试完整 HTML，把 `plugin.json` 中的 `ui.entry` 改为 `ui/index.html`，保留同目录的 page.js。两种入口共用一份界面代码。
2. 在插件平台文档目录运行 `node conformance/project-check.mjs examples/ui-liquid-glass`，然后按[快速开始](../../guides/quickstart.md)在支持该入口的宿主中运行。直接双击 HTML 文件没有页面上下文。
3. 搜索“星河”，清除搜索后按类型筛选。点“查看详情”，滑动或点“确定”，再去“偏好”检查已看完和进度。试用日期滚轮、折叠区和“片单摘要”抽屉。
4. 切换宿主明暗主题、关闭动效，检查各项操作仍然可用。窄屏下验证返回、主菜单、键盘和弹窗。退出再进入时状态应复原。

检查工具会标记 `import(url)` 为动态导入。核对示例中 url 的唯一来源是宿主页面上下文的 `ctx.ui?.styles?.liquidGlass?.v1`，没有拼接用户输入、远程配置或外部脚本路径。动态导入提示应逐处核对。

旧宿主缺少入口或模块加载失败时，示例会显示提示和返回按钮。已有插件可以在这个分支保留原有页面或继续使用 [Porcelain v1](../../reference/ui-porcelain.md)。请勿硬编码模块地址。
