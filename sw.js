/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v57';
var SHELL = ['./', 'index.html', 'app.css?v=57', 'home.css?v=57', 'config.js?v=57', 'es.js?v=57', 'phrases.js?v=57', 'core.js?v=57', 'app.js?v=57', 'ui.js?v=57', 'extras.js?v=57', 'push.js?v=57', 'v2.js?v=57', 'plan.js?v=57', 'stats.js?v=57', 'quick.js?v=57', 'rules.js?v=57', 'board.js?v=57', 'home2.js?v=57', 'shop2.js?v=57', 'uni.js?v=57', 'more.js?v=57', 'v3.js?v=57', 'v4.js?v=57', 'v5.js?v=57', 'v6.js?v=57', 'v7.js?v=57', 'steps.js?v=57', 'widget.js?v=57', 'look.js?v=57', 'art2.js?v=57', 'rooms.js?v=57', 'v9.js?v=57', 'solo.js?v=57', 'v8.js?v=57', 'home.js?v=57', 'corner.js?v=57', 'forms.js?v=57', 'cups.js?v=57', 'rnd.js?v=57', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
