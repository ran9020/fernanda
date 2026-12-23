/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v48';
var SHELL = ['./', 'index.html', 'app.css?v=11', 'config.js?v=11', 'es.js?v=11', 'phrases.js?v=11', 'core.js?v=11', 'app.js?v=11', 'ui.js?v=11', 'extras.js?v=11', 'push.js?v=11', 'v2.js?v=11', 'plan.js?v=11', 'stats.js?v=11', 'quick.js?v=11', 'rules.js?v=11', 'board.js?v=11', 'home2.js?v=11', 'shop2.js?v=11', 'uni.js?v=11', 'more.js?v=11', 'v3.js?v=11', 'v4.js?v=11', 'v5.js?v=11', 'v6.js?v=11', 'v7.js?v=11', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
