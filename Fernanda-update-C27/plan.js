/* Fernanda · "plan" files: one import button that can also apply a prepared batch
   (adds, fixes and deletes across the shared book and my private book).
   A plan is a .json file: { fernanda: 'plan', v: 1, title, for: email, ops: [...] }
   op = { book: 'shared'|'priv', tab: 'expenses'|'money'|'recurring', op: 'add'|'del'|'upd', row?, match?, set?, label? } */
'use strict';

F.isPlanFile = function (file) { return /\.json$/i.test(file.name || '') || /json/i.test(file.type || ''); };

F.planFind = function (book, tab, m) {
  if (!book || !m) return null;
  if (m.id) { var x = book.find(tab, m.id); return x && !x.deleted ? x : null; }
  var hits = book.live(tab).filter(function (r) {
    if (m.date && String(r.date).slice(0, 10) !== m.date) return false;
    if (m.amount != null && Math.abs(num(r.amount) - num(m.amount)) > 0.011) return false;
    if (m.desc && String(r.desc || '').indexOf(m.desc) < 0) return false;
    if (m.kind && r.kind !== m.kind) return false;
    if (m.paidBy && r.paidBy !== m.paidBy) return false;
    return true;
  });
  return hits.length === 1 ? hits[0] : null;
};

F.planCheck = function (plan) {
  var me = F.me(), mine = !plan.for || plan.for === me;
  return (plan.ops || []).map(function (o) {
    var book = o.book === 'shared' ? S.shared : S.priv, st = 'ok', row = null;
    if (o.book === 'priv' && !mine) st = 'other';
    else if (!book) st = 'nobook';
    else if (o.op === 'add') { if (o.row && o.row.id && book.find(o.tab, o.row.id)) st = 'done'; }
    else {
      row = F.planFind(book, o.tab, o.match);
      if (!row) {
        // already applied? (deleted, or the fields already match)
        var any = o.match && o.match.id ? book.find(o.tab, o.match.id) : null;
        st = any && any.deleted && o.op === 'del' ? 'done' : 'miss';
      } else if (o.op === 'upd' && Object.keys(o.set || {}).every(function (k) { return String(row[k]) === String(o.set[k]); })) st = 'done';
    }
    return { o: o, st: st, row: row };
  });
};

F.importPlanFile = function (file) {
  var rd = new FileReader();
  rd.onload = function () {
    var plan; try { plan = JSON.parse(rd.result); } catch (e) { plan = null; }
    if (!plan || plan.fernanda !== 'plan' || !Array.isArray(plan.ops)) { F.toast(t('הקובץ הזה לא נראה כמו קובץ ייבוא של פרננדה 🤔'), 5000); return; }
    S.form = { kind: 'planImport', plan: plan, items: F.planCheck(plan) };
    F.planSheet();
  };
  rd.onerror = function () { F.toast(t('לא הצלחתי לקרוא את הקובץ')); };
  rd.readAsText(file);
};

F.planSheet = function () {
  var f = S.form, plan = f.plan, items = f.items, me = F.me();
  var go = items.filter(function (x) { return x.st === 'ok'; });
  var count = function (b, op) { return go.filter(function (x) { return x.o.book === b && x.o.op === op; }).length; };
  var h = head('📦 ' + esc(plan.title || t('קובץ ייבוא')), go.length ? t('ייבוא') : false);
  if (plan.for && plan.for !== me) h += '<div class="card" style="background:var(--peach)">⚠️ ' + esc(tf('הקובץ הזה מיועד ל{w}. מה שמשותף ייכנס, את האישי שלו רק הוא יכול לייבא.', { w: F.member(plan.for).name })) + '</div>';
  if (plan.note) h += '<p style="font-size:14px">' + esc(plan.note) + '</p>';
  var line = function (emo, label, n) { return n ? '<div class="row"><div class="grow"><div class="t">' + emo + ' ' + label + '</div></div><b class="num">' + n + '</b></div>' : ''; };
  h += '<div class="card">' +
    line('☕️', t('הוצאות משותפות חדשות'), count('shared', 'add')) +
    line('🔒', t('שורות אישיות חדשות'), count('priv', 'add')) +
    line('✏️', t('תיקונים'), count('shared', 'upd') + count('priv', 'upd')) +
    line('🗑️', t('מחיקות'), count('shared', 'del') + count('priv', 'del')) + '</div>';
  var fixes = go.filter(function (x) { return x.o.op !== 'add'; });
  if (fixes.length) h += '<div class="lbl">' + t('מה משתנה') + '</div><div class="card">' + fixes.map(function (x) {
    return '<div class="row"><div class="grow"><div class="t">' + (x.o.op === 'del' ? '🗑️ ' : '✏️ ') + esc(x.o.label || x.row.desc) + '</div><div class="s">' + [esc(String(x.row.date || '').slice(0, 10)), x.row.amount ? money(num(x.row.amount), x.row.currency || 'ILS') : ''].filter(Boolean).join(' · ') + '</div></div></div>';
  }).join('') + '</div>';
  var done = items.filter(function (x) { return x.st === 'done'; }).length, miss = items.filter(function (x) { return x.st === 'miss'; }), other = items.filter(function (x) { return x.st === 'other'; }).length;
  var notes = [];
  if (done) notes.push(tf('{n} כבר בוצעו קודם, מדלגת עליהם', { n: done }));
  if (other) notes.push(tf('{n} אישיות של השני, לא אצלי', { n: other }));
  if (miss.length) notes.push(tf('{n} תיקונים לא מצאו את השורה (אולי כבר תוקנה ידנית)', { n: miss.length }));
  if (notes.length) h += '<div class="hint">' + notes.map(esc).join(' · ') + '</div>';
  if (!go.length) h += '<p style="font-size:14px">' + t('אין פה שום דבר חדש לייבא ✨') + '</p>';
  F.sheet(h);
};

