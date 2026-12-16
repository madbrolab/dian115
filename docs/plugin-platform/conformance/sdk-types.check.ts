import type { BackgroundContext } from '../examples/sdk/background.js'
import type { PluginContext } from '../examples/sdk/index.js'
import { createStyles, bindPorcelainTheme } from '../examples/ui-porcelain/index.js'

export async function optionalPageStyles(ctx: PluginContext, root: HTMLElement) {
  const url: string | undefined = ctx.ui?.styles.porcelain.v1
  if (!url) return
  const css: string = await createStyles({ root: '.example-plugin', roles: { button: '.save' } })
  const binding = bindPorcelainTheme(root, ctx)
  binding.setPreference('host')
  binding.dispose()
  return css
}
import type { OfflineTaskList, ShareReceiveResult, TmdbMovieDetail } from '../examples/sdk/core-types.js'
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false
const assert = <T extends true>() => {}
export async function run(ctx: BackgroundContext) {
  const catalog = await ctx.ai.providers()
  const reply = await ctx.ai.complete({provider_id: catalog.default_provider_id, messages: [{role:'user', images:[{path:'cover.jpg'}]}]})
  assert<Equal<typeof reply.text, string>>()
  // @ts-expect-error only user and assistant conversation roles are supported
  await ctx.ai.complete({messages:[{role:'tool', content:'result'}]})
  const browser = await ctx.browser.open({profile:'login',proxy_mode:'custom',proxy_url:'socks5://127.0.0.1:1080'})
  assert<Equal<typeof browser.proxy_mode,'system'|'direct'|'custom'>>()
  const browserEvents = await ctx.browser.events({session:browser.id,after:0,wait_ms:500})
  assert<Equal<typeof browserEvents.next_cursor,number>>()
  await ctx.browser.close(browser.id)
  const tasks = await ctx.api.get('/api/115/offline/tasks?page=1&status=downloading')
  assert<Equal<typeof tasks, OfflineTaskList>>()
  const first = tasks.items[0].progress
  const r = await ctx.api.post('/api/115/share/receive', { share_url: 'https://115cdn.com/s/x', target_cid: '0' })
  assert<Equal<typeof r, ShareReceiveResult>>()
  const movie = await ctx.api.get('/api/tmdb/movie/603')
  assert<Equal<typeof movie, TmdbMovieDetail>>()
  // @ts-expect-error unknown body field is rejected
  await ctx.api.post('/api/115/share/receive', { share_link: 'x' })
  const other = await ctx.api.get('/api/not-documented')
  assert<Equal<typeof other, unknown>>()
  const dynamic: string = '/api/history'
  const any = await ctx.api.get(dynamic)
  assert<Equal<typeof any, unknown>>()
  return first
}

import type { LiquidGlassV1 } from '../examples/sdk/liquid-glass.js'
export async function optionalGlassPage(ctx: PluginContext, root: HTMLElement) {
  const url: string | undefined = ctx.ui?.styles?.liquidGlass?.v1
  if (!url) return
  const glass: LiquidGlassV1 = await import(url)
  const session = await glass.mount(root, ctx, { components: false })
  session.animate(root, 'reveal')()
  // @ts-expect-error this session has no component renderer
  if (false) session.render(() => null)
  session.dispose()
  const ui = await glass.mount(root, ctx)
  const stop = ctx.ui?.motion?.subscribe(mode => ui.setMotion(mode))
  ui.render(h => h('AppSurface', null, [h('Search'), h('ActionButton', { onClick: () => ui.toast('成功') }, '保存')]))
  const result: boolean = await ui.confirm('保存？')
  if (result) ui.notify('保存', '已完成', 'success')
  // @ts-expect-error unknown motion names are rejected
  if (false) ui.animate(root, 'custom-motion')
  stop?.()
  ui.dispose()
}
