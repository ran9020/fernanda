/* Fernanda · home as a magnet board: tiles you pick, size and order yourself (long-press to edit) + settings as a full page */
'use strict';

(function () {
  var css = '' +
    '.board{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:104px;gap:12px;margin-top:14px;grid-auto-flow:dense}' +
    '.tile{position:relative;border:var(--b);border-radius:24px;padding:10px 12px;overflow:hidden;text-align:start;color:var(--ink);background:#fff;font-family:inherit;box-sizing:border-box;cursor:pointer;-webkit-user-select:none;user-select:none}' +
    '.tile.s{}.tile.m{grid-column:span 2}.tile.l{grid-row:span 2}' +
    '.tile .tl{font-size:12px;font-weight:800;position:relative}' +
    '.tile .tb{font-family:"Secular One",sans-serif;font-size:26px;line-height:1.1;margin-top:2px;position:relative}' +
    '.tile .ts{font-size:12.5px;font-weight:600;position:relative;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}' +
    '.tile .tfill{position:absolute;left:0;right:0;bottom:0;background:rgba(42,18,21,.13)}' +
    '.tile .tplus{position:absolute;bottom:8px;inset-inline-end:8px;min-width:40px;height:36px;border-radius:12px;border:var(--b);background:var(--bg);font-weight:800;font-size:15px;color:var(--ink);padding:0 8px;font-family:inherit}' +
    '.tile.focus{box-shadow:5px 5px 0 var(--ink)}' +
    '.tile:nth-child(3n+1){transform:rotate(-1deg)}.tile:nth-child(3n+2){transform:rotate(1deg)}.tile:nth-child(4n){transform:rotate(-.5deg)}' +
    '.board.editing .tile{border-style:dashed;animation:jig .32s ease-in-out infinite alternate;touch-action:none}' +
    '.board.editing .tile:nth-child(2n){animation-delay:.12s}' +
    '@keyframes jig{from{transform:rotate(-1.4deg)}to{transform:rotate(1.4deg)}}' +
    '@media (prefers-reduced-motion:reduce){.board.editing .tile{animation:none}}' +
    '.tile .tdel{position:absolute;top:4px;inset-inline-end:4px;width:30px;height:30px;border-radius:99px;border:var(--b);background:#fff;font-size:18px;font-weight:800;line-height:1;color:var(--ink);padding:0;z-index:2}' +
    '.tile .tsz{position:absolute;bottom:6px;inset-inline-end:6px;display:flex;gap:2px;background:#fff;border:2px solid var(--ink);border-radius:99px;padding:2px;z-index:2}' +
    '.tile .tsz button{width:30px;height:26px;border-radius:99px;border:0;background:none;font-size:11px;font-weight:800;color:var(--ink);font-family:inherit}' +
    '.tile .tsz button.on{background:var(--ink);color:var(--yel)}' +
    '.tile.dragging{opacity:.6;z-index:5}' +
    '.sheet.full{max-height:none;height:calc(100vh - 14px);height:calc(100dvh - 14px)}' +
    '.setsearch{position:sticky;top:-12px;z-index:3;background:var(--bg);padding:10px 0 6px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* ---------- data helpers ---------- */
F.homeLine = function () {
  var a = F.auth(), td = todayStr(), name = a.name || F.member(F.me()).name;
  var tasks = F.todayTasks(), open = tasks.filter(function (x) { return !x.done; }), done = tasks.length - open.length;
  var hr = new Date().getHours(), ctx = hr < 5 ? 'night' : hr < 12 ? 'morning' : hr < 17 ? 'noon' : hr < 22 ? 'evening' : 'night';
  var overdue = open.filter(function (x) { return x.due < td; }).length, water = F.habits().filter(function (h) { return h.fav; })[0];
  if (tasks.length && !open.length) return F.line('allDone', {});
  if (!tasks.length && ctx !== 'night') return F.line('noTasks', {});
  if (overdue && hr >= 10) return F.line('overdue', { n: overdue });
  if (water && hr >= 13 && F.hval(water.id) < (num(water.goal) || 1) / 2) return F.line('waterLow', { habit: t(water.name), v: F.hnum(water, F.hval(water.id)), goal: F.hnum(water, water.goal), unit: F.hunit(water) });
  return F.line(ctx, { name: name, total: tasks.length, done: done, left: open.length });
};
F.agendaLater = function () {
  var td = todayStr(), now = nowHM(), open = F.todayTasks().filter(function (x) { return !x.done; });
  var ag = open.filter(function (x) { return x.time && x.due === td; }).concat(F.todayReminders ? F.todayReminders() : []).concat(F.calDay ? F.calDay(td) : []).filter(function (x) { return x.kind !== 'busy'; }).sort(function (p, q) { return (p.time || '') < (q.time || '') ? -1 : 1; });
  return ag.filter(function (x) { return x.time && (x.time >= now || (x.end && x.end > now)); });
};
F.habitStreak = function (h) {
  var g = num(h.goal) || 1, d = todayStr(), n = 0;
  if (F.hval(h.id, d) < g) d = addDays(d, -1);
  while (n < 400 && F.hval(h.id, d) >= g) { n++; d = addDays(d, -1); }
  return n;
};
F.debtHint = function (a) {
  return a < 40 ? t('בערך קפה ומאפה ☕️') : a < 120 ? t('בערך פיצה 🍕') : a < 250 ? t('בערך פיצה גדולה ושתי בירות 🍕🍺') : a < 600 ? t('בערך ארוחה טובה בחוץ לשניים 🍝') : a < 1500 ? t('בערך קנייה גדולה בסופר 🛒') : a < 4000 ? t('בערך שבוע של שכר דירה 🏠') : t('בערך חופשה קטנה ✈️');
};
F.myDebt = function () {
  var me = F.me(), d = (F.debts ? F.debts() : []).filter(function (x) { return x.from === me || x.to === me; })[0];
  if (!d) return null;
  var other = d.from === me ? d.to : d.from;
  return { amount: d.amount, toMe: d.to === me, who: F.member(other).name };
};
F.insights = function () {
  var out = [], cur = F.periodOf(todayStr()), prev = F.shiftMonth(cur, -1), items = F.allItems(cur), pitems = F.allItems(prev);
  var by = function (list) { var o = {}; list.forEach(function (x) { F.catAdd(o, x.r.category, x.amt); }); return o; };
  var a = by(items), b = by(pitems), best = null;
  Object.keys(a).forEach(function (k) { if (a[k] < 100 || !b[k]) return; var p = Math.round((a[k] - b[k]) / b[k] * 100); if (Math.abs(p) >= 15 && (!best || Math.abs(p) > Math.abs(best.p))) best = { k: k, p: p }; });
  if (best) out.push(tf(best.p > 0 ? 'על {c} הוצאת {p}% יותר מבתקופה הקודמת' : 'על {c} הוצאת {p}% פחות מבתקופה הקודמת', { c: t(catOf(F.CATS, best.k)[2]), p: Math.abs(best.p) }));
  var big = items.slice().sort(function (x, y) { return (y.full || y.amt) - (x.full || x.amt); })[0];
  if (big) out.push(tf('ההוצאה הכי גדולה בתקופה: {d}, {a}', { d: big.r.desc || t(catOf(F.CATS, big.r.category)[2]), a: money(big.full || big.amt, 'ILS', 0) }));
  var bud = num(F.ps('budget', 0));
  if (bud) {
    var r = F.periodRange(cur), left = Math.max(0, Math.round((new Date(r[1] + 'T12:00:00') - new Date(todayStr() + 'T12:00:00')) / 864e5) + 1), tot = items.reduce(function (s, x) { return s + x.amt; }, 0);
    out.push(tf('נשארו {d} ימים לתקופה, ואתה ב־{p}% מהתקציב', { d: left, p: Math.round(tot / bud * 100) }));
  }
  if (F.shopKey) {
    var cnt = {}; items.forEach(function (x) { var k = F.shopKey(x.r.desc); if (k) cnt[k] = (cnt[k] || 0) + 1; });
    var top = Object.keys(cnt).sort(function (x, y) { return cnt[y] - cnt[x]; })[0];
    if (top && cnt[top] >= 3) out.push(tf('הכי הרבה פעמים בתקופה: {s} ({n} פעמים)', { s: top, n: cnt[top] }));
  }
  var sh = items.filter(function (x) { return x.src === 'shared'; }).reduce(function (s, x) { return s + x.full; }, 0), psh = pitems.filter(function (x) { return x.src === 'shared'; }).reduce(function (s, x) { return s + x.full; }, 0);
  if (sh > 0 && psh > 0) { var sp = Math.round((sh - psh) / psh * 100); out.push(tf(sp >= 0 ? 'ביחד הוצאתם {a} בתקופה ({p}% יותר)' : 'ביחד הוצאתם {a} בתקופה ({p}% פחות)', { a: money(sh, 'ILS', 0), p: Math.abs(sp) })); }
  return out.length ? out : [t('עוד אין מספיק נתונים לתובנות 🤓')];
};
(function () { try { var n = Number(store.get('fer.insI') || 0) + 1; store.set('fer.insI', n); S._insI = n; } catch (e) { S._insI = 0; } })();

/* ---------- tiles ---------- */
F.TILES = {
  fer: { e: '💁🏻‍♀️', n: 'פרננדה', d: 'משפט לפי מה שקורה', def: 'm', cat: 'today' },
  next: { e: '⏰', n: 'הבא ביומן', d: 'פגישה או תזכורת', def: 's', cat: 'today' },
  tasks: { e: '✅', n: 'משימות', d: 'כמה נשארו + הבאה', def: 's', cat: 'today' },
  debt: { e: '🤫', n: 'חוב', d: 'מכוסה, לחיצה מגלה', def: 's', cat: 'money', ok: function () { return F.members().length > 1; } },
  insight: { e: '💡', n: 'תובנות', d: 'מתחלפת בכל כניסה', def: 'm', cat: 'money' },
  month: { e: '📊', n: 'החודש שלי', d: 'כל מה שהוצאתי', def: 's', cat: 'money' },
  shared: { e: '☕️', n: 'משותף', d: 'הוצאנו יחד החודש', def: 's', cat: 'together', ok: function () { return !!S.shared; } },
  streak: { e: '🔥', n: 'רצף', d: 'ימים ברצף בהרגל', def: 's', cat: 'habits' },
  shop: { e: '🛒', n: 'קניות', d: 'מה פתוח ברשימה', def: 's', cat: 'together', ok: function () { return !!S.shared; } }
};
F.tileMeta = function (id) {
  if (id.indexOf('h:') === 0) { var h = S.priv && S.priv.find('habits', id.slice(2)); return h && !h.deleted ? { e: h.emoji || '⭐', n: t(h.name), d: t('הרגל'), def: 's', cat: 'habits', h: h } : null; }
  var m = F.TILES[id]; if (!m || (m.ok && !m.ok())) return null;
  return { e: m.e, n: t(m.n), d: t(m.d), def: m.def, cat: m.cat };
};
F.boardDefault = function () {
  var favs = F.habits().filter(function (h) { return h.fav; }), out = [{ t: 'fer', s: 'm' }];
  favs.forEach(function (h, i) { out.push({ t: 'h:' + h.id, s: i === 0 ? 'l' : 's' }); });
  ['next', 'tasks', 'debt', 'insight', 'month', 'streak'].forEach(function (k) { out.push({ t: k, s: F.TILES[k].def }); });
  return out;
};
F.board = function () {
  var b = F.ps('board', null); if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  return (Array.isArray(b) && b.length ? b : F.boardDefault()).filter(function (x) { return x && F.tileMeta(x.t); });
};
F.boardSave = function (b) { return F.run(F.setSet(S.priv, 'board', b)).catch(function () {}); };

F.boardFocus = function () {
  if (F.ps('boardSmart', true) === false) return '';
  var nx = F.agendaLater()[0], now = nowHM(), mins = function (hm) { var p = String(hm).split(':'); return Number(p[0]) * 60 + Number(p[1]); };
  if (nx && nx.time && mins(nx.time) - mins(now) <= 60 && mins(nx.time) >= mins(now)) return 'next';
  var sd = num(F.ss('settleDay', 1)) || 1;
  if (new Date().getDate() === sd && F.myDebt()) return 'debt';
  var w = F.habits().filter(function (h) { return h.fav; })[0];
  if (w && new Date().getHours() >= 13 && F.hval(w.id) < (num(w.goal) || 1) / 2) return 'h:' + w.id;
  return '';
};

F.tileHtml = function (x, i, edit, focus) {
  var id = x.t, m = F.tileMeta(id), s = x.s || m.def, td = todayStr(), bg = '#fff', fg = '', act = '', body = '';
  if (focus && s === 's') s = 'm';
  if (m.h) {
    var h = m.h, v = F.hval(h.id), g = num(h.goal) || 1, pct = Math.min(100, v / g * 100), left = Math.max(0, g - v);
    bg = h.color || '#9ED7E6'; act = 'data-a="habitOpen" data-id="' + esc(h.id) + '"';
    body = '<span class="tfill" style="height:' + pct + '%"></span><div class="tl">' + esc(m.e + ' ' + m.n) + '</div><div class="tb" style="font-size:' + (s === 'l' ? 46 : 30) + 'px">' + esc(F.hpair(h, v)) + '</div>' +
      (s !== 's' ? '<div class="ts">' + (left > 0 ? esc(tf('עוד {n} עד היעד', { n: F.hnum(h, left) + ' ' + F.hunit(h) })) : '🎉 ' + t('יעד!')) + '</div>' : '') +
      (edit ? '' : '<button class="tplus" data-a="habitTap" data-id="' + esc(h.id) + '">+' + (s === 'l' ? ' ' + esc(F.hnum(h, num(h.step) || 1) + (F.hunit(h) ? ' ' + F.hunit(h) : '')) : '') + '</button>');
  } else if (id === 'fer') {
    var l = F.homeLine(); bg = 'var(--bur)'; fg = 'var(--bg)';
    var txt = l ? (F.lang === 'es' ? l.es : l.he) : '';
    body = '<div style="display:flex;gap:10px;align-items:center;height:100%;position:relative"><span style="font-size:' + (s === 's' ? 26 : 34) + 'px">' + esc(F.ferEmoji ? F.ferEmoji() : '💁🏻‍♀️') + '</span><span class="ts" style="font-size:' + (s === 's' ? 12.5 : 14.5) + 'px;font-weight:700;-webkit-line-clamp:' + (s === 'l' ? 8 : 4) + '">' + esc(txt) + '</span></div>';
  } else if (id === 'next') {
    var ag = F.agendaLater(); act = 'data-a="agendaSheet"';
    body = '<div class="tl">⏰ ' + t('הבא') + '</div>' + (ag.length ? '<div class="tb">' + esc(ag[0].time) + '</div><div class="ts">' + esc(ag[0].title || '') + '</div>' + (s !== 's' && ag[1] ? '<div class="ts" style="opacity:.7">' + esc(ag[1].time + ' ' + (ag[1].title || '')) + '</div>' : '') : '<div class="ts" style="margin-top:6px">' + t('אין כלום מתוזמן להמשך היום') + '</div>');
  } else if (id === 'tasks') {
    var tk = F.todayTasks(), op = tk.filter(function (y) { return !y.done; }); bg = 'var(--yel)'; act = 'data-a="go" data-v="tasks"';
    body = '<div class="tl">✅ ' + t('משימות') + '</div><div class="tb">' + (tk.length - op.length) + '/' + tk.length + '</div>' + (op.length ? '<div class="ts">' + esc(s === 's' ? tf('הבאה: {t}', { t: op[0].title }) : op.slice(0, 3).map(function (y) { return '· ' + y.title; }).join('\n')) + '</div>' : '<div class="ts">' + t('הכול בוצע ✨') + '</div>');
  } else if (id === 'debt') {
    var d = F.myDebt(); act = 'data-a="debtTap"';
    if (!S.debtShow) { bg = 'repeating-linear-gradient(-45deg,#EAD9C8 0 8px,#F5E8DA 8px 16px)'; body = '<div style="text-align:center;position:relative"><div style="font-size:26px">🤫</div><div class="tl" style="font-size:13px">' + t('מה מצב החוב?') + '</div><div class="ts" style="font-weight:500">' + t('לחיצה לגלות') + '</div></div>'; }
    else { bg = '#A9E2D0'; body = d ? '<div class="tl">⚖️ ' + esc(d.toMe ? tf('{w} חייב/ת לך', { w: d.who }) : tf('את/ה חייב/ת ל{w}', { w: d.who })) + '</div><div class="ts" style="font-size:13.5px;margin-top:2px">' + esc(F.debtHint(d.amount)) + '</div><div class="ts" style="opacity:.75">' + esc(money(d.amount, 'ILS', 0)) + ' · ' + t('לחיצה לסגירה') + '</div>' : '<div class="tl">🤝 ' + t('מאוזנים') + '</div><div class="ts">' + t('אף אחד לא חייב לאף אחד.') + '</div>'; }
  } else if (id === 'insight') {
    var ins = F.insights(), k = ((S._insI || 0) + (S._insBump || 0)) % ins.length; act = 'data-a="insightNext"';
    body = '<div class="tl" style="color:var(--bur)">💡 ' + t('תובנות') + '</div><div class="ts" style="font-size:14px;font-weight:700;margin-top:2px">' + esc(ins[k]) + '</div>';
  } else if (id === 'month') {
    var cur = F.periodOf(td), tot = F.allTotal(cur), bud = num(F.ps('budget', 0)); bg = 'var(--teal)'; fg = '#fff'; act = 'data-a="money" data-t="all"';
    body = '<div class="tl">📊 ' + t('החודש שלי') + '</div><div style="font-size:22px;font-weight:800;position:relative">' + money(tot, 'ILS', 0) + '</div>' + (bud ? F.bar(tot / bud * 100, tot > bud) + '<div class="ts" style="font-size:11px">' + tf('מתוך {b}', { b: money(bud, 'ILS', 0) }) + '</div>' : '<div class="ts" style="font-size:11px">' + esc(F.periodLabel(cur)) + '</div>');
  } else if (id === 'shared') {
    var sh = F.sumILS(F.sharedExp(monthKey(td))); bg = 'var(--ora)'; act = 'data-a="money" data-t="shared"';
    body = '<div class="tl">☕️ Mitá mitá</div><div style="font-size:22px;font-weight:800;position:relative">' + money(sh, 'ILS', 0) + '</div><div class="ts" style="font-size:11px">' + t('הוצאנו יחד החודש') + '</div>';
  } else if (id === 'streak') {
    var bst = null; F.habits().forEach(function (hh) { var n = F.habitStreak(hh); if (!bst || n > bst.n) bst = { h: hh, n: n }; }); bg = '#A9E2D0';
    if (bst) act = 'data-a="habitOpen" data-id="' + esc(bst.h.id) + '"';
    body = '<div class="tl">🔥 ' + t('רצף') + '</div>' + (bst && bst.n ? '<div class="tb">' + esc(tf('{n} ימים', { n: bst.n })) + '</div><div class="ts">' + esc((bst.h.emoji || '') + ' ' + t(bst.h.name)) + '</div>' : '<div class="ts" style="margin-top:6px">' + t('עוד אין רצף. היום מתחילים 💪') + '</div>');
  } else if (id === 'shop') {
    var it = S.shared ? S.shared.live('shopping').filter(function (y) { return !y.done; }) : []; act = 'data-a="go" data-v="shop"';
    body = '<div class="tl">🛒 ' + t('קניות') + '</div><div class="tb">' + it.length + '</div><div class="ts">' + esc(it.slice(0, s === 's' ? 2 : 5).map(function (y) { return y.name; }).join(', ')) + '</div>';
  }
  var editHtml = edit ? '<button class="tdel" data-a="tileDel" data-i="' + i + '" aria-label="' + t('להוריד מהלוח') + '">−</button><div class="tsz">' + ['s', 'm', 'l'].map(function (z) { return '<button class="' + ((x.s || m.def) === z ? 'on' : '') + '" data-a="tileSize" data-i="' + i + '" data-v="' + z + '">' + z.toUpperCase() + '</button>'; }).join('') + '</div>' : '';
  return '<div class="tile ' + s + (focus ? ' focus' : '') + '" role="button" tabindex="0" data-i="' + i + '" ' + (edit ? '' : act + ' data-lp="boardEdit"') + ' style="background:' + bg + (fg ? ';color:' + fg : '') + '">' + body + editHtml + '</div>';
};

F.vToday = function () {
  var b = F.board(), edit = !!S.boardEdit, focus = edit ? '' : F.boardFocus();
  var h = edit ? '<div class="top"><div class="title">' + t('עריכת הלוח') + '</div><button class="btn" style="margin:0;width:auto;padding:0 18px;height:44px" data-a="boardDone">' + t('סיום') + '</button></div><div class="hint">' + t('גוררים כדי להזיז · S M L משנה גודל · − מוריד מהלוח') + '</div>' : F.topbar();
  h += '<div class="board' + (edit ? ' editing' : '') + '" id="board">' + b.map(function (x, i) { return F.tileHtml(x, i, edit, focus && x.t === focus); }).join('') + '</div>';
  if (edit) {
    h += '<button class="btn" style="margin-top:16px;background:var(--ink);color:var(--bg);box-shadow:4px 4px 0 var(--yel)" data-a="tileLib">+ ' + t('ספריית כרטיסים') + '</button>';
    h += '<div class="card"><div class="row"><div class="grow"><div class="t">✨ ' + t('כרטיס חכם') + '</div><div class="s">' + t('הכרטיס הכי רלוונטי עכשיו גדל לבד') + '</div></div><button class="toggle' + (F.ps('boardSmart', true) !== false ? ' on' : '') + '" data-a="boardSmart" aria-label="' + t('כרטיס חכם') + '"></button></div></div>';
    h += '<button class="link" data-a="boardReset" style="display:block;margin:10px auto">' + t('לחזור לסידור ההתחלתי') + '</button>';
    return h;
  }
  if (!b.length) h += '<div class="card" style="text-align:center">' + t('הלוח ריק.') + ' <button class="link" data-a="boardEdit">' + t('להוסיף כרטיסים') + '</button></div>';
  var has = function (k) { return b.some(function (x) { return x.t === k; }); };
  if (F.calHomeExtra && !has('cal') && !F.TILES.cal) h += F.calHomeExtra();
  if (!has('act') && !F.TILES.act) h += F.activityHtml();
  return h;
};

/* ---------- actions ---------- */
F.A.boardEdit = function () { if (S.view !== 'today') return; S.boardEdit = true; S.debtShow = false; F.render(); };
F.A.boardDone = function () { S.boardEdit = false; F.render(); };
F.A.boardSmart = function () { F.run(F.setSet(S.priv, 'boardSmart', F.ps('boardSmart', true) === false)).catch(function () {}); };
F.A.boardReset = function () { if (!confirm(t('לחזור לסידור ההתחלתי?'))) return; F.boardSave(F.boardDefault()); };
F.A.tileDel = function (el) { var b = F.board(); b.splice(Number(el.getAttribute('data-i')), 1); F.boardSave(b); };
F.A.tileSize = function (el) { var b = F.board(), i = Number(el.getAttribute('data-i')); if (b[i]) { b[i].s = el.getAttribute('data-v'); F.boardSave(b); } };
F.A.debtTap = function () {
  if (S.debtShow) { S.debtShow = false; S.moneyTab = 'shared'; store.set('fer.mt', 'shared'); S.month = monthKey(todayStr()); F.go('money'); return; }
  S.debtShow = true; F.render(); clearTimeout(F._debtT); F._debtT = setTimeout(function () { if (S.debtShow) { S.debtShow = false; if (S.view === 'today') F.render(); } }, 8000);
};
F.A.insightNext = function () { S._insBump = (S._insBump || 0) + 1; F.render(); };
F.A.agendaSheet = function () {
  var ag = F.agendaLater();
  var h = head('⏰ ' + t('המשך היום'), false) + '<div class="card">' + (ag.length ? ag.map(function (x) {
    return '<button class="row" style="width:100%;text-align:start" data-a="' + (x.kind === 'cal' ? 'calOpen' : x.kind === 'r' ? 'remList' : 'taskEdit') + '" data-k="' + esc(x.kind) + '" data-id="' + esc(x.id) + '"><span class="h-font num" style="font-size:18px">' + esc(x.time) + '</span><div class="grow"><div class="t">' + esc(x.title || '') + '</div></div><span class="muted">›</span></button>';
  }).join('') : '<div class="empty">' + t('אין כלום מתוזמן להמשך היום') + '</div>') + '</div>' +
    '<div class="grid2"><button class="btn wh" style="margin:0" data-a="' + (F.calOk && F.calOk() ? 'calNew' : 'remNew') + '">+ ' + (F.calOk && F.calOk() ? t('פגישה') : t('תזכורת')) + '</button><button class="btn wh" style="margin:0" data-a="go" data-v="tasks">✅ ' + t('משימות') + '</button></div>';
  S.form = { kind: 'agenda' }; F.sheet(h);
};
F.tileLib = function () {
  var b = F.board(), have = {}; b.forEach(function (x) { have[x.t] = 1; });
  var ids = Object.keys(F.TILES).concat(F.habits().map(function (h) { return 'h:' + h.id; })).filter(function (id) { return F.tileMeta(id); });
  var cat = S.libCat || 'all', cats = [['all', t('הכול')], ['today', '☀️ ' + t('היום')], ['habits', '💧 ' + t('הרגלים')], ['money', '💸 ' + t('כסף')], ['together', '👫 ' + t('ביחד')]];
  var h = head(t('ספריית כרטיסים'), false);
  h += '<div class="chips" style="margin-top:10px">' + cats.map(function (c) { return '<button class="chip' + (cat === c[0] ? ' on' : '') + '" data-a="libCat" data-v="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>';
  h += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px">' + ids.filter(function (id) { return cat === 'all' || F.tileMeta(id).cat === cat; }).map(function (id) {
    var m = F.tileMeta(id), on = !!have[id];
    return '<button data-a="libToggle" data-v="' + esc(id) + '" style="border:var(--b);border-radius:20px;background:' + (on ? 'var(--mintS)' : '#fff') + ';padding:9px 10px;display:flex;gap:8px;align-items:center;min-height:64px;text-align:start;font-family:inherit;color:var(--ink)"><span style="font-size:24px">' + esc(m.e) + '</span><span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:800">' + esc(m.n) + '</span><span style="display:block;font-size:11px;font-weight:500">' + esc(m.d) + '</span></span><span style="width:28px;height:28px;border-radius:99px;border:2px solid var(--ink);display:grid;place-items:center;font-weight:800;flex:0 0 28px;background:' + (on ? 'var(--mint)' : 'var(--yel)') + '">' + (on ? '✓' : '+') + '</span></button>';
  }).join('') + '</div><button class="btn wh" data-a="habitNewBoard">+ 💧 ' + t('הרגל חדש') + '</button><div class="hint" style="text-align:center;margin-top:10px">' + t('✓ = כבר בלוח (לחיצה מורידה) · + = להוסיף') + '</div>';
  S.form = { kind: 'tileLib' }; F.sheet(h);
};
F.A.tileLib = function () { F.tileLib(); };
F.A.libCat = function (el) { S.libCat = el.getAttribute('data-v'); F.tileLib(); };
F.A.libToggle = function (el) {
  var id = el.getAttribute('data-v'), b = F.board(), i = -1;
  b.forEach(function (x, j) { if (x.t === id) i = j; });
  if (i >= 0) b.splice(i, 1); else b.push({ t: id, s: F.tileMeta(id).def });
  F.setSet(S.priv, 'board', b).then(function () { F.render(); F.tileLib(); }).catch(F.handleErr);
};

F.A.habitNewBoard = function () { S._habitToBoard = Date.now() - 2000; F.close(); F.A.habitNew(); };
/* a habit made from the library lands on the board */
var _vTodayB = F.vToday;
F.vToday = function () {
  if (S._habitToBoard && S.priv) {
    var since = S._habitToBoard, b = F.board(), have = {}; b.forEach(function (x) { have[x.t] = 1; });
    var fresh = F.habits().filter(function (h) { var n = parseInt(String(h.id).slice(0, 8), 36); return n >= since && !have['h:' + h.id]; });
    if (fresh.length) { S._habitToBoard = 0; fresh.forEach(function (h) { b.push({ t: 'h:' + h.id, s: 's' }); }); F.setSet(S.priv, 'board', b).catch(function () {}); }
  }
  return _vTodayB.apply(this, arguments);
};

/* ---------- drag to reorder (edit mode) ---------- */
(function () {
  var drag = null;
  document.addEventListener('pointerdown', function (ev) {
    if (!S.boardEdit) return;
    var tile = ev.target.closest('.board.editing .tile'); if (!tile || ev.target.closest('button')) return;
    drag = { el: tile, moved: false, x: ev.clientX, y: ev.clientY };
    try { tile.setPointerCapture(ev.pointerId); } catch (e) {}
  });
  document.addEventListener('pointermove', function (ev) {
    if (!drag) return;
    if (!document.body.contains(drag.el) || !ev.buttons) { drag = null; return; }
    if (!drag.moved && Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) < 8) return;
    drag.moved = true; drag.el.classList.add('dragging'); ev.preventDefault();
    drag.el.style.visibility = 'hidden';
    var under = document.elementFromPoint(ev.clientX, ev.clientY);
    drag.el.style.visibility = '';
    var over = under && under.closest('.board.editing .tile');
    if (over && over !== drag.el) {
      var box = over.getBoundingClientRect(), before = (ev.clientY - box.top) < box.height / 2 || (ev.clientY - box.top < box.height && (document.documentElement.dir === 'rtl' ? ev.clientX > box.left + box.width / 2 : ev.clientX < box.left + box.width / 2));
      over.parentNode.insertBefore(drag.el, before ? over : over.nextSibling);
    }
  }, { passive: false });
  var end = function () {
    if (!drag) return;
    var d = drag; drag = null; d.el.classList.remove('dragging');
    if (!d.moved) return;
    var b = F.board(), seen = {}, order = [].map.call(document.querySelectorAll('#board .tile'), function (n) { return Number(n.getAttribute('data-i')); }).filter(function (i) { if (seen[i]) return false; seen[i] = 1; return true; });
    if (order.length !== b.length) { F.render(); return; }
    F.boardSave(order.map(function (i) { return b[i]; }).filter(Boolean));
  };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
})();

/* leaving the home tab ends edit mode */
var _goB = F.go;
F.go = function (v) { if (v !== 'today') S.boardEdit = false; return _goB.apply(this, arguments); };

/* ================= settings as a full page with search ================= */
var _settingsB = F.settings; F._setBase = _settingsB;
F.settings = function () {
  _settingsB.apply(this, arguments);
  var sh = document.querySelector('#sheet .sheet'); if (!sh) return;
  sh.classList.add('full');
  var hd = sh.querySelector('.sheet-h');
  if (hd && !sh.querySelector('.setsearch')) {
    var box = document.createElement('div'); box.className = 'setsearch';
    box.innerHTML = '<input type="search" id="setQ" placeholder="🔍 ' + esc(t('חיפוש בהגדרות… (תקציב, טלגרם, מים)')) + '" autocomplete="off">';
    hd.parentNode.insertBefore(box, hd.nextSibling);
  }
  [].forEach.call(sh.querySelectorAll('[data-a="homeToggle"]'), function (b) { var r = b.closest('.row'); if (r) r.style.display = 'none'; });
  var hp = sh.querySelector('[data-a="habitPick"]');
  if (hp && !sh.querySelector('[data-a="boardEditSet"]')) {
    var r = document.createElement('button'); r.className = 'row'; r.style.width = '100%'; r.setAttribute('data-a', 'boardEditSet');
    r.innerHTML = '<span class="grow" style="text-align:start">🧲 ' + esc(t('הלוח שלי (מסך הבית)')) + '</span><span class="muted">' + F.board().length + ' ›</span>';
    hp.parentNode.insertBefore(r, hp);
  }
};
F.A.boardEditSet = function () { F.close(); S.boardEdit = true; F.go('today'); S.boardEdit = true; F.render(); };
document.addEventListener('input', function (ev) {
  if (ev.target.id !== 'setQ') return;
  var q = ev.target.value.trim().toLowerCase(), sh = document.querySelector('#sheet .sheet'); if (!sh) return;
  var rows = sh.querySelectorAll('.card .row, .card > button, .btn');
  [].forEach.call(rows, function (r) { r.style.display = !q || r.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none'; });
  [].forEach.call(sh.querySelectorAll('.card'), function (c) {
    var any = [].some.call(c.querySelectorAll('.row, button, input, select'), function (r) { return r.style.display !== 'none' && r.offsetParent !== null; });
    c.style.display = !q || any ? '' : 'none';
    var lbl = c.previousElementSibling; if (lbl && lbl.classList.contains('lbl')) lbl.style.display = c.style.display;
  });
});
