// Minimal service worker — just enough to make the site "installable" as a
// PWA with a custom icon. It doesn't cache anything aggressively, so the
// site always loads fresh content.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => { /* pass-through, no offline caching */ });
