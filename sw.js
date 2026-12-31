/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v65';
var SHELL = ['./', 'index.html', 'app.css?v=65', 'home.css?v=65', 'config.js?v=65', 'es.js?v=65', 'phrases.js?v=65', 'core.js?v=65', 'app.js?v=65', 'ui.js?v=65', 'extras.js?v=65', 'push.js?v=65', 'v2.js?v=65', 'plan.js?v=65', 'stats.js?v=65', 'quick.js?v=65', 'rules.js?v=65', 'board.js?v=65', 'home2.js?v=65', 'shop2.js?v=65', 'uni.js?v=65', 'more.js?v=65', 'v3.js?v=65', 'v4.js?v=65', 'v5.js?v=65', 'v6.js?v=65', 'v7.js?v=65', 'steps.js?v=65', 'widget.js?v=65', 'look.js?v=65', 'art2.js?v=65', 'rooms.js?v=65', 'v9.js?v=65', 'solo.js?v=65', 'v8.js?v=65', 'home.js?v=65', 'corner.js?v=65', 'forms.js?v=65', 'cups.js?v=65', 'rnd.js?v=65', 'targets.js?v=65', 'keep.js?v=65', 'remind.js?v=65', 'cal.js?v=65', 'house.js?v=65', 'guests.js?v=65', 'wid.js?v=65', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
