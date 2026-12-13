/* Fernanda · v4: polish round — header, steady board, one look for buttons & toggles, frozen background, quick add to shopping, money tabs, categories screen */
(function () {
  var css = [
    '.logo{direction:ltr;unicode-bidi:isolate;display:inline-block}',
    '.avatar img{border-radius:11px}',
    '.abadge{top:-10px;inset-inline-start:-10px;min-width:22px;height:22px}.abadge::after{content:"";position:absolute;inset:-7px -7px 0 0}',
    '.board.editing .tile{animation:none!important;transform:none!important}',
    '.board .tile{transition:box-shadow .15s}',
    '.tile.calt{overflow:hidden}.tile.calt.cs .clist,.tile.calt.cs .calconnect{display:none}.tile.calt.cm .crow:nth-child(n+3){display:none}.tile.calt.cl .crow:nth-child(n+7){display:none}',
    '.tile.act{overflow:hidden}',
    '.sheet-h .x,.sheet-h .setback{border:2px solid var(--ink);border-radius:99px;padding:6px 14px;font-weight:800;font-size:14px;color:var(--ink);background:#fff}',
    '.sheet-h .ok{padding:6px 14px}',
    '.vacts{display:flex;flex-wrap:wrap;justify-content:center}.vacts .btn{flex:1 1 140px;max-width:220px}',
    '.menu.two button{background:#fff!important}',
    '.toggle{width:54px;height:32px;flex:0 0 54px;margin-inline-start:auto}.toggle::after{width:23px;height:23px;top:2.5px;right:2.5px}.toggle.on::after{right:24.5px}',
    '.row .toggle,.row>.toggle{align-self:center}',
    '.chips.scroll{-webkit-mask-image:linear-gradient(to left,transparent 0,#000 28px);mask-image:linear-gradient(to left,transparent 0,#000 28px)}',
    '[dir=ltr] .chips.scroll{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 28px);mask-image:linear-gradient(to right,transparent 0,#000 28px)}',
    '#catsBox .sheet{min-height:86vh}',
    '#catsBox .ctabs{display:flex;gap:6px;overflow-x:auto;margin:10px 0 4px;padding-bottom:4px}#catsBox .ctabs button{flex:none;border:2px solid var(--ink);border-radius:99px;padding:7px 12px;font-weight:700;background:#fff}#catsBox .ctabs button.on{background:var(--ink);color:var(--bg)}',
    '#catsBox .cedrow input,#catsBox .strow input{border:2px solid transparent;background:transparent;box-shadow:none}#catsBox .cedrow input:focus,#catsBox .strow input:focus{border-color:var(--ink);background:#fff}',
    '#catsBox .cedrow .ce{font-size:24px;width:48px}#catsBox .cedrow{padding:4px 0}',
    '.qsheet .chips{margin-top:10px}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- calendar & "what's new" tiles: fixed S/M/L, no measuring ---------- */
  F.fitTiles = function () {};
  var _tile = F.tileHtml;
  F.tileHtml = function (x, i, edit, focus) {
    var h = _tile.apply(this, arguments), s = x.s || (F.tileMeta(x.t) || {}).def;
    var rows = s === 's' ? 'r2' : s === 'm' ? 'r3' : 'r4';
    if (x.t === 'cal') h = h.replace(' wide dyn', ' wide calt c' + s + ' ' + rows);
    if (x.t === 'act') h = h.replace(' act wide dyn', ' act wide ' + rows);
    return h.replace('<div class="tile ', '<div data-t="' + esc(x.t) + '" class="tile ');
  };
  /* smooth reflow when a tile changes size or place */
  var rects = null;
  var snap = function () { rects = {}; [].forEach.call(document.querySelectorAll('#board .tile[data-t]'), function (el) { rects[el.getAttribute('data-t')] = el.getBoundingClientRect(); }); };
  ['tileSize', 'tileDel'].forEach(function (k) { var o = F.A[k]; if (o) F.A[k] = function () { snap(); return o.apply(this, arguments); }; });
  var flip = function () {
    if (!rects) return; var r0 = rects; rects = null;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    [].forEach.call(document.querySelectorAll('#board .tile[data-t]'), function (el) {
      var a = r0[el.getAttribute('data-t')]; if (!a) return; var b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) return;
      el.style.transition = 'none'; el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      requestAnimationFrame(function () { el.style.transition = 'transform .25s ease'; el.style.transform = ''; setTimeout(function () { el.style.transition = ''; }, 300); });
    });
  };

  /* ---------- background stays still while a sheet is open ---------- */
  var lockY = null;
  var lock = function () { if (lockY != null) return; lockY = window.scrollY; var b = document.body.style; b.position = 'fixed'; b.top = -lockY + 'px'; b.left = '0'; b.right = '0'; b.width = '100%'; };
  var unlock = function () { if (lockY == null) return; var y = lockY; lockY = null; var b = document.body.style; b.position = ''; b.top = ''; b.left = ''; b.right = ''; b.width = ''; window.scrollTo(0, y); };
  var watch = function () {
    var sh = $('sheet'); if (!sh) return;
    var upd = function () { if (sh.classList.contains('hide') || !sh.innerHTML.trim()) unlock(); else lock(); };
    new MutationObserver(upd).observe(sh, { attributes: true, attributeFilter: ['class'], childList: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  /* keep the page where it was when the app re-renders under an open sheet */
  var _r = F.render;
  F.render = function () {
    var r = _r.apply(this, arguments);
    if (lockY != null) document.body.style.top = -lockY + 'px';
    try { flip(); } catch (e) {}
    return r;
  };

  /* ---------- add to the shopping list without leaving the screen ---------- */
  F.A.shopQuick = function () {
    if (!S.shared) return;
    var open = {}; F.shopItems().forEach(function (i) { if (!i.done) open[String(i.name).toLowerCase()] = 1; });
    var hid = F.stapleHidden ? F.stapleHidden() : [];
    var cnt = {}; S.shared.rows('shopping').forEach(function (i) { var k = String(i.name || '').toLowerCase(); cnt[k] = (cnt[k] || 0) + 1; });
    var sts = S.shared.live('staples').filter(function (s) { return hid.indexOf(s.id) < 0 && !open[String(s.name).toLowerCase()]; })
      .sort(function (a, b) { return (cnt[String(b.name).toLowerCase()] || 0) - (cnt[String(a.name).toLowerCase()] || 0); }).slice(0, 14);
    S.form = { kind: 'shopq' };
    var h = head('🛒 ' + t('הוספה לרשימת קניות'), false) + '<div class="qsheet"><form class="addline" data-f="shopQ"><input name="q" placeholder="' + t('מה חסר? (יין, 2 חלב…)') + '" autocomplete="off" enterkeyhint="done"><button class="go" type="submit">+</button></form>';
    if (sts.length) h += '<div class="lbl">📦 ' + t('מוצרים קבועים') + '</div><div class="chips">' + sts.map(function (s) { return '<button class="chip" data-a="shopQChip" data-v="' + esc(s.name) + '">' + esc((s.emoji || '') + ' ' + s.name) + '</button>'; }).join('') + '</div>';
    F.sheet(h + '</div>', function () { setTimeout(function () { var i = document.querySelector('[data-f=shopQ] input'); if (i) i.focus(); }, 120); });
  };
  F.A.shopQChip = function (el) { if (el.classList.contains('on')) return; el.classList.add('on'); el.textContent = '✓ ' + el.textContent.trim(); F.addShop(el.getAttribute('data-v')); };
  document.addEventListener('submit', function (ev) {
    var f = ev.target; if (!f || f.getAttribute('data-f') !== 'shopQ') return;
    ev.preventDefault(); ev.stopPropagation(); var v = String(f.q.value || '').trim(); if (!v) { F.close(); return; }
    F.addShop(v); F.close();
  }, true);

  /* ---------- money: personal first and the default; shared total with and without rent & bills ---------- */
  S.moneyTab = 'mine';
  var _vm = F.vMoney;
  F.vMoney = function () {
    var h = _vm.apply(this, arguments);
    var i = h.indexOf('<div class="seg"><button data-a="mt" data-t="all"');
    if (i >= 0) {
      var j = h.indexOf('</div>', i), seg = h.slice(i, j + 6), btns = seg.match(/<button[^>]*data-t="(all|mine|shared)"[^>]*>[\s\S]*?<\/button>/g) || [];
      var by = {}; btns.forEach(function (b) { by[b.match(/data-t="(\w+)"/)[1]] = b; });
      h = h.slice(0, i) + '<div class="seg">' + ['mine', 'shared', 'all'].map(function (k) { return by[k] || ''; }).join('') + '</div>' + h.slice(j + 6);
    }
    return h;
  };
  var _vs = F.vShared;
  F.vShared = function (mk) {
    var h = _vs.apply(this, arguments), all = F.sharedExp(mk);
    var fixed = all.filter(function (e) { var c = F.catIds(e.category); return c.indexOf('rent') >= 0 || c.indexOf('bills') >= 0; });
    var tot = F.sumILS(all), rest = tot - F.sumILS(fixed);
    var a = h.indexOf('<div class="hero" style="background:var(--ora)">'); if (a < 0) return h;
    var b = h.indexOf('</div></div>', a) >= 0 ? h.indexOf('<div class="big num">', a) : -1; if (b < 0) return h;
    var e = h.indexOf('</div>', b) + 6;
    var hero = '<div class="k">' + esc(tf('ב{m} הוצאנו יחד', { m: F.monthName(mk) })) + '</div><div class="big num">' + money(fixed.length ? rest : tot, 'ILS', 0) + '</div>' +
      (fixed.length ? '<div class="k" style="margin-top:2px">' + esc(tf('בלי שכירות וחשבונות · עם הכול {a}', { a: money(tot, 'ILS', 0) })) + '</div>' : '');
    var kStart = h.indexOf('<div class="k">', a);
    return h.slice(0, kStart) + hero + h.slice(e);
  };

  /* ---------- categories & stores: chips for tabs, rows that look like a list until you tap ---------- */
  var _cm = F.catsManage;
  F.catsManage = function (kind) {
    _cm.apply(this, arguments);
    var box = $('catsBox'); if (!box) return;
    var seg = box.querySelector('.seg'); if (seg) { seg.className = 'ctabs'; seg.removeAttribute('style'); }
  };
})();
