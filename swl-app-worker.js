// Network-first for the public homepage only. No API, account, or asset caching.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      url.origin !== self.location.origin ||
      (url.pathname !== '/' && url.pathname !== '/index.html')) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SWL — Offline</title><style>body{font:18px system-ui;background:#101827;color:#fff;margin:0;min-height:100vh;display:grid;place-items:center}main{max-width:32rem;padding:2rem}a{display:inline-block;background:#c52b3e;color:white;padding:12px 18px;border-radius:8px;text-decoration:none}</style><main><h1>SWL is offline</h1><p>Reconnect to the internet to view the latest league information.</p><a href="/">Try again</a></main></html>',
    {status:503, headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
