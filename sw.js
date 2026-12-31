/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v73';
var SHELL = ['./', 'index.html', 'app.css?v=73', 'home.css?v=73', 'config.js?v=73', 'es.js?v=73', 'phrases.js?v=73', 'core.js?v=73', 'app.js?v=73', 'ui.js?v=73', 'extras.js?v=73', 'push.js?v=73', 'v2.js?v=73', 'plan.js?v=73', 'stats.js?v=73', 'quick.js?v=73', 'rules.js?v=73', 'board.js?v=73', 'home2.js?v=73', 'shop2.js?v=73', 'uni.js?v=73', 'more.js?v=73', 'v3.js?v=73', 'v4.js?v=73', 'v5.js?v=73', 'v6.js?v=73', 'v7.js?v=73', 'steps.js?v=73', 'widget.js?v=73', 'look.js?v=73', 'art2.js?v=73', 'rooms.js?v=73', 'v9.js?v=73', 'solo.js?v=73', 'v8.js?v=73', 'home.js?v=73', 'corner.js?v=73', 'forms.js?v=73', 'cups.js?v=73', 'rnd.js?v=73', 'targets.js?v=73', 'keep.js?v=73', 'remind.js?v=73', 'cal.js?v=73', 'house.js?v=73', 'guests.js?v=73', 'wid.js?v=73', 'fresh.js?v=73', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* the page itself is always asked from the server, not from the browser's 10-minute copy */
  var ask = e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request);
  e.respondWith(ask.then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
