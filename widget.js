/* Fernanda · widget: each person's widget data is private.
   Habits, open tasks and "next" used to sit in the status card in the shared sheet, where the other person could open them.
   Now they go to the private mailbox (the same one as steps) under a key that is kept only in the private sheet */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'הווידג׳ט שלך פרטי. אם התקנת אותו לפני העדכון הזה, צריך להעתיק את הסקריפט מחדש.': 'Tu widget es privado. Si lo instalaste antes de esta actualización, copiá el script de nuevo.',
    'לפתוח את פרננדה ולהעתיק מחדש את הסקריפט לווידג׳ט ·': 'Abrí Fernanda y copiá de nuevo el script del widget ·', 'הכול בוצע ✓': 'Todo hecho ✓'
  });
  var full = false, sent = '';
  var url = function () { return String((S.shared && F.ss('stepsUrl', '')) || ''); };
  var conf = function () { return (S.priv && F.ps('card', null)) || null; };
  var newKey = function () { return Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); };
  var post = function (key, card) {
    return fetch(url() + '?k=' + key, { method: 'POST', body: JSON.stringify({ card: card }), keepalive: true }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok || j.card !== true) throw new Error('card'); });
  };

  /* what goes into the shared sheet. Once a card reached the mailbox it is empty for good, also when the mailbox is down later.
     A widget with the old script shows the emoji line, so it says what to do */
  var _build = F.buildStatus;
  F.buildStatus = function () {
    var o = _build.apply(this, arguments), c = conf(), st = S.priv && F.ps('steps', null); if (full || !o.widget) return o; if (F.widgetMore && !(c && c.ok)) F.widgetMore(o.widget, false);
    if (c && c.ok) o.widget = { at: '', date: '', name: o.widget.name, emoji: '🔄 ' + t('לפתוח את פרננדה ולהעתיק מחדש את הסקריפט לווידג׳ט ·'), tasks: { done: 0, total: 0, open: [] }, habits: [], next: null };
    else if (st) o.widget.habits = (o.widget.habits || []).filter(function (h) { return h.id !== st.habit; });
    return o;
  };
  var card = function () {
    full = true; var w; try { w = _build.call(F).widget; } finally { full = false; }
    w.line = w.tasks.total && w.tasks.done === w.tasks.total ? t('הכול בוצע ✓') : '';
    return F.widgetMore ? F.widgetMore(w, true) : w;
  };
  F.widgetCard = card; F.widgetConf = function () { var c = conf(); return url() && c && c.ok ? url() + '?act=card&k=' + c.key : ''; };

  /* the private card first, and only then the shared one */
  var _write = F.writeStatus;
  F.writeStatus = function () {
    var me = this, a = arguments, go = function () { return _write.apply(me, a); };
    if (!S.shared || !S.priv || !url()) return go();
    var w = card(), sig = JSON.stringify([url(), w.date, w.tasks, w.habits, w.next, w.emoji, w.name]); if (sig === sent) return go();
    var c = conf(), key = (c && c.key) || newKey();
    return post(key, w).then(function () {
      sent = sig; if (c && c.ok) return;
      return F.setSet(S.priv, 'card', { key: key, ok: true });
    }).catch(function () {}).then(go);
  };

  /* the widget reads the shopping count and the month from the worker as before, and the rest from the mailbox */
  var _code = F.scriptableCode;
  F.scriptableCode = function () {
    var s = _code.apply(this, arguments), c = conf(); if (!url() || !c || !c.ok) return s;
    var mark = 'const w = new ListWidget();';
    return s.replace(mark, function () {
      return 'const BOX_ = "' + url() + '?act=card&k=' + c.key + '";\n' +
        'try { const p = await new Request(BOX_).loadJSON(); if (!p.ok) throw new Error(p.error || "?"); if (d.ok) Object.assign(d, p.card); } catch (e) { d = { error: String(e) }; }\n' + mark;
    });
  };
  var _sheet = F.widgetSheet;
  F.widgetSheet = function () {
    _sheet.apply(this, arguments); var c = conf(), b = document.querySelector('#sheet [data-a=copyScriptable]');
    if (b && c && c.ok) b.insertAdjacentHTML('afterend', '<div class="hint">🔒 ' + t('הווידג׳ט שלך פרטי. אם התקנת אותו לפני העדכון הזה, צריך להעתיק את הסקריפט מחדש.') + '</div>');
  };
  /* "new key" replaces the private key too */
  var _new = F.A.newKey;
  F.A.newKey = function () {
    var before = F.widgetKey(), r = _new.apply(this, arguments), c = conf();
    if (F.widgetKey() !== before && c && url()) {
      fetch(url() + '?act=del&k=' + c.key).catch(function () {});
      sent = ''; F.run(F.setSet(S.priv, 'card', { key: newKey(), ok: true })).then(function () { return F.writeStatus(); }).catch(function () {});
    }
    return r;
  };
})();
