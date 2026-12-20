/* Fernanda · v6: visual uplift round 1 — pastel areas, soft cards, pill buttons, new tab bar, light animations */
'use strict';

(function () {
  var AREA = {
    task: ['#F7DE85', '#F0CF5E', '#5A4206'],
    money: ['#CBD7A6', '#B8C98A', '#3A4A16'],
    shop: ['#C3D7F0', '#A9C5EA', '#1E3F66'],
    habit: ['#F3C6D6', '#EDAFC5', '#6E2343'],
    calm: ['#FFFBF5', '#F0E6D8', '#2B211E']
  };
  var TILE_AREA = { tasks: 'task', next: 'task', cal: 'task', month: 'money', insight: 'money', debt: 'money', shared: 'money', shop: 'shop', streak: 'habit', act: 'calm' };

  var css = '' +
    ':root{--bg:#F6EFE4;--ink:#2B211E;--bur:#8E2B33;--yel:#F2CF5B;--mint:#B9CC8A;--mintS:#DDE6C4;--teal:#7FA7D6;--sky:#C3D7F0;--peach:#F3C6D6;--ora:#E9B48F;--sand:#EADFCF;--muted:#8C7D74;--dash:#EFE5D7;' +
    '--b:1px solid rgba(43,33,30,.10);--sh:none;--card:#FFFBF5;--soft:#EADFCF;--ease:cubic-bezier(.2,.9,.3,1.15)}' +
    'html,body{background:var(--bg)}' +
    /* surfaces */
    '.card,.hero,.debt,.mbox,.ag,.agenda .ag{border:0!important;box-shadow:none!important;border-radius:24px}' +
    '.card{background:var(--card)}' +
    '.row{border-top:1px solid var(--dash)!important}.card .row:first-child,.row:first-of-type{border-top:0!important}' +
    'input,select,textarea{border:1px solid rgba(43,33,30,.08);background:var(--card);border-radius:16px}' +
    'input:focus,select:focus,textarea:focus{box-shadow:0 0 0 3px rgba(142,43,51,.15);border-color:rgba(142,43,51,.35)}' +
    '.icon-btn,.avatar{border:0!important;background:var(--soft);box-shadow:none}' +
    '.avatar{border-radius:50%!important}' +
    /* buttons & chips */
    '.btn{border:0!important;box-shadow:none!important;border-radius:999px;background:var(--ink);color:var(--bg)}' +
    '.btn.wh{background:var(--soft);color:var(--ink)}.btn.mint{background:' + AREA.money[0] + ';color:' + AREA.money[2] + '}.btn.bur{background:var(--bur);color:#fff}' +
    '.btn.sm{border-radius:999px}' +
    '.chip{border:0!important;background:var(--soft)}.chip.on,.chip.ink.on{background:var(--ink)!important;color:var(--bg)!important}' +
    '.pill{border:0!important;background:var(--soft)}.pill.mint{background:' + AREA.money[0] + '}.pill.peach{background:' + AREA.habit[0] + '}' +
    '.seg{border:0!important;background:var(--soft);border-radius:999px;padding:4px;gap:4px}' +
    '.seg button{border:0!important;border-radius:999px}.seg button.on{background:var(--ink);color:var(--bg)}' +
    '.chk{border:1.5px solid rgba(43,33,30,.25)!important;border-radius:50%;background:transparent}' +
    '.chk.on{background:var(--ink);color:var(--bg);border-color:var(--ink)!important;animation:v6pop .35s var(--ease)}' +
    '.toggle{border:0!important;background:#E2D6C6}.toggle::after{border:0!important;box-shadow:0 1px 3px rgba(0,0,0,.18)}.toggle.on{background:var(--ink)}' +
    '.addline .go,.plusbtn{border:0!important;background:var(--ink);color:var(--bg);border-radius:50%}' +
    '.qty{box-shadow:none}.qty .v{color:var(--bg)}.qty .add{background:var(--yel);color:var(--ink)}' +
    '.inlist{border:0}' +
    '.sheet-h .ok{border:0!important;background:var(--ink);color:var(--bg)}' +
    '.menu button{border:0!important;background:var(--card)}' +
    /* tiles */
    '.tile{border:0!important;border-radius:26px;transform:none!important;box-shadow:none!important}' +
    '.tile.focus{outline:2px solid var(--ink);outline-offset:2px}' +
    '.tile .tplus{border:0!important;background:rgba(255,255,255,.65);border-radius:999px}' +
    '.tile .tfill{background:rgba(255,255,255,.35)}' +
    '.tile::before{content:"";position:absolute;width:86px;height:72px;border-radius:45% 55% 60% 40%;inset-inline-end:-18px;bottom:-22px;background:var(--blob,transparent);pointer-events:none}' +
    Object.keys(TILE_AREA).map(function (k) { var a = AREA[TILE_AREA[k]]; return '.tile[data-t="' + k + '"]{background:' + a[0] + '!important;color:' + a[2] + '!important;--blob:' + a[1] + '}'; }).join('') +
    '.tile[data-t="act"]{--blob:transparent}' +
    '.tile[data-t^="h:"]{--blob:rgba(255,255,255,.28)}' +
    '.board.editing .tile{outline:1.5px dashed rgba(43,33,30,.35);outline-offset:-1px}' +
    '.habit{border:0!important;box-shadow:none!important}' +
    /* tab bar */
    '.tabbar{background:var(--ink);box-shadow:0 10px 30px rgba(43,33,30,.18)}' +
    '@media (max-width:959px){.tabbar{border-radius:999px;height:64px}.tabbar .plus{transform:translateY(-16px)!important}.tabbar .plus:active{transform:translateY(-16px) scale(.9)!important}}' +
    '@media (min-width:960px){.tabbar{border-radius:32px}.tabbar .plus{transform:none!important}.tabbar button.on::after{bottom:10px}}' +
    '.tabbar button{color:#CBBFB3;font-size:10.5px}.tabbar button.on{color:#fff;font-weight:500}' +
    '.tabbar button .i{display:flex;justify-content:center;margin-bottom:2px;transition:transform .25s var(--ease)}.tabbar button .i svg{width:22px;height:22px}' +
    '.tabbar button.on .i{transform:translateY(-2px)}' +
    '.tabbar button.on::after{content:"";position:absolute;bottom:7px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--yel)}' +
    '.tabbar .plus{border:0!important;box-shadow:0 6px 16px rgba(142,43,51,.35)!important;background:var(--bur);color:#fff;border-radius:50%;width:58px;height:58px;transition:transform .25s var(--ease)}' +
    '.tabbar .plus svg{width:26px;height:26px}' +
    '.tbadge{background:var(--yel)}' +
    /* sheets, toast, celebrate */
    '.scrim{background:rgba(43,33,30,.35);animation:fade .2s}' +
    '.sheet{border-top:0!important;border-radius:30px 30px 0 0;animation:v6up .38s var(--ease)}' +
    '.grab{background:var(--ink);opacity:.18}' +
    '.toast{box-shadow:0 8px 24px rgba(0,0,0,.2);border-radius:999px;animation:v6toast .35s var(--ease)}' +
    '.undobar,.selbar{box-shadow:0 8px 24px rgba(0,0,0,.2)!important;border-radius:999px!important}' +
    '.celebrate .box{border:0!important;box-shadow:0 20px 50px rgba(0,0,0,.25)!important;animation:v6pop .45s var(--ease)}' +
    /* press feedback */
    'button,.tile,.chip,[role=button]{transition:transform .18s var(--ease),background-color .2s}' +
    '.btn:active,.icon-btn:active,.chip:active,.tile:active,.menu button:active,.seg button:active{transform:scale(.96)!important;box-shadow:none}' +
    /* entrance */
    '.v6in>*{animation:v6rise .45s var(--ease) both}' +
    '.v6in>*:nth-child(2){animation-delay:.04s}.v6in>*:nth-child(3){animation-delay:.08s}.v6in>*:nth-child(4){animation-delay:.12s}.v6in>*:nth-child(n+5){animation-delay:.16s}' +
    '.v6in .board>.tile{animation:v6rise .45s var(--ease) both}' +
    '.v6in .board>.tile:nth-child(2){animation-delay:.05s}.v6in .board>.tile:nth-child(3){animation-delay:.1s}.v6in .board>.tile:nth-child(4){animation-delay:.15s}.v6in .board>.tile:nth-child(n+5){animation-delay:.2s}' +
    '.row.v6done{animation:v6fade .4s ease}' +
    '@keyframes v6rise{from{opacity:0;transform:translateY(10px)}}' +
    '@keyframes v6up{from{transform:translateY(40%);opacity:.6}}' +
    '@keyframes v6pop{0%{transform:scale(.6)}60%{transform:scale(1.12)}100%{transform:scale(1)}}' +
    '@keyframes v6toast{from{opacity:0;transform:translate(-50%,16px)}}' +
    '@keyframes v6fade{50%{background:rgba(185,204,138,.35)}}' +
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}' +
    /* round-1 refinements */
    '.sheet-h .x,.sheet-h button:not(.ok){border:0!important;background:var(--soft)!important;border-radius:999px;box-shadow:none!important}' +
    '.tile.focus{outline:0!important;box-shadow:0 10px 24px rgba(43,33,30,.14)!important}' +
    '.cday{border:0!important;background:rgba(255,255,255,.55)!important}.cday.td{background:var(--yel)!important}.cday.on{background:var(--ink)!important;color:var(--bg)!important}' +
    '#sheet .menu button[data-a=shopQuick]{background:' + AREA.shop[0] + '!important;color:' + AREA.shop[2] + '}' +
    '#sheet .menu button[data-a=expAny],#sheet .menu button[data-a=incomeNew]{background:' + AREA.money[0] + '!important;color:' + AREA.money[2] + '}' +
    '#sheet .menu button[data-a=taskNew],#sheet .menu button[data-a=remNew],#sheet .menu button[data-a=calNew]{background:' + AREA.task[0] + '!important;color:' + AREA.task[2] + '}' +
    '#sheet .menu button[data-a=habitPick]{background:' + AREA.habit[0] + '!important;color:' + AREA.habit[2] + '}' +
    '.v6-money .hero{background:' + AREA.money[0] + '!important;color:' + AREA.money[2] + '!important}' +
    '.v6-money .title{color:' + AREA.money[2] + '}.v6-tasks .title{color:' + AREA.task[2] + '}.v6-shop .title{color:' + AREA.shop[2] + '}' +
    'html body .superbtn{background:' + AREA.shop[0] + '!important;color:' + AREA.shop[2] + '}' +
    'html body .superon{background:' + AREA.shop[0] + ';color:' + AREA.shop[2] + ';border:0}' +
    /* login (light touch for now, full redo in round 2) */
    '.login .blob1,.login .blob2{border:0!important}.login .face{border:0!important;box-shadow:0 16px 40px rgba(0,0,0,.25)!important;border-radius:50%}' +
    '.login .gbtn{border:0!important;box-shadow:0 8px 24px rgba(0,0,0,.2)!important;border-radius:999px}.login .gbtn .g{border:0;background:#fff}';

  var st = document.createElement('style'); st.id = 'v6css'; st.textContent = css;
  function keepLast() { if (st.parentNode && st !== document.head.lastElementChild) document.head.appendChild(st); }
  document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded', keepLast);
  window.addEventListener('load', keepLast);
  try { new MutationObserver(keepLast).observe(document.head, { childList: true }); } catch (e) {}


  /* tab bar icons (simple line drawings, our own) */
  var P = 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  var ICON = {
    today: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/></svg>',
    tasks: '<svg viewBox="0 0 24 24" ' + P + '><rect x="4" y="4" width="16" height="16" rx="5"/><path d="M9 12l2 2 4-4"/></svg>',
    money: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3.5" y="6" width="17" height="13" rx="4"/><path d="M3.5 10h17M16 14.5h1.5"/></svg>',
    shop: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 8h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };
  F.v6Icons = function () {
    [].forEach.call(document.querySelectorAll('.tabbar [data-tab]'), function (b) {
      var k = b.getAttribute('data-tab'); if (!ICON[k] || b.getAttribute('data-v6')) return;
      b.setAttribute('data-v6', '1');
      if (k === 'add') { b.innerHTML = ICON.add; return; }
      var i = b.querySelector('.i'); if (i) i.innerHTML = ICON[k];
    });
  };

  /* entrance animation only when the screen changes, not on every re-render */
  var _r = F.render, lastView = null;
  F.render = function () {
    var out = _r.apply(this, arguments);
    F.v6Icons();
    var app = document.getElementById('app');
    if (app) app.className = app.className.replace(/\bv6-\w+/g, '').trim() + ' v6-' + (S.view || 'today');
    if (app && S.ready && S.view !== lastView) {
      lastView = S.view;
      app.classList.remove('v6in'); void app.offsetWidth; app.classList.add('v6in');
      clearTimeout(F._v6t); F._v6t = setTimeout(function () { app.classList.remove('v6in'); }, 900);
    }
    return out;
  };
  document.addEventListener('DOMContentLoaded', F.v6Icons);
})();

