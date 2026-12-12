/* Fernanda · "📊 הכול": every expense of mine in one place (personal + my share of shared),
   by a spending month that can start on any day (credit cards are charged on the 10th…) */
'use strict';

F.mStart = function () { var d = Math.round(num(F.ps('monthStart', 1))); return d >= 1 && d <= 28 ? d : 1; };
F.periodOf = function (date) { var s = F.mStart(), mk = monthKey(date); return Number(String(date).slice(8, 10)) >= s ? mk : F.shiftMonth(mk, -1); };
F.periodRange = function (key) { var s = pad(F.mStart()); return [key + '-' + s, addDays(F.shiftMonth(key, 1) + '-' + s, -1)]; };
F.periodLabel = function (key) {
  if (F.mStart() === 1) return F.monthName(key);
  var r = F.periodRange(key), f = function (d) { return Number(d.slice(8, 10)) + '.' + Number(d.slice(5, 7)); };
  return f(r[0]) + ' – ' + f(r[1]);
};
F.allItems = function (key) {
  var r = F.periodRange(key), inR = function (d) { d = String(d || '').slice(0, 10); return d >= r[0] && d <= r[1]; }, out = [];
  if (S.priv) S.priv.live('money').forEach(function (m) { if ((m.kind || 'expense') === 'expense' && inR(m.date)) out.push({ src: 'priv', amt: num(m.amountILS || m.amount), r: m }); });
  if (S.shared) S.shared.live('expenses').forEach(function (e) { var mine = F.myShare(e); if (mine > 0 && inR(e.date)) out.push({ src: 'shared', amt: mine, full: num(e.amountILS || e.amount), r: e }); });
  return out.sort(function (a, b) { return a.r.date < b.r.date ? 1 : a.r.date > b.r.date ? -1 : 0; });
};
F.allTotal = function (key) { return F.allItems(key).reduce(function (s, x) { return s + x.amt; }, 0); };

F.vAll = function () {
  var cur = F.periodOf(todayStr());
  if (!S.allP || S.allP > cur) S.allP = cur;
  var key = S.allP, items = F.allItems(key), total = items.reduce(function (s, x) { return s + x.amt; }, 0);
  var prev = F.allTotal(F.shiftMonth(key, -1));
  var h = '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><button class="icon-btn" data-a="allP" data-n="-1">‹</button><span class="h-font" style="font-size:18px">' + esc(F.periodLabel(key)) + '</span><button class="icon-btn" data-a="allP" data-n="1"' + (key >= cur ? ' disabled style="opacity:.3"' : '') + '>›</button></div>';
  var pers = items.filter(function (x) { return x.src === 'priv'; }).reduce(function (s, x) { return s + x.amt; }, 0);
  h += '<div class="hero" style="background:var(--bur);color:#fff"><div style="display:flex;justify-content:space-between"><span class="k">' + t('כל מה שהוצאתי') + '</span><button class="k link" style="color:#fff" data-a="monthStartSet">📅 ' + tf('מתחיל ב־{d}', { d: F.mStart() }) + '</button></div>' +
    '<div class="big num">' + money(total, 'ILS', 0) + '</div>' +
    (prev > 0 ? '<div class="k">' + (total >= prev ? '▲ ' : '▼ ') + tf('{p}% לעומת התקופה הקודמת ({a})', { p: Math.abs(Math.round((total - prev) / prev * 100)), a: money(prev, 'ILS', 0) }) + '</div>' : '') +
    '<div class="k" style="margin-top:6px;opacity:.85">🔒 ' + money(pers, 'ILS', 0) + ' · ☕️ ' + tf('{a} החלק שלי במשותף', { a: money(total - pers, 'ILS', 0) }) + '</div></div>';
  // trend: last 6 spending months
  var keys = []; for (var i = 5; i >= 0; i--) keys.push(F.shiftMonth(key, -i));
  var tots = keys.map(F.allTotal), mx = Math.max.apply(null, tots.concat([1]));
  h += '<div class="card"><div class="card-h"><span class="h-font">' + t('חצי שנה אחורה') + '</span></div><div style="display:flex;align-items:flex-end;gap:6px;height:110px">' + keys.map(function (k, j) {
    var hgt = Math.max(3, Math.round(tots[j] / mx * 80));
    return '<button data-a="allGo" data-k="' + k + '" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;background:none;border:0;padding:0;cursor:pointer"><span class="num" style="font-size:10px;font-weight:700">' + (tots[j] ? Math.round(tots[j] / 100) / 10 + 'k' : '') + '</span><i style="display:block;width:100%;height:' + hgt + 'px;border-radius:8px 8px 3px 3px;background:' + (k === key ? 'var(--bur)' : 'var(--peach)') + '"></i><span style="font-size:10.5px;margin-top:3px">' + esc(F.monthName(k).split(' ')[0].slice(0, 3)) + '</span></button>';
  }).join('') + '</div></div>';
  // categories
  var by = {}; items.forEach(function (x) { F.catAdd(by, x.r.category, x.amt); });
  var cats = Object.keys(by).filter(function (k) { return by[k] > 0.004; }).sort(function (a, b) { return by[b] - by[a]; });
  if (cats.length) {
    var cm = by[cats[0]];
    h += '<div class="card"><div class="card-h"><span class="h-font">' + t('על מה') + '</span>' + (S.allCat ? '<button class="pill wh" data-a="allCat" data-v="">✕ ' + t('הכול') + '</button>' : '') + '</div>' + cats.map(function (c) {
      return '<button class="catrow" data-a="allCat" data-v="' + esc(c) + '" style="display:block;width:100%;background:none;border:0;padding:0;text-align:start;cursor:pointer;' + (S.allCat && S.allCat !== c ? 'opacity:.45' : '') + '"><div class="top2"><span>' + esc(F.catLabel(F.CATS, c)) + '</span><span class="num" style="font-weight:800">' + money(by[c], 'ILS', 0) + ' <span class="muted" style="font-weight:500">' + Math.round(by[c] / total * 100) + '%</span></span></div>' + bar(by[c] / cm * 100) + '</button>';
    }).join('') + '</div>';
  }
  // payment method
  var bm = {}; items.forEach(function (x) { var k = x.r.method || ''; bm[k] = (bm[k] || 0) + x.amt; });
  var mks = Object.keys(bm).filter(function (k) { return k && bm[k] > 0.004; }).sort(function (a, b) { return bm[b] - bm[a]; });
  if (mks.length) h += '<div class="chips" style="margin-top:10px">' + mks.map(function (k) { return '<span class="chip" style="cursor:default">' + esc(F.methodLabel(k)) + ' <b class="num">' + money(bm[k], 'ILS', 0) + '</b></span>'; }).join('') + (bm[''] ? '<span class="chip" style="cursor:default">❔ ' + t('לא צוין') + ' <b class="num">' + money(bm[''], 'ILS', 0) + '</b></span>' : '') + '</div>';
  // the list
  var list = S.allCat ? items.filter(function (x) { return F.catIds(x.r.category).indexOf(S.allCat) >= 0; }) : items;
  h += '<div class="card">' + (list.length ? list.map(function (x) {
    var e = x.r, sh = x.src === 'shared';
    return '<button class="row" style="width:100%;text-align:start" data-a="' + (sh ? 'expEdit' : 'moneyEdit') + '" data-id="' + esc(e.id) + '"><span style="font-size:22px">' + catOf(F.CATS, e.category)[1] + '</span><div class="grow"><div class="t">' + esc(e.desc || t(catOf(F.CATS, e.category)[2])) + '</div><div class="s">' + (sh ? '☕️ ' : '🔒 ') + esc(F.dateLabel(e.date) || e.date) + F.methodTag(e.method) + '</div></div><div style="text-align:end"><div class="num" style="font-weight:800">' + money(x.amt, 'ILS') + '</div>' + (sh && Math.abs(x.full - x.amt) > 0.01 ? '<div class="num muted" style="font-size:11px">' + tf('מתוך {a}', { a: money(x.full, 'ILS') }) + '</div>' : '') + '</div></button>';
  }).join('') : '<div class="empty">' + t('אין הוצאות בתקופה הזאת.') + '</div>') + '</div>';
  return h;
};

