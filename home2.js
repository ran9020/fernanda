/* Fernanda · home2: date on the home board, a week calendar strip, "I'm at the supermarket" */
(function () {
  var css = [
    '.dhead{display:flex;align-items:baseline;gap:8px;margin:2px 2px 10px}',
    '.dhead .dname{font-family:var(--hf,inherit);font-size:26px;font-weight:900;line-height:1}',
    '.dhead .ddate{font-size:15px;font-weight:700;color:var(--muted)}',
    'input[type=time],input[type=date]{display:block;min-width:0;max-width:100%;-webkit-appearance:none;appearance:none;min-height:50px}',
    'input[type=time]::-webkit-date-and-time-value,input[type=date]::-webkit-date-and-time-value{text-align:center;margin:0}',
    '.cweek{background:#fff;border:2.5px solid var(--ink);border-radius:22px;padding:12px 12px 6px;margin-top:14px}',
    '.cweek-h{display:flex;align-items:center;justify-content:space-between;margin:0 2px 10px}',
    '.cweek-h .h-font{font-size:18px}',
    '.cweek-h .link{font-weight:800}',
    '.cdays{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}',
    '.cday{border:2px solid var(--ink);border-radius:14px;padding:5px 0 6px;background:var(--bg);text-align:center;line-height:1.1;position:relative}',
    '.cday .w{font-size:11px;font-weight:700;color:var(--muted);display:block}',
    '.cday .n{font-size:18px;font-weight:900;display:block}',
    '.cday .dot{position:absolute;bottom:3px;inset-inline-start:50%;transform:translateX(50%);width:5px;height:5px;border-radius:50%;background:var(--bur)}',
    '[dir=ltr] .cday .dot{transform:translateX(-50%)}',
    '.cday.td{background:var(--yel)}',
    '.cday.on{background:var(--ink);color:var(--bg)}.cday.on .w{color:var(--bg);opacity:.8}.cday.on .dot{background:var(--yel)}',
    '.clist{margin-top:8px}',
    '.crow{display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:9px 2px;border-top:1.5px dashed var(--dash)}',
    '.crow:first-child{border-top:0}',
    '.crow .ct{min-width:50px;font-weight:900;font-size:15px;line-height:1.1}',
    '.crow .ct small{display:block;font-size:11px;font-weight:700;color:var(--muted)}',
    '.crow .cb{width:5px;align-self:stretch;border-radius:4px;background:var(--teal)}',
    '.crow.k-r .cb{background:var(--yel)}.crow.k-t .cb,.crow.k-s .cb,.crow.k-g .cb{background:var(--mint)}.crow.k-busy .cb{background:#cfc3b8}',
    '.crow .tt{font-weight:700;font-size:15px}.crow .ss{font-size:12px;color:var(--muted)}',
    '.crow.past{opacity:.45}',
    '.crow.k-busy{color:var(--muted)}',
    '.cempty{padding:12px 4px;color:var(--muted);font-size:14px;text-align:center}',
    '.superbtn{background:var(--mint)!important}',
    '.superon{background:var(--mint);border:2.5px solid var(--ink);border-radius:20px;padding:12px 14px;margin-top:12px;display:flex;align-items:center;gap:10px}',
    '.superon .grow{font-weight:700}',
    '.sheet{overflow-x:hidden}',
    '.sprice{width:66px;flex:none;padding:8px;text-align:center;font-size:15px}',
    '.undobar{position:fixed;inset-inline:16px;bottom:calc(96px + var(--safe-b,0px));z-index:30;background:var(--ink);color:var(--bg);border-radius:16px;padding:12px 16px;display:flex;gap:10px;align-items:center;box-shadow:4px 4px 0 var(--yel);max-width:488px;margin:0 auto}',
    '.undobar .link{color:var(--yel);font-weight:800}',
    '.menu.two{grid-template-columns:1fr 1fr}.menu.two button{flex-direction:row;justify-content:center;gap:10px;padding:14px 8px;font-size:15px}.menu.two button .e{font-size:24px}.menu.two .wide{grid-column:1/-1}',
    '.lsearch{margin-top:12px}',
    'html,body{overflow-x:hidden}',
    '.catrow{display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1.5px dashed var(--dash)}.catrow:first-child{border-top:0}',
    '.catrow .ce{width:54px;flex:none;text-align:center;font-size:20px;padding:8px 4px}.catrow .cn{flex:1;min-width:0;padding:9px 11px}',
    '.catrow.off .ce,.catrow.off .cn{opacity:.4}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var WD_HE = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'], WD_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var M_HE = ['בינואר', 'בפברואר', 'במרץ', 'באפריל', 'במאי', 'ביוני', 'ביולי', 'באוגוסט', 'בספטמבר', 'באוקטובר', 'בנובמבר', 'בדצמבר'];
  var M_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var SH_HE = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'], SH_ES = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

  /* ---------- date on top of the board ---------- */
  F.dateHead = function () {
    var d = new Date(), es = F.lang === 'es', w = d.getDay();
    var name = es ? WD_ES[w].charAt(0).toUpperCase() + WD_ES[w].slice(1) : (w === 6 ? 'שבת' : 'יום ' + WD_HE[w]);
    var date = es ? d.getDate() + ' de ' + M_ES[d.getMonth()] : d.getDate() + ' ' + M_HE[d.getMonth()];
    return '<div class="dhead"><span class="dname h-font">' + esc(name) + '</span><span class="ddate">' + esc(date) + '</span></div>';
  };
  var _vt = F.vToday;
  F.vToday = function () {
    var h = _vt.apply(this, arguments);
    if (!S.boardEdit) h = h.replace('<div class="board', F.dateHead() + '<div class="board');
    return h;
  };

  /* ---------- week calendar: 7 day pills, tap a day to see everything on it ---------- */
  F.dayItems = function (d) {
    var td = todayStr(), out = [];
    var tasks = (d === td ? F.todayTasks() : F.allTasks().filter(function (x) { return x.due === d; })).filter(function (x) { return !x.done; });
    tasks.forEach(function (x) { out.push({ kind: x.kind === 'g' ? 'g' : x.kind === 's' ? 's' : 't', id: x.id, title: x.title, time: x.time || '', a: 'taskEdit', k: x.kind }); });
    if (F.reminders) F.reminders().filter(function (r) { return r.time && F.remToday(r, d); }).forEach(function (r) {
      F.remTimes(r).forEach(function (tm) { out.push({ kind: 'r', id: r.id, title: '⏰ ' + r.title, time: tm, a: 'remEdit' }); });
    });
    if (F.calDay && S.cal) F.calDay(d).forEach(function (x) {
      out.push(x.kind === 'busy' ? { kind: 'busy', id: x.id, title: x.name + ' · ' + x.title, time: x.time, end: x.end, who: x.who } : { kind: 'cal', id: x.id, title: x.title, time: x.time, end: x.end, loc: x.loc, a: 'calOpen', allDay: !x.time });
    });
    return out.sort(function (a, b) {
      var ka = a.allDay ? '0' : a.time ? '1' + a.time : '2', kb = b.allDay ? '0' : b.time ? '1' + b.time : '2';
      return ka < kb ? -1 : ka > kb ? 1 : 0;
    });
  };
  F.calHomeExtra = function () {
    var td = todayStr(), sel = S.calSel && S.calSel >= td && S.calSel <= addDays(td, 6) ? S.calSel : td, es = F.lang === 'es';
    var calOn = F.calOk && F.calOk(), now = nowHM();
    var h = '<div class="cweek"><div class="cweek-h"><span class="h-font">📅 ' + t('היומן') + '</span><button class="link" data-a="' + (calOn ? 'calNew' : 'remNew') + '">+ ' + (calOn ? t('פגישה') : t('תזכורת')) + '</button></div><div class="cdays">';
    for (var i = 0; i < 7; i++) {
      var d = addDays(td, i), dt = new Date(d + 'T12:00:00'), has = F.dayItems(d).filter(function (x) { return x.kind !== 'busy' && x.kind !== 'r'; }).length;
      h += '<button class="cday' + (d === sel ? ' on' : '') + (d === td ? ' td' : '') + '" data-a="calSel" data-d="' + d + '"><span class="w">' + (i === 0 ? t('היום') : (es ? SH_ES : SH_HE)[dt.getDay()]) + '</span><span class="n num">' + dt.getDate() + '</span>' + (has ? '<i class="dot"></i>' : '') + '</button>';
    }
    h += '</div><div class="clist">';
    var items = F.dayItems(sel);
    if (!items.length) h += '<div class="cempty">' + (sel === td ? t('יום פנוי. אין כלום ביומן 🌤️') : t('אין כלום ביום הזה 🌤️')) + '</div>';
    items.forEach(function (x) {
      var past = sel === td && x.time && (x.end || x.time) < now;
      var timeH = x.allDay ? t('כל היום') : x.time ? esc(x.time) + (x.end ? '<small>' + esc(x.end) + '</small>' : '') : '✅';
      var sub = x.kind === 'cal' && x.loc ? '<div class="ss">📍 ' + esc(x.loc) + '</div>' : x.kind === 'r' ? '<div class="ss">' + t('תזכורת') + '</div>' : '';
      h += '<button class="crow k-' + x.kind + (past ? ' past' : '') + '"' + (x.a ? ' data-a="' + x.a + '" data-id="' + esc(x.id) + '"' + (x.k ? ' data-k="' + esc(x.k) + '"' : '') : '') + '><span class="ct num">' + timeH + '</span><span class="cb"></span>' + (x.kind === 'busy' ? F.face(x.who, 22) : '') + '<div class="grow"><div class="tt">' + esc(x.title || '') + '</div>' + sub + '</div></button>';
    });
    h += '</div>';
    if (!calOn && !/calendar/.test(String(F.auth().scopes || ''))) h += '<button class="row calconnect" data-a="calConnect" style="width:100%;border-top:1.5px dashed var(--dash)">📅 ' + t('לחבר את היומן של גוגל') + '<span class="muted">›</span></button>';
    else if (S.calErr === 'api') h += '<div class="hint">⚠️ ' + t('צריך להפעיל את Google Calendar API בפרויקט בגוגל קלאוד, ואז לרענן.') + '</div>';
    return h + '</div>';
  };
  F.A.calSel = function (el) { S.calSel = el.getAttribute('data-d'); F.render(); };

  /* ---------- supermarket mode: only what's missing, search, optional prices per store ---------- */
  F.superOn = function () { var a = Date.parse(F.ps('superAt', '') || ''); return !!a && Date.now() - a < 5 * 36e5; };
  F.pKey = function (n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' '); };
  F.prices = function () { return F.ss('prices', {}) || {}; };
  F.priceOf = function (name, store) {
    var p = F.prices()[F.pKey(name)] || {}, here = store && p[store], all = Object.keys(p).map(function (k) { return { s: k, v: num(p[k][0]), d: p[k][1] }; }).sort(function (x, y) { return x.v - y.v; });
    return { here: here ? num(here[0]) : 0, all: all };
  };
  F.superStores = function () {
    var c = {}; Object.keys(F.prices()).forEach(function (k) { Object.keys(F.prices()[k]).forEach(function (st) { c[st] = (c[st] || 0) + 3; }); });
    (S.shared ? S.shared.live('expenses') : []).concat(S.priv ? S.priv.live('money') : []).forEach(function (e) { if (String(e.category || '').split(',').indexOf('super') >= 0 && e.desc) { var k = F.shopKey ? F.shopKey(e.desc) : e.desc; if (k && k.length < 20) c[k] = (c[k] || 0) + 1; } });
    return Object.keys(c).sort(function (x, y) { return c[y] - c[x]; }).slice(0, 8);
  };
  F.superStart = function () {
    S.form = { kind: 'superStart' };
    var h = head('🛒 ' + t('באיזה סופר?'), false);
    var st = F.superStores();
    if (st.length) h += '<div class="chips" style="margin-top:6px">' + st.map(function (x) { return '<button class="chip" data-a="superGo" data-v="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>';
    h += '<form class="addline" data-f="superGoF"><input name="q" placeholder="' + t('או לכתוב שם…') + '" autocomplete="off"><button class="go" type="submit">›</button></form>';
    h += '<button class="link" data-a="superGo" data-v="" style="display:block;margin:12px auto">' + t('בלי לציין') + '</button>';
    h += '<div class="hint">' + t('לפי הסופר אזכור מחירים, אם תקליד אותם.') + '</div>';
    F.sheet(h);
  };
  F.superBegin = function (store) {
    F.close(); S.superQ = ''; S.superUndo = null;
    F.run(F.setSet(S.priv, 'superAt', new Date().toISOString()).then(function () { return F.setSet(S.priv, 'superStore', store || ''); })).then(function () { F.render(); window.scrollTo(0, 0); }).catch(function () {});
  };
  document.addEventListener('submit', function (ev) {
    var f = ev.target; if (!f || f.getAttribute('data-f') !== 'superGoF') return;
    ev.preventDefault(); ev.stopPropagation(); var v = (f.q.value || '').trim(); if (v) F.superBegin(v);
  }, true);
  F.vSuper = function () {
    var store = F.ps('superStore', ''), q = String(S.superQ || '').trim().toLowerCase();
    var open = F.shopItems().filter(function (i) { return !i.done; }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'he'); });
    var est = 0, known = 0; open.forEach(function (i) { var p = F.priceOf(i.name, store), v = p.here || (p.all[0] && p.all[0].v) || 0; if (v) { est += v * (num(i.qty) || 1); known++; } });
    var h = F.topbar('🛒 ' + (store ? esc(store) : t('בסופר')));
    h += '<div class="superon"><div class="grow">' + tf('חסרים {n}', { n: open.length }) + (known ? '<div class="s" style="font-weight:400;font-size:13px">' + esc(tf('בערך {a} ל־{k} מוצרים עם מחיר', { a: money(est, 'ILS', 0), k: known })) + '</div>' : '') + '</div><button class="btn" style="margin:0;width:auto;padding:0 16px;height:42px;white-space:nowrap" data-a="superOff">' + t('סיימתי ✓') + '</button></div>';
    h += '<input id="superQ" style="margin-top:12px" placeholder="🔍 ' + t('חיפוש ברשימה…') + '" value="' + esc(S.superQ || '') + '" autocomplete="off">';
    h += '<div class="card" id="superList">' + F.superRows(open, q, store) + '</div>';
    h += '<form class="addline" data-f="shopAdd"><input name="q" placeholder="' + t('שכחנו משהו? להוסיף…') + '" autocomplete="off"><button class="go" type="submit">+</button></form>';
    if (S.superUndo) h += '<div class="undobar"><span class="grow">✓ ' + esc(S.superUndo.name) + '</span><button class="link" data-a="superUndo">' + t('בטל') + '</button></div>';
    return h;
  };
  F.superRows = function (open, q, store) {
    var list = open.filter(function (i) { return !q || String(i.name).toLowerCase().indexOf(q) >= 0; });
    if (!list.length) return '<div class="empty">' + (q ? t('לא מצאתי.') : t('אין מה לקנות 🎉')) + '</div>';
    return list.map(function (i) {
      var p = F.priceOf(i.name, store), hint = [];
      if (p.here) hint.push(tf('פה {a}', { a: money(p.here, 'ILS') }));
      var other = p.all.filter(function (x) { return x.s !== store; })[0];
      if (other) hint.push((p.here && other.v < p.here ? '⬇️ ' : '') + other.s + ' ' + money(other.v, 'ILS'));
      return '<div class="row"><button class="chk" data-a="superChk" data-id="' + esc(i.id) + '"></button><span style="font-size:22px">' + esc(i.emoji || catOf(F.SHOPCATS, i.category)[1]) + '</span><div class="grow"><div class="t">' + esc(i.name) + (i.qty ? ' <span class="muted" style="font-weight:400">· ' + esc(i.qty) + '</span>' : '') + '</div>' + (hint.length ? '<div class="s">' + esc(hint.join(' · ')) + '</div>' : '') + '</div><input class="sprice" data-id="' + esc(i.id) + '" inputmode="decimal" placeholder="₪" aria-label="' + t('מחיר') + '" value="' + (p.here ? '' : '') + '"></div>';
    }).join('');
  };
  document.addEventListener('input', function (ev) {
    if (ev.target.id !== 'superQ') return;
    S.superQ = ev.target.value; var box = $('superList'); if (!box) return;
    var open = F.shopItems().filter(function (i) { return !i.done; }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'he'); });
    box.innerHTML = F.superRows(open, S.superQ.trim().toLowerCase(), F.ps('superStore', ''));
  });
  var _vs = F.vShop;
  F.vShop = function () {
    if (S.shopView !== 'staples' && F.superOn()) return F.vSuper();
    var h = _vs.apply(this, arguments);
    if (S.shopView === 'staples') return h;
    return h.replace('<form class="addline"', '<button class="btn superbtn" style="margin-top:12px" data-a="superStart">🛒 ' + t('אני בסופר') + '</button><form class="addline"');
  };
  Object.assign(F.A, {
    superStart: function () { F.superStart(); },
    superGo: function (el) { F.superBegin(el.getAttribute('data-v') || ''); },
    superChk: function (el) {
      var id = el.getAttribute('data-id'), it = S.shared.find('shopping', id); if (!it) return;
      var inp = document.querySelector('.sprice[data-id="' + id + '"]'), pr = inp ? num(String(inp.value).replace(',', '.')) : 0, store = F.ps('superStore', '');
      var ps = [S.shared.update('shopping', it, { done: true, doneAt: new Date().toISOString(), doneBy: F.me() })];
      S.superSpent = (S.superSpent || 0) + pr * (num(it.qty) || 1);
      if (pr > 0) { var all = F.prices(), k = F.pKey(it.name); all[k] = all[k] || {}; all[k][store || '?'] = [pr, todayStr()]; ps.push(F.setSet(S.shared, 'prices', all)); }
      S.superUndo = { id: id, name: it.name, pr: pr * (num(it.qty) || 1) };
      clearTimeout(F._suT); F._suT = setTimeout(function () { S.superUndo = null; if (S.view === 'shop') F.render(); }, 5000);
      F.run(Promise.all(ps)).then(function () { F.render(); }).catch(function () {});
    },
    superUndo: function () {
      var u = S.superUndo; if (!u) return; var it = S.shared.find('shopping', u.id); S.superUndo = null; S.superSpent = Math.max(0, (S.superSpent || 0) - (u.pr || 0));
      if (it) F.run(S.shared.update('shopping', it, { done: false, doneAt: '', doneBy: '' })).then(function () { F.render(); }).catch(function () {});
    },
    superOff: function () {
      var store = F.ps('superStore', ''), spent = Math.round((S.superSpent || 0) * 100) / 100; S.superSpent = 0; S.superUndo = null;
      F.run(F.setSet(S.priv, 'superAt', '')).then(function () {
        F.render();
        var pre = { desc: store || t('סופר'), category: 'super', amount: spent || '' };
        if (F.members().length > 1) F.expenseForm(null, pre); else F.moneyForm(null, 'expense', pre);
      }).catch(function () {});
    }
  });
  S.shopPlace = '';

  /* ---------- categories: rename, change emoji, hide (built-in and your own) ---------- */
  F.catOv = function () { return F.ss('catOv', {}) || {}; };
  F.catHidden = function () { return F.ss('catHidden', []) || []; };
  var _acc = F.applyCustomCats;
  F.applyCustomCats = function () {
    _acc.apply(this, arguments);
    var ov = F.catOv();
    for (var i = 0; i < F.CATS.length; i++) { var c = F.CATS[i], o = ov[c[0]]; if (o) F.CATS[i] = [c[0], o[0] || c[1], o[1] || c[2]]; }
  };
  F.catChipsHtml = function (sel) {
    F.applyCustomCats();
    var on = String(sel || '').split(',').filter(Boolean), hid = F.catHidden();
    return '<div class="chips">' + F.CATS.filter(function (c) { return hid.indexOf(c[0]) < 0 || on.indexOf(c[0]) >= 0; }).map(function (c) { return '<button type="button" class="chip' + (on.indexOf(c[0]) >= 0 ? ' on' : '') + '" data-a="catChip" data-v="' + esc(c[0]) + '">' + esc(c[1]) + ' ' + esc(t(c[2])) + '</button>'; }).join('') +
      (S.shared ? '<button type="button" class="chip" data-a="catNew" style="border-style:dashed">＋ ' + t('קטגוריה') + '</button><button type="button" class="chip" data-a="catsManage" style="border-style:dashed">✏️ ' + t('עריכה') + '</button>' : '') + '</div>';
  };
  F.catsManage = function () {
    F.applyCustomCats();
    var hid = F.catHidden();
    var h = '<div class="sheet-h"><button class="x" data-a="catsClose">' + t('ביטול') + '</button><span class="h-font">' + t('קטגוריות') + '</span><button class="ok" data-a="catsSave">' + t('שמירה') + '</button></div>';
    h += '<div class="hint">' + t('משנים שם או אימוג׳י ישר בשורה. המתג מסתיר קטגוריה מהבחירה (הוצאות ישנות נשארות איתה). משותף לשניכם.') + '</div><div class="card" id="catRows">';
    h += F.CATS.map(function (c) {
      var off = hid.indexOf(c[0]) >= 0;
      return '<div class="catrow' + (off ? ' off' : '') + '" data-id="' + esc(c[0]) + '"><input class="ce" value="' + esc(c[1]) + '" aria-label="emoji"><input class="cn" value="' + esc(t(c[2])) + '">' + (c[0] === 'other' ? '<span style="width:52px"></span>' : '<button class="toggle' + (off ? '' : ' on') + '" data-a="catVis" aria-label="' + t('להציג') + '"></button>') + '</div>';
    }).join('') + '</div>';
    h += '<button class="btn wh" data-a="catNew">＋ ' + t('קטגוריה חדשה') + '</button>';
    var box = document.createElement('div'); box.className = 'scrim'; box.style.zIndex = 45; box.id = 'catsBox'; box.innerHTML = '<div class="sheet">' + h + '</div>';
    document.body.appendChild(box);
  };
  Object.assign(F.A, {
    catsManage: function () { F.catsManage(); },
    catsClose: function () { var b = $('catsBox'); if (b) b.remove(); },
    catVis: function (el) { el.classList.toggle('on'); el.closest('.catrow').classList.toggle('off', !el.classList.contains('on')); },
    catsSave: function () {
      var base = {}; F.BASE_CATS.forEach(function (c) { base[c[0]] = c; });
      var custom = (F.ss('customCats', []) || []).slice(), ov = {}, hid = [];
      [].forEach.call(document.querySelectorAll('#catRows .catrow'), function (r) {
        var id = r.getAttribute('data-id'), e = r.querySelector('.ce').value.trim(), n = r.querySelector('.cn').value.trim(), tg = r.querySelector('.toggle');
        if (tg && !tg.classList.contains('on')) hid.push(id);
        var b = base[id];
        if (b) { if ((e && e !== b[1]) || (n && n !== t(b[2]) && n !== b[2])) ov[id] = [e && e !== b[1] ? e : '', n && n !== t(b[2]) && n !== b[2] ? n : '']; }
        else custom.forEach(function (c, i) { if (c[0] === id) custom[i] = [id, e || c[1], n || c[2]]; });
      });
      var bx = $('catsBox'); if (bx) bx.remove();
      F.run(F.setSet(S.shared, 'catOv', ov).then(function () { return F.setSet(S.shared, 'catHidden', hid); }).then(function () { return F.setSet(S.shared, 'customCats', custom); }), t('נשמר ✓')).then(function () {
        F.applyCustomCats(); var cb = $('catBox'); if (cb && S.form) cb.innerHTML = F.catChipsHtml(S.form.category); F.render();
      }).catch(function () {});
    }
  });
  /* a new category made from inside the manager shows up in it right away */
  var _cns = F.A.catNewSave;
  F.A.catNewSave = function () { var r = _cns.apply(this, arguments); if ($('catsBox')) setTimeout(function () { F.A.catsClose(); F.catsManage(); }, 900); return r; };
})();

