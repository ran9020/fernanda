/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v63';
var SHELL = ['./', 'index.html', 'app.css?v=63', 'home.css?v=63', 'config.js?v=63', 'es.js?v=63', 'phrases.js?v=63', 'core.js?v=63', 'app.js?v=63', 'ui.js?v=63', 'extras.js?v=63', 'push.js?v=63', 'v2.js?v=63', 'plan.js?v=63', 'stats.js?v=63', 'quick.js?v=63', 'rules.js?v=63', 'board.js?v=63', 'home2.js?v=63', 'shop2.js?v=63', 'uni.js?v=63', 'more.js?v=63', 'v3.js?v=63', 'v4.js?v=63', 'v5.js?v=63', 'v6.js?v=63', 'v7.js?v=63', 'steps.js?v=63', 'widget.js?v=63', 'look.js?v=63', 'art2.js?v=63', 'rooms.js?v=63', 'v9.js?v=63', 'solo.js?v=63', 'v8.js?v=63', 'home.js?v=63', 'corner.js?v=63', 'forms.js?v=63', 'cups.js?v=63', 'rnd.js?v=63', 'targets.js?v=63', 'keep.js?v=63', 'remind.js?v=63', 'cal.js?v=63', 'house.js?v=63', 'guests.js?v=63', 'wid.js?v=63', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
