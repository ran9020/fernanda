/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v74';
var SHELL = ['./', 'index.html', 'app.css?v=74', 'home.css?v=74', 'config.js?v=74', 'es.js?v=74', 'phrases.js?v=74', 'core.js?v=74', 'app.js?v=74', 'ui.js?v=74', 'extras.js?v=74', 'push.js?v=74', 'v2.js?v=74', 'plan.js?v=74', 'stats.js?v=74', 'quick.js?v=74', 'rules.js?v=74', 'board.js?v=74', 'home2.js?v=74', 'shop2.js?v=74', 'uni.js?v=74', 'more.js?v=74', 'v3.js?v=74', 'v4.js?v=74', 'v5.js?v=74', 'v6.js?v=74', 'v7.js?v=74', 'steps.js?v=74', 'widget.js?v=74', 'look.js?v=74', 'art2.js?v=74', 'rooms.js?v=74', 'v9.js?v=74', 'solo.js?v=74', 'v8.js?v=74', 'home.js?v=74', 'corner.js?v=74', 'forms.js?v=74', 'cups.js?v=74', 'rnd.js?v=74', 'targets.js?v=74', 'keep.js?v=74', 'remind.js?v=74', 'cal.js?v=74', 'house.js?v=74', 'guests.js?v=74', 'wid.js?v=74', 'fresh.js?v=74', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* the page itself is always asked from the server, not from the browser's 10-minute copy */
  var ask = e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request);
  e.respondWith(ask.then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
