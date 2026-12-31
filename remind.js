/* Fernanda · remind: ask again about a task that wasn't done, at a time the person picks or on its own; a habit's reminders inside the habit window
   (needs home.js, rnd.js, targets.js). The push worker needs no change: the times travel with the other reminders in the status card */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'להזכיר שוב': 'Recordarme de nuevo', 'בעוד שעה': 'En una hora', 'הערב ב־20:00': 'Hoy a las 20:00', 'מחר ב־9:00': 'Mañana a las 9:00', 'זמן אחר': 'Otro momento', 'אזכיר שוב {d}': 'Te lo recuerdo {d}', 'היום ב־{t}': 'hoy a las {t}', 'מחר ב־{t}': 'mañana a las {t}', '{d} ב־{t}': '{d} a las {t}',
    'לא להזכיר שוב': 'No recordármelo', 'ההתראה מגיעה רק אליך.': 'El aviso te llega solo a vos.', 'הזמן הזה כבר עבר': 'Ese momento ya pasó', 'להזכיר': 'Recordar', 'אם לא סימנתי, להזכיר שוב': 'Si no la marqué, recordármelo', 'אחרי חצי שעה': 'A la media hora', 'אחרי שעה': 'A la hora', 'אחרי שעתיים': 'A las dos horas',
    'עד שלוש פעמים באותו יום, רק אליך, ומפסיק כשהמשימה מסומנת.': 'Hasta tres veces ese día, solo a vos, y para cuando la marcás.', 'צריך לבחור שעה למשימה כדי שזה יעבוד.': 'Para esto la tarea necesita una hora.', 'תזכורות': 'Recordatorios', 'תזכורת להרגל הזה': 'Recordatorio para este hábito', 'עוד אין תזכורת להרגל הזה': 'Este hábito todavía no tiene recordatorio', 'כל הימים': 'todos los días',
    'מה עושים עם המשימה?': '¿Qué hacemos con la tarea?', 'המשימה כבר סומנה ✓': 'La tarea ya está hecha ✓', 'אם לא סומנה': 'Si no se marcó', 'כל חצי שעה': 'cada media hora', 'כל שעה': 'cada hora', 'כל שעתיים': 'cada dos horas'
  });
  var X = F.X, N = X.N, at = function (el, k) { return el.getAttribute('data-' + k); }, box = $('sheet'), qs = function (s) { return box.querySelector(s); };
  var map = function (k) { var m = F.ps(k, {}) || {}; if (typeof m === 'string') { try { m = JSON.parse(m); } catch (e) { m = {}; } } return m; };
  var key = function (x) { return x.kind + '_' + x.id; }, now = function () { return todayStr() + ' ' + nowHM(); }, open = function (x) { return F.allTasks().filter(function (y) { return !y.done && F.isMine(y); }).filter(function (y) { return !x || key(y) === x; }); };
  var stamp = function (d) { return ymd(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  var say = function (w) { var d = w.slice(0, 10), h = w.slice(11), td = todayStr(); return d === td ? tf('היום ב־{t}', { t: h }) : d === addDays(td, 1) ? tf('מחר ב־{t}', { t: h }) : tf('{d} ב־{t}', { d: Number(d.slice(8)) + '.' + Number(d.slice(5, 7)), t: h }); };
  /* the time that was picked for this task, as long as it is still ahead */
  var snz = F.snzOf = function (x) { var e = map('snz')[key(x)]; return e && !x.done && e.w > now() ? e.w : ''; };
  var put = function (k, id, v) {
    var m = map(k), live = {}; F.allTasks().forEach(function (y) { if (!y.done) live[key(y)] = 1; });
    Object.keys(m).forEach(function (q) { if (!live[q] || (k === 'snz' && m[q].w <= now())) delete m[q]; }); if (v) m[id] = v; else delete m[id];
    return F.setSet(S.priv, k, m).then(function () { if (F.writeStatus) return F.writeStatus(); });
  };
  var NAG = [['', 'לא'], ['30', 'אחרי חצי שעה'], ['60', 'אחרי שעה'], ['120', 'אחרי שעתיים']], NAGL = { 30: 'כל חצי שעה', 60: 'כל שעה', 120: 'כל שעתיים' };

  /* ---------- what the worker reads ---------- */
  F.remindTimes = function (x) {
    var w = snz(x), n = num(map('nag')[key(x)]), out = [], i, d; if (w) return [w]; if (!n || !x.time || !x.due || x.due < todayStr()) return out;
    for (i = 1; i <= 3; i++) { d = new Date(x.due + 'T' + x.time + ':00'); d.setMinutes(d.getMinutes() + n * i); if (ymd(d) === x.due && stamp(d) > now()) out.push(stamp(d)); }
    return out;
  };
  var st0 = F.buildStatus;
  F.buildStatus = function () {
    var o = st0.apply(this, arguments), hide = !!F.ps('hideTitles', false), lim = addDays(todayStr(), 2), Z = map('snz'), G = map('nag'); o.reminders = (o.reminders || []).slice();
    open().forEach(function (x) { if (!Z[key(x)] && !G[key(x)] || (!snz(x) && x.due > lim)) return; var p = x.kind === 'g' && hide; F.remindTimes(x).forEach(function (w) { o.reminders.push({ id: 'snz_' + key(x), t: p ? '' : x.title, time: w.slice(11), days: [], date: w.slice(0, 10), p: p, h: '' }); }); });
    return o;
  };
  /* a shared task that someone else was going to be reminded of: once it is done, their reminder goes too. Right after a sync, so their row is fresh */
  var tg0 = F.toggleTask;
  F.toggleTask = function (x) {
    var k = key(x), n = map('nag')[k]; if (!x.done && x.repeat && n) S.nagNew = { t: x.title, n: n, not: k, at: Date.now() };
    if (!x.done && x.kind === 's') { var L = store.json('fer.snzOff', []); L.push('snz_' + k); store.set('fer.snzOff', JSON.stringify(L.slice(-20))); }
    var r = tg0.apply(this, arguments); setTimeout(function () { if (F.statusSoon) F.statusSoon(); }, 0); return r;
  };
  var as0 = F.afterSync;
  F.afterSync = function () {
    var r = as0 ? as0.apply(this, arguments) : null, L = store.json('fer.snzOff', []); if (!L.length || !S.shared) return r; store.set('fer.snzOff', '[]');
    L = L.filter(function (k) { var s = S.shared.find('tasks', k.slice(6)); return !s || s.done; });
    S.shared.live('status').forEach(function (s) { if (s.id === F.me() || !Array.isArray(s.reminders)) return; var q = s.reminders.filter(function (y) { return L.indexOf(y.id) < 0; }); if (q.length < s.reminders.length) S.shared.update('status', s, { reminders: q }).catch(function () {}); });
    return r;
  };

  /* ---------- picking a time ---------- */
  var pick = function (x) {
    var w = snz(x), n = map('nag')[key(x)], h = '<section class="card snz"><b>' + t('להזכיר שוב') + '</b>' + (w ? '<p class="s now">' + esc(tf('אזכיר שוב {d}', { d: say(w) })) + '</p>' : n && x.time ? '<p class="s now">' + t('אם לא סומנה') + ', ' + t(NAGL[n] || '') + '</p>' : '') + '<div class="chips">';
    var C = [['1h', 'בעוד שעה'], nowHM() < '19:30' && ['eve', 'הערב ב־20:00'], ['tom', 'מחר ב־9:00'], ['__', 'זמן אחר'], w && ['off', 'לא להזכיר שוב']].filter(Boolean), id = { k: x.kind, id: x.id };
    h += C.map(function (c) { return X.chip('nSnz', 0, t(c[1]), Object.assign({ v: c[0] }, id)); }).join('') + '</div><div class="own hide"><div class="two"><input type="date" name="snzD" class="fld" aria-label="' + t('תאריך') + '" value="' + todayStr() + '"><input type="time" name="snzT" class="fld" aria-label="' + t('שעה') + '" value="18:00"></div>' + X.btn('nSnz', t('להזכיר'), 'big flat', Object.assign({ v: 'own' }, id)) + '</div>';
    return N('<div class="!nx">' + h + (F.solo() ? '' : '<p class="s">' + t('ההתראה מגיעה רק אליך.') + '</p>') + '</section></div>');
  };
  F.A.nSnz = function (el) {
    var v = at(el, 'v'), x = F.findTask(at(el, 'k'), at(el, 'id')), d = new Date(), w = '', o; if (!x) return;
    if (v === '__') { o = qs('.n-own'); o.classList.toggle('hide'); if (!o.classList.contains('hide')) o.querySelector('input').focus(); return; }
    if (v === '1h') { d.setMinutes(d.getMinutes() + 60); w = stamp(d); } else if (v === 'eve') w = todayStr() + ' 20:00'; else if (v === 'tom') w = addDays(todayStr(), 1) + ' 09:00';
    else if (v === 'own') { w = qs('[name=snzD]').value + ' ' + qs('[name=snzT]').value; if (!/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(w)) { F.toast(t('צריך שעה')); return; } if (w <= now()) { F.toast(t('הזמן הזה כבר עבר')); return; } }
    F.close(); F.run(put('snz', key(x), w ? { w: w } : null), w ? tf('אזכיר שוב {d}', { d: say(w) }) : t('נשמר ✓')).then(function () { if (w && F.pushState && F.pushState() !== 'on' && F.pushState() !== undefined) F.toast(t('נשמר. כדי לקבל פוש: הגדרות ← 🔔 פוש'), 4000); }).catch(function () {}); F.render();
  };
  var te0 = F.A.taskEdit;
  F.A.taskEdit = function (el) { var r = te0.apply(this, arguments), x = S.form && S.form.kind === 'view' && S.form.rec && S.form.rec.kind === 'task' && S.form.rec.x, a = x && qs('.vacts'); if (a && !x.done) a.insertAdjacentHTML('afterend', pick(x)); return r; };
  var lp0 = F.lpMenu;
  F.lpMenu = function (rec) { var r = lp0.apply(this, arguments), m = qs('.lpmenu'); if (m && rec.kind === 'task' && !rec.x.done) m.insertAdjacentHTML('afterend', pick(rec.x)); return r; };

  /* tapping the push: done, or again later */
  var hd0 = F.handleDo;
  F.handleDo = function () {
    var m = location.search.match(/[?&]do=rem:snz_([gs])_([^&]+)/); if (!m) return hd0.apply(this, arguments); try { history.replaceState(null, '', location.pathname); } catch (e) {}
    F.askTask(F.findTask(m[1], decodeURIComponent(m[2])));
  };
  F.askTask = function (x) {
    if (!x || x.done) { F.toast(t('המשימה כבר סומנה ✓')); return; } S.form = { kind: 'view', rec: { kind: 'task', x: x, r: x.raw || x } };
    F.sheet(X.head(t('מה עושים עם המשימה?')) + '<div class="vhero">' + esc(x.title) + '</div><button class="btn" data-a="vToggle">' + t('בוצע') + '</button>' + pick(x));
  };

  /* ---------- in the task form: ask again on its own ---------- */
  var tf0 = F.taskForm;
  F.taskForm = function (x) {
    var r = tf0.apply(this, arguments), f = S.form, i = qs('input[name=time]'); if (!f || f.kind !== 'task' || !i) return r; var n = f.nag = x ? String(map('nag')[key(x)] || '') : '', hint = i.nextElementSibling;
    var d = document.createElement('div'); d.id = 'nagBox'; d.innerHTML = '<div class="lbl">' + t('אם לא סימנתי, להזכיר שוב') + '</div><div class="chips">' + NAG.map(function (o) { return '<button type="button" class="chip' + (o[0] === n ? ' on' : '') + '" data-a="nNag" data-v="' + o[0] + '" aria-pressed="' + (o[0] === n) + '">' + t(o[1]) + '</button>'; }).join('') + '</div><div class="hint"></div>';
    (hint && hint.classList.contains('hint') ? hint : i).insertAdjacentElement('afterend', d); nagHint(); return r;
  };
  var tm = function () { var f = S.form, i = qs('input[name=time]'); return f.timeC && f.timeC !== '__' ? f.timeC : f.timeC === '' ? '' : i ? i.value : ''; };
  var nagHint = function () { var e = qs('#nagBox .hint'); if (e && S.form) e.textContent = !S.form.nag ? '' : tm() ? t('עד שלוש פעמים באותו יום, רק אליך, ומפסיק כשהמשימה מסומנת.') : t('צריך לבחור שעה למשימה כדי שזה יעבוד.'); };
  F.A.nNag = function (el) { S.form.nag = at(el, 'v'); [].forEach.call(box.querySelectorAll('#nagBox .chip'), function (b) { var on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); nagHint(); };
  box.addEventListener('click', function (e) { if (S.form && S.form.kind === 'task' && e.target.closest && e.target.closest('[data-n=timeC]')) setTimeout(nagHint, 0); });
  box.addEventListener('input', function (e) { if (S.form && S.form.kind === 'task' && e.target.name === 'time') nagHint(); });
  var sv0 = F.saveTask;
  F.saveTask = function () {
    var f = S.form, i = qs('input[name=title]'), ti = i ? i.value.trim() : '', had = f.x && map('nag')[key(f.x)], n = f.nag, ks = {}; F.allTasks().forEach(function (y) { ks[key(y)] = 1; });
    var r = sv0.apply(this, arguments); if (!ti || (!n && !had)) return r;
    if (f.x) put('nag', key(f.x), Number(n) || null).catch(function () {}); if (n) S.nagNew = { t: ti, n: Number(n), ks: ks, at: Date.now() }; settle(); return r;
  };
  /* a new task gets its id only after it was saved, so the choice waits for it */
  var settle = function () {
    var p = S.nagNew; if (!p) return; if (Date.now() - p.at > 60e3) { S.nagNew = null; return; }
    var y = F.allTasks().filter(function (q) { return !q.done && q.title === p.t && (p.ks ? !p.ks[key(q)] : key(q) !== p.not); })[0]; if (!y) return; S.nagNew = null; put('nag', key(y), p.n).catch(function () {});
  };
  var rn0 = F.render; F.render = function () { var r = rn0.apply(this, arguments); try { settle(); } catch (e) { console.warn(e); } return r; };

  /* the row says when it will ask again */
  var tr0 = X.snzSub; X.snzSub = function (x) { var w = snz(x); return w ? esc(tf('אזכיר שוב {d}', { d: say(w) })) : tr0 ? tr0(x) : ''; };

  /* ---------- a habit's own reminders, inside the habit ---------- */
  var DN = function () { return F.lang === 'es' ? ['D', 'L', 'M', 'X', 'J', 'V', 'S'] : ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳']; };
  var hs0 = F.habitSheet;
  F.habitSheet = function (h) {
    var r = hs0.apply(this, arguments), sh = qs('.sheet'), b = sh && (sh.querySelector('.hlinks') || sh.querySelector('.htiles')); if (!b) return r;
    var L = F.reminders().filter(function (q) { return q.habit === h.id && String(q.id).indexOf('sz_') !== 0; });
    var rows = L.map(function (q) { var c = F.rndOf(q), T = F.remTimes(q), d = F.remDays(q); return '<button class="row full" data-a="nHabRem" data-h="' + esc(h.id) + '" data-id="' + esc(q.id) + '">' + X.pic('bell', 30) + '<span class="grow"><span class="t">' + esc(q.title) + '</span><span class="s">' + esc(c ? F.rndText(c) : T.length > 2 ? T[0] + '–' + T[T.length - 1] + ', ' + tf('{n} פעמים ביום', { n: T.length }) : T.join(', ')) + ' · ' + (!d.length ? esc(F.dueLabel(q.date)) : d.length === 7 ? t('כל יום') : d.map(function (i) { return DN()[i]; }).join(' ')) + '</span></span><span class="s">›</span></button>'; }).join('');
    b.insertAdjacentHTML('afterend', N('<div class="!nx"><h2>' + t('תזכורות') + '</h2><section class="card list">' + (rows || '<p class="s" style="padding:12px 0 0">' + t('עוד אין תזכורת להרגל הזה') + '</p>') + X.btn('nHabRem', '+ ' + t('תזכורת להרגל הזה'), 'addrow', { h: h.id }) + '</section></div>')); return r;
  };
  F.A.nHabRem = function (el) {
    var h = S.priv.find('habits', at(el, 'h')), q = at(el, 'id') && S.priv.find('reminders', at(el, 'id')); if (!h) return; F.close();
    F.remForm(q || null, { title: t(h.name), habit: h.id }); if (!S.form) return; S.form.backH = h.id;
    if (!q && F.isMl(h)) { var m = qs('[data-n=multi][data-v="1"]'), e = qs('[data-n=every][data-v=rnd]'); if (m) m.click(); if (e) e.click(); }
  };
  var back = function (fn) { return function () { var id = S.form && S.form.backH, r = fn.apply(this, arguments), h = id && !(S.form && S.form.backH === id) && S.priv.find('habits', id); if (h) setTimeout(function () { if (!S.form) F.habitSheet(h); }, 350); return r; }; };
  F.saveRem = back(F.saveRem); F.A.remDel = back(F.A.remDel);
})();