/* a third tab in Money */
F.vMoney = function () {
  var tab = S.moneyTab, mk = S.month;
  var h = topbar(t('כסף'));
  h += '<div class="seg"><button data-a="mt" data-t="all" class="' + (tab === 'all' ? 'on' : '') + '">📊 ' + t('הכול') + '</button><button data-a="mt" data-t="mine" class="' + (tab === 'mine' ? 'on' : '') + '">🔒 ' + t('אישי') + '</button>' + (S.shared ? '<button data-a="mt" data-t="shared" class="' + (tab === 'shared' ? 'on' : '') + '">☕️ Mitá mitá</button>' : '') + '</div>';
  if (tab === 'all') return h + F.vAll();
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><button class="icon-btn" data-a="mon" data-n="-1">‹</button><span class="h-font" style="font-size:18px">' + esc(F.monthName(mk)) + '</span><button class="icon-btn" data-a="mon" data-n="1"' + (mk >= monthKey(todayStr()) ? ' disabled style="opacity:.3"' : '') + '>›</button></div>';
  return h + (tab === 'shared' ? F.vShared(mk) : F.vMine(mk));
};

F.A.allP = function (el) { var n = Number(el.getAttribute('data-n')), nk = F.shiftMonth(S.allP, n); if (nk > F.periodOf(todayStr())) return; S.allP = nk; F.render(); };
F.A.allGo = function (el) { S.allP = el.getAttribute('data-k'); F.render(); };
F.A.allCat = function (el) { var v = el.getAttribute('data-v'); S.allCat = S.allCat === v ? '' : v; F.render(); };
F.A.monthStartSet = function () {
  F.prompt(t('ממתי מתחיל חודש ההוצאות?'), t('יום בחודש (1–28). למשל 10, אם האשראי יורד ב־10.'), F.mStart(), function (v) {
    var d = Math.round(num(v)); if (!(d >= 1 && d <= 28)) { F.toast(t('צריך מספר בין 1 ל־28')); return; }
    S.allP = '';
    F.run(F.setSet(S.priv, 'monthStart', d)).catch(function () {});
  }, 'num');
};
