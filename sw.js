/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v53';
var SHELL = ['./', 'index.html', 'app.css?v=53', 'home.css?v=53', 'config.js?v=53', 'es.js?v=53', 'phrases.js?v=53', 'core.js?v=53', 'app.js?v=53', 'ui.js?v=53', 'extras.js?v=53', 'push.js?v=53', 'v2.js?v=53', 'plan.js?v=53', 'stats.js?v=53', 'quick.js?v=53', 'rules.js?v=53', 'board.js?v=53', 'home2.js?v=53', 'shop2.js?v=53', 'uni.js?v=53', 'more.js?v=53', 'v3.js?v=53', 'v4.js?v=53', 'v5.js?v=53', 'v6.js?v=53', 'v7.js?v=53', 'steps.js?v=53', 'widget.js?v=53', 'look.js?v=53', 'art2.js?v=53', 'rooms.js?v=53', 'v9.js?v=53', 'solo.js?v=53', 'v8.js?v=53', 'home.js?v=53', 'corner.js?v=53', 'forms.js?v=53', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
