/* Fernanda · batch 2: updating screen, duplicates, PDF, water containers + wheel pickers */
'use strict';

/* ================= "I'm updating" screen ================= */
F.showUpdating = function () {
  var el = $('updating'); if (!el || !el.classList.contains('hide')) return;
  var other = (F.others()[0] || {}).name || t('השני');
  var line = F.line('updating', { other: other }, String(Date.now())) || { he: '', es: '' };
  var first = F.lang === 'es' ? line.es : line.he, second = F.lang === 'es' ? line.he : line.es;
  el.innerHTML = '<div class="box"><div class="face">' + F.ferFace(64) + '</div><div class="h-font" style="font-size:28px;margin-top:14px">' + t('אני מתעדכנת') + '<span class="dots"><span>.</span><span>.</span><span>.</span></span></div>' +
    '<div class="gif" id="updGif"></div><p style="margin:12px 0 0;font-size:15px">' + esc(first) + '<span style="display:block;color:var(--bur);font-weight:800">' + esc(second) + '</span></p></div>';
  el.classList.remove('hide');
  F._updAt = Date.now();
  var key = (window.FERNANDA_CONFIG || {}).giphyKey;
  if (key && F.ps('gifs', true) !== false) {
    var tags = F.gifTags('upd');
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
  rows.forEach(function (r) { if (r._init === undefined) { r._init = 1; if (r.dup) r.dest = 'skip'; else if (S._impTarget === 'shared' && r.dest === 'priv' && shared) r.dest = 'shared'; } });
  var cnt = function (k) { return rows.filter(function (r) { return r.dest === k; }).length; };
  var h = head(t('ייבוא מהבנק / אשראי 📥'), t('ייבוא'));
  h += '<p style="font-size:14px">' + tf('{n} תנועות. לכל אחת בוחרים לאן: 🔒 אישי, ☕️ משותף (שילמתי, חצי־חצי), 💰 הכנסה או ⏭️ דילוג. כפולות וחיובי כרטיס מסומנים לדילוג.', { n: rows.filter(function (r) { return !r.hidden; }).length }) + '</p>';
  h += '<div class="chips"><button class="chip" data-a="bankAll" data-v="priv">🔒 ' + t('הכול אישי') + '</button>' + (shared ? '<button class="chip" data-a="bankAll" data-v="shared">☕️ ' + t('הכול משותף') + '</button>' : '') + '</div>';
  h += '<div class="card" id="bankRows">' + rows.map(function (r, i) {
    if (r.hidden) return '';
    return '<div class="row" style="flex-wrap:wrap"><div class="grow"><div class="t">' + esc(r.desc || '—') + (r.dup ? ' <button class="pill peach" data-a="impCmp" data-i="' + i + '">' + t('כבר קיים?') + ' 🔍</button>' : '') + (r.fileDup ? ' <span class="pill wh">' + t('פעמיים בקובץ') + '</span>' : '') + (r.credit ? ' <span class="pill mint">' + t('נכנס') + '</span>' : '') + (r.cardBill ? ' <span class="pill wh">💳 ' + t('חיוב כרטיס') + '</span>' : '') + '</div><div class="s">' + esc(r.date) + ' · ' + esc(F.catLabel(r.credit ? F.INCOME : F.CATS, r.category)) + '</div></div><b class="num">' + money(r.amount, r.currency) + '</b>' +
      '<div class="chips" style="width:100%;margin-top:4px">' + (r.credit ? [['inc', '💰'], ['skip', '⏭️']] : [['priv', '🔒'], ['shared', '☕️'], ['skip', '⏭️']]).filter(function (o) { return o[0] !== 'shared' || shared; }).map(function (o) { return '<button class="chip' + (r.dest === o[0] ? ' on' : '') + '" data-a="bankDest" data-i="' + i + '" data-v="' + o[0] + '" style="padding:3px 12px">' + o[1] + '</button>'; }).join('') + '</div></div>';
  }).join('') + '</div><div class="hint">' + tf('🔒 {p} · ☕️ {s} · ⏭️ {k}', { p: cnt('priv'), s: cnt('shared'), k: cnt('skip') }) + ' · 💰 ' + cnt('inc') + '</div>';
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
    rows.push({ date: date, desc: desc.slice(0, 60), amount: r2(Math.abs(a)), credit: a < 0, currency: /\$/.test(line) ? 'USD' : /€/.test(line) ? 'EUR' : 'ILS', category: a < 0 ? F.incCat(desc) : (F.guessCat(desc) || 'other'), dest: a < 0 ? 'inc' : 'priv', dup: false });
  });
  return rows;
};
/* bank / card PDFs: read the real text layer with pdf.js (exact), OCR only for scanned PDFs */
F.pdfLines = function (file) {
  var V = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/';
  return loadScript(V + 'pdf.min.js', function () { return !!window.pdfjsLib; }).then(function () {
    pdfjsLib.GlobalWorkerOptions.workerSrc = V + 'pdf.worker.min.js';
    return file.arrayBuffer();
  }).then(function (buf) { return pdfjsLib.getDocument({ data: new Uint8Array(buf) }).promise; }).then(function (doc) {
    var out = [], p = Promise.resolve();
    for (var i = 1; i <= Math.min(doc.numPages, 40); i++) (function (n) {
      p = p.then(function () { return doc.getPage(n); }).then(function (pg) { return pg.getTextContent(); }).then(function (tc) {
        var L = {};
        tc.items.forEach(function (it) { var s = String(it.str || '').trim(); if (!s) return; var y = Math.round(it.transform[5] / 3); (L[y] = L[y] || []).push({ s: s, x: it.transform[4] }); });
        Object.keys(L).sort(function (a, b) { return b - a; }).forEach(function (y) { out.push(L[y].sort(function (a, b) { return b.x - a.x; })); });
      });
    })(i);
    return p.then(function () { return out; });
  });
};
F.CARD_BILL = /מסטרקרד|מאסטרקארד|mastercard|ויזה|visa|ישראכרט|isracard|כאל|cal\b|לאומי קארד|מקס איט|max it|דיינרס|diners|אמריקן אקספרס|amex|כרטיס אשראי|כרטיסי אשראי/i;
F.incCat = function (d) { d = String(d || ''); return /משכורת|שכר|salary|sueldo/i.test(d) ? 'salary' : /זיכוי|החזר|ביטול|refund|reembolso/i.test(d) ? 'refund' : 'other'; };
F.dirFromBalance = function (raw) {
  // no debit/credit columns: work it out from how the balance moved (rows can be newest-first or oldest-first)
  raw.forEach(function (r, i) {
    if (r.dir || r.bal == null) return;
    var nx = raw[i + 1], pv = raw[i - 1];
    if (nx && nx.bal != null && Math.abs(Math.abs(r.bal - nx.bal) - Math.abs(r.a)) < 0.02) {
      var d1 = r.bal - nx.bal, d2 = pv && pv.bal != null ? pv.bal - r.bal : null;
      // newest-first if the previous row's balance follows from this one
      var newestFirst = d2 == null ? (r.date >= nx.date) : Math.abs(Math.abs(d2) - Math.abs(pv.a)) < 0.02;
      r.dir = newestFirst ? (d1 > 0 ? -1 : 1) : (d1 > 0 ? 1 : -1);
    } else if (pv && pv.bal != null && Math.abs(Math.abs(pv.bal - r.bal) - Math.abs(r.a)) < 0.02) {
      var dd = r.bal - pv.bal; r.dir = r.date >= pv.date ? (dd > 0 ? -1 : 1) : (dd > 0 ? 1 : -1);
    }
  });
};
F.pdfBankRows = function (lines) {
  var AMT = /^-?₪?\s?-?\d{1,3}(,\d{3})*(\.\d{1,2})?$|^-?₪?\s?-?\d+\.\d{1,2}$/, DT = /^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/;
  var toD = function (s) { var q = s.split(/[./-]/), y = +q[2]; if (y < 100) y += 2000; return (+q[1] >= 1 && +q[1] <= 12 && +q[0] >= 1 && +q[0] <= 31) ? y + '-' + pad(+q[1]) + '-' + pad(+q[0]) : ''; };
  var toN = function (s) { s = s.replace(/[₪\s,]/g, ''); var neg = /-/.test(s); var n = parseFloat(s.replace(/-/g, '')); return neg ? -n : n; };
  var xDeb = null, xCred = null, xBal = null, raw = [];
  lines.forEach(function (ln) {
    var txt = ln.map(function (i) { return i.s; }).join(' ');
    if (/חובה|חיוב|debit/i.test(txt) && /זכות|credit/i.test(txt) && !ln.some(function (i) { return DT.test(i.s); })) {
      ln.forEach(function (i) { if (/^(ב?חובה|debit)/i.test(i.s)) xDeb = i.x; if (/^(ב?זכות|credit)/i.test(i.s)) xCred = i.x; if (/^יתרה|balance/i.test(i.s)) xBal = i.x; });
      return;
    }
    var di = -1; ln.forEach(function (i, k) { if (di < 0 && DT.test(i.s)) di = k; }); if (di < 0) return;
    var date = toD(ln[di].s); if (!date) return;
    var nums = [], words = [];
    ln.forEach(function (i, k) { if (k === di || DT.test(i.s)) return; if (AMT.test(i.s)) nums.push(i); else if (!/^#+$|^\d$/.test(i.s)) words.push(i.s); });
    if (!nums.length) return;
    var bal = null, amt = nums[0];
    if (nums.length >= 2) {
      if (xBal != null) { nums.sort(function (a, b) { return Math.abs(a.x - xBal) - Math.abs(b.x - xBal); }); bal = nums[0]; amt = nums[1]; }
      else { bal = nums[nums.length - 1]; amt = nums[0]; }
    }
    var a = toN(amt.s); if (!isFinite(a) || !a) return;
    var dir = 0;   // +1 money out, -1 money in
    if (xDeb != null && xCred != null) dir = Math.abs(amt.x - xDeb) <= Math.abs(amt.x - xCred) ? 1 : -1;
    raw.push({ date: date, desc: words.join(' ').replace(/\s+/g, ' ').trim().slice(0, 60), a: a, bal: bal ? toN(bal.s) : null, dir: dir, hasBal: !!bal });
  });
  F.dirFromBalance(raw);
  return raw.map(function (r) {
    var out = r.dir ? r.dir > 0 : r.a > 0, cardBill = F.CARD_BILL.test(r.desc);
    return { date: r.date, desc: r.desc, amount: r2(Math.abs(r.a)), credit: !out, currency: 'ILS', category: out ? (F.guessCat(r.desc) || 'other') : F.incCat(r.desc), dest: cardBill ? 'skip' : out ? 'priv' : 'inc', dup: false, cardBill: cardBill, method: F.methodGuess(r.desc, false) };
  });
};
/* card statements with currency columns (e.g. Argentine VISA: PESOS / DÓLARES), several cardholders, installments */
F.numIntl = function (s) {
  s = String(s || '').replace(/[^\d.,-]/g, ''); if (!s) return NaN;
  var neg = s.indexOf('-') >= 0; s = s.replace(/-/g, '');
  var lc = s.lastIndexOf(','), ld = s.lastIndexOf('.');
  if (lc > ld) s = s.replace(/\./g, '').replace(',', '.');      // 1.234,56 or 12,41
  else s = s.replace(/,/g, '');                                   // 1,234.56
  var n = parseFloat(s); return neg ? -n : n;
};
F.pdfCardRows = function (lines) {
  var CUR = { 'PESOS': 'ARS', 'DÓLARES': 'USD', 'DOLARES': 'USD', 'U$S': 'USD', 'USD': 'USD', 'ILS': 'ILS', '₪': 'ILS', 'ש"ח': 'ILS', 'EUR': 'EUR', 'EUROS': 'EUR' };
  var DT = /^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/, MONEY = /^-?\d{1,3}([.,]\d{3})*[.,]\d{2}$|^-?\d+[.,]\d{2}$/, CUOTA = /^\d{1,2}\/\d{1,2}$/;
  var cols = null, rows = [], pending = [], holders = [];
  var toD = function (s) { var q = s.split(/[./-]/), y = +q[2]; if (y < 100) y += 2000; return (+q[1] >= 1 && +q[1] <= 12 && +q[0] >= 1 && +q[0] <= 31) ? y + '-' + pad(+q[1]) + '-' + pad(+q[0]) : ''; };
  lines.forEach(function (ln) {
    var hc = ln.filter(function (i) { return CUR[i.s.toUpperCase()]; });
    if (hc.length && !ln.some(function (i) { return DT.test(i.s) || MONEY.test(i.s); })) { cols = hc.map(function (i) { return { x: i.x, cur: CUR[i.s.toUpperCase()] }; }); return; }
    var txt = ln.map(function (i) { return i.s; }).join(' ');
    var tot = /[Tt]otal (?:[Cc]onsumos|CONSUMOS) de ([A-ZÁÉÍÓÚÑ' ]{3,})/.exec(txt) || /סה"?כ (?:עסקאות|חיובים) (?:של|ל)?\s*(.+)/.exec(txt);
    if (tot) { var who = tot[1].trim(); holders.push(who); pending.forEach(function (r) { r.holder = who; }); pending = []; return; }
    if (!cols) return;
    var di = -1; ln.forEach(function (i, k) { if (di < 0 && DT.test(i.s)) di = k; }); if (di < 0) return;
    var date = toD(ln[di].s); if (!date) return;
    var colAmt = null, orig = null, cuota = '', words = [];
    ln.forEach(function (i, k) {
      if (k === di) return;
      if (MONEY.test(i.s)) {
        var near = cols.map(function (c) { return { c: c, d: Math.abs(c.x - i.x) }; }).sort(function (a, b) { return a.d - b.d; })[0];
        if (near.d < 45 && !colAmt) colAmt = { v: F.numIntl(i.s), cur: near.c.cur };
        else { var code = ln.filter(function (j) { return /^(ILS|USD|EUR|ARS|GBP)$/.test(j.s); }).sort(function (a, b) { return Math.abs(a.x - i.x) - Math.abs(b.x - i.x); })[0]; if (code) orig = { v: F.numIntl(i.s), cur: code.s }; }
        return;
      }
      if (CUOTA.test(i.s)) { cuota = i.s; return; }
      if (/^(\*|[A-Z]|P?\s?\$|ILS|USD|EUR|ARS|GBP|\d{4,})$/.test(i.s)) return;
      words.push(i.s);
    });
    if (!colAmt && !orig) return;
    var desc = words.join(' ').replace(/\s+/g, ' ').trim();
    if (/^saldo anterior/i.test(desc)) return;
    var a = orig || colAmt, r = { date: date, desc: desc.slice(0, 60), a: a.v, currency: a.cur, cuota: cuota, holder: '', pay: /^su pago|^pago\b|תשלום (?:לכרטיס|חודשי)/i.test(desc) };
    rows.push(r); pending.push(r);
  });
  if (!rows.length) return [];
  // installments are charged with this statement: use the statement's last purchase date
  var last = rows.filter(function (r) { return !r.cuota; }).map(function (r) { return r.date; }).sort().pop() || '';
  return rows.map(function (r) {
    var out = r.a > 0, inst = /^(\d+)\/(\d+)$/.exec(r.cuota), desc = r.desc + (inst ? ' (' + +inst[1] + '/' + +inst[2] + ')' : '');
    return { date: inst && last ? last : r.date, desc: desc, amount: r2(Math.abs(r.a)), credit: !out, currency: r.currency, category: out ? (F.guessCat(desc) || 'other') : F.incCat(desc), holder: r.holder, dest: r.pay ? 'skip' : out ? 'priv' : 'inc', dup: false, cardBill: r.pay, method: 'card' };
  });
};
var _ibf = F.importBankFile;
F.importBankFile = function (file) {
  if (!/pdf/i.test(file.type || '') && !/\.pdf$/i.test(file.name || '')) return _ibf(file);
  F.toast(t('קוראת את ה-PDF…'), 8000);
  var fail = function () { F.toast(t('לא הצלחתי לקרוא את ה-PDF. עדיף להוריד CSV או אקסל מהבנק.'), 6000); };
  var show = function (rows, ocr) {
    if (!rows.length) { F.toast(t('לא הצלחתי לקרוא תנועות מה-PDF. עדיף להוריד CSV או אקסל מהבנק.'), 6000); return; }
    S.form = { kind: 'bankImport', rows: rows };
    F.bankSheet();
    if (ocr) F.toast(t('קראתי מה-PDF. כדאי לעבור על הסכומים, ב-PDF זה פחות מדויק.'), 5000); else { var te = $('toast'); if (te) te.classList.add('hide'); }
  };
  var viaOcr = function () { return F.driveOcr(file).then(function (txt) { show(F.pdfStatementRows(txt), true); }); };
  F.pdfLines(file).then(function (lines) {
    var rows = F.pdfCardRows(lines);
    if (!rows.length) rows = F.pdfBankRows(lines);
    if (rows.length) return show(rows, false);
    var chars = lines.reduce(function (n, l) { return n + l.length; }, 0);
    // the PDF has real text but we couldn't make rows out of it: OCR would only guess, so say so honestly
    if (chars > 300) { F.toast(t('את ה-PDF הזה לא הצלחתי לקרוא כמו שצריך. עדיף לייצא אקסל מהאתר או מהאפליקציה של הבנק/כרטיס (למשל בכאל: פירוט עסקאות ← ייצוא לאקסל).'), 8000); return; }
    return viaOcr();
  }).catch(function () { return viaOcr(); }).catch(fail);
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
F.HUNITS = [['מ״ל', 'ליטרים (מ״ל)'], ['כוסות', 'כוסות'], ['פעמים', 'פעמים'], ['דקות', 'דקות'], ['צעדים', 'צעדים']];
F.goalScale = function (unit) {
  if (F.isMl({ unit: unit })) return { vals: range(500, 5000, 100), label: function (v) { return (v / 1000).toFixed(1) + ' ' + t('ל׳'); } };
  if (unit === 'צעדים') return { vals: range(1000, 30000, 500), label: function (v) { return v.toLocaleString('en-US'); } };
  if (unit === 'דקות') return { vals: range(5, 240, 5), label: function (v) { return v + ' ' + t('דק׳'); } };
  return { vals: range(1, 30, 1), label: function (v) { return String(v); } };
};
F.habitForm = function (h) {
  var src = h || { emoji: '⭐', goal: 1, step: 1, fav: true, color: '#A9E2D0', unit: 'פעמים' };
  var unit = src.unit || 'פעמים';
  var known = F.HUNITS.some(function (u) { return u[0] === unit; }) || F.isMl(src);
  var conts = (src.quick || []).map(function (q) { return { e: q.e || String(q.l || '').split(' ')[0] || '🥤', n: q.n || String(q.l || '').replace(/^\S+\s*/, '').replace(/^\+[\d.]+\s*/, '') || t('כלי'), v: num(q.v), p: q.p || '' }; }).filter(function (c) { return c.v > 0; });
  S.form = { kind: 'habit', h: h, fav: src.fav ? '1' : '', color: src.color || '#A9E2D0', unit: F.isMl(src) ? 'מ״ל' : unit, conts: conts };
  var html = head(h ? t('עריכת הרגל') : t('הרגל חדש'));
  html += '<div class="grid2" style="grid-template-columns:70px 1fr;margin-top:12px"><input name="emoji" value="' + esc(src.emoji || '') + '" style="text-align:center;font-size:22px"><input name="name" value="' + esc(src.name || '') + '" placeholder="' + t('שם (מים, ויטמין, צעדים…)') + '"></div>';
  html += '<div class="lbl">' + t('יחידה') + '</div>' + chips('unit', F.HUNITS.map(function (u) { return [u[0], (u[0] === 'מ״ל' ? '💧 ' : '') + t(u[1])]; }).concat([['__', t('אחר')]]), known ? S.form.unit : '__');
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
  var quick = f.conts.map(function (c) { var q = { e: c.e, n: c.n, l: c.e + ' ' + c.n, v: c.v }; if (c.p) q.p = c.p; return q; });
  var o = { name: name, emoji: fv('emoji') || '⭐', goal: goal, unit: unit, step: quick[0] ? quick[0].v : 1, fav: !!f.fav, color: f.color, quick: quick };
  F.close();
  F.run(f.h ? S.priv.update('habits', f.h, o) : S.priv.append('habits', Object.assign({ id: uid(), order: F.habits().length + 1 }, o))).catch(function () {});
};
F.habitSheet = function (h) {
  var v = F.hval(h.id), g = num(h.goal) || 1, pct = Math.min(1, v / g), R = 64, C = 2 * Math.PI * R, unit = F.hunit(h), ml = F.isMl(h), col = esc(h.color || '#66C4A9');
  var html = head(esc(h.emoji) + ' ' + esc(t(h.name)), t('עריכה')).replace('data-a="save"', 'data-a="habitEdit" data-id="' + esc(h.id) + '"');
  // ring: one big number, the goal underneath
  html += '<div class="ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="#F3E6D8" stroke-width="14"/><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="' + col + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pct)) + '"/></svg><div class="c"><div><div class="hv num">' + esc(F.hnum(h, v)) + '</div><div class="hg">' + tf('מתוך {g} {u}', { g: F.hnum(h, g), u: esc(unit) }) + '</div></div></div></div>';
  html += '<div class="hstat">' + (v >= g ? '✓ ' + t('הגעת ליעד היום') : tf('עוד {n} {u} ליעד', { n: F.hnum(h, g - v), u: esc(unit) })) + '</div>';
  // what to add: big tiles
  var conts = (h.quick || []).filter(function (q) { return num(q.v) > 0 && (q.e || q.n); });
  if (!conts.length) conts = [{ e: h.emoji || '➕', n: '', v: num(h.step) || 1 }];
  html += '<div class="htiles">' + conts.map(function (q) {
    var amt = ml ? q.v + ' ' + t('מ״ל') : '+' + F.hnum(h, q.v) + ' ' + unit;
    return '<button class="htile" data-a="hAdd" data-id="' + esc(h.id) + '" data-v="' + num(q.v) + '"><span class="e">' + esc(q.e || '➕') + '</span>' + (q.n ? '<b>' + esc(q.n) + '</b>' : '') + '<span class="a num">' + esc(amt) + '</span></button>';
  }).join('') + '</div>';
  var last = (S._lastAdd || {})[h.id];
  html += '<div class="hlinks"><button data-a="hOther" data-id="' + esc(h.id) + '">✏️ ' + t('כמות אחרת') + '</button>' + (last && v > 0 ? '<button data-a="hAdd" data-id="' + esc(h.id) + '" data-v="' + (-last) + '">↩️ ' + tf('לבטל {n}', { n: ml ? last + ' ' + t('מ״ל') : F.hnum(h, last) }) + '</button>' : '') + '</div>';
  if (!(h.quick || []).some(function (q) { return q.e || q.n; }) && (ml || /ליטר|liter|litro/i.test(unit))) html += '<button class="hint hlinkbtn" data-a="habitEdit" data-id="' + esc(h.id) + '">💡 ' + t('אפשר להגדיר כלים (כוס, בקבוק) בעריכה') + '</button>';
  // the week: small bars
  var td = todayStr(), days = [], sum = 0;
  for (var i = 6; i >= 0; i--) { var d = addDays(td, -i), dv = F.hval(h.id, d); sum += dv; days.push([d, dv]); }
  var dn = F.lang === 'es' ? ['D', 'L', 'M', 'X', 'J', 'V', 'S'] : ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
  html += '<div class="wbars">' + days.map(function (x) { var wd = new Date(x[0] + 'T12:00:00').getDay(), hp = Math.max(4, Math.min(1, x[1] / g) * 56); return '<div' + (x[0] === td ? ' class="today"' : '') + '><i style="height:' + hp + 'px;background:' + (x[1] >= g ? col : x[1] > 0 ? '#9ED7E6' : '#EADBCB') + '"></i><span>' + dn[wd] + '</span></div>'; }).join('') + '</div>';
  html += '<div class="hint" style="text-align:center;margin-top:6px">' + tf('ממוצע {a} {u} ביום', { a: F.hnum(h, sum / 7), u: esc(unit) }) + (F.streak(h) ? ' · 🔥 ' + tf('{n} ימים ברצף', { n: F.streak(h) }) : '') + '</div>';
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

var _bankAll = F.A.bankAll;
F.A.bankAll = function (el) { var v = el.getAttribute('data-v'); S.form.rows.forEach(function (r) { if (!r.credit && !r.dup && !r.hidden && !r.cardBill) r.dest = v; }); F.bankSheet(); };

/* ================= GIF keywords (settings) ================= */
F.GIF_DEF = { upd: ['loading', 'waiting', 'coffee', 'thinking', 'typing cat', 'confused'], win: [] };
F.GIF_SUGG = ['cat', 'dog', 'capybara', 'otter', 'dance', 'coffee', 'mate', 'tango', 'argentina', 'israel', 'office', 'cartoon', 'baby', 'party', 'oops', 'facepalm', 'thumbs up', 'cute'];
F.gifTags = function (kind) {
  var v = F.ps('gifTags', {}) || {}, a = String(v[kind] || '').split(/[,،\n]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  return a.length ? a : F.GIF_DEF[kind];
};
var _celeb2 = F.celebrate;
F.celebrate = function (emoji, title, line) {
  var own = F.gifTags('win');
  if (!own.length) return _celeb2(emoji, title, line);
  // same as before, but with the user's own keywords
  var key = (window.FERNANDA_CONFIG || {}).giphyKey, on = F.ps('gifs', true) !== false;
  var savedKey = window.FERNANDA_CONFIG.giphyKey; window.FERNANDA_CONFIG.giphyKey = '';
  try { _celeb2(emoji, title, line); } finally { window.FERNANDA_CONFIG.giphyKey = savedKey; }
  if (!key || !on) return;
  F.gifFetch(own[Math.floor(Math.random() * own.length)]).then(function (u) {
    var box = document.querySelector('#celebrate .box'), big = box && box.querySelector('.big-e'); if (!u || !big) return;
    big.outerHTML = '<div><img src="' + esc(u) + '" alt="" style="max-width:100%;max-height:200px;border-radius:18px;border:2.5px solid var(--ink)"><div style="font-size:10px;color:var(--muted);margin-top:2px">Powered by GIPHY</div></div>';
  });
};
F.gifFetch = function (tag) {
  var key = (window.FERNANDA_CONFIG || {}).giphyKey; if (!key) return Promise.resolve('');
  return fetch('https://api.giphy.com/v1/gifs/random?api_key=' + encodeURIComponent(key) + '&tag=' + encodeURIComponent(tag) + '&rating=g').then(function (r) { return r.json(); })
    .then(function (j) { return (j && j.data && j.data.images && (j.data.images.fixed_height || j.data.images.downsized || {}).url) || ''; }).catch(function () { return ''; });
};
F.gifSheet = function () {
  var v = F.ps('gifTags', {}) || {}, on = F.ps('gifs', true) !== false;
  S.form = { kind: 'gifSet', field: 'upd' };
  var h = head(t('GIFs 🎬'));
  h += '<div class="row"><span class="grow">' + t('להציג GIFs') + '</span><button class="toggle' + (on ? ' on' : '') + '" data-a="gifToggle"></button></div>';
  h += '<div class="lbl">⏳ ' + t('במסך "אני מתעדכנת"') + '</div><textarea name="upd" rows="2" placeholder="' + esc(F.GIF_DEF.upd.join(', ')) + '">' + esc(v.upd || '') + '</textarea>';
  h += '<div class="lbl">🎉 ' + t('ברגעי הצלחה') + '</div><textarea name="win" rows="2" placeholder="' + esc(t('ריק = לפי הרגע (חגיגה, קניות…)')) + '">' + esc(v.win || '') + '</textarea>';
  h += '<div class="hint">' + t('מילים באנגלית עובדות הכי טוב. מפרידים בפסיק, וכל פעם נבחרת אחת באקראי.') + '</div>';
  h += '<div class="lbl">' + t('רעיונות (לחיצה מוסיפה לשדה שבחרת)') + '</div><div class="chips"><button class="chip on" data-a="gifField" data-v="upd">' + t('מתעדכנת') + '</button><button class="chip" data-a="gifField" data-v="win">' + t('הצלחה') + '</button></div><div class="chips">' + F.GIF_SUGG.map(function (w) { return '<button class="chip" data-a="gifAdd" data-v="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') + '</div>';
  h += '<button class="btn wh" data-a="gifTry" style="margin-top:12px">🎲 ' + t('לנסות') + '</button><div id="gifPrev" style="text-align:center"></div>';
  F.sheet(head(t('GIFs 🎬'), t('שמירה')) + h.slice(head(t('GIFs 🎬')).length));
};
Object.assign(F.A, {
  gifSheet: function () { F.gifSheet(); },
  gifField: function (el) { S.form.field = el.getAttribute('data-v'); [].forEach.call(document.querySelectorAll('[data-a=gifField]'), function (b) { b.classList.toggle('on', b === el); }); },
  gifAdd: function (el) { var ta = document.querySelector('#sheet [name=' + S.form.field + ']'); if (!ta) return; var w = el.getAttribute('data-v'), cur = ta.value.trim(); ta.value = cur ? cur.replace(/[,\s]+$/, '') + ', ' + w : w; },
  gifTry: function () {
    var ta = document.querySelector('#sheet [name=' + S.form.field + ']'), list = String(ta && ta.value || '').split(/[,\n]+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!list.length) list = S.form.field === 'upd' ? F.GIF_DEF.upd : ['celebration'];
    var tag = list[Math.floor(Math.random() * list.length)], box = $('gifPrev'); box.innerHTML = '<div class="muted" style="margin-top:8px">' + esc(tag) + '…</div>';
    F.gifFetch(tag).then(function (u) { box.innerHTML = u ? '<img src="' + esc(u) + '" alt="" style="max-width:100%;max-height:200px;border-radius:18px;border:2.5px solid var(--ink);margin-top:8px"><div style="font-size:10px;color:var(--muted)">' + esc(tag) + ' · Powered by GIPHY</div>' : '<div class="muted" style="margin-top:8px">' + t('לא נמצא GIF למילה הזאת') + '</div>'; });
  }
});
var _saveGif = F.A.save;
F.A.save = function () {
  if (S.form && S.form.kind === 'gifSet') {
    var val = { upd: fv('upd').trim(), win: fv('win').trim() };
    F.close(); F.run(setSet(S.priv, 'gifTags', val), t('נשמר 🎬')).catch(function () {});
    return;
  }
  return _saveGif.apply(this, arguments);
};

/* ================= payment method (credit card, cash, transfer, check…) ================= */
F.METHODS = [['card', '💳', 'אשראי'], ['cash', '💵', 'מזומן'], ['transfer', '🏦', 'העברה בנקאית'], ['app', '📱', 'bit / פייבוקס'], ['check', '🧾', 'צ׳ק'], ['standing', '🔁', 'הוראת קבע']];
F.myMethods = function () { var c = F.ps('methods', []) || []; return F.METHODS.map(function (m) { return [m[0], m[1] + ' ' + t(m[2])]; }).concat(c.map(function (x) { return [x, x]; })); };
F.methodLabel = function (v) { if (!v) return ''; var d = F.METHODS.filter(function (m) { return m[0] === v; })[0]; return d ? d[1] + ' ' + t(d[2]) : v; };
F.methodTag = function (v) { var l = F.methodLabel(v); return l ? ' · ' + esc(l) : ''; };
F.methodHtml = function (val) {
  var opts = F.myMethods(); if (val && !opts.some(function (o) { return o[0] === val; })) opts.push([val, val]);
  return '<div class="lbl">' + t('איך שולם? (לא חובה)') + '</div><div id="methodBox">' + chips('method', opts, val) .replace('</div>', '<button type="button" class="chip" data-a="methodNew" style="border-style:dashed">＋ ' + t('אחר') + '</button></div>') + '</div>';
};
F.methodGuess = function (desc, isCard) {
  var d = String(desc || '');
  if (/צ'?ק|צ׳ק|שיק|cheque|check\b|cheque/i.test(d)) return 'check';
  if (/\bbit\b|ביט|פייבוקס|paybox|pepper pay|mercado ?pago|merpago/i.test(d)) return isCard ? 'card' : 'app';
  if (/מזומן|כספומט|בנקט|atm|cash|efectivo/i.test(d)) return 'cash';
  if (/הוראת קבע|הו"ק|הו״ק|דירקט|standing/i.test(d)) return 'standing';
  if (/העב|העברה|transfer|transferencia/i.test(d)) return 'transfer';
  return isCard ? 'card' : '';
};
var _chipM = F.A.chip;
F.A.chip = function (el) {
  if (el.getAttribute('data-n') === 'method' && el.classList.contains('on')) { el.classList.remove('on'); S.form.method = ''; return; }   // tap again = none
  _chipM(el);
};
F.A.methodNew = function () {
  var name = prompt(t('שם אמצעי התשלום (למשל: 💳 ויזה של מרטין)'));
  name = String(name || '').trim(); if (!name) return;
  var c = (F.ps('methods', []) || []).slice(); if (c.indexOf(name) < 0) c.push(name);
  S.form.method = name;
  setSet(S.priv, 'methods', c).then(function () { var b = $('methodBox'); if (b) b.outerHTML = F.methodHtml(name).replace(/^<div class="lbl">[^<]*<\/div>/, ''); }).catch(F.handleErr);
};
F.methodsSheet = function () {
  var c = F.ps('methods', []) || [];
  var h = head(t('אמצעי תשלום 💳'), false) + '<div class="card">' + F.METHODS.map(function (m) { return '<div class="row"><span class="grow">' + m[1] + ' ' + t(m[2]) + '</span><span class="muted" style="font-size:12px">' + t('קבוע') + '</span></div>'; }).join('') +
    c.map(function (x, i) { return '<div class="row"><span class="grow">' + esc(x) + '</span><button class="chip" data-a="methodDel" data-i="' + i + '">✕</button></div>'; }).join('') +
    '<button class="row" style="width:100%" data-a="methodNew2"><span class="grow" style="text-align:start;font-weight:800">＋ ' + t('הוספה') + '</span></button></div><div class="hint">' + t('למשל כרטיס ספציפי: "💳 ויזה של מרטין", "💳 דיינרס".') + '</div>';
  F.sheet(h);
};
F.A.methodsSheet = function () { F.methodsSheet(); };
F.A.methodDel = function (el) { var c = (F.ps('methods', []) || []).slice(); c.splice(Number(el.getAttribute('data-i')), 1); setSet(S.priv, 'methods', c).then(F.methodsSheet).catch(F.handleErr); };
F.A.methodNew2 = function () { var name = String(prompt(t('שם אמצעי התשלום (למשל: 💳 ויזה של מרטין)')) || '').trim(); if (!name) return; var c = (F.ps('methods', []) || []).slice(); if (c.indexOf(name) < 0) c.push(name); setSet(S.priv, 'methods', c).then(F.methodsSheet).catch(F.handleErr); };

/* remember the last amount added, so "undo" removes exactly that */
var _hAdd = F.A.hAdd;
F.A.hAdd = function (el) { var id = el.getAttribute('data-id'), v = Number(el.getAttribute('data-v')); S._lastAdd = S._lastAdd || {}; if (v > 0) S._lastAdd[id] = v; else delete S._lastAdd[id]; _hAdd(el); };

/* ================= Google Calendar: today's meetings on the home screen + new meeting ================= */
var CAL = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
F.calOk = function () { return /calendar/.test(String(F.auth().scopes || '')) && S.calErr !== 'api'; };
F.calLoad = function () {
  if (!/calendar/.test(String(F.auth().scopes || ''))) { S.cal = null; return Promise.resolve(); }
  var from = new Date(todayStr() + 'T00:00:00'), to = new Date(from.getTime() + 8 * 864e5);
  return F.gfetch(CAL + '?singleEvents=true&orderBy=startTime&maxResults=60&timeMin=' + encodeURIComponent(from.toISOString()) + '&timeMax=' + encodeURIComponent(to.toISOString()))
    .then(function (j) { S.cal = (j.items || []).filter(function (e) { return e.status !== 'cancelled'; }); S.calErr = ''; if (F.writeStatus) F.writeStatus(); }, function (e) { if (e && e.auth) throw e; S.calErr = e && e.status === 403 ? 'api' : 'err'; S.cal = null; });
};
F.calItem = function (e) {
  var st = e.start || {}, en = e.end || {}, allDay = !!st.date && !st.dateTime;
  var d = allDay ? st.date : ymd(new Date(st.dateTime)), hm = function (x) { var z = new Date(x); return pad(z.getHours()) + ':' + pad(z.getMinutes()); };
  return { kind: 'cal', id: e.id, title: e.summary || t('(בלי כותרת)'), due: d, time: allDay ? '' : hm(st.dateTime), end: allDay ? '' : hm(en.dateTime), loc: e.location || '', link: e.htmlLink || '', meet: e.hangoutLink || '', mine: !e.organizer || e.organizer.self, raw: e };
};
F.calDay = function (d) { return (S.cal || []).map(F.calItem).filter(function (x) { return x.due === d; }); };
F.calHomeExtra = function () {
  if (!/calendar/.test(String(F.auth().scopes || ''))) return '<button class="row calconnect" data-a="calConnect">📅 ' + t('לחבר את היומן של גוגל') + '<span class="muted">›</span></button>';
  if (S.calErr === 'api') return '<div class="hint">⚠️ ' + t('צריך להפעיל את Google Calendar API בפרויקט בגוגל קלאוד, ואז לרענן.') + '</div>';
  var td = todayStr(), up = (S.cal || []).map(F.calItem).filter(function (x) { return x.due > td; }).slice(0, 4);
  if (!up.length) return '';
  return '<div class="calup"><div class="lbl" style="margin-top:4px">📅 ' + t('בימים הקרובים') + '</div>' + up.map(function (x) {
    return '<button class="row" data-a="calOpen" data-id="' + esc(x.id) + '"><span class="calday">' + esc(F.dueLabel(x.due) || x.due) + '</span><span class="grow">' + esc(x.title) + '</span><span class="muted num">' + esc(x.time || t('כל היום')) + '</span></button>';
  }).join('') + '</div>';
};
var _syncC = F.sync;
F.sync = function (quiet) {
  return _syncC(quiet).then(function (r) { return F.calLoad().then(function () { if (S.view === 'today' && F.render) F.render(); return r; }); });
};
F.calOpen = function (id) {
  var e = (S.cal || []).filter(function (x) { return x.id === id; })[0]; if (!e) return;
  var x = F.calItem(e);
  var h = head('📅 ' + esc(x.title), false);
  h += '<div class="card"><div class="row"><span class="grow">🗓️ ' + esc(F.dueLabel(x.due) || x.due) + ' · ' + esc(x.time ? x.time + (x.end ? '–' + x.end : '') : t('כל היום')) + '</span></div>' +
    (x.loc ? '<div class="row"><span class="grow">📍 ' + esc(x.loc) + '</span></div>' : '') +
    ((e.attendees || []).length ? '<div class="row"><span class="grow">👥 ' + esc(e.attendees.map(function (a) { return a.displayName || a.email; }).join(', ')) + '</span></div>' : '') +
    (e.description ? '<div class="row"><span class="grow" style="white-space:pre-wrap;font-size:14px">' + esc(String(e.description).slice(0, 400)) + '</span></div>' : '') + '</div>';
  if (x.meet) h += '<a class="btn wh" target="_blank" rel="noopener" href="' + esc(x.meet) + '">🎥 ' + t('להצטרף לשיחה') + '</a>';
  if (x.link) h += '<a class="btn wh" target="_blank" rel="noopener" href="' + esc(x.link) + '">↗ ' + t('לפתוח ב-Google Calendar') + '</a>';
  if (x.mine) h += '<button class="btn wh" data-a="calDel" data-id="' + esc(x.id) + '" style="color:var(--bur)">🗑️ ' + t('למחוק מהיומן') + '</button>';
  F.sheet(h);
};
F.calForm = function () {
  if (!/calendar/.test(String(F.auth().scopes || ''))) { F.calConnect(); return; }
  var other = F.others()[0];
  S.form = { kind: 'calForm', dur: '60', inv: '' };
  var h = head(t('פגישה 📅'));
  h += '<input class="field" name="title" placeholder="' + t('מה? (למשל: קפה עם נועה)') + '">';
  h += '<div class="grid2"><label class="lbl" style="display:block">' + t('תאריך') + '<input type="date" name="date" value="' + todayStr() + '"></label><label class="lbl" style="display:block">' + t('שעה') + '<input type="time" name="time" value="' + pad(Math.min(23, new Date().getHours() + 1)) + ':00"></label></div>';
  h += '<div class="lbl">' + t('כמה זמן?') + '</div>' + chips('dur', [['30', '30 ' + t('דק׳')], ['60', t('שעה')], ['90', t('שעה וחצי')], ['120', t('שעתיים')], ['day', t('כל היום')]], '60');
  h += '<input class="field" name="loc" placeholder="📍 ' + t('איפה? (לא חובה)') + '">';
  if (other) h += '<div class="lbl">' + t('להזמין?') + '</div>' + chips('inv', [['', t('רק אני')], [other.email, F.face(other.email, 22) + ' ' + esc(other.name)]], '');
  h += '<div class="hint">' + t('נכנס ליומן הגוגל שלך. מי שמוזמן מקבל הזמנה ביומן שלו.') + '</div>';
  F.sheet(h, function (el) { setTimeout(function () { var i = el.querySelector('[name=title]'); if (i) i.focus(); }, 250); });
};
F.calSave = function () {
  var f = S.form, title = fv('title'); if (!title) { F.toast(t('צריך כותרת')); return; }
  var date = fv('date') || todayStr(), time = fv('time') || '09:00', tz = Intl.DateTimeFormat().resolvedOptions().timeZone, body;
  if (f.dur === 'day') body = { summary: title, start: { date: date }, end: { date: addDays(date, 1) } };
  else { var st = new Date(date + 'T' + time + ':00'), en = new Date(st.getTime() + Number(f.dur || 60) * 6e4); body = { summary: title, start: { dateTime: st.toISOString(), timeZone: tz }, end: { dateTime: en.toISOString(), timeZone: tz } }; }
  if (fv('loc')) body.location = fv('loc');
  if (f.inv) body.attendees = [{ email: f.inv }];
  F.close();
  F.run(F.gfetch(CAL + (f.inv ? '?sendUpdates=all' : ''), { method: 'POST', body: body }).then(function () { return F.calLoad(); }), t('נכנס ליומן 📅')).then(function () { F.render(); }).catch(function () {});
};
F.calConnect = function () { store.set('fer.permSnooze', '0'); F.close(); F.permCheck(); };
Object.assign(F.A, {
  calNew: function () { F.close(); F.calForm(); },
  calOpen: function (el) { F.calOpen(el.getAttribute('data-id')); },
  calConnect: function () { F.calConnect(); },
  calDel: function (el) {
    if (!confirm(t('למחוק את הפגישה מהיומן?'))) return;
    var id = el.getAttribute('data-id'); F.close();
    F.run(F.gfetch(CAL + '/' + encodeURIComponent(id), { method: 'DELETE' }).then(function () { return F.calLoad(); }), t('נמחק מהיומן')).then(function () { F.render(); }).catch(function () {});
  }
});
var _saveCal = F.A.save;
F.A.save = function () { if (S.form && S.form.kind === 'calForm') return F.calSave(); return _saveCal.apply(this, arguments); };

/* importing from the shared tab: Splitwise exports keep their own flow, any other bank/card file opens the regular import with ☕️ shared preselected */
var _isf = F.importSharedFile;
F.importSharedFile = function (file) {
  S._impTarget = 'shared';
  if (/pdf/i.test(file.type || '') || /\.pdf$/i.test(file.name || '')) return F.importBankFile(file);
  F.fileToMatrix(file).then(function (m) {
    var rows = m.filter(function (r) { return r && r.some(function (c) { return String(c).trim(); }); });
    var h = (rows[0] || []).map(function (x) { return String(x).trim(); });
    var sw = h.some(function (x) { return /^(fecha|date)$/i.test(x); }) && h.some(function (x) { return /^(coste|costo|cost)$/i.test(x); }) && h.some(function (x) { return /^(moneda|currency)$/i.test(x); });
    if (sw) return _isf(file);
    F.importBankFile(file);
  }).catch(F.handleErr);
};
document.addEventListener('change', function (ev) { if (ev.target.id === 'bankFile') S._impTarget = 'priv'; }, true);


/* ================= worker URL from inside the app (no GitHub edit needed) ================= */
F.workerSetup = function () {
  S.form = { kind: 'workerSet' };
  var h = head(t('חיבור ל-Apps Script ⚙️'), t('שמירה'));
  h += '<p style="font-size:14px">' + t('ווידג׳טים, קיצורי דרך ובדיקת פוש צריכים את הכתובת של ה-Apps Script שהתקנת. מדביקים אותה פעם אחת, והיא נשמרת לשניכם.') + '</p>';
  h += '<div class="card" style="font-size:13.5px;direction:ltr;text-align:left">Apps Script → Deploy → Manage deployments → Web app → <b>URL</b> (…/exec)</div>';
  h += '<input name="wurl" class="ltr" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(F.workerUrl()) + '">';
  h += '<div id="wHint" class="hint"></div>';
  F.sheet(h);
};
F.workerSave = function () {
  var u = fv('wurl').trim(), hint = $('wHint');
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(u)) { hint.textContent = '⚠️ ' + t('הכתובת צריכה להתחיל ב-https://script.google.com/macros/s/ ולהסתיים ב-/exec'); return; }
  hint.textContent = t('בודקת…');
  var save = function () { var bk = S.shared || S.priv; return setSet(bk, 'workerUrl', u); };
  fetch(u + '?act=diag&k=' + encodeURIComponent(F.widgetKey())).then(function (r) { return r.text(); }).then(function () { return save(); }, function () { return save(); })
    .then(function () { F.close(); F.toast(t('מחובר ✓')); F.writeStatus && F.writeStatus(); }).catch(F.handleErr);
};
var _saveW = F.A.save;
F.A.save = function () { if (S.form && S.form.kind === 'workerSet') return F.workerSave(); return _saveW.apply(this, arguments); };
F.A.workerSetup = function () { F.workerSetup(); };

/* ================= permissions: ask for everything up front, once ================= */
F.NEED_SCOPES = [['spreadsheets', '📊', 'גיליונות (הנתונים שלכם)'], ['drive.file', '📎', 'קבצים שהאפליקציה יוצרת'], ['tasks', '✅', 'Google Tasks'], ['calendar.events', '📅', 'היומן']];
F.missingAll = function () { var g = String(F.auth().scopes || ''); if (!g) return []; return F.NEED_SCOPES.filter(function (s) { return g.indexOf('auth/' + s[0]) < 0; }); };
F.permCheck = function () {
  var miss = F.missingAll(), push = F.pushState ? F.pushState() : 'on', pushNeed = push === 'off' || push === 'ios-home';
  if (!miss.length && !pushNeed) return;
  var snooze = Number(store.get('fer.permSnooze') || 0); if (snooze > Date.now()) return;
  if (document.querySelector('#sheet .sheet') || document.getElementById('ovl')) return;
  var h = '<div class="sheet-h"><span class="h-font">' + t('כמה אישורים, פעם אחת 🙏') + '</span></div>';
  h += '<p style="font-size:14px">' + t('כדי שהכול יעבוד, פרננדה צריכה אישור לדברים האלה:') + '</p><div class="card">';
  if (miss.length) h += miss.map(function (m) { return '<div class="row"><span>' + m[1] + '</span><span class="grow">' + t(m[2]) + '</span><span class="pill peach">' + t('חסר') + '</span></div>'; }).join('');
  if (pushNeed) h += '<div class="row"><span>🔔</span><span class="grow">' + t('התראות') + (push === 'ios-home' ? '<div class="s">' + t('באייפון: קודם להוסיף למסך הבית ולפתוח משם') + '</div>' : '') + '</span><span class="pill peach">' + t('כבוי') + '</span></div>';
  h += '</div>';
  if (miss.length) h += '<button class="btn" data-a="permGoogle">' + t('לאשר בגוגל') + '</button>';
  if (pushNeed && push === 'off') h += '<button class="btn ' + (miss.length ? 'wh' : '') + '" data-a="pushOn">🔔 ' + t('להפעיל התראות') + '</button>';
  h += '<button class="btn wh" data-a="permLater">' + t('אחר כך') + '</button>';
  h += '<div class="hint">' + t('במסך של גוגל כדאי לסמן את כל התיבות. אפשר לבטל בכל רגע בחשבון גוגל.') + '</div>';
  F.sheet(h);
};
Object.assign(F.A, {
  permGoogle: function () { F.startLogin(false); },
  permLater: function () { store.set('fer.permSnooze', String(Date.now() + 3 * 864e5)); F.close(); }
});
var _afterP = F.afterSync;
F.afterSync = function () { _afterP.apply(this, arguments); setTimeout(F.permCheck, 1500); };

/* ================= see when the other one is busy (times only, from their own app; no calendar sharing needed) ================= */
F.myBusy = function () {
  if (F.ps('shareBusy', true) === false || !S.cal) return [];
  var titles = F.ps('shareBusyTitles', false);
  return S.cal.map(F.calItem).filter(function (x) { return (x.raw.transparency || '') !== 'transparent'; }).slice(0, 40)
    .map(function (x) { return { d: x.due, s: x.time, e: x.end, t: titles ? x.title : '' }; });
};
F.otherBusy = function (d) {
  var out = []; if (!S.shared) return out;
  F.others().forEach(function (m) {
    var row = S.shared.find('status', m.email), b = row && Array.isArray(row.busy) ? row.busy : [];
    b.filter(function (x) { return x.d === d; }).forEach(function (x) { out.push({ kind: 'busy', id: m.email + x.d + x.s, who: m.email, name: m.name, title: x.t ? x.t : t('תפוס ביומן'), time: x.s, end: x.e }); });
  });
  return out;
};
/* today strip: add the other's busy blocks (greyed) */
var _calDay0 = F.calDay;
F.calDay = function (d) { return _calDay0(d).concat(F.otherBusy(d)); };
/* upcoming list: mine + theirs, grouped by day */
F.calHomeExtra = (function (orig) {
  return function () {
    if (!/calendar/.test(String(F.auth().scopes || '')) || S.calErr === 'api') return orig();
    var td = todayStr(), items = [];
    for (var j = 1; j <= 6; j++) { var dd = addDays(td, j); _calDay0(dd).concat(F.otherBusy(dd)).sort(function (a, b) { return (a.time || '') < (b.time || '') ? -1 : 1; }).forEach(function (x) { x.due = dd; items.push(x); }); }
    items = items.slice(0, 7);
    if (!items.length) return '';
    return '<div class="calup"><div class="lbl" style="margin-top:4px">📅 ' + t('בימים הקרובים') + '</div>' + items.map(function (x) {
      var busy = x.kind === 'busy';
      return '<button class="row' + (busy ? ' busyrow' : '') + '" ' + (busy ? '' : 'data-a="calOpen" data-id="' + esc(x.id) + '"') + '><span class="calday">' + esc(F.dueLabel(x.due) || x.due) + '</span>' + (busy ? F.face(x.who, 22) : '') + '<span class="grow">' + esc(busy ? x.name + ' · ' + x.title : x.title) + '</span><span class="muted num">' + esc(x.time ? x.time + (busy && x.end ? '–' + x.end : '') : t('כל היום')) + '</span></button>';
    }).join('') + '</div>';
  };
})(F.calHomeExtra);
/* today strip: busy chips look different and open nothing */
document.addEventListener('click', function (ev) { var b = ev.target.closest && ev.target.closest('.ag[data-k="busy"]'); if (b) { ev.stopPropagation(); ev.preventDefault(); } }, true);
F.A.busyToggle = function (el) { var on = !el.classList.contains('on'); el.classList.toggle('on', on); setSet(S.priv, 'shareBusy', on).then(function () { F.writeStatus(); }).catch(F.handleErr); };
F.A.busyTitles = function (el) { var on = !el.classList.contains('on'); el.classList.toggle('on', on); setSet(S.priv, 'shareBusyTitles', on).then(function () { F.writeStatus(); }).catch(F.handleErr); };
