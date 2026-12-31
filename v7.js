/* Fernanda · v7: "our home" — the smart home guide (what each remote press does, what to say, good to know).
   The guide itself lives in the shared sheet (settings → house) and comes in through the import button, so nothing about the home is in this public file. */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'הבית החכם': 'La casa', 'כפתורים ומה להגיד': 'Botones y qué decir', 'כפתורים': 'Botones', 'מה להגיד': 'Qué decir', 'טוב לדעת': 'Bueno saber',
    'אחרי Hey Google': 'Después de “Hey Google”', 'חיפוש: קפה, מטבח, bye…': 'Buscar: café, cocina, bye…', 'לחיצה': 'Un toque', 'כפולה': 'Doble', 'החזקה': 'Mantener',
    'המדריך לבית עוד לא נטען. הגדרות ← נתונים ← ייבוא קובץ.': 'La guía todavía no está cargada. Ajustes → Datos → Importar archivo.',
    'המדריך לבית נכנס 🏠': 'La guía de la casa ya está 🏠', 'צריך קודם מרחב משותף': 'Primero hace falta un espacio compartido', 'איך עובד הבית': 'Cómo funciona la casa'
  });
  var css = '' +
    '.tile[data-t="house"]{background:#EBC9AE!important;color:#5A2E12!important;--blob:#DFB391}' +
    '.hs-r{background:var(--card);border-radius:24px;padding:14px;margin-top:12px;display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px}' +
    '.hs-r h3{grid-column:1/-1;margin:0 0 10px;font-size:18px}' +
    '.hs-dev{direction:ltr;border-radius:18px;background:var(--soft);display:grid;grid-template-rows:1fr 1fr;font-weight:800;font-size:14px}' +
    '.hs-dev span{display:grid;place-items:center}.hs-dev span+span{border-top:2px solid var(--card)}' +
    '.hs-side{display:grid;grid-template-rows:1fr 1fr}.hs-side>div{align-self:center;padding:5px 0}' +
    '.hs-side>div+div{border-top:1px solid var(--dash)}' +
    '.hs-a{display:flex;gap:10px;align-items:baseline;padding:5px 0;line-height:1.3}.hs-a small{flex:0 0 62px;color:var(--muted);font-size:13px}.hs-a b{font-weight:700;min-width:0}' +
    '.hs-day{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}.hs-day div{border-radius:20px;padding:12px;color:#fff;line-height:1.35}' +
    '.hs-day b{display:block;font-size:17px}.hs-day span{display:block;font-size:13px}' +
    '.hs-s{padding:12px 0;border-top:1px solid var(--dash)}.hs-s:first-child{border-top:0}.hs-s b{display:block;font-size:16px}.hs-s i{display:block;font-style:normal;font-size:13px;color:var(--muted)}.hs-s p{margin:3px 0 0;font-size:14px;line-height:1.45}' +
    '.hs-ul{margin:0;padding-inline-start:18px;font-size:14.5px;line-height:1.5}.hs-ul li{margin:7px 0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  F.house = function () { var d = F.ss('house', null); return d && Array.isArray(d.remotes) ? d : null; };
  /* every text is either a plain string (a command, the same in both languages) or { he, es } */
  var x = function (v) { return v && typeof v === 'object' ? (F.lang === 'es' && v.es ? v.es : v.he) : String(v == null ? '' : v); };
  var X = function (v) { return '<bdi>' + esc(x(v)) + '</bdi>'; };

  /* ---------- the tile ---------- */
  F.TILES.house = { e: '🏠', n: 'הבית החכם', d: 'כפתורים ומה להגיד', def: 's', cat: 'together', ok: function () { return F.hasHouse ? F.hasHouse() : !!F.house(); } };
  var _tile = F.tileHtml;
  F.tileHtml = function (b, i, edit) {
    var h = _tile.apply(this, arguments); if (b.t !== 'house') return h;
    var k = h.indexOf('>') + 1, body = '<div class="tl">🏠 ' + t('הבית החכם') + '</div><div class="ts" style="margin-top:6px;font-size:14px">' + t('כפתורים ומה להגיד') + '</div>';
    if (!edit) h = h.replace(' data-lp="boardEdit"', ' data-a="houseOpen" data-lp="boardEdit"');
    k = h.indexOf('>') + 1;
    return h.slice(0, k) + body + h.slice(k);
  };
  /* shows up on the board once by itself, for each of us; after that you can take it down like any tile */
  var _board = F.board;
  F.board = function () {
    var b = _board.apply(this, arguments);
    if (S.priv && F.house() && !store.get('fer.bv7')) {
      store.set('fer.bv7', '1');
      if (!b.some(function (y) { return y.t === 'house'; })) { b = b.concat([{ t: 'house', s: 's' }]); try { F.boardSave(b); } catch (e) {} }
    }
    return b;
  };

  /* ---------- the screen ---------- */
  var remotes = function (d) {
    var side = function (list) { return '<div>' + (list || []).map(function (a) { return '<div class="hs-a"><small>' + t({ p: 'לחיצה', d: 'כפולה', h: 'החזקה' }[a[0]] || '') + '</small><b>' + X(a[1]) + '</b></div>'; }).join('') + '</div>'; };
    var h = d.remotes.map(function (r) { return '<div class="hs-r"><h3>' + X(r.name) + '</h3><div class="hs-dev"><span>On</span><span>Off</span></div><div class="hs-side">' + side(r.on) + side(r.off) + '</div></div>'; }).join('');
    if (d.day) h += '<div class="lbl">' + X(d.day.title) + '</div><div class="hint">' + X(d.day.note) + '</div><div class="hs-day">' + d.day.parts.map(function (p) { return '<div style="background:' + esc(p.c) + '"><b>' + X(p.n) + '</b><span>' + X(p.when) + '</span><span>' + X(p.what) + '</span></div>'; }).join('') + '</div>' + (d.day.after ? '<div class="hint">' + X(d.day.after) + '</div>' : '');
    return h;
  };
  F.houseSay = function (q) {
    var d = F.house(); if (!d) return ''; q = String(q || '').trim().toLowerCase();
    var h = (d.say || []).map(function (g) {
      var l = g.items.filter(function (a) { return !q || [x(g.name), a.say, a.also, x(a.what)].join(' ').toLowerCase().indexOf(q) >= 0; });
      return l.length ? '<div class="lbl">' + X(g.name) + '</div><div class="card">' + l.map(function (a) { return '<div class="hs-s"><b>' + X(a.say) + '</b>' + (a.also ? '<i>' + X(a.also) + '</i>' : '') + '<p>' + esc(x(a.what)) + '</p></div>'; }).join('') + '</div>' : '';
    }).join('');
    return h || '<div class="empty">' + t('לא מצאתי.') + '</div>';
  };
  var notes = function (d) { return (d.notes || []).map(function (n) { return '<div class="lbl">' + X(n.title) + '</div><div class="card"><ul class="hs-ul">' + n.items.map(function (i) { return '<li>' + esc(x(i)) + '</li>'; }).join('') + '</ul></div>'; }).join(''); };
  F.houseSheet = function () {
    var d = F.house(); if (!d) { F.toast(t('המדריך לבית עוד לא נטען. הגדרות ← נתונים ← ייבוא קובץ.'), 5000); return; }
    var tab = S.houseTab || 'btn', tabs = [['btn', 'כפתורים'], ['say', 'מה להגיד'], ['tips', 'טוב לדעת']];
    var h = '<div class="sheet-h"><span class="h-font" style="font-size:22px">🏠 ' + t('הבית החכם') + '</span><button class="x" data-a="close">' + t('סגירה') + '</button></div>' +
      '<div class="seg">' + tabs.map(function (y) { return '<button class="' + (y[0] === tab ? 'on' : '') + '" data-a="houseTab" data-v="' + y[0] + '">' + t(y[1]) + '</button>'; }).join('') + '</div>';
    if (tab === 'btn') h += remotes(d);
    else if (tab === 'say') h += '<div class="hint" style="margin-bottom:8px">' + t('אחרי Hey Google') + '</div><input type="search" id="houseQ" placeholder="🔍 ' + t('חיפוש: קפה, מטבח, bye…') + '" autocomplete="off"><div id="houseL">' + F.houseSay('') + '</div>';
    else h += notes(d);
    F.sheet(h); S.form = { kind: 'house' };
    var sh = document.querySelector('#sheet .sheet'); if (sh) sh.classList.add('full');
  };
  F.A.houseOpen = function () { S.houseTab = 'btn'; F.houseSheet(); };
  F.A.houseTab = function (el) { S.houseTab = el.getAttribute('data-v'); F.houseSheet(); };
  document.addEventListener('input', function (ev) { if (ev.target.id === 'houseQ') { var l = $('houseL'); if (l) l.innerHTML = F.houseSay(ev.target.value); } });

  /* ---------- import: the same button as every other file; importing again replaces the guide ---------- */
  var _plan = F.importPlanFile;
  F.importPlanFile = function (file) {
    var self = this, args = arguments, rd = new FileReader();
    rd.onload = function () {
      var p; try { p = JSON.parse(rd.result); } catch (e) { p = null; }
      if (!p || p.fernanda !== 'plan' || !p.house || !Array.isArray(p.house.remotes)) return _plan.apply(self, args);
      if (!S.shared) { F.toast(t('צריך קודם מרחב משותף'), 5000); return; }
      F.close();
      F.run(F.setSet(S.shared, 'house', p.house), t('המדריך לבית נכנס 🏠')).then(function () { F.A.houseOpen(); }).catch(function () {});
    };
    rd.onerror = function () { _plan.apply(self, args); };
    rd.readAsText(file);
  };
})();
