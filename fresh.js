/* Fernanda · a new version arrives by itself. When the app is opened or comes back to the front it asks for the newest index.html,
   and if its version is higher it reloads once, only while nothing is being typed, touched or shown in a window */
'use strict';
(function () {
  var num = function (s) { var m = String(s).match(/fresh\.js\?v=(\d+)/); return m ? +m[1] : 0; }, me = num((document.currentScript || {}).src), last = 0, touch = 0, want = 0, KEY = 'fer.fresh';
  if (!me || !/^http/.test(location.protocol)) return;
  ['pointerdown', 'keydown', 'input'].forEach(function (k) { document.addEventListener(k, function () { touch = Date.now(); }, true); });
  var tried = function (v) { try { var o = JSON.parse(sessionStorage.getItem(KEY) || '{}'); return o.v === v && Date.now() - o.t < 3e5; } catch (e) { return true; } };
  var calm = function () { var a = document.activeElement; return document.visibilityState === 'visible' && Date.now() - touch > 6000 && !document.querySelector('#sheet:not(.hide)') && !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) && !S.syncing && !/access_token=|error=/.test(location.hash); };
  var go = function () { if (!want || tried(want) || !calm()) return; try { sessionStorage.setItem(KEY, JSON.stringify({ v: want, t: Date.now() })); } catch (e) { return; } location.reload(); };
  var check = function () {
    if (document.visibilityState !== 'visible' || Date.now() - last < 3e4) return; last = Date.now();
    fetch('index.html', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) { var v = num(h); if (v > me) { want = v; go(); } }).catch(function () {});
  };
  document.addEventListener('visibilitychange', check); window.addEventListener('pageshow', check); setTimeout(check, 1500);
  setInterval(function () { if (want) go(); else if (Date.now() - last > 6e5) check(); }, 3000);
})();
