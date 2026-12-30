/* Fernanda · phase B on the phone: reminders, push (OneSignal), status card, Google Tasks copy, widgets & shortcuts */
'use strict';
var CFG2 = window.FERNANDA_CONFIG || {};
F.workerUrl = function () { var c = CFG2.workerUrl && CFG2.workerUrl.indexOf('PASTE') < 0 ? CFG2.workerUrl : ''; return c || String((S.shared && F.ss('workerUrl', '')) || F.ps('workerUrl', '') || ''); };

/* ================= reminders (private sheet) ================= */
F.reminders = function () { return S.priv ? S.priv.live('reminders').filter(function (r) { return r.active !== false; }).sort(function (a, b) { return String(a.time).localeCompare(String(b.time)); }) : []; };
F.remTimes = function (r) { return String(r.time || '').split(',').map(function (x) { return x.trim(); }).filter(function (x) { return /^\d{2}:\d{2}$/.test(x); }); };
F.timesBetween = function (from, to, every) {
  var m = function (hm) { var p = hm.split(':'); return Number(p[0]) * 60 + Number(p[1]); }, a = m(from), b = m(to), st = Math.round(num(every) * 60) || 120, out = [];
  if (b < a) b += 1440;
  for (var x = a; x <= b && out.length < 24; x += st) out.push(pad(Math.floor(x / 60) % 24) + ':' + pad(x % 60));
  return out;
};
F.remDays = function (r) { var d = r.days; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { d = []; } } return Array.isArray(d) ? d.map(Number) : []; };
F.remToday = function (r, dateStr) {
  dateStr = dateStr || todayStr();
  var days = F.remDays(r);
  if (!days.length) return r.date === dateStr;
  return days.indexOf(new Date(dateStr + 'T12:00:00').getDay()) >= 0;
};
F.todayReminders = function () {
  var td = todayStr();
  var out = []; F.reminders().filter(function (r) { return r.time && F.remToday(r, td); }).forEach(function (r) { F.remTimes(r).forEach(function (tm) { out.push({ kind: 'r', id: r.id, title: '⏰ ' + r.title, time: tm, due: td, done: false }); }); }); return out;
};
var DAY_HE = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'], DAY_ES = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
F.remRepeatOf = function (days) {
  var s = days.slice().sort().join(',');
  return !days.length ? 'once' : s === '0,1,2,3,4,5,6' ? 'day' : s === '0,1,2,3,4' ? 'weekdays' : days.length === 1 ? 'week' : 'custom';
};
F.remForm = function (r, preset) {
  var src = r || preset || {}, days = r ? F.remDays(r) : [0, 1, 2, 3, 4, 5, 6];
  var rep = r ? F.remRepeatOf(days) : 'day';
  var tms = r ? F.remTimes(r) : [], multi = tms.length > 1, every = multi ? (function () { var p = function (hm) { var q = hm.split(':'); return Number(q[0]) * 60 + Number(q[1]); }; var d = (p(tms[1]) - p(tms[0]) + 1440) % 1440; return String(d / 60); })() : '2';
  S.form = { kind: 'rem', r: r, rep: rep, days: days.slice(), priv: src.private ? '1' : '', habit: src.habit || '', multi: multi ? '1' : '', every: every };
  var h = head(r ? t('עריכת תזכורת') : t('תזכורת ⏰'));
  h += '<input class="field" name="title" placeholder="' + t('על מה להזכיר?') + '" value="' + esc(src.title || '') + '" autocomplete="off">';
  h += '<div style="margin-top:10px">' + chips('multi', [['', t('פעם ביום')], ['1', '🔁 ' + t('כמה פעמים ביום')]], S.form.multi) + '</div>';
  h += '<div class="lbl" id="remTimeLbl">⏰ ' + (multi ? t('מ־') : t('שעה')) + '</div><input type="time" name="time" value="' + esc(tms[0] || src.time || '09:00') + '" style="font-size:28px;font-weight:800;text-align:center">';
  h += '<div id="remMulti" class="' + (multi ? '' : 'hide') + '"><div class="lbl">' + t('עד') + '</div><input type="time" name="time2" value="' + esc(multi ? tms[tms.length - 1] : '21:00') + '" style="font-size:28px;font-weight:800;text-align:center"><div class="lbl">' + t('כל') + '</div>' + chips('every', [['1', t('שעה')], ['1.5', t('שעה וחצי')], ['2', t('שעתיים')], ['3', t('3 שעות')], ['4', t('4 שעות')]].concat(F.rndForm ? [['rnd', t('אקראי')]] : []), S.form.every) + '<div class="hint" id="remTimesHint"></div></div>';
  h += '<div class="lbl">' + t('חוזר') + '</div>' + chips('rep', [['once', t('פעם אחת')], ['day', t('כל יום')], ['weekdays', t('ימי חול')], ['week', t('כל שבוע')], ['custom', t('בחירת ימים')]], rep);
  h += '<div id="remDays"></div>';
  h += '<div class="card" style="margin-top:12px"><div class="row"><div class="grow"><div class="t">🔒 ' + t('פרטית') + '</div><div class="s">' + t('בפוש יופיע רק "⏰ תזכורת פרטית"') + '</div></div><button class="toggle' + (S.form.priv ? ' on' : '') + '" data-a="remPriv"></button></div>';
  var hs = F.habits();
  if (hs.length) h += '<div class="row"><div class="grow"><div class="t">' + t('לחבר להרגל') + '</div><div class="s">' + t('לחיצה על הפוש = ✓ בהרגל') + '</div></div></div>' + chips('habit', [['', t('בלי')]].concat(hs.map(function (x) { return [x.id, esc(x.emoji + ' ' + t(x.name))]; })), S.form.habit);
  h += '</div>';
  var t0 = tms[0] || src.time || '09:00', l = F.line('reminder', { time: t0, time5: F.plus5(t0) });
  h += '<div class="hint" id="remHint">' + esc(F.lang === 'es' ? l.es : l.he) + '</div>';
  if (r) h += '<button class="btn wh" data-a="remDel" style="color:var(--bur)">🗑️ ' + t('מחיקה') + '</button>';
  F.sheet(h, function (el) {
    F.remDaysUI(src.date);
    el.querySelector('[name=time]').addEventListener('input', function (ev) { var l2 = F.line('reminder', { time: ev.target.value, time5: F.plus5(ev.target.value) }); $('remHint').textContent = F.lang === 'es' ? l2.es : l2.he; });
    if (!r) setTimeout(function () { var i = el.querySelector('[name=title]'); if (!i.value) i.focus(); }, 250);
  });
};
F.plus5 = function (hm) { var p = String(hm || '09:00').split(':'), m = Number(p[0]) * 60 + Number(p[1]) + 5; return pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60); };
F.remDaysUI = function (date) {
  var f = S.form, box = $('remDays'); if (!box) return;
  if (f.rep === 'once') { box.innerHTML = '<div class="lbl">' + t('תאריך') + '</div><input type="date" name="rdate" value="' + esc(date || todayStr()) + '">'; return; }
  if (f.rep === 'day') f.days = [0, 1, 2, 3, 4, 5, 6]; else if (f.rep === 'weekdays') f.days = [0, 1, 2, 3, 4]; else if (f.rep === 'week' && f.days.length !== 1) f.days = [new Date().getDay()];
  var names = F.lang === 'es' ? DAY_ES : DAY_HE;
  box.innerHTML = '<div class="lbl">' + t('ימים') + '</div><div style="display:flex;gap:6px;flex-wrap:wrap">' + names.map(function (n, i) {
    var on = f.days.indexOf(i) >= 0;
    return '<button type="button" data-a="remDay" data-i="' + i + '" style="width:40px;height:40px;border-radius:99px;border:2px solid var(--ink);font-weight:800;background:' + (on ? 'var(--ink);color:var(--yel)' : '#fff') + '">' + n + '</button>';
  }).join('') + '</div>';
};
F.saveRem = function () {
  var f = S.form, title = fv('title'), time = fv('time');
  if (!title) { F.toast(t('צריך כותרת')); return; }
  if (!/^\d{2}:\d{2}$/.test(time)) { F.toast(t('צריך שעה')); return; }
  if (f.multi) { var t2 = fv('time2'); if (!/^\d{2}:\d{2}$/.test(t2)) { F.toast(t('צריך שעה')); return; } time = F.timesBetween(time, t2, f.every === 'rnd' ? '2' : f.every).join(','); }
  var days = f.rep === 'once' ? [] : f.days.slice().sort();
  if (f.rep !== 'once' && !days.length) { F.toast(t('צריך לבחור לפחות יום אחד')); return; }
  var o = { title: title, time: time, days: days, date: f.rep === 'once' ? (fv('rdate') || todayStr()) : '', private: !!f.priv, habit: f.habit || '', active: true };
  var id = f.r ? f.r.id : uid(); if (F.remSaving && F.remSaving(id, f) === false) return;
  F.close();
  F.run(f.r ? S.priv.update('reminders', f.r, o) : S.priv.append('reminders', Object.assign({ id: id }, o)), t('נשמר ⏰')).then(function () {
    if (F.pushState() !== 'on') F.toast(t('נשמר. כדי לקבל פוש: הגדרות ← 🔔 פוש'), 4000);
  }).catch(function () {});
};
F.remList = function () {
  var list = F.reminders(), names = F.lang === 'es' ? DAY_ES : DAY_HE;
  var lbl = function (r) {
    var d = F.remDays(r), rep = F.remRepeatOf(d);
    return rep === 'once' ? F.dueLabel(r.date) || r.date : rep === 'day' ? t('כל יום') : rep === 'weekdays' ? t('ימי חול') : d.map(function (i) { return names[i]; }).join(' ');
  };
  var h = head(t('תזכורות ⏰'), false);
  h += '<div class="card">' + (list.length ? list.map(function (r) {
    return '<button class="row" style="width:100%;text-align:start" data-a="remEdit" data-id="' + esc(r.id) + '"><span class="h-font num" dir="ltr" style="flex:none;width:auto;white-space:nowrap;font-size:' + (F.remTimes(r).length > 1 || F.rndOf && F.rndOf(r) ? '15' : '20') + 'px">' + esc(F.rndOf && F.rndOf(r) ? F.rndOf(r).a + '–' + F.rndOf(r).b : F.remTimes(r).length > 1 ? F.remTimes(r)[0] + '–' + F.remTimes(r).slice(-1)[0] : r.time) + '</span><div class="grow"><div class="t">' + (r.private ? '🔒 ' : '') + esc(r.title) + '</div><div class="s">' + esc(lbl(r) + (F.rndOf && F.rndOf(r) ? ' · ' + t('בזמנים אקראיים') : F.remTimes(r).length > 1 ? ' · ' + tf('{n} פעמים', { n: F.remTimes(r).length }) : '')) + '</div></div><span class="muted">›</span></button>';
  }).join('') : '<div class="empty">' + t('אין תזכורות עדיין.') + '</div>') + '</div>';
  h += '<button class="btn" data-a="remNew">+ ⏰ ' + t('תזכורת חדשה') + '</button>';
  if (F.pushState() !== 'on') h += '<div class="hint" style="text-align:center">🔕 ' + t('הפוש לא מופעל בטלפון הזה.') + ' <button class="link" data-a="pushSheet">' + t('להפעלה') + '</button></div>';
  F.sheet(h);
};

