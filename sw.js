/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v67';
var SHELL = ['./', 'index.html', 'app.css?v=67', 'home.css?v=67', 'config.js?v=67', 'es.js?v=67', 'phrases.js?v=67', 'core.js?v=67', 'app.js?v=67', 'ui.js?v=67', 'extras.js?v=67', 'push.js?v=67', 'v2.js?v=67', 'plan.js?v=67', 'stats.js?v=67', 'quick.js?v=67', 'rules.js?v=67', 'board.js?v=67', 'home2.js?v=67', 'shop2.js?v=67', 'uni.js?v=67', 'more.js?v=67', 'v3.js?v=67', 'v4.js?v=67', 'v5.js?v=67', 'v6.js?v=67', 'v7.js?v=67', 'steps.js?v=67', 'widget.js?v=67', 'look.js?v=67', 'art2.js?v=67', 'rooms.js?v=67', 'v9.js?v=67', 'solo.js?v=67', 'v8.js?v=67', 'home.js?v=67', 'corner.js?v=67', 'forms.js?v=67', 'cups.js?v=67', 'rnd.js?v=67', 'targets.js?v=67', 'keep.js?v=67', 'remind.js?v=67', 'cal.js?v=67', 'house.js?v=67', 'guests.js?v=67', 'wid.js?v=67', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
