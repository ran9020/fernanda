/* Fernanda · batch 2: updating screen, duplicates, PDF, water containers + wheel pickers */
'use strict';

/* ================= "I'm updating" screen ================= */
F.showUpdating = function () {
  var el = $('updating'); if (!el || !el.classList.contains('hide')) return;
  var other = (F.others()[0] || {}).name || t('השני');
  var line = F.line('updating', { other: other }, String(Date.now())) || { he: '', es: '' };
  var first = F.lang === 'es' ? line.es : line.he, second = F.lang === 'es' ? line.he : line.es;
  el.innerHTML = '<div class="box"><div class="face">' + esc(F.ferEmoji()) + '</div><div class="h-font" style="font-size:28px;margin-top:14px">' + t('אני מתעדכנת') + '<span class="dots"><span>.</span><span>.</span><span>.</span></span></div>' +
    '<div class="gif" id="updGif"></div><p style="margin:12px 0 0;font-size:15px">' + esc(first) + '<span style="display:block;color:var(--bur);font-weight:800">' + esc(second) + '</span></p></div>';
  el.classList.remove('hide');
  F._updAt = Date.now();
  var key = (window.FERNANDA_CONFIG || {}).giphyKey;
  if (key && F.ps('gifs', true) !== false) {
    var tags = ['loading', 'waiting', 'coffee', 'thinking', 'typing cat', 'confused'];
    fetch('https://api.giphy.com/v1/gifs/random?api_key=' + encodeURIComponent(key) + '&tag=' + encodeURIComponent(tags[Math.floor(Math.random() * tags.length)]) + '&rating=g').then(function (r) { return r.json(); }).then(function (j) {
      var u = j && j.data && j.data.images && (j.data.images.fixed_height || j.data.images.downsized || {}).url, g = $('updGif');
      if (u && g && !el.classList.contains('hide')) g.innerHTML = '<img src="' + esc(u) + '" alt=""><div style="font-size:10px;color:var(--muted);margin-top:2px">Powered by GIPHY</div>';
    }).catch(function () {});
  }
};
F.hideUpdating = function () {
  var el = $('updating'); if (!el) return;
  var wait = Math.max(0, 1100 - (Date.now() - (F._updAt || 0)));
  setTimeout(function () { el.classList.add('hide'); el.innerHTML = ''; }, wait);
};
var _sync = F.sync;
F.sync = function (quiet) {
  if (S.syncing) return Promise.resolve();
  if ($('login') && $('login').classList.contains('hide')) F.showUpdating();
  return _sync(quiet).then(function (r) { F.hideUpdating(); return r; }, function (e) { F.hideUpdating(); throw e; });
};

/* ================= duplicates when saving by hand ================= */
F.findDup = function (list, amount, cur, date, skipId) {
  var d0 = new Date(date + 'T12:00:00').getTime();
  return list.filter(function (x) {
    if (skipId && x.id === skipId) return false;
    if (Math.abs(num(x.amount) - amount) > 0.009 || (x.currency || 'ILS') !== (cur || 'ILS')) return false;
    return Math.abs(new Date(String(x.date) + 'T12:00:00').getTime() - d0) <= 2 * 864e5;
  })[0];
};
F.itemCard = function (x, kind) {
  var who = kind === 'exp' ? ' · 💳 ' + (x.paid && Object.keys(x.paid).length > 1 ? '👫' : F.mname(x.paidBy)) : '';
  return '<b>' + esc(x.desc || F.catLabel(F.CATS, x.category)) + '</b><br>' + esc(F.dueLabel(x.date) || x.date) + ' · ' + esc(x.date) + who + '<br><span class="num" style="font-weight:800;font-size:16px">' + money(x.amount, x.currency || 'ILS') + '</span>' + (x.note ? '<br><span class="muted">' + esc(x.note) + '</span>' : '');
};
F.overlay = function (html) {
  var b = document.createElement('div'); b.className = 'scrim'; b.style.zIndex = 55; b.id = 'ovl';
  b.innerHTML = '<div class="sheet">' + html + '</div>';
  b.addEventListener('click', function (ev) { if (ev.target === b) b.remove(); });
  document.body.appendChild(b); return b;
};
F.closeOverlay = function () { var b = $('ovl'); if (b) b.remove(); };
F.dupConfirm = function (existing, kind, mine, onSave) {
  var h = '<div class="sheet-h"><span class="h-font">🤔 ' + t('כבר רשום?') + '</span></div>';
  h += '<p style="font-size:14.5px;margin:8px 0 0">' + t('יש כבר הוצאה עם אותו סכום, ביומיים שמסביב:') + '</p>';
  h += '<div class="cmp"><div><div class="muted" style="font-size:12px">' + t('כבר רשום') + '</div>' + F.itemCard(existing, kind) + '</div><div style="background:var(--sand)"><div class="muted" style="font-size:12px">' + t('מה שאת/ה שומר/ת עכשיו') + '</div>' + F.itemCard(mine, kind) + '</div></div>';
  h += '<div class="grid2" style="margin-top:6px"><button class="btn wh" data-a="dupNo">' + t('לא לשמור') + '</button><button class="btn" data-a="dupYes">' + t('לשמור בכל זאת') + '</button></div>';
  F.overlay(h); F._dupGo = onSave;
};
var _saveExp = F.saveExpense;
F.saveExpense = function () {
  var f = S.form;
  if (!f.e && !f._dupOk) {
    var amount = num(fv('amount')), cur = fv('currency') || 'ILS', date = fv('date') || todayStr();
    var ex = amount > 0 && F.findDup(F.sharedExp(), amount, cur, date);
    if (ex) { F.dupConfirm(ex, 'exp', { desc: fv('desc'), date: date, amount: amount, currency: cur, paidBy: f.paidBy === 'both' ? F.me() : f.paidBy, category: f.category }, function () { f._dupOk = true; F.saveExpense(); }); return; }
  }
  _saveExp();
};
var _saveMoney = F.saveMoney;
F.saveMoney = function () {
  var f = S.form;
  if (!f.m && !f._dupOk && f.mk === 'expense') {
    var amount = num(fv('amount')), cur = fv('currency') || 'ILS', date = fv('date') || todayStr();
    var ex = amount > 0 && F.findDup(F.privMoney(null, 'expense'), amount, cur, date);
    if (ex) { F.dupConfirm(ex, 'money', { desc: fv('desc'), date: date, amount: amount, currency: cur, category: f.category }, function () { f._dupOk = true; F.saveMoney(); }); return; }
  }
  _saveMoney();
};

