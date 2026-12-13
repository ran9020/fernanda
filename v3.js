/* Fernanda · v3: view before edit · swipe-delete everywhere · header + sync dot · inbox · calendar & activity tiles · tab badges · iOS-style settings · long-press menu · multi-select · empty states */
(function () {
  var css = [
    '.top .hdr{display:flex;gap:8px;align-items:center}',
    '.avatar{position:relative;overflow:visible!important}',
    '.sdot{position:absolute;bottom:-3px;inset-inline-start:-3px;width:14px;height:14px;border-radius:50%;border:2.5px solid var(--bg);background:#3FB07A;cursor:pointer}',
    '.sdot.busy{background:#F2A33A}.sdot.off{background:#D9534F}',
    '@media (prefers-reduced-motion:no-preference){.sdot.busy{animation:sdp 1s ease-in-out infinite}}@keyframes sdp{50%{opacity:.4}}',
    '.abadge{position:absolute;top:-6px;inset-inline-start:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--bur);color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid var(--bg);cursor:pointer}',
    '.tabbar button{position:relative}.tbadge{position:absolute;top:2px;inset-inline-end:22%;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:var(--yel);color:var(--ink);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}',
    '.vhero{font-size:30px;font-weight:900;margin:4px 0 2px}.vsub{color:var(--muted);font-size:14px}',
    '.vrow{display:flex;gap:10px;padding:9px 0;border-top:1.5px dashed var(--dash);align-items:baseline}.vrow:first-child{border-top:0}.vrow .k{min-width:84px;color:var(--muted);font-size:13px;font-weight:700}.vrow .v{flex:1;min-width:0}',
    '.vnote{white-space:pre-wrap;line-height:1.6;font-size:15px}',
    '.vacts{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:8px;margin-top:14px}.vacts .btn{margin:0}',
    '.tile.wide{grid-column:span 2}.tile.r2{grid-row:span 2}.tile.r3{grid-row:span 3}.tile.r4{grid-row:span 4}.tile.r5{grid-row:span 5}',
    '.tile .cweek{border:0;padding:0;margin:0;background:transparent}.tile .clist{max-height:none}',
    '.tile.act .row{padding:6px 0}',
    '.ios .grp{background:#fff;border:2.5px solid var(--ink);border-radius:18px;overflow:hidden;margin-top:12px}',
    '.ios .irow{display:flex;align-items:center;gap:12px;width:100%;padding:11px 14px;border-top:1px solid var(--dash);text-align:start;background:none}.ios .irow:first-child{border-top:0}',
    '.ios .ic{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}',
    '.ios .irow .grow{font-weight:700}.ios .irow .sum{color:var(--muted);font-size:13px;font-weight:400;display:block}',
    '.setback{font-weight:800;color:var(--bur);background:none;padding:6px 0}',
    '.lpmenu .btn{text-align:start;justify-content:flex-start}',
    '.selbar{position:fixed;inset-inline:16px;bottom:calc(96px + var(--safe-b,0px));z-index:30;background:var(--ink);color:var(--bg);border-radius:18px;padding:10px 12px;display:flex;gap:8px;align-items:center;max-width:488px;margin:0 auto}',
    '.selbar .btn{margin:0;width:auto;height:40px;padding:0 12px}',
    '.row.sel{background:#FFF1C9}.selck{width:24px;height:24px;border:2.5px solid var(--ink);border-radius:8px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:900}',
    '.emptyx{text-align:center;padding:18px 8px}.emptyx .f{font-size:34px}.emptyx p{margin:6px 0 12px;color:var(--muted)}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var NL = function (s) { return esc(s || ''); };

  /* ======================= records: one map from data-a to the row behind it ======================= */
  F.recOf = function (el) {
    var b = el.matches && el.matches('[data-a]') ? el : null;
    var cand = el.querySelectorAll ? [el].concat([].slice.call(el.querySelectorAll('[data-a][data-id]'))) : [el];
    for (var i = 0; i < cand.length; i++) {
      var c = cand[i], a = c.getAttribute && c.getAttribute('data-a'), id = c.getAttribute && c.getAttribute('data-id'); if (!a || !id) continue;
      if (/^(shopToggle|shopEdit|superChk)$/.test(a)) { var it = S.shared && S.shared.find('shopping', id); if (it) return { kind: 'shop', book: S.shared, tab: 'shopping', r: it }; }
      if (/^(taskToggle|taskEdit)$/.test(a)) { var k = c.getAttribute('data-k'); if (k === 'r') { var rr = S.priv.find('reminders', id); if (rr) return { kind: 'rem', book: S.priv, tab: 'reminders', r: rr }; } var x = F.findTask(k, id); if (x) return { kind: 'task', x: x, r: x.raw || x }; }
      if (a === 'expEdit') { var e = S.shared && S.shared.find('expenses', id); if (e) return { kind: 'exp', book: S.shared, tab: 'expenses', r: e }; }
      if (a === 'moneyEdit') { var m = S.priv && S.priv.find('money', id); if (m) return { kind: 'money', book: S.priv, tab: 'money', r: m }; }
      if (/^(stapleEdit|stapleToggle)$/.test(a)) { var sp = S.shared && S.shared.find('staples', id); if (sp) return { kind: 'staple', book: S.shared, tab: 'staples', r: sp }; }
      if (a === 'remEdit') { var rm = S.priv && S.priv.find('reminders', id); if (rm) return { kind: 'rem', book: S.priv, tab: 'reminders', r: rm }; }
      if (a === 'calOpen') return { kind: 'cal', id: id };
    }
    return null;
  };
  var myDel = function (id) { try { var l = JSON.parse(store.get('fer.myDel') || '[]'); l.push(String(id)); store.set('fer.myDel', JSON.stringify(l.slice(-200))); } catch (e) {} };
  F.delRec = function (rec) {
    if (!rec) return;
    if (rec.kind === 'cal') { F.calOpen(rec.id); return; }
    var label = rec.r.title || rec.r.name || rec.r.desc || '';
    if (rec.kind === 'task' && rec.x.kind === 'g') {
      var g = rec.x;
      F.run(F.tasksApi.del(g.id).then(function () { S.gtasks = S.gtasks.filter(function (y) { return y.id !== g.id; }); })).then(function () {
        F.render(); F.undoToast(tf('נמחק: {n}', { n: label }), function () { F.run(F.tasksApi.add({ title: g.title, notes: g.note || '', due: g.due || '' }).then(function (n) { S.gtasks.push(n); if (g.time || g.repeat) return F.setMeta(n.id, g.time || '', g.repeat || '', g.files || []); })).then(function () { F.render(); }).catch(function () {}); });
      }).catch(function () {});
      return;
    }
    var book = rec.book || S.shared, tab = rec.tab || 'tasks', r = rec.r;
    if (rec.kind === 'task') { book = S.shared; tab = 'tasks'; }
    myDel(r.id);
    var long = rec.kind === 'exp' && r.createdBy && r.createdBy !== F.me();
    F.run(book.remove(tab, r)).then(function () {
      F.close(); F.render();
      F.undoToast(tf('נמחק: {n}', { n: label }), function () { F.run(book.update(tab, r, { deleted: '' })).then(function () { F.render(); }).catch(function () {}); }, long ? 10000 : 5000);
    }).catch(function () {});
  };
  F.undoToast = function (msg, fn, ms) {
    var old = document.getElementById('undoT'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'undoT'; d.className = 'undobar'; d.innerHTML = '<span class="grow">' + esc(msg) + '</span><button class="link">' + t('בטל') + '</button>';
    d.querySelector('button').onclick = function () { d.remove(); fn(); };
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, ms || 5000);
  };
  /* swipe: any row that maps to a record */
  F.swipeDel = function (row) { F.delRec(F.recOf(row)); };
  /* ======================= view before edit ======================= */
  var E = {}; ['expEdit', 'moneyEdit', 'taskEdit', 'shopEdit', 'stapleEdit', 'remEdit'].forEach(function (k) { E[k] = F.A[k]; });
  var vrow = function (k, v) { return v ? '<div class="vrow"><span class="k">' + k + '</span><span class="v">' + v + '</span></div>' : ''; };
  var catNames = function (c, list) { return (F.catIds ? F.catIds(c) : [c]).filter(Boolean).map(function (k) { var x = catOf(list, k); return esc(x[1] + ' ' + t(x[2])); }).join(' · '); };
  var dateFull = function (d) { if (!d) return ''; var x = new Date(d + 'T12:00:00'); return esc((F.dateLabel ? F.dateLabel(d) : d) + ' · ' + x.getDate() + '.' + (x.getMonth() + 1) + '.' + x.getFullYear()); };
  var REP = { day: 'כל יום', week: 'כל שבוע', week2: 'כל שבועיים', month: 'כל חודש', month2: 'כל חודשיים', month3: 'כל 3 חודשים' };
  F.viewSheet = function (o) {
    S.form = { kind: 'view', rec: o.rec, edit: o.edit };
    var h = '<div class="sheet-h"><button class="x" data-a="close">' + t('סגירה') + '</button><span class="h-font">' + (o.icon || '') + '</span><button class="ok" data-a="vEdit">✏️ ' + t('עריכה') + '</button></div>';
    h += '<div class="vhero">' + o.title + '</div>' + (o.sub ? '<div class="vsub">' + o.sub + '</div>' : '');
    h += '<div class="card">' + o.rows.join('') + '</div>';
    if (o.note) h += '<div class="lbl">📝 ' + t('הערה') + '</div><div class="card vnote" style="margin-top:0">' + NL(o.note) + '</div>';
    if (o.files && o.files.length && F.filesHtml) h += '<div class="lbl">📎 ' + t('קבצים') + '</div>' + F.filesHtml(o.files, false);
    if (o.thread && F.threadHtml) h += F.threadHtml(o.thread);
    h += '<div class="vacts">' + (o.acts || []).join('') + '<button class="btn wh" data-a="vDel" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button></div>';
    F.sheet(h);
  };
  F.A.vEdit = function () { var f = S.form; if (!f || f.kind !== 'view') return; var fn = f.edit; F.close(); setTimeout(fn, 30); };
  F.A.vDel = function () { var f = S.form; if (f && f.kind === 'view') F.delRec(f.rec); };
  F.A.vToggle = function () {
    var f = S.form; if (!f || f.kind !== 'view') return; var rec = f.rec; F.close();
    if (rec.kind === 'task') F.toggleTask(rec.x); else if (rec.kind === 'shop') F.shopToggle(rec.r.id);
  };
  F.A.expEdit = function (el) {
    var e = S.shared.find('expenses', el.getAttribute('data-id')); if (!e) return;
    var amt = num(e.amount), cur = e.currency || 'ILS', paid = F.paidOf ? F.paidOf(e) : {}, sh = e.shares || {};
    var split = Object.keys(sh).map(function (k) { return esc(F.member(k).name || k) + ' ' + money(num(sh[k]), cur); }).join(' · ');
    var payer = Object.keys(paid).filter(function (k) { return paid[k] > 0; }).map(function (k) { return esc(F.member(k).name || k) + (Object.keys(paid).length > 1 ? ' ' + money(paid[k], 'ILS') : ''); }).join(' + ');
    F.viewSheet({ rec: { kind: 'exp', book: S.shared, tab: 'expenses', r: e }, edit: function () { E.expEdit(el); }, icon: '☕️ ' + t('הוצאה משותפת'),
      title: money(amt, cur), sub: esc(e.desc || ''),
      rows: [vrow(t('תאריך'), dateFull(e.date)), vrow(t('קטגוריה'), catNames(e.category, F.CATS)), vrow(t('שילם/ה'), payer), vrow(t('חלוקה'), split), vrow(t('אמצעי'), F.methodLabel ? esc(F.methodLabel(e.method)) : ''), vrow(t('אירוע'), esc(e.event || '')), vrow(t('נרשם ע״י'), e.createdBy ? esc(F.member(e.createdBy).name) : ''), cur !== 'ILS' ? vrow('₪', money(num(e.amountILS), 'ILS')) : ''],
      note: e.note, files: e.files, thread: 'exp:' + e.id });
  };
  F.A.moneyEdit = function (el) {
    var m = S.priv.find('money', el.getAttribute('data-id')); if (!m) return;
    var inc = m.kind === 'income';
    F.viewSheet({ rec: { kind: 'money', book: S.priv, tab: 'money', r: m }, edit: function () { E.moneyEdit(el); }, icon: inc ? '💰 ' + t('הכנסה') : '🔒 ' + t('הוצאה אישית'),
      title: (inc ? '+' : '') + money(num(m.amount), m.currency || 'ILS'), sub: esc(m.desc || ''),
      rows: [vrow(t('תאריך'), dateFull(m.date)), vrow(t('קטגוריה'), catNames(m.category, inc ? F.INCOME : F.CATS)), vrow(t('אמצעי'), F.methodLabel ? esc(F.methodLabel(m.method)) : ''), vrow('🔁', m.recId ? t('הוצאה קבועה') : '')],
      note: m.note, files: m.files });
  };
  F.A.taskEdit = function (el) {
    if (el.getAttribute('data-k') === 'r') return F.A.remEdit(el);
    var x = F.findTask(el.getAttribute('data-k'), el.getAttribute('data-id')); if (!x) return;
    var who = x.owner === 'all' ? '👫 ' + t('שנינו') : x.owner === F.me() ? t('שלי') : esc(F.member(x.owner).name);
    F.viewSheet({ rec: { kind: 'task', x: x, r: x.raw || x }, edit: function () { E.taskEdit(el); }, icon: x.done ? '☑️' : '✅',
      title: esc(x.title), sub: x.done ? t('בוצע ✓') : '',
      rows: [vrow(t('של מי'), who), vrow(t('עד מתי'), x.due ? dateFull(x.due) : ''), vrow(t('שעה'), esc(x.time || '')), vrow(t('חוזרת'), x.repeat ? esc(t(REP[x.repeat] || x.repeat)) : ''), vrow(t('נשמרת ב־'), x.kind === 'g' ? 'Google Tasks' : 'Fernanda')],
      note: x.note, files: x.files, thread: x.kind === 's' ? 'task:' + x.id : '',
      acts: ['<button class="btn" data-a="vToggle">' + (x.done ? '↩️ ' + t('לא בוצע') : '✓ ' + t('בוצע')) + '</button>'] });
  };
  F.A.shopEdit = function (el) {
    var it = S.shared.find('shopping', el.getAttribute('data-id')); if (!it) return;
    var c = catOf(F.SHOPCATS, it.category);
    F.viewSheet({ rec: { kind: 'shop', book: S.shared, tab: 'shopping', r: it }, edit: function () { E.shopEdit(el); }, icon: '🛒',
      title: esc((it.emoji || c[1]) + ' ' + it.name), sub: it.done ? t('נקנה ✓') : '',
      rows: [vrow(t('כמות'), F.qFmt ? esc(F.qFmt(F.qParse(it.qty))) : esc(it.qty || '')), vrow(t('קטגוריה'), esc(c[1] + ' ' + t(c[2]))), vrow(t('איפה'), esc(F.placesOf ? F.placesOf(it).join(' / ') : it.place || '')), vrow(t('הוסיף/ה'), it.addedBy ? esc(F.member(it.addedBy).name) : '')],
      thread: 'shop:' + it.id,
      acts: ['<button class="btn" data-a="vToggle">' + (it.done ? '↩️ ' + t('לא נקנה') : '✓ ' + t('נקנה')) + '</button>'] });
  };
  F.A.stapleEdit = function (el) {
    var sp = S.shared.find('staples', el.getAttribute('data-id')); if (!sp) return;
    var c = catOf(F.SHOPCATS, sp.category);
    F.viewSheet({ rec: { kind: 'staple', book: S.shared, tab: 'staples', r: sp }, edit: function () { E.stapleEdit(el); }, icon: '📦 ' + t('מוצר קבוע'),
      title: esc((sp.emoji || c[1]) + ' ' + sp.name),
      rows: [vrow(t('כמות'), F.qFmt ? esc(F.qFmt(F.qParse(sp.qty))) : esc(sp.qty || '')), vrow(t('קטגוריה'), esc(c[1] + ' ' + t(c[2]))), vrow(t('איפה'), esc(F.placesOf ? F.placesOf(sp).join(' / ') : ''))],
      acts: ['<button class="btn" data-a="stapleToggle" data-id="' + esc(sp.id) + '">' + t('נגמר +') + '</button>'] });
  };
  F.A.remEdit = function (el) {
    var r = S.priv.find('reminders', el.getAttribute('data-id')); if (!r) return;
    var names = (F.lang === 'es' ? ['D', 'L', 'M', 'X', 'J', 'V', 'S'] : ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']), days = (r.days || []);
    F.viewSheet({ rec: { kind: 'rem', book: S.priv, tab: 'reminders', r: r }, edit: function () { E.remEdit(el); }, icon: '⏰ ' + t('תזכורת'),
      title: esc(r.title), sub: r.active === false ? t('כבויה') : '',
      rows: [vrow(t('שעה'), esc((F.remTimes ? F.remTimes(r) : [r.time]).join(' · '))), vrow(t('ימים'), r.date ? dateFull(r.date) : days.length === 7 ? t('כל יום') : esc(days.map(function (i) { return names[i]; }).join(' '))), vrow(t('פרטית'), r.private ? '🔒' : '')] });
  };

  /* ======================= header: avatar on the right, Fernanda on the left, sync dot, inbox badge ======================= */
  var pend = 0;
  var _run = F.run;
  F.run = function (p, msg) { pend++; F.renderTop(); var q = _run.apply(this, arguments); var done = function () { pend = Math.max(0, pend - 1); F.renderTop(); }; if (q && q.then) q.then(done, function () { done(); }); else done(); return q; };
  F.renderTop = function () {
    var d = $('syncBtn'); if (!d) return;
    d.classList.toggle('busy', !!S.syncing || pend > 0); d.classList.toggle('off', navigator.onLine === false);
    d.title = navigator.onLine === false ? t('אין חיבור') : S.syncing || pend ? t('שומר…') : t('הכול נשמר ✓');
  };
  window.addEventListener('online', function () { F.renderTop(); }); window.addEventListener('offline', function () { F.renderTop(); });
  F.topbar = function (title) {
    var a = F.auth(), m = F.member(F.me());
    var av = a.picture ? '<img src="' + esc(a.picture) + '" alt="" referrerpolicy="no-referrer">' : esc(m.emoji || String(m.name || '?').charAt(0));
    var n = F.activity ? F.activity().length : 0;
    return '<div class="top"><div class="hdr"><button class="avatar" data-a="settings" aria-label="' + t('הגדרות') + '">' + av + '<span class="sdot' + (S.syncing ? ' busy' : '') + '" id="syncBtn" data-a="sync" role="button" aria-label="' + t('רענון') + '"></span>' + (n ? '<span class="abadge" data-a="inbox" role="button" aria-label="' + t('מה חדש') + '">' + (n > 9 ? '9+' : n) + '</span>' : '') + '</button>' +
      '<button class="icon-btn" data-a="gSearch" aria-label="' + t('חיפוש') + '">🔍</button></div>' +
      (title ? '<div class="title">' + title + '</div>' : '<div class="logo">Fernanda<b>.</b></div>') + '</div><div class="ptr" id="ptr">' + t('משחררים לרענון…') + '</div>';
  };
  /* inbox */
  var _act = F.activity;
  F.activity = function () {
    var out = _act.apply(this, arguments); if (!S.shared || F.members().length < 2) return out;
    var me = F.me(), since = Math.max(Date.now() - 3 * 864e5, Number(store.get('fer.seen.' + me) || 0)), mine = [];
    try { mine = JSON.parse(store.get('fer.myDel') || '[]'); } catch (e) {}
    var other = F.others()[0];
    S.shared.rows('expenses').forEach(function (e) {
      var at = Date.parse(e.updatedAt || ''); if (!e.deleted || !(at > since) || mine.indexOf(String(e.id)) >= 0) return;
      out.push({ at: at, by: other ? other.email : '', target: '', icon: '🗑️', text: tf('נמחקה: {d} · {a}', { d: e.desc || '', a: money(num(e.amountILS || e.amount), 'ILS') }) });
    });
    return out.sort(function (a, b) { return b.at - a.at; });
  };
  F.inboxRows = function (n) {
    var list = F.activity();
    return list.slice(0, n || 50).map(function (a) {
      return '<div class="row">' + F.face(a.by, 30) + '<button class="grow" style="text-align:start" data-a="openTarget" data-t="' + esc(a.target) + '"><div class="t">' + esc(a.icon) + ' ' + esc(a.text) + '</div><div class="s">' + esc(F.member(a.by).name || '') + ' · ' + esc(F.agoLabel(a.at)) + '</div></button>' + (a.target ? '<button class="chip' + (F.comments(a.target).some(function (c) { return c.kind === 'react' && c.by === F.me() && c.text === '❤️'; }) ? ' on' : '') + '" data-a="react" data-t="' + esc(a.target) + '" data-v="❤️" style="padding:4px 9px">❤️</button>' : '') + '</div>';
    }).join('');
  };
  F.A.inbox = function () {
    var rows = F.inboxRows(); S.form = { kind: 'inbox' };
    F.sheet(head('👀 ' + t('מה חדש'), false) + (rows ? '<div class="card">' + rows + '</div><button class="btn" data-a="seenAll">✓ ' + t('ראיתי הכול') + '</button>' : '<div class="emptyx"><div class="f">' + esc(F.ferEmoji ? F.ferEmoji() : '💁🏻‍♀️') + '</div><p>' + t('אין חדש. שקט פה.') + '</p></div>'));
  };
  var _seen = F.A.seenAll;
  F.A.seenAll = function () { var r = _seen ? _seen.apply(this, arguments) : null; if (S.form && S.form.kind === 'inbox') F.close(); F.render(); return r; };

  /* ======================= tab badges ======================= */
  F.tabBadges = function () {
    var set = function (tab, n) {
      var b = document.querySelector('.tabbar [data-tab="' + tab + '"]'); if (!b) return;
      var x = b.querySelector('.tbadge'); if (!n) { if (x) x.remove(); return; }
      if (!x) { x = document.createElement('b'); x.className = 'tbadge'; b.appendChild(x); } x.textContent = n > 99 ? '99+' : n;
    };
    try { set('tasks', F.todayTasks ? F.todayTasks().filter(function (y) { return !y.done; }).length : 0); set('shop', S.shared ? F.shopItems().filter(function (i) { return !i.done; }).length : 0); } catch (e) {}
  };

  /* ======================= home: "later today", calendar & activity as tiles ======================= */
  F.TILES.next.n = 'בהמשך היום'; F.TILES.next.d = 'הדבר הבא ביומן';
  F.TILES.cal = { e: '📅', n: 'היומן', d: '7 ימים, לחיצה על יום', def: 'l', cat: 'today' };
  F.TILES.act = { e: '👀', n: 'מה חדש', d: 'מה מרטין הוסיף או שינה', def: 'm', cat: 'together', ok: function () { return F.members().length > 1; } };
  var _board = F.board;
  F.board = function () {
    var b = _board.apply(this, arguments);
    if (S.priv) {
      var ch = false;
      if (!store.get('fer.bv3cal')) { store.set('fer.bv3cal', '1'); if (!b.some(function (x) { return x.t === 'cal'; })) { b.push({ t: 'cal', s: 'l' }); ch = true; } }
      if (!store.get('fer.bv3act') && F.members().length > 1) { store.set('fer.bv3act', '1'); if (!b.some(function (x) { return x.t === 'act'; })) { b.push({ t: 'act', s: 'm' }); ch = true; } }
      if (ch) try { F.boardSave(b); } catch (e) {}
    }
    return b;
  };
  var kindLabel = { cal: 'פגישה', r: 'תזכורת', t: 'משימה', s: 'משימה', g: 'משימה' };
  var _tile = F.tileHtml;
  F.tileHtml = function (x, i, edit, focus) {
    var h = _tile.apply(this, arguments), s = x.s || (F.tileMeta(x.t) || {}).def;
    var inject = function (body, cls) { var k = h.lastIndexOf('</div>'); h = h.slice(0, k) + body + h.slice(k); h = h.replace('class="tile ' + s, 'class="tile ' + s + ' ' + cls); h = h.replace(/ data-a="[a-zA-Z]+"( data-v="[^"]*")?( data-t="[^"]*")? data-lp="boardEdit"/, ' data-lp="boardEdit"'); };
    if (x.t === 'next') {
      var ag = F.agendaLater(), lbl = function (a) { return (a.kind && kindLabel[a.kind] ? t(kindLabel[a.kind]) + ': ' : '') + (a.title || ''); };
      h = h.replace('⏰ ' + t('הבא'), '⏰ ' + t('בהמשך היום'));
      if (!ag.length) h = h.replace(/<div class="ts">[^<]*<\/div>/, '<div class="ts">' + t('שאר היום פנוי 🌤️') + '</div>');
      else h = h.replace('<div class="ts">' + esc(ag[0].title || '') + '</div>', '<div class="ts">' + esc(lbl(ag[0])) + '</div>');
    } else if (x.t === 'cal') {
      inject('<div style="position:relative">' + F.calHomeExtra() + '</div>', 'wide dyn');
    } else if (x.t === 'act') {
      var n = s === 's' ? 2 : s === 'm' ? 3 : 7, rows = F.inboxRows(n);
      inject('<div class="tl">👀 ' + t('מה חדש') + (F.activity().length ? ' <button class="pill wh" data-a="inbox" style="float:inline-end">' + t('הכול') + ' ›</button>' : '') + '</div>' + (rows || '<div class="ts">' + t('אין חדש. שקט פה.') + '</div>'), 'act wide dyn');
    }
    return h;
  };

  /* ======================= settings, iPhone style ======================= */
  var GROUPS = [
    ['me', '👤', 'אני והבית', '#F4C95D'], ['home', '🧲', 'מסך הבית', '#9ED7E6'], ['money', '💸', 'כסף', '#A9E2D0'], ['cats', '🏷️', 'קטגוריות וחנויות', '#F5C4B3'],
    ['shop', '🛒', 'קניות', '#F4C95D'], ['notif', '🔔', 'התראות', '#F09595'], ['conn', '🔗', 'חיבורים', '#CECBF6'], ['data', '📥', 'נתונים', '#D1D1D1']
  ];
  var MAP = { profile: 'me', ferEmoji: 'me', ferEmojiAny: 'me', lang: 'me', gifSheet: 'me', icon: 'me', invite: 'me', habitPick: 'home', boardEditSet: 'home', homeToggle: 'hide',
    budgetSet: 'money', catBudgets: 'money', monthStartSet: 'money', methodsSheet: 'money', sbudgetSet: 'money', recList: 'money', settleDay: 'money', sumOpen: 'money',
    catsManage: 'cats', rulesSheet: 'hide', storesSheet: 'cats', staplesGo: 'shop', pushSheet: 'notif', pushDiag: 'notif', remList: 'hide',
    tgSheet: 'conn', widgetSheet: 'conn', workerSetup: 'conn', busyToggle: 'conn', busyTitles: 'conn', copyTasksToggle: 'conn', calConnect: 'conn' };
  var captureOld = function () {
    var html = '', _sh = F.sheet; F.sheet = function (x) { html = x; };
    try { F._setBase(); } finally { F.sheet = _sh; }
    var box = document.createElement('div'); box.innerHTML = html; return box;
  };
  F.setRows = function () {
    var box = captureOld(), groups = {}, profile = box.querySelector('.card.sh');
    var add = function (g, el) { (groups[g] = groups[g] || []).push(el.outerHTML); };
    add('data', (function () { var d = document.createElement('div'); d.innerHTML = '<label class="row" style="width:100%;cursor:pointer"><span class="grow" style="text-align:start">📥 ' + t('ייבוא קובץ') + '</span><span class="muted">›</span><input type="file" id="anyFile" style="display:none"></label>'; return d.firstChild; })());
    [].forEach.call(box.querySelectorAll('.card:not(.sh) > .row, .card:not(.sh) > a.row, .card:not(.sh) > label.row, .card:not(.sh) > button.row'), function (r) {
      var a = r.getAttribute('data-a') || ((r.querySelector('[data-a]') || {}).getAttribute ? r.querySelector('[data-a]').getAttribute('data-a') : '');
      if (r.querySelector('#bankFile') || r.querySelector('#anyFile')) return;
      var g = MAP[a];
      if (!g) { if (r.tagName === 'A') g = 'data'; else if (/Google Tasks/.test(r.textContent)) g = 'conn'; else if (r.querySelector('.ltr')) g = 'me'; else g = 'me'; }
      if (g === 'hide') return;
      add(g, r);
    });
    var mk = function (a, txt, sum) { var d = document.createElement('div'); d.innerHTML = '<button class="row" style="width:100%" data-a="' + a + '"><span class="grow" style="text-align:start">' + txt + '</span><span class="muted">' + (sum || '') + ' ›</span></button>'; return d.firstChild; };
    add('home', mk('boardEditSet', '🧲 ' + t('הלוח שלי'), F.board().length));
    add('money', mk('sumOpen', '📊 ' + t('סיכום חודשי'), ''));
    if (S.shared) { add('cats', mk('storesSheet', '🏪 ' + t('החנויות שלנו'), '')); add('shop', mk('staplesGo', '📦 ' + t('מוצרים קבועים'), S.shared.live('staples').length)); }
    add('notif', mk('pushDiag', '🩺 ' + t('משהו לא עובד?'), ''));
    return { groups: groups, profile: profile ? profile.outerHTML : '', foot: [].map.call(box.querySelectorAll('.btn, .hint'), function (b) { return b.outerHTML; }).filter(function (x) { return /logout|purge|GIPHY/.test(x); }).join('') };
  };
  var GSUM = { me: 'פרופיל · שפה · שיתוף', home: 'הלוח · הרגלים', money: 'תקציב · חודש · קבועות', cats: 'הוצאות · הכנסות · קניות · חנויות', shop: 'מוצרים קבועים', notif: 'פוש · תזכורות · בדיקה', conn: 'טלגרם · יומן · ווידג׳טים', data: 'ייבוא · גיבוי · גיליונות' };
  F.settings = function () {
    var R = F.setRows(), pg = S.setPage, q = String(S.setQ || '').trim().toLowerCase();
    var h = '<div class="ios">';
    if (pg && R.groups[pg]) {
      var g = GROUPS.filter(function (x) { return x[0] === pg; })[0];
      h += '<div class="sheet-h"><button class="setback" data-a="setBack">‹ ' + t('הגדרות') + '</button><span class="h-font">' + g[1] + ' ' + t(g[2]) + '</span><span style="width:60px"></span></div>';
      h += '<div class="card" style="margin-top:6px">' + R.groups[pg].join('') + '</div>';
    } else {
      h += '<div class="sheet-h"><span class="h-font" style="font-size:24px">' + t('הגדרות') + '</span><button class="x" data-a="close">' + t('סגירה') + '</button></div>';
      h += '<input type="search" id="setQ2" placeholder="🔍 ' + t('חיפוש בהגדרות…') + '" value="' + esc(S.setQ || '') + '" autocomplete="off">';
      if (q) {
        var hits = []; Object.keys(R.groups).forEach(function (k) { R.groups[k].forEach(function (x) { var d = document.createElement('div'); d.innerHTML = x; if (d.textContent.toLowerCase().indexOf(q) >= 0) hits.push(x); }); });
        h += '<div class="card">' + (hits.join('') || '<div class="empty">' + t('לא מצאתי.') + '</div>') + '</div>';
      } else {
        h += R.profile;
        var blocks = [['me', 'home'], ['money', 'cats', 'shop'], ['notif', 'conn', 'data']];
        blocks.forEach(function (bl) {
          h += '<div class="grp">' + bl.filter(function (k) { return R.groups[k]; }).map(function (k) { var g2 = GROUPS.filter(function (x) { return x[0] === k; })[0]; return '<button class="irow" data-a="setPage" data-v="' + k + '"><span class="ic" style="background:' + g2[3] + '">' + g2[1] + '</span><span class="grow">' + t(g2[2]) + '<span class="sum">' + t(GSUM[k]) + '</span></span><span class="muted">›</span></button>'; }).join('') + '</div>';
        });
        h += R.foot;
      }
    }
    F.sheet(h + '</div>');
    var sh = document.querySelector('#sheet .sheet'); if (sh) sh.classList.add('full');
  };
  F.A.setPage = function (el) { S.setPage = el.getAttribute('data-v'); F.settings(); };
  F.A.setBack = function () { S.setPage = ''; F.settings(); };
  F.A.staplesGo = function () { F.close(); S.shopView = 'staples'; F.go('shop'); };
  F.A.pushDiag = function () { if (F.A.pushTest) F.A.pushTest(); else if (F.pushDiag) F.pushDiag(); else F.A.pushSheet(); };
  document.addEventListener('input', function (ev) { if (ev.target.id === 'setQ2') { S.setQ = ev.target.value; var p = ev.target.selectionStart; F.settings(); var n = $('setQ2'); if (n) { n.focus(); try { n.setSelectionRange(p, p); } catch (e) {} } } });
  F.A.settings = function () { S.setPage = ''; S.setQ = ''; F.settings(); };

  /* ======================= long press: quick actions on any row ======================= */
  var lpT = null, lpRow = null, lpX = 0, lpY = 0;
  document.addEventListener('pointerdown', function (ev) {
    var row = ev.target.closest && ev.target.closest('#app .row'); if (!row || ev.target.closest('input,select,textarea,.qstep,.chips,.tile,[data-lp]')) return;
    var rec = F.recOf(row); if (!rec || rec.kind === 'cal' || S.selMode) return;
    lpRow = row; lpX = ev.clientX; lpY = ev.clientY; clearTimeout(lpT);
    lpT = setTimeout(function () { F._lpFired = true; setTimeout(function () { F._lpFired = false; }, 600); F.lpMenu(rec); }, 550);
  }, true);
  ['pointerup', 'pointercancel'].forEach(function (e) { document.addEventListener(e, function () { clearTimeout(lpT); }, true); });
  document.addEventListener('pointermove', function (ev) { if (lpT && (Math.abs(ev.clientX - lpX) > 8 || Math.abs(ev.clientY - lpY) > 8)) clearTimeout(lpT); }, true);
  F.lpMenu = function (rec) {
    S.form = { kind: 'lp', rec: rec }; var b = [], r = rec.r;
    var btn = function (a, txt, extra) { return '<button class="btn wh" data-a="' + a + '"' + (extra || '') + '>' + txt + '</button>'; };
    if (rec.kind === 'exp' || rec.kind === 'money') {
      b.push(btn('lpDup', '📄 ' + t('שכפול להיום')));
      if (rec.kind === 'exp') b.push(btn('lpMove', '🔒 ' + t('להעביר לאישי'))); else if (r.kind !== 'income' && F.members().length > 1) b.push(btn('lpMove', '☕️ ' + t('להעביר למשותף')));
      b.push(btn('lpCat', '🏷️ ' + t('לשנות קטגוריה')));
    }
    if (rec.kind === 'task') {
      b.push(btn('lpTomorrow', '⏭️ ' + t('לדחות למחר')));
      var o = F.others()[0]; if (o && rec.x.kind === 's') b.push(btn('lpGive', rec.x.owner === F.me() ? '👉 ' + tf('להעביר ל־{n}', { n: o.name }) : '👈 ' + t('לקחת אליי')));
    }
    b.push(btn('lpDel', '🗑️ ' + t('מחיקה'), ' style="color:var(--bur)"'));
    F.sheet(head(esc(r.title || r.name || r.desc || ''), false) + '<div class="lpmenu">' + b.join('') + '</div>');
  };
  var shift = function (d, n) { var x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return ymd(x); };
  Object.assign(F.A, {
    lpDel: function () { var rec = S.form.rec; F.close(); F.delRec(rec); },
    lpDup: function () {
      var rec = S.form.rec, r = Object.assign({}, rec.r); F.close();
      ['_r', 'updatedAt', 'deleted', 'recId'].forEach(function (k) { delete r[k]; }); r.id = uid(); r.date = todayStr(); if (rec.kind === 'exp') { r.createdBy = F.me(); r.createdAt = new Date().toISOString(); }
      F.run(rec.book.append(rec.tab, r), t('שוכפל ✓')).then(function () { F.render(); }).catch(function () {});
    },
    lpMove: function () {
      var rec = S.form.rec, r = rec.r; F.close();
      if (rec.kind === 'exp') {
        var mine = num((r.shares || {})[F.me()]) || num(r.amountILS || r.amount);
        if (!confirm(tf('להעביר לאישי? {a} יירשם אצלך, וההוצאה תימחק מהמשותף.', { a: money(mine, 'ILS') }))) return;
        F.run(Promise.all([S.priv.append('money', { id: uid(), kind: 'expense', date: r.date, desc: r.desc, category: r.category, amount: mine, currency: 'ILS', amountILS: mine, method: r.method || '', files: r.files || [] }), S.shared.remove('expenses', r)])).then(function () { F.render(); }).catch(function () {});
      } else {
        var a = num(r.amountILS || r.amount), ms = F.members(), each = Math.round(a / ms.length * 100) / 100, sh = {}, acc = 0;
        ms.forEach(function (m, i) { sh[m.email] = i === ms.length - 1 ? Math.round((a - acc) * 100) / 100 : each; acc += each; });
        F.run(Promise.all([S.shared.append('expenses', { id: uid(), date: r.date, desc: r.desc, category: r.category, amount: a, currency: 'ILS', amountILS: a, paidBy: F.me(), shares: sh, mode: 'equal', createdBy: F.me(), createdAt: new Date().toISOString(), method: r.method || '' }), S.priv.remove('money', r)])).then(function () { F.render(); }).catch(function () {});
      }
    },
    lpCat: function () { var rec = S.form.rec; F.catPick(function (c) { F.run(rec.book.update(rec.tab, rec.r, { category: c })).then(function () { F.render(); }).catch(function () {}); }); },
    lpTomorrow: function () {
      var x = S.form.rec.x; F.close(); var d = shift(todayStr(), 1);
      if (x.kind === 'g') F.run(F.tasksApi.update ? F.tasksApi.update(x.id, { due: d }) : Promise.resolve()).then(function () { x.due = d; F.render(); }).catch(function () {});
      else F.run(S.shared.update('tasks', x.raw, { due: d })).then(function () { F.render(); }).catch(function () {});
    },
    lpGive: function () { var x = S.form.rec.x, o = F.others()[0]; F.close(); F.run(S.shared.update('tasks', x.raw, { owner: x.owner === F.me() ? o.email : F.me() })).then(function () { F.render(); }).catch(function () {}); }
  });
  F.catPick = function (cb) {
    S.form = Object.assign(S.form || {}, { kind: 'catpick', cb: cb });
    F.sheet(head('🏷️ ' + t('קטגוריה'), false) + '<div class="chips">' + F.CATS.filter(function (c) { return (F.catHidden ? F.catHidden() : []).indexOf(c[0]) < 0; }).map(function (c) { return '<button class="chip" data-a="catPickGo" data-v="' + esc(c[0]) + '">' + esc(c[1] + ' ' + t(c[2])) + '</button>'; }).join('') + '</div>');
  };
  F.A.addSheet = function () { F.addSheet(); };
  F.A.catPickGo = function (el) { var cb = S.form.cb; F.close(); cb(el.getAttribute('data-v')); };

  /* ======================= multi-select in money ======================= */
  S.sel = {};
  F.A.selStart = function () { S.selMode = true; S.sel = {}; F.render(); };
  F.A.selEnd = function () { S.selMode = false; S.sel = {}; F.render(); };
  F.selApply = function () {
    var app = $('app'); var bar = $('selBar'); if (bar) bar.remove();
    if (!app || S.view !== 'money') { S.selMode = false; return; }
    var rows = [].filter.call(app.querySelectorAll('.row'), function (r) { var x = F.recOf(r); return x && (x.kind === 'exp' || x.kind === 'money'); });
    if (!S.selMode) {
      if (rows.length > 2) { var q = $('listQ'); var b = document.createElement('button'); b.className = 'link'; b.setAttribute('data-a', 'selStart'); b.style.cssText = 'display:block;margin:8px 0 0 auto;font-weight:800'; b.textContent = '☑️ ' + t('בחירה'); if (q) q.parentNode.insertBefore(b, q.nextSibling); }
      return;
    }
    rows.forEach(function (r) {
      var x = F.recOf(r), key = x.tab + ':' + x.r.id; r.classList.toggle('sel', !!S.sel[key]);
      var ck = document.createElement('span'); ck.className = 'selck'; ck.textContent = S.sel[key] ? '✓' : ''; r.insertBefore(ck, r.firstChild);
      r.setAttribute('data-sel', key); r.removeAttribute('data-a');
    });
    var n = Object.keys(S.sel).length, d = document.createElement('div'); d.id = 'selBar'; d.className = 'selbar';
    d.innerHTML = '<span class="grow">' + tf('נבחרו {n}', { n: n }) + '</span><button class="btn" data-a="selCat"' + (n ? '' : ' disabled') + '>🏷️</button><button class="btn" data-a="selDel" style="background:var(--peach)"' + (n ? '' : ' disabled') + '>🗑️</button><button class="btn wh" data-a="selEnd">' + t('סיום') + '</button>';
    document.body.appendChild(d);
  };
  document.addEventListener('click', function (ev) {
    if (!S.selMode) return; var r = ev.target.closest && ev.target.closest('#app [data-sel]'); if (!r) return;
    ev.preventDefault(); ev.stopPropagation(); var k = r.getAttribute('data-sel'); if (S.sel[k]) delete S.sel[k]; else S.sel[k] = 1; F.render();
  }, true);
  var selRecs = function () { return Object.keys(S.sel).map(function (k) { var p = k.split(':'), tab = p[0], id = p.slice(1).join(':'), book = tab === 'expenses' ? S.shared : S.priv; return { book: book, tab: tab, r: book.find(tab, id) }; }).filter(function (x) { return x.r; }); };
  F.A.selCat = function () { var list = selRecs(); F.catPick(function (c) { F.run(Promise.all(list.map(function (x) { return x.book.update(x.tab, x.r, { category: c }); })), tf('עודכנו {n}', { n: list.length })).then(function () { S.selMode = false; S.sel = {}; F.render(); }).catch(function () {}); }); };
  F.A.selDel = function () {
    var list = selRecs(); if (!list.length || !confirm(tf('למחוק {n} רשומות?', { n: list.length }))) return;
    list.forEach(function (x) { myDel(x.r.id); });
    F.run(Promise.all(list.map(function (x) { return x.book.remove(x.tab, x.r); }))).then(function () {
      S.selMode = false; S.sel = {}; F.render();
      F.undoToast(tf('נמחקו {n}', { n: list.length }), function () { F.run(Promise.all(list.map(function (x) { return x.book.update(x.tab, x.r, { deleted: '' }); }))).then(function () { F.render(); }).catch(function () {}); }, 8000);
    }).catch(function () {});
  };

  /* ======================= empty states that say what to do ======================= */
  F.emptyStates = function () {
    var app = $('app'); if (!app) return;
    var cfg = { tasks: ['אין משימות. יום של כלום? כולם טובים.', '+ ' + t('משימה ראשונה'), 'taskNew'], shop: ['הרשימה ריקה. המקרר מלא או שאנחנו בהכחשה?', '📦 ' + t('מוצרים קבועים'), 'staples'], money: ['עוד אין פה כלום החודש.', '+ ' + t('הוצאה'), 'expAny'] }[S.view];
    if (!cfg) return;
    [].forEach.call(app.querySelectorAll('.empty'), function (e) {
      if (e.getAttribute('data-x')) return; e.setAttribute('data-x', 1);
      e.outerHTML = '<div class="emptyx"><div class="f">' + esc(F.ferEmoji ? F.ferEmoji() : '💁🏻‍♀️') + '</div><p>' + esc(t(cfg[0])) + '</p><button class="btn" style="width:auto;padding:0 18px;margin:0 auto" data-a="' + cfg[2] + '">' + esc(cfg[1]) + '</button></div>';
    });
  };

  /* tall tiles take exactly the rows their content needs */
  F.fitTiles = function () {
    [].forEach.call(document.querySelectorAll('#board .tile.dyn'), function (el) {
      el.style.gridRow = 'span 1'; el.style.overflow = 'hidden';
      var top = el.getBoundingClientRect().top, bot = top;
      [].forEach.call(el.querySelectorAll('.row, .crow, .cdays, .cweek-h, .tl, .ts, .cempty, .calconnect'), function (c) { var b = c.getBoundingClientRect().bottom; if (b > bot) bot = b; });
      var hgt = bot - top + 18;
      var n = Math.max(2, Math.ceil((hgt + 12) / 116)); el.style.gridRow = 'span ' + n;
    });
  };
  document.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('[data-a=calSel]')) setTimeout(F.fitTiles, 30); });

  /* ======================= after every render ======================= */
  var _r = F.render;
  F.render = function () {
    var r = _r.apply(this, arguments);
    try { F.tabBadges(); F.renderTop(); F.selApply(); F.emptyStates(); F.fitTiles(); } catch (e) { console.warn(e); }
    return r;
  };
})();
