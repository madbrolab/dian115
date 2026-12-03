/* Music/RAVE keeps its own identity; account and media responses stay online. */
const MUSIC_BUILD = 'development'
const MUSIC_PRECACHE = ['/music/', '/music/offline.html', '/music/manifest.webmanifest', '/music/icon.svg', '/music/icon-192.png', '/music/icon-512.png', '/music/apple-touch-icon.png']
const MUSIC_ASSETS = []
importScripts('/pwa-runtime.js')
self.configurePwa({
  prefix: 'dian115-music-shell-', version: MUSIC_BUILD, precache: MUSIC_PRECACHE, assets: MUSIC_ASSETS,
  shell: '/music/', offline: '/music/offline.html', updateMessage: 'MUSIC_SKIP_WAITING', clearMessage: 'MUSIC_CLEAR_CACHES',
  navigation: path => path.startsWith('/music/'),
})