/* ================= duplicates in imports: compare + same row twice in the file ================= */
F.annotateImport = function (rows, list, keyAmount) {
  if (rows._annot) return; rows._annot = true;
  var seen = {};
  rows.forEach(function (r) {
    var k = r.date + '|' + r2(r.amount) + '|' + String(r.desc || '').trim().toLowerCase();
    if (seen[k]) { r.fileDup = true; } seen[k] = 1;
    if (r.dup || r.dupOf === undefined) r.dupOf = list.filter(function (x) { return x.date === r.date && Math.abs(num(x.amount) - r.amount) < 0.01; })[0] || null;
    r.dup = !!r.dupOf && !r.pay;
  });
};
F.importCompare = function (i) {
  var r = S.form.rows[i], ex = r.dupOf; if (!ex) return;
  var kind = S.form.kind === 'sharedImport' ? 'exp' : (ex.paidBy ? 'exp' : 'money');
  var h = '<div class="sheet-h"><span class="h-font">🤔 ' + t('אותה תנועה?') + '</span></div><div class="cmp"><div><div class="muted" style="font-size:12px">' + t('כבר רשום אצלכם') + '</div>' + F.itemCard(ex, kind) + '</div><div style="background:var(--sand)"><div class="muted" style="font-size:12px">' + t('בקובץ') + '</div>' + F.itemCard({ desc: r.desc, date: r.date, amount: r.amount, currency: r.currency }, 'money') + '</div></div>';
  h += '<div class="grid2" style="margin-top:6px"><button class="btn wh" data-a="impSkip" data-i="' + i + '">⏭️ ' + t('כפול, לדלג') + '</button><button class="btn" data-a="impKeep" data-i="' + i + '">' + t('שונה, לייבא') + '</button></div>';
  F.overlay(h);
};
F.bankSheet = function () {
  var rows = S.form.rows, shared = F.members().length > 1;
  F.annotateImport(rows, F.privMoney().concat(F.sharedExp()));
  rows.forEach(function (r) { if (r._init === undefined) { r._init = 1; if (r.dup) r.dest = 'skip'; } });
  var cnt = function (k) { return rows.filter(function (r) { return r.dest === k; }).length; };
  var h = head(t('ייבוא מהבנק / אשראי 📥'), t('ייבוא'));
  h += '<p style="font-size:14px">' + tf('{n} תנועות. לכל אחת בוחרים לאן: 🔒 אישי, ☕️ משותף (שילמתי, חצי־חצי) או ⏭️ דילוג. זיכויים וכפולות מסומנים לדילוג.', { n: rows.length }) + '</p>';
  h += '<div class="chips"><button class="chip" data-a="bankAll" data-v="priv">🔒 ' + t('הכול אישי') + '</button>' + (shared ? '<button class="chip" data-a="bankAll" data-v="shared">☕️ ' + t('הכול משותף') + '</button>' : '') + '</div>';
  h += '<div class="card" id="bankRows">' + rows.map(function (r, i) {
    return '<div class="row" style="flex-wrap:wrap"><div class="grow"><div class="t">' + esc(r.desc || '—') + (r.dup ? ' <button class="pill peach" data-a="impCmp" data-i="' + i + '">' + t('כבר קיים?') + ' 🔍</button>' : '') + (r.fileDup ? ' <span class="pill wh">' + t('פעמיים בקובץ') + '</span>' : '') + (r.credit ? ' <span class="pill mint">' + t('זיכוי') + '</span>' : '') + '</div><div class="s">' + esc(r.date) + ' · ' + esc(F.catLabel(F.CATS, r.category)) + '</div></div><b class="num">' + money(r.amount, r.currency) + '</b>' +
      '<div class="chips" style="width:100%;margin-top:4px">' + [['priv', '🔒'], ['shared', '☕️'], ['skip', '⏭️']].filter(function (o) { return o[0] !== 'shared' || shared; }).map(function (o) { return '<button class="chip' + (r.dest === o[0] ? ' on' : '') + '" data-a="bankDest" data-i="' + i + '" data-v="' + o[0] + '" style="padding:3px 12px">' + o[1] + '</button>'; }).join('') + '</div></div>';
  }).join('') + '</div><div class="hint">' + tf('🔒 {p} · ☕️ {s} · ⏭️ {k}', { p: cnt('priv'), s: cnt('shared'), k: cnt('skip') }) + '</div>';
  var y = document.querySelector('#sheet .sheet') ? document.querySelector('#sheet .sheet').scrollTop : 0;
  F.sheet(h); var sh = document.querySelector('#sheet .sheet'); if (sh) sh.scrollTop = y;
};
var _sis = F.sharedImportSheet;
F.sharedImportSheet = function () {
  F.annotateImport(S.form.rows, F.sharedExp());
  S.form.rows.forEach(function (r) { if (r._init === undefined) { r._init = 1; r.skip = !!r.dup; } });
  _sis();
  // make the "already exists?" pills open the comparison, and mark same-file repeats
  var box = document.querySelector('#sheet .card[style*="max-height"]'); if (!box) return;
  [].forEach.call(box.querySelectorAll('.row'), function (row, i) {
    var r = S.form.rows[i]; if (!r) return;
    var pill = row.querySelector('.pill.peach'); if (pill && r.dupOf) { var b = document.createElement('button'); b.className = 'pill peach'; b.setAttribute('data-a', 'impCmp'); b.setAttribute('data-i', i); b.textContent = t('כבר קיים?') + ' 🔍'; pill.replaceWith(b); }
    if (r.fileDup) { var s = document.createElement('span'); s.className = 'pill wh'; s.textContent = t('פעמיים בקובץ'); var tt = row.querySelector('.t'); if (tt) { tt.appendChild(document.createTextNode(' ')); tt.appendChild(s); } }
  });
};

