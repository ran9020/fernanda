/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v64';
var SHELL = ['./', 'index.html', 'app.css?v=64', 'home.css?v=64', 'config.js?v=64', 'es.js?v=64', 'phrases.js?v=64', 'core.js?v=64', 'app.js?v=64', 'ui.js?v=64', 'extras.js?v=64', 'push.js?v=64', 'v2.js?v=64', 'plan.js?v=64', 'stats.js?v=64', 'quick.js?v=64', 'rules.js?v=64', 'board.js?v=64', 'home2.js?v=64', 'shop2.js?v=64', 'uni.js?v=64', 'more.js?v=64', 'v3.js?v=64', 'v4.js?v=64', 'v5.js?v=64', 'v6.js?v=64', 'v7.js?v=64', 'steps.js?v=64', 'widget.js?v=64', 'look.js?v=64', 'art2.js?v=64', 'rooms.js?v=64', 'v9.js?v=64', 'solo.js?v=64', 'v8.js?v=64', 'home.js?v=64', 'corner.js?v=64', 'forms.js?v=64', 'cups.js?v=64', 'rnd.js?v=64', 'targets.js?v=64', 'keep.js?v=64', 'remind.js?v=64', 'cal.js?v=64', 'house.js?v=64', 'guests.js?v=64', 'wid.js?v=64', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
