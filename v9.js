/* Fernanda · v9: one place for habits. Any day can be seen and changed, not only today */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'כל ההרגלים': 'Todos los hábitos', 'צפייה ועריכה של כל יום': 'Ver y editar cualquier día', 'חזרה': 'Volver', 'שבוע קודם': 'Semana anterior', 'שבוע הבא': 'Semana siguiente', 'חודש קודם': 'Mes anterior', 'חודש הבא': 'Mes siguiente',
    'חזרה להיום': 'Volver a hoy', '{a} מתוך {b} הרגלים הושלמו': '{a} de {b} hábitos cumplidos', 'עוד אין הרגלים.': 'Todavía no hay hábitos.', 'להוסיף הרגל': 'Agregar un hábito', 'היסטוריה': 'Historial', 'להוריד': 'Restar', 'לשנות כמות': 'Cambiar cantidad',
    'כמה היה ב{d}?': '¿Cuánto fue el {d}?', 'עריכת ימים קודמים': 'Editar días anteriores', 'שמירה': 'Guardar', 'יעד: {g} {u}': 'Meta: {g} {u}', 'כמה שיותר צבע, יותר הרגלים הושלמו': 'Más color, más hábitos cumplidos', 'הושלמו היום': 'cumplidos hoy'
  });
  var css = '' +
    '.hb-w{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:6px;margin-top:20px;text-align:center}.hb-w button{width:44px;height:44px;border-radius:50%;background:var(--card);font-weight:800;font-size:18px}.hb-w button:disabled{opacity:.3}' +
    '.hb-d{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:10px}' +
    '.hb-d button{border-radius:18px;background:var(--card);padding:8px 0 9px;display:grid;justify-items:center;gap:3px;font-size:12px;line-height:1.1}.hb-d b{font-size:17px}.hb-d button:disabled{opacity:.35}' +
    '.hb-d i{width:22px;height:6px;border-radius:9px;background:rgba(43,33,30,.13);overflow:hidden;display:block}.hb-d i::after{content:"";display:block;height:100%;width:var(--p);background:var(--bur)}' +
    '.hb-d .on{background:var(--ink);color:var(--bg)}.hb-d .on i{background:rgba(255,255,255,.25)}.hb-d .on i::after{background:var(--yel)}' +
    '.hb-t{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:20px 4px 0}.hb-t .h-font{font-size:21px}' +
    '.hb-r{position:relative;overflow:hidden;border-radius:24px;margin-top:10px;padding:12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--card)}' +
    '.hb-r::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:var(--p);background:var(--c);opacity:.5;transition:width .25s}.hb-r>*{position:relative}' +
    '.hb-n{display:flex;gap:10px;align-items:center;text-align:start;min-height:44px}.hb-n .e{font-size:26px}.hb-n b{display:block;font-size:16px;overflow-wrap:anywhere}.hb-n small{font-size:12.5px}' +
    '.hb-q{display:flex;align-items:center;gap:4px;background:var(--bg);border-radius:99px;padding:3px}.hb-q button{width:42px;height:42px;border-radius:50%;font-size:20px;font-weight:800}.hb-q .v{width:auto;min-width:46px;padding:0 4px;font-size:18px;text-decoration:underline dotted;text-underline-offset:4px;text-decoration-thickness:1.5px}.hb-q .p{background:var(--ink);color:var(--bg)}' +
    '.hb-m{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin-top:10px;text-align:center;font-size:12px}.hb-m span{color:var(--muted)}.hb-m button{aspect-ratio:1;max-height:58px;width:100%;border-radius:12px;font-size:13.5px;font-weight:700;background:color-mix(in srgb,var(--bur) calc(var(--k)*100%),var(--dash))}.hb-m button:disabled{opacity:.35}.hb-m .on{box-shadow:0 0 0 2.5px var(--ink)}' +
    '@media (max-width:959px){html .tabbar{grid-template-columns:repeat(3,minmax(0,2fr)) 66px repeat(2,minmax(0,3fr));padding:0 6px}}@media (min-width:960px){html .tabbar{grid-template-rows:repeat(6,minmax(0,90px))}}' +
    '#app .card.hb-c .hb-w{margin-top:0}.hb-c .hb-w button{background:var(--soft)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- changing any day. Taps are collected for a moment and saved once, so fast tapping is safe ---------- */
  var wait = {}, busy = {};
  var key = function (hid, d) { return d + '_' + hid; };
  var _hval = F.hval;
  F.hval = function (hid, d) { var k = key(hid, d || todayStr()); return k in wait ? wait[k].v : _hval(hid, d); };
  var flush = function (k) {
    var w = wait[k]; if (!w || busy[k]) return;
    clearTimeout(w.t); busy[k] = 1; var v = w.v, l = F.hlog(w.h, w.d);
    var done = function () { delete busy[k]; if (wait[k] && wait[k].v !== v) flush(k); else { delete wait[k]; F.render(); } };
    var p; try { p = l ? S.priv.update('habitlog', l, { count: v }) : S.priv.append('habitlog', { id: k, date: w.d, habit: w.h, count: v }); } catch (e) { p = Promise.reject(e); }
    F.run(p).then(done, function () { delete busy[k]; delete wait[k]; F.render(); });
  };
  F.setHabitDay = function (h, d, v) {
    if (d > todayStr()) return;
    var k = key(h.id, d), before = F.hval(h.id, d), g = num(h.goal) || 1; v = Math.max(0, r2(v)); if (v === before) return;
    if (wait[k]) clearTimeout(wait[k].t);
    wait[k] = { h: h.id, d: d, v: v, t: setTimeout(function () { flush(k); }, 700) };
    F.render();
    if (d === todayStr() && before < g && v >= g) { var o = { habit: t(h.name), v: F.hnum(h, v), goal: F.hnum(h, g), unit: F.hunit(h) }; F.celebrate(h.emoji || '⭐', tf('{habit}: יעד!', o), F.line('habitGoal', o)); }
  };
  var flushAll = function () { Object.keys(wait).forEach(flush); };
  window.addEventListener('pagehide', flushAll);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushAll(); });
  /* a sync replaces the rows in memory, so save what is waiting first */
  var _sync = F.sync;
  F.sync = function () { if (!Object.keys(wait).length) return _sync.apply(this, arguments); var a = arguments, me = this; flushAll(); return new Promise(function (r) { setTimeout(r, 1500); }).then(function () { return _sync.apply(me, a); }); };
  /* the +1 on the home screen joins a change that is still waiting */
  var _log = F.logHabit;
  F.logHabit = function (h, delta) { var k = key(h.id, todayStr()); if (!(k in wait)) return _log.apply(this, arguments); var v = Math.max(0, r2(F.hval(h.id) + delta)); F.setHabitDay(h, todayStr(), v); return v; };

  /* ---------- the screen ---------- */
  var DOW = function (i) { return (F.lang === 'es' ? ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] : ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'])[i]; };
  var wday = function (d) { return new Date(d + 'T12:00:00').getDay(); };
  var share = function (d, only) { var hs = only ? [only] : F.habits(); if (!hs.length) return 0; return hs.reduce(function (s, h) { return s + Math.min(1, F.hval(h.id, d) / (num(h.goal) || 1)); }, 0) / hs.length; };
  var met = function (d) { return F.habits().filter(function (h) { return F.hval(h.id, d) >= (num(h.goal) || 1); }).length; };
  var arrows = function (a, title, p, n, last) { return '<div class="hb-w"><button data-a="' + a + '" data-v="-1" aria-label="' + t(p) + '">‹</button><span class="h-font" style="font-size:18px">' + title + '</span><button data-a="' + a + '" data-v="1" aria-label="' + t(n) + '"' + (last ? ' disabled' : '') + '>›</button></div>'; };
  var dm = function (d) { return Number(d.slice(8)) + '.' + Number(d.slice(5, 7)); };

  F.vHabits = function () {
    var td = todayStr(), d = S.habDay && S.habDay <= td ? S.habDay : td, hs = F.habits(), i, x;
    var h = F.topbar(t('הרגלים'));
    if (!hs.length) return h + '<div class="card" style="margin-top:24px"><div class="empty">' + t('עוד אין הרגלים.') + '</div></div><button class="btn" data-a="habitNew">+ ' + t('להוסיף הרגל') + '</button>';
    var sun = addDays(d, -wday(d)), sat = addDays(sun, 6);
    h += arrows('habWeek', '<span dir="ltr">' + dm(sun) + ' – ' + dm(sat) + '</span>', 'שבוע קודם', 'שבוע הבא', sat >= td) + '<div class="hb-d">';
    for (i = 0; i < 7; i++) { x = addDays(sun, i); h += '<button data-a="habDay" data-d="' + x + '" class="' + (x === d ? 'on' : '') + '"' + (x > td ? ' disabled' : '') + ' style="--p:' + Math.round(share(x) * 100) + '%"><span>' + (x === td ? t('היום') : DOW(i)) + '</span><b class="num">' + Number(x.slice(8)) + '</b><i></i></button>'; }
    h += '</div><div class="hb-t"><span><span class="h-font">' + F.dateLabel(d) + '</span><br><small class="muted">' + tf('{a} מתוך {b} הרגלים הושלמו', { a: met(d), b: hs.length }) + '</small></span>' + (d !== td ? '<button class="link" data-a="habDay" data-d="' + td + '">' + t('חזרה להיום') + '</button>' : '') + '</div>';
    h += hs.map(function (y) {
      var v = F.hval(y.id, d), g = num(y.goal) || 1, n = F.streak(y);
      return '<div class="hb-r" style="--c:' + esc(y.color || '#C3D7F0') + ';--p:' + Math.min(100, Math.round(v / g * 100)) + '%"><button class="hb-n" data-a="habitOpen" data-id="' + esc(y.id) + '"><span class="e">' + esc(y.emoji || '⭐') + '</span><span><b>' + esc(t(y.name)) + (v >= g ? ' ✓' : '') + '</b><small>' + esc(tf('יעד: {g} {u}', { g: F.hnum(y, g), u: F.hunit(y) }).trim()) + (n ? ' · 🔥 ' + n : '') + '</small></span></button>' +
        '<div class="hb-q" dir="ltr"><button data-a="habStep" data-id="' + esc(y.id) + '" data-v="-1" aria-label="' + t('להוריד') + '"' + (v ? '' : ' style="opacity:.35"') + '>−</button><button class="v num" data-a="habExact" data-id="' + esc(y.id) + '" aria-label="' + t('לשנות כמות') + '">' + esc(F.hnum(y, v)) + '</button><button class="p" data-a="habStep" data-id="' + esc(y.id) + '" data-v="1" aria-label="' + t('הוספה') + '">+</button></div></div>';
    }).join('');
    h += '<button class="btn wh" data-a="habitNew">+ ' + t('להוסיף הרגל') + '</button>';
    /* the month */
    var mk = S.habMonth || monthKey(d), only = S.habOnly && hs.filter(function (y) { return y.id === S.habOnly; })[0], f = mk + '-01', nd = new Date(Number(mk.slice(0, 4)), Number(mk.slice(5)), 0).getDate();
    h += '<div class="card hb-c" style="margin-top:20px">' + arrows('habMonth', esc(F.monthName(mk)), 'חודש קודם', 'חודש הבא', mk >= monthKey(td)) +
      (hs.length > 1 ? '<div class="chips" style="margin-top:10px"><button class="chip' + (only ? '' : ' on') + '" data-a="habOnly" data-id="">' + t('הכול') + '</button>' + hs.map(function (y) { return '<button class="chip' + (only === y ? ' on' : '') + '" data-a="habOnly" data-id="' + esc(y.id) + '">' + esc((y.emoji || '') + ' ' + t(y.name)) + '</button>'; }).join('') + '</div>' : '') + '<div class="hb-m">';
    for (i = 0; i < 7; i++) h += '<span>' + DOW(i) + '</span>';
    for (i = wday(f); i > 0; i--) h += '<span></span>';
    for (i = 1; i <= nd; i++) { x = mk + '-' + pad(i); h += '<button data-a="habDay" data-d="' + x + '" data-up="1" class="num' + (x === d ? ' on' : '') + '" style="--k:' + r2(share(x, only) * .55) + '"' + (x > td ? ' disabled' : '') + '>' + i + '</button>'; }
    return h + '</div><div class="hint">' + t('כמה שיותר צבע, יותר הרגלים הושלמו') + '</div></div>';
  };
  var _vt = F.vToday; F.vToday = function () { return S.view === 'habits' ? F.vHabits() : _vt.apply(this, arguments); };
  /* a tab of its own, next to tasks; the + stays in the middle */
  var bar = document.getElementById('tabbar'), plus = bar && bar.querySelector('.plus');
  if (plus) plus.insertAdjacentHTML('beforebegin', '<button data-a="habits" data-tab="habits"><span class="i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.500" width="16" height="14.500" rx="4"/><path d="M8.500 3.500v4M15.500 3.500v4M8.500 14l2.400 2.300 4.600-4.600"/></svg></span><span data-i18n>הרגלים</span></button>');

  var hab = function (el) { return S.priv && S.priv.find('habits', el.getAttribute('data-id')); };
  var cur = function () { var td = todayStr(); return S.habDay && S.habDay <= td ? S.habDay : td; };
  Object.assign(F.A, {
    habits: function () { S.habDay = todayStr(); S.habMonth = ''; F.close(); F.go('habits'); },
    habDay: function (el) { S.habDay = el.getAttribute('data-d'); S.habMonth = ''; F.render(); if (el.getAttribute('data-up')) window.scrollTo({ top: 0, behavior: 'smooth' }); },
    habWeek: function (el) { var d = addDays(cur(), 7 * Number(el.getAttribute('data-v'))), td = todayStr(); S.habDay = d > td ? td : d; S.habMonth = ''; F.render(); },
    habMonth: function (el) { S.habMonth = F.shiftMonth(S.habMonth || monthKey(cur()), Number(el.getAttribute('data-v'))); F.render(); },
    habOnly: function (el) { S.habOnly = el.getAttribute('data-id'); F.render(); },
    habStep: function (el) { var h = hab(el), d = cur(); if (h) F.setHabitDay(h, d, F.hval(h.id, d) + Number(el.getAttribute('data-v')) * (num(h.step) || 1)); },
    habExact: function (el) {
      var h = hab(el), d = cur(); if (!h) return; S.form = { kind: 'habExact', id: h.id, d: d };
      F.sheet('<div class="sheet-h"><button class="x" data-a="close">' + t('ביטול') + '</button><span class="h-font">' + esc((h.emoji || '') + ' ' + t(h.name)) + '</span><button class="ok" data-a="habExactSave">' + t('שמירה') + '</button></div><div class="lbl">' + esc(tf('כמה היה ב{d}?', { d: F.dateLabel(d) })) + '</div><div class="amount"><input id="habX" inputmode="decimal" value="' + esc(F.hval(h.id, d)) + '"><span>' + esc(F.isMl(h) ? t('מ״ל') : t(h.unit || '')) + '</span></div>');
      var x = $('habX'); if (x) { x.focus(); x.select(); }
    },
    habExactSave: function () { var f = S.form, h = f && S.priv.find('habits', f.id), x = $('habX'); if (!h || !x) return; var v = num(String(x.value).replace(',', '.')); F.close(); F.setHabitDay(h, f.d, v); }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.id === 'habX') { ev.preventDefault(); F.A.habExactSave(); } });

  /* ---------- more ways in: a card for the board, the + menu, a habit's own window, settings ---------- */
  F.TILES.habits = { e: '🌱', n: 'כל ההרגלים', d: 'צפייה ועריכה של כל יום', def: 's', cat: 'habits' };
  var _tile = F.tileHtml;
  F.tileHtml = function (b, i, edit) {
    var h = _tile.apply(this, arguments); if (b.t !== 'habits') return h;
    if (!edit) h = h.replace(' data-lp="boardEdit"', ' data-a="habits" data-lp="boardEdit"');
    var k = h.indexOf('>') + 1, td = todayStr();
    return h.slice(0, k) + '<div class="tl">🌱 ' + t('כל ההרגלים') + '</div><div class="tb">' + met(td) + '/' + F.habits().length + '</div><div class="ts">' + t('הושלמו היום') + '</div>' + h.slice(k);
  };
  var row = function () { return '<button class="btn wh" data-a="habits">🌱 ' + t('כל ההרגלים') + '</button>'; };
  var _pick = F.habitPick;
  F.habitPick = function () { _pick.apply(this, arguments); var s = document.querySelector('#sheet .sheet'); if (s) s.insertAdjacentHTML('beforeend', row()); };
  var _hs = F.habitSheet;
  F.habitSheet = function () { _hs.apply(this, arguments); var s = document.querySelector('#sheet .sheet'); if (s && S.view !== 'habits') s.insertAdjacentHTML('beforeend', '<button class="btn wh" data-a="habits">📅 ' + t('עריכת ימים קודמים') + '</button>'); };
  var _rows = F.setRows;
  F.setRows = function () { var R = _rows.apply(this, arguments); (R.groups.home = R.groups.home || []).push('<button class="row" style="width:100%" data-a="habits"><span class="grow" style="text-align:start">🌱 ' + t('כל ההרגלים') + '</span><span class="muted">' + F.habits().length + ' ›</span></button>'); return R; };
})();
