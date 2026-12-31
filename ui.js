/* Fernanda · sheets, forms, events, boot */
'use strict';

/* ---------- toast / sheet / celebrate ---------- */
var toastT;
F.toast = function (msg, ms, undo) {
  var el = $('toast'); el.innerHTML = '<span>' + esc(msg) + '</span>' + (undo ? '<button id="toastUndo">' + t('ביטול') + '</button>' : '');
  el.classList.remove('hide');
  if (undo) $('toastUndo').onclick = function () { el.classList.add('hide'); undo(); };
  clearTimeout(toastT); toastT = setTimeout(function () { el.classList.add('hide'); }, ms || 2200);
};
F.sheet = function (html, onMount) {
  /* the same window drawn again (a switch was tapped) stays in place: no second entrance, same scroll */
  var s = $('sheet'), was = s.classList.contains('hide') ? null : s.querySelector('.sheet'), hd = function () { var h = s.querySelector('.sheet-h .h-font'); return h ? h.textContent : ''; }, n0 = was ? hd() : '', y0 = was ? was.scrollTop : 0;
  s.innerHTML = '<div class="scrim" data-a="scrim"><div class="sheet" role="dialog"><div class="grab-zone"><div class="grab"></div></div>' + html + '</div></div>';
  s.classList.remove('hide'); document.body.style.overflow = 'hidden';
  if (n0 && n0 === hd()) { s.firstChild.classList.add('still'); s.querySelector('.sheet').scrollTop = y0; }
  swipeToClose(s.querySelector('.sheet'));
  if (onMount) onMount(s.querySelector('.sheet'));
  F.applyLang();
};
/* drag a sheet down to close it (from the handle, or from anywhere when scrolled to the top) */
function swipeToClose(sh) {
  var y0 = null, dy = 0, t0 = 0, fromGrab = false;
  sh.addEventListener('touchstart', function (ev) {
    fromGrab = !!ev.target.closest('.grab-zone');
    var tag = ev.target.tagName;
    if (!fromGrab && (sh.scrollTop > 0 || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT')) { y0 = null; return; }
    y0 = ev.touches[0].clientY; dy = 0; t0 = Date.now(); sh.style.transition = 'none';
  }, { passive: true });
  sh.addEventListener('touchmove', function (ev) {
    if (y0 == null) return;
    dy = ev.touches[0].clientY - y0;
    if (dy <= 0) { sh.style.transform = ''; if (!fromGrab) y0 = null; return; }
    ev.preventDefault();
    sh.style.transform = 'translateY(' + dy + 'px)';
    var sc = sh.parentNode; if (sc) sc.style.background = 'rgba(42,18,21,' + Math.max(0, .55 - dy / 900) + ')';
  }, { passive: false });
  sh.addEventListener('touchend', function () {
    if (y0 == null) return; y0 = null;
    var fast = dy > 40 && dy / Math.max(1, Date.now() - t0) > 0.6;
    sh.style.transition = 'transform .18s ease-out';
    if (dy > 110 || fast) { sh.style.transform = 'translateY(100%)'; setTimeout(F.close, 170); }
    else { sh.style.transform = ''; var sc = sh.parentNode; if (sc) sc.style.background = ''; }
  });
}
F.close = function () { var s = $('sheet'); s.classList.add('hide'); s.innerHTML = ''; document.body.style.overflow = ''; S.form = null; };
function head(title, okLabel) {
  return '<div class="sheet-h"><button class="x" data-a="close">' + t('ביטול') + '</button><span class="h-font">' + title + '</span>' + (okLabel === false ? '<span style="width:40px"></span>' : '<button class="ok" data-a="save">' + (okLabel || t('שמירה')) + '</button>') + '</div>';
}
F.celebrate = function (emoji, title, line) {
  var el = $('celebrate');
  var first = line ? (F.lang === 'es' ? line.es : line.he) : '', second = line ? (F.lang === 'es' ? line.he : line.es) : '';
  el.innerHTML = '<div class="celebrate" data-a="celClose"><div class="box"><div class="big-e">' + esc(emoji) + '</div><div class="h-font">' + esc(title) + '</div>' +
    (F.ps('tone', 'dry') === 'quiet' ? '' : '<p>' + esc(first) + (F.ps('tone', 'dry') === 'soft' ? '' : '<span class="alt">' + esc(second) + '</span>') + '</p>') +
    '<button class="btn bur" data-a="celClose">' + t('יאללה') + '</button></div></div>';
  el.classList.remove('hide');
  var bits = ['🎉', '✨', '⭐', '🧉', '💛', emoji];
  for (var i = 0; i < 22; i++) {
    var c = document.createElement('span'); c.className = 'confetti'; c.textContent = bits[i % bits.length];
    c.style.left = (Math.random() * 100) + 'vw'; c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's'; c.style.animationDelay = (Math.random() * .5) + 's';
    el.appendChild(c);
  }
  if (navigator.vibrate) try { navigator.vibrate(30); } catch (e) {}
};

/* ---------- small form helpers ---------- */
function chips(name, opts, val, cls) {
  return '<div class="chips' + (cls ? ' ' + cls : '') + '" data-chips="' + name + '">' + opts.map(function (o) {
    return '<button type="button" class="chip' + (String(o[0]) === String(val) ? ' on' : '') + '" data-a="chip" data-n="' + name + '" data-v="' + esc(o[0]) + '">' + o[1] + '</button>';
  }).join('') + '</div>';
}
function setChip(btn) {
  var box = btn.parentNode; [].forEach.call(box.children, function (c) { c.classList.toggle('on', c === btn); });
  if (S.form) S.form[btn.getAttribute('data-n')] = btn.getAttribute('data-v');
}
function fv(name) { var el = document.querySelector('#sheet [name="' + name + '"]'); return el ? el.value.trim() : ''; }
function curSel(cur) { return '<select name="currency">' + ['ILS', 'USD', 'EUR', 'ARS', 'GBP'].map(function (c) { return '<option value="' + c + '"' + (c === cur ? ' selected' : '') + '>' + F.SYM[c] + ' ' + c + '</option>'; }).join('') + '</select>'; }
function dueChips(val) {
  var td = todayStr(), d = new Date(), sat = addDays(td, (5 - d.getDay() + 7) % 7 || 7);
  var opts = [['', t('בלי')], [td, t('היום')], [addDays(td, 1), t('מחר')], [sat, t('סופ״ש')], ['__', '📅 ' + t('תאריך')]];
  var custom = val && !opts.some(function (o) { return o[0] === val; });
  return chips('due', opts, custom ? '__' : val) + '<input type="date" name="dueDate" class="field' + (custom ? '' : ' hide') + '" value="' + esc(custom ? val : '') + '">';
}

/* ---------- Task form ---------- */
F.taskForm = function (x, preset) {
  var me = F.me(), others = F.others();
  var f = S.form = { kind: 'task', x: x, owner: x ? x.owner : (preset && preset.owner) || me, due: x ? x.due : (preset && preset.due != null ? preset.due : todayStr()), time: x ? x.time : (preset && preset.time) || '', repeat: x ? x.repeat : '' };
  var whoOpts = [[me, F.face(me, 26) + ' ' + t('שלי')]].concat(others.map(function (o) { return [o.email, F.face(o.email, 26) + ' ' + tf('ל־{who}', { who: esc(o.name) })]; }));
  if (others.length) whoOpts.push(['all', '👫 ' + (others.length > 1 ? t('כולנו') : t('שנינו'))]);
  var h = head(x ? t('עריכת משימה') : t('משימה ✅'));
  h += '<input class="field" name="title" placeholder="' + t('מה צריך לעשות?') + '" value="' + esc(x ? x.title : (preset && preset.title) || '') + '" autocomplete="off">';
  if (whoOpts.length > 1) h += '<div class="lbl">' + t('של מי?') + '</div>' + chips('owner', whoOpts, f.owner) + '<div class="hint" id="ownerHint"></div>';
  h += '<div class="lbl">' + t('עד מתי') + '</div>' + dueChips(f.due);
  var tOpts = [['', t('בלי')], ['09:00', '09:00'], ['13:00', '13:00'], ['18:00', '18:00'], ['21:00', '21:00']];
  var tCustom = f.time && !tOpts.some(function (o) { return o[0] === f.time; });
  h += '<div class="lbl">⏰ ' + t('שעה') + '</div>' + chips('timeC', tOpts.concat([['__', '🕐 ' + t('אחרת')]]), tCustom ? '__' : f.time) + '<input type="time" name="time" class="field' + (tCustom ? '' : ' hide') + '" value="' + esc(f.time) + '" style="max-width:100%">';
  h += '<div class="hint">' + t('עם שעה, פרננדה שולחת פוש (אם הפוש מופעל בהגדרות).') + '</div>';
  h += '<div class="lbl">🔁 ' + t('חוזרת') + '</div>' + chips('repeat', [['', t('לא')], ['day', t('כל יום')], ['week', t('כל שבוע')], ['week2', t('כל שבועיים')], ['month', t('כל חודש')], ['month2', t('כל חודשיים')], ['month3', t('כל 3 חודשים')]], f.repeat);
  h += '<div class="lbl">' + t('הערה') + '</div><textarea name="note" rows="2">' + esc(x ? x.note : '') + '</textarea>';
  f.files = (x && x.files ? x.files.slice() : []);
  h += F.filesBlock(f.files);
  if (x && x.kind === 's') h += F.threadHtml('task:' + x.id);
  if (x) h += '<button class="btn wh" data-a="taskDel" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button>';
  F.sheet(h, function (el) {
    updOwnerHint();
    if (!x) setTimeout(function () { var i = el.querySelector('[name=title]'); if (i && !i.value) i.focus(); }, 250);
  });
};
function updOwnerHint() {
  var el = $('ownerHint'); if (!el || !S.form) return;
  var o = S.form.owner, me = F.me();
  el.textContent = o === me ? (S.tasksErr ? t('Google Tasks לא מחובר, אז היא תישמר במרחב המשותף ותוצג רק לך.') : t('נשמרת ב-Google Tasks שלך.')) : o === 'all' ? t('משימה משותפת. כולם רואים, כל אחד יכול לסמן.') : tf('תופיע ברשימה של {who}.', { who: F.member(o).name });
}
F.saveTask = function () {
  var f = S.form, x = f.x, me = F.me();
  var title = fv('title'); if (!title) { F.toast(t('צריך כותרת')); return; }
  var due = f.due === '__' ? fv('dueDate') : f.due; if (fv('dueDate') && f.due === '__') due = fv('dueDate');
  var time = f.timeC === '__' || f.timeC == null ? fv('time') : f.timeC, note = fv('note'), owner = f.owner || me, rep = f.repeat || '', files = f.files || [];
  if (rep && !due) due = todayStr();
  var toG = owner === me && !S.tasksErr && !(x && x.kind === 's');
  var p;
  if (x && x.kind === 'g' && toG) {
    var body = { title: title, notes: note }; body.due = due ? due + 'T00:00:00.000Z' : null;
    p = F.tasksApi.patch(x.id, body).then(function (r) { Object.assign(x.raw, r); return F.setMeta(x.id, time, rep, files); });
  } else if (x && x.kind === 's' && !toG) {
    p = S.shared.update('tasks', x.raw, { title: title, owner: owner, due: due, time: time, repeat: rep, note: note, files: files });
  } else {
    var del = !x ? Promise.resolve() : x.kind === 'g' ? F.tasksApi.del(x.id).then(function () { S.gtasks = S.gtasks.filter(function (g) { return g.id !== x.id; }); }) : S.shared.remove('tasks', x.raw);
    p = del.then(function () {
      if (toG) return F.tasksApi.add({ title: title, notes: note, due: due }).then(function (g) { S.gtasks.push(g); if (time || rep || files.length) return F.setMeta(g.id, time, rep, files); });
      return S.shared.append('tasks', { id: uid(), title: title, owner: owner, createdBy: me, due: due, time: time, repeat: rep, note: note, done: false, files: files });
    });
  }
  if (!toG && files.length) F.shareFiles(files, F.others().map(function (o) { return o.email; }));
  F.close();
  var ln = owner !== me && owner !== 'all' ? F.line('taskGiven', { who: F.member(owner).name }) : F.line('taskAdded', {}, title);
  F.run(p).then(function () { if (!x) F.toast(F.lang === 'es' ? ln.es : ln.he); }).catch(function () {});
};
F.findTask = function (k, id) { return F.allTasks().filter(function (x) { return x.kind === k && String(x.id) === String(id); })[0]; };

/* ---------- quick text parsing ---------- */
var DAYS_HE = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
var DAYS_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
F.parseWhen = function (s) {
  var out = { text: s, due: '', time: '' }, td = todayStr(), m;
  m = s.match(/(?:^|\s)(?:ב-?|a las\s)?(\d{1,2}):(\d{2})(?=\s|$)/);
  if (!m) { m = s.match(/(?:^|\s)ב-?(\d{1,2})(?=\s|$)/); if (m) m = [m[0], m[1], '00']; }
  if (m && Number(m[1]) < 24) { out.time = pad(Number(m[1])) + ':' + m[2]; s = s.replace(m[0], ' '); }
  var rules = [[/(?:^|\s)(היום|hoy)(?=\s|$)/, 0], [/(?:^|\s)(מחרתיים|pasado mañana)(?=\s|$)/, 2], [/(?:^|\s)(מחר|mañana)(?=\s|$)/, 1]];
  for (var i = 0; i < rules.length; i++) { m = s.match(rules[i][0]); if (m) { out.due = addDays(td, rules[i][1]); s = s.replace(m[0], ' '); break; } }
  if (!out.due) {
    for (var d = 0; d < 7; d++) {
      var re = new RegExp('(?:^|\\s)(?:ב?יום\\s)?(' + DAYS_HE[d] + '|' + DAYS_ES[d] + ')(?=\\s|$)');
      m = s.match(re);
      if (m) { var diff = (d - new Date().getDay() + 7) % 7 || 7; out.due = addDays(td, diff); s = s.replace(m[0], ' '); break; }
    }
  }
  if (out.time && !out.due) out.due = out.time > nowHM() ? td : addDays(td, 1);
  out.text = s.replace(/\s+/g, ' ').trim();
  return out;
};
F.parseQuick = function (s) {
  s = String(s || '').trim(); if (!s) return null;
  var low = s.toLowerCase();
  // habit
  var hs = F.habits();
  for (var i = 0; i < hs.length; i++) {
    var h = hs[i], nm = String(h.name).toLowerCase();
    if (nm && low.indexOf(nm) >= 0 && (/(\d+(?:\.\d+)?)/.test(low) || /✓|v$|✔/.test(low))) {
      var mm = low.match(/(\d+(?:\.\d+)?)/); var n = mm ? Number(mm[1]) : num(h.step) || 1;
      return { type: 'habit', habit: h, n: n, label: h.emoji + ' ' + t(h.name) + ' +' + n };
    }
  }
  // shopping
  var shop = s.match(/^(?:לקנות|קנייה:?|comprar)\s+(.+)$/i);
  if (shop) return { type: 'shop', name: shop[1], label: '🛒 ' + shop[1] };
  // expense: has a number that is not a time and not a date word
  var w = F.parseWhen(s);
  var am = !w.time && s.match(/(?:^|\s)(?:₪|\$|€)?(\d+(?:[.,]\d{1,2})?)(?:\s?(?:₪|ש״ח|שח|ils|\$|usd|€|eur|ars|pesos))?(?=\s|$)/i);
  if (am) {
    var amount = Number(am[1].replace(',', '.'));
    var cur = /\$|usd/i.test(am[0]) ? 'USD' : /€|eur/i.test(am[0]) ? 'EUR' : /ars|pesos/i.test(am[0]) ? 'ARS' : 'ILS';
    var shared = /(משותף|ביחד|שנינו|mit[aá]|juntos)/i.test(s);
    var desc = s.replace(am[0], ' ').replace(/(משותף|ביחד|שנינו|mit[aá] mit[aá]|mit[aá]|juntos|אישי|שלי)/ig, ' ').replace(/\s+/g, ' ').trim();
    var cat = F.guessCat(desc) || 'other';
    if (!S.shared || F.members().length < 2) shared = false;
    return { type: 'expense', amount: amount, currency: cur, desc: desc, category: cat, shared: shared, label: '💸 ' + money(amount, cur) + ' · ' + (desc || F.catLabel(F.CATS, cat)) + ' · ' + (shared ? '☕️ Mitá mitá' : '🔒 ' + t('אישי')) };
  }
  return { type: 'task', title: w.text || s, due: w.due, time: w.time, label: '✅ ' + (w.text || s) + (w.due ? ' · ' + F.dueLabel(w.due) : '') + (w.time ? ' ' + w.time : '') };
};

/* ---------- Add (+) sheet ---------- */
F.addSheet = function () {
  S.form = { kind: 'add' };
  var h = head(t('מה מוסיפים?'), false);
  h += '<form data-f="quickAdd" class="addline"><input name="q" id="quickQ" placeholder="' + t('סופר 120 משותף · להתקשר לבנק מחר 13:00') + '" autocomplete="off"><button class="go" type="submit">✓</button></form>';
  h += '<div id="quickPrev" class="hint">' + t('אפשר גם: "2 מים", "לקנות חלב", "להתקשר לבנק מחר 13:00"') + '</div>';
  h += '<div class="menu">' +
    [['taskNew', '✅', t('משימה'), 'var(--mintS)'], ['expNew', '☕️', t('הוצאה משותפת'), 'var(--peach)'], ['moneyNew', '🔒', t('הוצאה שלי'), 'var(--sky)'],
      ['shopQuick', '🛒', t('קנייה'), 'var(--yel)'], ['habitPick', '💧', t('הרגל'), '#fff'], ['calNew', '📅', t('פגישה'), '#fff'], ['remNew', '⏰', t('תזכורת'), 'var(--peach)'], ['incomeNew', '💰', t('הכנסה'), 'var(--mintS)']].map(function (b) {
      return '<button data-a="' + b[0] + '" style="background:' + b[3] + '"' + (b[0] === 'moneyNew' ? ' data-k="expense"' : '') + '><span class="e">' + b[1] + '</span>' + b[2] + '</button>';
    }).join('') + '</div>';

  F.sheet(h, function (el) {
    var i = el.querySelector('#quickQ');
    i.addEventListener('input', function () { var p = F.parseQuick(i.value); $('quickPrev').textContent = p ? '→ ' + p.label : ''; });
    setTimeout(function () { i.focus(); }, 250);
  });
};
F.commitQuick = function (s) {
  var p = F.parseQuick(s); if (!p) return;
  F.close();
  if (p.type === 'habit') { F.logHabit(p.habit, p.n); return; }
  if (p.type === 'shop') { F.addShop(p.name); return; }
  if (p.type === 'expense') {
    if (p.shared) F.expenseForm(null, { amount: p.amount, currency: p.currency, desc: p.desc, category: p.category });
    else F.moneyForm(null, 'expense', { amount: p.amount, currency: p.currency, desc: p.desc, category: p.category });
    return;
  }
  F.taskForm(null, { title: p.title, due: p.due, time: p.time });
};

/* ---------- personal money form ---------- */
F.moneyForm = function (m, kind, preset) {
  kind = m ? (m.kind || 'expense') : kind || 'expense';
  var src = m || preset || {};
  var list = kind === 'income' ? F.INCOME : F.CATS;
  S.form = { kind: 'money', m: m, mk: kind, category: src.category || (kind === 'income' ? 'salary' : '') };
  var h = head(kind === 'income' ? t('הכנסה 💰') : t('הוצאה 🔒'));
  if (!m && kind === 'expense' && F.members().length > 1) h += '<div class="seg"><button data-a="toShared">☕️ Mitá mitá</button><button class="on">🔒 ' + t('רק שלי') + '</button></div>';
  if (!m && kind === 'expense') h += F.ocrButtons();
  h += '<div class="amount">' + curSel(src.currency || 'ILS') + '<input name="amount" inputmode="decimal" placeholder="0" value="' + esc(src.amount || '') + '"></div>';
  h += '<input class="field" name="desc" placeholder="' + t('על מה?') + '" value="' + esc(src.desc || '') + '">';
  h += kind === 'income' ? '<div class="lbl">' + t('קטגוריה') + '</div>' + chips('category', list.map(function (c) { return [c[0], c[1] + ' ' + t(c[2])]; }), S.form.category) : '<div class="lbl">' + t('קטגוריות (אפשר כמה)') + '</div><div id="catBox">' + F.catChipsHtml(S.form.category) + '</div>';
  h += '<div class="lbl">' + t('תאריך') + '</div><input type="date" name="date" value="' + esc(src.date || todayStr()) + '">';
  if (kind === 'expense') { S.form.method = src.method || ''; h += F.methodHtml(S.form.method); }
  h += F.recurringHtml(m, 'priv');
  S.form.files = m && m.files ? m.files.slice() : (preset && preset.files) || [];
  h += F.filesBlock(S.form.files);
  h += '<div class="hint">🔒 ' + t('נשמר רק בדרייב שלך.') + '</div>';
  if (m) h += '<button class="btn wh" data-a="moneyDel" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button>';
  F.sheet(h, function (el) { if (!m) setTimeout(function () { var i = el.querySelector('[name=amount]'); if (!i.value) i.focus(); }, 250); });
};
F.saveMoney = function () {
  var f = S.form, amount = num(fv('amount')); if (!(amount > 0)) { F.toast(t('צריך סכום')); return; }
  var cur = fv('currency') || 'ILS', desc = fv('desc'), date = fv('date') || todayStr();
  var cat = f.category || F.guessCat(desc) || 'other';
  F.close();
  var p = F.rate(cur).then(function (rate) {
    var o = { kind: f.mk, date: date, desc: desc, category: cat, amount: amount, currency: cur, amountILS: r2(amount * rate), files: f.files || [], method: f.mk === 'expense' ? (f.method || '') : '' };
    if (!f.m && f.rec === 'month') return F.newRecurring('priv', { kind: f.mk, desc: desc, category: cat, amount: amount, currency: cur, day: Number(date.slice(8, 10)), start: monthKey(date) }).then(function (rid) { o.recId = rid; return S.priv.append('money', Object.assign({ id: 'r_' + rid + '_' + monthKey(date) }, o)); });
    return f.m ? S.priv.update('money', f.m, o) : S.priv.append('money', Object.assign({ id: uid() }, o));
  });
  F.run(p).then(function (r) { if (!f.m && f.mk === 'expense') { var l = F.line('expenseAdded', { amt: money(r.amountILS, 'ILS') }, r.id); F.toast(F.lang === 'es' ? l.es : l.he); } }).catch(function () {});
};

/* ---------- shared expense form ---------- */
F.expenseForm = function (e, preset) {
  var members = F.members(), me = F.me();
  var src = e || preset || {};
  var mode = e ? (e.mode || 'equal') : 'equal';
  if (['equal', 'percent', 'exact', 'one'].indexOf(mode) < 0) mode = 'exact';
  var shares = e ? (e.shares || {}) : {};
  S.form = { kind: 'exp', e: e, category: src.category || '', paidBy: e ? (e.paid && Object.keys(e.paid).length > 1 ? 'both' : e.paidBy) : me, rec: '', mode: mode, one: mode === 'one' ? Object.keys(shares).filter(function (k) { return num(shares[k]) > 0; })[0] : (F.others()[0] || {}).email, shares: shares };
  var h = head(e ? t('עריכת הוצאה') : t('הוצאה ☕️'));
  if (!e) h += '<div class="seg"><button class="on">☕️ Mitá mitá</button><button data-a="toPersonal">🔒 ' + t('רק שלי') + '</button></div>';
  if (!e) h += F.ocrButtons();
  h += '<div class="amount">' + curSel(src.currency || 'ILS') + '<input name="amount" inputmode="decimal" placeholder="0" value="' + esc(src.amount || '') + '"></div>';
  h += '<input class="field" name="desc" placeholder="' + t('על מה?') + '" value="' + esc(src.desc || '') + '">';
  h += '<div class="lbl">' + t('קטגוריות (אפשר כמה)') + '</div><div id="catBox">' + F.catChipsHtml(S.form.category) + '</div>';
  h += '<div class="lbl">' + t('מי שילם?') + '</div>' + chips('paidBy', members.map(function (m) { return [m.email, F.face(m.email, 24) + ' ' + esc(m.email === me ? t('אני') : m.name)]; }).concat(members.length > 1 ? [['both', '👫 ' + (members.length > 2 ? t('כמה אנשים') : t('שנינו'))]] : []), S.form.paidBy);
  h += '<div id="paidBox"></div>';
  h += '<div class="lbl">' + t('איך מתחלקים?') + '</div>' + chips('mode', [['equal', '⚖️ ' + t('שווה בשווה')], ['percent', '% ' + t('אחוזים')], ['exact', '₪ ' + t('סכום מדויק')], ['one', '🙋 ' + t('רק של…')]], mode);
  h += '<div id="splitBox"></div><div class="split-line" id="splitLine"></div>';
  h += '<div class="lbl">' + t('תאריך') + '</div><input type="date" name="date" value="' + esc(src.date || todayStr()) + '">';
  h += '<div class="lbl">🏷️ ' + t('אירוע / טיול (לא חובה)') + '</div><input name="event" list="eventNames" value="' + esc(src.event || '') + '" placeholder="' + t('למשל: חופשה בבריסל') + '"><datalist id="eventNames">' + F.eventNames().map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>';
  S.form.method = src.method || ''; h += F.methodHtml(S.form.method);
  h += F.recurringHtml(e, 'shared');
  S.form.files = e && e.files ? e.files.slice() : (preset && preset.files) || [];
  h += F.filesBlock(S.form.files);
  if (e) h += F.threadHtml('exp:' + e.id);
  if (e) h += '<div class="hint">' + tf('נוסף ע״י {w}', { w: F.mname(e.createdBy) }) + '</div><button class="btn wh" data-a="expDel" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button>';
  F.sheet(h, function (el) {
    F.paidUI();
    F.splitUI();
    el.addEventListener('input', function (ev) { if (ev.target.name === 'amount' || /^sp_|^pd_/.test(ev.target.name || '')) F.splitCalc(); });
    if (!e) setTimeout(function () { var i = el.querySelector('[name=amount]'); if (!i.value) i.focus(); }, 250);
  });
};
F.splitUI = function () {
  var f = S.form, box = $('splitBox'); if (!box) return;
  var members = F.members(), me = F.me(), amt = num(fv('amount'));
  if (f.mode === 'percent' || f.mode === 'exact') {
    var even = r2(100 / members.length);
    box.innerHTML = '<div class="grid2" style="margin-top:8px">' + members.map(function (m) {
      var v = f.e && (f.e.mode === f.mode || (f.mode === 'exact' && ['equal', 'percent', 'exact', 'one'].indexOf(f.e.mode) < 0)) ? (f.mode === 'percent' ? r2(num(f.shares[m.email]) / (num(f.e.amount) || 1) * 100) : num(f.shares[m.email])) : (f.mode === 'percent' ? even : '');
      return '<label style="font-size:13px">' + esc(m.email === me ? t('אני') : m.name) + '<input name="sp_' + esc(m.email) + '" inputmode="decimal" value="' + esc(v) + '" placeholder="' + (f.mode === 'percent' ? '%' : '₪') + '"></label>';
    }).join('') + '</div>';
  } else if (f.mode === 'one') {
    box.innerHTML = '<div class="hint">' + t('ההוצאה כולה של:') + '</div>' + chips('one', members.map(function (m) { return [m.email, esc(m.email === me ? t('אני') : m.name)]; }), f.one);
  } else box.innerHTML = '';
  F.splitCalc();
};
F.computeShares = function () {
  var f = S.form, members = F.members(), amt = num(fv('amount')), sh = {};
  if (f.mode === 'one') { members.forEach(function (m) { sh[m.email] = m.email === f.one ? amt : 0; }); }
  else if (f.mode === 'percent') { var tot = 0; members.forEach(function (m) { tot += num(fv('sp_' + m.email)); }); members.forEach(function (m) { sh[m.email] = tot ? r2(amt * num(fv('sp_' + m.email)) / tot) : 0; }); }
  else if (f.mode === 'exact') { members.forEach(function (m) { sh[m.email] = r2(num(fv('sp_' + m.email))); }); }
  else { var each = r2(amt / members.length), acc = 0; members.forEach(function (m, i) { sh[m.email] = i === members.length - 1 ? r2(amt - acc) : each; acc += each; }); }
  return sh;
};
F.splitCalc = function () {
  var el = $('splitLine'); if (!el) return;
  var sh = F.computeShares(), amt = num(fv('amount')), me = F.me(), cur = fv('currency') || 'ILS';
  var parts = Object.keys(sh).map(function (k) { return (k === me ? t('אני') : F.member(k).name) + ' ' + money(sh[k], cur); });
  var sum = r2(Object.keys(sh).reduce(function (s, k) { return s + sh[k]; }, 0));
  var mine = sh[me] || 0, paidMe = S.form.paidBy === 'both' ? num(fv('pd_' + me)) : (S.form.paidBy === me ? amt : 0), eff = paidMe - mine;
  el.innerHTML = esc(parts.join(' · ')) + (Math.abs(sum - amt) > 0.01 && amt ? '<br><b style="color:var(--bur)">' + tf('החלוקה ({s}) לא שווה לסכום', { s: money(sum, cur) }) + '</b>' : (amt ? '<br><b>' + (eff >= 0 ? tf('+{a} לטובתך', { a: money(eff, cur) }) : tf('{a} עליך', { a: money(-eff, cur) })) + '</b>' : ''));
};
F.saveExpense = function () {
  var f = S.form, amount = num(fv('amount')); if (!(amount > 0)) { F.toast(t('צריך סכום')); return; }
  var sh = F.computeShares(), sum = Object.keys(sh).reduce(function (s, k) { return s + sh[k]; }, 0);
  if (Math.abs(sum - amount) > 0.05) { F.toast(t('החלוקה לא שווה לסכום')); return; }
  if (f.paidBy === 'both') { var ps = 0; F.members().forEach(function (m) { ps += num(fv('pd_' + m.email)); }); if (Math.abs(ps - amount) > 0.05) { F.toast(t('מי ששילם לא מסתכם לסכום')); return; } }
  var cur = fv('currency') || 'ILS', desc = fv('desc'), date = fv('date') || todayStr(), cat = f.category || F.guessCat(desc) || 'other';
  var event = fv('event'), paidIn = {}; F.members().forEach(function (m) { paidIn[m.email] = num(fv('pd_' + m.email)); });
  F.close();
  if ((f.files || []).length) F.shareFiles(f.files, F.others().map(function (o) { return o.email; }));
  var p = F.rate(cur).then(function (rate) {
    var shILS = {}; Object.keys(sh).forEach(function (k) { shILS[k] = r2(sh[k] * rate); });
    var paidMap = '';
    if (f.paidBy === 'both') { paidMap = {}; F.members().forEach(function (m) { paidMap[m.email] = r2(paidIn[m.email] * rate); }); }
    var o = { date: date, desc: desc, category: cat, amount: amount, currency: cur, amountILS: r2(amount * rate), paidBy: f.paidBy === 'both' ? F.me() : f.paidBy, paid: paidMap, shares: shILS, mode: f.mode, files: f.files || [], event: event, method: f.method || '' };
    if (!f.e && f.rec === 'month') {
      var shCur = {}; Object.keys(sh).forEach(function (k) { shCur[k] = sh[k]; });
      return F.newRecurring('shared', { desc: desc, category: cat, amount: amount, currency: cur, paidBy: o.paidBy, shares: shCur, mode: f.mode, day: Number(date.slice(8, 10)), start: monthKey(date), event: o.event, createdBy: F.me(), rotate: f.rot === '1' }).then(function (rid) {
        o.recId = rid; return S.shared.append('expenses', Object.assign({ id: 'r_' + rid + '_' + monthKey(date), createdBy: F.me(), createdAt: new Date().toISOString() }, o));
      });
    }
    return f.e ? S.shared.update('expenses', f.e, o) : S.shared.append('expenses', Object.assign({ id: uid(), createdBy: F.me(), createdAt: new Date().toISOString() }, o));
  });
  F.run(p).then(function (r) { if (!f.e) { var l = F.line('expenseAdded', { amt: money(r.amountILS, 'ILS') }, r.id); F.toast(F.lang === 'es' ? l.es : l.he); } }).catch(function () {});
};

/* ---------- settle ---------- */
F.settleForm = function (from, to, amt) {
  S.form = { kind: 'settle', from: from, to: to };
  var h = head(t('סגירת חשבון 🤝'), t('סגירה'));
  h += '<p style="font-size:15px">' + esc(F.mname(from) + (F.lang === 'es' ? ' → ' : ' ← ') + F.mname(to)) + '</p>';
  h += '<div class="amount"><span class="h-font" style="font-size:28px">₪</span><input name="amount" inputmode="decimal" value="' + esc(amt) + '"></div>';
  h += '<input class="field" name="note" placeholder="' + t('הערה (ביט, העברה…)') + '">';
  F.sheet(h);
};
F.saveSettle = function () {
  var f = S.form, a = num(fv('amount')), note = fv('note'); if (!(a > 0)) return;
  F.close();
  F.run(S.shared.append('settlements', { id: uid(), date: todayStr(), from: f.from, to: f.to, amount: a, note: note, createdBy: F.me() })).then(function () {
    if (!F.debts().length) F.celebrate('🤝', t('מאוזנים'), F.line('settled', {}));
  }).catch(function () {});
};

/* ---------- shopping ---------- */
F.addShop = function (raw) {
  var s = String(raw || '').trim(); if (!s) return;
  var parts = s.split(/\s*[,،]\s*/).filter(Boolean);
  var ps = parts.map(function (part) {
    var m = part.match(/^(\d+(?:\.\d+)?\s*(?:ק״ג|קג|ק"ג|גרם|ליטר|ל׳|יח׳|kg|g|l)?)\s+(.+)$/i) || part.match(/^(.+?)\s+(\d+(?:\.\d+)?\s*(?:ק״ג|קג|ק"ג|גרם|ליטר|ל׳|יח׳|kg|g|l)?)$/i);
    var qty = '', name = part;
    if (m) { if (/^\d/.test(m[1])) { qty = m[1]; name = m[2]; } else { name = m[1]; qty = m[2]; } }
    var st = S.shared.live('staples').filter(function (x) { return String(x.name).toLowerCase() === name.toLowerCase(); })[0];
    var dup = F.shopItems().filter(function (i) { return !i.done && String(i.name).toLowerCase() === name.toLowerCase(); })[0];
    if (dup) return qty ? S.shared.update('shopping', dup, { qty: qty }) : Promise.resolve();
    return S.shared.append('shopping', { id: uid(), name: st ? st.name : name, emoji: st ? st.emoji : '', qty: qty || (st ? st.qty : ''), place: st ? st.place : '', category: st ? st.category : 'other', done: false, addedBy: F.me(), stapleId: st ? st.id : '' });
  });
  F.run(Promise.all(ps)).then(function () { var l = F.line('shopAdded', { item: parts.join(', ') }, s); F.toast(F.lang === 'es' ? l.es : l.he); }).catch(function () {});
};
F.shopToggle = function (id) {
  var it = S.shared.find('shopping', id); if (!it) return;
  var openBefore = F.shopItems().filter(function (i) { return !i.done; }).length;
  var dn = !it.done;
  F.run(S.shared.update('shopping', it, { done: dn, doneAt: dn ? new Date().toISOString() : '', doneBy: dn ? F.me() : '' })).then(function () {
    if (dn && openBefore === 1) F.celebrate('🛒', t('כל הקניות נקנו'), F.line('shopAllBought', {}));
  }).catch(function () {});
};
F.shopForm = function (it, staple) {
  var src = it || staple || {};
  S.form = { kind: staple !== undefined && !it ? 'staple' : 'shop', it: it, st: staple, category: src.category || 'other' };
  var isSt = S.form.kind === 'staple';
  var h = head(isSt ? (staple ? t('עריכת קבוע') : t('קבוע חדש 📦')) : t('פריט 🛒'));
  h += '<div class="grid2" style="grid-template-columns:70px 1fr;margin-top:12px"><input name="emoji" value="' + esc(src.emoji || '') + '" placeholder="🙂" style="text-align:center;font-size:22px"><input name="name" value="' + esc(src.name || '') + '" placeholder="' + t('שם') + '"></div>';
  h += '<input class="field" name="qty" value="' + esc(src.qty || '') + '" placeholder="' + t('כמות') + '">';
  S.form.places = F.placesOf ? F.placesOf(src) : [];
  if (F.storeChipsHtml) h += '<div class="lbl">' + (isSt ? t('איפה קונים? (אפשר כמה)') : t('בדרך כלל קונים ב־')) + '</div><div id="storeBox">' + F.storeChipsHtml(S.form.places) + '</div>';
  h += '<div class="lbl">' + t('קטגוריה') + '</div>' + chips('category', F.SHOPCATS.map(function (c) { return [c[0], c[1] + ' ' + t(c[2])]; }), S.form.category);
  if (!isSt && it) h += F.threadHtml('shop:' + it.id);
  if (!isSt && it && !it.stapleId) h += '<button class="btn wh" data-a="makeStaple">📦 ' + t('להפוך לקבוע') + '</button>';
  if (isSt && staple && F.stapleHidden) h += '<button class="btn wh" data-a="stapleHide" data-id="' + esc(staple.id) + '">' + (F.stapleHidden().indexOf(staple.id) >= 0 ? '👀 ' + t('להחזיר לקבועים') : '🙈 ' + t('להסתיר מהקבועים')) + '</button>';
  if (it || staple) h += '<button class="btn wh" data-a="' + (isSt ? 'stapleDel' : 'shopDel') + '" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button>';
  F.sheet(h, function (el) { if (!src.name) setTimeout(function () { el.querySelector('[name=name]').focus(); }, 250); });
};
F.saveShop = function () {
  var f = S.form, name = fv('name'); if (!name) { F.toast(t('צריך שם')); return; }
  var o = { name: name, emoji: fv('emoji'), qty: fv('qty'), place: (f.places || []).join(', '), category: f.category || 'other' };
  F.close();
  if (f.kind === 'staple') F.run(f.st ? S.shared.update('staples', f.st, o) : S.shared.append('staples', Object.assign({ id: uid() }, o))).catch(function () {});
  else F.run(f.it ? S.shared.update('shopping', f.it, o) : S.shared.append('shopping', Object.assign({ id: uid(), done: false, addedBy: F.me() }, o))).catch(function () {});
};
F.stapleAdd = function (st, qty) {
  var dup = F.shopItems().filter(function (i) { return !i.done && (i.stapleId === st.id || String(i.name).toLowerCase() === String(st.name).toLowerCase()); })[0];
  if (dup) { F.run(S.shared.remove('shopping', dup)).catch(function () {}); return; }
  F.run(S.shared.append('shopping', { id: uid(), name: st.name, emoji: st.emoji, qty: qty != null ? qty : st.qty, place: st.place, category: st.category, done: false, addedBy: F.me(), stapleId: st.id })).catch(function () {});
};
function stepQty(q, n) {
  var m = String(q || '1').match(/^(\d+(?:\.\d+)?)(.*)$/); if (!m) return q;
  var v = Math.max(0, r2(Number(m[1]) + n * (Number(m[1]) < 1 || /\./.test(m[1]) ? .5 : 1)));
  return (v || 1) + m[2];
}

/* ---------- habits ---------- */
F.habitSheet = function (h) {
  var v = F.hval(h.id), g = num(h.goal) || 1, pct = Math.min(1, v / g);
  var R = 64, C = 2 * Math.PI * R;
  var html = head(esc(h.emoji) + ' ' + esc(t(h.name)), t('עריכה')).replace('data-a="save"', 'data-a="habitEdit" data-id="' + esc(h.id) + '"');
  html += '<div class="ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="#F3E6D8" stroke-width="16"/><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="' + esc(h.color || '#309DBA') + '" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pct)) + '"/><circle cx="75" cy="75" r="' + (R + 9) + '" fill="none" stroke="#2A1215" stroke-width="2.5"/><circle cx="75" cy="75" r="' + (R - 9) + '" fill="none" stroke="#2A1215" stroke-width="2.5"/></svg><div class="c"><div><div class="e">' + esc(h.emoji) + '</div><div class="v num">' + v + '/' + g + '</div></div></div></div>';
  html += '<div style="text-align:center;font-size:13px" class="muted">' + tf('יעד: {g} {u} ביום', { g: g, u: esc(t(h.unit || '')) }) + (v < g ? ' · ' + tf('עוד {n}', { n: r2(g - v) }) : ' · ✓') + '</div>';
  var quick = (h.quick && h.quick.length ? h.quick : [{ l: '+' + (num(h.step) || 1), v: num(h.step) || 1 }]);
  html += '<div class="chips" style="justify-content:center;margin-top:14px">' + quick.map(function (q) { return '<button class="btn sm" data-a="hAdd" data-id="' + esc(h.id) + '" data-v="' + num(q.v) + '">' + esc(q.l) + '</button>'; }).join('') +
    '<button class="btn sm wh" data-a="hAdd" data-id="' + esc(h.id) + '" data-v="' + (-(num(h.step) || 1)) + '">−' + (num(h.step) || 1) + '</button></div>';
  var td = todayStr(), days = [], sum = 0;
  for (var i = 6; i >= 0; i--) { var d = addDays(td, -i), dv = F.hval(h.id, d); sum += dv; days.push([d, dv]); }
  var dn = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
  if (F.lang === 'es') dn = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  html += '<div class="lbl">' + t('השבוע') + '</div><div class="week">' + days.map(function (x) { var wd = new Date(x[0] + 'T12:00:00').getDay(); return '<div><div class="d' + (x[1] >= g ? ' ok' : x[1] > 0 ? ' part' : '') + (x[0] === td ? ' today' : '') + '">' + dn[wd] + '</div><div class="num" style="margin-top:2px">' + x[1] + '</div></div>'; }).join('') + '</div>';
  html += '<div class="hint" style="text-align:center">🔥 ' + tf('רצף: {n} ימים ביעד · ממוצע {a}', { n: F.streak(h), a: r2(sum / 7) }) + '</div>';
  html += F.ferHtml(F.line(v >= g ? 'habitGoal' : 'habitStep', { habit: t(h.name), v: v, goal: g, unit: t(h.unit || '') }, h.id), true);
  F.sheet(html);
};
F.habitForm = function (h) {
  var src = h || { emoji: '⭐', goal: 1, step: 1, fav: true, color: '#A9E2D0', unit: '' };
  S.form = { kind: 'habit', h: h, fav: src.fav ? '1' : '', color: src.color || '#A9E2D0' };
  var html = head(h ? t('עריכת הרגל') : t('הרגל חדש'));
  html += '<div class="grid2" style="grid-template-columns:70px 1fr;margin-top:12px"><input name="emoji" value="' + esc(src.emoji || '') + '" style="text-align:center;font-size:22px"><input name="name" value="' + esc(src.name || '') + '" placeholder="' + t('שם (מים, ויטמין, צעדים…)') + '"></div>';
  html += '<div class="grid2 field"><label style="font-size:13px">' + t('יעד יומי') + '<input name="goal" inputmode="decimal" value="' + esc(src.goal) + '"></label><label style="font-size:13px">' + t('יחידה') + '<input name="unit" value="' + esc(src.unit || '') + '" placeholder="' + t('כוסות') + '"></label></div>';
  html += '<div class="grid2 field"><label style="font-size:13px">' + t('כל לחיצה מוסיפה') + '<input name="step" inputmode="decimal" value="' + esc(src.step || 1) + '"></label><label style="font-size:13px">' + t('כפתורים מהירים') + '<input name="quick" value="' + esc((src.quick || []).map(function (q) { return q.v; }).join(', ')) + '" placeholder="1, 2" dir="ltr"></label></div>';
  html += '<div class="lbl">' + t('צבע') + '</div>' + chips('color', ['#9ED7E6', '#A9E2D0', '#FBC9AE', '#FBC420', '#F28E5D', '#F3E6D8'].map(function (c) { return [c, '<span style="display:inline-block;width:20px;height:20px;border-radius:99px;background:' + c + ';border:2px solid var(--ink);vertical-align:middle"></span>']; }), S.form.color);
  html += '<div class="row" style="margin-top:10px"><div class="grow"><div class="t">⭐ ' + t('במסך הבית') + '</div><div class="s">' + t('לחיצה אחת מוסיפה, לחיצה ארוכה פותחת') + '</div></div><button class="toggle' + (S.form.fav ? ' on' : '') + '" data-a="favToggle"></button></div>';
  if (h) html += '<button class="btn wh" data-a="habitDel" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button>';
  F.sheet(html);
};
F.saveHabit = function () {
  var f = S.form, name = fv('name'); if (!name) { F.toast(t('צריך שם')); return; }
  var step = num(fv('step')) || 1, unit = fv('unit');
  var quick = fv('quick').split(/[,\s]+/).map(Number).filter(function (n) { return n > 0; }).slice(0, 4).map(function (n) { return { l: '+' + n + (unit ? ' ' + unit : ''), v: n }; });
  var o = { name: name, emoji: fv('emoji') || '⭐', goal: num(fv('goal')) || 1, unit: unit, step: step, fav: !!f.fav, color: f.color, quick: quick };
  F.close();
  F.run(f.h ? S.priv.update('habits', f.h, o) : S.priv.append('habits', Object.assign({ id: uid(), order: F.habits().length + 1 }, o))).catch(function () {});
};
F.habitPick = function () {
  var hs = F.habits();
  var html = head(t('איזה הרגל?'), false) + '<div class="menu">' + hs.map(function (h) { return '<button data-a="habitOpen" data-id="' + esc(h.id) + '" ><span class="e hp">' + (F.habPic ? '<svg viewBox="0 -8 60 106" width="38" height="67" aria-hidden="true">' + F.habPic(h, F.hval(h.id) / (num(h.goal) || 1)) + '</svg>' : esc(h.emoji)) + '</span>' + esc(t(h.name)) + '<span class="num" style="font-weight:500">' + (F.hpair ? esc(F.hpair(h, F.hval(h.id))) : F.hval(h.id) + '/' + h.goal) + '</span></button>'; }).join('') +
    '<button data-a="habitNew" ><span class="e hp hplus"><svg viewBox="0 0 24 24" width="34" height="70" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span>' + t('חדש') + '</button></div>';
  F.sheet(html);
};

/* ---------- settings ---------- */
F.settings = function () {
  var a = F.auth(), me = F.me(), m = F.member(me);
  var tone = F.ps('tone', 'dry'), home = F.ps('home', { habits: true, agenda: true, tasks: true, money: true });
  var h = '<div class="sheet-h"><span class="h-font" style="font-size:24px">' + t('הגדרות') + '</span></div>';
  h += '<div class="card sh" style="background:var(--yel);display:flex;gap:12px;align-items:center">' + F.face(me, 52) + '<div class="grow"><div style="font-weight:800;font-size:17px">' + esc(m.name || a.name) + '</div><div style="font-size:12px" class="ltr">' + esc(me) + '</div></div><button class="btn sm wh" data-a="profile">' + t('עריכה') + '</button></div>';
  h += '<div class="lbl">' + esc(F.ferEmoji()) + ' ' + t('פרננדה') + '</div><div class="card" style="margin-top:0">';
  h += '<div class="row"><span>🎭 ' + t('דמות') + '</span><div class="grow"></div><div class="chips">' + ['💁🏻‍♀️', '🧉', '🦩', '🐈‍⬛', '👵🏻'].map(function (e) { return '<button class="chip' + (F.ferEmoji() === e ? ' on' : '') + '" data-a="ferEmoji" data-v="' + e + '" style="padding:4px 8px;font-size:18px">' + e + '</button>'; }).join('') + '<button class="chip" data-a="ferEmojiAny">' + t('כל אימוג׳י') + '</button></div></div>';
  h += '<div class="row"><span>🌐 ' + t('שפה') + ' · Idioma</span><div class="grow"></div><div class="chips"><button class="chip' + (F.lang === 'he' ? ' on' : '') + '" data-a="lang" data-v="he">עברית</button><button class="chip' + (F.lang === 'es' ? ' on' : '') + '" data-a="lang" data-v="es">Español</button></div></div>';
  h += '<div class="row"><span class="grow">🎨 ' + t('אייקון') + '</span><div class="chips">' + F.ICONS.map(function (ic) { return '<button class="chip' + ((store.get('fer.icon') || 'burgundy') === ic[0] ? ' on' : '') + '" data-a="icon" data-v="' + ic[0] + '" style="padding:4px 8px"><span style="display:inline-block;width:22px;height:22px;border-radius:7px;background:' + ic[1] + ';border:2px solid var(--ink);vertical-align:middle"></span></button>'; }).join('') + '</div></div>';
  h += '</div>';
  h += '<div class="lbl">☀️ ' + t('היום ושלי') + '</div><div class="card" style="margin-top:0">';
  h += '<button class="row" style="width:100%" data-a="habitPick"><span class="grow" style="text-align:start">💧 ' + t('הרגלים ומועדפים') + '</span><span class="muted">' + F.habits().length + ' ›</span></button>';
  h += '<button class="row" style="width:100%" data-a="budgetSet"><span class="grow" style="text-align:start">🎯 ' + t('תקציב אישי חודשי') + '</span><span class="muted num">' + (num(F.ps('budget', 0)) ? money(F.ps('budget', 0), 'ILS', 0) : t('לא הוגדר')) + ' ›</span></button>';
  h += '<button class="row" style="width:100%" data-a="catBudgets"><span class="grow" style="text-align:start">🏷️ ' + t('תקציב לפי קטגוריה') + '</span><span class="muted">' + Object.keys(F.ps('catBudgets', {}) || {}).length + ' ›</span></button>';
  h += '<button class="row" style="width:100%" data-a="monthStartSet"><span class="grow" style="text-align:start">📅 ' + t('חודש ההוצאות מתחיל ב־') + '</span><span class="muted num">' + (F.mStart ? F.mStart() : 1) + ' ›</span></button>';
  h += '<label class="row" style="width:100%;cursor:pointer"><span class="grow" style="text-align:start">📥 ' + t('ייבוא קובץ') + '</span><span class="muted">›</span><input type="file" id="anyFile" style="display:none"></label>';
  h += '<button class="row" style="width:100%" data-a="catsManage"><span class="grow" style="text-align:start">🏷️ ' + t('קטגוריות וחנויות') + '</span><span class="muted">›</span></button>';
  h += '<button class="row" style="width:100%" data-a="rulesSheet"><span class="grow" style="text-align:start">🏷️ ' + t('כללי קטגוריות') + '</span><span class="muted">' + (F.catRules ? Object.keys(F.catRules()).length : 0) + ' ›</span></button>';
  h += '<button class="row" style="width:100%" data-a="methodsSheet"><span class="grow" style="text-align:start">💳 ' + t('אמצעי תשלום') + '</span><span class="muted">' + (F.METHODS.length + (F.ps('methods', []) || []).length) + ' ›</span></button>';
  [['habits', '💧 ' + t('הרגלים במסך הבית')], ['agenda', '⏰ ' + t('"הבא" במסך הבית')], ['tasks', '✅ ' + t('משימות במסך הבית')], ['money', '💸 ' + t('מעקב הוצאות במסך הבית')]].forEach(function (o) {
    h += '<div class="row"><span class="grow">' + o[1] + '</span><button class="toggle' + (home[o[0]] !== false ? ' on' : '') + '" data-a="homeToggle" data-k="' + o[0] + '"></button></div>';
  });
  h += '</div>';
  if (S.shared) {
    h += '<div class="lbl">👫 ' + t('משותף') + '</div><div class="card" style="margin-top:0">';
    h += '<button class="row" style="width:100%" data-a="sbudgetSet"><span class="grow" style="text-align:start">☕️ ' + t('תקציב משותף חודשי') + '</span><span class="muted num">' + (num(F.ss('budget', 0)) ? money(F.ss('budget', 0), 'ILS', 0) : t('לא הוגדר')) + ' ›</span></button>';
    h += '<button class="row" style="width:100%" data-a="recList"><span class="grow" style="text-align:start">🔁 ' + t('הוצאות קבועות (שכירות, ועד, חשבונות…)') + '</span><span class="muted">' + F.recDefs().length + ' ›</span></button>';
    h += '<button class="row" style="width:100%" data-a="settleDay"><span class="grow" style="text-align:start">🤝 ' + t('יום סגירת חשבון') + '</span><span class="muted">' + tf('{d} בחודש', { d: num(F.ss('settleDay', 1)) || 1 }) + ' ›</span></button>';
    h += F.members().map(function (x) { return '<div class="row">' + F.face(x.email, 30) + '<div class="grow"><div class="t">' + esc(x.name) + (x.email === me ? ' (' + t('אני') + ')' : '') + '</div><div class="s ltr" style="text-align:start">' + esc(x.email) + '</div></div></div>'; }).join('');
    h += '<button class="row" style="width:100%" data-a="invite"><span class="grow" style="text-align:start;font-weight:800">＋ ' + t('הזמנה למרחב') + '</span><span class="muted">›</span></button></div>';
  }
  h += '<div class="lbl">🔔 ' + t('התראות וקיצורים') + '</div><div class="card" style="margin-top:0">';
  h += '<button class="row" style="width:100%" data-a="pushSheet"><span class="grow" style="text-align:start">🔔 ' + t('פוש') + '</span><span class="muted">' + esc(F.pushLabel()) + ' ›</span></button>';
  h += '<button class="row" style="width:100%" data-a="remList"><span class="grow" style="text-align:start">⏰ ' + t('תזכורות') + '</span><span class="muted">' + F.reminders().length + ' ›</span></button>';
  h += '<button class="row" style="width:100%" data-a="tgSheet"><span class="grow" style="text-align:start">🤖 ' + t('פרננדה בטלגרם') + '</span><span class="muted">' + '@' + esc(String(F.ss('tgBot', '') || 'Frenanda_bot')) + ' ' + '›</span></button>';
  h += '<button class="row" style="width:100%" data-a="widgetSheet"><span class="grow" style="text-align:start">📱 ' + t('Widgets ו-Shortcuts') + '</span><span class="muted">›</span></button>';
  h += '</div>';
  h += '<div class="lbl">🔗 ' + t('חיבורים ונתונים') + '</div><div class="card" style="margin-top:0">';
  h += '<label class="row" style="width:100%;cursor:pointer"><span class="grow" style="text-align:start">📥 ' + t('ייבוא') + '</span><span class="muted">›</span><input type="file" id="bankFile" style="display:none"></label>';
  if (F.others().length) h += '<div class="row"><div class="grow"><div class="t">📅 ' + t('לשתף מתי אני עסוק') + '</div><div class="s">' + t('רק השעות, בלי מה זה') + '</div></div><button class="toggle' + (F.ps('shareBusy', true) !== false ? ' on' : '') + '" data-a="busyToggle"></button></div>' + '<div class="row"><span class="grow">📝 ' + t('לשתף גם את שמות הפגישות') + '</span><button class="toggle' + (F.ps('shareBusyTitles', false) ? ' on' : '') + '" data-a="busyTitles"></button></div>';
  h += '<button class="row" style="width:100%" data-a="workerSetup"><span class="grow" style="text-align:start">⚙️ Apps Script</span><span class="muted">' + (F.workerUrl() ? t('מחובר ✓') : t('לא מחובר')) + ' ›</span></button>';
  h += '<div class="row"><span class="grow">📋 Google Tasks</span><span class="muted">' + (S.tasksErr ? '⚠️ ' + t('לא מחובר') : t('מחובר ✓')) + '</span></div>';
  if (!S.tasksErr && F.others().length) h += '<div class="row"><div class="grow"><div class="t">📋 ' + t('משימות שקיבלתי → רשימת "Fernanda" ב-Google Tasks').replace('→', F.lang === 'es' ? '→' : '←') + '</div><div class="s">' + t('סימון ✓ בכל צד מסתנכרן') + '</div></div><button class="toggle' + (F.ps('copyTasks', false) ? ' on' : '') + '" data-a="copyTasksToggle"></button></div>';
  if (S.priv) h += '<a class="row" style="color:inherit;text-decoration:none" target="_blank" rel="noopener" href="https://docs.google.com/spreadsheets/d/' + esc(S.priv.id) + '"><span class="grow">🔒 ' + t('הגיליון הפרטי שלי') + '</span><span class="muted">↗</span></a>';
  if (S.shared) h += '<a class="row" style="color:inherit;text-decoration:none" target="_blank" rel="noopener" href="https://docs.google.com/spreadsheets/d/' + esc(S.shared.id) + '"><span class="grow">👫 ' + t('הגיליון המשותף') + '</span><span class="muted">↗</span></a>';
  h += '</div>';
  h += '<button class="btn wh" data-a="logout">' + t('התנתקות') + '</button>';
  h += '<button class="btn wh" data-a="purge" style="color:var(--bur)">🗑️ ' + t('מחיקת כל המידע האישי') + '</button>';
  h += '<div class="hint" style="text-align:center;margin-top:14px">Fernanda · ' + t('שלב א׳') + ' · ' + t('גופנים: Secular One, Rubik (OFL) · אימוג׳י של המכשיר') + '</div>';
  F.sheet(h);
};
F.prompt = function (title, label, val, onSave, type) {
  S.form = { kind: 'prompt', cb: onSave };
  F.sheet(head(title) + '<label class="lbl" style="display:block">' + label + '</label><input name="p" value="' + esc(val == null ? '' : val) + '"' + (type === 'num' ? ' inputmode="decimal"' : '') + '>', function (el) { setTimeout(function () { el.querySelector('[name=p]').focus(); }, 200); });
};
F.inviteSheet = function () {
  var link = location.origin + location.pathname + '?join=' + S.shared.id;
  S.form = { kind: 'invite' };
  var h = head(t('הזמנה 👫'), t('שליחה'));
  h += '<p style="font-size:14px">' + t('מכניסים את המייל של מי שמצטרף. פרננדה משתפת איתו את הגיליון המשותף, ואז שולחים לו את הקישור.') + '</p>';
  h += '<input name="email" type="email" dir="ltr" placeholder="name@gmail.com">';
  h += '<div class="lbl">' + t('קישור הצטרפות') + '</div><div class="card ltr" style="margin-top:0;font-size:12px;word-break:break-all;text-align:left">' + esc(link) + '</div>';
  h += '<button class="btn wh" data-a="copyLink" data-v="' + esc(link) + '">📋 ' + t('העתקת קישור') + '</button>';
  F.sheet(h);
};


/* ---------- import from the old app (Casita / Mitá mitá sheet) ---------- */
F.importSheet = function () {
  var mem = F.members(), me = F.me(), other = (F.others()[0] || {}).email || '';
  S.form = { kind: 'import', A: me, B: other };
  var opts = mem.map(function (m) { return [m.email, esc(m.email === me ? t('אני') : m.name)]; });
  var h = head(t('ייבוא מ-Casita 📥'), t('ייבוא'));
  h += '<p style="font-size:14px">' + t('מדביקים את הקישור לגיליון של האפליקציה הקודמת (הגיליון שהסקריפט שמור בו). מייבאים הוצאות משותפות, רשימת קניות, קבועים ומשימות פתוחות. אפשר להריץ שוב, כפילויות מדלגים.') + '</p>';
  h += '<input name="url" dir="ltr" placeholder="https://docs.google.com/spreadsheets/d/…">';
  h += '<div class="lbl">' + t('מי היה "A" באפליקציה הקודמת?') + '</div>' + chips('A', opts, S.form.A);
  h += '<div class="lbl">' + t('ומי היה "B"?') + '</div>' + chips('B', opts, S.form.B);
  h += '<div class="hint" id="impStatus"></div>';
  F.sheet(h);
};
F.runImport = function () {
  var f = S.form, m = fv('url').match(/\/d\/([\w-]{20,})/) || fv('url').match(/^([\w-]{30,})$/);
  if (!m) { F.toast(t('הקישור לא נראה נכון')); return; }
  if (!f.A || !f.B || f.A === f.B) { F.toast(t('צריך לבחור A ו-B שונים')); return; }
  var st = $('impStatus'); st.textContent = t('קוראת את הגיליון…');
  var okBtn = document.querySelector('#sheet [data-a=save]'); if (okBtn) okBtn.disabled = true;
  var who = function (x) { x = String(x || ''); return x === 'B' ? f.B : f.A; };
  var cby = function (x) { x = String(x || '').toLowerCase(); return x === 'b' || x === f.B ? f.B : f.A; };
  var dstr = function (v) { if (typeof v === 'number') { var d = new Date(Math.round((v - 25569) * 864e5)); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); } return String(v || '').replace(/^'/, '').slice(0, 10); };
  F.readOther(m[1]).then(function (tabs) {
    var rates = { ILS: 1 };
    (tabs['שערים'] || []).slice(1).forEach(function (r) { if (r[0] && num(r[1])) rates[String(r[0])] = num(r[1]); });
    var have = {}; S.shared.rows('expenses').forEach(function (e) { have[e.id] = 1; });
    var exps = [];
    Object.keys(tabs).filter(function (n) { return /^\d{4}-\d{2}$/.test(n) || n === 'הוצאות' || n === 'הוצאות (ארכיון)'; }).forEach(function (n) {
      tabs[n].slice(1).forEach(function (r) {
        var id = 'c_' + r[0]; if (!r[0] || have[id]) return; have[id] = 1;
        var amount = num(r[5]); if (!amount) return;
        var cur = String(r[6] || 'ILS'), rate = rates[cur] || 1;
        var paidBy = String(r[7] || 'A'), shA = num(r[8]), shB = num(r[9]);
        if (paidBy === 'AB') { var paidA = num(r[12]); shA = r2(amount - paidA + shA); shB = r2(amount - shA); paidBy = 'A'; }
        var sh = {}; sh[f.A] = r2(shA * rate); sh[f.B] = r2(shB * rate);
        var catTxt = String(r[4] || '') + ' ' + String(r[3] || '');
        var cat = ''; F.CATS.forEach(function (c) { if (!cat && catTxt.indexOf(c[2]) >= 0) cat = c[0]; });
        var d = dstr(r[2]); if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) d = /^\d{4}-\d{2}$/.test(n) ? n + '-01' : todayStr();
        exps.push({ id: id, date: d, desc: String(r[3] || ''), category: cat || F.guessCat(catTxt) || 'other', amount: amount, currency: cur, amountILS: r2(amount * rate), paidBy: who(paidBy), shares: sh, mode: 'import', note: String(r[14] || ''), createdBy: cby(r[16]), createdAt: String(r[1] || '') });
      });
    });
    var tk = tabs['משימות וקניות'] || [], shop = [], staples = [], tasks = [];
    var haveS = {}; ['shopping', 'staples', 'tasks'].forEach(function (n) { S.shared.rows(n).forEach(function (x) { haveS[x.id] = 1; }); });
    tk.slice(1).forEach(function (r) {
      var id = 'c_' + r[0], kind = String(r[2] || ''), done = r[8] === true || String(r[8]).toUpperCase() === 'TRUE';
      if (!r[0] || haveS[id] || !r[3]) return;
      var sc = ''; F.SHOPCATS.forEach(function (c) { if (!sc && String(r[5] || '').indexOf(c[2]) >= 0) sc = c[0]; });
      if (kind === 'staple') staples.push({ id: id, name: String(r[3]), emoji: '', qty: String(r[4] || ''), place: String(r[6] || ''), category: sc || 'other' });
      else if (kind === 'shop' && !done) shop.push({ id: id, name: String(r[3]), emoji: '', qty: String(r[4] || ''), place: String(r[6] || ''), category: sc || 'other', done: false, addedBy: cby(r[10]) });
      else if (kind === 'task' && !done) { var as = String(r[12] || ''); tasks.push({ id: id, title: String(r[3]), owner: as === 'A' ? f.A : as === 'B' ? f.B : 'all', createdBy: cby(r[10]), due: r[11] ? dstr(r[11]) : '', time: '', repeat: '', note: String(r[7] || ''), done: false }); }
    });
    st.textContent = tf('מייבאת {e} הוצאות, {s} קניות, {k} קבועים, {t} משימות…', { e: exps.length, s: shop.length, k: staples.length, t: tasks.length });
    var chunk = function (name, list) { var p = Promise.resolve(); for (var i = 0; i < list.length; i += 300) (function (part) { p = p.then(function () { return S.shared.appendMany(name, part); }); })(list.slice(i, i + 300)); return p; };
    return chunk('expenses', exps).then(function () { return chunk('shopping', shop); }).then(function () { return chunk('staples', staples); }).then(function () { return chunk('tasks', tasks); }).then(function () {
      F.close(); F.cacheSave(); F.render();
      F.celebrate('📥', t('הייבוא הסתיים'), { he: tf('{e} הוצאות, {s} קניות, {k} קבועים, {t} משימות. הכול פה.', { e: exps.length, s: shop.length, k: staples.length, t: tasks.length }), es: 'Mudanza terminada.' });
    });
  }).catch(function (e) { if (okBtn) okBtn.disabled = false; st.textContent = ''; F.handleErr(e); });
};
/* ---------- actions ---------- */
var A = {
  sync: function () { F.sync(); },
  settings: function () { F.settings(); },
  go: function (el) { F.go(el.getAttribute('data-v')); },
  tab: function (el) { var v = el.getAttribute('data-tab'); if (v === 'add') F.addSheet(); else { if (v === 'shop') S.shopView = 'list'; F.go(v); } },
  close: F.close,
  scrim: function (el, ev) { if (ev.target === el) F.close(); },
  celClose: function (el, ev) { { var c = $('celebrate'); c.classList.add('hide'); c.innerHTML = ''; } },
  chip: function (el) {
    setChip(el); var n = el.getAttribute('data-n');
    if (n === 'paidBy') F.paidUI();
    if (n === 'mode') F.splitUI(); else if (n === 'one' || n === 'paidBy') F.splitCalc(); else if (n === 'owner') updOwnerHint();
    if (n === 'timeC') { var ti = document.querySelector('#sheet [name=time]'); var cu = el.getAttribute('data-v') === '__'; ti.classList.toggle('hide', !cu); if (cu) { if (!ti.value) ti.value = '20:00'; try { ti.showPicker(); } catch (e) {} } else ti.value = el.getAttribute('data-v'); }
    if (n === 'due' && S.form) { var d = document.querySelector('#sheet [name=dueDate]'); if (d) { var c = el.getAttribute('data-v') === '__'; d.classList.toggle('hide', !c); if (c) { if (!d.value) d.value = addDays(todayStr(), 2); try { d.showPicker(); } catch (e) {} } else d.value = ''; } }
  },
  clearTime: function () { var i = document.querySelector('#sheet [name=time]'); if (i) i.value = ''; },
  save: function () {
    var k = S.form && S.form.kind;
    if (k === 'task') F.saveTask(); else if (k === 'money') F.saveMoney(); else if (k === 'exp') F.saveExpense(); else if (k === 'settle') F.saveSettle();
    else if (k === 'shop' || k === 'staple') F.saveShop(); else if (k === 'habit') F.saveHabit();
    else if (k === 'prompt') { var v = fv('p'); var cb = S.form.cb; F.close(); cb(v); }
    else if (k === 'invite') A.inviteSend();
    else if (k === 'import') F.runImport();
  },
  taskNew: function () { F.close(); F.taskForm(null, { due: S.view === 'tasks' ? '' : todayStr() }); },
  taskEdit: function (el) { if (el.getAttribute('data-k') === 'r') { var r = S.priv.find('reminders', el.getAttribute('data-id')); if (r) F.remForm(r); return; } var x = F.findTask(el.getAttribute('data-k'), el.getAttribute('data-id')); if (x) F.taskForm(x); },
  taskToggle: function (el) { var x = F.findTask(el.getAttribute('data-k'), el.getAttribute('data-id')); if (x) F.toggleTask(x); },
  taskDel: function () {
    var x = S.form.x; F.close();
    var p = x.kind === 'g' ? F.tasksApi.del(x.id).then(function () { S.gtasks = S.gtasks.filter(function (g) { return g.id !== x.id; }); }) : S.shared.remove('tasks', x.raw);
    F.run(p, t('נמחק')).catch(function () {});
  },
  tt: function (el) { S.tasksTab = el.getAttribute('data-t'); F.render(); },
  mt: function (el) { S.moneyTab = el.getAttribute('data-t'); store.set('fer.mt', S.moneyTab); F.render(); },
  money: function (el) { S.moneyTab = el.getAttribute('data-t'); store.set('fer.mt', S.moneyTab); S.month = monthKey(todayStr()); F.go('money'); },
  mon: function (el) { var n = Number(el.getAttribute('data-n')); var nm = F.shiftMonth(S.month, n); if (nm > monthKey(todayStr())) return; S.month = nm; F.render(); },
  moneyNew: function (el) { F.close(); F.moneyForm(null, el.getAttribute('data-k') || 'expense'); },
  incomeNew: function () { F.close(); F.moneyForm(null, 'income'); },
  moneyEdit: function (el) { var m = S.priv.find('money', el.getAttribute('data-id')); if (m) F.moneyForm(m); },
  moneyDel: function () { var m = S.form.m; F.close(); var undo = function () { F.run(S.priv.update('money', m, { deleted: '' })).catch(function () {}); }; F.run(S.priv.remove('money', m)).then(function () { F.toast(t('נמחק'), 4000, undo); }).catch(function () {}); },
  toShared: function () { var pre = { amount: fv('amount'), currency: fv('currency'), desc: fv('desc'), category: S.form.category, date: fv('date'), files: S.form.files }; F.expenseForm(null, pre); },
  toPersonal: function () { var pre = { amount: fv('amount'), currency: fv('currency'), desc: fv('desc'), category: S.form.category, date: fv('date'), files: S.form.files }; F.moneyForm(null, 'expense', pre); },
  expNew: function () { F.close(); if (F.members().length < 2) { F.toast(t('קודם מזמינים מישהו למרחב 👫')); } F.expenseForm(null); },
  expEdit: function (el) { var e = S.shared.find('expenses', el.getAttribute('data-id')); if (e) F.expenseForm(e); },
  expDel: function () { var e = S.form.e; F.close(); var undo = function () { F.run(S.shared.update('expenses', e, { deleted: '' })).catch(function () {}); }; F.run(S.shared.remove('expenses', e)).then(function () { F.toast(t('נמחק'), 4000, undo); }).catch(function () {}); },
  payer: function (el) {
    var e = el.getAttribute('data-e'), i = S.payers.indexOf(e);
    if (i >= 0) { if (S.payers.length > 1) S.payers.splice(i, 1); } else S.payers.push(e);
    F.render();
  },
  settle: function (el) { F.settleForm(el.getAttribute('data-from'), el.getAttribute('data-to'), el.getAttribute('data-amt')); },
  settleDel: function (el) { var s = S.shared.find('settlements', el.getAttribute('data-id')); if (s && confirm(t('למחוק את ההעברה?'))) F.run(S.shared.remove('settlements', s)).catch(function () {}); },
  staples: function () { S.shopView = 'staples'; F.render(); window.scrollTo(0, 0); },
  shopBack: function () { S.shopView = 'list'; S.lpStaple = null; F.render(); },
  shopToggle: function (el) { F.shopToggle(el.getAttribute('data-id')); },
  shopEdit: function (el) { var it = S.shared.find('shopping', el.getAttribute('data-id')); if (it) F.shopForm(it); },
  shopDel: function () { var it = S.form.it; F.close(); F.run(S.shared.remove('shopping', it)).catch(function () {}); },
  shopClear: function () {
    var b = F.shopItems().filter(function (i) { return i.done; });
    F.run(Promise.all(b.map(function (i) { return S.shared.remove('shopping', i); })), t('נוקה 🧹')).catch(function () {});
  },
  shopToExp: function () {
    var b = F.shopItems().filter(function (i) { return i.done; });
    F.expenseForm(null, { desc: b.slice(0, 4).map(function (i) { return i.name; }).join(', ') + (b.length > 4 ? '…' : ''), category: 'super' });
  },
  shopQuick: function () { F.close(); F.go('shop'); S.shopView = 'list'; F.render(); setTimeout(function () { var i = document.querySelector('[data-f=shopAdd] input'); if (i) i.focus(); }, 100); },
  makeStaple: function () { var it = S.form.it; F.close(); var id = uid(); F.run(S.shared.append('staples', { id: id, name: it.name, emoji: it.emoji, qty: it.qty, place: it.place, category: it.category }).then(function () { return S.shared.update('shopping', it, { stapleId: id }); }), t('נוסף לקבועים 📦')).catch(function () {}); },
  stapleCat: function (el) { S.stapleCat = el.getAttribute('data-c'); F.render(); },
  stapleToggle: function (el) { var st = S.shared.find('staples', el.getAttribute('data-id')); if (st) F.stapleAdd(st); },
  stapleLP: function (el) { var st = S.shared.find('staples', el.getAttribute('data-id')); if (!st) return; S.lpStaple = { id: st.id, qty: st.qty || '1' }; F.render(); },
  lpQty: function (el) { S.lpStaple.qty = stepQty(S.lpStaple.qty, Number(el.getAttribute('data-n'))); F.render(); },
  lpAdd: function () { var st = S.shared.find('staples', S.lpStaple.id); var q = S.lpStaple.qty; S.lpStaple = null; if (st) F.stapleAdd(st, q); },
  stapleEdit: function (el) { var st = S.shared.find('staples', el.getAttribute('data-id')); if (st) F.shopForm(null, st); },
  stapleNew: function () { F.shopForm(null, null); },
  stapleDel: function () { var st = S.form.st; F.close(); F.run(S.shared.remove('staples', st)).catch(function () {}); },
  habitTap: function (el) { var h = S.priv.find('habits', el.getAttribute('data-id')); if (!h) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); F.logHabit(h, num(h.step) || 1); },
  habitOpen: function (el) { var h = S.priv.find('habits', el.getAttribute('data-id')); if (h) F.habitSheet(h); },
  habitNew: function () { F.habitForm(null); },
  habitPick: function () { F.habitPick(); },
  habitEdit: function (el) { var h = S.priv.find('habits', el.getAttribute('data-id')); if (h) F.habitForm(h); },
  habitDel: function () { var h = S.form.h; if (!confirm(t('למחוק את ההרגל?'))) return; F.close(); F.run(S.priv.remove('habits', h)).catch(function () {}); },
  hAdd: function (el) { var h = S.priv.find('habits', el.getAttribute('data-id')); if (!h) return; F.logHabit(h, Number(el.getAttribute('data-v'))); if (!$('celebrate').innerHTML) F.habitSheet(h); },
  favToggle: function (el) { el.classList.toggle('on'); S.form.fav = el.classList.contains('on') ? '1' : ''; },
  budgetSet: function () { F.prompt(t('תקציב אישי חודשי'), t('סכום בשקלים (כולל החלק שלי במשותף)'), F.ps('budget', ''), function (v) { F.run(setSet(S.priv, 'budget', num(v))).catch(function () {}); }, 'num'); },
  sbudgetSet: function () { F.prompt(t('תקציב משותף חודשי'), t('סכום בשקלים'), F.ss('budget', ''), function (v) { F.run(setSet(S.shared, 'budget', num(v))).catch(function () {}); }, 'num'); },
  settleDay: function () { F.prompt(t('יום סגירת חשבון'), t('יום בחודש (1-28). פרננדה תזכיר בפוש, בשלב הבא.'), F.ss('settleDay', 1), function (v) { var d = Math.max(1, Math.min(28, Math.round(num(v)) || 1)); F.run(setSet(S.shared, 'settleDay', d)).catch(function () {}); }, 'num'); },
  homeToggle: function (el) { var k = el.getAttribute('data-k'); var home = Object.assign({ habits: true, agenda: true, tasks: true, money: true }, F.ps('home', {})); home[k] = !(home[k] !== false); el.classList.toggle('on', home[k]); setSet(S.priv, 'home', home).then(F.render, F.handleErr); },
  tone: function (el) { var v = el.getAttribute('data-v'); [].forEach.call(el.parentNode.children, function (b) { b.classList.toggle('on', b === el); }); setSet(S.priv, 'tone', v).then(F.render, F.handleErr); },
  ferEmoji: function (el) { var v = el.getAttribute('data-v'); setSet(S.priv, 'ferEmoji', v).then(function () { F.render(); F.settings(); }, F.handleErr); },
  ferEmojiAny: function () { F.prompt(t('הדמות של פרננדה'), t('כל אימוג׳י שבא לך'), F.ferEmoji(), function (v) { v = v.trim(); if (v) F.run(setSet(S.priv, 'ferEmoji', Array.from(v).slice(0, 4).join(''))).catch(function () {}); }); },
  lang: function (el) { F.lang = el.getAttribute('data-v'); store.set('fer.lang', F.lang); F.close(); F.render(); F.settings(); },
  profile: function () {
    var m = F.member(F.me());
    S.form = { kind: 'profile' };
    F.sheet(head(t('הפרופיל שלי')) + '<div class="grid2" style="grid-template-columns:70px 1fr;margin-top:12px"><input name="emoji" value="' + esc(m.emoji || '') + '" placeholder="🙂" style="text-align:center;font-size:22px"><input name="name" value="' + esc(m.name || '') + '"></div><div class="hint">' + t('האימוג׳י מופיע במקום האות הראשונה.') + '</div>');
    S.form.kind = 'profileSave';
  },
  invite: function () { if (!S.shared) return; F.inviteSheet(); },
  inviteSend: function () {
    var em = fv('email').toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(em)) { F.toast(t('מייל לא תקין')); return; }
    var link = location.origin + location.pathname + '?join=' + S.shared.id;
    F.shareBook(S.shared.id, em).then(function () {
      F.toast(t('שותף ✓ עכשיו שולחים את הקישור'));
      if (navigator.share) navigator.share({ title: 'Fernanda', text: t('הצטרפות לפרננדה 💁🏻‍♀️'), url: link }).catch(function () {});
      else A.copyLink({ getAttribute: function () { return link; } });
    }, F.handleErr);
  },
  copyLink: function (el) { var v = el.getAttribute('data-v'); (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(function () { F.toast(t('הועתק 📋')); }, function () { prompt('', v); }); },
  createShared: function (el) {
    el.disabled = true; el.textContent = '…';
    F.createBook('Fernanda – משותף', F.SHARED, 'shared').then(function (id) { return setSet(S.priv, 'sharedId', id).then(function () { store.set('fer.shared.' + F.me(), id); S.sharedErr = 0; return F.sync(true); }); }).catch(function (e) { el.disabled = false; el.textContent = t('יצירה'); F.handleErr(e); });
  },
  importCasita: function () { F.importSheet(); },
  react: function (el) { F.react(el.getAttribute('data-t'), el.getAttribute('data-v')); },
  commentDel: function (el) { var c = S.shared.find('comments', el.getAttribute('data-id')); var tg = el.getAttribute('data-t'); if (c) { F.run(S.shared.remove('comments', c)).then(function () { F.refreshThread(tg); }).catch(function () {}); F.refreshThread(tg); } },
  seenAll: function () { store.set('fer.seen.' + F.me(), String(Date.now())); F.render(); },
  openTarget: function (el) {
    var p = String(el.getAttribute('data-t') || '').split(':'), id = p.slice(1).join(':');
    if (p[0] === 'exp') { var e = S.shared.find('expenses', id); if (e) F.expenseForm(e); }
    else if (p[0] === 'task') { var x = F.findTask('s', id); if (x) F.taskForm(x); }
    else if (p[0] === 'shop') { var it = S.shared.find('shopping', id); if (it) F.shopForm(it); }
    else F.go('shop');
  },
  fileRm: function (el) { S.form.files.splice(Number(el.getAttribute('data-i')), 1); $('filesBox').innerHTML = F.filesHtml(S.form.files, true); },
  logout: function () { if (confirm(t('להתנתק?'))) F.logout(); }
};
F.A = A;

/* profile save rides on the generic save button */
var _save = A.save;
A.save = function () {
  if (S.form && S.form.kind === 'profileSave') {
    var m = F.member(F.me()), name = fv('name'), emo = fv('emoji');
    F.close(); if (m._r) F.run(S.shared.update('members', m, { name: name || m.name, emoji: emo })).catch(function () {});
    return;
  }
  _save();
};

/* ---------- events ---------- */
document.addEventListener('click', function (ev) {
  if (F._lpFired) { F._lpFired = false; ev.preventDefault(); return; }
  var el = ev.target.closest('[data-a]'); if (!el) return;
  var a = el.getAttribute('data-a'); if (!A[a]) return;
  if (el.tagName === 'A') return;
  if (a === 'scrim' || a === 'celClose') { if (ev.target === el || (a === 'celClose' && ev.target.closest('button'))) A[a](el, ev); return; }
  ev.preventDefault();
  A[a](el, ev);
});
document.addEventListener('submit', function (ev) {
  var f = ev.target.getAttribute('data-f'); if (!f) return;
  ev.preventDefault();
  var inp = ev.target.querySelector('[name=q]'), v = inp ? inp.value.trim() : '';
  if (!v) return;
  if (f === 'quickTask') {
    var w = F.parseWhen(v);
    var owner = S.tasksTab === 'shared' && F.others().length ? 'all' : F.me();
    S.form = { kind: 'task', x: null, owner: owner, due: w.due, time: w.time, repeat: '' };
    var toG = owner === F.me() && !S.tasksErr, me = F.me();
    var p = toG ? F.tasksApi.add({ title: w.text || v, due: w.due }).then(function (g) { S.gtasks.push(g); if (w.time) return F.setMeta(g.id, w.time, ''); })
      : S.shared.append('tasks', { id: uid(), title: w.text || v, owner: owner, createdBy: me, due: w.due, time: w.time, repeat: '', done: false });
    inp.value = ''; F.run(p).catch(function () {});
  } else if (f === 'shopAdd') { inp.value = ''; F.addShop(v); }
  else if (f === 'quickAdd') { F.commitQuick(v); }
  else if (f === 'comment') { inp.value = ''; F.comment(ev.target.getAttribute('data-t'), v); }
  else if (f === 'joinLink') {
    var m = v.match(/join=([\w-]{20,})/) || v.match(/\/d\/([\w-]{20,})/) || v.match(/^([\w-]{30,})$/);
    if (!m) { F.toast(t('הקישור לא נראה נכון')); return; }
    setSet(S.priv, 'sharedId', m[1]).then(function () { store.set('fer.shared.' + F.me(), m[1]); S.sharedErr = 0; return F.sync(true); }, F.handleErr);
  }
});
document.addEventListener('change', function (ev) {
  if (ev.target.id !== 'fileIn' || !S.form) return;
  var files = [].slice.call(ev.target.files || []); if (!files.length) return;
  var f = S.form, hint = $('filesHint');
  var shareWith = [];
  if (hint) hint.textContent = '⏳ ' + t('מעלה…');
  Promise.all(files.map(function (fl) { return F.uploadFile(fl, shareWith); })).then(function (res) {
    if (S.form !== f) return;
    f.files = (f.files || []).concat(res);
    $('filesBox').innerHTML = F.filesHtml(f.files, true); if (hint) hint.textContent = '';
  }, function (e) { if (hint) hint.textContent = ''; F.handleErr(e); });
});
document.addEventListener('input', function (ev) {
  if (ev.target.id === 'stapleQ') { S.stapleQ = ev.target.value; var pos = ev.target.selectionStart; F.render(); var i = $('stapleQ'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (e) {} } }
});
/* long press */
(function () {
  var timer, start, target;
  document.addEventListener('pointerdown', function (ev) {
    var el = ev.target.closest('[data-lp]'); if (!el) return;
    target = el; start = [ev.clientX, ev.clientY];
    timer = setTimeout(function () {
      var a = el.getAttribute('data-lp'); F._lpFired = true;
      if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {}
      if (A[a]) A[a](el);
      setTimeout(function () { F._lpFired = false; }, 600);
    }, 480);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { document.addEventListener(n, function () { clearTimeout(timer); }); });
  document.addEventListener('pointermove', function (ev) { if (start && (Math.abs(ev.clientX - start[0]) > 10 || Math.abs(ev.clientY - start[1]) > 10)) clearTimeout(timer); });
  document.addEventListener('contextmenu', function (ev) { if (ev.target.closest('[data-lp]')) ev.preventDefault(); });
})();
/* pull to refresh */
(function () {
  var y0 = null, dy = 0;
  document.addEventListener('touchstart', function (ev) { if (window.scrollY <= 0 && !document.querySelector('#sheet:not(.hide)')) { y0 = ev.touches[0].clientY; dy = 0; } else y0 = null; }, { passive: true });
  document.addEventListener('touchmove', function (ev) { if (y0 == null) return; dy = ev.touches[0].clientY - y0; var p = $('ptr'); if (p) p.style.height = dy > 20 ? Math.min(40, dy / 3) + 'px' : '0'; }, { passive: true });
  document.addEventListener('touchend', function () { var p = $('ptr'); if (p) p.style.height = '0'; if (y0 != null && dy > 90) F.sync(); y0 = null; });
})();
/* refresh when coming back to the app */
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'visible' && S.ready && Date.now() - S.lastSync > 60000) {
    if (!tokenValid(5 * 60000)) F.needLogin(); else F.sync(true);
  }
});