/* ================= PDF: receipts and card statements ================= */
var _driveOcr = F.driveOcr;
F.driveOcr = function (file) {
  if (!/pdf/i.test(file.type || '') && !/\.pdf$/i.test(file.name || '')) return _driveOcr(file);
  var tok = F.auth().token, D = 'https://www.googleapis.com/drive/v3/files/', fd = new FormData();
  fd.append('metadata', new Blob([JSON.stringify({ name: 'fernanda-ocr-tmp', mimeType: 'application/vnd.google-apps.document' })], { type: 'application/json' }));
  fd.append('file', file, file.name || 'doc.pdf');
  return fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&ocrLanguage=he&fields=id', { method: 'POST', headers: { Authorization: 'Bearer ' + tok }, body: fd })
    .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.id) throw new Error((j.error && j.error.message) || 'pdf'); return j.id; }); })
    .then(function (id) { return fetch(D + id + '/export?mimeType=text/plain', { headers: { Authorization: 'Bearer ' + tok } }).then(function (r) { return r.text(); }).then(function (txt) { fetch(D + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } }).catch(function () {}); return txt; }); });
};
var _readReceipt = F.readReceipt;
F.readReceipt = function (file, isShot) {
  if (!/pdf/i.test(file.type || '') && !/\.pdf$/i.test(file.name || '')) return _readReceipt(file, isShot);
  var st = $('ocrStatus'), form = S.form; if (!st) return;
  st.textContent = t('קוראת את ה-PDF…');
  F.uploadFile(file, []).then(function (f) { if (S.form === form) { form.files = (form.files || []).concat([f]); var fb = $('filesBox'); if (fb) fb.innerHTML = F.filesHtml(form.files, true); } }).catch(function () {});
  F.driveOcr(file).then(function (txt) {
    if (S.form !== form) return;
    var filled = F.fillFromText(txt || '', false);
    st.textContent = filled.length ? tf('מילאתי: {f}. כדאי לבדוק.', { f: filled.join(' · ') }) : t('לא הצלחתי לקרוא את ה-PDF. אפשר למלא ידנית.');
  }).catch(function () { if (S.form === form) st.textContent = t('לא הצלחתי לקרוא את ה-PDF. אפשר למלא ידנית.'); });
};
F.pdfStatementRows = function (text) {
  var rows = [], re = /(\d{1,2}[./-]\d{1,2}[./-]\d{2,4})/;
  String(text || '').split(/\n+/).forEach(function (line) {
    var dm = line.match(re); if (!dm) return;
    var date = (function (s) { var p = s.split(/[./-]/), y = +p[2]; if (y < 100) y += 2000; return (+p[1] >= 1 && +p[1] <= 12 && +p[0] >= 1 && +p[0] <= 31) ? y + '-' + pad(+p[1]) + '-' + pad(+p[0]) : ''; })(dm[1]);
    if (!date) return;
    var rest = line.replace(dm[0], ' ');
    var nums = []; rest.replace(/-?\d{1,3}(?:,\d{3})*\.\d{2}|-?\d+\.\d{2}/g, function (n) { nums.push(n); return n; });
    if (!nums.length) return;
    var amtTxt = nums[0], a = parseFloat(amtTxt.replace(/,/g, ''));
    if (!isFinite(a) || !a) return;
    var desc = rest.replace(/-?\d{1,3}(?:,\d{3})*\.\d{2}|-?\d+\.\d{2}/g, ' ').replace(/[₪$€]|\s\d{1,2}[./-]\d{1,2}[./-]\d{2,4}/g, ' ').replace(/\s+/g, ' ').trim();
    rows.push({ date: date, desc: desc.slice(0, 60), amount: r2(Math.abs(a)), credit: a < 0, currency: /\$/.test(line) ? 'USD' : /€/.test(line) ? 'EUR' : 'ILS', category: F.guessCat(desc) || 'other', dest: a < 0 ? 'skip' : 'priv', dup: false });
  });
  return rows;
};
var _ibf = F.importBankFile;
F.importBankFile = function (file) {
  if (!/pdf/i.test(file.type || '') && !/\.pdf$/i.test(file.name || '')) return _ibf(file);
  F.toast(t('קוראת את ה-PDF…'), 8000);
  F.driveOcr(file).then(function (txt) {
    var rows = F.pdfStatementRows(txt);
    if (!rows.length) { F.toast(t('לא הצלחתי לקרוא תנועות מה-PDF. עדיף להוריד CSV או אקסל מהבנק.'), 6000); return; }
    S.form = { kind: 'bankImport', rows: rows };
    F.bankSheet();
    F.toast(t('קראתי מה-PDF. כדאי לעבור על הסכומים, ב-PDF זה פחות מדויק.'), 5000);
  }).catch(function () { F.toast(t('לא הצלחתי לקרוא את ה-PDF. עדיף להוריד CSV או אקסל מהבנק.'), 6000); });
};

