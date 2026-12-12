/* Fernanda · tapping a reminder push opens a small sheet: done / update / snooze an hour / not today.
   (iPhone web push can't show buttons inside the notification, so this is the closest: two taps.) */
'use strict';

F.remSkipMap = function () { var m = F.ps('remSkip', {}) || {}; if (typeof m === 'string') { try { m = JSON.parse(m); } catch (e) { m = {}; } } return m; };
F.remSkippedToday = function (r) { return F.remSkipMap()[r.id] === todayStr(); };

F.remQuick = function (r) {
  var h = r.habit && S.priv.find('habits', r.habit), td = todayStr();
  S.form = { kind: 'remQuick', r: r };
  var x = head('⏰ ' + esc(r.title), false);
  if (h) {
    var v = F.hval(h.id, td);
    x += '<p style="font-size:14px;text-align:center">' + esc(h.emoji || '') + ' ' + esc(t(h.name)) + (h.goal ? ' · <b class="num">' + esc(F.hpair(h, v) + ' ' + F.hunit(h)) + '</b>' : '') + '</p>';
    x += '<button class="btn mint" data-a="rqDone">✓ ' + esc(tf('סימנתי (+{n})', { n: F.hnum(h, num(h.step) || 1) + (F.hunit(h) ? ' ' + F.hunit(h) : '') })) + '</button>';
    x += '<button class="btn wh" data-a="rqUpdate">📝 ' + t('לעדכן כמה') + '</button>';
  } else x += '<button class="btn mint" data-a="close">✓ ' + t('בוצע') + '</button>';
  x += '<div class="grid2"><button class="btn wh" style="margin:0" data-a="rqSnooze">😴 ' + t('עוד שעה') + '</button><button class="btn wh" style="margin:0" data-a="rqSkip">🚫 ' + t('לא היום') + '</button></div>';
  F.sheet(x);
};

F.A.rqDone = function () { var r = S.form.r, h = S.priv.find('habits', r.habit); F.close(); if (h) F.logHabit(h, num(h.step) || 1); };
F.A.rqUpdate = function () { var r = S.form.r, h = S.priv.find('habits', r.habit); F.close(); if (h) F.habitSheet(h); };
F.A.rqSnooze = function () {
  var r = S.form.r, d = new Date(Date.now() + 60 * 60000), time = pad(d.getHours()) + ':' + pad(d.getMinutes()), date = ymd(d);
  F.close();
  F.run(S.priv.append('reminders', { id: 'sz_' + uid(), title: r.title, time: time, days: [], date: date, private: !!r.private, habit: r.habit || '', active: true }), tf('אזכיר שוב ב־{t} 😴', { t: time })).then(function () { F.writeStatus && F.writeStatus(); }).catch(function () {});
};
F.A.rqSkip = function () {
  var r = S.form.r, m = F.remSkipMap(), td = todayStr();
  F.close();
  // a habit's reminders go quiet together; otherwise just this one
  F.reminders().forEach(function (x) { if (x.id === r.id || (r.habit && x.habit === r.habit)) m[x.id] = td; });
  Object.keys(m).forEach(function (k) { if (m[k] < td) delete m[k]; });
  F.run(F.setSet(S.priv, 'remSkip', m), t('סבבה, היום לא אזכיר יותר 🤫')).then(function () { F.writeStatus && F.writeStatus(); }).catch(function () {});
};

/* ?do=rem:ID from the push */
var _handleDoQ = F.handleDo;
F.handleDo = function () {
  var m = location.search.match(/[?&]do=rem:([^&]+)/);
  if (!m) return _handleDoQ();
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  var r = S.priv && S.priv.find('reminders', decodeURIComponent(m[1]));
  if (r) F.remQuick(r);
};

/* status card: tell the worker what's skipped today; snoozes don't clutter the list and old ones get cleaned */
var _buildStatusQ = F.buildStatus;
F.buildStatus = function () {
  var o = _buildStatusQ.apply(this, arguments), sk = F.remSkipMap();
  (o.reminders || []).forEach(function (x) { if (sk[x.id]) x.skip = sk[x.id]; });
  return o;
};
var _remsQ = F.reminders;
F.reminders = function () { return _remsQ().filter(function (r) { return String(r.id).indexOf('sz_') !== 0 || r.date >= todayStr(); }); };
var _afterSyncQ = F.afterSync;
F.afterSync = function () {
  var r = _afterSyncQ.apply(this, arguments);
  try { if (S.priv) S.priv.live('reminders').filter(function (x) { return String(x.id).indexOf('sz_') === 0 && x.date < todayStr(); }).forEach(function (x) { S.priv.remove('reminders', x).catch(function () {}); }); } catch (e) {}
  return r;
};

/* ================= 🤖 Fernanda on Telegram (the bot lives in the Apps Script) ================= */
F.tgCode = function () { return String(F.widgetKey() || '').toLowerCase().slice(-6); };
F.tgSheet = function () {
  var bot = String(F.ss('tgBot', '') || 'Frenanda_bot').replace(/^@/, ''), code = F.tgCode();
  S.form = { kind: 'tgSheet' };
  var h = head('🤖 ' + t('פרננדה בטלגרם'), false);
  h += '<p style="font-size:14px">' + t('כותבים לפרננדה בטלגרם, וזה נכנס לאפליקציה:') + '</p><div class="card" style="font-size:14px;line-height:1.7">🛒 ' + t('סתם טקסט = קניות (חלב, לחם)') + '<br>✅ ' + t('"משימה ..." = משימה') + '<br>☕️ ' + t('"הוצאה 50 פיצה" = הוצאה משותפת חצי־חצי') + '</div>';
  if (bot) h += '<a class="btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="https://t.me/' + encodeURIComponent(bot) + '?start=' + code + '" target="_blank" rel="noopener">✈️ ' + t('לפתוח בטלגרם ולהתחבר') + '</a>';
  h += '<div class="lbl">' + t('הקוד שלך') + '</div><div class="card" style="text-align:center"><span class="h-font num" style="font-size:30px;letter-spacing:4px" dir="ltr">' + esc(code) + '</span><div class="s">' + t('אם הכפתור לא עובד: שולחים את הקוד הזה לבוט.') + '</div></div>';
  h += '<div class="lbl">' + t('שם הבוט') + '</div><div style="display:flex;gap:8px"><input name="tgBot" dir="ltr" placeholder="@fernanda_bot" value="' + esc(bot ? '@' + bot : '') + '"><button class="btn sm wh" style="margin:0" data-a="tgBotSave">' + t('שמירה') + '</button></div><div class="hint">' + t('נשמר לשניכם. את הבוט פותחים פעם אחת ב-@BotFather ומחברים ל-Apps Script.') + '</div>';
  F.sheet(h);
};
F.A.tgSheet = function () { F.tgSheet(); };
F.A.tgBotSave = function () {
  var v = String((document.querySelector('#sheet [name=tgBot]') || {}).value || '').trim().replace(/^@/, '').replace(/^https?:\/\/t\.me\//i, '');
  if (v && !/^[A-Za-z0-9_]{5,}$/.test(v)) { F.toast(t('שם בוט לא נראה תקין')); return; }
  F.run(F.setSet(S.shared, 'tgBot', v), t('נשמר')).then(function () { F.tgSheet(); }).catch(function () {});
};