/* ================= push (OneSignal) ================= */
var OS = { inited: false, ready: false, sdk: null, error: '' };
F.isIOS = function () { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); };
F.isStandalone = function () { return window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches); };
F.initPush = function () {
  if (OS.inited || !CFG2.oneSignalAppId || !F.me()) return;
  OS.inited = true;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  var s = document.createElement('script'); s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; s.defer = true; s.onerror = function () { OS.error = 'load'; };
  document.head.appendChild(s);
  var dir = location.pathname.replace(/[^\/]*$/, '');
  window.OneSignalDeferred.push(function (OneSignal) {
    return OneSignal.init({ appId: CFG2.oneSignalAppId, serviceWorkerPath: dir.replace(/^\//, '') + 'sw.js', serviceWorkerParam: { scope: dir }, notifyButton: { enable: false } }).then(function () {
      OS.sdk = OneSignal; OS.ready = true;
      return OneSignal.login(F.me());
    }).catch(function (e) { OS.error = String((e && e.message) || e); });
  });
};
F.pushState = function () {
  if (!CFG2.oneSignalAppId) return 'nocfg';
  if (F.isIOS() && !F.isStandalone()) return 'ios-home';
  if (!('Notification' in window) || !('serviceWorker' in navigator)) return 'unsupported';
  if (OS.error) return 'error';
  if (!OS.ready) return 'loading';
  if (Notification.permission === 'denied') return 'denied';
  return OS.sdk.User.PushSubscription.optedIn ? 'on' : 'off';
};
F.pushLabel = function () { return { nocfg: t('לא מוגדר'), 'ios-home': t('רק מהמסך הבית'), unsupported: t('לא נתמך'), error: '⚠️', loading: '…', denied: t('חסום'), off: t('כבוי'), on: t('פועל ✓') }[F.pushState()]; };
F.PUSH_TYPES = [['remind', '⏰', 'תזכורות ומשימות עם שעה'], ['task', '📬', 'משימה חדשה בשבילי'], ['done', '✅', 'השני סימן משימה שנתתי'], ['expense', '☕️', 'הוצאה משותפת חדשה'], ['comment', '💬', 'תגובות'], ['settle', '🤝', 'סגירת חשבון ותזכורת חודשית'], ['shop', '🛒', 'פריט חדש בקניות'], ['weekly', '📊', 'סיכום שבועי']];
F.PUSH_DEF = { remind: true, task: true, done: true, expense: true, comment: true, settle: true, shop: false, weekly: true };
F.pushPrefs = function () { return Object.assign({}, F.PUSH_DEF, F.ps('pushPrefs', {}) || {}); };
F.pushSheet = function () {
  var st = F.pushState(), p = F.pushPrefs();
  var msg = {
    nocfg: t('הפוש עוד לא מחובר: צריך להשלים את ההתקנה של שלב ב׳ (ההוראות ב-README).'),
    'ios-home': t('📲 באייפון פוש עובד רק מהאפליקציה שבמסך הבית: בספארי ← שיתוף ← Add to Home Screen, ואז פותחים מהאייקון.'),
    unsupported: t('הדפדפן הזה לא תומך בפוש 😕'), error: t('⚠️ החיבור לפוש לא הצליח. מרעננים את האפליקציה ומנסים שוב.'), loading: t('מתחברת לפוש…'),
    denied: t('🚫 הפוש חסום בטלפון. הגדרות הטלפון ← התראות ← Fernanda ← לאפשר.'), off: t('🔕 הפוש כבוי בטלפון הזה.'), on: t('✅ הפוש פועל בטלפון הזה.')
  }[st];
  var h = head(t('פוש 🔔'), false) + '<div class="card" style="background:' + (st === 'on' ? 'var(--mintS)' : 'var(--sand)') + '">' + esc(msg) + '</div>';
  if (st === 'off') h += '<button class="btn" data-a="pushOn">🔔 ' + t('הפעלת פוש בטלפון הזה') + '</button>';
  if (st === 'on') h += '<button class="btn wh" data-a="pushTest">📲 ' + t('שלחי לי פוש לדוגמה') + '</button>';
  if (st === 'loading') setTimeout(function () { if (S.form && S.form.kind === 'pushSheet') F.pushSheet(); }, 1500);
  h += '<div class="lbl">' + t('מה לקבל (כל אחד בוחר לעצמו)') + '</div><div class="chips">' + F.PUSH_TYPES.map(function (x) { return '<button class="chip' + (p[x[0]] ? ' on' : '') + '" data-a="pushPref" data-v="' + x[0] + '">' + x[1] + ' ' + t(x[2]) + '</button>'; }).join('') + '</div>';
  h += '<div class="card" style="margin-top:12px"><div class="row"><div class="grow"><div class="t">🙈 ' + t('להסתיר שמות של משימות אישיות') + '</div><div class="s">' + t('בפוש יופיע "⏰ משימה" בלי השם') + '</div></div><button class="toggle' + (F.ps('hideTitles', false) ? ' on' : '') + '" data-a="hideTitles"></button></div></div>';
  h += '<div class="hint">' + t('הפוש מגיע עד 5 דקות אחרי השעה. זה לא יומן, זאת פרננדה.') + '</div>';
  h += '<button class="btn wh" data-a="pushDiag">🩺 ' + t('בדיקת פוש: למה משהו לא הגיע?') + '</button>';
  if (st === 'on') h += '<button class="btn wh" data-a="pushOff">' + t('כיבוי הפוש בטלפון הזה') + '</button>';
  F.sheet(h); S.form = { kind: 'pushSheet' };
};

F.pushDiag = function () {
  var u = F.workerUrl(); if (!u) { F.workerSetup(); return; }
  F.sheet(head(t('בדיקת פוש 🩺'), false) + '<div class="empty">⏳</div>');
  F.writeStatus().then(function () { return fetch(u + '?k=' + F.widgetKey() + '&act=diag').then(function (r) { return r.json(); }); }).then(function (d) {
    if (!d.ok) throw new Error(d.error || '?');
    var issues = [], now = Date.parse(d.now), ago = d.lastTick ? Math.round((now - d.lastTick) / 60000) : -1;
    if (d.triggers.indexOf('tick') < 0) issues.push(t('❌ הטריגר של כל 5 דקות לא מותקן. ב-Apps Script מריצים שוב את setup.'));
    else if (ago < 0 || ago > 15) issues.push(tf('❌ הבדיקה האוטומטית לא רצה כבר {n} דקות. ב-Apps Script נכנסים ל-Executions ובודקים שגיאות, או מריצים שוב את setup.', { n: ago < 0 ? '?' : ago }));
    if (d.lastError) issues.push('⚠️ ' + t('שגיאה אחרונה בסקריפט:') + ' ' + d.lastError.slice(0, 220));
    d.members.forEach(function (m) {
      if (!m.card) issues.push(tf('❌ ל{w} אין עדיין כרטיס סטטוס. צריך לפתוח את פרננדה המעודכנת בטלפון שלו/ה.', { w: m.name }));
      else if (m.prefs && !m.prefs.expense) issues.push(tf('ℹ️ {w} כיבה/תה פוש על הוצאות משותפות.', { w: m.name }));
    });
    var notSub = d.log.filter(function (l) { return !l.ok && /not subscribed|invalid_aliases|No subscribers/i.test(l.err); }).map(function (l) { return l.to; });
    notSub.filter(function (e, i) { return notSub.indexOf(e) === i; }).forEach(function (e) { issues.push(tf('❌ {w} לא רשום/ה לפוש: צריך לפתוח את פרננדה ממסך הבית ← הגדרות ← 🔔 פוש ← הפעלה.', { w: F.member(e).name })); });
    var h = head(t('בדיקת פוש 🩺'), false);
    h += '<div class="card" style="background:' + (issues.length ? 'var(--peach)' : 'var(--mintS)') + '">' + (issues.length ? issues.map(esc).join('<br><br>') : '✅ ' + esc(tf('הכול נראה תקין. הבדיקה האחרונה רצה לפני {n} דק׳.', { n: ago }))) + '</div>';
    h += '<div class="lbl">' + t('פושים אחרונים') + '</div><div class="card" style="margin-top:0">' + (d.log.length ? d.log.map(function (l) {
      return '<div class="row"><span>' + (l.ok ? '✅' : '❌') + '</span><div class="grow"><div class="t" style="font-size:13.5px">' + esc(l.title) + '</div><div class="s">' + esc(F.member(l.to).name) + ' · ' + esc(F.agoLabel(Date.parse(l.at))) + (l.err ? ' · ' + esc(String(l.err).slice(0, 90)) : '') + '</div></div></div>';
    }).join('') : '<div class="empty">' + t('עוד לא נשלח שום פוש.') + '</div>') + '</div>';
    F.sheet(h);
  }).catch(function (e) { F.close(); F.handleErr(e); });
};

/* ================= status card (shared sheet, one row per person) ================= */
F.widgetKey = function () {
  var k = F.ps('widgetKey', '');
  if (!k) { k = (uid() + uid() + uid()).replace(/[^a-z0-9]/gi, '').slice(0, 28); setSet(S.priv, 'widgetKey', k).catch(function () {}); }
  return k;
};
F.buildStatus = function () {
  var td = todayStr(), hide = !!F.ps('hideTitles', false), me = F.me();
  var rem = []; F.reminders().forEach(function (r) { F.remTimes(r).forEach(function (tm) { rem.push({ id: r.id, t: r.private ? '' : r.title, time: tm, days: F.remDays(r), date: r.date || '', p: !!r.private, h: r.habit || '' }); }); });
  var tasks = F.allTasks().filter(function (x) { return x.kind === 'g' && !x.done && x.time && x.due && x.due >= addDays(td, -1) && x.due <= addDays(td, 2); }).map(function (x) { return { t: hide ? '' : x.title, due: x.due, time: x.time }; });
  var today = F.todayTasks(), favs = F.habits().filter(function (h) { return h.fav; });
  var nexts = today.filter(function (x) { return !x.done && x.time && x.due === td; }).concat(F.todayReminders()).filter(function (x) { return x.time >= nowHM(); }).sort(function (a, b) { return a.time < b.time ? -1 : 1; });
  var widget = {
    at: new Date().toISOString(), date: td, emoji: F.ferEmoji(), name: F.member(me).name,
    tasks: { done: today.filter(function (x) { return x.done; }).length, total: today.length, open: today.filter(function (x) { return !x.done; }).slice(0, 5).map(function (x) { return (x.kind === 'g' && hide) ? '•' : x.title; }) },
    habits: favs.slice(0, 4).map(function (h) { var v = F.hval(h.id), g = num(h.goal) || 1; return { id: h.id, e: h.emoji, n: t(h.name), v: v, g: g, s: F.hpair(h, v) + (F.isMl(h) ? ' ' + F.hunit(h) : '') }; }),
    next: nexts[0] ? { time: nexts[0].time, t: hide && nexts[0].kind === 'g' ? '' : nexts[0].title } : null
  };
  return { id: me, tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jerusalem'), lang: F.lang, key: F.widgetKey(), prefs: F.pushPrefs(), reminders: rem, tasks: tasks, widget: widget, busy: F.myBusy ? F.myBusy() : [] };
};
var statusT = null, lastStatus = '';
F.statusSoon = function () { clearTimeout(statusT); statusT = setTimeout(F.writeStatus, 2500); };
F.writeStatus = function () {
  if (!S.shared || !S.priv || !F.me()) return Promise.resolve();
  var o = F.buildStatus(), sig = JSON.stringify([o.prefs, o.reminders, o.tasks, o.widget.tasks, o.widget.habits, o.widget.next, o.lang, o.key, o.widget.date, o.busy]);
  if (sig === lastStatus) return Promise.resolve();
  var row = S.shared.find('status', o.id);
  var p = row ? S.shared.update('status', row, o) : S.shared.append('status', o);
  return p.then(function () { lastStatus = sig; }, function () {});
};

/* ================= received tasks → Google Tasks list "Fernanda" (two-way ✓) ================= */
var GT = 'https://tasks.googleapis.com/tasks/v1';
F.fernList = function () {
  var key = 'fer.gtlist.' + F.me(), id = store.get(key);
  if (id) return Promise.resolve(id);
  return F.gfetch(GT + '/users/@me/lists?maxResults=100').then(function (j) {
    var l = (j.items || []).filter(function (x) { return x.title === 'Fernanda'; })[0];
    return l ? l.id : F.gfetch(GT + '/users/@me/lists', { method: 'POST', body: { title: 'Fernanda' } }).then(function (n) { return n.id; });
  }).then(function (lid) { store.set(key, lid); return lid; });
};
F.copyTasksSync = function () {
  if (!F.ps('copyTasks', false) || S.tasksErr || !S.shared) return Promise.resolve();
  var me = F.me();
  return F.fernList().then(function (lid) {
    return F.gfetch(GT + '/lists/' + lid + '/tasks?maxResults=100&showCompleted=true&showHidden=true').then(function (j) {
      var gl = j.items || [], byId = {}; gl.forEach(function (g) { byId[g.id] = g; });
      var links = {}; S.priv.rows('taskmeta').forEach(function (m) { if (/^link:/.test(m.id) && m.time) links[m.id.slice(5)] = m; });
      var jobs = [];
      S.shared.live('tasks').forEach(function (x) {
        var mine = (x.owner === me || x.owner === 'all') && x.createdBy !== me;
        var link = links[x.id], g = link && byId[link.time];
        if (!mine) return;
        if (!link || !g) {
          if (x.done) return;
          jobs.push(F.gfetch(GT + '/lists/' + lid + '/tasks', { method: 'POST', body: { title: x.title, notes: (x.note || '') + '\n— Fernanda · ' + F.member(x.createdBy).name, due: x.due ? x.due + 'T00:00:00.000Z' : undefined } }).then(function (n) {
            return link ? S.priv.update('taskmeta', link, { time: n.id }) : S.priv.append('taskmeta', { id: 'link:' + x.id, time: n.id, repeat: '' });
          }));
          return;
        }
        var gDone = g.status === 'completed';
        if (gDone && !x.done) jobs.push(S.shared.update('tasks', x, { done: true, doneAt: new Date().toISOString(), doneBy: me }));
        else if (!gDone && x.done) jobs.push(F.gfetch(GT + '/lists/' + lid + '/tasks/' + g.id, { method: 'PATCH', body: { status: 'completed' } }));
      });
      return Promise.all(jobs).then(function () { if (jobs.length) { F.cacheSave(); F.render(); } });
    });
  }).catch(function (e) { if (e && e.auth) throw e; console.warn(e); });
};

/* ================= widgets & shortcuts ================= */
F.widgetSheet = function () {
  var url = F.workerUrl(), key = F.widgetKey();
  var h = head(t('Widgets ו-Shortcuts 📱'), false);
  if (!url) { F.workerSetup(); return; }
  var full = url + '?k=' + key, app = location.origin + location.pathname;
  h += '<div class="lbl">🧩 ' + t('ווידג׳ט (אפליקציית Scriptable, חינם)') + '</div><div class="card" style="margin-top:0;font-size:14px">' +
    t('1. מתקינים Scriptable מה-App Store. 2. מעתיקים את הסקריפט, ב-Scriptable לוחצים + ומדביקים. 3. מוסיפים ווידג׳ט Scriptable למסך הבית ובוחרים את הסקריפט.') + '</div>';
  h += '<button class="btn" data-a="copyScriptable">📋 ' + t('העתקת סקריפט לווידג׳ט') + '</button>';
  h += '<div class="lbl">⚡ ' + t('קיצורי דרך (אפליקציית Shortcuts)') + '</div><div class="card" style="margin-top:0;font-size:13.5px">' + t('בכל קיצור: פעולה "Get Contents of URL" עם הכתובת. ל-Siri: "Ask for Input" לפני, ושמים את הטקסט במקום XXX.') + '</div>';
  var links = [['🛒 ' + t('להוסיף לקניות'), full + '&act=shop&q=XXX'], ['☕️ ' + t('הוצאה משותפת (חצי־חצי)'), full + '&act=expense&a=XXX&d=XXX'], ['✅ ' + t('משימה (רק לי)'), full + '&act=task&q=XXX']].concat(F.habits().filter(function (x) { return x.fav; }).map(function (x) { return [x.emoji + ' ' + t('לפתוח ולסמן') + ' ' + t(x.name), app + '?do=habit:' + x.id]; }));
  h += '<div class="card">' + links.map(function (l) { return '<div class="row" style="flex-wrap:wrap"><span class="grow">' + l[0] + '</span><button class="chip" data-a="copyLink" data-v="' + esc(l[1]) + '">📋</button><div class="s ltr" style="width:100%;word-break:break-all;text-align:left">' + esc(l[1]) + '</div></div>'; }).join('') + '</div>';
  h += '<div class="hint">🔑 ' + t('המפתח האישי שלך נמצא בכתובות. לא לשתף אותו.') + ' <button class="link" data-a="newKey">' + t('מפתח חדש') + '</button></div>';
  F.sheet(h);
};
F.scriptableCode = function () {
  var url = F.workerUrl() + '?k=' + F.widgetKey(), app = location.origin + location.pathname;
  return [
    '// Fernanda widget · Scriptable',
    'const URL_ = "' + url + '";',
    'const APP = "' + app + '";',
    'const C = { bg: new Color("#FFF4E6"), ink: new Color("#2A1215"), bur: new Color("#9D2E37"), yel: new Color("#FBC420"), mint: new Color("#66C4A9"), muted: new Color("#6B4E4A") };',
    'let d; try { d = await new Request(URL_).loadJSON(); } catch (e) { d = { error: String(e) }; }',
    'const w = new ListWidget(); w.backgroundColor = C.bg; w.url = APP; w.setPadding(12, 14, 12, 14);',
    'const fam = config.widgetFamily || "medium";',
    'function txt(s, size, color, bold) { const t = w.addText(String(s)); t.font = bold ? Font.heavySystemFont(size) : Font.systemFont(size); t.textColor = color || C.ink; t.rightAlignText(); return t; }',
    'if (d.error || !d.ok) { txt("💁🏻‍♀️ Fernanda", 14, C.bur, true); txt(d.error || d.msg || "?", 11, C.muted); }',
    'else {',
    '  const head = w.addStack(); head.layoutHorizontally(); head.addSpacer();',
    '  const ht = head.addText((d.emoji || "💁🏻‍♀️") + " " + (d.line || "Fernanda")); ht.font = Font.boldSystemFont(12); ht.textColor = C.bur; ht.lineLimit = 2;',
    '  w.addSpacer(6);',
    '  if (d.habits && d.habits.length) { const hs = w.addStack(); hs.layoutHorizontally(); hs.addSpacer(); d.habits.slice(0, fam === "small" ? 2 : 4).forEach(h => { const s = hs.addStack(); s.layoutVertically(); s.setPadding(4, 6, 4, 6); s.backgroundColor = h.v >= h.g ? C.mint : new Color("#9ED7E6"); s.cornerRadius = 10; const a = s.addText(h.e + " " + (h.s || (h.v + "/" + h.g))); a.font = Font.boldSystemFont(12); a.textColor = C.ink; hs.addSpacer(4); }); w.addSpacer(6); }',
    '  if (d.next) txt("⏰ " + d.next.time + " " + (d.next.t || ""), 12, C.ink, true);',
    '  txt("✅ " + d.tasks.done + "/" + d.tasks.total + (fam !== "small" && d.tasks.open.length ? " · " + d.tasks.open.slice(0, 2).join(" · ") : ""), 12);',
    '  if (fam !== "small") txt("🛒 " + d.shop + " · ☕️ " + d.sharedMonth, 11, C.muted);',
    '}',
    'if (config.runsInWidget) Script.setWidget(w); else await w.presentMedium();',
    'Script.complete();'
  ].join('\n');
};

/* ================= opening the app from a push or shortcut (?do=habit:ID) ================= */
F.handleDo = function () {
  var m = location.search.match(/[?&]do=([^&]+)/); if (!m) return;
  var v = decodeURIComponent(m[1]);
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  if (/^habit:/.test(v)) { var h = S.priv && S.priv.find('habits', v.slice(6)); if (h) F.logHabit(h, num(h.step) || 1); }
  else if (v === 'shop') F.go('shop');
  else if (v === 'tasks') F.go('tasks');
  else if (v === 'money') F.go('money');
};

/* ================= hooks & actions ================= */
var didDo = false;
F.afterSync = function () {
  F.initPush();
  F.copyTasksSync().then(function () { F.writeStatus(); });
  if (!didDo) { didDo = true; F.handleDo(); }
};
Object.assign(F.A, {
  remNew: function () { F.close(); F.remForm(null); },
  remEdit: function (el) { var r = S.priv.find('reminders', el.getAttribute('data-id')); if (r) F.remForm(r); },
  remList: function () { F.remList(); },
  remDel: function () { var r = S.form.r; F.close(); F.run(S.priv.remove('reminders', r), t('נמחק')).catch(function () {}); },
  remPriv: function (el) { el.classList.toggle('on'); S.form.priv = el.classList.contains('on') ? '1' : ''; },
  remDay: function (el) { var i = Number(el.getAttribute('data-i')), d = S.form.days, k = d.indexOf(i); if (k >= 0) d.splice(k, 1); else d.push(i); S.form.rep = 'custom'; [].forEach.call(document.querySelectorAll('#sheet [data-n=rep]'), function (b) { b.classList.toggle('on', b.getAttribute('data-v') === 'custom'); }); F.remDaysUI(); },
  pushSheet: function () { F.pushSheet(); },
  pushDiag: function () { F.pushDiag(); },
  pushOn: function () {
    if (!OS.sdk) return;
    var ask = Notification.permission === 'default' ? OS.sdk.Notifications.requestPermission() : Promise.resolve();
    ask.then(function () { return OS.sdk.User.PushSubscription.optIn(); }).then(function () { F.pushSheet(); if (OS.sdk.User.PushSubscription.optedIn) F.toast(t('הפוש פועל 🔔')); F.writeStatus(); }).catch(function (e) { F.handleErr(e); F.pushSheet(); });
  },
  pushOff: function () { if (OS.sdk) OS.sdk.User.PushSubscription.optOut().then(F.pushSheet); },
  pushTest: function () {
    var u = F.workerUrl(); if (!u) { F.workerSetup(); return; }
    F.writeStatus().then(function () { return fetch(u + '?k=' + F.widgetKey() + '&act=test').then(function (r) { return r.json(); }); }).then(function (j) { F.toast(j.ok ? t('נשלח. מגיע תוך כמה שניות 📲') : '⚠️ ' + (j.error || j.msg || '?'), 4000); }, F.handleErr);
  },
  pushPref: function (el) { var p = F.pushPrefs(), k = el.getAttribute('data-v'); p[k] = !p[k]; el.classList.toggle('on', p[k]); setSet(S.priv, 'pushPrefs', p).then(F.statusSoon, F.handleErr); },
  hideTitles: function (el) { var on = !el.classList.contains('on'); el.classList.toggle('on', on); setSet(S.priv, 'hideTitles', on).then(F.statusSoon, F.handleErr); },
  copyTasksToggle: function (el) { var on = !el.classList.contains('on'); el.classList.toggle('on', on); setSet(S.priv, 'copyTasks', on).then(function () { if (on) F.copyTasksSync().then(function () { F.toast(t('המשימות שקיבלת יופיעו ברשימה "Fernanda" ב-Google Tasks 📋'), 4000); }); }, F.handleErr); },
  widgetSheet: function () { F.widgetSheet(); },
  copyScriptable: function () { var code = F.scriptableCode(); (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(function () { F.toast(t('הסקריפט הועתק 📋 עכשיו מדביקים ב-Scriptable')); }, function () { prompt('', code); }); },
  newKey: function () { if (!confirm(t('ליצור מפתח חדש? הווידג׳ט והקיצורים הישנים יפסיקו לעבוד עד שמעדכנים אותם.'))) return; var k = (uid() + uid() + uid()).replace(/[^a-z0-9]/gi, '').slice(0, 28); setSet(S.priv, 'widgetKey', k).then(function () { F.writeStatus(); F.widgetSheet(); }, F.handleErr); }
});
var _save3 = F.A.save;
F.A.save = function () { if (S.form && S.form.kind === 'rem') return F.saveRem(); _save3(); };
var _chip = F.A.chip;
F.A.chip = function (el) {
  _chip(el); var n = el.getAttribute('data-n');
  if (!S.form || S.form.kind !== 'rem') return;
  if (n === 'rep') F.remDaysUI();
  if (n === 'multi') { S.form.multi = el.getAttribute('data-v'); var b = $('remMulti'); if (b) b.classList.toggle('hide', !S.form.multi); var l = $('remTimeLbl'); if (l) l.textContent = '⏰ ' + (S.form.multi ? t('מ־') : t('שעה')); F.remTimesHint(); }
  if (n === 'every') { S.form.every = el.getAttribute('data-v'); F.remTimesHint(); }
};
F.remTimesHint = function () { var el = $('remTimesHint'); if (!el || !S.form || !S.form.multi) return; var a = fv('time'), b = fv('time2'); el.textContent = /^\d{2}:\d{2}$/.test(a) && /^\d{2}:\d{2}$/.test(b) ? F.timesBetween(a, b, S.form.every).join(' · ') : ''; };
document.addEventListener('input', function (ev) { if ((ev.target.name === 'time' || ev.target.name === 'time2') && S.form && S.form.kind === 'rem') F.remTimesHint(); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && S.ready) F.writeStatus(); });