/* ================= recurring: change the start month, with a preview ================= */
F.recStartPreview = function () {
  var f = S.form, el = $('startHint'); if (!el || !f || f.kind !== 'recForm' || !f.d) return;
  var ns = fv('start'), os = f.d.start, book = f.scope === 'shared' ? S.shared : S.priv, tab = f.scope === 'shared' ? 'expenses' : 'money';
  if (!ns || ns === os) { el.textContent = ''; return; }
  var cur = monthKey(todayStr()), msg = '';
  if (ns < os) {
    var add = []; for (var m = ns; m < os && m <= cur; m = F.shiftMonth(m, 1)) if (!book.find(tab, 'r_' + f.d.id + '_' + m)) add.push(F.monthName(m));
    msg = add.length ? tf('ייווצרו {n} הוצאות לחודשים: {m}', { n: add.length, m: add.join(', ') }) : '';
  } else {
    var del = book.live(tab).filter(function (x) { return x.recId === f.d.id && String(x.id).indexOf('r_' + f.d.id + '_') === 0 && monthKey(x.date) < ns; });
    msg = del.length ? tf('{n} הוצאות שכבר נרשמו לפני {s} יימחקו: {m}', { n: del.length, s: F.monthName(ns), m: del.map(function (x) { return F.monthName(monthKey(x.date)); }).join(', ') }) : '';
  }
  el.textContent = msg ? '⚠️ ' + msg : '';
};
var _saveRec = F.saveRecForm;
F.saveRecForm = function () {
  var f = S.form;
  if (f && f.d) {
    var ns = fv('start'), os = f.d.start, book = f.scope === 'shared' ? S.shared : S.priv, tab = f.scope === 'shared' ? 'expenses' : 'money';
    if (ns && ns !== os) {
      if (ns > os) {
        var del = book.live(tab).filter(function (x) { return x.recId === f.d.id && String(x.id).indexOf('r_' + f.d.id + '_') === 0 && monthKey(x.date) < ns; });
        if (del.length && !confirm(tf('למחוק {n} הוצאות שנרשמו לפני {s}?', { n: del.length, s: F.monthName(ns) }))) return;
        del.forEach(function (x) { book.remove(tab, x).catch(function () {}); });
      }
      book.update('recurring', f.d, { start: ns }).catch(F.handleErr);
    }
  }
  _saveRec();
};
document.addEventListener('change', function (ev) { if (ev.target.name === 'start' && S.form && S.form.kind === 'recForm') F.recStartPreview(); });

