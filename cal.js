/* Fernanda · cal: which calendars are shown on the day, like in Google Calendar: mine, the other people's, and any calendar in my Google account (needs home.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'אילו יומנים במסך הבית': 'Qué calendarios van en el inicio', 'מה שדלוק כאן מופיע במסך הבית של פרננדה. שם לוחצים על השם כדי להציג או להסתיר את הפגישות. הבחירה היא רק שלך.': 'Lo que está prendido acá aparece en el inicio de Fernanda. Ahí tocan el nombre para mostrar u ocultar sus reuniones. Cada uno elige lo suyo.',
    'יומנים': 'Calendarios', 'שלי': 'Mío', 'איזה יומנים רואים': 'Qué calendarios se ven', 'היומן שלי': 'Mi calendario', 'עוד יומנים בגוגל שלי': 'Otros calendarios de mi Google', 'הבית': 'La casa',
    'להביא את הרשימה מגוגל': 'Traer la lista de Google', 'גוגל יבקש אישור אחד נוסף, רק לראות אילו יומנים יש לך. צריך לסמן את התיבה.': 'Google va a pedir un permiso más, solo para ver qué calendarios tenés. Hay que marcar la casilla.',
    'אין עוד יומנים בחשבון הזה': 'No hay más calendarios en esta cuenta', 'רואים גם שמות של פגישות': 'Se ven los nombres de las reuniones', 'רואים רק שעות': 'Solo se ven los horarios', 'אין פגישות בימים הקרובים': 'Sin reuniones estos días',
    '{n} רואה את השמות של הפגישות שלי': '{n} ve los nombres de mis reuniones', 'כולם בבית רואים את השמות של הפגישות שלי': 'En casa ven los nombres de mis reuniones', 'הבחירה כאן היא רק שלך.': 'Esta elección es solo tuya.', 'לא הצלחתי לקרוא את היומן הזה': 'No pude leer este calendario', 'לרענן את הרשימה': 'Actualizar la lista', 'כל היום': 'Todo el día',
    'ישר מגוגל, עם השמות': 'Directo de Google, con los nombres', 'בודק בגוגל…': 'Buscando en Google…', 'לבדוק שוב': 'Probar de nuevo',
    'היומן של {n} לא נפתח דרך הגוגל שלך ({me}). ב־Google Calendar, {n} משתף את היומן עם הכתובת הזאת ובוחר "לראות את כל פרטי האירוע".': 'El calendario de {n} no se abre con tu Google ({me}). En Google Calendar, {n} lo comparte con esa dirección y elige "Ver todos los detalles del evento".'
  });
  var X = F.X, at = function (el, k) { return el.getAttribute('data-' + k); };
  var API = 'https://www.googleapis.com/calendar/v3', SC = 'https://www.googleapis.com/auth/calendar.calendarlist.readonly';
  var obj = function (k) { var v = S.priv ? F.ps(k, {}) : {}; if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) { v = {}; } } return v && typeof v === 'object' ? v : {}; };
  var list = function () { var v = S.priv ? F.ps('calList', []) : []; if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) { v = []; } } return Array.isArray(v) ? v.filter(function (c) { return c && c.id; }) : []; };
  /* mine is on until it is turned off. Everything else waits to be chosen */
  var on = F.calShown = function (k) { var o = obj('calOn'); return k in o ? !!o[k] : k === 'me'; };
  /* two steps: the window chooses which names sit on the home page, and a tap on a name there shows or hides its meetings */
  var home = function (k) { return obj('calHide')[k] ? false : k === 'me' || k.slice(0, 2) === 'p:' || k in obj('calOn'); };
  var added = function () { return list().filter(function (c) { return on(c.id); }); };
  var col = function (c) { return /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#8FBACD'; };
  var ppl = function () { return F.solo() ? [] : F.others(); };
  var may = function () { return /calendar\.calendarlist|auth\/calendar(\.readonly)?(\s|$)/.test(String(F.auth().scopes || '')); };

  /* ---------- reading. Added calendars are kept apart from mine, so they are never shared with the others by mistake ---------- */
  var pull = function () {
    /* the people at home: if Google already shares their calendar with me, it is read straight from there, names included. No list and no extra permission */
    var L = added().concat(ppl().filter(function (m) { return on('p:' + m.email) && !on(m.email); }).map(function (m) { return { id: m.email, n: m.name, who: m.email }; })); if (!L.length) S.calX = []; if (!L.length || !/calendar/.test(String(F.auth().scopes || ''))) return Promise.resolve();
    var from = new Date(todayStr() + 'T00:00:00'), to = new Date(from.getTime() + 8 * 864e5); var bad = {}, got = {};
    return Promise.all(L.map(function (c) {
      return F.gfetch(API + '/calendars/' + encodeURIComponent(c.id) + '/events?singleEvents=true&orderBy=startTime&maxResults=60&timeMin=' + encodeURIComponent(from.toISOString()) + '&timeMax=' + encodeURIComponent(to.toISOString()))
        .then(function (j) { var I = j.items || [];
          if (c.who) { got[c.who] = /reader|writer|owner/.test(j.accessRole || '') && j.accessRole !== 'freeBusyReader' || I.some(function (e) { return e.summary; }) ? 1 : 0; if (!got[c.who]) return []; }
          return I.filter(function (e) { return e.status !== 'cancelled'; }).map(function (e) { return Object.assign({}, e, { _c: c }); }); }, function (e) { if (e && e.auth) throw e; if (c.who) got[c.who] = e && e.status ? 0 : (S.calGot || {})[c.who]; else bad[c.id] = 1; return e && !e.status ? (S.calX || []).filter(function (x) { return x._c.id === c.id; }) : []; });
    })).then(function (A) { S.calX = [].concat.apply([], A); S.calBad = bad; S.calGot = got; });
  };
  var load0 = F.calLoad;
  F.calLoad = function () { return load0.apply(this, arguments).then(function (r) { return pull().then(function () { return r; }); }); };
  var item = function (e) { var x = F.calItem(e); x.mine = false; x.cn = e._c.n; if (e._c.who) x.who = e._c.who; else x.col = col(e._c.c); return x; };
  F.calDay = function (d) {
    var me = on('me') ? (S.cal || []).map(F.calItem) : [], uid = {}, ex, busy; me.forEach(function (x) { if (x.raw.iCalUID) uid[x.raw.iCalUID + (x.raw.start.dateTime || x.raw.start.date)] = 1; });
    ex = (S.calX || []).filter(function (e) { return (e._c.who ? on('p:' + e._c.who) && !on(e._c.who) : on(e._c.id)) && !(e.iCalUID && uid[e.iCalUID + ((e.start || {}).dateTime || (e.start || {}).date)]); }).map(item);
    busy = F.otherBusy(d).filter(function (x) { return on('p:' + x.who) && !on(x.who) && !(S.calGot || {})[x.who]; });   /* a calendar that Google shares with me already says more */
    return me.concat(ex).filter(function (x) { return x.due === d; }).concat(busy);
  };
  var open0 = F.calOpen;
  F.calOpen = function (id) {
    var e = (S.calX || []).filter(function (x) { return x.id === id; })[0]; if (!e || (S.cal || []).some(function (x) { return x.id === id; })) return open0.apply(this, arguments);
    var keep = S.cal, r; S.cal = [Object.assign({}, e, { organizer: { self: false } })]; try { r = open0.call(this, id); } finally { S.cal = keep; } return r;
  };

  /* ---------- the row above the day ---------- */
  X.calChips = function () {
    /* everyone at home, and every calendar that was ever chosen: turning one off here doesn't take its name away */
    if (!S.cal) return ''; var P = ppl().filter(function (m) { return home('p:' + m.email); }), A = list().filter(function (c) { return home(c.id) && !P.some(function (m) { return m.email === c.id; }); }); if (!P.length && !A.length && (on('me') || !home('me'))) return '';
    var ch = function (k, n, c) { return X.chip('nCalT', on(k), (c ? '<i class="cdot" style="background:' + c + '"></i>' : '') + esc(n), { v: k }); };
    return '<div class="cals"><div class="chips scroll">' + (home('me') ? ch('me', t('שלי')) : '') + P.map(function (m) { return ch('p:' + m.email, m.name); }).join('') + A.map(function (c) { return ch(c.id, c.n, col(c.c)); }).join('') + '</div>' + X.btn('nCals', t('יומנים'), 'link inl') + '</div>';
  };
  var set = function (k, v) { var o = Object.assign({}, obj('calOn')); o[k] = v ? 1 : 0; var p = F.setSet(S.priv, 'calOn', o); p.catch(F.handleErr); F.render(); if (v && k !== 'me') pull().then(function () { F.render(); if (S.form && S.form.kind === 'nCals') draw(); }).catch(F.handleErr); };
  F.A.nCalT = function (el) { var k = at(el, 'v'); set(k, !on(k)); };

  /* ---------- the window with all of them ---------- */
  var fetchList = function () {
    return F.gfetch(API + '/users/me/calendarList?maxResults=100&minAccessRole=reader').then(function (j) {
      var L = (j.items || []).filter(function (c) { return !c.primary && !c.deleted; }).slice(0, 40).map(function (c) { return { id: c.id, n: String(c.summaryOverride || c.summary || c.id).slice(0, 60), c: c.backgroundColor || '' }; });
      S._calGot = 1; return F.setSet(S.priv, 'calList', L);
    });
  };
  var tg = function (k, name, sub, dot) { return '<div class="row">' + (dot || '') + '<span class="grow"><span class="t">' + name + '</span>' + (sub ? '<span class="s">' + sub + '</span>' : '') + '</span><button class="!toggle' + (home(k) ? ' !on' : '') + '" role="switch" aria-checked="' + home(k) + '" aria-label="' + name + '" data-a="nCalS" data-v="' + esc(k) + '"></button></div>'; };
  var draw = function () {
    var L = list(), P = ppl(), el = document.querySelector('#sheet .sheet'), y = el ? el.scrollTop : 0, h; S.form = { kind: 'nCals' };
    h = '<section class="card list">' + tg('me', t('היומן שלי')) + '</section>';
    if (P.length) h += '<h2>' + t('הבית') + '</h2><section class="card list">' + P.map(function (m) {
      var row = S.shared.find('status', m.email), b = row && Array.isArray(row.busy) ? row.busy : [], named = b.some(function (x) { return x.t; });
      var g = (S.calGot || {})[m.email], me = on('p:' + m.email), cal = /calendar/.test(String(F.auth().scopes || ''));
      return tg('p:' + m.email, esc(m.name), me && g ? t('ישר מגוגל, עם השמות') : me && g == null && cal ? t('בודק בגוגל…') : !b.length ? t('אין פגישות בימים הקרובים') : named ? t('רואים גם שמות של פגישות') : t('רואים רק שעות'), '<span class="!nx-f">' + F.face(m.email, 30).replace(/class="/g, 'class="!') + '</span>') +
        (me && g === 0 ? '<p class="lab in4">' + esc(tf('היומן של {n} לא נפתח דרך הגוגל שלך ({me}). ב־Google Calendar, {n} משתף את היומן עם הכתובת הזאת ובוחר "לראות את כל פרטי האירוע".', { n: m.name, me: F.me() })) + '</p>' + X.btn('nCalTry', t('לבדוק שוב'), 'link inl') : '');
    }).join('') + '<div class="row"><span class="grow t">' + (P.length === 1 ? esc(tf('{n} רואה את השמות של הפגישות שלי', { n: P[0].name })) : t('כולם בבית רואים את השמות של הפגישות שלי')) + '</span><button class="!toggle' + (F.ps('shareBusyTitles', false) && F.ps('shareBusy', true) !== false ? ' !on' : '') + '" role="switch" aria-checked="' + !!F.ps('shareBusyTitles', false) + '" data-a="nCalMine"></button></div></section>';
    h += '<h2>' + t('עוד יומנים בגוגל שלי') + '</h2>';
    if (L.length) h += '<section class="card list">' + L.map(function (c) { return tg(c.id, esc(c.n), S.calBad && S.calBad[c.id] ? t('לא הצלחתי לקרוא את היומן הזה') : '', '<i class="cdot b" style="background:' + col(c.c) + '"></i>'); }).join('') + '</section>' + X.btn('nCalGet', t('לרענן את הרשימה'), 'link mid');
    else if (S._calGot) h += '<p class="lab">' + t('אין עוד יומנים בחשבון הזה') + '</p>';
    else h += X.btn('nCalGet', t('להביא את הרשימה מגוגל'), 'big') + (may() ? '' : '<p class="lab">' + t('גוגל יבקש אישור אחד נוסף, רק לראות אילו יומנים יש לך. צריך לסמן את התיבה.') + '</p>');
    F.sheet(X.head(t('אילו יומנים במסך הבית')) + X.N('<div class="!nx">' + h + '<p class="lab">' + t('מה שדלוק כאן מופיע במסך הבית של פרננדה. שם לוחצים על השם כדי להציג או להסתיר את הפגישות. הבחירה היא רק שלך.') + '</p></div>'));
    el = document.querySelector('#sheet .sheet'); if (el) el.scrollTop = y;
  };
  F.A.nCals = draw;
  F.A.nCalTry = function () { S.calGot = {}; draw(); pull().then(function () { F.render(); if (S.form && S.form.kind === 'nCals') draw(); }).catch(F.handleErr); };
  F.A.nCalS = function (el) { var k = at(el, 'v'), v = !home(k), o = Object.assign({}, obj('calHide')); if (v) delete o[k]; else o[k] = 1; F.setSet(S.priv, 'calHide', o).catch(F.handleErr); set(k, v); draw(); };
  F.A.nCalMine = function () { var v = !F.ps('shareBusyTitles', false) || F.ps('shareBusy', true) === false, p = F.setSet(S.priv, 'shareBusyTitles', v); if (v && F.ps('shareBusy', true) === false) p = p.then(function () { return F.setSet(S.priv, 'shareBusy', true); }); p.then(function () { return F.writeStatus(); }).catch(F.handleErr); draw(); };
  F.A.nCalGet = function () {
    if (!may()) { store.set('fer.calPick', '1'); F.startLogin(false, SC); return; }
    F.run(fetchList()).then(draw).catch(function () {});
  };
  /* back from Google with the permission: the list opens by itself */
  var after = F.afterSync;
  F.afterSync = function () {
    var r = after ? after.apply(this, arguments) : null;
    if (store.get('fer.calPick') === '1' && S.priv) { store.set('fer.calPick', '0'); if (may()) F.run(fetchList()).then(draw).catch(function () {}); }
    return r;
  };
})();
