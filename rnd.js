/* Fernanda · rnd: reminders at random times inside hours the person picks (needs push.js, quick.js, forms.js).
   The push worker needs no change: the status card gets ready-made times, a different draw for each of the next 7 days.
   Logging the habit pushes the next reminder of that day away */
'use strict';

(function () {
  Object.assign(window.ES || {}, { 'אקראי': 'Al azar', 'בזמנים אקראיים': 'a horas al azar', 'הפסקה בין תזכורות': 'Pausa entre recordatorios', 'לפחות': 'Mínimo', 'לכל היותר': 'Máximo', '{n} דקות': '{n} minutos', 'בין {a} ל־{b}, בזמנים אקראיים': 'Entre las {a} y las {b}, al azar', 'בערך {n} תזכורות ביום. הזמנים מתחלפים כל יום.': 'Unos {n} recordatorios por día. Los horarios cambian cada día.', 'אם רשמת בהרגל, התזכורת הבאה נדחית.': 'Si anotás el hábito, el próximo se corre.', 'השעה "עד" צריכה להיות אחרי "מ־"': 'La hora "hasta" tiene que ser después de "desde"' });
  var MIN = [20, 30, 45, 60, 90], MAX = [60, 90, 120, 150, 180, 240], DEF = { min: 45, max: 120 };
  var toM = function (s) { var p = String(s).split(':'); return Number(p[0]) * 60 + Number(p[1]); }, toS = function (m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
  var all = function () { return F.ps('remRnd', {}) || {}; };
  F.rndOf = function (r) { return r && all()[r.id] || null; };
  F.rndText = function (c) { return tf('בין {a} ל־{b}, בזמנים אקראיים', { a: c.a, b: c.b }); };

  /* the same draw on every device: the seed is the reminder, the day and (after logging) the hour */
  var rng = function (seed) {
    var h = 2166136261, i; for (i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h = h + 0x6D2B79F5 | 0; var x = Math.imul(h ^ h >>> 15, 1 | h); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  };
  F.rndTimes = function (id, day, c) {
    var bump = (F.ps('remBump', {}) || {})[id], at = bump && bump.d === day ? toM(bump.t) : -1, a = toM(c.a), b = toM(c.b), out = [];
    var R = rng(id + '|' + day + '|' + [c.a, c.b, c.min, c.max].join() + (at >= 0 ? '|' + bump.t : '')), gap = function () { return c.min + Math.floor(R() * (c.max - c.min + 1)); };
    var x = Math.max(a + Math.floor(R() * c.min), at >= 0 ? at + gap() : 0);
    for (; x <= b && out.length < 40; x += gap()) out.push(toS(x));
    return out;
  };

  /* what the worker reads: seven days ahead, one weekday each, so it keeps going if the app stays closed */
  var st0 = F.buildStatus;
  F.buildStatus = function () {
    var o = st0.apply(this, arguments), m = all(), td = todayStr(), first = {}, out = [];
    (o.reminders || []).forEach(function (x) {
      var c = m[x.id]; if (!c) { out.push(x); return; } if (first[x.id]) return; first[x.id] = 1;
      for (var i = 0; i < 7; i++) {
        var d = addDays(td, i), w = new Date(d + 'T12:00:00').getDay(), once = !x.days.length;
        if (once ? x.date !== d : x.days.indexOf(w) < 0) continue;
        F.rndTimes(x.id, d, c).forEach(function (tm) { out.push(Object.assign({}, x, { time: tm, days: once ? [] : [w] })); });
      }
    });
    o.reminders = out; return o;
  };
  /* the coming hour stays a surprise: not in the "next" line of the widget */
  var tr0 = F.todayReminders;
  F.todayReminders = function () { var m = all(); return tr0.apply(this, arguments).filter(function (x) { return !m[x.id]; }); };

  /* logging water moves the next reminder away */
  var bump = function (h) {
    var m = all(), b = null; F.reminders().forEach(function (r) { if (r.habit === h.id && m[r.id]) { b = b || Object.assign({}, F.ps('remBump', {}) || {}); b[r.id] = { d: todayStr(), t: nowHM() }; } });
    if (b) F.setSet(S.priv, 'remBump', b).then(F.statusSoon).catch(function () {});
  };
  var lg0 = F.logHabit, sd0 = F.setHabitDay;
  F.logHabit = function (h, n) { var r = lg0.apply(this, arguments); if (n > 0) bump(h); return r; };
  F.setHabitDay = function (h, d, v) { var up = d === todayStr() && v > F.hval(h.id, d), r = sd0.apply(this, arguments); if (up) bump(h); return r; };

  /* ---------- the form ---------- */
  F.rndForm = true;
  var rf0 = F.remForm;
  F.remForm = function (r) {
    var c = F.rndOf(r), out = rf0.apply(this, arguments), f = S.form, box = $('remMulti'), hint = $('remTimesHint'); if (!f || !box || !hint) return out;
    f.rnd = Object.assign({}, DEF, c || {});
    var sel = function (k, L, l) { return '<label>' + '<span class="lbl">' + t(l) + '</span><select data-rnd="' + k + '">' + L.map(function (n) { return '<option value="' + n + '"' + (n === f.rnd[k] ? ' selected' : '') + '>' + tf('{n} דקות', { n: n }) + '</option>'; }).join('') + '</select></label>'; };
    hint.insertAdjacentHTML('beforebegin', '<div id="rndBox" class="hide"><div class="lbl">' + t('הפסקה בין תזכורות') + '</div><div class="grid2">' + sel('min', MIN, 'לפחות') + sel('max', MAX, 'לכל היותר') + '</div></div>');
    if (c) {
      var sh = $('sheet').querySelector('.sheet'); sh.querySelector('[name=time]').value = c.a; sh.querySelector('[name=time2]').value = c.b;
      if (!f.multi) sh.querySelector('[data-n=multi][data-v="1"]').click();
      sh.querySelector('[data-n=every][data-v=rnd]').click();
    }
    F.remTimesHint(); return out;
  };
  var hint0 = F.remTimesHint;
  F.remTimesHint = function () {
    var f = S.form, on = f && f.kind === 'rem' && f.multi && f.every === 'rnd', b = $('rndBox'), e = $('remTimesHint'); if (b) b.classList.toggle('hide', !on);
    var rh = $('remHint'); if (rh) rh.classList.toggle('hide', !!on);
    if (!on) return hint0.apply(this, arguments); if (!e) return;
    var a = toM(fv('time')), z = toM(fv('time2')), c = f.rnd; e.textContent = z > a ? tf('בערך {n} תזכורות ביום. הזמנים מתחלפים כל יום.', { n: Math.max(1, Math.round((z - a - c.min / 2) / ((c.min + c.max) / 2)) + 1) }) + (f.habit ? ' ' + t('אם רשמת בהרגל, התזכורת הבאה נדחית.') : '') : t('השעה "עד" צריכה להיות אחרי "מ־"');
  };
  document.addEventListener('change', function (ev) {
    var k = ev.target.getAttribute && ev.target.getAttribute('data-rnd'), f = S.form; if (!k || !f || !f.rnd) return; f.rnd[k] = Number(ev.target.value);
    if (f.rnd.max < f.rnd.min + 30) { var o = k === 'min' ? 'max' : 'min', L = k === 'min' ? MAX : MIN; f.rnd[o] = k === 'min' ? L.filter(function (n) { return n >= f.rnd.min + 30; })[0] : L.filter(function (n) { return n <= f.rnd.max - 30; }).pop(); var s = document.querySelector('[data-rnd=' + o + ']'); if (s) s.value = f.rnd[o]; }
    F.remTimesHint();
  });
  document.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('#sheet [data-n=habit]')) setTimeout(F.remTimesHint, 0); });
  F.remSaving = function (id, f) {
    var m = Object.assign({}, all()), a = fv('time'), b = fv('time2');
    if (f.multi && f.every === 'rnd') {
      if (toM(b) <= toM(a)) { F.toast(t('השעה "עד" צריכה להיות אחרי "מ־"')); return false; }
      m[id] = { a: a, b: b, min: f.rnd.min, max: f.rnd.max };
      if (!F.ps('remBump', null)) F.setSet(S.priv, 'remBump', {}).catch(function () {});
    } else if (m[id]) delete m[id]; else return true;
    F.setSet(S.priv, 'remRnd', m).then(F.statusSoon).catch(F.handleErr); return true;
  };
})();