/* recurring should not create a month that already has the same expense (e.g. imported rent) */
var _expand = F.expandRecurring;
F.expandRecurring = function () {
  [['shared', S.shared, 'expenses'], ['priv', S.priv, 'money']].forEach(function (b) {
    var book = b[1]; if (!book) return;
    var idx = {}; book.live(b[2]).forEach(function (x) { if (String(x.id).indexOf('r_') !== 0) idx[monthKey(x.date) + '|' + r2(num(x.amount)) + '|' + F.catIds(x.category)[0]] = 1; });
    book.rows('recurring').forEach(function (d) {
      if (d.deleted || d.active === false || !d.start) return;
      for (var mk = d.start; mk <= monthKey(todayStr()); mk = F.shiftMonth(mk, 1)) {
        if (idx[mk + '|' + r2(num(d.amount)) + '|' + F.catIds(d.category)[0]] && !book.find(b[2], 'r_' + d.id + '_' + mk)) {
          // a matching expense already exists that month: remember it as "done" so nothing is doubled
          var ph = { id: 'r_' + d.id + '_' + mk, deleted: true, _r: -1 };
          (book.t[b[2]] = book.t[b[2]] || { head: book.head(b[2]), rows: [] }).rows.push(ph);
        }
      }
    });
  });
  _expand();
};

/* ================= wheel picker ================= */
F.wheelHtml = function (id, labels, idx) {
  return '<div class="wheel-wrap"><div class="wheel" id="' + id + '" data-idx="' + idx + '"><div class="pad"></div>' + labels.map(function (l, i) { return '<div class="it' + (i === idx ? ' on' : '') + '">' + esc(l) + '</div>'; }).join('') + '<div class="pad"></div></div></div>';
};
F.wheelMount = function (id, onChange) {
  var w = $(id); if (!w) return;
  var items = w.querySelectorAll('.it'), idx = Number(w.getAttribute('data-idx')) || 0;
  w.scrollTop = idx * 40;
  var tmo;
  w.addEventListener('scroll', function () {
    clearTimeout(tmo);
    var i = Math.max(0, Math.min(items.length - 1, Math.round(w.scrollTop / 40)));
    if (i !== idx) { if (items[idx]) items[idx].classList.remove('on'); idx = i; items[idx].classList.add('on'); w.setAttribute('data-idx', idx); if (onChange) onChange(idx); }
    tmo = setTimeout(function () { w.scrollTo({ top: idx * 40, behavior: 'smooth' }); }, 120);
  }, { passive: true });
  [].forEach.call(items, function (it, i) { it.addEventListener('click', function () { w.scrollTo({ top: i * 40, behavior: 'smooth' }); }); });
};
F.wheelIdx = function (id) { var w = $(id); return w ? Number(w.getAttribute('data-idx')) || 0 : 0; };
function range(a, b, s) { var o = []; for (var v = a; v <= b + 1e-9; v = Math.round((v + s) * 1000) / 1000) o.push(v); return o; }
function nearest(list, v) { var bi = 0, bd = Infinity; list.forEach(function (x, i) { var d = Math.abs(x - v); if (d < bd) { bd = d; bi = i; } }); return bi; }

