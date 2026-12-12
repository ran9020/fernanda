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

  /* ---------- "I'm at the supermarket" ---------- */
  F.superOn = function () { var a = Date.parse(F.ps('superAt', '') || ''); return a && Date.now() - a < 3 * 36e5; };
  var _vs = F.vShop;
  F.vShop = function () {
    var h = _vs.apply(this, arguments);
    if (S.shopView === 'staples') return h;
    var o = F.others()[0], box;
    if (F.superOn()) box = '<div class="superon"><span style="font-size:26px">🛒</span><div class="grow">' + t('מצב סופר') + '<div class="s" style="font-weight:400;font-size:13px">' + (o ? esc(tf('{n} קיבל/ה הודעה. מה שיוסיף/תוסיף יופיע פה.', { n: o.name })) : '') + '</div></div><button class="btn" style="margin:0;width:auto;padding:0 16px;height:42px;white-space:nowrap" data-a="superOff">' + t('סיימתי ✓') + '</button></div>';
    else box = '<button class="btn superbtn" style="margin-top:12px" data-a="superStart">🛒 ' + t('אני בסופר') + '</button>';
    return h.replace('<form class="addline"', box + '<form class="addline"');
  };
  F.A.superStart = function () {
    var o = F.others()[0];
    F.run(F.setSet(S.priv, 'superAt', new Date().toISOString()).then(function () { return F.writeStatus && F.writeStatus(); })).then(function () {
      F.render(); F.toast(o ? tf('{n} יקבל/תקבל הודעה תוך כמה דקות 📣', { n: o.name }) : t('מצב סופר 🛒'), 3500);
    }).catch(function () {});
  };
  F.A.superOff = function () {
    var bought = F.shopItems().filter(function (i) { return i.done; }).length;
    F.run(F.setSet(S.priv, 'superAt', '').then(function () { return F.writeStatus && F.writeStatus(); })).then(function () {
      F.render(); if (bought && F.A.shopToExp) F.A.shopToExp();
    }).catch(function () {});
  };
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
