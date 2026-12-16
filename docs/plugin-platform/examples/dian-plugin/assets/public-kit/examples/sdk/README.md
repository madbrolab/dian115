# DIAN115 v3 SDK

index.js 提供页面便利客户端；它调用普通 HTTP API，没有 bridge、Host Call 或独立权限协议。宿主挂载页面时已创建 ctx，无需复制 SDK。独立页面可 `createPluginContext(id, request, {generation, revision})`，request(method,path,body,source) 返回原 JSON，并自行使用普通宿主登录。自建客户端可把 source.plugin_id/generation/revision 写到 X-DIAN115-Extension、X-DIAN115-Extension-Generation、X-DIAN115-Extension-Revision 请求头，以获得迟到请求保护；generation/revision 从安装详情读取。宿主提供的 ctx 已自动绑定，无需作者另行处理。

宿主给页面提供两套可选模块。[瓷配色 v1](../../reference/ui-porcelain.md) 的路径与类型保持兼容。[液态玻璃 v1](../../reference/ui-liquid-glass.md) 的声明位于 [liquid-glass.d.ts](liquid-glass.d.ts)。自建 HTTP 客户端不会自动得到宿主页面能力。使用前检查入口，加载失败时保留原界面。可参考[完整示例](../ui-liquid-glass/README.md)。

```ts
import type { PluginContext } from './index.js'
import type { LiquidGlassV1 } from './liquid-glass.js'

export async function attach(root: HTMLElement, ctx: PluginContext) {
  const url = ctx.ui?.styles?.liquidGlass?.v1
  if (!url) return
  const glass: LiquidGlassV1 = await import(url)
  const ui = await glass.mount(root, ctx)
  ui.render(h => h('Button', { onClick: () => ui.toast('已打开') }, '预览'))
  return () => ui.dispose()
}
```

后台不加载此客户端：宿主直接提供 ctx.api/storage/task/http/files/watch/cd2/notify/cookiecloud/sleep/browser。接口差异、错误与任务恢复见开发指南。index.d.ts 描述页面客户端，后台上下文使用本目录 background.d.ts。

host-api.d.ts 由 OpenAPI 生成：`ctx.api.get/post/put/patch/delete(path, body)` 对已公开的路径自动推断请求体和响应类型（路径参数与查询串都能匹配），未公开或动态拼接的路径返回 `unknown`。也可直接使用 `HostResponse<'GET','/api/...'>`、`HostBody<'POST','/api/...'>` 与各个结构类型（如 `OfflineTaskList`）。纯 JavaScript 项目在编辑器中通过 JSDoc 同样获得提示：

```js
/** @param {import('./sdk/background.js').BackgroundContext} ctx */
export async function run(ctx) {
  const { items } = await ctx.api.get('/api/115/offline/tasks?status=downloading')
}
```

API 3.10 的页面与后台均提供 `ctx.browser.status/open/command/events/close`，类型见 core-types.d.ts 的 BrowserClient，使用前阅读[共享浏览器](../../reference/browser.md)。

API 3.11 为 open 增加 proxy_mode（system/direct/custom）与 proxy_url；会话返回 proxy_mode。默认继承宿主域名清单，代理策略在打开会话时固定，变更后需重新打开。

API 3.12 支持清单顶层 queue 总开关与按插件合并的任务队列条目；后台仍按入口及依赖加载，按分支加载大功能使用动态 import()。详见[开发指南](../../guides/developer-guide.md)。

页面调用 `await ctx.navigation.close()` 返回插件中心并释放当前页面，后台任务继续运行。调用 `await ctx.navigation.openSidebar()` 在当前页面打开宿主的手机主菜单。HTML 页面通过 `window.DIAN115Plugin.navigation` 调用相同方法。插件自行安排入口的位置，兼容旧宿主时先检测 `typeof ctx.navigation?.openSidebar === 'function'`。独立创建客户端时通过 options 分别提供 `close` 和 `openSidebar` 回调，调用缺少回调的方法会报错。详见[页面与主题](../../reference/ui-theme.md)。

API 3.14 在页面和后台均提供 `ctx.ai.providers()` 和 `ctx.ai.complete(input)`，支持选择宿主供应商和模型、发送图片及延续对话。[图文调用示例](../../reference/media-and-ai.md#ai-图文与对话)