/* ---------- language on static parts ---------- */
F.applyLang = function () {
  document.documentElement.lang = F.lang;
  [].forEach.call(document.querySelectorAll('[data-i18n]'), function (el) { if (!el._he) el._he = el.textContent; el.textContent = t(el._he); });
};

/* ---------- login & boot ---------- */
/* iOS home-screen app: Google may open in an in-app window that shares this app's storage.
   When the login finishes there, the app itself notices the new token and continues. */
function tokenArrived() {
  var l = $('login');
  if (!l || l.classList.contains('hide') || !tokenValid() || F.missingScopes().length) return;
  if (Date.now() - Number(store.get('fer.reloadAt') || 0) < 10000) return;
  store.set('fer.reloadAt', String(Date.now())); location.reload();
}
setInterval(tokenArrived, 1500);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') tokenArrived(); });
F.showLogin = function (msg) {
  var el = $('login'); el.classList.remove('hide');
  $('loginMsg').textContent = msg || '';
  if (!F.configured()) $('loginMsg').textContent = 'config.js: clientId missing';
  [].forEach.call(el.querySelectorAll('[data-lang]'), function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === F.lang); });
  F.applyLang();
};
F.needLogin = function () {
  var last = Number(store.get('fer.silentAt') || 0);
  if (F.auth().email && Date.now() - last > 120000 && !document.querySelector('#sheet:not(.hide)')) { F.startLogin(true); return; }
  F.showLogin(t('ההתחברות פגה. לחיצה אחת וחוזרים.'));
};
F.boot = function () {
  $('loginBtn').onclick = function () { F.startLogin(false); };
  [].forEach.call(document.querySelectorAll('[data-lang]'), function (b) { b.onclick = function () { F.lang = b.getAttribute('data-lang'); store.set('fer.lang', F.lang); F.showLogin($('loginMsg').textContent); }; });
  var r = F.handleRedirect();
  if (r && r.error) {
    if (r.error === 'interaction_required' || r.error === 'login_required' || r.error === 'consent_required') { F.showLogin(); return; }
    F.showLogin('⚠️ ' + r.error); return;
  }
  if (!tokenValid()) {
    if (F.auth().email && F.configured() && Date.now() - Number(store.get('fer.silentAt') || 0) > 120000) { F.startLogin(true); return; }
    F.showLogin(); return;
  }
  var miss = F.missingScopes();
  if (miss.length) { F.showLogin(t('צריך לאשר את כל ההרשאות (גיליונות, דרייב, משימות). עוד ניסיון, והפעם לסמן הכול.')); return; }
  $('login').classList.add('hide');
  // after a fresh Google redirect, always re-check who logged in (another account may have been chosen)
  var prevEmail = F.auth().email;
  var p = (r && r.ok) || !prevEmail ? F.userinfo().then(function () {
    if (prevEmail && prevEmail !== F.auth().email) { store.del('fer.cache'); S.priv = null; S.shared = null; S.gtasks = []; }
  }) : Promise.resolve();
  p.then(function () {
    if (F.cacheLoad()) { S.ready = true; F.render(); F.sync(true); }
    else { $('app').innerHTML = '<div class="top"><div class="logo">Fernanda<b>.</b></div></div>' + F.ferHtml({ he: t('רגע, אני מסדרת את הניירת.'), es: 'Un segundito.' }); F.sync(true); }
    // refresh the token quietly before it expires while the app is open
    setInterval(function () { if (!tokenValid(4 * 60000) && document.visibilityState === 'visible' && !document.querySelector('#sheet:not(.hide)')) F.needLogin(); }, 60000);
  }).catch(function (e) { if (e.auth) F.needLogin(); else F.handleErr(e); });
};
if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
document.addEventListener('DOMContentLoaded', F.boot);
