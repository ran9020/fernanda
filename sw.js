/* Fernanda service worker: push (OneSignal) + app shell offline, network first so updates arrive fast */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'fernanda-v66';
var SHELL = ['./', 'index.html', 'app.css?v=66', 'home.css?v=66', 'config.js?v=66', 'es.js?v=66', 'phrases.js?v=66', 'core.js?v=66', 'app.js?v=66', 'ui.js?v=66', 'extras.js?v=66', 'push.js?v=66', 'v2.js?v=66', 'plan.js?v=66', 'stats.js?v=66', 'quick.js?v=66', 'rules.js?v=66', 'board.js?v=66', 'home2.js?v=66', 'shop2.js?v=66', 'uni.js?v=66', 'more.js?v=66', 'v3.js?v=66', 'v4.js?v=66', 'v5.js?v=66', 'v6.js?v=66', 'v7.js?v=66', 'steps.js?v=66', 'widget.js?v=66', 'look.js?v=66', 'art2.js?v=66', 'rooms.js?v=66', 'v9.js?v=66', 'solo.js?v=66', 'v8.js?v=66', 'home.js?v=66', 'corner.js?v=66', 'forms.js?v=66', 'cups.js?v=66', 'rnd.js?v=66', 'targets.js?v=66', 'keep.js?v=66', 'remind.js?v=66', 'cal.js?v=66', 'house.js?v=66', 'guests.js?v=66', 'wid.js?v=66', 'icon-192.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {})); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
