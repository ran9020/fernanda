/* Fernanda · more: smart staples · swipe on rows · duplicate expense warning · quick add on home · global search · more insights + insights screen */
(function () {
  var css = [
    '.smart{background:var(--sand);border:2.5px solid var(--ink);border-radius:20px;padding:10px 12px;margin-top:12px}',
    '.smart .h{font-weight:800;margin-bottom:6px;display:flex;justify-content:space-between}',
    '.smart .chip small{color:var(--muted);font-weight:400;margin-inline-start:4px}',
    '.qadd{margin:0 0 12px!important}',
    '.row.swiping{transition:none}.row{position:relative}',
    '.row.sw-ok{background:linear-gradient(to right,var(--mint),transparent)}.row.sw-del{background:linear-gradient(to left,#f3b7a8,transparent)}',
    '.gres .lbl{margin-top:14px}',
    '.ins{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1.5px dashed var(--dash)}.ins:first-child{border-top:0}.ins .e{font-size:22px}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  var day = function (s) { return String(s || '').slice(0, 10); };
  var dd = function (a, b) { return Math.round((Date.parse(day(b) + 'T12:00:00Z') - Date.parse(day(a) + 'T12:00:00Z')) / 864e5); };

  /* ---------- the same free-text parser the Telegram bot uses ---------- */
  var Utilities = { formatDate: function (d, tz, f) {
    var p = function (n) { return ('0' + n).slice(-2); };
    return f.replace('yyyy', d.getFullYear()).replace('MM', p(d.getMonth() + 1)).replace('dd', p(d.getDate())).replace('HH', p(d.getHours())).replace('mm', p(d.getMinutes()));
  } };
function tgParse_(text, c) {
  var s = String(text).replace(/[?？!]+\s*$/, '').trim();
  var o = { kind: 'shop', items: [], title: '', owner: '', due: '', time: '', fix: false, guess: false };
  var fx = s.match(/^(לא|טעות|תבטלי|בטלי|ביטול|cancel|no|undo)(?=[\s,.!]|$)[\s,.!]*/i);
  if (fx) { o.fix = true; s = s.slice(fx[0].length).trim(); if (!s) { o.kind = 'none'; return o; } }
  s = s.replace(/^(פרננדה|fernanda)[\s,:]*/i, '').replace(/^(בבקשה|תעשי לי טובה)[\s,]*/, '')
    .replace(/^(את\s+)?(יכולה|תוכלי|אפשר|אולי)\s*/, '').replace(/\s*בבקשה$/, '').trim();
  var others = c.members.filter(function (m) { return m.email !== c.me; });
  var findWho = function (w) {
    if (!w) return ''; w = String(w).replace(/^[לא]ת?\s*/, '').toLowerCase();
    if (/^(י|לי|אותי|me|mí|mi)$/.test(w)) return c.me;
    var hit = c.members.filter(function (m) { var n = String(m.name || '').toLowerCase(); return n && (n.split(/\s+/)[0] === w || String(m.email).split('@')[0] === w); })[0];
    if (hit) return hit.email;
    return others.length === 1 ? others[0].email : '';
  };
  var ex = s.match(/^(הוצאה|gasto|expense)\s*[:\-]?\s*([\s\S]*)$/i);
  if (ex) { var am = ex[2].match(/₪?\s*(\d+(?:[.,]\d{1,2})?)\s*₪?/); o.kind = 'exp'; o.amount = am ? Number(am[1].replace(',', '.')) : 0; o.title = (am ? ex[2].replace(am[0], '') : ex[2]).trim(); return o; }
  // when
  var dayOff = null, time = '';
  var dd = function (re, f) { var m = s.match(re); if (m) { f(m); s = s.replace(m[0], ' '); } };
  dd(/מחרתיים/, function () { dayOff = 2; }); dd(/מחר/, function () { if (dayOff == null) dayOff = 1; }); dd(/(^|\s)היום(?=\s|$)/, function () { dayOff = 0; });
  dd(/(^|\s)(ב?יום\s+)?(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)(?=\s|$)/, function (m) {
    var want = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'].indexOf(m[3]), now = new Date(c.today + 'T12:00:00Z').getUTCDay();
    dayOff = (want - now + 7) % 7 || 7;
  });
  dd(/בעוד\s+(חצי שעה|שעה|שעתיים|(\d+)\s*(דקות|דק׳|שעות))/, function (m) {
    var mins = m[1] === 'חצי שעה' ? 30 : m[1] === 'שעה' ? 60 : m[1] === 'שעתיים' ? 120 : Number(m[2]) * (/שע/.test(m[3]) ? 60 : 1);
    var d = new Date(Date.now() + mins * 6e4); time = Utilities.formatDate(d, c.tz, 'HH:mm'); dayOff = Math.round((Date.parse(Utilities.formatDate(d, c.tz, 'yyyy-MM-dd') + 'T12:00:00Z') - Date.parse(c.today + 'T12:00:00Z')) / 864e5);
  });
  var part = '';
  dd(/(^|\s)(בבוקר|בצהריים|בצהרים|אחה"צ|אחר הצהריים|בערב|בלילה)(?=\s|$)/, function (m) { part = m[2]; });
  dd(/(^|\s)(בשעה\s*|ב-?\s?)(\d{1,2})(?::(\d{2}))?(?=\s|$)/, function (m) {
    var h = Number(m[3]), mi = m[4] || '00';
    if (h < 12 && (/ערב|לילה|צהר/.test(part) || (!part && h < 8))) h += 12;
    if (h < 24) time = ('0' + h).slice(-2) + ':' + mi;
  });
  if (!time && part) time = { 'בבוקר': '09:00', 'בצהריים': '13:00', 'בצהרים': '13:00', 'אחה"צ': '16:00', 'אחר הצהריים': '16:00', 'בערב': '19:00', 'בלילה': '21:00' }[part];
  var addD = function (n) { var d = new Date(c.today + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  // reminder?
  var rm = s.match(/(תזכירי|תזכיר|להזכיר|תזכורת|remind(?:er)?|recordale|recordame|recordá)(\s+(ל|את\s+)?([^\s,]+))?/i);
  if (rm) {
    var cand = rm[4] || '', who = '';
    if (rm[3] || /^(לי|לו|לה|אותי)$/.test(cand)) { who = /^(לי|אותי)$/.test(cand) || cand === 'י' ? c.me : findWho(cand); s = s.replace(rm[0], ' '); }
    else s = s.replace(rm[1], ' ');
    o.kind = 'remind'; o.owner = who || c.me;
    var nowHm = Utilities.formatDate(new Date(), c.tz, 'HH:mm');
    if (!time) { if (dayOff) time = '09:00'; else { var d1 = new Date(Date.now() + 36e5); time = Utilities.formatDate(d1, c.tz, 'HH') + ':00'; } }
    if (dayOff == null) dayOff = time <= nowHm ? 1 : 0;
    o.due = addD(dayOff); o.time = time;
    o.title = tgTidy_(s); return o;
  }
  // task?
  var tk = s.match(/^(משימה|מטלה|tarea|task|✅)\s*[:\-]?\s*/i) || s.match(/(^|\s)(ל?משימות|למטלות|tareas)(\s+של\s+[^\s,]+|\s+ל[^\s,]+)?/);
  if (tk) {
    var ow = s.match(/(^|\s)(של|ל|para)\s*([^\s,]+)/);
    s = s.replace(tk[0], ' ');
    var w2 = tk[3] ? tk[3].trim().replace(/^של\s+/, '') : '';
    o.owner = w2 ? findWho(w2) : '';
    if (!o.owner && ow && /^(של)$/.test(ow[2])) { o.owner = findWho(ow[3]); s = s.replace(ow[0], ' '); }
    o.kind = 'task'; o.title = tgTidy_(s); if (dayOff != null) o.due = addD(dayOff); if (time) o.time = time; return o;
  }
  // shopping
  var sh = s.match(/^(לקניות|קניות|compras|תקני|תקנה|לקנות|צריך לקנות|חסר|חסרים|חסרה)\s*[:\-]?\s*/);
  if (sh) s = s.slice(sh[0].length);
  if (!sh && (/^(צריך ל|לא לשכוח ל|תזכורת)/.test(s) || dayOff != null || time)) { o.kind = 'task'; o.title = tgTidy_(s.replace(/^(צריך|לא לשכוח)\s+/, '')); if (dayOff != null) o.due = addD(dayOff); if (time) o.time = time; return o; }
  var items = s.split(/\s*[,،\n]\s*/).map(function (x) { return x.replace(/^[-•*\s]+/, '').trim(); }).filter(String);
  if (!sh && items.length === 1 && items[0].split(/\s+/).length > 4) { o.kind = 'task'; o.title = tgTidy_(items[0]); o.guess = true; return o; }
  if (o.fix && !items.length) { o.kind = 'shop'; return o; }
  o.items = items; return o;
}
function tgTidy_(s) { s = String(s).replace(/\s{2,}/g, ' ').replace(/^[\s,:\-]+|[\s,:\-]+$/g, '').replace(/^(ל|ש)(?=ל)/, ''); return s; }
  F.parseFree = function (text) { return tgParse_(text, { me: F.me(), members: F.members(), tz: '', today: todayStr() }); };

  /* ---------- quick add on the home screen ---------- */
  var _vt = F.vToday;
  F.vToday = function () {
    var h = _vt.apply(this, arguments);
    if (S.boardEdit) return h;
    var bar = '<form class="addline qadd" data-f="qAdd"><input name="q" placeholder="' + t('מה להוסיף? חלב · הוצאה 50 פיצה · תזכירי לי מחר ב־9') + '" autocomplete="off" enterkeyhint="send"><button class="go" type="submit">+</button></form>';
    return h.replace('<div class="board', bar + '<div class="board');
  };
  document.addEventListener('submit', function (ev) {
    var f = ev.target; if (!f || f.getAttribute('data-f') !== 'qAdd') return;
    ev.preventDefault(); ev.stopPropagation();
    var v = String(f.q.value || '').trim(); if (!v) return; f.q.value = '';
    var p = F.parseFree(v);
    if (p.kind === 'exp') { if (F.members().length > 1 && store.get('fer.expScope') !== 'priv') F.expenseForm(null, { amount: p.amount || '', desc: p.title }); else F.moneyForm(null, 'expense', { amount: p.amount || '', desc: p.title }); return; }
    if (p.kind === 'task' || p.kind === 'remind') { F.taskForm(null, { title: p.title, due: p.due || '', time: p.time || '', owner: p.owner || '' }); return; }
    if (S.shared && p.items && p.items.length) { F.addShop(p.items.join(', ')); return; }
  }, true);

  /* ---------- smart staples: "milk wasn't bought for 9 days, usually every 6" ---------- */
  F.smartSuggest = function () {
    if (!S.shared) return [];
    var buys = {}, open = {};
    S.shared.rows('shopping').forEach(function (i) {
      var k = String(i.name || '').trim().toLowerCase(); if (!k) return;
      if (i.done && i.doneAt) (buys[k] = buys[k] || { n: i.name, d: [] }).d.push(day(i.doneAt));
      if (!i.deleted && !i.done) open[k] = 1;
    });
    var snooze = F.ps('smartSnooze', {}) || {}, td = todayStr(), out = [];
    Object.keys(buys).forEach(function (k) {
      if (open[k] || (snooze[k] && dd(snooze[k], td) < 3)) return;
      var d = buys[k].d.filter(function (x, i, a) { return a.indexOf(x) === i; }).sort();
      if (d.length < 3) return;
      var gaps = []; for (var i = 1; i < d.length; i++) gaps.push(dd(d[i - 1], d[i]));
      gaps.sort(function (a, b) { return a - b; }); var med = gaps[Math.floor(gaps.length / 2)];
      var since = dd(d[d.length - 1], td);
      if (med >= 2 && med <= 60 && since >= Math.max(3, Math.round(med * 1.2))) out.push({ k: k, n: buys[k].n, since: since, every: med });
    });
    return out.sort(function (a, b) { return b.since / b.every - a.since / a.every; }).slice(0, 6);
  };
  var _vs = F.vShop;
  F.vShop = function () {
    var h = _vs.apply(this, arguments);
    if (S.shopView === 'staples' || (F.superOn && F.superOn())) return h;
    var sg = F.smartSuggest(); if (!sg.length) return h;
    var box = '<div class="smart"><div class="h"><span>💡 ' + t('אולי נגמר?') + '</span><button class="link" data-a="smartSnoozeAll">' + t('לא עכשיו') + '</button></div><div class="chips">' +
      sg.map(function (x) { return '<button class="chip" data-a="smartAdd" data-v="' + esc(x.n) + '">＋ ' + esc(x.n) + '<small>' + esc(tf('{d} ימים · בד״כ כל {e}', { d: x.since, e: x.every })) + '</small></button>'; }).join('') + '</div></div>';
    var i = h.indexOf('<div class="shopbar">'); return i < 0 ? h : h.slice(0, i) + box + h.slice(i);
  };
  F.A.smartAdd = function (el) { F.addShop(el.getAttribute('data-v')); };
  F.A.smartSnoozeAll = function () { var s = F.ps('smartSnooze', {}) || {}; F.smartSuggest().forEach(function (x) { s[x.k] = todayStr(); }); F.run(F.setSet(S.priv, 'smartSnooze', s)).then(function () { F.render(); }).catch(function () {}); };

  /* ---------- swipe a row: right = done, left = delete (with undo) ---------- */
  var sw = null;
  document.addEventListener('touchstart', function (ev) {
    var row = ev.target.closest && ev.target.closest('#app .row, #sheet .row'); if (!row || ev.target.closest('input,select,textarea,.qstep,.sprice,.chips')) { sw = null; return; }
    if (!(F.recOf ? F.recOf(row) : row.querySelector('[data-a=shopToggle],[data-a=taskToggle],[data-a=superChk]'))) { sw = null; return; }
    var t0 = ev.touches[0]; sw = { row: row, x: t0.clientX, y: t0.clientY, dx: 0, on: false };
  }, { passive: true });
  document.addEventListener('touchmove', function (ev) {
    if (!sw) return; var t0 = ev.touches[0], dx = t0.clientX - sw.x, dy = t0.clientY - sw.y;
    if (!sw.on) { if (Math.abs(dy) > 12) { sw = null; return; } if (Math.abs(dx) > 14) { sw.on = true; sw.row.classList.add('swiping'); } else return; }
    sw.dx = dx; sw.row.style.transform = 'translateX(' + dx + 'px)';
    sw.row.classList.toggle('sw-ok', dx > 70); sw.row.classList.toggle('sw-del', dx < -70);
  }, { passive: true });
  document.addEventListener('touchend', function () {
    if (!sw) return; var s = sw; sw = null;
    s.row.style.transform = ''; s.row.classList.remove('swiping', 'sw-ok', 'sw-del');
    if (!s.on) return;
    F._lpFired = true; setTimeout(function () { F._lpFired = false; }, 400);
    if (s.dx > 70) { var b = s.row.querySelector('[data-a=shopToggle],[data-a=taskToggle],[data-a=superChk]'); if (b) b.click(); }
    else if (s.dx < -70) F.swipeDel(s.row);
  });
  F.swipeDel = function (row) {
    var sb = row.querySelector('[data-a=shopToggle],[data-a=superChk]'), tb = row.querySelector('[data-a=taskToggle]');
    var tab, it;
    if (sb) { tab = 'shopping'; it = S.shared.find('shopping', sb.getAttribute('data-id')); }
    else if (tb) {
      var x = F.findTask(tb.getAttribute('data-k'), tb.getAttribute('data-id'));
      if (x && x.kind === 's') { tab = 'tasks'; it = S.shared.find('tasks', x.id); }
      else { if (x) F.taskForm(x); return; }
    }
    if (!it) return;
    F.run(S.shared.remove(tab, it)).then(function () {
      F.render(); F.undoToast(tf('נמחק: {n}', { n: it.name || it.title }), function () { F.run(S.shared.update(tab, it, { deleted: '' })).then(function () { F.render(); }).catch(function () {}); });
    }).catch(function () {});
  };
  F.undoToast = function (msg, fn) {
    var old = document.getElementById('undoT'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'undoT'; d.className = 'undobar'; d.innerHTML = '<span class="grow">' + esc(msg) + '</span><button class="link">' + t('בטל') + '</button>';
    d.querySelector('button').onclick = function () { d.remove(); fn(); };
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 5000);
  };

  /* ---------- duplicate expense warning ----------
     v2.js compares with the list being saved to (F.findDup). This one looks in the other list:
     a shared expense already written as private, or the other way round. Needs its own name, or it replaces the one in v2.js */
  F.findDupOther = function (shared, amount, cur, date, desc) {
    var key = F.shopKey ? F.shopKey(desc) : String(desc || '').trim().toLowerCase(); if (!key) return null;
    var list = shared ? (S.priv ? S.priv.live('money').filter(function (m) { return (m.kind || 'expense') === 'expense'; }) : []) : (S.shared ? S.shared.live('expenses') : []);
    return list.filter(function (r) {
      var k2 = F.shopKey ? F.shopKey(r.desc) : String(r.desc || '').trim().toLowerCase();
      return k2 && (key === k2 || key.indexOf(k2) >= 0 || k2.indexOf(key) >= 0) && (r.currency || 'ILS') === cur && Math.abs(dd(r.date, date)) <= 1 && Math.abs(num(r.amount) - amount) < 0.01;
    })[0] || null;
  };
  var guard = function (orig, isShared) {
    return function () {
      var f = S.form || {}, editing = isShared ? f.e : f.m;
      if (!editing && !f._dupOk && (isShared || f.mk === 'expense')) {
        var amount = num(fv('amount')), date = fv('date') || todayStr();
        var d = amount > 0 && F.findDupOther(isShared, amount, fv('currency') || 'ILS', date, fv('desc'));
        if (d) {
          if (!confirm(tf('נראה שזה כבר רשום: {d} · {a} · {t} (רשם/ה: {w}). לשמור בכל זאת?', { d: d.desc || '', a: money(num(d.amount), d.currency || 'ILS'), t: F.dateLabel ? F.dateLabel(d.date) : d.date, w: F.member(isShared ? F.me() : d.createdBy || d.paidBy).name || '' }))) return;
          f._dupOk = true;
        }
      }
      return orig.apply(this, arguments);
    };
  };
  F.saveExpense = guard(F.saveExpense, true);
  F.saveMoney = guard(F.saveMoney, false);

  /* ---------- global search ---------- */
  F.gSearch = function () {
    S.form = { kind: 'gsearch' };
    F.sheet(head('🔍 ' + t('חיפוש בכל מקום'), false) + '<input id="gQ" placeholder="' + t('הוצאות, משימות, קניות, תזכורות…') + '" autocomplete="off"><div id="gRes" class="gres"></div>');
    setTimeout(function () { var i = $('gQ'); if (i) i.focus(); }, 80);
  };
  F.A.gSearch = function () { F.gSearch(); };
  F.gResults = function (q) {
    q = String(q || '').trim().toLowerCase().replace(/[₪,]/g, ''); if (q.length < 2) return '';
    var has = function () { for (var i = 0; i < arguments.length; i++) if (String(arguments[i] == null ? '' : arguments[i]).toLowerCase().replace(/[₪,]/g, '').indexOf(q) >= 0) return true; return false; };
    var catN = function (c) { return F.catIds ? F.catIds(c).map(function (k) { return t(catOf(F.CATS.concat(F.INCOME || []), k)[2]); }).join(' ') : ''; };
    var groups = [];
    var ex = [];
    if (S.shared) S.shared.live('expenses').forEach(function (e) { if (has(e.desc, e.amount, catN(e.category), e.note)) ex.push({ d: e.date, h: '<button class="row" style="width:100%" data-a="expEdit" data-id="' + esc(e.id) + '"><span style="font-size:20px">☕️</span><div class="grow" style="text-align:start"><div class="t">' + esc(e.desc || catN(e.category)) + '</div><div class="s">' + esc((F.dateLabel ? F.dateLabel(e.date) : e.date) + ' · ' + catN(e.category)) + '</div></div><b class="num">' + money(num(e.amount), e.currency || 'ILS') + '</b></button>' }); });
    if (S.priv) S.priv.live('money').forEach(function (m) { if (has(m.desc, m.amount, catN(m.category))) ex.push({ d: m.date, h: '<button class="row" style="width:100%" data-a="moneyEdit" data-id="' + esc(m.id) + '"><span style="font-size:20px">' + (m.kind === 'income' ? '💰' : '🔒') + '</span><div class="grow" style="text-align:start"><div class="t">' + esc(m.desc || catN(m.category)) + '</div><div class="s">' + esc((F.dateLabel ? F.dateLabel(m.date) : m.date) + ' · ' + catN(m.category)) + '</div></div><b class="num">' + money(num(m.amount), m.currency || 'ILS') + '</b></button>' }); });
    ex.sort(function (a, b) { return String(b.d).localeCompare(String(a.d)); });
    if (ex.length) groups.push(['💸 ' + t('כסף'), ex.slice(0, 25).map(function (x) { return x.h; }), ex.length]);
    var tk = F.allTasks ? F.allTasks().filter(function (x) { return has(x.title, x.note); }) : [];
    if (tk.length) groups.push(['✅ ' + t('משימות'), tk.slice(0, 15).map(function (x) { return '<button class="row" style="width:100%" data-a="taskEdit" data-k="' + esc(x.kind) + '" data-id="' + esc(x.id) + '"><span style="font-size:20px">' + (x.done ? '☑️' : '⬜️') + '</span><div class="grow" style="text-align:start"><div class="t">' + esc(x.title) + '</div>' + (x.due ? '<div class="s">' + esc(F.dueLabel(x.due)) + '</div>' : '') + '</div></button>'; }), tk.length]);
    if (S.shared) {
      var sh = F.shopItems().filter(function (i) { return has(i.name); }), sp = S.shared.live('staples').filter(function (s) { return has(s.name); });
      var rows = sh.map(function (i) { return '<button class="row" style="width:100%" data-a="shopEdit" data-id="' + esc(i.id) + '"><span style="font-size:20px">' + (i.done ? '✔️' : '🛒') + '</span><div class="grow" style="text-align:start"><div class="t">' + esc(i.name) + '</div><div class="s">' + (i.done ? t('נקנה') : t('ברשימה')) + '</div></div></button>'; })
        .concat(sp.map(function (s) { return '<button class="row" style="width:100%" data-a="stapleEdit" data-id="' + esc(s.id) + '"><span style="font-size:20px">📦</span><div class="grow" style="text-align:start"><div class="t">' + esc(s.name) + '</div><div class="s">' + t('קבוע') + '</div></div></button>'; }));
      if (rows.length) groups.push(['🛒 ' + t('קניות'), rows.slice(0, 15), rows.length]);
    }
    var rm = F.reminders ? F.reminders().filter(function (r) { return has(r.title); }) : [];
    if (rm.length) groups.push(['⏰ ' + t('תזכורות'), rm.map(function (r) { return '<button class="row" style="width:100%" data-a="remEdit" data-id="' + esc(r.id) + '"><span style="font-size:20px">⏰</span><div class="grow" style="text-align:start"><div class="t">' + esc(r.title) + '</div><div class="s">' + esc(r.time || '') + '</div></div></button>'; }), rm.length]);
    if (!groups.length) return '<div class="empty">' + t('לא מצאתי.') + '</div>';
    return groups.map(function (g) { return '<div class="lbl">' + g[0] + ' · ' + g[2] + '</div><div class="card">' + g[1].join('') + '</div>'; }).join('');
  };
  document.addEventListener('input', function (ev) { if (ev.target.id === 'gQ') { var r = $('gRes'); if (r) r.innerHTML = F.gResults(ev.target.value); } });

  /* ---------- more insights + a screen with all of them ---------- */
  var _ins = F.insights;
  F.insightsAll = function () {
    var out = _ins().filter(function (x) { return x !== t('עוד אין מספיק נתונים לתובנות 🤓'); }).map(function (x) { return ['💡', x]; });
    var td = todayStr(), cur = F.periodOf(td), items = F.allItems(cur), all = [];
    for (var i = 0; i < 6; i++) all = all.concat(F.allItems(F.shiftMonth(cur, -i)).map(function (x) { x.per = i; return x; }));
    // subscriptions: same shop, similar amount, in 3+ different periods
    var byShop = {};
    all.forEach(function (x) { var k = F.shopKey ? F.shopKey(x.r.desc) : ''; if (!k) return; (byShop[k] = byShop[k] || []).push(x); });
    var subs = [];
    Object.keys(byShop).forEach(function (k) {
      var l = byShop[k], per = {}; l.forEach(function (x) { per[x.per] = x; });
      var ps = Object.keys(per); if (ps.length < 3 || l.length > ps.length * 1.5) return;
      var am = ps.map(function (p) { return per[p].amt; }), avg = am.reduce(function (s, a) { return s + a; }, 0) / am.length;
      if (am.every(function (a) { return Math.abs(a - avg) <= avg * 0.12; }) && avg >= 10) subs.push({ k: k, a: avg });
    });
    if (subs.length) { var tot = subs.reduce(function (s, x) { return s + x.a; }, 0); out.push(['🔁', tf('נראה כמו מינויים קבועים: {l}. ביחד בערך {a} בחודש', { l: subs.slice(0, 4).map(function (x) { return x.k; }).join(', '), a: money(tot, 'ILS', 0) })]); }
    // unusual: this period's expense ≥ 2.5× the usual at the same place
    items.forEach(function (x) {
      var k = F.shopKey ? F.shopKey(x.r.desc) : ''; if (!k || !byShop[k]) return;
      var others = byShop[k].filter(function (y) { return y !== x && y.per > 0; }); if (others.length < 3) return;
      var avg = others.reduce(function (s, y) { return s + y.amt; }, 0) / others.length;
      if (x.amt >= avg * 2.5 && x.amt - avg >= 80) out.push(['😮', tf('{a} ב{k}, פי {x} מהרגיל שם', { a: money(x.amt, 'ILS', 0), k: k, x: Math.round(x.amt / avg * 10) / 10 })]);
    });
    // weekend vs weekdays
    var we = 0, wd = 0; items.forEach(function (x) { var g = new Date(x.r.date + 'T12:00:00').getDay(); if (g === 5 || g === 6) we += x.amt; else wd += x.amt; });
    if (we + wd > 300) { var wePerDay = we / 2, wdPerDay = wd / 5; if (wePerDay > wdPerDay * 1.4) out.push(['🎉', tf('בסופ״ש אתה מוציא בערך פי {x} ליום מאשר באמצע השבוע', { x: Math.round(wePerDay / Math.max(1, wdPerDay) * 10) / 10 })]); }
    // deliveries in pizzas
    var del = items.filter(function (x) { return F.catIds && F.catIds(x.r.category).indexOf('delivery') >= 0; }).reduce(function (s, x) { return s + x.amt; }, 0);
    if (del >= 120) out.push(['🛵', tf('על משלוחים בתקופה: {a}. זה בערך {n} פיצות 🍕', { a: money(del, 'ILS', 0), n: Math.round(del / 60) })]);
    // tasks that keep getting pushed
    var stale = F.allTasks ? F.allTasks().filter(function (x) { return !x.done && x.due && dd(x.due, td) >= 14; }) : [];
    if (stale.length >= 2) out.push(['🐢', tf('{n} משימות מחכות כבר יותר משבועיים. אולי למחוק או לקבוע להן זמן?', { n: stale.length })]);
    // habits: best streak
    if (S.priv && F.habitStreak) { var best = null; S.priv.live('habits').forEach(function (h) { var s = F.habitStreak(h); if (s >= 3 && (!best || s > best.s)) best = { h: h, s: s }; }); if (best) out.push(['🔥', tf('{e} {n}: {s} ימים ברצף. אל תשבור עכשיו!', { e: best.h.emoji || '', n: t(best.h.name), s: best.s })]); }
    return out.length ? out : [['🤓', t('עוד אין מספיק נתונים לתובנות 🤓')]];
  };
  F.insights = function () { return F.insightsAll().map(function (x) { return x[0] === '💡' ? x[1] : x[0] + ' ' + x[1]; }); };
  F.insightsSheet = function () {
    S.form = { kind: 'insights' };
    F.sheet(head('💡 ' + t('תובנות'), false) + '<div class="hint">' + t('מחושב מהנתונים שלכם, בלי AI ובלי מידע מבחוץ.') + '</div><div class="card">' + F.insightsAll().map(function (x) { return '<div class="ins"><span class="e">' + (F.insPic ? F.insPic(x[0]) : x[0]) + '</span><div class="grow">' + esc(x[1]) + '</div></div>'; }).join('') + '</div>');
  };
  F.A.insightNext = function () { F.insightsSheet(); };

  /* ---------- one import button everywhere: plan files, bank / credit, Splitwise, shopping lists ---------- */
  var _as = F.addSheet;
  F.addSheet = function () {
    var r = _as.apply(this, arguments), m = document.querySelector('#sheet .menu');
    if (m) m.insertAdjacentHTML('afterend', '<label class="btn wh" style="margin-top:12px;cursor:pointer">📥 ' + t('ייבוא קובץ') + '<input type="file" id="anyFile" style="display:none"></label>');
    return r;
  };
  document.addEventListener('change', function (ev) {
    if (ev.target.id !== 'anyFile') return; var f = ev.target.files && ev.target.files[0]; ev.target.value = ''; if (!f) return;
    F.close();
    var go = function (isPlan) {
      if (isPlan) return F.importPlanFile(f);
      if (S.view === 'shop' && /\.(csv|tsv|txt|xlsx?)$/i.test(f.name)) return F.importShopFile(f);
      if (S.view === 'money' && S.moneyTab === 'shared' && F.importSharedFile) return F.importSharedFile(f);
      return F.importBankFile(f);
    };
    if (F.sniffPlan) F.sniffPlan(f).then(go, function () { go(false); }); else go(false);
  }, true);
})();
