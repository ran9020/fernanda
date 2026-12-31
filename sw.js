/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v58';
var SHELL = ['./', 'index.html', 'app.css?v=58', 'home.css?v=58', 'config.js?v=58', 'es.js?v=58', 'phrases.js?v=58', 'core.js?v=58', 'app.js?v=58', 'ui.js?v=58', 'extras.js?v=58', 'push.js?v=58', 'v2.js?v=58', 'plan.js?v=58', 'stats.js?v=58', 'quick.js?v=58', 'rules.js?v=58', 'board.js?v=58', 'home2.js?v=58', 'shop2.js?v=58', 'uni.js?v=58', 'more.js?v=58', 'v3.js?v=58', 'v4.js?v=58', 'v5.js?v=58', 'v6.js?v=58', 'v7.js?v=58', 'steps.js?v=58', 'widget.js?v=58', 'look.js?v=58', 'art2.js?v=58', 'rooms.js?v=58', 'v9.js?v=58', 'solo.js?v=58', 'v8.js?v=58', 'home.js?v=58', 'corner.js?v=58', 'forms.js?v=58', 'cups.js?v=58', 'rnd.js?v=58', 'targets.js?v=58', 'keep.js?v=58', 'remind.js?v=58', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
