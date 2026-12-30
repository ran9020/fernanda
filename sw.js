/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v56';
var SHELL = ['./', 'index.html', 'app.css?v=56', 'home.css?v=56', 'config.js?v=56', 'es.js?v=56', 'phrases.js?v=56', 'core.js?v=56', 'app.js?v=56', 'ui.js?v=56', 'extras.js?v=56', 'push.js?v=56', 'v2.js?v=56', 'plan.js?v=56', 'stats.js?v=56', 'quick.js?v=56', 'rules.js?v=56', 'board.js?v=56', 'home2.js?v=56', 'shop2.js?v=56', 'uni.js?v=56', 'more.js?v=56', 'v3.js?v=56', 'v4.js?v=56', 'v5.js?v=56', 'v6.js?v=56', 'v7.js?v=56', 'steps.js?v=56', 'widget.js?v=56', 'look.js?v=56', 'art2.js?v=56', 'rooms.js?v=56', 'v9.js?v=56', 'solo.js?v=56', 'v8.js?v=56', 'home.js?v=56', 'corner.js?v=56', 'forms.js?v=56', 'cups.js?v=56', 'rnd.js?v=56', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
