/* Build replaces these lists with the current application's public assets. */
const APP_BUILD = 'development'
const APP_PRECACHE = ['/index.html', '/offline.html', '/manifest.webmanifest', '/logo.png', '/ico.png']
const APP_ASSETS = []
importScripts('/pwa-runtime.js')
self.configurePwa({
  prefix: 'dian115-pwa-', version: APP_BUILD, precache: APP_PRECACHE, assets: APP_ASSETS,
  shell: '/index.html', offline: '/offline.html', updateMessage: 'SKIP_WAITING', clearMessage: 'CLEAR_CACHES',
  // Match application routes only; direct stream/download links stay on the network.
  navigation: path => path === '/' || path === '/index.html' || /^\/(?:login|setup|overview|automation|resources|control)(?:\/|$)/.test(path),
})
