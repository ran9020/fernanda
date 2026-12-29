/* Fernanda · features carried over from the old app: receipts, imports, recurring, filters, summary, GIFs, icons */
'use strict';

/* ---------- who paid (several people) ---------- */
F.paidUI = function () {
  var box = $('paidBox'); if (!box || !S.form) return;
  if (S.form.paidBy !== 'both') { box.innerHTML = ''; return; }
  if (box.querySelector('input')) { F.splitCalc(); return; }
  var e = S.form.e, members = F.members(), me = F.me(), amt = num(fv('amount'));
  var ratio = e && num(e.amountILS) ? num(e.amount) / num(e.amountILS) : 1;
  box.innerHTML = '<div class="grid2" style="margin-top:8px">' + members.map(function (m) {
    var v = e && e.paid && e.paid[m.email] != null ? r2(num(e.paid[m.email]) * ratio) : (amt ? r2(amt / members.length) : '');
    return '<label style="font-size:13px">' + esc(tf('כמה שילם/ה {w}', { w: m.email === me ? t('אני') : m.name })) + '<input name="pd_' + esc(m.email) + '" inputmode="decimal" value="' + esc(v) + '"></label>';
  }).join('') + '</div>';
  F.splitCalc();
};

/* ---------- recurring (monthly) ---------- */
F.rotOrder = function (d) { var first = d.paidBy; return [first].concat(F.members().map(function (m) { return m.email; }).filter(function (e) { return e !== first; }).sort()); };
F.monthsBetween = function (a, b) { var p = a.split('-'), q = b.split('-'); return (Number(q[0]) - Number(p[0])) * 12 + Number(q[1]) - Number(p[1]); };
F.rotPayer = function (d, mk) { var o = F.rotOrder(d); return o[((F.monthsBetween(d.start, mk) % o.length) + o.length) % o.length]; };
F.recurringHtml = function (item, scope) {
  var multi = scope === 'shared' && F.members().length > 1;
  if (item && item.recId) {
    var book = scope === 'shared' ? S.shared : S.priv, def = book && book.find('recurring', item.recId);
    if (!def || def.active === false || def.deleted) return '';
    var h = '<div class="card" style="background:var(--sand);margin-top:12px"><div style="display:flex;align-items:center;gap:10px"><span class="grow">🔁 ' + tf('חוזרת כל חודש ב-{d}', { d: def.day }) + '</span><button class="btn sm wh" data-a="recStop" data-s="' + scope + '" data-id="' + esc(def.id) + '">' + t('להפסיק') + '</button></div>';
    if (multi) {
      var nm = F.shiftMonth(monthKey(todayStr()), 1);
      h += '<div class="row" style="margin-top:6px"><div class="grow"><div class="t">🔄 ' + t('מתחלפים כל חודש') + '</div><div class="s">' + (def.rotate ? esc(tf('בחודש הבא משלם/ת: {w}', { w: F.mname(F.rotPayer(def, nm)) })) : t('כל חודש משלם/ת מישהו אחר')) + '</div></div><button class="toggle' + (def.rotate ? ' on' : '') + '" data-a="recRotate" data-id="' + esc(def.id) + '"></button></div>';
    }
    return h + '</div>';
  }
  if (item) return '<button class="btn wh" data-a="recFromItem" data-s="' + scope + '" data-id="' + esc(item.id) + '">🔁 ' + t('להפוך להוצאה קבועה (מהחודש הבא)') + '</button>';
  var h2 = '<div class="lbl">🔁 ' + t('חוזרת') + '</div>' + chips('rec', [['', t('פעם אחת')], ['month', '🔁 ' + t('כל חודש')]], '') + '<div class="hint">' + t('תיכנס לבד באותו יום בכל חודש.') + '</div>';
  if (multi) h2 += '<div id="rotBox" class="hide"><div class="lbl">' + t('מי משלם כל חודש?') + '</div>' + chips('rot', [['', t('אותו אחד (מי ששילם)')], ['1', '🔄 ' + t('מתחלפים כל חודש')]], '') + '<div class="hint">' + t('למשל שכירות: חודש אחד אני, חודש הבא השני. החלוקה נשארת כמו שבחרת.') + '</div></div>';
  return h2;
};
F.newRecurring = function (scope, o) {
  var book = scope === 'shared' ? S.shared : S.priv, id = uid();
  return book.append('recurring', Object.assign({ id: id, active: true }, o)).then(function () { return id; });
};
function dim(mk) { var p = mk.split('-'); return new Date(Number(p[0]), Number(p[1]), 0).getDate(); }
F.expandRecurring = function () {
  if (F._expanding) return; F._expanding = true;
  var td = todayStr(), cur = monthKey(td), jobs = [];
  [['shared', S.shared, 'expenses'], ['priv', S.priv, 'money']].forEach(function (b) {
    var book = b[1]; if (!book) return;
    var have = {}; book.rows(b[2]).forEach(function (r) { have[r.id] = 1; });
    var todo = [];
    book.rows('recurring').forEach(function (d) {
      if (d.deleted || d.active === false || !d.start) return;
      for (var mk = d.start; mk <= cur; mk = F.shiftMonth(mk, 1)) {
        var date = mk + '-' + pad(Math.min(num(d.day) || 1, dim(mk)));
        var id = 'r_' + d.id + '_' + mk;
        if (date > td || have[id]) continue;
        have[id] = 1; todo.push([d, id, date]);
      }
    });
    if (!todo.length) return;
    jobs.push(Promise.all(todo.map(function (x) { return F.rate(x[0].currency || 'ILS').catch(function () { return 1; }); })).then(function (rates) {
      var rows = todo.map(function (x, i) {
        var d = x[0], rate = rates[i], amt = num(d.amount);
        if (b[0] === 'priv') return { id: x[1], kind: d.kind || 'expense', date: x[2], desc: d.desc, category: d.category, amount: amt, currency: d.currency || 'ILS', amountILS: r2(amt * rate), recId: d.id };
        var sh = {}; Object.keys(d.shares || {}).forEach(function (k) { sh[k] = r2(num(d.shares[k]) * rate); });
        return { id: x[1], date: x[2], desc: d.desc, category: d.category, amount: amt, currency: d.currency || 'ILS', amountILS: r2(amt * rate), paidBy: d.rotate ? F.rotPayer(d, x[2].slice(0, 7)) : d.paidBy, shares: sh, mode: d.mode || 'equal', event: d.event || '', recId: d.id, createdBy: d.createdBy || F.me(), createdAt: new Date().toISOString() };
      });
      return book.appendMany(b[2], rows);
    }));
  });
  Promise.all(jobs).then(function () { F._expanding = false; if (jobs.length) { F.cacheSave(); F.render(); } }, function (e) { F._expanding = false; F.handleErr(e); });
};

/* ---------- filters ---------- */
F.eventNames = function () { var s = {}; F.sharedExp().forEach(function (e) { if (e.event) s[e.event] = 1; }); return Object.keys(s).sort(); };
F.expFiltersHtml = function (all) {
  var cats = {}, evs = {}; all.forEach(function (e) { F.catIds(e.category).forEach(function (k) { cats[k] = 1; }); if (e.event) evs[e.event] = 1; });
  var ck = Object.keys(cats), ek = Object.keys(evs);
  if (ck.length < 2 && !ek.length && !S.expCat && !S.expEvent) return '';
  var h = '<div class="lbl">' + t('סינון') + '</div><div class="chips scroll"><button class="chip ink' + (!S.expCat ? ' on' : '') + '" data-a="expCat" data-v="">' + t('כל הקטגוריות') + '</button>' +
    F.CATS.filter(function (c) { return cats[c[0]]; }).map(function (c) { return '<button class="chip ink' + (S.expCat === c[0] ? ' on' : '') + '" data-a="expCat" data-v="' + c[0] + '">' + c[1] + ' ' + t(c[2]) + '</button>'; }).join('') + '</div>';
  if (ek.length || S.expEvent) h += '<div class="chips scroll" style="margin-top:6px"><button class="chip ink' + (!S.expEvent ? ' on' : '') + '" data-a="expEvent" data-v="">🏷️ ' + t('הכול') + '</button>' + ek.map(function (n) { return '<button class="chip ink' + (S.expEvent === n ? ' on' : '') + '" data-a="expEvent" data-v="' + esc(n) + '">🏷️ ' + esc(n) + '</button>'; }).join('') + '</div>';
  return h;
};
F.shopFiltersHtml = function (open) {
  var places = {}, cats = {}; open.forEach(function (i) { (F.placesOf ? F.placesOf(i) : [i.place].filter(Boolean)).forEach(function (pl) { places[pl] = (places[pl] || 0) + 1; }); cats[i.category || 'other'] = 1; });
  var pk = Object.keys(places).sort(function (a, b) { return places[b] - places[a]; });
  var h = '';
  pk = pk.filter(function (p) { return !F.storeHidden || F.storeHidden().indexOf(p) < 0; });
  if (pk.length > 1 || S.shopPlace) h += '<div class="chips scroll" style="margin-top:12px"><button class="chip ink' + (!S.shopPlace ? ' on' : '') + '" data-a="shopPlace" data-v="">📍 ' + t('כל החנויות') + '</button>' + pk.map(function (p) { return '<button class="chip ink' + (S.shopPlace === p ? ' on' : '') + '" data-a="shopPlace" data-v="' + esc(p) + '">📍 ' + esc(p) + ' · ' + places[p] + '</button>'; }).join('') + '</div>';
  if (Object.keys(cats).length > 1 || S.shopCat) h += '<div class="chips scroll" style="margin-top:6px"><button class="chip ink' + (!S.shopCat ? ' on' : '') + '" data-a="shopCatF" data-v="">' + t('כל הקטגוריות') + '</button>' + F.SHOPCATS.filter(function (c) { return cats[c[0]]; }).map(function (c) { return '<button class="chip ink' + (S.shopCat === c[0] ? ' on' : '') + '" data-a="shopCatF" data-v="' + c[0] + '">' + c[1] + ' ' + t(c[2]) + '</button>'; }).join('') + '</div>';
  return h;
};

