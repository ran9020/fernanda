/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v71';
var SHELL = ['./', 'index.html', 'app.css?v=71', 'home.css?v=71', 'config.js?v=71', 'es.js?v=71', 'phrases.js?v=71', 'core.js?v=71', 'app.js?v=71', 'ui.js?v=71', 'extras.js?v=71', 'push.js?v=71', 'v2.js?v=71', 'plan.js?v=71', 'stats.js?v=71', 'quick.js?v=71', 'rules.js?v=71', 'board.js?v=71', 'home2.js?v=71', 'shop2.js?v=71', 'uni.js?v=71', 'more.js?v=71', 'v3.js?v=71', 'v4.js?v=71', 'v5.js?v=71', 'v6.js?v=71', 'v7.js?v=71', 'steps.js?v=71', 'widget.js?v=71', 'look.js?v=71', 'art2.js?v=71', 'rooms.js?v=71', 'v9.js?v=71', 'solo.js?v=71', 'v8.js?v=71', 'home.js?v=71', 'corner.js?v=71', 'forms.js?v=71', 'cups.js?v=71', 'rnd.js?v=71', 'targets.js?v=71', 'keep.js?v=71', 'remind.js?v=71', 'cal.js?v=71', 'house.js?v=71', 'guests.js?v=71', 'wid.js?v=71', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
