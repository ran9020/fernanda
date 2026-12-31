/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v69';
var SHELL = ['./', 'index.html', 'app.css?v=69', 'home.css?v=69', 'config.js?v=69', 'es.js?v=69', 'phrases.js?v=69', 'core.js?v=69', 'app.js?v=69', 'ui.js?v=69', 'extras.js?v=69', 'push.js?v=69', 'v2.js?v=69', 'plan.js?v=69', 'stats.js?v=69', 'quick.js?v=69', 'rules.js?v=69', 'board.js?v=69', 'home2.js?v=69', 'shop2.js?v=69', 'uni.js?v=69', 'more.js?v=69', 'v3.js?v=69', 'v4.js?v=69', 'v5.js?v=69', 'v6.js?v=69', 'v7.js?v=69', 'steps.js?v=69', 'widget.js?v=69', 'look.js?v=69', 'art2.js?v=69', 'rooms.js?v=69', 'v9.js?v=69', 'solo.js?v=69', 'v8.js?v=69', 'home.js?v=69', 'corner.js?v=69', 'forms.js?v=69', 'cups.js?v=69', 'rnd.js?v=69', 'targets.js?v=69', 'keep.js?v=69', 'remind.js?v=69', 'cal.js?v=69', 'house.js?v=69', 'guests.js?v=69', 'wid.js?v=69', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
