/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v62';
var SHELL = ['./', 'index.html', 'app.css?v=62', 'home.css?v=62', 'config.js?v=62', 'es.js?v=62', 'phrases.js?v=62', 'core.js?v=62', 'app.js?v=62', 'ui.js?v=62', 'extras.js?v=62', 'push.js?v=62', 'v2.js?v=62', 'plan.js?v=62', 'stats.js?v=62', 'quick.js?v=62', 'rules.js?v=62', 'board.js?v=62', 'home2.js?v=62', 'shop2.js?v=62', 'uni.js?v=62', 'more.js?v=62', 'v3.js?v=62', 'v4.js?v=62', 'v5.js?v=62', 'v6.js?v=62', 'v7.js?v=62', 'steps.js?v=62', 'widget.js?v=62', 'look.js?v=62', 'art2.js?v=62', 'rooms.js?v=62', 'v9.js?v=62', 'solo.js?v=62', 'v8.js?v=62', 'home.js?v=62', 'corner.js?v=62', 'forms.js?v=62', 'cups.js?v=62', 'rnd.js?v=62', 'targets.js?v=62', 'keep.js?v=62', 'remind.js?v=62', 'cal.js?v=62', 'house.js?v=62', 'wid.js?v=62', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
