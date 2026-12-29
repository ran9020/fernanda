/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v54';
var SHELL = ['./', 'index.html', 'app.css?v=54', 'home.css?v=54', 'config.js?v=54', 'es.js?v=54', 'phrases.js?v=54', 'core.js?v=54', 'app.js?v=54', 'ui.js?v=54', 'extras.js?v=54', 'push.js?v=54', 'v2.js?v=54', 'plan.js?v=54', 'stats.js?v=54', 'quick.js?v=54', 'rules.js?v=54', 'board.js?v=54', 'home2.js?v=54', 'shop2.js?v=54', 'uni.js?v=54', 'more.js?v=54', 'v3.js?v=54', 'v4.js?v=54', 'v5.js?v=54', 'v6.js?v=54', 'v7.js?v=54', 'steps.js?v=54', 'widget.js?v=54', 'look.js?v=54', 'art2.js?v=54', 'rooms.js?v=54', 'v9.js?v=54', 'solo.js?v=54', 'v8.js?v=54', 'home.js?v=54', 'corner.js?v=54', 'forms.js?v=54', 'cups.js?v=54', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