F.runPlanImport = function () {
  var f = S.form, go = f.items.filter(function (x) { return x.st === 'ok'; }), me = F.me(), members = F.members();
  F.close();
  var now = new Date().toISOString();
  var shareOf = function (r) {
    if (r.shares) return r.shares;
    var ils = num(r.amountILS != null ? r.amountILS : r.amount), sh = {}, each = r2(ils / Math.max(1, members.length)), acc = 0;
    members.forEach(function (m, j) { sh[m.email] = j === members.length - 1 ? r2(ils - acc) : each; acc += each; });
    return sh;
  };
  var adds = { shared: {}, priv: {} };
  go.filter(function (x) { return x.o.op === 'add'; }).forEach(function (x) {
    var r = Object.assign({}, x.o.row);
    if (!r.id) r.id = uid() + 'p';
    if (x.o.book === 'shared' && x.o.tab === 'expenses') { r.shares = shareOf(r); r.mode = r.mode || 'equal'; r.paidBy = r.paidBy || me; r.createdBy = me; r.createdAt = now; }
    Object.keys(r).forEach(function (k) { if (r[k] === '@me') r[k] = me; });
    if (x.o.tab === 'tasks') { r.createdBy = r.createdBy || me; r.done = false; }
    else if (r.amountILS == null) r.amountILS = num(r.amount);
    (adds[x.o.book][x.o.tab] = adds[x.o.book][x.o.tab] || []).push(r);
  });
  var jobs = [];
  ['shared', 'priv'].forEach(function (b) { var book = b === 'shared' ? S.shared : S.priv; Object.keys(adds[b]).forEach(function (tab) { jobs.push(function () { return book.appendMany(tab, adds[b][tab]); }); }); });
  go.filter(function (x) { return x.o.op !== 'add'; }).forEach(function (x) {
    var book = x.o.book === 'shared' ? S.shared : S.priv;
    jobs.push(function () { return x.o.op === 'del' ? book.remove(x.o.tab, x.row) : book.update(x.o.tab, x.row, x.o.set || {}); });
  });
  var p = jobs.reduce(function (acc, fn) { return acc.then(fn); }, Promise.resolve());
  var na = go.filter(function (x) { return x.o.op === 'add'; }).length, nf = go.length - na;
  F.run(p).then(function () { F.cacheSave && F.cacheSave(); F.render(); F.toast(tf('נכנסו {a} שורות ו-{f} תיקונים 📦', { a: na, f: nf }), 5000); }).catch(function () {});
};

/* every import button also takes a plan file. Detect by content too: Safari/WhatsApp may save .json as .txt or with no type */
F.sniffPlan = function (file) {
  if (F.isPlanFile(file)) return Promise.resolve(true);
  if (/\.(xlsx|xls|numbers|pdf)$/i.test(file.name || '') || /pdf|sheet|excel/i.test(file.type || '') || file.size > 3e6) return Promise.resolve(false);
  return new Promise(function (ok) {
    var rd = new FileReader();
    rd.onload = function () { var s = String(rd.result || ''); ok(/^\s*\{/.test(s) && /"fernanda"\s*:\s*"plan"/.test(s)); };
    rd.onerror = function () { ok(false); };
    rd.readAsText(file.slice(0, 400));
  });
};
var _ibfPlan = F.importBankFile;
F.importBankFile = function (file) { return F.sniffPlan(file).then(function (yes) { return yes ? F.importPlanFile(file) : _ibfPlan(file); }); };
var _isfPlan = F.importSharedFile;
F.importSharedFile = function (file) { return F.sniffPlan(file).then(function (yes) { return yes ? F.importPlanFile(file) : _isfPlan(file); }); };
var _savePlan = F.A.save;
F.A.save = function () { if (S.form && S.form.kind === 'planImport') return F.runPlanImport(); return _savePlan.apply(this, arguments); };