/* ================= habits: units, containers ("my cups and bottles"), wheels ================= */
F.UNITS = [['מ״ל', 'ליטרים (מ״ל)'], ['כוסות', 'כוסות'], ['פעמים', 'פעמים'], ['דקות', 'דקות'], ['צעדים', 'צעדים']];
F.goalScale = function (unit) {
  if (F.isMl({ unit: unit })) return { vals: range(500, 5000, 100), label: function (v) { return (v / 1000).toFixed(1) + ' ' + t('ל׳'); } };
  if (unit === 'צעדים') return { vals: range(1000, 30000, 500), label: function (v) { return v.toLocaleString('en-US'); } };
  if (unit === 'דקות') return { vals: range(5, 240, 5), label: function (v) { return v + ' ' + t('דק׳'); } };
  return { vals: range(1, 30, 1), label: function (v) { return String(v); } };
};
F.habitForm = function (h) {
  var src = h || { emoji: '⭐', goal: 1, step: 1, fav: true, color: '#A9E2D0', unit: 'פעמים' };
  var unit = src.unit || 'פעמים';
  var known = F.UNITS.some(function (u) { return u[0] === unit; }) || F.isMl(src);
  var conts = (src.quick || []).map(function (q) { return { e: q.e || String(q.l || '').split(' ')[0] || '🥤', n: q.n || String(q.l || '').replace(/^\S+\s*/, '').replace(/^\+[\d.]+\s*/, '') || t('כלי'), v: num(q.v) }; }).filter(function (c) { return c.v > 0; });
  S.form = { kind: 'habit', h: h, fav: src.fav ? '1' : '', color: src.color || '#A9E2D0', unit: F.isMl(src) ? 'מ״ל' : unit, conts: conts };
  var html = head(h ? t('עריכת הרגל') : t('הרגל חדש'));
  html += '<div class="grid2" style="grid-template-columns:70px 1fr;margin-top:12px"><input name="emoji" value="' + esc(src.emoji || '') + '" style="text-align:center;font-size:22px"><input name="name" value="' + esc(src.name || '') + '" placeholder="' + t('שם (מים, ויטמין, צעדים…)') + '"></div>';
  html += '<div class="lbl">' + t('יחידה') + '</div>' + chips('unit', F.UNITS.map(function (u) { return [u[0], (u[0] === 'מ״ל' ? '💧 ' : '') + t(u[1])]; }).concat([['__', t('אחר')]]), known ? S.form.unit : '__');
  html += '<input name="unitOther" class="field' + (known ? ' hide' : '') + '" value="' + esc(known ? '' : unit) + '" placeholder="' + t('איזו יחידה?') + '">';
  html += '<div class="lbl">🎯 ' + t('יעד יומי') + '</div><div id="goalBox"></div>';
  html += '<div class="lbl">🥤 ' + t('הכלים שלי (כפתורים מהירים)') + '</div><div class="card" style="margin-top:0" id="contBox"></div>';
  html += '<div class="hint">' + t('הראשון ברשימה הוא ברירת המחדל: לחיצה על הכרטיס במסך הבית מוסיפה אותו.') + '</div>';
  html += '<div class="lbl">' + t('צבע') + '</div>' + chips('color', ['#9ED7E6', '#A9E2D0', '#FBC9AE', '#FBC420', '#F28E5D', '#F3E6D8'].map(function (c) { return [c, '<span style="display:inline-block;width:20px;height:20px;border-radius:99px;background:' + c + ';border:2px solid var(--ink);vertical-align:middle"></span>']; }), S.form.color);
  html += '<div class="row" style="margin-top:10px"><div class="grow"><div class="t">⭐ ' + t('במסך הבית') + '</div><div class="s">' + t('לחיצה אחת מוסיפה, לחיצה ארוכה פותחת') + '</div></div><button class="toggle' + (S.form.fav ? ' on' : '') + '" data-a="favToggle"></button></div>';
  if (h) html += '<button class="btn wh" data-a="habitDel" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button>';
  F.sheet(html, function () { F.goalUI(num(src.goal) || 1); F.contUI(); });
};
F.curUnit = function () { var f = S.form; return f.unit === '__' ? (fv('unitOther') || '') : f.unit; };
F.goalUI = function (goal) {
  var sc = F.goalScale(F.curUnit()), idx = nearest(sc.vals, goal);
  $('goalBox').innerHTML = F.wheelHtml('goalWheel', sc.vals.map(sc.label), idx);
  S.form.goalVals = sc.vals; F.wheelMount('goalWheel');
};
F.contUI = function () {
  var f = S.form, box = $('contBox'), ml = F.isMl({ unit: F.curUnit() }), u = ml ? t('מ״ל') : F.curUnit();
  box.innerHTML = (f.conts.length ? f.conts.map(function (c, i) {
    return '<div class="cont"><span style="font-size:24px">' + esc(c.e) + '</span><div class="grow"><div class="t">' + esc(c.n) + (i === 0 ? ' <span class="pill">⭐</span>' : '') + '</div><div class="s">' + esc(c.v + ' ' + u) + '</div></div>' + (i > 0 ? '<button class="chip" data-a="contTop" data-i="' + i + '" style="padding:3px 9px">⭐</button>' : '') + '<button class="chip" data-a="contEdit" data-i="' + i + '" style="padding:3px 9px">✏️</button><button class="chip" data-a="contDel" data-i="' + i + '" style="padding:3px 9px">✕</button></div>';
  }).join('') : '<div class="empty">' + t('אין עדיין. למשל: ☕ כוס קפה 180, 🍶 בקבוק 745.') + '</div>') + '<button class="btn sm" data-a="contNew" style="margin-top:8px">+ ' + t('כלי חדש') + '</button>';
};
F.contForm = function (i) {
  var f = S.form, c = i == null ? { e: '🥤', n: '', v: F.isMl({ unit: F.curUnit() }) ? 250 : 1 } : f.conts[i];
  var ml = F.isMl({ unit: F.curUnit() }), vals = ml ? range(50, 2000, 5) : range(1, 100, 1), idx = nearest(vals, c.v);
  var h = '<div class="sheet-h"><button class="x" data-a="ovlClose">' + t('ביטול') + '</button><span class="h-font">' + (i == null ? t('כלי חדש') : t('עריכת כלי')) + '</span><button class="ok" data-a="contSave" data-i="' + (i == null ? '' : i) + '">' + t('שמירה') + '</button></div>';
  h += '<div class="grid2" style="grid-template-columns:70px 1fr;margin-top:12px"><input id="cE" value="' + esc(c.e) + '" style="text-align:center;font-size:22px"><input id="cN" value="' + esc(c.n) + '" placeholder="' + t('שם (כוס קפה, בקבוק גדול…)') + '"></div>';
  h += '<div class="lbl">' + (ml ? t('כמה מ״ל?') : t('כמה?')) + '</div>' + F.wheelHtml('contWheel', vals.map(function (v) { return ml ? v + ' ' + t('מ״ל') : String(v); }), idx);
  F.overlay(h); F._contVals = vals; F.wheelMount('contWheel');
};
var _saveHabit2 = F.saveHabit;
F.saveHabit = function () {
  var f = S.form, name = fv('name'); if (!name) { F.toast(t('צריך שם')); return; }
  var unit = F.curUnit(), goal = (f.goalVals || [1])[F.wheelIdx('goalWheel')] || 1;
  var quick = f.conts.map(function (c) { return { e: c.e, n: c.n, l: c.e + ' ' + c.n, v: c.v }; });
  var o = { name: name, emoji: fv('emoji') || '⭐', goal: goal, unit: unit, step: quick[0] ? quick[0].v : 1, fav: !!f.fav, color: f.color, quick: quick };
  F.close();
  F.run(f.h ? S.priv.update('habits', f.h, o) : S.priv.append('habits', Object.assign({ id: uid(), order: F.habits().length + 1 }, o))).catch(function () {});
};
F.habitSheet = function (h) {
  var v = F.hval(h.id), g = num(h.goal) || 1, pct = Math.min(1, v / g), R = 64, C = 2 * Math.PI * R;
  var html = head(esc(h.emoji) + ' ' + esc(t(h.name)), t('עריכה')).replace('data-a="save"', 'data-a="habitEdit" data-id="' + esc(h.id) + '"');
  html += '<div class="ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="#F3E6D8" stroke-width="16"/><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="' + esc(h.color || '#309DBA') + '" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pct)) + '"/><circle cx="75" cy="75" r="' + (R + 9) + '" fill="none" stroke="#2A1215" stroke-width="2.5"/><circle cx="75" cy="75" r="' + (R - 9) + '" fill="none" stroke="#2A1215" stroke-width="2.5"/></svg><div class="c"><div><div class="e">' + esc(h.emoji) + '</div><div class="v num">' + esc(F.hpair(h, v)) + '</div><div style="font-size:12px">' + esc(F.hunit(h)) + '</div></div></div></div>';
  html += '<div style="text-align:center;font-size:13px" class="muted">' + tf('יעד: {g} {u} ביום', { g: F.hnum(h, g), u: esc(F.hunit(h)) }) + (v < g ? ' · ' + tf('עוד {n}', { n: F.hnum(h, g - v) + ' ' + F.hunit(h) }) : ' · ✓') + '</div>';
  var conts = (h.quick && h.quick.length ? h.quick : [{ l: '+' + (num(h.step) || 1), v: num(h.step) || 1 }]);
  var ml = F.isMl(h);
  html += '<div class="chips" style="justify-content:center;margin-top:14px">' + conts.map(function (q) { return '<button class="btn sm" data-a="hAdd" data-id="' + esc(h.id) + '" data-v="' + num(q.v) + '">' + esc((q.e ? q.e + ' ' + (q.n || '') : q.l)) + ' <span style="font-weight:500">+' + esc(ml ? q.v + ' ' + t('מ״ל') : q.v) + '</span></button>'; }).join('') +
    '<button class="btn sm wh" data-a="hOther" data-id="' + esc(h.id) + '">' + t('כמות אחרת') + '</button><button class="btn sm wh" data-a="hAdd" data-id="' + esc(h.id) + '" data-v="' + (-(num(h.step) || 1)) + '">↩️ ' + t('ביטול אחרון') + '</button></div>';
  var td = todayStr(), days = [], sum = 0;
  for (var i = 6; i >= 0; i--) { var d = addDays(td, -i), dv = F.hval(h.id, d); sum += dv; days.push([d, dv]); }
  var dn = F.lang === 'es' ? ['D', 'L', 'M', 'X', 'J', 'V', 'S'] : ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
  html += '<div class="lbl">' + t('השבוע') + '</div><div class="week">' + days.map(function (x) { var wd = new Date(x[0] + 'T12:00:00').getDay(); return '<div><div class="d' + (x[1] >= g ? ' ok' : x[1] > 0 ? ' part' : '') + (x[0] === td ? ' today' : '') + '">' + dn[wd] + '</div><div class="num" style="margin-top:2px">' + esc(F.hnum(h, x[1])) + '</div></div>'; }).join('') + '</div>';
  html += '<div class="hint" style="text-align:center">🔥 ' + tf('רצף: {n} ימים ביעד · ממוצע {a}', { n: F.streak(h), a: F.hnum(h, sum / 7) + ' ' + F.hunit(h) }) + '</div>';
  html += F.ferHtml(F.line(v >= g ? 'habitGoal' : 'habitStep', { habit: t(h.name), v: F.hnum(h, v), goal: F.hnum(h, g), unit: F.hunit(h) }, h.id), true);
  F.sheet(html);
};
F.otherAmount = function (h) {
  var ml = F.isMl(h), vals = ml ? range(10, 2000, 10) : range(1, 100, 1), idx = nearest(vals, num(h.step) || (ml ? 250 : 1));
  var conts = (h.quick || []).filter(function (q) { return num(q.v) > 0; });
  var html = '<div class="sheet-h"><button class="x" data-a="ovlClose">' + t('ביטול') + '</button><span class="h-font">' + t('כמה?') + '</span><button class="ok" data-a="hOtherSave" data-id="' + esc(h.id) + '">' + t('הוספה') + '</button></div>';
  if (conts.length && ml) html += '<div class="chips" style="margin-top:12px">' + conts.slice(0, 3).map(function (q) { return [0.25, 0.5, 0.75].map(function (fr) { return '<button class="chip" data-a="hFrac" data-v="' + Math.round(num(q.v) * fr) + '">' + esc((q.e || '') + ' ' + (fr === 0.25 ? '¼' : fr === 0.5 ? '½' : '¾')) + '</button>'; }).join(''); }).join('') + '</div>';
  html += '<div style="margin-top:12px">' + F.wheelHtml('amtWheel', vals.map(function (v) { return ml ? v + ' ' + t('מ״ל') : String(v); }), idx) + '</div>';
  F.overlay(html); F._amtVals = vals; F.wheelMount('amtWheel');
};
Object.assign(F.A, {
  dupYes: function () { F.closeOverlay(); var go = F._dupGo; F._dupGo = null; if (go) go(); },
  dupNo: function () { F.closeOverlay(); F._dupGo = null; F.close(); F.toast(t('לא נשמר. טוב שבדקנו!')); },
  impCmp: function (el) { F.importCompare(Number(el.getAttribute('data-i'))); },
  impSkip: function (el) { var r = S.form.rows[Number(el.getAttribute('data-i'))]; if (S.form.kind === 'bankImport') r.dest = 'skip'; else r.skip = true; F.closeOverlay(); S.form.kind === 'bankImport' ? F.bankSheet() : F.sharedImportSheet(); },
  impKeep: function (el) { var r = S.form.rows[Number(el.getAttribute('data-i'))]; if (S.form.kind === 'bankImport') { if (r.dest === 'skip') r.dest = 'priv'; } else r.skip = false; r.dup = false; F.closeOverlay(); S.form.kind === 'bankImport' ? F.bankSheet() : F.sharedImportSheet(); },
  ovlClose: function () { F.closeOverlay(); },
  contNew: function () { F.contForm(null); },
  contEdit: function (el) { F.contForm(Number(el.getAttribute('data-i'))); },
  contDel: function (el) { S.form.conts.splice(Number(el.getAttribute('data-i')), 1); F.contUI(); },
  contTop: function (el) { var i = Number(el.getAttribute('data-i')), c = S.form.conts.splice(i, 1)[0]; S.form.conts.unshift(c); F.contUI(); },
  contSave: function (el) {
    var i = el.getAttribute('data-i'), c = { e: ($('cE').value || '🥤').trim(), n: ($('cN').value || t('כלי')).trim(), v: F._contVals[F.wheelIdx('contWheel')] };
    if (i === '') S.form.conts.push(c); else S.form.conts[Number(i)] = c;
    F.closeOverlay(); F.contUI();
  },
  hOther: function (el) { var h = S.priv.find('habits', el.getAttribute('data-id')); if (h) F.otherAmount(h); },
  hFrac: function (el) { var v = Number(el.getAttribute('data-v')), vals = F._amtVals, w = $('amtWheel'); var i = nearest(vals, v); if (w) w.scrollTo({ top: i * 40, behavior: 'smooth' }); },
  hOtherSave: function (el) { var h = S.priv.find('habits', el.getAttribute('data-id')); var v = F._amtVals[F.wheelIdx('amtWheel')]; F.closeOverlay(); if (h) { F.logHabit(h, v); if (!$('celebrate').innerHTML) F.habitSheet(h); } }
});
var _chipV2 = F.A.chip;
F.A.chip = function (el) {
  _chipV2(el);
  if (S.form && S.form.kind === 'habit' && el.getAttribute('data-n') === 'unit') {
    var o = $('sheet').querySelector('[name=unitOther]'); if (o) o.classList.toggle('hide', el.getAttribute('data-v') !== '__');
    var ml = F.isMl({ unit: el.getAttribute('data-v') });
    if (ml) S.form.conts = S.form.conts.filter(function (c) { return c.v >= 20; });
    var g = (S.form.goalVals || [1])[F.wheelIdx('goalWheel')] || 1; F.goalUI(ml && g < 100 ? 2000 : g); F.contUI();
  }
};
document.addEventListener('input', function (ev) { if (ev.target.name === 'unitOther' && S.form && S.form.kind === 'habit') { F.goalUI(1); F.contUI(); } });