/* ---------- add sheet: one expense button, alphabetical, two columns · categories A–Z · search in every list ---------- */
(function () {
  F.addSheet = (function (orig) {
    return function () {
      orig.apply(this, arguments);
      var menu = document.querySelector('#sheet .menu'); if (!menu) return;
      var items = [['shopQuick', '🛒', t('הוספה לרשימת קניות'), 'var(--yel)'], ['expAny', '💸', t('הוצאה'), 'var(--peach)'], ['incomeNew', '💰', t('הכנסה'), 'var(--mintS)'], ['habitPick', '💧', t('הרגל'), '#fff'], ['taskNew', '✅', t('משימה'), 'var(--mintS)'], ['calNew', '📅', t('פגישה'), '#fff'], ['remNew', '⏰', t('תזכורת'), 'var(--sky)']];
      items.sort(function (a, b) { return a[2].localeCompare(b[2], F.lang === 'es' ? 'es' : 'he'); });
      if (items.length % 2) { var lng = items.reduce(function (m, x, i) { return x[2].length > items[m][2].length ? i : m; }, 0); items[lng].wide = 1; var w = items.splice(lng, 1)[0]; items.unshift(w); }
      menu.className = 'menu two';
      menu.innerHTML = items.map(function (b) { return '<button class="' + (b.wide ? 'wide' : '') + '" data-a="' + b[0] + '" style="background:' + b[3] + '"><span class="e">' + b[1] + '</span>' + esc(b[2]) + '</button>'; }).join('');
    };
  })(F.addSheet);
  F.A.expAny = function () {
    F.close();
    if (F.members().length > 1 && store.get('fer.expScope') !== 'priv') F.expenseForm(null); else F.moneyForm(null, 'expense');
  };
  var _tp = F.A.toPersonal, _ts = F.A.toShared;
  F.A.toPersonal = function () { store.set('fer.expScope', 'priv'); return _tp.apply(this, arguments); };
  F.A.toShared = function () { store.set('fer.expScope', 'shared'); return _ts.apply(this, arguments); };

  var _acc2 = F.applyCustomCats;
  F.applyCustomCats = function () {
    _acc2.apply(this, arguments);
    var other = F.CATS.filter(function (c) { return c[0] === 'other'; }), rest = F.CATS.filter(function (c) { return c[0] !== 'other'; });
    rest.sort(function (a, b) { return t(a[2]).localeCompare(t(b[2]), F.lang === 'es' ? 'es' : 'he'); });
    F.CATS.length = 0; [].push.apply(F.CATS, rest.concat(other));
  };

  /* search box on top of every list (money, tasks, shopping): filters the rows on screen */
  S.lq = {};
  F.listKey = function () { return S.view === 'money' ? 'money:' + S.moneyTab : S.view; };
  F.applyListSearch = function () {
    var app = $('app'); if (!app || ['money', 'tasks', 'shop'].indexOf(S.view) < 0 || (S.view === 'shop' && (S.shopView === 'staples' || F.superOn()))) return;
    var cards = [].filter.call(app.querySelectorAll('.card'), function (c) { return c.querySelectorAll(':scope > .row, :scope > button.row').length >= 1; });
    if (!cards.length) return;
    var first = cards[0], key = F.listKey(), q = S.lq[key] || '';
    var inp = document.createElement('input'); inp.id = 'listQ'; inp.className = 'lsearch'; inp.autocomplete = 'off'; inp.value = q;
    inp.placeholder = '🔍 ' + (S.view === 'money' ? t('חיפוש: שם, סכום, קטגוריה…') : t('חיפוש…'));
    first.parentNode.insertBefore(inp, first);
    [].forEach.call(app.querySelectorAll('[data-a=moneyEdit][data-id],[data-a=expEdit][data-id]'), function (r) {
      var id = r.getAttribute('data-id'), x = r.getAttribute('data-a') === 'expEdit' ? S.shared && S.shared.find('expenses', id) : S.priv && S.priv.find('money', id);
      if (x) r.setAttribute('data-s', F.catIds(x.category).map(function (k) { return t(catOf(F.CATS.concat(F.INCOME || []), k)[2]); }).join(' ') + ' ' + (x.amount || '') + ' ' + (x.note || ''));
    });
    var run = function () {
      var v = inp.value.trim().toLowerCase(); S.lq[key] = inp.value;
      cards.forEach(function (c) {
        var vis = 0;
        [].forEach.call(c.querySelectorAll(':scope > .row, :scope > button.row'), function (r) {
          var txt = (r.innerText + ' ' + (r.getAttribute('data-s') || '')).toLowerCase().replace(/[₪,]/g, '');
          var ok = !v || txt.indexOf(v.replace(/[₪,]/g, '')) >= 0; r.style.display = ok ? '' : 'none'; if (ok) vis++;
        });
        c.style.display = vis || !v ? '' : 'none';
      });
    };
    inp.addEventListener('input', run);
    if (q) run();
  };
  var _r = F.render;
  F.render = function () {
    var a = document.activeElement, had = a && a.id === 'listQ', pos = had ? a.selectionStart : 0;
    _r.apply(this, arguments);
    try { F.applyListSearch(); } catch (e) {}
    if (had) { var n = $('listQ'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } }
  };
})();