/* ---------- reading files (CSV / Excel) ---------- */
function parseCsv(text) {
  text = String(text || '').replace(/^﻿/, '');
  var first = text.split(/\r?\n/)[0] || '', sep = (first.match(/\t/g) || []).length > (first.match(/,/g) || []).length ? '\t' : (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',';
  var rows = [], row = [], cell = '', q = false;
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; continue; }
    if (ch === '"') q = true;
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(function (r) { return r.some(function (c) { return String(c).trim(); }); });
}
function loadScript(src, test) {
  return new Promise(function (resolve, reject) {
    if (test()) return resolve();
    var s = document.createElement('script'); s.src = src; s.onload = function () { test() ? resolve() : reject(new Error('load')); }; s.onerror = function () { reject(new Error(t('לא הצלחתי לטעון רכיב. בודקים חיבור לאינטרנט.'))); };
    document.head.appendChild(s);
  });
}
F.fileToMatrix = function (file) {
  return new Promise(function (resolve, reject) {
    if (/\.numbers$/i.test(file.name || '')) { F.toast(t('זה קובץ Numbers. ב-Numbers: שיתוף ← ייצוא ← Excel, ואז להעלות את הקובץ החדש. או להעלות ישר את הקובץ המקורי מהבנק.'), 8000); reject(new Error('quiet')); return; }
    var rd = new FileReader();
    if (/\.(xlsx|xls)$/i.test(file.name)) {
      rd.onload = function () {
        loadScript('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js', function () { return !!window.XLSX; }).then(function () {
          var wb = XLSX.read(new Uint8Array(rd.result), { type: 'array', cellDates: true }), all = [];
          wb.SheetNames.forEach(function (n) { all = all.concat(XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' })); });
          resolve(all);
        }).catch(reject);
      };
      rd.readAsArrayBuffer(file);
    } else {
      rd.onload = function () {
        var txt = String(rd.result || '');
        if (/�/.test(txt.slice(0, 2000))) { var r2b = new FileReader(); r2b.onload = function () { resolve(parseCsv(r2b.result)); }; r2b.readAsText(file, 'windows-1255'); return; }
        resolve(parseCsv(txt));
      };
      rd.readAsText(file, 'utf-8');
    }
  });
};

/* ---------- shopping list import ---------- */
F.shopCatFrom = function (txt) {
  txt = String(txt || ''); var hit = '';
  F.SHOPCATS.forEach(function (c) { if (!hit && txt && (txt.indexOf(c[2]) >= 0 || txt.indexOf(c[1]) >= 0 || (F.lang && ES[c[2]] && txt.toLowerCase().indexOf(ES[c[2]].toLowerCase()) >= 0))) hit = c[0]; });
  if (!hit) { if (/ירק|פרי|verdu|fruta/i.test(txt)) hit = 'veg'; else if (/חלב|גבינ|מקרר|lácteo|heladera/i.test(txt)) hit = 'fridge'; else if (/קפוא|freezer|congel/i.test(txt)) hit = 'freezer'; else if (/ניקיון|טיפוח|limpieza|higiene/i.test(txt)) hit = 'clean'; else if (/שתי|יין|bebida|vino/i.test(txt)) hit = 'drinks'; else if (txt) hit = 'pantry'; }
  return hit || 'other';
};
F.importShopFile = function (file) {
  F.fileToMatrix(file).then(function (m) {
    if (!m.length) { F.toast(t('לא מצאתי פריטים בקובץ 🤔')); return; }
    var h = (m[0] || []).map(function (x) { return String(x).trim(); });
    var find = function (re) { for (var i = 0; i < h.length; i++) if (re.test(h[i])) return i; return -1; };
    var col = { title: find(/^(מוצר|פריט|שם|producto|item|nombre|art[ií]culo)/i), status: find(/^(סטטוס|status|estado)/i), category: find(/^(קטגוריה|categor)/i), where: find(/^(איפה|חנות|donde|dónde|tienda|lugar)/i), qty: find(/^(כמות|cantidad|qty|cant)/i), note: find(/^(הערות|הערה|nota|notas|note)/i) };
    var rows = m;
    if (col.title >= 0) rows = m.slice(1);
    else if (h.length >= 4) col = { status: 0, category: 1, where: 2, title: 3, qty: 4, note: 5 };
    else col = { title: 0, qty: 1, status: -1, category: -1, where: -1, note: -1 };
    var g = function (r, i) { return i >= 0 && i < r.length ? String(r[i]).trim() : ''; };
    var items = rows.map(function (r) { return { title: g(r, col.title), status: g(r, col.status), category: g(r, col.category), where: g(r, col.where), qty: g(r, col.qty) }; }).filter(function (r) { return r.title; });
    if (!items.length) { F.toast(t('לא מצאתי פריטים בקובץ 🤔')); return; }
    var isBuy = function (s) { s = s.toLowerCase(); return !s || /^(לקנות|חסר|comprar|buy|falta)/.test(s); };
    var buy = items.filter(function (r) { return isBuy(r.status); }).length;
    S.form = { kind: 'shopImport', items: items, buy: buy, isBuy: isBuy };
    F.sheet(head(t('ייבוא לרשימה 📥'), t('ייבוא')) + '<p style="font-size:15px">' + tf('מצאתי {n} פריטים. {b} מהם ייכנסו לרשימת הקניות עכשיו, וכולם יישמרו כקבועים.', { n: items.length, b: buy }) + '</p>' +
      '<div class="card" style="max-height:40vh;overflow:auto">' + items.slice(0, 60).map(function (r) { return '<div class="row"><span>' + (isBuy(r.status) ? '🛒' : '📦') + '</span><span class="grow">' + esc(r.title) + '</span><span class="muted" style="font-size:12px">' + esc([r.qty, r.where].filter(Boolean).join(' · ')) + '</span></div>'; }).join('') + (items.length > 60 ? '<div class="empty">…</div>' : '') + '</div>');
  }).catch(F.handleErr);
};
F.runShopImport = function () {
  var f = S.form, me = F.me();
  var staples = S.shared.live('staples'), byName = {}; staples.forEach(function (s) { byName[String(s.name).toLowerCase()] = s; });
  var openNames = {}; F.shopItems().forEach(function (i) { if (!i.done) openNames[String(i.name).toLowerCase()] = 1; });
  var newSt = [], newShop = [];
  f.items.forEach(function (r) {
    var k = r.title.toLowerCase(), cat = F.shopCatFrom(r.category), st = byName[k];
    if (!st) { st = { id: uid() + newSt.length, name: r.title, emoji: '', qty: r.qty, place: r.where, category: cat }; byName[k] = st; newSt.push(st); }
    if (f.isBuy(r.status) && !openNames[k]) { openNames[k] = 1; newShop.push({ id: uid() + 's' + newShop.length, name: st.name, emoji: st.emoji || '', qty: r.qty || st.qty || '', place: r.where || st.place || '', category: st.category || cat, done: false, addedBy: me, stapleId: st.id }); }
  });
  F.close();
  F.run(S.shared.appendMany('staples', newSt).then(function () { return S.shared.appendMany('shopping', newShop); })).then(function () {
    F.toast(tf('נכנסו {s} לרשימה ו-{k} קבועים חדשים 📥', { s: newShop.length, k: newSt.length }), 4000);
  }).catch(function () {});
};

/* ---------- bank / credit card import (personal or shared) ---------- */
function parseAnyDate(v) {
  if (v instanceof Date && !isNaN(v)) return ymd(new Date(v.getTime() + 12 * 36e5));
  if (typeof v === 'number' && v > 20000 && v < 80000) return ymd(new Date(Date.UTC(1899, 11, 30) + v * 864e5 + 12 * 36e5));
  var s = String(v || '').trim(), m = /^(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(s);
  if (m) return m[1] + '-' + pad(+m[2]) + '-' + pad(+m[3]);
  m = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/.exec(s);
  if (m) { var y = +m[3]; if (y < 100) y += 2000; if (+m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= 31) return y + '-' + pad(+m[2]) + '-' + pad(+m[1]); }
  return '';
}
function parseAmountCell(v) {
  if (typeof v === 'number') return v;
  var s = String(v || '').replace(/[₪$€£\s]|ILS|NIS|USD|EUR|ש"ח|ש״ח/g, ''); if (!s) return NaN;
  var neg = /^\(.*\)$/.test(s) || /-$/.test(s); s = s.replace(/[()]/g, '').replace(/-$/, '');
  if (/^-?\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, '');
  var n = parseFloat(s); return neg ? -Math.abs(n) : n;
}
var BANK_H = { date: /^(תאריך עסקה|תאריך רכישה|תאריך ביצוע|תאריך|date|fecha|transaction date)/i, desc: /(שם בית ה?עסק|בית ה?עסק|תיאור|פירוט|הפעולה|description|merchant|payee|concepto|detalle|descripci)/i, charge: /(סכום חיוב|סכום לחיוב|^חיוב|^ב?חובה|debit|charged|cargo|importe)/i, bal: /^(יתרה|balance|saldo)/i, amount: /(סכום|amount|monto|valor)/i, orig: /(סכום עסקה|סכום מקורי|original)/i, credit: /(זכות|credit|abono)/i, cur: /(מטבע|currency|moneda)/i, cat: /(קטגוריה|ענף|category|categor)/i, cdate: /(תאריך חיוב|מועד חיוב)/i, note: /(הערות|הערה|notes?)/i };
function bankCell(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
function bankHeader(row) {
  row = (row || []).map(bankCell);
  var find = function (re, skip) { for (var i = 0; i < row.length; i++) { if (skip && skip.indexOf(i) >= 0) continue; if (row[i] && row[i].length < 60 && re.test(row[i])) return i; } return -1; };
  var d = find(BANK_H.date), a = find(BANK_H.charge); if (a < 0) a = find(BANK_H.amount);
  if (d < 0 || a < 0 || parseAnyDate(row[d])) return null;
  var o = find(BANK_H.orig, [a]);
  return { date: d, desc: find(BANK_H.desc), amount: a, orig: o, credit: find(BANK_H.credit, [a]), cur: find(BANK_H.cur, [a]), cat: find(BANK_H.cat), cdate: find(BANK_H.cdate, [d]), note: find(BANK_H.note), bal: find(BANK_H.bal, [a]) };
}
function detectBank(matrix) {
  for (var r = 0; r < Math.min(matrix.length, 40); r++) { var hd = bankHeader(matrix[r]); if (hd) { hd.head = r; return hd; } }
  var sample = matrix.slice(0, 30), cols = Math.max.apply(null, sample.map(function (x) { return (x || []).length; }).concat([0])), best = { date: -1, amount: -1, desc: -1 };
  for (var c = 0; c < cols; c++) {
    var dates = 0, nums = 0, texts = 0;
    sample.forEach(function (x) { var v = (x || [])[c]; if (parseAnyDate(v)) dates++; else if (isFinite(parseAmountCell(v))) nums++; else if (String(v || '').trim().length > 2) texts++; });
    if (best.date < 0 && dates > sample.length / 3) best.date = c; else if (best.amount < 0 && nums > sample.length / 3) best.amount = c; else if (best.desc < 0 && texts > sample.length / 3) best.desc = c;
  }
  return best.date >= 0 && best.amount >= 0 ? { head: -1, date: best.date, desc: best.desc, amount: best.amount, orig: -1, credit: -1, cur: -1, cat: -1, cdate: -1, note: -1, bal: -1 } : null;
}
F.bankRowsFrom = function (m) {
  var d = detectBank(m); if (!d) return null;
  var have = {}; F.privMoney().forEach(function (x) { have[x.date + '|' + r2(num(x.amount))] = 1; }); F.sharedExp().forEach(function (x) { have[x.date + '|' + r2(num(x.amount))] = 1; });
  var rows = [], billDate = '';
  m.slice(0, 40).forEach(function (r) { var c = (r || []).map(bankCell).filter(Boolean); var bm = c.length === 1 && /(?:לחיוב|חיוב)\D{0,6}(\d{1,2}[./-]\d{1,2}[./-]\d{2,4})/.exec(c[0]); if (bm && !billDate) billDate = parseAnyDate(bm[1]); });
  m.slice(d.head + 1).forEach(function (r) {
    r = r || [];
    var hd = bankHeader(r); if (hd) { hd.head = 0; d = hd; return; }   // a new table/sheet starts (Max, Cal, Isracard have several)
    var first = r.map(bankCell).filter(Boolean);
    if (first.length === 1) { var bm = /(?:לחיוב|חיוב)\D{0,6}(\d{1,2}[./-]\d{1,2}[./-]\d{2,4})/.exec(first[0]); if (bm) billDate = parseAnyDate(bm[1]); }
    var date = parseAnyDate(r[d.date]); var a = parseAmountCell(r[d.amount]);
    if ((!isFinite(a) || !a) && d.orig >= 0) a = parseAmountCell(r[d.orig]);          // pending: no charge amount yet
    if ((!isFinite(a) || !a) && d.credit >= 0) { var cr = parseAmountCell(r[d.credit]); if (isFinite(cr) && cr) a = -Math.abs(cr); }
    if (!date || !isFinite(a) || !a) return;
    var desc = d.desc >= 0 ? bankCell(r[d.desc]) : '';
    var note = d.note >= 0 ? bankCell(r[d.note]) : '';
    var inst = /תשלום\s*(\d+)\s*(?:מתוך|מ-|\/)\s*(\d+)/.exec(note + ' ' + desc);
    if (inst) {   // installments: count it in the month it's charged, not the month of the purchase
      var cd = d.cdate >= 0 ? parseAnyDate(r[d.cdate]) : '';
      if (cd || billDate) date = cd || billDate;
      desc += ' (' + inst[1] + '/' + inst[2] + ')';
    }
    if (/זיכוי|החזר/.test(note) && a > 0) a = -a;
    var curTxt = d.cur >= 0 ? String(r[d.cur] || '') : '', cur = /\$|usd|דולר/i.test(curTxt) ? 'USD' : /€|eur|יורו/i.test(curTxt) ? 'EUR' : 'ILS';
    var dup = have[date + '|' + r2(Math.abs(a))];
    var bal = d.bal >= 0 && d.credit < 0 ? parseAmountCell(r[d.bal]) : NaN; if (d.bal >= 0 && d.credit < 0) rows._bank = true;
    rows.push({ date: date, desc: desc, a: a, bal: isFinite(bal) ? bal : null, dir: 0, amount: r2(Math.abs(a)), currency: cur, category: (d.cat >= 0 && F.guessCat(r[d.cat])) || F.guessCat(desc) || 'other', dup: !!dup });
  });
  // bank account with one signed amount column + balance: the sign means money in/out the other way round; the balance tells for sure
  if ((rows._bank || rows.some(function (x) { return x.bal != null; })) && F.dirFromBalance) {
    var neg = rows.some(function (x) { return x.a < 0; });
    F.dirFromBalance(rows);
    rows.forEach(function (x) { if (!x.dir && neg) x.dir = x.a < 0 ? 1 : -1; });
  }
  rows.forEach(function (x) {
    var out = x.dir ? x.dir > 0 : x.a > 0;
    x.credit = !out; x.cardBill = !!(rows._bank && F.CARD_BILL && F.CARD_BILL.test(x.desc)); x.method = F.methodGuess ? F.methodGuess(x.desc, !rows._bank) : '';
    x.dest = x.dup || x.cardBill ? 'skip' : out ? 'priv' : 'inc';
    if (!out) x.category = F.incCat(x.desc);
  });
  return rows;
};
F.importBankFile = function (file) {
  F.fileToMatrix(file).then(function (m) {
    var rows = F.bankRowsFrom(m);
    if (!rows) { F.toast(t('לא זיהיתי עמודות של תאריך וסכום בקובץ 🤔'), 4000); return; }
    if (!rows.length) { F.toast(t('לא מצאתי תנועות בקובץ 🤔')); return; }
    S.form = { kind: 'bankImport', rows: rows };
    F.bankSheet();
  }).catch(F.handleErr);
};
F.bankSheet = function () {
  var rows = S.form.rows, shared = F.members().length > 1;
  var cnt = function (k) { return rows.filter(function (r) { return r.dest === k; }).length; };
  var h = head(t('ייבוא מהבנק / אשראי 📥'), t('ייבוא'));
  h += '<p style="font-size:14px">' + tf('{n} תנועות. לכל אחת בוחרים לאן: 🔒 אישי, ☕️ משותף (שילמתי, חצי־חצי) או ⏭️ דילוג. זיכויים וכפולות מסומנים לדילוג.', { n: rows.length }) + '</p>';
  h += '<div class="chips"><button class="chip" data-a="bankAll" data-v="priv">🔒 ' + t('הכול אישי') + '</button>' + (shared ? '<button class="chip" data-a="bankAll" data-v="shared">☕️ ' + t('הכול משותף') + '</button>' : '') + '</div>';
  h += '<div class="card" id="bankRows">' + rows.map(function (r, i) {
    return '<div class="row" style="flex-wrap:wrap"><div class="grow"><div class="t">' + esc(r.desc || '—') + (r.dup ? ' <span class="pill peach">' + t('כבר קיים?') + '</span>' : '') + (r.credit ? ' <span class="pill mint">' + t('זיכוי') + '</span>' : '') + '</div><div class="s">' + esc(r.date) + ' · ' + esc(F.catLabel(F.CATS, r.category)) + '</div></div><b class="num">' + money(r.amount, r.currency) + '</b>' +
      '<div class="chips" style="width:100%;margin-top:4px">' + [['priv', '🔒'], ['shared', '☕️'], ['skip', '⏭️']].filter(function (o) { return o[0] !== 'shared' || shared; }).map(function (o) { return '<button class="chip' + (r.dest === o[0] ? ' on' : '') + '" data-a="bankDest" data-i="' + i + '" data-v="' + o[0] + '" style="padding:3px 12px">' + o[1] + '</button>'; }).join('') + '</div></div>';
  }).join('') + '</div><div class="hint">' + tf('🔒 {p} · ☕️ {s} · ⏭️ {k}', { p: cnt('priv'), s: cnt('shared'), k: cnt('skip') }) + '</div>';
  var y = document.querySelector('#sheet .sheet') ? document.querySelector('#sheet .sheet').scrollTop : 0;
  F.sheet(h); var sh = document.querySelector('#sheet .sheet'); if (sh) sh.scrollTop = y;
};
F.runBankImport = function () {
  var rows = S.form.rows, me = F.me(), others = F.members();
  var pr = rows.filter(function (r) { return r.dest === 'priv'; }), sr = rows.filter(function (r) { return r.dest === 'shared'; });
  F.close();
  var p = Promise.all(rows.map(function (r) { return F.rate(r.currency).catch(function () { return 1; }); })).then(function (rates) {
    var rt = function (r) { return rates[rows.indexOf(r)]; };
    var pRows = pr.map(function (r, i) { return { id: uid() + 'b' + i, kind: 'expense', date: r.date, desc: r.desc, category: r.category, amount: r.amount, currency: r.currency, amountILS: r2(r.amount * rt(r)), note: '📥', method: r.method || '' }; });
    var sRows = sr.map(function (r, i) {
      var ils = r2(r.amount * rt(r)), sh = {}, each = r2(ils / others.length), acc = 0;
      others.forEach(function (m, j) { sh[m.email] = j === others.length - 1 ? r2(ils - acc) : each; acc += each; });
      return { id: uid() + 'bs' + i, date: r.date, desc: r.desc, category: r.category, amount: r.amount, currency: r.currency, amountILS: ils, paidBy: me, shares: sh, mode: 'equal', note: '📥', method: r.method || '', createdBy: me, createdAt: new Date().toISOString() };
    });
    pRows = pRows.concat(rows.filter(function (r) { return r.dest === 'inc'; }).map(function (r, i) { return { id: uid() + 'bi' + i, kind: 'income', date: r.date, desc: r.desc, category: F.INCOME.some(function (c) { return c[0] === r.category; }) ? r.category : 'other', amount: r.amount, currency: r.currency, amountILS: r2(r.amount * rt(r)), note: '📥' }; }));
    return S.priv.appendMany('money', pRows).then(function () { return sRows.length ? S.shared.appendMany('expenses', sRows) : null; });
  });
  F.run(p).then(function () { var ni = rows.filter(function (r) { return r.dest === 'inc'; }).length; F.toast(tf('יובאו {p} אישיות ו-{s} משותפות 📥', { p: pr.length, s: sr.length }) + (ni ? ' · 💰 ' + ni : ''), 4000); }).catch(function () {});
};

/* ---------- receipt reading (on the phone, nothing is sent anywhere) ---------- */
F.ocrButtons = function () {
  return '<div class="chips" style="margin-top:10px"><label class="chip" style="cursor:pointer">📸 ' + t('קבלה') + '<input type="file" id="ocrCam" accept="image/*" capture="environment" style="display:none"></label>' +
    '<label class="chip" style="cursor:pointer">🖼️ ' + t('צילום מסך / PDF') + '<input type="file" id="ocrShot" accept="image/*,application/pdf,.pdf" style="display:none"></label>' +
    '<button type="button" class="chip" data-a="ocrPaste">📋 ' + t('הדבקה') + '</button></div><div class="hint" id="ocrStatus"></div>';
};
function numbersIn(text) { var out = [], re = /(\d{1,3}(?:[ .,]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?)/g, m; while ((m = re.exec(text)) !== null) { var v = parseFloat(m[1].replace(/ /g, '').replace(/,(\d{3})/g, '$1').replace(',', '.')); if (isFinite(v) && v > 0 && v < 100000) out.push(v); } return out; }
function moneyNumbersIn(text) { var out = [], re = /(\d{1,3}(?:,\d{3})+|\d+)[.,](\d{2})(?!\d)/g, m; while ((m = re.exec(text)) !== null) { var v = parseFloat(m[1].replace(/,/g, '') + '.' + m[2]); if (isFinite(v) && v > 0 && v < 100000) out.push(v); } return out; }
function pickCurrencyAmount(text) {
  var syms = [['₪', 'ILS'], ['ש"ח', 'ILS'], ['ש״ח', 'ILS'], ['ILS', 'ILS'], ['NIS', 'ILS'], ['$', 'USD'], ['USD', 'USD'], ['€', 'EUR'], ['EUR', 'EUR'], ['£', 'GBP'], ['ARS', 'ARS']];
  var num1 = '(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)', best = null;
  syms.forEach(function (p) {
    var s = p[0].replace(/[$]/g, '\\$&');
    [new RegExp(s + '\\s?' + num1, 'g'), new RegExp(num1 + '\\s?' + s, 'g')].forEach(function (g) {
      var m; while ((m = g.exec(String(text || ''))) !== null) { var v = parseFloat(m[1].replace(/,(\d{3})/g, '$1').replace(',', '.')); if (isFinite(v) && v > 0 && v < 100000 && (!best || v > best.amount)) best = { amount: v, currency: p[1] }; }
    });
  });
  return best;
}
function pickMerchant(text) { var m = /(?:בבית העסק|בית העסק|בית עסק|אצל|merchant|comercio)\s*[:\-]?\s*([^\n,.\d₪$€]{2,40})/i.exec(String(text || '')); return m ? m[1].replace(/\s+(בתאריך|ביום|בכרטיס|בסך|אושר|on|el|con|card)(\s.*)?$/i, '').trim() : ''; }
function pickAmount(text) {
  var lines = String(text || '').split(/\n+/).map(function (l) { return l.trim(); }).filter(Boolean);
  var pay = /(לתשלום|לחיוב|סכום\s?העסקה|סכום\s?לתשלום|total\s?(to\s?pay|due)|amount\s?due|to\s?pay|a\s?pagar|importe\s?total)/i;
  var tot = /(סה["״'”`]?\s?כ|סהכ|סך\s?(ה)?כל|סכום|total|subtotal|importe)/i;
  var card = /(אשראי|ויזה|visa|mastercard|ישראכרט|אמריקן|מזומן|cash|תשלום\s?ב|card|tarjeta)/i;
  var skip = /(מע["״'”`]?מ|vat|tax|iva|הנחה|discount|חסכת|חיסכון|עודף|change|פריטים|items|כמות|יחידות|נקודות|points|מספר)/i;
  var best = null;
  var amountsNear = function (i) {
    for (var k = i; k <= Math.min(lines.length - 1, i + 2); k++) {
      if (k > i && (tot.test(lines[k]) || pay.test(lines[k]))) break;
      var ns = moneyNumbersIn(lines[k]); if (!ns.length && k === i) ns = numbersIn(lines[k]).filter(function (v) { return v < 20000 && v !== Math.round(v) || v >= 10; });
      if (ns.length) return ns;
    }
    return [];
  };
  lines.forEach(function (l, i) {
    var pr = pay.test(l) ? 3 : (tot.test(l) && !skip.test(l)) ? 2 : (card.test(l) && !skip.test(l)) ? 1 : 0;
    if (!pr) return;
    var ns = amountsNear(i); if (!ns.length) return;
    var v = Math.max.apply(null, ns);
    if (!best || pr > best.pr || (pr === best.pr && v > best.v)) best = { pr: pr, v: v };
  });
  if (best) return best.v;
  var all = moneyNumbersIn(String(text || '')).filter(function (v) { return v < 20000; });
  return all.length ? Math.max.apply(null, all) : null;
}
function pickDate(text) {
  var iso = /(20\d{2})-(\d{1,2})-(\d{1,2})/.exec(String(text || ''));
  if (iso && +iso[2] >= 1 && +iso[2] <= 12 && +iso[3] >= 1 && +iso[3] <= 31) return iso[1] + '-' + pad(+iso[2]) + '-' + pad(+iso[3]);
  var re = /(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/g, m;
  while ((m = re.exec(String(text || ''))) !== null) { var d = +m[1], mo = +m[2], y = +m[3]; if (y < 100) y += 2000; if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && y >= 2015 && y <= 2100) return y + '-' + pad(mo) + '-' + pad(d); }
  return '';
}
function pickTitle(text) {
  var noise = /(חשבונית|קבלה|העתק|מקור|עוסק|ח\.?\s?פ|ע\.?\s?מ|טל[׳'.:]|טלפון|כתובת|www\.|http|סניף|קופה|קופאי|תאריך|שעה|מס[׳']|receipt|invoice|tax|ticket|factura|copy|branch|cashier|tel)/i;
  var lines = String(text || '').split(/\n+/).map(function (l) { return l.replace(/[*=_\-|#]{2,}/g, ' ').trim(); });
  for (var i = 0; i < lines.length && i < 10; i++) {
    var l = lines[i].replace(/^[\d.,₪$€\s]+|[\d.,₪$€\s]+$/g, '');
    if (l.length < 3 || l.length > 40 || !/[A-Za-z֐-׿]{2}/.test(l) || noise.test(l)) continue;
    if ((l.match(/\d/g) || []).length > l.length / 3) continue;
    return l.replace(/\s+/g, ' ');
  }
  return '';
}
function setField(name, v) { var el = document.querySelector('#sheet [name="' + name + '"]'); if (el && v !== undefined && v !== null && v !== '') el.value = v; return el; }
F.fillFromText = function (text, isShot) {
  var filled = [], ca = pickCurrencyAmount(text), amount = isShot && ca ? ca.amount : (pickAmount(text) || (ca && ca.amount));
  var am = document.querySelector('#sheet [name=amount]');
  if (amount && am && !num(am.value)) { am.value = amount; filled.push(t('סכום') + ' ' + amount); }
  if (ca && ca.currency && amount === ca.amount) setField('currency', ca.currency);
  var d = pickDate(text), de = document.querySelector('#sheet [name=date]');
  if (d && de && de.value === todayStr()) { de.value = d; filled.push(t('תאריך')); }
  var ti = pickMerchant(text) || pickTitle(text), ds = document.querySelector('#sheet [name=desc]');
  if (ti && ds && !ds.value.trim()) { ds.value = ti.slice(0, 42); filled.push(t('שם העסק')); var g = F.guessCat(ti); if (g && S.form && !S.form.category) { S.form.category = g; var cb = $('catBox'); if (cb) cb.innerHTML = F.catChipsHtml(g); else { var b = document.querySelector('#sheet [data-n=category][data-v="' + g + '"]'); if (b) setChip(b); } } }
  if (F.splitCalc) F.splitCalc(); if (F.paidUI && S.form && S.form.paidBy === 'both') F.paidUI();
  return filled;
};
function compress(file, max, q) {
  return new Promise(function (resolve, reject) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () { var s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', q)); };
    img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('img')); };
    img.src = url;
  });
}
function toBlob(file, max, q) { return compress(file, max, q).then(function (u) { return fetch(u).then(function (r) { return r.blob(); }); }); }
/* Google's own OCR: upload the picture as a Google Doc (Drive converts it), read the text, delete the doc */
F.driveOcr = function (file) {
  var tok = F.auth().token, D = 'https://www.googleapis.com/drive/v3/files/';
  return toBlob(file, 2200, 0.92).then(function (blob) {
    var fd = new FormData();
    fd.append('metadata', new Blob([JSON.stringify({ name: 'fernanda-ocr-tmp', mimeType: 'application/vnd.google-apps.document' })], { type: 'application/json' }));
    fd.append('file', blob, 'receipt.jpg');
    return fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&ocrLanguage=he&fields=id', { method: 'POST', headers: { Authorization: 'Bearer ' + tok }, body: fd });
  }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.id) throw new Error((j.error && j.error.message) || 'ocr'); return j.id; }); }).then(function (id) {
    return fetch(D + id + '/export?mimeType=text/plain', { headers: { Authorization: 'Bearer ' + tok } }).then(function (r) { return r.text(); }).then(function (txt) {
      fetch(D + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } }).catch(function () {});
      return txt;
    });
  });
};
F.tessOcr = function (file, isShot, onMsg) {
  return compress(file, isShot ? 1800 : 1600, 0.9).then(function (preview) {
    return loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/dist/tesseract.min.js', function () { return !!window.Tesseract; }).then(function () { return Tesseract.recognize(preview, 'heb+eng', { logger: onMsg }); });
  }).then(function (res) { return (res && res.data && res.data.text) || ''; });
};
F.readReceipt = function (file, isShot) {
  var st = $('ocrStatus'), form = S.form; if (!file || !st) return;
  st.textContent = t('קוראת את הקבלה…');
  F.uploadFile(file, []).then(function (f) { if (S.form === form) { form.files = (form.files || []).concat([f]); var fb = $('filesBox'); if (fb) fb.innerHTML = F.filesHtml(form.files, true); } }).catch(function () {});
  var done = function (txt) {
    if (S.form !== form) return false;
    var filled = F.fillFromText(txt || '', isShot);
    if (filled.length) st.textContent = tf('מילאתי: {f}. כדאי לבדוק.', { f: filled.join(' · ') });
    return filled.length > 0;
  };
  F.driveOcr(file).then(function (txt) {
    F._lastOcr = txt;
    if (done(txt)) return;
    st.textContent = t('מנסה דרך נוספת…');
    return F.tessOcr(file, isShot, function (m) { if (S.form === form && m && m.status === 'recognizing text') st.textContent = t('מנסה דרך נוספת…') + ' ' + Math.round((m.progress || 0) * 100) + '%'; }).then(function (t2) { if (!done(t2)) st.textContent = t('לא הצלחתי לזהות. אפשר למלא ידנית.'); });
  }).catch(function () {
    return F.tessOcr(file, isShot, function () {}).then(function (t2) { if (!done(t2)) st.textContent = t('לא הצלחתי לזהות. אפשר למלא ידנית.'); }, function () { if (S.form === form) st.textContent = t('לא הצלחתי לקרוא. אפשר למלא ידנית.'); });
  });
};
F.readReceiptOld = function (file, isShot) {
  var st = $('ocrStatus'), form = S.form; if (!file || !st) return;
  st.textContent = t('קוראת את הקבלה…');
  // keep the picture with the expense too
  F.uploadFile(file, []).then(function (f) { if (S.form === form) { form.files = (form.files || []).concat([f]); var fb = $('filesBox'); if (fb) fb.innerHTML = F.filesHtml(form.files, true); } }).catch(function () {});
  compress(file, isShot ? 1800 : 1200, 0.85).then(function (preview) {
    return loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/dist/tesseract.min.js', function () { return !!window.Tesseract; }).then(function () {
      return Tesseract.recognize(preview, 'heb+eng', { logger: function (m) { if (S.form !== form || !m) return; if (m.status === 'recognizing text') st.textContent = t('קוראת את הקבלה…') + ' ' + Math.round((m.progress || 0) * 100) + '%'; else if (/load/.test(String(m.status))) st.textContent = t('מכינה את הסורק… (בפעם הראשונה זה לוקח כמה שניות)'); } });
    });
  }).then(function (res) {
    if (S.form !== form) return;
    var filled = F.fillFromText((res && res.data && res.data.text) || '', isShot);
    st.textContent = filled.length ? tf('מילאתי: {f}. כדאי לבדוק.', { f: filled.join(' · ') }) : t('לא הצלחתי לזהות. אפשר למלא ידנית.');
  }).catch(function () { if (S.form === form) st.textContent = t('לא הצלחתי לקרוא. אפשר למלא ידנית.'); });
};
F.pasteToForm = function () {
  var st = $('ocrStatus');
  var useText = function (txt) { if (!String(txt || '').trim()) { F.toast(t('הלוח ריק. מעתיקים צילום מסך או טקסט ואז מדביקים')); return; } var f = F.fillFromText(txt, true); if (st) st.textContent = f.length ? tf('מילאתי: {f}. כדאי לבדוק.', { f: f.join(' · ') }) : t('לא מצאתי סכום בטקסט 🤔'); };
  if (!navigator.clipboard) { F.toast(t('אפשר ללחוץ לחיצה ארוכה על "על מה?" ← הדבקה')); return; }
  (navigator.clipboard.read ? navigator.clipboard.read() : Promise.reject()).then(function (items) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i], img = (it.types || []).filter(function (x) { return /^image\//.test(x); })[0];
      if (img) return it.getType(img).then(function (b) { F.readReceipt(new File([b], 'screenshot.png', { type: b.type }), true); });
      if ((it.types || []).indexOf('text/plain') >= 0) return it.getType('text/plain').then(function (b) { return b.text(); }).then(useText);
    }
    useText('');
  }).catch(function () { (navigator.clipboard.readText ? navigator.clipboard.readText() : Promise.reject()).then(useText, function () { F.toast(t('אפשר ללחוץ לחיצה ארוכה על "על מה?" ← הדבקה')); }); });
};
document.addEventListener('paste', function (ev) {
  if (!S.form || (S.form.kind !== 'exp' && S.form.kind !== 'money') || !$('ocrStatus')) return;
  var cd = ev.clipboardData; if (!cd) return;
  if (cd.files && cd.files.length && /^image\//.test(cd.files[0].type)) { ev.preventDefault(); F.readReceipt(cd.files[0], true); return; }
  var tx = cd.getData('text/plain') || '';
  if (tx.length > 25 && /\d/.test(tx) && ev.target && ev.target.name !== 'note' && ev.target.name !== 'q') { ev.preventDefault(); var f = F.fillFromText(tx, true); var st = $('ocrStatus'); if (st) st.textContent = f.length ? tf('מילאתי: {f}. כדאי לבדוק.', { f: f.join(' · ') }) : t('לא מצאתי סכום בטקסט 🤔'); }
});

/* ---------- shared summary ---------- */
F.summarySheet = function () {
  var mk = S.month, months = [];
  for (var i = 5; i >= 0; i--) months.push(F.shiftMonth(mk, -i));
  var tot = months.map(function (m) { return F.sumILS(F.sharedExp(m)); }), mx = Math.max.apply(null, tot.concat([1]));
  var h = head('📊 ' + t('סיכום משותף'), false);
  h += '<div class="card"><div class="card-h"><span class="h-font">' + t('חצי שנה אחרונה') + '</span></div><div style="display:flex;align-items:flex-end;gap:8px;height:150px;padding-top:10px">' + months.map(function (m, i) {
    return '<div style="flex:1;text-align:center;font-size:11px"><div class="num" style="font-weight:800;font-size:11px">' + (tot[i] ? money(tot[i], 'ILS', 0) : '') + '</div><div style="height:' + Math.max(3, tot[i] / mx * 100) + 'px;background:' + (m === mk ? 'var(--bur)' : 'var(--ora)') + ';border-radius:8px 8px 3px 3px;margin-top:3px"></div><div style="margin-top:4px">' + esc(F.monthName(m).split(' ')[0].slice(0, 3)) + '</div></div>';
  }).join('') + '</div></div>';
  var by = {}, prev = {}; F.sharedExp(mk).forEach(function (e) { F.catAdd(by, e.category, num(e.amountILS || e.amount)); });
  F.sharedExp(F.shiftMonth(mk, -1)).forEach(function (e) { F.catAdd(prev, e.category, num(e.amountILS || e.amount)); });
  var total = tot[5], cats = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; });
  h += '<div class="card"><div class="card-h"><span class="h-font">' + esc(F.monthName(mk)) + '</span><span class="pill">' + money(total, 'ILS', 0) + '</span></div>' + (cats.length ? cats.map(function (c) {
    var d = by[c] - (prev[c] || 0);
    return '<div class="catrow"><div class="top2"><span class="cl">' + (F.picCat ? F.picCat(c, F.CATS, 24) + ' ' + esc(t(catOf(F.CATS, c)[2])) : esc(F.catLabel(F.CATS, c))) + ' <span class="muted" style="font-size:12px">' + Math.round(by[c] / (total || 1) * 100) + '%</span></span><span class="num" style="font-weight:800">' + money(by[c], 'ILS', 0) + (prev[c] || by[c] ? ' <span style="font-size:11px;color:' + (d > 0 ? 'var(--bur)' : '#1d7a5f') + '">' + (d > 0 ? '▲' : '▼') + money(Math.abs(d), 'ILS', 0) + '</span>' : '') + '</span></div>' + F.bar(by[c] / (by[cats[0]] || 1) * 100) + '</div>';
  }).join('') : '<div class="empty">' + t('אין הוצאות בחודש הזה.') + '</div>') + '</div>';
  var paid = {}, share = {}; F.sharedExp(mk).forEach(function (e) { var pd = F.paidOf(e); Object.keys(pd).forEach(function (k) { paid[k] = (paid[k] || 0) + pd[k]; }); Object.keys(e.shares || {}).forEach(function (k) { share[k] = (share[k] || 0) + num(e.shares[k]); }); });
  h += '<div class="card"><div class="card-h"><span class="h-font">' + t('מי שילם ומה החלק') + '</span></div>' + F.members().map(function (m) {
    return '<div class="row">' + F.face(m.email, 30) + '<span class="grow">' + esc(F.mname(m.email)) + '</span><span style="font-size:13px">' + tf('שילם/ה {p} · חלק {s}', { p: money(paid[m.email] || 0, 'ILS', 0), s: money(share[m.email] || 0, 'ILS', 0) }) + '</span></div>';
  }).join('') + '</div>';
  var evs = {}; F.sharedExp().forEach(function (e) { if (e.event) evs[e.event] = (evs[e.event] || 0) + num(e.amountILS || e.amount); });
  if (Object.keys(evs).length) h += '<div class="card"><div class="card-h"><span class="h-font">🏷️ ' + t('אירועים וטיולים') + '</span></div>' + Object.keys(evs).map(function (n) { return '<div class="row"><span class="grow">' + esc(n) + '</span><b class="num">' + money(evs[n], 'ILS', 0) + '</b></div>'; }).join('') + '</div>';
  F.sheet(h);
};

/* ---------- category budgets ---------- */
F.catBudgetSheet = function () {
  var b = F.ps('catBudgets', {}) || {};
  S.form = { kind: 'catBudgets' };
  F.sheet(head('🎯 ' + t('תקציב לפי קטגוריה')) + '<div class="hint">' + t('בשקלים לחודש. ריק = בלי תקציב. כולל את החלק שלך במשותף.') + '</div><div class="card">' + F.CATS.map(function (c) {
    return '<label class="row cbud">' + (F.picCat ? F.picCat(c[0], F.CATS, 30) : c[1]) + '<span class="grow">' + esc(t(c[2])) + '</span><input name="cb_' + c[0] + '" inputmode="decimal" placeholder="₪" value="' + esc(b[c[0]] || '') + '"></label>';
  }).join('') + '</div>');
};
F.saveCatBudgets = function () { var o = {}; F.CATS.forEach(function (c) { var v = num(fv('cb_' + c[0])); if (v > 0) o[c[0]] = v; }); F.close(); F.run(setSet(S.priv, 'catBudgets', o), t('נשמר 🎯')).catch(function () {}); };

/* ---------- delete all personal data ---------- */
F.purgePersonal = function () {
  if (!confirm(t('למחוק את כל המידע האישי שלך? הגיליון הפרטי יעבור לפח בדרייב (אפשר לשחזר משם 30 יום).'))) return;
  if (!confirm(t('בטוח? הרגלים, כסף אישי והגדרות אישיות יימחקו מהאפליקציה.'))) return;
  var id = S.priv.id, sid = F.ps('sharedId', '') || (S.shared && S.shared.id) || '';
  F.close();
  F.gfetch('https://www.googleapis.com/drive/v3/files/' + id, { method: 'PATCH', body: { trashed: true } }).then(function () {
    store.del('fer.priv.' + F.me()); store.del('fer.cache'); S.priv = null;
    return F.ensurePrivate();
  }).then(function () { return sid ? setSet(S.priv, 'sharedId', sid) : null; }).then(function () { return F.sync(true); }).then(function () { F.toast(t('המידע האישי נמחק 🗑️'), 3000); }, F.handleErr);
};

/* ---------- GIFs at success moments (GIPHY) ---------- */
var _celebrate = F.celebrate;
F.celebrate = function (emoji, title, line) {
  _celebrate(emoji, title, line);
  var key = (window.FERNANDA_CONFIG || {}).giphyKey; if (!key || F.ps('gifs', true) === false) return;
  var tag = emoji === '🎉' ? 'celebration' : emoji === '🛒' ? 'shopping done' : emoji === '🤝' ? 'deal handshake' : emoji === '📥' ? 'moving boxes' : 'well done';
  fetch('https://api.giphy.com/v1/gifs/random?api_key=' + encodeURIComponent(key) + '&tag=' + encodeURIComponent(tag) + '&rating=g').then(function (r) { return r.json(); }).then(function (j) {
    var u = j && j.data && j.data.images && (j.data.images.fixed_height || j.data.images.downsized || {}).url; var box = document.querySelector('#celebrate .box'); var big = box && box.querySelector('.big-e');
    if (!u || !big) return;
    big.outerHTML = '<div><img src="' + esc(u) + '" alt="" style="max-width:100%;max-height:200px;border-radius:18px;border:2.5px solid var(--ink)"><div style="font-size:10px;color:var(--muted);margin-top:2px">Powered by GIPHY</div></div>';
  }).catch(function () {});
};

/* ---------- app icon choice ---------- */
F.ICONS = [['burgundy', '#9D2E37'], ['sunny', '#FBC420'], ['mate', '#66C4A9']];
F.applyIcon = function () {
  var k = store.get('fer.icon') || 'burgundy', l = document.querySelector('link[rel=apple-touch-icon]');
  if (l) l.href = k === 'burgundy' ? 'icon-180.png' : 'icon-' + k + '-180.png';
};
F.applyIcon();

/* ---------- actions ---------- */
Object.assign(F.A, {
  taskStatus: function (el) { S.taskStatus = el.getAttribute('data-v'); F.render(); },
  expCat: function (el) { S.expCat = el.getAttribute('data-v'); F.render(); },
  expEvent: function (el) { S.expEvent = el.getAttribute('data-v'); F.render(); },
  shopPlace: function (el) { S.shopPlace = el.getAttribute('data-v'); F.render(); },
  shopCatF: function (el) { S.shopCat = el.getAttribute('data-v'); F.render(); },
  sumOpen: function () { F.summarySheet(); },
  recStop: function (el) {
    var book = el.getAttribute('data-s') === 'shared' ? S.shared : S.priv, d = book.find('recurring', el.getAttribute('data-id'));
    if (!d || !confirm(t('להפסיק את החזרה? מה שכבר נרשם נשאר.'))) return;
    F.close(); F.run(book.update('recurring', d, { active: false }), t('החזרה הופסקה')).catch(function () {});
  },
  ocrPaste: function () { F.pasteToForm(); },
  recRotate: function (el) {
    var d = S.shared.find('recurring', el.getAttribute('data-id')); if (!d) return;
    var on = !el.classList.contains('on'); el.classList.toggle('on', on);
    F.run(S.shared.update('recurring', d, { rotate: on }), on ? tf('מעכשיו מתחלפים. בחודש הבא: {w}', { w: F.mname(F.rotPayer(Object.assign({}, d, { rotate: true }), F.shiftMonth(monthKey(todayStr()), 1))) }) : t('בוטל')).catch(function () {});
  },
  bankDest: function (el) { S.form.rows[Number(el.getAttribute('data-i'))].dest = el.getAttribute('data-v'); F.bankSheet(); },
  bankAll: function (el) { var v = el.getAttribute('data-v'); S.form.rows.forEach(function (r) { if (!r.credit && !r.dup) r.dest = v; }); F.bankSheet(); },
  catBudgets: function () { F.catBudgetSheet(); },
  purge: function () { F.purgePersonal(); },
  gifToggle: function (el) { var on = !el.classList.contains('on'); el.classList.toggle('on', on); setSet(S.priv, 'gifs', on).catch(F.handleErr); },
  icon: function (el) { store.set('fer.icon', el.getAttribute('data-v')); F.applyIcon(); [].forEach.call(el.parentNode.children, function (b) { b.classList.toggle('on', b === el); }); F.toast(t('כדי לראות את האייקון החדש: מסירים את האפליקציה ממסך הבית ומוסיפים שוב.'), 5000); }
});
var _save2 = F.A.save;
F.A.save = function () {
  var k = S.form && S.form.kind;
  if (k === 'shopImport') return F.runShopImport();
  if (k === 'bankImport') return F.runBankImport();
  if (k === 'catBudgets') return F.saveCatBudgets();
  _save2();
};
document.addEventListener('change', function (ev) {
  var id = ev.target.id, f = ev.target.files && ev.target.files[0];
  if (!f) return;
  if (id === 'shopFile') F.importShopFile(f);
  else if (id === 'bankFile') F.importBankFile(f);
  else if (id === 'ocrCam' || id === 'ocrShot') F.readReceipt(f, id === 'ocrShot');
  else return;
  ev.target.value = '';
});

var _chip2 = F.A.chip;
F.A.chip = function (el) { _chip2(el); if (el.getAttribute('data-n') === 'rec') { var rb = $('rotBox'); if (rb) rb.classList.toggle('hide', el.getAttribute('data-v') !== 'month'); } };

/* ================= categories: your own, and several per expense ================= */
F.BASE_CATS = F.CATS.slice();
F.applyCustomCats = function () {
  var custom = (F.ss('customCats', []) || []).filter(function (c) { return c && c[0] && c[2]; });
  var base = F.BASE_CATS.filter(function (c) { return c[0] !== 'other'; }), other = F.BASE_CATS.filter(function (c) { return c[0] === 'other'; });
  F.CATS.length = 0; [].push.apply(F.CATS, base.concat(custom).concat(other));
};
F.catChipsHtml = function (sel) {
  F.applyCustomCats();
  var on = String(sel || '').split(',').filter(Boolean);
  return '<div class="chips">' + F.CATS.map(function (c) { return '<button type="button" class="chip' + (on.indexOf(c[0]) >= 0 ? ' on' : '') + '" data-a="catChip" data-v="' + esc(c[0]) + '">' + esc(c[1]) + ' ' + esc(t(c[2])) + '</button>'; }).join('') +
    (S.shared ? '<button type="button" class="chip" data-a="catNew" style="border-style:dashed">＋ ' + t('קטגוריה') + '</button>' : '') + '</div>';
};
F.catNewSheet = function () {
  var keep = S.form, h = '<div class="sheet-h"><button class="x" data-a="catNewCancel">' + t('ביטול') + '</button><span class="h-font">' + t('קטגוריה חדשה') + '</span><button class="ok" data-a="catNewSave">' + t('הוספה') + '</button></div>';
  h += '<div class="grid2" style="grid-template-columns:70px 1fr;margin-top:12px"><input id="ncEmoji" placeholder="🏷️" style="text-align:center;font-size:22px"><input id="ncName" placeholder="' + t('שם (למשל: חתונות, רכב, חופשות)') + '"></div><div class="hint">' + t('הקטגוריה תופיע לכולם במרחב המשותף.') + '</div>';
  var box = document.createElement('div'); box.className = 'scrim'; box.style.zIndex = 50; box.innerHTML = '<div class="sheet">' + h + '</div>'; box.id = 'catNewBox';
  document.body.appendChild(box); setTimeout(function () { $('ncName').focus(); }, 150);
  F._catKeep = keep;
};
Object.assign(F.A, {
  catChip: function (el) {
    el.classList.toggle('on');
    var ids = [].filter.call(el.parentNode.querySelectorAll('[data-a=catChip].on'), function () { return true; }).map(function (b) { return b.getAttribute('data-v'); });
    if (S.form) S.form.category = ids.join(',');
  },
  catNew: function () { F.catNewSheet(); },
  catNewCancel: function () { var b = $('catNewBox'); if (b) b.remove(); },
  catNewSave: function () {
    var name = ($('ncName').value || '').trim(), emo = ($('ncEmoji').value || '').trim() || '🏷️';
    if (!name) { F.toast(t('צריך שם')); return; }
    var list = (F.ss('customCats', []) || []).slice(), id = 'c' + uid().slice(-6);
    list.push([id, Array.from(emo).slice(0, 4).join(''), name]);
    $('catNewBox').remove();
    var form = F._catKeep;
    if (form) form.category = String(form.category || '').split(',').filter(Boolean).concat([id]).join(',');
    F.run(setSet(S.shared, 'customCats', list)).then(function () { var cb = $('catBox'); if (cb && S.form === form) cb.innerHTML = F.catChipsHtml(form.category); }).catch(function () {});
    var cb = $('catBox'); if (cb) { F.CATS.splice(F.CATS.length - 1, 0, [id, emo, name]); cb.innerHTML = F.catChipsHtml(form && form.category); }
  }
});

/* ================= shared import: Splitwise export or a simple CSV ================= */
F.importSharedFile = function (file) {
  F.fileToMatrix(file).then(function (m) {
    m = m.filter(function (r) { return r && r.some(function (c) { return String(c).trim(); }); });
    if (m.length < 2) { F.toast(t('לא מצאתי שורות בקובץ 🤔')); return; }
    var h = m[0].map(function (x) { return String(x).trim(); });
    var fi = function (re) { for (var i = 0; i < h.length; i++) if (re.test(h[i])) return i; return -1; };
    var col = { date: fi(/^(fecha|date|תאריך)$/i), desc: fi(/^(descripci[oó]n|description|תיאור|על מה)$/i), cat: fi(/^(categor[ií]a|category|קטגוריה)$/i), cost: fi(/^(coste|costo|cost|amount|סכום)$/i), cur: fi(/^(moneda|currency|מטבע)$/i) };
    if (col.date < 0 || col.cost < 0) { F.toast(t('לא זיהיתי עמודות של תאריך וסכום בקובץ 🤔'), 4000); return; }
    var last = Math.max(col.date, col.desc, col.cat, col.cost, col.cur);
    var people = h.slice(last + 1).map(function (n, i) { return { name: n, idx: last + 1 + i }; }).filter(function (p) { return p.name; });
    var members = F.members();
    var guess = function (n) { var low = n.toLowerCase(), f = low.split(/\s+/)[0]; var mm = members.filter(function (x) { var mn = String(x.name || '').toLowerCase(); return mn && (mn === low || mn.split(/\s+/)[0] === f || low.indexOf(mn) === 0 || mn.indexOf(f) === 0 || x.email.indexOf(f.normalize('NFD').replace(/[̀-ͯ]/g, '')) === 0); })[0]; return mm ? mm.email : ''; };
    var map = {}; people.forEach(function (p) { map[p.idx] = guess(p.name); });
    var have = {}; F.sharedExp().forEach(function (e) { have[e.date + '|' + r2(num(e.amount))] = 1; });
    var rows = [];
    m.slice(1).forEach(function (r) {
      var date = parseAnyDate(r[col.date]), desc = col.desc >= 0 ? String(r[col.desc] || '').trim() : '';
      if (!date || /^(saldo total|total balance|balance total)$/i.test(desc)) return;
      var amount = parseAmountCell(r[col.cost]); if (!isFinite(amount) || !amount) return;
      var cat = col.cat >= 0 ? String(r[col.cat] || '').trim() : '';
      var nets = people.map(function (p) { var v = parseAmountCell(r[p.idx]); return isFinite(v) ? v : 0; });
      var isPay = /^(pago|payment|תשלום|העברה)$/i.test(cat);
      rows.push({ date: date, desc: desc, amount: Math.abs(amount), currency: col.cur >= 0 ? (String(r[col.cur] || 'ILS').trim() || 'ILS') : 'ILS', cat: cat, nets: nets, pay: isPay, dup: !isPay && !!have[date + '|' + r2(Math.abs(amount))], skip: false });
    });
    rows.forEach(function (r) { r.skip = r.dup; });
    S.form = { kind: 'sharedImport', rows: rows, people: people, map: map, splitwise: people.length > 0 };
    F.sharedImportSheet();
  }).catch(F.handleErr);
};
F.sharedImportSheet = function () {
  var f = S.form, me = F.me(), members = F.members();
  var h = head(t('ייבוא הוצאות משותפות 📥'), t('ייבוא'));
  if (f.splitwise) {
    h += '<p style="font-size:14px">' + t('זיהיתי קובץ של Splitwise. לכל שורה יש שם מי שילם ומי חייב, ושורות "Pago" הן סגירות חשבון שכבר נעשו. שיוך השמות:') + '</p>';
    h += f.people.map(function (p) { return '<div class="row"><b class="grow">' + esc(p.name) + '</b>' + chips('swmap_' + p.idx, members.map(function (x) { return [x.email, esc(x.email === me ? t('אני') : x.name)]; }), f.map[p.idx]) + '</div>'; }).join('');
  } else h += '<p style="font-size:14px">' + t('קובץ פשוט: כל שורה תיכנס כהוצאה ששילמתי, חצי־חצי.') + '</p>';
  var exp = f.rows.filter(function (r) { return !r.pay && !r.skip; }), pays = f.rows.filter(function (r) { return r.pay && !r.skip; }), dups = f.rows.filter(function (r) { return r.dup; }).length;
  h += '<div class="card" style="background:var(--sand)">' + tf('{e} הוצאות · {p} סגירות חשבון', { e: exp.length, p: pays.length }) + (dups ? '<br>⚠️ ' + tf('{d} שורות נראות כבר קיימות (אותו תאריך וסכום) ומסומנות לדילוג.', { d: dups }) : '') + '<div id="swBal" style="margin-top:6px;font-weight:800"></div></div>';
  h += '<div class="card" style="max-height:42vh;overflow:auto">' + f.rows.map(function (r, i) {
    return '<div class="row' + (r.skip ? '" style="opacity:.45' : '') + '"><button class="chk' + (r.skip ? '' : ' on') + '" data-a="swSkip" data-i="' + i + '">' + (r.skip ? '' : '✓') + '</button><div class="grow"><div class="t">' + (r.pay ? '🤝 ' : '') + esc(r.desc || '—') + (r.dup ? ' <span class="pill peach">' + t('כבר קיים?') + '</span>' : '') + '</div><div class="s">' + esc(r.date) + '</div></div><b class="num">' + money(r.amount, r.currency) + '</b></div>';
  }).join('') + '</div>';
  var y = document.querySelector('#sheet .sheet') ? document.querySelector('#sheet .sheet').scrollTop : 0;
  F.sheet(h, function () { F.swBalance(); }); var sh = document.querySelector('#sheet .sheet'); if (sh) sh.scrollTop = y;
};
F.swBuild = function () {
  var f = S.form, me = F.me(), members = F.members(), exps = [], sets = [];
  f.rows.forEach(function (r, i) {
    if (r.skip) return;
    var who = function (k) { return f.map[f.people[k].idx]; };
    if (!f.splitwise) {
      var sh = {}, each = r2(r.amount / members.length), acc = 0;
      members.forEach(function (m, j) { sh[m.email] = j === members.length - 1 ? r2(r.amount - acc) : each; acc += each; });
      exps.push({ r: r, paidBy: me, paid: '', shares: sh }); return;
    }
    var nets = {}; r.nets.forEach(function (v, k) { var e = who(k); if (e) nets[e] = r2((nets[e] || 0) + v); });
    var emails = Object.keys(nets);
    if (r.pay) {
      var from = emails.filter(function (e) { return nets[e] > 0; })[0], to = emails.filter(function (e) { return nets[e] < 0; })[0];
      if (from && to) sets.push({ r: r, from: from, to: to, amount: r2(Math.abs(nets[from])) });
      return;
    }
    var pos = emails.filter(function (e) { return nets[e] > 0; }).sort(function (a, b) { return nets[b] - nets[a]; });
    var main = pos[0] || emails[0] || me, sumPos = pos.reduce(function (s, e) { return s + nets[e]; }, 0), extra = r2(Math.max(0, r.amount - sumPos));
    var paid = {}, shares = {};
    emails.forEach(function (e) { paid[e] = r2(Math.max(nets[e], 0)); shares[e] = r2(Math.max(-nets[e], 0)); });
    paid[main] = r2((paid[main] || 0) + extra); shares[main] = r2((shares[main] || 0) + extra);
    var payers = Object.keys(paid).filter(function (e) { return paid[e] > 0.004; });
    exps.push({ r: r, paidBy: main, paid: payers.length > 1 ? paid : '', shares: shares });
  });
  return { exps: exps, sets: sets };
};
F.swBalance = function () {
  var el = $('swBal'); if (!el) return;
  var b = F.swBuild(), net = {};
  b.exps.forEach(function (x) { var pd = x.paid || {}; if (!x.paid) pd[x.paidBy] = x.r.amount; Object.keys(pd).forEach(function (k) { net[k] = (net[k] || 0) + num(pd[k]); }); Object.keys(x.shares).forEach(function (k) { net[k] = (net[k] || 0) - num(x.shares[k]); }); });
  b.sets.forEach(function (s) { net[s.from] = (net[s.from] || 0) + s.amount; net[s.to] = (net[s.to] || 0) - s.amount; });
  var me = F.me(), mine = r2(net[me] || 0);
  el.textContent = Math.abs(mine) < 0.5 ? t('לפי הקובץ: מאוזנים.') : mine > 0 ? tf('לפי הקובץ: מגיע לך {a}', { a: money(mine, 'ILS') }) : tf('לפי הקובץ: את/ה צריך/ה להעביר {a}', { a: money(-mine, 'ILS') });
};
F.runSharedImport = function () {
  var f = S.form, me = F.me();
  if (f.splitwise && f.people.some(function (p) { return !f.map[p.idx]; })) { F.toast(t('צריך לשייך כל שם לאדם במרחב')); return; }
  var b = F.swBuild(); F.close();
  var p = Promise.all(b.exps.map(function (x) { return F.rate(x.r.currency).catch(function () { return 1; }); })).then(function (rates) {
    var now = new Date().toISOString();
    var exps = b.exps.map(function (x, i) {
      var rate = rates[i], sh = {}, pd = '';
      Object.keys(x.shares).forEach(function (k) { sh[k] = r2(x.shares[k] * rate); });
      if (x.paid) { pd = {}; Object.keys(x.paid).forEach(function (k) { pd[k] = r2(x.paid[k] * rate); }); }
      return { id: uid() + 'w' + i, date: x.r.date, desc: x.r.desc, category: F.guessCat(x.r.desc + ' ' + x.r.cat) || 'other', amount: x.r.amount, currency: x.r.currency, amountILS: r2(x.r.amount * rate), paidBy: x.paidBy, paid: pd, shares: sh, mode: 'import', note: '📥', createdBy: me, createdAt: now };
    });
    var sets = b.sets.map(function (s, i) { return { id: uid() + 'p' + i, date: s.r.date, from: s.from, to: s.to, amount: s.amount, note: '📥 ' + (s.r.desc || ''), createdBy: me }; });
    var chunk = function (name, list) { var q = Promise.resolve(); for (var i = 0; i < list.length; i += 300) (function (part) { q = q.then(function () { return S.shared.appendMany(name, part); }); })(list.slice(i, i + 300)); return q; };
    return chunk('expenses', exps).then(function () { return chunk('settlements', sets); }).then(function () { return [exps.length, sets.length]; });
  });
  F.run(p).then(function (n) { F.celebrate('📥', t('הייבוא הסתיים'), { he: tf('{e} הוצאות ו-{p} סגירות חשבון נכנסו.', { e: n[0], p: n[1] }), es: 'Mudanza terminada.' }); }).catch(function () {});
};
Object.assign(F.A, {
  swSkip: function (el) { var r = S.form.rows[Number(el.getAttribute('data-i'))]; r.skip = !r.skip; F.sharedImportSheet(); }
});
var _chip3 = F.A.chip;
F.A.chip = function (el) { _chip3(el); var n = el.getAttribute('data-n') || ''; if (/^swmap_/.test(n) && S.form && S.form.kind === 'sharedImport') { S.form.map[Number(n.slice(6))] = el.getAttribute('data-v'); F.swBalance(); } };
var _save4 = F.A.save;
F.A.save = function () { if (S.form && S.form.kind === 'sharedImport') return F.runSharedImport(); _save4(); };
document.addEventListener('change', function (ev) { if (ev.target.id === 'sharedFile' && ev.target.files && ev.target.files[0]) { F.importSharedFile(ev.target.files[0]); ev.target.value = ''; } });

/* ================= recurring expenses: list & edit (rent, building fee, bills…) ================= */
F.recDefs = function (scope) {
  var out = [];
  if ((!scope || scope === 'shared') && S.shared) S.shared.rows('recurring').forEach(function (d) { if (!d.deleted && d.active !== false) out.push(Object.assign({ _scope: 'shared', _d: d }, d)); });
  if ((!scope || scope === 'priv') && S.priv) S.priv.rows('recurring').forEach(function (d) { if (!d.deleted && d.active !== false) out.push(Object.assign({ _scope: 'priv', _d: d }, d)); });
  return out.sort(function (a, b) { return num(a.day) - num(b.day); });
};
F.recList = function () {
  var defs = F.recDefs(), nm = F.shiftMonth(monthKey(todayStr()), 1);
  var row = function (d) {
    var sub = [tf('כל {d} בחודש', { d: d.day })];
    if (d._scope === 'shared') sub.push(d.rotate ? '🔄 ' + tf('הבא: {w}', { w: F.mname(F.rotPayer(d, nm)) }) : '💳 ' + F.mname(d.paidBy));
    else sub.push(d.kind === 'income' ? '💰 ' + t('הכנסה') : '🔒 ' + t('אישי'));
    return '<button class="row" style="width:100%;text-align:start" data-a="recEdit" data-s="' + d._scope + '" data-id="' + esc(d.id) + '"><span style="font-size:22px">' + catOf(d.kind === 'income' ? F.INCOME : F.CATS, d.category)[1] + '</span><div class="grow"><div class="t">' + esc(d.desc || '—') + '</div><div class="s">' + esc(sub.join(' · ')) + '</div></div><b class="num">' + money(d.amount, d.currency || 'ILS') + '</b></button>';
  };
  var sh = defs.filter(function (d) { return d._scope === 'shared'; }), pv = defs.filter(function (d) { return d._scope === 'priv'; });
  var h = head(t('הוצאות קבועות 🔁'), false) + '<div class="hint">' + t('נכנסות לבד בכל חודש ביום שנקבע. שינוי חל מהחודש הבא.') + '</div>';
  if (S.shared && F.members().length > 1) h += '<div class="lbl">☕️ ' + t('משותפות') + '</div><div class="card" style="margin-top:0">' + (sh.length ? sh.map(row).join('') : '<div class="empty">' + t('אין עדיין. שכירות? ועד בית?') + '</div>') + '</div><button class="btn" data-a="recNew" data-s="shared">+ ☕️ ' + t('קבועה משותפת') + '</button>';
  h += '<div class="lbl">🔒 ' + t('שלי') + '</div><div class="card" style="margin-top:0">' + (pv.length ? pv.map(row).join('') : '<div class="empty">' + t('אין עדיין.') + '</div>') + '</div><div class="grid2"><button class="btn wh" data-a="recNew" data-s="priv" data-k="expense">+ 🔒 ' + t('הוצאה') + '</button><button class="btn wh" data-a="recNew" data-s="priv" data-k="income">+ 💰 ' + t('הכנסה') + '</button></div>';
  F.sheet(h);
};
F.recForm = function (d, scope, preset) {
  var src = d || preset || {}, members = F.members(), me = F.me(), shared = scope === 'shared';
  var td = todayStr(), day = num(src.day) || new Date().getDate();
  var startDef = d ? d.start : (day >= new Date().getDate() ? monthKey(td) : F.shiftMonth(monthKey(td), 1));
  S.form = { kind: 'recForm', d: d, scope: scope, mk: src.kind || 'expense', category: src.category || (shared ? 'rent' : ''), paidBy: src.paidBy || me, rot: src.rotate ? '1' : '', shares: src.shares || null, srcAmount: num(src.amount) };
  var h = head(d ? t('עריכת הוצאה קבועה') : (shared ? t('הוצאה קבועה משותפת 🔁') : S.form.mk === 'income' ? t('הכנסה קבועה 🔁') : t('הוצאה קבועה 🔁')));
  h += '<div class="amount">' + curSel(src.currency || 'ILS') + '<input name="amount" inputmode="decimal" placeholder="0" value="' + esc(src.amount || '') + '"></div>';
  h += '<input class="field" name="desc" placeholder="' + t('על מה? (שכירות, ועד בית, נטפליקס…)') + '" value="' + esc(src.desc || '') + '">';
  h += '<div class="grid2 field"><label style="font-size:13px">' + t('יום בחודש') + '<input name="day" inputmode="numeric" value="' + esc(day) + '"></label><label style="font-size:13px">' + t('החל מחודש') + '<select name="start">' + F.monthOpts(startDef) + '</select></label></div><div class="hint" id="startHint" style="color:var(--bur);font-weight:700"></div>';
  if (!d) h += '<div class="hint">' + t('אם החודש שנבחר כבר עבר, ההוצאות של החודשים שעברו ייווצרו גם הן.') + '</div>';
  if (S.form.mk === 'income') h += '<div class="lbl">' + t('קטגוריה') + '</div>' + chips('category', F.INCOME.map(function (c) { return [c[0], c[1] + ' ' + t(c[2])]; }), S.form.category || 'salary');
  else h += '<div class="lbl">' + t('קטגוריות (אפשר כמה)') + '</div><div id="catBox">' + F.catChipsHtml(S.form.category) + '</div>';
  if (shared) {
    h += '<div class="lbl">' + t('מי משלם?') + '</div>' + chips('paidBy', members.map(function (m) { return [m.email, F.face(m.email, 24) + ' ' + esc(m.email === me ? t('אני') : m.name)]; }), S.form.paidBy);
    if (members.length > 1) h += '<div class="lbl">🔄 ' + t('מתחלפים כל חודש?') + '</div>' + chips('rot', [['', t('לא, תמיד אותו אחד')], ['1', '🔄 ' + t('כן, כל חודש מישהו אחר')]], S.form.rot) + '<div class="hint" id="rotHint"></div>';
    h += '<div class="hint">' + (src.shares ? t('החלוקה נשארת כמו שהייתה (באותו יחס).') : t('מתחלקים שווה בשווה.')) + '</div>';
  }
  if (d) h += '<button class="btn wh" data-a="recStop2" style="color:var(--bur)">⏹️ ' + t('להפסיק את ההוצאה הקבועה') + '</button>';
  F.sheet(h, F.recRotHint);
};
F.monthOpts = function (sel) {
  var cur = monthKey(todayStr()), out = '';
  for (var i = -12; i <= 3; i++) { var mk = F.shiftMonth(cur, i); out += '<option value="' + mk + '"' + (mk === sel ? ' selected' : '') + '>' + esc(F.monthName(mk) + (mk.slice(0, 4) !== cur.slice(0, 4) ? '' : '')) + (mk === cur ? ' · ' + t('החודש') : '') + '</option>'; }
  if (sel && sel < F.shiftMonth(cur, -12)) out = '<option value="' + sel + '" selected>' + esc(F.monthName(sel)) + '</option>' + out;
  return out;
};
F.recRotHint = function () {
  var el = $('rotHint'); if (!el || !S.form) return;
  if (S.form.rot !== '1') { el.textContent = ''; return; }
  var start = fv('start') || monthKey(todayStr()), probe = { paidBy: S.form.paidBy, start: start, rotate: true }, cur = monthKey(todayStr());
  el.textContent = tf('{a}: {w1} · {b}: {w2}', { a: F.monthName(cur), w1: F.mname(F.rotPayer(probe, cur)), b: F.monthName(F.shiftMonth(cur, 1)), w2: F.mname(F.rotPayer(probe, F.shiftMonth(cur, 1))) });
};
F.saveRecForm = function () {
  var f = S.form, amount = num(fv('amount')); if (!(amount > 0)) { F.toast(t('צריך סכום')); return; }
  var day = Math.max(1, Math.min(31, Math.round(num(fv('day'))) || 1)), desc = fv('desc'), cur = fv('currency') || 'ILS';
  var start = fv('start') || monthKey(todayStr());
  var cat = f.category || F.guessCat(desc) || (f.mk === 'income' ? 'salary' : 'other');
  var book = f.scope === 'shared' ? S.shared : S.priv;
  var o = { desc: desc, amount: amount, currency: cur, day: day, category: cat };
  if (f.scope === 'shared') {
    var members = F.members(), sh = {};
    if (f.shares && f.srcAmount) { var k = amount / f.srcAmount; Object.keys(f.shares).forEach(function (e) { sh[e] = r2(num(f.shares[e]) * k); }); }
    else { var each = r2(amount / members.length), acc = 0; members.forEach(function (m, i) { sh[m.email] = i === members.length - 1 ? r2(amount - acc) : each; acc += each; }); }
    Object.assign(o, { paidBy: f.paidBy, shares: sh, mode: f.shares ? 'exact' : 'equal', rotate: f.rot === '1' });
  } else o.kind = f.mk;
  F.close();
  var p = f.d ? book.update('recurring', f.d, o) : book.append('recurring', Object.assign({ id: uid(), active: true, start: start, createdBy: F.me() }, o));
  F.run(p, t('נשמר 🔁')).then(function () { F.expandRecurring(); }).catch(function () {});
};
Object.assign(F.A, {
  recList: function () { F.recList(); },
  recNew: function (el) { var s = el.getAttribute('data-s'); F.recForm(null, s, { kind: el.getAttribute('data-k') || 'expense' }); },
  recEdit: function (el) { var book = el.getAttribute('data-s') === 'shared' ? S.shared : S.priv, d = book.find('recurring', el.getAttribute('data-id')); if (d) F.recForm(d, el.getAttribute('data-s')); },
  recStop2: function () { var f = S.form, book = f.scope === 'shared' ? S.shared : S.priv; if (!confirm(t('להפסיק את החזרה? מה שכבר נרשם נשאר.'))) return; F.close(); F.run(book.update('recurring', f.d, { active: false }), t('החזרה הופסקה')).catch(function () {}); },
  recFromItem: function (el) {
    var s = el.getAttribute('data-s'), it = s === 'shared' ? S.shared.find('expenses', el.getAttribute('data-id')) : S.priv.find('money', el.getAttribute('data-id'));
    if (!it) return;
    var ratio = num(it.amountILS) ? num(it.amount) / num(it.amountILS) : 1, sh = null;
    if (s === 'shared') { sh = {}; Object.keys(it.shares || {}).forEach(function (k) { sh[k] = r2(num(it.shares[k]) * ratio); }); }
    var nm = F.shiftMonth(monthKey(todayStr()), 1);
    F.recForm(null, s, { kind: it.kind || 'expense', desc: it.desc, amount: it.amount, currency: it.currency, category: it.category, day: Number(String(it.date).slice(8, 10)) || 1, paidBy: it.paidBy, shares: sh });
    var st = document.querySelector('#sheet [name=start]'); if (st) st.value = nm;
  }
});
var _save5 = F.A.save;
F.A.save = function () { if (S.form && S.form.kind === 'recForm') return F.saveRecForm(); _save5(); };
var _chip4 = F.A.chip;
F.A.chip = function (el) { _chip4(el); var n = el.getAttribute('data-n'); if (S.form && S.form.kind === 'recForm' && (n === 'rot' || n === 'paidBy')) F.recRotHint(); };
document.addEventListener('change', function (ev) { if (ev.target.name === 'start' && S.form && S.form.kind === 'recForm') F.recRotHint(); });
