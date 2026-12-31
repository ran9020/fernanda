/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v61';
var SHELL = ['./', 'index.html', 'app.css?v=61', 'home.css?v=61', 'config.js?v=61', 'es.js?v=61', 'phrases.js?v=61', 'core.js?v=61', 'app.js?v=61', 'ui.js?v=61', 'extras.js?v=61', 'push.js?v=61', 'v2.js?v=61', 'plan.js?v=61', 'stats.js?v=61', 'quick.js?v=61', 'rules.js?v=61', 'board.js?v=61', 'home2.js?v=61', 'shop2.js?v=61', 'uni.js?v=61', 'more.js?v=61', 'v3.js?v=61', 'v4.js?v=61', 'v5.js?v=61', 'v6.js?v=61', 'v7.js?v=61', 'steps.js?v=61', 'widget.js?v=61', 'look.js?v=61', 'art2.js?v=61', 'rooms.js?v=61', 'v9.js?v=61', 'solo.js?v=61', 'v8.js?v=61', 'home.js?v=61', 'corner.js?v=61', 'forms.js?v=61', 'cups.js?v=61', 'rnd.js?v=61', 'targets.js?v=61', 'keep.js?v=61', 'remind.js?v=61', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
