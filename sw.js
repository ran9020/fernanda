/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v72';
var SHELL = ['./', 'index.html', 'app.css?v=72', 'home.css?v=72', 'config.js?v=72', 'es.js?v=72', 'phrases.js?v=72', 'core.js?v=72', 'app.js?v=72', 'ui.js?v=72', 'extras.js?v=72', 'push.js?v=72', 'v2.js?v=72', 'plan.js?v=72', 'stats.js?v=72', 'quick.js?v=72', 'rules.js?v=72', 'board.js?v=72', 'home2.js?v=72', 'shop2.js?v=72', 'uni.js?v=72', 'more.js?v=72', 'v3.js?v=72', 'v4.js?v=72', 'v5.js?v=72', 'v6.js?v=72', 'v7.js?v=72', 'steps.js?v=72', 'widget.js?v=72', 'look.js?v=72', 'art2.js?v=72', 'rooms.js?v=72', 'v9.js?v=72', 'solo.js?v=72', 'v8.js?v=72', 'home.js?v=72', 'corner.js?v=72', 'forms.js?v=72', 'cups.js?v=72', 'rnd.js?v=72', 'targets.js?v=72', 'keep.js?v=72', 'remind.js?v=72', 'cal.js?v=72', 'house.js?v=72', 'guests.js?v=72', 'wid.js?v=72', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
