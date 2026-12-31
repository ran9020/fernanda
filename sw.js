/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v70';
var SHELL = ['./', 'index.html', 'app.css?v=70', 'home.css?v=70', 'config.js?v=70', 'es.js?v=70', 'phrases.js?v=70', 'core.js?v=70', 'app.js?v=70', 'ui.js?v=70', 'extras.js?v=70', 'push.js?v=70', 'v2.js?v=70', 'plan.js?v=70', 'stats.js?v=70', 'quick.js?v=70', 'rules.js?v=70', 'board.js?v=70', 'home2.js?v=70', 'shop2.js?v=70', 'uni.js?v=70', 'more.js?v=70', 'v3.js?v=70', 'v4.js?v=70', 'v5.js?v=70', 'v6.js?v=70', 'v7.js?v=70', 'steps.js?v=70', 'widget.js?v=70', 'look.js?v=70', 'art2.js?v=70', 'rooms.js?v=70', 'v9.js?v=70', 'solo.js?v=70', 'v8.js?v=70', 'home.js?v=70', 'corner.js?v=70', 'forms.js?v=70', 'cups.js?v=70', 'rnd.js?v=70', 'targets.js?v=70', 'keep.js?v=70', 'remind.js?v=70', 'cal.js?v=70', 'house.js?v=70', 'guests.js?v=70', 'wid.js?v=70', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