/* pet icons as extra app-icon choices, with a background color of your choice */
(function () {
  if (!F.ICONS) return;
  var PETS = { dog: 'yel', cats: 'sky', chi: 'pink' };
  var BG = [['yel', '#F7DE85'], ['sky', '#C3D7F0'], ['pink', '#F3C6D6'], ['olive', '#CBD7A6'], ['cream', '#F6EFE4'], ['bur', '#8E2B33']];
  var cur = function () { return store.get('fer.icon') || 'burgundy'; };
  var petOf = function (k) { var p = String(k).split('-')[0]; return PETS[p] ? p : ''; };
  var bgOf = function (p) { var k = cur(); return petOf(k) === p && k.split('-')[1] ? k.split('-')[1] : (store.get('fer.iconBg') || PETS[p]); };
  var sw = function (p) { return 'url(icon-' + p + '-' + bgOf(p) + '-180.png) center/cover'; };
  Object.keys(PETS).forEach(function (p) { if (!F.ICONS.some(function (y) { return y[0] === p; })) F.ICONS.push([p, sw(p)]); });
  /* old single-color keys from the first pet version */
  if (PETS[cur()]) store.set('fer.icon', cur() + '-' + PETS[cur()]);

  F.applyIcon = function () {
    var k = cur(), l = document.querySelector('link[rel=apple-touch-icon]');
    if (l) l.setAttribute('href', k === 'burgundy' ? 'icon-180.png' : 'icon-' + k + '-512.png?v=47');
    /* iPhone takes the home-screen icon from the manifest when it has one, so each icon has its own manifest file */
    var mf = k === 'burgundy' ? 'manifest.webmanifest' : 'manifest-' + k + '.webmanifest?v=47';
    var ml = document.querySelector('link[rel=manifest]'); if (ml && ml.getAttribute('href') !== mf) ml.setAttribute('href', mf);
  };
  var _icon = F.A.icon;
  F.A.icon = function (el) {
    var v = el.getAttribute('data-v');
    if (!PETS[v]) { var r = _icon.apply(this, arguments); refresh(); return r; }
    store.set('fer.icon', v + '-' + bgOf(v)); F.applyIcon(); refresh();
    F.toast(t('כדי לראות את האייקון החדש: מסירים את האפליקציה ממסך הבית ומוסיפים שוב.'), 5000);
  };
  F.A.iconBg = function (el) {
    var p = petOf(cur()); if (!p) return;
    var b = el.getAttribute('data-v'); store.set('fer.iconBg', b); store.set('fer.icon', p + '-' + b); F.applyIcon(); refresh();
  };
  function refresh() {
    var btns = document.querySelectorAll('#sheet [data-a=icon]'); if (!btns.length) return;
    var k = cur(), p = petOf(k), box = btns[0].parentNode, row = box.closest('.row') || box.parentNode;
    [].forEach.call(btns, function (b) {
      var v = b.getAttribute('data-v'), on = PETS[v] ? v === p : v === k;
      if (b.classList.contains('on') !== on) b.classList.toggle('on', on);
      if (PETS[v]) { var s = b.querySelector('span'), want = sw(v); if (s && s.getAttribute('data-bg') !== want) { s.setAttribute('data-bg', want); s.style.background = want; } }
    });
    var fp = document.querySelector('#sheet [data-a=ferPicSheet]'), fr = fp && (fp.closest('.row') || fp);
    if (fr && fr.parentNode) fr.parentNode.removeChild(fr);
    var ex = document.getElementById('v6bg');
    if (!p) { if (ex) ex.remove(); return; }
    var b0 = bgOf(p), html = '<span class="grow">🖌️ ' + esc(t('צבע רקע לאייקון')) + '</span><div class="chips">' + BG.map(function (c) { return '<button class="chip' + (c[0] === b0 ? ' on' : '') + '" data-a="iconBg" data-v="' + c[0] + '" aria-label="' + c[0] + '" style="padding:3px"><span style="display:inline-block;width:28px;height:28px;border-radius:50%;background:' + c[1] + ';vertical-align:middle"></span></button>'; }).join('') + '</div>';
    if (ex && ex.getAttribute('data-k') === k) return;
    if (!ex) { ex = document.createElement('div'); ex.id = 'v6bg'; ex.className = 'row'; row.parentNode.insertBefore(ex, row.nextSibling); }
    ex.setAttribute('data-k', k); ex.innerHTML = html;
  }
  var sh = document.getElementById('sheet');
  if (sh) try { new MutationObserver(function () { refresh(); }).observe(sh, { childList: true, subtree: true }); } catch (e) {}
  var st = document.createElement('style'); st.textContent = '[data-a=icon] span{width:34px!important;height:34px!important;border-radius:10px!important;border:0!important}[data-a=icon]{padding:3px!important}#v6bg .chips{flex-wrap:wrap;justify-content:flex-end}'; document.head.appendChild(st);
  try { F.applyIcon(); } catch (e) {}
})();
