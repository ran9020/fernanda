/* Fernanda · category rules: change a category once, offer to fix the same shop everywhere, and remember it for next time */
'use strict';

F.shopKey = function (desc) {
  var s = String(desc || '').toLowerCase()
    .replace(/^(merpago|mercadopago|payu|paypal|pyu|uala|epagos|sumup|sq|pvs)\s*\*\s*/i, '')
    .replace(/\((?:[^)]*)\)/g, ' ')
    .replace(/בע["״']?מ|\bltd\b|\bsrl\b|\bs\.?a\.?\b|\binc\b/g, ' ')
    .replace(/[0-9]+/g, ' ').replace(/[^a-zא-ת\s]/gi, ' ').replace(/\s+/g, ' ').trim();
  return s.split(' ').filter(function (w) { return w.length > 1; }).slice(0, 2).join(' ');
};
F.catRules = function (scope) {
  var get = function (book) { if (!book) return {}; var r = F.getSet(book, 'catRules', {}) || {}; if (typeof r === 'string') { try { r = JSON.parse(r); } catch (e) { r = {}; } } return r; };
  if (scope === 'priv') return get(S.priv); if (scope === 'shared') return get(S.shared);
  return Object.assign({}, get(S.shared), get(S.priv));
};
F.ruleCat = function (desc) { var k = F.shopKey(desc); return k ? F.catRules()[k] || '' : ''; };

/* every guess (manual form, imports) asks the rules first */
var _guessR = F.guessCat;
F.guessCat = function (txt) { return F.ruleCat(txt) || _guessR(txt); };

F.saveRule = function (scope, desc, cat) {
  var k = F.shopKey(desc), book = scope === 'shared' ? S.shared : S.priv; if (!k || !book) return Promise.resolve();
  var r = F.catRules(scope); if (r[k] === cat) return Promise.resolve();
  r[k] = cat; return F.setSet(book, 'catRules', r);
};
F.sameShop = function (desc, cat) {
  var k = F.shopKey(desc), out = []; if (!k) return out;
  if (S.priv) S.priv.live('money').forEach(function (m) { if ((m.kind || 'expense') === 'expense' && m.category !== cat && F.shopKey(m.desc) === k) out.push(['priv', m]); });
  if (S.shared) S.shared.live('expenses').forEach(function (e) { if (e.category !== cat && F.shopKey(e.desc) === k) out.push(['shared', e]); });
  return out;
};

F.catAfterSave = function (scope, row, desc, oldCat, newCat) {
  if (!desc || !newCat || newCat === oldCat) return;
  F.saveRule(scope, desc, newCat).catch(function () {});
  if (!row) return; // new expense: just remember the choice
  setTimeout(function () {
    var others = F.sameShop(desc, newCat).filter(function (x) { return x[1] !== row && x[1].id !== row.id; });
    if (!others.length || S.form) return;
    S.form = { kind: 'catAll', list: others, cat: newCat };
    var h = head('🏷️ ' + t('לשנות גם את השאר?'), false);
    h += '<p style="font-size:15px">' + esc(tf('יש עוד {n} הוצאות מ״{s}״. לשנות גם אותן ל{c}?', { n: others.length, s: F.shopKey(desc), c: F.catLabel(F.CATS, newCat) })) + '</p>';
    h += '<div class="card">' + others.slice(0, 6).map(function (x) { return '<div class="row"><div class="grow"><div class="t">' + (x[0] === 'shared' ? '☕️ ' : '🔒 ') + esc(x[1].desc) + '</div><div class="s">' + esc(x[1].date) + ' · ' + esc(F.catLabel(F.CATS, x[1].category)) + '</div></div><b class="num">' + money(num(x[1].amountILS || x[1].amount), 'ILS') + '</b></div>'; }).join('') + (others.length > 6 ? '<div class="hint">' + esc(tf('ועוד {n}', { n: others.length - 6 })) + '</div>' : '') + '</div>';
    h += '<button class="btn" data-a="catAllYes">' + esc(tf('כן, לשנות את כל {n}', { n: others.length })) + '</button><button class="btn wh" data-a="close">' + t('רק את זאת') + '</button>';
    h += '<div class="hint">' + t('מעכשיו הוצאות חדשות מהחנות הזאת יקבלו את הקטגוריה הזאת לבד.') + '</div>';
    F.sheet(h);
  }, 450);
};
F.A.catAllYes = function () {
  var f = S.form; F.close();
  var p = f.list.reduce(function (acc, x) { return acc.then(function () { return (x[0] === 'shared' ? S.shared : S.priv).update(x[0] === 'shared' ? 'expenses' : 'money', x[1], { category: f.cat }); }); }, Promise.resolve());
  F.run(p, tf('עודכנו {n} הוצאות 🏷️', { n: f.list.length })).catch(function () {});
};

var _saveMoneyR = F.saveMoney;
F.saveMoney = function () {
  var f = S.form, row = f && f.m, old = row ? row.category : '', desc = fv('desc'), picked = f && f.category, isExp = f && f.mk === 'expense';
  _saveMoneyR.apply(this, arguments);
  if (isExp && picked && !S.form) F.catAfterSave('priv', row, desc, old || (row ? '' : _guessR(desc)), picked);
};
var _saveExpR = F.saveExpense;
F.saveExpense = function () {
  var f = S.form, row = f && f.e, old = row ? row.category : '', desc = fv('desc'), picked = f && f.category;
  _saveExpR.apply(this, arguments);
  if (picked && !S.form) F.catAfterSave('shared', row, desc, old || (row ? '' : _guessR(desc)), picked);
};

/* settings: see and remove rules */
F.rulesSheet = function () {
  var rp = F.catRules('priv'), rs = F.catRules('shared');
  S.form = { kind: 'rules' };
  var rows = Object.keys(rs).map(function (k) { return ['shared', k, rs[k]]; }).concat(Object.keys(rp).map(function (k) { return ['priv', k, rp[k]]; })).sort(function (a, b) { return a[1].localeCompare(b[1]); });
  var h = head('🏷️ ' + t('כללי קטגוריות'), false);
  h += '<p style="font-size:14px">' + t('כשמשנים קטגוריה, פרננדה זוכרת את החנות. הוצאות חדשות ממנה מקבלות את הקטגוריה לבד.') + '</p>';
  h += '<div class="card">' + (rows.length ? rows.map(function (r) {
    return '<div class="row"><div class="grow"><div class="t">' + (r[0] === 'shared' ? '☕️ ' : '🔒 ') + esc(r[1]) + '</div><div class="s">' + esc(F.catLabel(F.CATS, r[2])) + '</div></div><button class="link" data-a="ruleDel" data-s="' + r[0] + '" data-k="' + esc(r[1]) + '">✕</button></div>';
  }).join('') : '<div class="empty">' + t('עוד אין כללים. הם נוצרים לבד כשמשנים קטגוריה.') + '</div>') + '</div>';
  F.sheet(h);
};
F.A.rulesSheet = function () { F.rulesSheet(); };
F.A.ruleDel = function (el) {
  var sc = el.getAttribute('data-s'), k = el.getAttribute('data-k'), r = F.catRules(sc); delete r[k];
  F.run(F.setSet(sc === 'shared' ? S.shared : S.priv, 'catRules', r)).then(function () { F.rulesSheet(); }).catch(function () {});
};
