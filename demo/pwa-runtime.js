/* Shared worker runtime. Only build-listed public assets enter these caches. */
self.configurePwa = function configurePwa(config) {
  const origin = self.location.origin
  const coreName = config.prefix + config.version
  const runtimeName = config.prefix + 'runtime-' + config.version
  const absolute = path => new URL(path, origin).href
  const corePaths = new Set(config.precache.map(absolute))
  const assetPaths = new Set(config.assets.map(absolute))
  const runtimeLimit = 96
  const runtimeMaxBytes = 3 * 1024 * 1024
  const runtimeMaxAge = 14 * 24 * 60 * 60 * 1000
  let writes = Promise.resolve()

  async function match(cacheName, key) {
    try { return await (await caches.open(cacheName)).match(key) } catch { return undefined }
  }

  function cacheable(response) {
    return response?.ok && response.status !== 206 && ['basic', 'cors', 'default'].includes(response.type)
      && !/no-store|private/i.test(response.headers.get('cache-control') || '')
  }

  // Storage is optional during normal use: a write/eviction failure must never
  // turn a successful network response into a navigation or module error.
  function storeRuntime(request, response) {
    if (!cacheable(response)) return Promise.resolve()
    const copy = response.clone()
    writes = writes.catch(() => {}).then(async () => {
      if (Number(copy.headers.get('content-length')) > runtimeMaxBytes) return
      const body = await copy.arrayBuffer()
      if (body.byteLength > runtimeMaxBytes) return
      const headers = new Headers(copy.headers)
      // Fetch exposes decoded bytes; the stored representation is no longer gzip/br.
      headers.delete('content-encoding')
      headers.delete('content-length')
      headers.set('x-dian115-cached-at', String(Date.now()))
      const cache = await caches.open(runtimeName)
      await cache.put(request, new Response(body, { status: copy.status, statusText: copy.statusText, headers }))
      const keys = await cache.keys()
      for (const key of keys.slice(0, Math.max(0, keys.length - runtimeLimit))) await cache.delete(key)
    }).catch(() => {})
    return writes
  }

  async function fetchBounded(request, timeout = 8000) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)
    try { return await fetch(request, { signal: controller.signal }) } finally { clearTimeout(timer) }
  }

  async function navigation(request) {
    // Keep HTML and its entry chunks on one build until a prepared update is
    // accepted. This also opens the shell immediately on slow connections.
    const shell = await match(coreName, absolute(config.shell))
    if (shell) return shell
    try {
      const response = await fetchBounded(request)
      if (response.ok) return response
    } catch { /* The standalone fallback explains how to reconnect. */ }
    return await match(coreName, absolute(config.offline)) || Response.error()
  }

  async function asset(request, keepAlive) {
    const core = await match(coreName, request)
    if (core) return core
    const cached = await match(runtimeName, request)
    const stamp = Number(cached?.headers.get('x-dian115-cached-at') || 0)
    if (cached && Date.now() - stamp < runtimeMaxAge) return cached
    try {
      const response = await fetchBounded(request)
      if (response.ok) {
        keepAlive(storeRuntime(request, response))
        return response
      }
      return cached || response
    } catch { return cached || Response.error() }
  }

  self.addEventListener('install', event => {
    event.waitUntil((async () => {
      // A partial new shell must not replace the last working version.
      const cache = await caches.open(coreName)
      await cache.addAll(config.precache.map(path => new Request(absolute(path), { cache: 'reload', credentials: 'omit' })))
      if (!self.registration.active) await self.skipWaiting()
    })())
  })

  self.addEventListener('activate', event => {
    event.waitUntil((async () => {
      const names = await caches.keys()
      await Promise.all(names.filter(name => name.startsWith(config.prefix) && ![coreName, runtimeName].includes(name)).map(name => caches.delete(name)))
      await self.clients.claim()
    })())
  })

  self.addEventListener('fetch', event => {
    const request = event.request, url = new URL(request.url)
    if (request.method !== 'GET' || url.origin !== origin || request.headers.has('authorization')
      || request.headers.has('range') || url.username || url.password) return
    if (request.mode === 'navigate') {
      if (config.navigation(url.pathname)) event.respondWith(navigation(request))
      return
    }
    if (url.search || (!corePaths.has(url.href) && !assetPaths.has(url.href))) return
    // Register lifetime extension synchronously; the task adds writes after its
    // asynchronous cache read, including when a cached response returns early.
    const background = []
    const response = asset(request, promise => background.push(promise))
    event.respondWith(response)
    event.waitUntil(response.then(() => Promise.all(background)).catch(() => {}))
  })

  self.addEventListener('message', event => {
    if (event.data?.type === config.updateMessage) event.waitUntil(self.skipWaiting())
    if (event.data?.type === config.clearMessage) event.waitUntil((async () => {
      // Keep the current offline shell usable while clearing optional assets.
      const names = await caches.keys()
      await Promise.all(names.filter(name => name.startsWith(config.prefix) && name !== coreName).map(name => caches.delete(name)))
    })())
  })
}
