const CACHE="sadim-v19";const ASSETS=["atmosphere.css", "fonts/dm-sans-latin-wght-normal.woff2", "fonts/noto-sans-arabic-arabic-wght-normal.woff2", "fonts/fraunces-latin-wght-italic.woff2", "fonts/fraunces-latin-wght-normal.woff2","./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "library/philosophy.js", "storage.js", "install.js", "modules/01-studio-engine.js", "modules/02-pointer.js", "modules/03-natal-ephemeris.js", "modules/04-mobile-cards.js", "modules/05-compose.js?v=18", "modules/06-cursor.js", "modules/07-studio-timer.js", "modules/08-compose-presets.js", "modules/09-nebula.js", "modules/10-soma.js", "modules/11-soma-sticky.js", "modules/12-profiles-transits.js", "modules/13-active-profile.js", "modules/14-greeting.js", "modules/15-daily-integrated.js", "modules/16-extension.js", "modules/17-consultation-settings.js", "modules/18-extension.js", "modules/19-extension.js", "modules/20-extension.js", "modules/21-relation.js", "modules/22-day-navigation.js", "modules/23-extension.js", "modules/24-extension.js", "modules/25-delineation.js?v=19"];
self.addEventListener('install', event => event.waitUntil(
  caches.open(CACHE).then(cache => cache.addAll(
    ASSETS.map(path => new Request(path, {cache:'reload'}))
  )).then(() => self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (/^sadim-v[0-9]+$/.test(key) && key !== CACHE) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    try {
      const response = await fetch(req, {cache:'no-cache'});
      if (response.ok) { await cache.put(req,response.clone()); return response; }
    } catch (_) {}
    return (await cache.match(req,{ignoreSearch:true})) || Response.error();
  }));
});
