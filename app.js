/* Fernanda · state, data operations and main screens */
'use strict';
var S = F.S = {
  view: 'today', moneyTab: store.get('fer.mt') || 'mine', tasksTab: 'all', shopView: 'list',
  month: monthKey(todayStr()), payers: null, stapleQ: '', stapleCat: '', shared: null, priv: null, gtasks: [], meta: {},
  tasksErr: '', ready: false, syncing: false, lastSync: 0, needSetup: false, lpStaple: null
};

/* ---------- categories ---------- */
F.CATS = [
  ['super', '🛒', 'סופר'], ['food', '🍽️', 'אוכל בחוץ'], ['delivery', '🛵', 'משלוחים'], ['rent', '🔑', 'שכירות'], ['bills', '🧾', 'חשבונות'], ['home', '🏠', 'בית'],
  ['transport', '🚗', 'נסיעות'], ['fun', '🎬', 'בילויים'], ['health', '💊', 'בריאות'], ['pets', '🐾', 'חיות'], ['travel', '✈️', 'טיולים'],
  ['gifts', '🎁', 'מתנות'], ['clothes', '👕', 'ביגוד'], ['other', '📦', 'אחר']
];
F.INCOME = [['salary', '💰', 'משכורת'], ['side', '💼', 'הכנסה נוספת'], ['refund', '↩️', 'החזר'], ['other', '✨', 'אחר']];
F.SHOPCATS = [['veg', '🥬', 'ירקות ופירות'], ['fridge', '🧀', 'מקרר'], ['freezer', '🧊', 'מקפיא'], ['pantry', '🥫', 'מזווה'], ['drinks', '🍷', 'שתייה'], ['clean', '🧴', 'ניקיון וטיפוח'], ['other', '📦', 'אחר']];
var CAT_WORDS = { rent: 'שכירות|שכר דירה|שכ"ד|alquiler|rent', health: 'רופא|תרופה|פארם|מרקחת|רפואה|קופת חולים|מכבי|כללית|farmacia|super pharm|superpharm|farmacity|farmacia|pharm', super: 'סופר|שופרסל|רמי לוי|ויקטורי|יוחננוף|מגה|מזון וצריכה|מכולת|supermercado|super|rami levi|shufersal|victory|yochananof|osher ad|tiv taam|coto|jumbo|carrefour|dia %|disco|market', delivery: 'וולט|תן ביס|משלוח|wolt|delivery|pedidosya|rappi|tenbis|10bis', food: 'מסעדה|מסעדות|קפה|ארוחה|פיצה|בורגר|סושי|קונדיטוריה|קונדטוריה|מאפה|restaurant|café|cafe|caffe|coffee|bar |resto|cafeteria|propina|kondtoria|bakery|panaderia|snacks', bills: 'חשמל|מים|ארנונה|גז|אינטרנט|סלולר|חשבון|ועד|ביטוח|movistar|personal |claro|e\\.p\\.e|litoral gas|partner|cellcom|hot |bezeq|afip', transport: 'דלק|רכבת|אוטובוס|מונית|גט|פנגו|חניה|חנייה|תחבורה|רכב|uber|nafta|uber|cabify|subte|sube|ypf|shell|paz |sonol|dor alon|moovit|rav kav|gett|est serv', home: 'כלי בית|לבית|הום סנטר|איקאה|ikea|רהיט|ריהוט', fun: 'סרט|קולנוע|הופעה|(^|\\s)בר(\\s|$)|מסיבה|נטפליקס|ספוטיפיי|פנאי|בילוי', pets: 'וטרינר|אוכל לכלב|אוכל לחתול|חיות', travel: 'טיסה|מלון|airbnb|תיירות|vuelo|hotel|booking|despegar|assistcard|pasajes', gifts: 'מתנה|regalo', clothes: 'בגד|הלבשה|אופנה|נעליים|זארה|ropa|zara|h&m|fox |castro' };
function catOf(list, id) { id = String(id || '').split(',')[0]; return list.filter(function (c) { return c[0] === id; })[0] || list[list.length - 1]; }
F.catIds = function (v) { var a = String(v || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean); return a.length ? a : ['other']; };
F.catLabel = function (list, id) { return F.catIds(id).map(function (x) { var c = catOf(list, x); return c[1] + ' ' + t(c[2]); }).join(' · '); };
/* an expense in several categories counts evenly in each */
F.catAdd = function (by, cat, amt) { var ids = F.catIds(cat); ids.forEach(function (k) { by[k] = (by[k] || 0) + amt / ids.length; }); };
F.guessCat = function (txt) { txt = String(txt || '').toLowerCase(); for (var k in CAT_WORDS) if (new RegExp(CAT_WORDS[k], 'i').test(txt)) return k; return ''; };
var COLORS = ['#FBC420', '#66C4A9', '#9ED7E6', '#F28E5D', '#FBC9AE', '#A9E2D0'];

/* ---------- settings ---------- */
function getSet(book, key, def) { if (!book) return def; var r = book.find('settings', key); if (!r || r.value === '') return def; var v = r.value; if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) {} } return v; }
function setSet(book, key, val) {
  var r = book.find('settings', key); var v = JSON.stringify(val);
  return r ? book.update('settings', r, { value: v }) : book.append('settings', { id: key, value: v });
}
F.getSet = getSet; F.setSet = setSet;
F.ps = function (k, d) { return getSet(S.priv, k, d); };
F.ss = function (k, d) { return getSet(S.shared, k, d); };

/* ---------- members ---------- */
F.me = function () { return F.auth().email; };
F.members = function () { return S.shared ? S.shared.live('members') : []; };
F.member = function (email) { return F.members().filter(function (m) { return m.email === email; })[0] || { email: email, name: String(email || '?').split('@')[0], emoji: '', color: '#fff' }; };
F.others = function () { var me = F.me(); return F.members().filter(function (m) { return m.email !== me; }); };
F.mname = function (email) { return email === F.me() ? t('אני') : F.member(email).name; };
F.face = function (email, size) {
  var m = F.member(email); var s = size || 30;
  var inner = m.emoji ? esc(m.emoji) : esc(String(m.name || '?').charAt(0));
  return '<span class="mface" style="width:' + s + 'px;height:' + s + 'px;border-radius:99px;border:2px solid var(--ink);display:inline-grid;place-items:center;font-weight:800;font-size:' + Math.round(s * .45) + 'px;background:' + esc(m.color || '#fff') + ';flex:0 0 ' + s + 'px">' + inner + '</span>';
};
F.ferEmoji = function () { return F.ps('ferEmoji', '💁🏻‍♀️') || '💁🏻‍♀️'; };

/* ---------- Fernanda lines ---------- */
function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
F.line = function (ctx, vars, salt) {
  var list = (window.PH && PH[ctx]) || []; if (!list.length) return null;
  var pick = list[hash(ctx + todayStr() + (salt || '')) % list.length];
  var fill = function (s) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return vars && vars[k] != null ? vars[k] : ''; }); };
  return { he: fill(pick[0]), es: fill(pick[1]) };
};
F.ferHtml = function (line, small) {
  if (!line) return '';
  var tone = F.ps('tone', 'dry');
  if (tone === 'quiet') return '';
  var first = F.lang === 'es' ? line.es : line.he, second = F.lang === 'es' ? line.he : line.es;
  var dir2 = F.lang === 'es' ? 'rtl' : 'ltr';
  return '<div class="fer' + (small ? ' small' : '') + '"><span class="face">' + esc(F.ferEmoji()) + '</span><p>' + esc(first) +
    (tone === 'soft' ? '' : '<span class="alt" dir="' + dir2 + '" style="unicode-bidi:isolate;text-align:' + (F.lang === 'es' ? 'left' : 'right') + '">' + esc(second) + '</span>') + '</p></div>';
};

/* ---------- boot & sync ---------- */
F.cacheSave = function () {
  try { store.set('fer.cache', JSON.stringify({ email: F.me(), priv: S.priv && S.priv.snapshot(), shared: S.shared && S.shared.snapshot(), g: S.gtasks, at: Date.now() })); } catch (e) {}
};
F.cacheLoad = function () {
  var c = store.json('fer.cache', null); if (!c || c.email !== F.me()) return false;
  if (c.priv) { S.priv = new F.Book(c.priv.id, F.PRIVATE); S.priv.restore(c.priv); }
  if (c.shared) { S.shared = new F.Book(c.shared.id, F.SHARED); S.shared.restore(c.shared); }
  S.gtasks = c.g || []; buildMeta();
  return !!(S.priv && S.shared);
};
function buildMeta() { S.meta = {}; if (S.priv) S.priv.rows('taskmeta').forEach(function (m) { S.meta[m.id] = m; }); }

F.joinId = function () { var m = location.search.match(/[?&]join=([\w-]{20,})/); return m ? m[1] : ''; };

F.ensurePrivate = function () {
  var key = 'fer.priv.' + F.me();
  var id = store.get(key);
  var p = id ? Promise.resolve(id) : F.findBook('private');
  return p.then(function (found) {
    if (found) return found;
    return F.createBook('Fernanda – פרטי · ' + F.me(), F.PRIVATE, 'private').then(function (nid) {
      var b = new F.Book(nid, F.PRIVATE);
      return b.load().then(function () {
        return b.append('habits', { id: uid(), name: 'מים', emoji: '💧', goal: 8, unit: 'כוסות', step: 1, fav: true, order: 1, color: '#9ED7E6', quick: [{ l: '🥛 +1', v: 1 }, { l: '🍼 +2', v: 2 }] });
      }).then(function () { return nid; });
    });
  }).then(function (pid) {
    store.set(key, pid);
    S.priv = new F.Book(pid, F.PRIVATE);
    return S.priv.load();
  }).catch(function (e) {
    if (e.status === 404 && store.get(key)) { store.del(key); return F.ensurePrivate(); }
    throw e;
  });
};

F.sync = function (quiet) {
  if (S.syncing) return Promise.resolve();
  S.syncing = true; F.renderTop();
  var join = F.joinId();
  return F.ensurePrivate().then(function () {
    var sid = join || F.ps('sharedId', '') || store.get('fer.shared.' + F.me());
    if (join && join !== F.ps('sharedId', '')) setSet(S.priv, 'sharedId', join).catch(function () {});
    if (join) { try { history.replaceState(null, '', location.pathname); } catch (e) {} }
    if (!sid) { S.needSetup = true; return; }
    store.set('fer.shared.' + F.me(), sid);
    var sb = new F.Book(sid, F.SHARED);
    return sb.load().then(function () {
      S.shared = sb; S.needSetup = false;
      var me = F.me();
      if (!sb.live('members').some(function (m) { return m.email === me; })) {
        var n = sb.live('members').length;
        return sb.append('members', { id: uid(), email: me, name: F.auth().name || me.split('@')[0], emoji: '', color: COLORS[n % COLORS.length], joinedAt: new Date().toISOString() });
      }
    }, function (e) {
      if (e.status === 403 || e.status === 404) { S.sharedErr = e.status; S.needSetup = true; return; }
      throw e;
    });
  }).then(function () {
    return F.tasksApi.list().then(function (items) { S.gtasks = items; S.tasksErr = ''; }, function (e) {
      if (e.auth) throw e;
      S.tasksErr = e.status === 403 ? 'api' : (e.message || 'err');
    });
  }).then(function () {
    buildMeta(); S.ready = true; S.lastSync = Date.now(); S.syncing = false; F.cacheSave(); F.render();
    F.expandRecurring && F.expandRecurring();
    if (F.afterSync) F.afterSync();
    if (!quiet) F.toast(t('עודכן ✓'));
  }, function (e) {
    S.syncing = false; F.renderTop();
    F.handleErr(e);
  });
};
F.handleErr = function (e) {
  if (e && e.message === 'quiet') return;
  if (e && e.auth) { F.needLogin(); return; }
  console.error(e);
  var msg = (e && e.message) || String(e);
  if (/has not been used|is disabled/i.test(msg)) msg = t('צריך להפעיל API בגוגל קלאוד: ') + (/sheets/i.test(msg) ? 'Google Sheets API' : /tasks/i.test(msg) ? 'Google Tasks API' : /drive/i.test(msg) ? 'Google Drive API' : '');
  F.toast('⚠️ ' + msg, 6000);
};
/* run a write; re-render immediately (optimistic), then after server */
F.run = function (p, okMsg) {
  F.render();
  return Promise.resolve(p).then(function (r) { F.cacheSave(); F.render(); if (okMsg) F.toast(okMsg); if (F.statusSoon) F.statusSoon(); return r; }, function (e) { F.render(); F.handleErr(e); throw e; });
};

/* ---------- tasks model ---------- */
F.allTasks = function () {
  var me = F.me(), out = [];
  S.gtasks.forEach(function (g) {
    var m = S.meta[g.id] || {};
    out.push({ kind: 'g', id: g.id, title: g.title, note: g.notes || '', due: g.due ? g.due.slice(0, 10) : '', time: m.time || '', repeat: m.repeat || '', files: m.files || [],
      done: g.status === 'completed', doneAt: g.completed ? ymd(new Date(g.completed)) : '', owner: me, createdBy: me, raw: g });
  });
  if (S.shared) S.shared.live('tasks').forEach(function (s) {
    out.push({ kind: 's', id: s.id, title: s.title, note: s.note || '', due: s.due || '', time: s.time || '', repeat: s.repeat || '', done: !!s.done, files: s.files || [],
      doneAt: s.doneAt ? String(s.doneAt).slice(0, 10) : '', owner: s.owner || 'all', createdBy: s.createdBy, raw: s });
  });
  return out;
};
F.isMine = function (x) { return x.kind === 'g' || x.owner === F.me() || x.owner === 'all'; };
F.todayTasks = function () {
  var td = todayStr();
  return F.allTasks().filter(function (x) {
    if (!F.isMine(x)) return false;
    if (x.done) return x.doneAt === td && x.due && x.due <= td;
    return x.due && x.due <= td;
  }).sort(taskSort);
};
function taskSort(a, b) {
  if (a.done !== b.done) return a.done ? 1 : -1;
  var ad = a.due || '9999', bd = b.due || '9999'; if (ad !== bd) return ad < bd ? -1 : 1;
  var at = a.time || '99', bt = b.time || '99'; if (at !== bt) return at < bt ? -1 : 1;
  return String(a.title).localeCompare(String(b.title));
}
F.taskSort = taskSort;
F.nextDue = function (due, rep) {
  var base = due && due > todayStr() ? due : (due || todayStr());
  var step = function (d) { return rep === 'day' ? addDays(d, 1) : rep === 'week' ? addDays(d, 7) : rep === 'week2' ? addDays(d, 14) : rep === 'month' ? addMonths(d, 1) : rep === 'month2' ? addMonths(d, 2) : rep === 'month3' ? addMonths(d, 3) : ''; };
  var n = step(base);
  while (n && n < todayStr()) n = step(n);
  return n;
};
F.setMeta = function (gid, time, repeat, files) {
  var m = S.meta[gid]; files = files || [];
  if (!time && !repeat && !files.length) { return m ? S.priv.update('taskmeta', m, { time: '', repeat: '', files: [] }) : Promise.resolve(); }
  if (m) return S.priv.update('taskmeta', m, { time: time, repeat: repeat, files: files });
  return S.priv.append('taskmeta', { id: gid, time: time, repeat: repeat, files: files }).then(function (r) { S.meta[gid] = r; });
};
F.toggleTask = function (x) {
  var td = todayStr();
  var allBefore = F.todayTasks().filter(function (y) { return !y.done; }).length;
  var p;
  if (x.kind === 'g') {
    var doneNow = !x.done;
    x.raw.status = doneNow ? 'completed' : 'needsAction'; x.raw.completed = doneNow ? new Date().toISOString() : null;
    p = F.tasksApi.patch(x.id, doneNow ? { status: 'completed' } : { status: 'needsAction', completed: null }).then(function (r) {
      Object.assign(x.raw, r);
      if (doneNow && x.repeat) {
        var nd = F.nextDue(x.due, x.repeat);
        return F.tasksApi.add({ title: x.title, notes: x.note, due: nd }).then(function (g) { S.gtasks.push(g); return F.setMeta(g.id, x.time, x.repeat); });
      }
    });
  } else {
    var dn = !x.done;
    p = S.shared.update('tasks', x.raw, { done: dn, doneAt: dn ? new Date().toISOString() : '', doneBy: dn ? F.me() : '' }).then(function () {
      if (dn && x.repeat) return S.shared.append('tasks', { id: uid(), title: x.title, owner: x.owner, createdBy: x.createdBy, due: F.nextDue(x.due, x.repeat), time: x.time, repeat: x.repeat, note: x.note });
    });
  }
  var done = !x.done;
  F.run(p).then(function () {
    if (done && allBefore === 1 && x.due && x.due <= td && F.todayTasks().filter(function (y) { return !y.done; }).length === 0) F.celebrate('🎉', t('כל המשימות של היום בוצעו'), F.line('allDone', {}));
  }).catch(function () {});
};
F.dateLabel = function (d) {
  if (!d) return ''; var td = todayStr();
  if (d === td) return t('היום'); if (d === addDays(td, -1)) return t('אתמול');
  var dt = new Date(d + 'T12:00:00'), wd = (F.lang === 'es' ? ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] : ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'])[dt.getDay()];
  return wd + ' ' + dt.getDate() + '.' + (dt.getMonth() + 1) + (dt.getFullYear() !== new Date().getFullYear() ? '.' + String(dt.getFullYear()).slice(2) : '');
};
F.dueLabel = function (d) {
  if (!d) return '';
  var td = todayStr();
  if (d === td) return t('היום'); if (d === addDays(td, 1)) return t('מחר'); if (d === addDays(td, -1)) return t('אתמול');
  if (d < td) return tf('לפני {n} ימים', { n: Math.round((new Date(td) - new Date(d)) / 864e5) });
  var dt = new Date(d + 'T12:00:00');
  if (d <= addDays(td, 6)) return t(['יום א׳', 'יום ב׳', 'יום ג׳', 'יום ד׳', 'יום ה׳', 'יום ו׳', 'שבת'][dt.getDay()]);
  return dt.getDate() + '.' + (dt.getMonth() + 1);
};

/* ---------- habits model ---------- */
F.isMl = function (h) { return /^(מ״ל|מ"ל|מל|ml|mL)$/.test(String(h && h.unit || '').trim()); };
F.hnum = function (h, v) { v = num(v); return F.isMl(h) ? String(Math.round(v / 100) / 10) : String(r2(v)); };
F.hunit = function (h) { return F.isMl(h) ? t('ל׳') : t(h.unit || ''); };
F.hpair = function (h, v) { return F.hnum(h, v) + '/' + F.hnum(h, num(h.goal) || 1); };
F.habits = function () { return S.priv ? S.priv.live('habits').sort(function (a, b) { return (num(a.order) - num(b.order)) || String(a.name).localeCompare(b.name); }) : []; };
F.hlog = function (hid, d) { d = d || todayStr(); return S.priv.rows('habitlog').filter(function (l) { return l.habit === hid && l.date === d; })[0]; };
F.hval = function (hid, d) { var l = F.hlog(hid, d); return l ? num(l.count) : 0; };
F.logHabit = function (h, delta) {
  var d = todayStr(), l = F.hlog(h.id, d), before = l ? num(l.count) : 0, v = Math.max(0, r2(before + delta));
  var goal = num(h.goal) || 1;
  var p = l ? S.priv.update('habitlog', l, { count: v }) : S.priv.append('habitlog', { id: d + '_' + h.id, date: d, habit: h.id, count: v });
  F.run(p).catch(function () {});
  var vars = { habit: t(h.name), v: F.hnum(h, v), goal: F.hnum(h, goal), unit: F.hunit(h) };
  if (before < goal && v >= goal) F.celebrate(h.emoji || '⭐', tf('{habit}: יעד!', vars), F.line('habitGoal', vars));
  else if (delta > 0) F.toast(h.emoji + ' ' + F.hpair(h, v) + ' ' + F.hunit(h));
  return v;
};
F.streak = function (h) {
  var goal = num(h.goal) || 1, n = 0, d = todayStr();
  if (F.hval(h.id, d) < goal) d = addDays(d, -1);
  while (F.hval(h.id, d) >= goal && n < 400) { n++; d = addDays(d, -1); }
  return n;
};

/* ---------- money model ---------- */
F.sharedExp = function (month) { return S.shared ? S.shared.live('expenses').filter(function (e) { return !month || monthKey(e.date) === month; }) : []; };
F.myShare = function (e) { var sh = e.shares || {}; return num(sh[F.me()]); };
F.privMoney = function (month, kind) { return S.priv ? S.priv.live('money').filter(function (m) { return (!month || monthKey(m.date) === month) && (!kind || (m.kind || 'expense') === kind); }) : []; };
F.sumILS = function (list, fn) { return r2(list.reduce(function (s, x) { return s + (fn ? fn(x) : num(x.amountILS || x.amount)); }, 0)); };
F.myMonth = function (month) {
  var personal = F.sumILS(F.privMoney(month, 'expense'));
  var share = F.sumILS(F.sharedExp(month), F.myShare);
  var income = F.sumILS(F.privMoney(month, 'income'));
  return { personal: personal, share: share, total: r2(personal + share), income: income };
};
F.paidOf = function (e) { var amt = num(e.amountILS || e.amount), o = {}; if (e.paid && typeof e.paid === 'object' && Object.keys(e.paid).length) { Object.keys(e.paid).forEach(function (k) { o[k] = num(e.paid[k]); }); } else o[e.paidBy] = amt; return o; };
F.balances = function () {
  var net = {};
  F.members().forEach(function (m) { net[m.email] = 0; });
  F.sharedExp().forEach(function (e) {
    var pd = F.paidOf(e); Object.keys(pd).forEach(function (k) { net[k] = (net[k] || 0) + pd[k]; });
    var sh = e.shares || {}; Object.keys(sh).forEach(function (k) { net[k] = (net[k] || 0) - num(sh[k]); });
  });
  if (S.shared) S.shared.live('settlements').forEach(function (s) { net[s.from] = (net[s.from] || 0) + num(s.amount); net[s.to] = (net[s.to] || 0) - num(s.amount); });
  Object.keys(net).forEach(function (k) { net[k] = r2(net[k]); });
  return net;
};
/* who owes whom (greedy) */
F.debts = function () {
  var net = F.balances(), cred = [], debt = [], out = [];
  Object.keys(net).forEach(function (k) { if (net[k] > 0.5) cred.push([k, net[k]]); else if (net[k] < -0.5) debt.push([k, -net[k]]); });
  cred.sort(function (a, b) { return b[1] - a[1]; }); debt.sort(function (a, b) { return b[1] - a[1]; });
  var i = 0, j = 0;
  while (i < debt.length && j < cred.length) {
    var a = Math.min(debt[i][1], cred[j][1]);
    out.push({ from: debt[i][0], to: cred[j][0], amount: r2(a) });
    debt[i][1] -= a; cred[j][1] -= a;
    if (debt[i][1] < 0.5) i++; if (cred[j][1] < 0.5) j++;
  }
  return out;
};
F.monthName = function (mk) {
  var d = new Date(mk + '-15T12:00:00');
  var he = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  var es = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var n = (F.lang === 'es' ? es : he)[d.getMonth()];
  return n + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : '');
};
F.shiftMonth = function (mk, n) { return monthKey(addMonths(mk + '-15', n)); };

/* ================= rendering ================= */
F.render = function () {
  if (F.applyCustomCats && S.shared) F.applyCustomCats();
  document.documentElement.dir = F.lang === 'es' ? 'ltr' : 'rtl';
  if (!S.ready && !S.needSetup) return;
  var app = $('app');
  if (S.needSetup) { app.innerHTML = F.vSetup(); $('tabbar').classList.add('hide'); return; }
  $('tabbar').classList.remove('hide');
  var y = window.scrollY;
  var v = S.view;
  app.innerHTML = v === 'tasks' ? F.vTasks() : v === 'money' ? F.vMoney() : v === 'shop' ? F.vShop() : F.vToday();
  [].forEach.call(document.querySelectorAll('.tabbar [data-tab]'), function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === v); });
  if (F._keepScroll) window.scrollTo(0, y);
  F.applyLang();
};
F.renderTop = function () { var b = $('syncBtn'); if (b) b.classList.toggle('spin', !!S.syncing); };
F.go = function (v) { S.view = v; store.set('fer.view', v); F._keepScroll = false; F.render(); window.scrollTo(0, 0); F._keepScroll = true; };
F._keepScroll = true;

function topbar(title) {
  var a = F.auth(), m = F.member(F.me());
  var av = a.picture ? '<img src="' + esc(a.picture) + '" alt="" referrerpolicy="no-referrer">' : esc(m.emoji || String(m.name || '?').charAt(0));
  return '<div class="top">' + (title ? '<div class="title">' + title + '</div>' : '<div class="logo">Fernanda<b>.</b></div>') +
    '<div style="display:flex;gap:8px"><button class="icon-btn" data-a="gSearch" aria-label="' + t('חיפוש') + '">🔍</button><button class="icon-btn mint" id="syncBtn" data-a="sync" aria-label="' + t('רענון') + '">↻</button>' +
    '<button class="avatar" data-a="settings" aria-label="' + t('הגדרות') + '">' + av + '</button></div></div><div class="ptr" id="ptr">' + t('משחררים לרענון…') + '</div>';
}
F.topbar = topbar;

function bar(pct, over) { return '<div class="bar' + (over ? ' over' : '') + '"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>'; }
F.bar = bar;

/* ---------- Today ---------- */
F.vToday = function () {
  var a = F.auth(), td = todayStr(), name = a.name || F.member(F.me()).name;
  var tasks = F.todayTasks(), open = tasks.filter(function (x) { return !x.done; }), done = tasks.length - open.length;
  var home = F.ps('home', { habits: true, agenda: true, tasks: true, money: true });
  var hr = new Date().getHours();
  var ctx = hr < 5 ? 'night' : hr < 12 ? 'morning' : hr < 17 ? 'noon' : hr < 22 ? 'evening' : 'night';
  var overdue = open.filter(function (x) { return x.due < td; }).length;
  var water = F.habits().filter(function (h) { return h.fav; })[0];
  var line;
  if (tasks.length && !open.length) line = F.line('allDone', {});
  else if (!tasks.length && ctx !== 'night') line = F.line('noTasks', {});
  else if (overdue && hr >= 10) line = F.line('overdue', { n: overdue });
  else if (water && hr >= 13 && F.hval(water.id) < (num(water.goal) || 1) / 2) line = F.line('waterLow', { habit: t(water.name), v: F.hnum(water, F.hval(water.id)), goal: F.hnum(water, water.goal), unit: F.hunit(water) });
  else line = F.line(ctx, { name: name, total: tasks.length, done: done, left: open.length });
  var h = topbar() + F.ferHtml(line);

  if (home.habits !== false) {
    var favs = F.habits().filter(function (x) { return x.fav; });
    h += '<div class="habits">' + favs.map(function (x) {
      var v = F.hval(x.id), g = num(x.goal) || 1, pct = Math.min(100, v / g * 100);
      return '<button class="habit' + (v >= g ? ' goal' : '') + '" style="background:' + esc(x.color || '#9ED7E6') + '" data-a="habitTap" data-id="' + esc(x.id) + '" data-lp="habitOpen">' +
        '<span class="fill" style="height:' + pct + '%"></span><span class="e">' + esc(x.emoji || '⭐') + '</span><span class="v num">' + esc(F.hpair(x, v)) + '</span><span class="n">' + esc(t(x.name)) + '</span></button>';
    }).join('') + (favs.length < 4 ? '<button class="habit add" data-a="habitNew"><span class="e">＋</span><span class="n">' + t('הרגל') + '</span></button>' : '') + '</div>';
  }
  if (home.agenda !== false) {
    var now = nowHM();
    var ag = open.filter(function (x) { return x.time && x.due === td; }).concat(F.todayReminders ? F.todayReminders() : []).concat(F.calDay ? F.calDay(td) : []).sort(function (p, q) { return (p.time || '') < (q.time || '') ? -1 : 1; });
    var later = ag.filter(function (x) { return !x.time || x.time >= now || (x.end && x.end > now); });
    if (later.length) h += '<div class="agenda">' + later.slice(0, 4).map(function (x, i) {
      return '<button class="ag" data-a="' + (x.kind === 'cal' ? 'calOpen' : 'taskEdit') + '" data-k="' + x.kind + '" data-id="' + esc(x.id) + '" style="background:' + (x.kind === 'busy' ? 'var(--sand);border-style:dashed' : i === 0 ? 'var(--yel);box-shadow:3px 3px 0 var(--ink)' : '#fff') + '"><div class="a1">' + (i === 0 && x.kind !== 'busy' ? t('הבא') + ' · ' : '') + (x.kind === 'cal' ? '📅 ' : '') + '<span dir="ltr">' + esc(x.time || t('כל היום')) + (x.kind === 'busy' && x.end ? '–' + esc(x.end) : '') + '</span>' + '</div><div class="a2">' + esc(x.kind === 'busy' ? x.name + ' · ' + x.title : x.title) + '</div></button>';
    }).join('') + '</div>';
    else h += '<div class="agenda"><button class="ag" data-a="' + (F.calOk && F.calOk() ? 'calNew' : 'remNew') + '" style="background:#fff;border-style:dashed;flex:1"><div class="a1">⏰ ' + (ag.length ? t('סיימנו עם מה שמתוזמן להיום') : t('אין כלום מתוזמן להיום')) + '</div><div class="a2">＋ ' + (F.calOk && F.calOk() ? t('פגישה ביומן') : t('תזכורת או משימה עם שעה')) + '</div></button></div>';
    if (F.calHomeExtra) h += F.calHomeExtra();
  }
  h += '<div class="desk2"><div>' + F.activityHtml();
  if (home.tasks !== false) {
    h += '<div class="card"><div class="card-h"><button class="h-font" data-a="go" data-v="tasks">' + t('משימות להיום') + '</button><span class="pill">' + done + '/' + tasks.length + '</span></div>';
    if (!tasks.length) h += '<div class="empty">' + t('אין משימות להיום.') + ' <button class="link" data-a="taskNew">' + t('להוסיף?') + '</button></div>';
    h += tasks.slice(0, 8).map(F.taskRow).join('');
    if (tasks.length > 8) h += '<button class="link" data-a="go" data-v="tasks" style="display:block;margin:6px 0">' + tf('ועוד {n}…', { n: tasks.length - 8 }) + '</button>';
    if (S.tasksErr) h += '<div class="hint">⚠️ ' + t('Google Tasks לא מחובר. משימות אישיות לא מוצגות.') + '</div>';
    h += '</div>';
  }
  h += '</div><div>';
  if (home.money !== false) {
    var mm = F.myMonth(monthKey(td)), bud = num(F.ps('budget', 0));
    var sh = F.sumILS(F.sharedExp(monthKey(td))), sbud = num(F.ss('budget', 0));
    h += '<div class="money2"><button class="mbox" style="background:var(--teal);color:#fff" data-a="money" data-t="mine"><div class="l">💸 ' + t('שלי החודש') + '</div><div class="v num">' + money(mm.total, 'ILS', 0) + '</div>' +
      (bud ? bar(mm.total / bud * 100, mm.total > bud) + '<div class="f">' + tf('מתוך {b}', { b: money(bud, 'ILS', 0) }) + '</div>' : '<div class="f">' + t('בלי תקציב') + '</div>') + '</button>' +
      '<button class="mbox" style="background:var(--ora)" data-a="money" data-t="shared"><div class="l">☕️ Mitá mitá</div><div class="v num">' + money(sh, 'ILS', 0) + '</div>' +
      (sbud ? bar(sh / sbud * 100, sh > sbud).replace('var(--yel)', 'var(--bur)') + '<div class="f">' + tf('מתוך {b}', { b: money(sbud, 'ILS', 0) }) + '</div>' : '<div class="f">' + t('הוצאנו יחד החודש') + '</div>') + '</button></div>';
  }
  h += '</div></div>';
  return h;
};
F.taskRow = function (x) {
  var sub = [];
  if (x.due) sub.push(F.dueLabel(x.due)); if (x.time) sub.push('⏰ ' + x.time); if (x.repeat) sub.push('🔁');
  if (x.kind === 's' && x.createdBy && x.createdBy !== F.me() && x.owner === F.me()) sub.push(tf('מאת {who}', { who: F.member(x.createdBy).name }));
  if (x.files && x.files.length) sub.push('📎' + x.files.length);
  if (x.kind === 's') { var bd = F.badge('task:' + x.id); if (bd) sub.push(bd); }
  var late = !x.done && x.due && x.due < todayStr();
  var who = x.kind === 's' && x.owner !== F.me() ? (x.owner === 'all' ? '<span title="' + t('שנינו') + '">👫</span>' : F.face(x.owner, 26)) : '';
  return '<div class="row' + (x.done ? ' done' : '') + '"><button class="chk' + (x.done ? ' on' : '') + '" data-a="taskToggle" data-k="' + x.kind + '" data-id="' + esc(x.id) + '" aria-label="✓">' + (x.done ? '✓' : '') + '</button>' +
    '<button class="grow" style="text-align:start" data-a="taskEdit" data-k="' + x.kind + '" data-id="' + esc(x.id) + '"><div class="t">' + esc(x.title) + '</div>' + (sub.length ? '<div class="s"' + (late ? ' style="color:var(--bur);font-weight:700"' : '') + '>' + esc(sub.join(' · ')) + '</div>' : '') + '</button>' + who + '</div>';
};

/* ---------- Tasks ---------- */
F.vTasks = function () {
  var all = F.allTasks(), me = F.me(), td = todayStr();
  var mine = all.filter(function (x) { return x.kind === 'g' || x.owner === me; });
  var shared = all.filter(function (x) { return x.kind === 's' && x.owner !== me; });
  var tab = S.tasksTab;
  var list = tab === 'mine' ? mine : tab === 'shared' ? shared : all;
  var cnt = function (l) { return l.filter(function (x) { return !x.done; }).length; };
  var h = topbar(t('משימות'));
  h += '<div class="seg"><button data-a="tt" data-t="all" class="' + (tab === 'all' ? 'on' : '') + '">' + t('הכול') + ' · ' + cnt(all) + '</button><button data-a="tt" data-t="mine" class="' + (tab === 'mine' ? 'on' : '') + '">🙋 ' + t('שלי') + ' · ' + cnt(mine) + '</button><button data-a="tt" data-t="shared" class="' + (tab === 'shared' ? 'on' : '') + '">👫 ' + t('משותף') + ' · ' + cnt(shared) + '</button></div>';
  h += '<form class="addline" data-f="quickTask"><input name="q" placeholder="' + t('משימה חדשה… (מחר 18:00)') + '" autocomplete="off"><button class="go" type="submit">+</button></form>';
  var st = S.taskStatus || 'open';
  h += '<div class="chips" style="margin-top:10px">' + [['open', t('פתוחות')], ['done', t('בוצעו')], ['all', t('הכול')]].map(function (o) { return '<button class="chip ink' + (st === o[0] ? ' on' : '') + '" data-a="taskStatus" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
  var open = st === 'done' ? [] : list.filter(function (x) { return !x.done; }).sort(F.taskSort);
  var groups = [['late', t('באיחור')], ['today', t('היום')], ['tomorrow', t('מחר')], ['week', t('השבוע')], ['later', t('אחר כך')], ['none', t('בלי תאריך')]];
  var gk = function (x) { if (!x.due) return 'none'; if (x.due < td) return 'late'; if (x.due === td) return 'today'; if (x.due === addDays(td, 1)) return 'tomorrow'; if (x.due <= addDays(td, 7)) return 'week'; return 'later'; };
  var any = false;
  h += '<div class="desk2">';
  groups.forEach(function (g) {
    var items = open.filter(function (x) { return gk(x) === g[0]; });
    if (!items.length) return; any = true;
    h += '<div class="card"><div class="card-h"><span class="h-font"' + (g[0] === 'late' ? ' style="color:var(--bur)"' : '') + '>' + g[1] + '</span><span class="pill wh">' + items.length + '</span></div>' + items.map(F.taskRow).join('') + '</div>';
  });
  var doneL = list.filter(function (x) { return x.done && x.doneAt >= addDays(td, -2); });
  h += '</div>';
  if (st === 'done') { doneL = list.filter(function (x) { return x.done; }).sort(function (a, b) { return a.doneAt < b.doneAt ? 1 : -1; }); any = true; }
  if (st === 'open') doneL = [];
  if (!any) h += F.ferHtml(F.line(tab === 'shared' ? 'empty' : 'noTasks', {}), true);
  if (doneL.length) h += '<div class="card" style="background:var(--sand)"><div class="card-h"><span class="h-font">' + t('בוצעו לאחרונה') + '</span><span class="pill mint">' + doneL.length + '</span></div>' + doneL.slice(0, st === 'done' ? 80 : 15).map(F.taskRow).join('') + '</div>';
  if (S.tasksErr) h += '<div class="card" style="background:var(--peach)">⚠️ ' + (S.tasksErr === 'api' ? t('צריך להפעיל את Google Tasks API בפרויקט בגוגל קלאוד, ואז לרענן.') : esc(S.tasksErr)) + '</div>';
  return h;
};

/* ---------- Money ---------- */
F.vMoney = function () {
  var tab = S.moneyTab, mk = S.month;
  var h = topbar(t('כסף'));
  h += '<div class="seg"><button data-a="mt" data-t="mine" class="' + (tab === 'mine' ? 'on' : '') + '">🙋 ' + t('שלי') + '</button><button data-a="mt" data-t="shared" class="' + (tab === 'shared' ? 'on' : '') + '">☕️ Mitá mitá</button></div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><button class="icon-btn" data-a="mon" data-n="-1">' + (F.lang === 'es' ? '‹' : '‹') + '</button><span class="h-font" style="font-size:18px">' + esc(F.monthName(mk)) + '</span><button class="icon-btn" data-a="mon" data-n="1"' + (mk >= monthKey(todayStr()) ? ' disabled style="opacity:.3"' : '') + '>' + (F.lang === 'es' ? '›' : '›') + '</button></div>';
  return h + (tab === 'shared' ? F.vShared(mk) : F.vMine(mk));
};
F.vMine = function (mk) {
  var mm = F.myMonth(mk), bud = num(F.ps('budget', 0));
  var h = '<div class="hero" style="background:var(--teal);color:#fff"><div style="display:flex;justify-content:space-between"><span class="k">' + t('הוצאתי החודש') + '</span><span class="k">🔒 ' + t('רק אתה רואה') + '</span></div>' +
    '<div class="big num">' + money(mm.total, 'ILS', 0) + '</div><div class="k" style="margin-top:2px">' + esc(tf('🔒 {p} אישי + 👫 {s} החלק שלי במשותף', { p: money(mm.personal, 'ILS', 0), s: money(mm.share, 'ILS', 0) })) + '</div>' + (bud ? bar(mm.total / bud * 100, mm.total > bud) + '<div class="k" style="margin-top:4px">' + tf('מתוך {b} · נשאר {l}', { b: money(bud, 'ILS', 0), l: money(Math.max(0, bud - mm.total), 'ILS', 0) }) + '</div>' : '<button class="k link" style="color:#fff" data-a="budgetSet">' + t('להגדיר תקציב חודשי') + '</button>') + '</div>';
  var left = mm.income - mm.total;
  h += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px">' +
    [['💰', mm.income, t('נכנס החודש'), 'var(--mintS)'], [left >= 0 ? '🌱' : '🔻', left, left >= 0 ? t('נשאר (נכנס פחות יצא)') : t('יצא יותר ממה שנכנס'), left >= 0 ? 'var(--sky)' : 'var(--peach)']].map(function (b) {
      return '<div class="mbox" style="background:' + b[3] + ';padding:8px 10px"><div style="font-size:18px">' + b[0] + '</div><div style="font-weight:800" class="num">' + money(b[1], 'ILS', 0) + '</div><div style="font-size:11px">' + b[2] + '</div></div>';
    }).join('') + '</div>';
  var pct = bud ? Math.round(mm.total / bud * 100) : 0, day = new Date().getDate();
  var line = !bud ? null : mm.total > bud ? F.line('overBudget', { amt: money(mm.total - bud, 'ILS', 0), pct: pct }) : pct > 75 && mk === monthKey(todayStr()) && day < 25 ? F.line('nearBudget', { pct: pct, day: day, amt: money(bud - mm.total, 'ILS', 0) }) : F.line('underBudget', { pct: pct, amt: money(bud - mm.total, 'ILS', 0) });
  if (mk === monthKey(todayStr())) h += F.ferHtml(line, true);
  // categories (personal + my share)
  var by = {};
  F.privMoney(mk, 'expense').forEach(function (m) { F.catAdd(by, m.category, num(m.amountILS || m.amount)); });
  F.sharedExp(mk).forEach(function (e) { F.catAdd(by, e.category, F.myShare(e)); });
  var cats = Object.keys(by).filter(function (k) { return by[k] > 0; }).sort(function (a, b) { return by[b] - by[a]; });
  if (cats.length) {
    var mx = by[cats[0]];
    var cb = F.ps('catBudgets', {}) || {};
    Object.keys(cb).forEach(function (k) { if (cats.indexOf(k) < 0) cats.push(k); });
    h += '<div class="card"><div class="card-h"><span class="h-font">' + t('לפי קטגוריה') + '</span><button class="pill wh" data-a="catBudgets">🎯</button></div>' + cats.map(function (c) {
      var v = by[c] || 0, b = num(cb[c]);
      return '<div class="catrow"><div class="top2"><span>' + esc(F.catLabel(F.CATS, c)) + '</span><span class="num" style="font-weight:800">' + money(v, 'ILS', 0) + (b ? ' <span class="muted" style="font-weight:500">/ ' + money(b, 'ILS', 0) + '</span>' : '') + '</span></div>' + (b ? bar(v / b * 100, v > b) : bar(v / mx * 100)) + '</div>';
    }).join('') + '</div>';
  }
  h += '<button class="btn wh" data-a="recList">🔁 ' + t('הכנסות והוצאות קבועות') + ' · ' + F.recDefs('priv').length + '</button>';
  h += '<label class="btn wh" style="cursor:pointer">📥 ' + t('ייבוא') + '<input type="file" id="bankFile" style="display:none"></label>';
  h += '<div class="grid2" style="margin-top:14px"><button class="btn mint" style="margin:0" data-a="moneyNew" data-k="income">+ 💰 ' + t('הכנסה') + '</button><button class="btn" style="margin:0" data-a="moneyNew" data-k="expense">+ 🔒 ' + t('הוצאה') + '</button></div>';
  var list = F.privMoney(mk).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : String(b.updatedAt).localeCompare(a.updatedAt); });
  h += '<div class="card">' + (list.length ? list.map(function (m) {
    var inc = m.kind === 'income';
    return '<button class="row" style="width:100%;text-align:start" data-a="moneyEdit" data-id="' + esc(m.id) + '"><span style="font-size:22px">' + catOf(inc ? F.INCOME : F.CATS, m.category)[1] + '</span><div class="grow"><div class="t">' + esc(m.desc || t(catOf(inc ? F.INCOME : F.CATS, m.category)[2])) + '</div><div class="s">' + esc(F.dateLabel(m.date) || m.date) + (m.currency && m.currency !== 'ILS' ? ' · ' + money(m.amount, m.currency) : '') + F.methodTag(m.method) + '</div></div><span class="num" style="font-weight:800;color:' + (inc ? '#1d7a5f' : 'inherit') + '">' + (inc ? '+' : '') + money(m.amountILS || m.amount, 'ILS') + '</span></button>';
  }).join('') : '<div class="empty">' + t('אין תנועות בחודש הזה.') + '</div>') + '</div>';
  return h;
};
F.vShared = function (mk) {
  var all = F.sharedExp(mk), total = F.sumILS(all), bud = num(F.ss('budget', 0));
  var members = F.members();
  if (!S.payers) S.payers = members.map(function (m) { return m.email; });
  var list = all.filter(function (e) { var pd = F.paidOf(e); return Object.keys(pd).some(function (k) { return pd[k] > 0 && S.payers.indexOf(k) >= 0; }) && (!S.expCat || F.catIds(e.category).indexOf(S.expCat) >= 0) && (!S.expEvent || e.event === S.expEvent); }).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : String(b.createdAt).localeCompare(a.createdAt); });
  var h = '<div class="hero" style="background:var(--ora)"><div class="k">' + tf('{m} · הוצאנו יחד', { m: F.monthName(mk) }) + '</div><div class="big num">' + money(total, 'ILS', 0) + '</div>' +
    (bud ? bar(total / bud * 100, total > bud).replace('var(--yel)', 'var(--bur)') + '<div class="k" style="margin-top:4px">' + tf('מתוך {b}', { b: money(bud, 'ILS', 0) }) + '</div>' : '') + '</div>';
  var by = {}; all.forEach(function (e) { F.catAdd(by, e.category, num(e.amountILS || e.amount)); });
  var top = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; })[0];
  if (top && total > 0) h += F.ferHtml(F.line('sharedTop', { pct: Math.round(by[top] / total * 100), cat: t(catOf(F.CATS, top)[2]), amt: money(total, 'ILS', 0) }, mk), true);
  // debts (all time)
  var debts = F.debts(), me = F.me();
  if (members.length > 1) {
    h += '<div class="debt">';
    if (!debts.length) h += '<div class="h-font" style="font-size:20px">🤝 ' + t('מאוזנים') + '</div><div style="font-size:13px">' + t('אף אחד לא חייב לאף אחד.') + '</div>';
    else h += debts.map(function (d) {
      var txt = d.to === me ? tf('מגיע לך מ־{who}', { who: F.member(d.from).name }) : d.from === me ? tf('מגיע ל־{who} ממך', { who: F.member(d.to).name }) : tf('{a} ← {b}', { a: F.member(d.from).name, b: F.member(d.to).name });
      return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:4px 0"><div><div style="font-size:13px;font-weight:700">' + esc(txt) + '</div><div class="big num">' + money(d.amount, 'ILS', 0) + '</div></div><button class="btn sm wh" data-a="settle" data-from="' + esc(d.from) + '" data-to="' + esc(d.to) + '" data-amt="' + d.amount + '">🤝 ' + t('לסגור') + '</button></div>';
    }).join('');
    var sd = num(F.ss('settleDay', 1)) || 1;
    h += '<div style="font-size:12px;margin-top:6px">📅 ' + tf('יום סגירת חשבון: {d} בחודש. אפשר לשנות בהגדרות.', { d: sd }) + '</div></div>';
  } else {
    h += '<div class="card" style="background:var(--sand)">👫 ' + t('עוד לא הזמנת אף אחד.') + ' <button class="link" data-a="invite">' + t('להזמין') + '</button></div>';
  }
  if (members.length > 1) {
    h += '<div class="lbl">' + t('מי שילם?') + '</div><div class="who">' + members.map(function (m) {
      var on = S.payers.indexOf(m.email) >= 0;
      return '<button class="' + (on ? 'on' : '') + '" data-a="payer" data-e="' + esc(m.email) + '">' + F.face(m.email, 46).replace('class="mface"', 'class="av"') + esc(m.email === me ? t('אני') : m.name) + '</button>';
    }).join('') + '</div>';
  }
  h += F.expFiltersHtml(all);
  h += '<div class="grid2" style="margin-top:14px"><button class="btn" style="margin:0" data-a="expNew">+ ☕️ ' + t('הוצאה משותפת') + '</button><button class="btn wh" style="margin:0" data-a="sumOpen">📊 ' + t('סיכום') + '</button></div>';
  h += '<button class="btn wh" data-a="recList">🔁 ' + t('הוצאות קבועות') + ' · ' + F.recDefs('shared').length + '</button>';
  h += '<label class="btn wh" style="cursor:pointer">📥 ' + t('ייבוא') + '<input type="file" id="sharedFile" style="display:none"></label>';
  h += '<div class="card">' + (list.length ? list.map(function (e) {
    var amt = num(e.amountILS || e.amount), mine = F.myShare(e);
    var eff = (F.paidOf(e)[me] || 0) - mine;
    return '<button class="row" style="width:100%;text-align:start" data-a="expEdit" data-id="' + esc(e.id) + '"><span style="font-size:22px">' + catOf(F.CATS, e.category)[1] + '</span><div class="grow"><div class="t">' + esc(e.desc || t(catOf(F.CATS, e.category)[2])) + '</div><div class="s">' + esc(F.dateLabel(e.date) || e.date) + ' · ' + esc('🙋 ' + (e.paid && Object.keys(e.paid).length > 1 ? '👫' : F.mname(e.paidBy))) + F.methodTag(e.method) + (e.event ? ' · 🏷️ ' + esc(e.event) : '') + (e.recId ? ' · 🔁' : '') + (e.files && e.files.length ? ' · 📎' : '') + esc(F.badge('exp:' + e.id) ? ' · ' + F.badge('exp:' + e.id) : '') + '</div></div><div style="text-align:end"><div class="num" style="font-weight:800">' + money(amt, 'ILS') + '</div>' +
      (Math.abs(eff) >= 0.01 ? '<div class="num" style="font-size:11.5px;font-weight:700;color:' + (eff > 0 ? '#1d7a5f' : 'var(--bur)') + '">' + (eff > 0 ? '+' : '−') + money(Math.abs(eff), 'ILS') + '</div>' : '') + '</div></button>';
  }).join('') : '<div class="empty">' + t('אין הוצאות משותפות בחודש הזה.') + '</div>') + '</div>';
  var sts = S.shared.live('settlements').filter(function (s) { return monthKey(s.date) === mk; });
  if (sts.length) h += '<div class="card" style="background:var(--mintS)">' + sts.map(function (s) {
    return '<div class="row"><span>🤝</span><div class="grow"><div class="t">' + esc(F.mname(s.from) + ' → ' + F.mname(s.to)) + '</div><div class="s">' + esc(s.date) + '</div></div><span class="num" style="font-weight:800">' + money(s.amount, 'ILS') + '</span><button class="link" data-a="settleDel" data-id="' + esc(s.id) + '">✕</button></div>';
  }).join('') + '</div>';
  return h;
};

/* ---------- Shopping ---------- */
F.shopItems = function () { return S.shared ? S.shared.live('shopping') : []; };
F.vShop = function () {
  if (S.shopView === 'staples') return F.vStaples();
  var items = F.shopItems(), open = items.filter(function (i) { return !i.done; }), bought = items.filter(function (i) { return i.done; });
  var h = topbar(t('קניות') + ' <span class="pill" style="font-size:14px;vertical-align:middle">' + open.length + '</span>');
  h += '<form class="addline" data-f="shopAdd"><input name="q" placeholder="' + t('מה חסר? (יין, 2 חלב…)') + '" autocomplete="off" list="stapleNames"><button class="go" type="submit">+</button></form>';
  h += '<div class="shopbar"><button class="btn superbtn" data-a="superStart">🛒 ' + t('אני בסופר') + '</button><button class="btn wh" data-a="staples">📦 ' + t('הקבועים') + '</button></div>';
  h += '<datalist id="stapleNames">' + S.shared.live('staples').map(function (s) { return '<option value="' + esc(s.name) + '">'; }).join('') + '</datalist>';
  if (!items.length) h += F.ferHtml(F.line('shopEmpty', {}), true);
  h += F.shopFiltersHtml(open);
  var passF = function (i) { return (!S.shopPlace || (F.placesOf ? F.placesOf(i) : [i.place]).indexOf(S.shopPlace) >= 0) && (!S.shopCat || (i.category || 'other') === S.shopCat); };
  h += '<div class="desk2">';
  F.SHOPCATS.forEach(function (c) {
    var its = open.filter(passF).filter(function (i) { return (i.category || 'other') === c[0] || (c[0] === 'other' && !catOfExists(F.SHOPCATS, i.category)); });
    if (!its.length) return;
    h += '<div class="card"><div class="card-h"><span class="h-font">' + c[1] + ' ' + t(c[2]) + '</span><span class="pill wh">' + its.length + '</span></div>' + its.map(shopRow).join('') + '</div>';
  });
  h += '</div>';
  if (bought.length) {
    h += '<div class="card" style="background:var(--sand)"><div class="card-h"><span class="h-font">' + t('נקנה') + '</span><span class="pill mint">' + bought.length + '</span></div>' + bought.map(shopRow).join('') + '</div>';
    h += '<div class="grid2"><button class="btn wh" data-a="shopClear">🧹 ' + tf('לנקות {n} שנקנו', { n: bought.length }) + '</button><button class="btn" data-a="shopToExp">🧾 ' + t('להפוך להוצאה') + '</button></div>';
  }
  h += '<details class="more"><summary>⋯ ' + t('עוד') + '</summary><button class="btn wh" data-a="storesSheet">🏪 ' + t('החנויות שלנו') + '</button><label class="btn wh" style="cursor:pointer">📥 ' + t('ייבוא קובץ') + '<input type="file" id="shopFile" accept=".csv,.tsv,.txt,.xlsx,.xls,text/csv" style="display:none"></label></details>';
  return h;
};
function catOfExists(list, id) { return list.some(function (c) { return c[0] === id; }); }
function shopRow(i) {
  var sub = [F.qStepHtml && !i.done ? (F.qParse(i.qty).note || '') : i.qty, F.placesOf ? F.placesOf(i).join(' / ') : i.place, i.done && i.doneBy && i.doneBy !== F.me() ? '✓ ' + F.member(i.doneBy).name : '', F.badge('shop:' + i.id)].filter(Boolean).join(' · ');
  return '<div class="row' + (i.done ? ' done' : '') + '"><button class="chk' + (i.done ? ' on' : '') + '" data-a="shopToggle" data-id="' + esc(i.id) + '">' + (i.done ? '✓' : '') + '</button><span style="font-size:22px">' + esc(i.emoji || catOf(F.SHOPCATS, i.category)[1]) + '</span>' +
    '<button class="grow" style="text-align:start" data-a="shopEdit" data-id="' + esc(i.id) + '"><div class="t">' + esc(i.name) + '</div>' + (sub ? '<div class="s">' + esc(sub) + '</div>' : '') + '</button>' + (F.qStepHtml && !i.done ? F.qStepHtml(i) : '') + '</div>';
}
F.vStaples = function () {
  var q = S.stapleQ.trim().toLowerCase(), cat = S.stapleCat;
  var hidL = F.stapleHidden ? F.stapleHidden() : [];
  var st = S.shared.live('staples').filter(function (s) { return (!q || String(s.name).toLowerCase().indexOf(q) >= 0) && (!cat || (s.category || 'other') === cat) && (S.showHidden ? hidL.indexOf(s.id) >= 0 : hidL.indexOf(s.id) < 0); }).sort(function (a, b) { return String(a.name).localeCompare(b.name); });
  var inList = {}; F.shopItems().forEach(function (i) { if (!i.done) { if (i.stapleId) inList[i.stapleId] = 1; inList['n:' + String(i.name).toLowerCase()] = 1; } });
  var h = '<div class="top"><div class="title">📦 ' + t('הקבועים') + '</div><button class="link" data-a="shopBack">‹ ' + t('קניות') + '</button></div>';
  h += '<div class="hint">' + t('+ מוסיף לרשימה · לחיצה ארוכה = כמות') + '</div>';
  h += '<input style="margin-top:10px" id="stapleQ" placeholder="🔍 ' + t('חיפוש…') + '" value="' + esc(S.stapleQ) + '">';
  h += '<div class="chips scroll" style="margin-top:10px"><button class="chip ink' + (!cat ? ' on' : '') + '" data-a="stapleCat" data-c="">' + t('הכול') + '</button>' + F.SHOPCATS.map(function (c) { return '<button class="chip ink' + (cat === c[0] ? ' on' : '') + '" data-a="stapleCat" data-c="' + c[0] + '">' + c[1] + ' ' + t(c[2]) + '</button>'; }).join('') + '</div>';
  h += '<div class="card">' + (st.length ? st.map(function (s) {
    var on = inList[s.id] || inList['n:' + String(s.name).toLowerCase()];
    var lp = S.lpStaple && S.lpStaple.id === s.id;
    var right = on ? '<button class="inlist" data-a="stapleToggle" data-id="' + esc(s.id) + '">✓ ' + t('ברשימה') + '</button>' :
      lp ? '<span class="qty"><button data-a="lpQty" data-n="-1">−</button><span class="v">' + esc(S.lpStaple.qty || '1') + '</span><button data-a="lpQty" data-n="1">+</button><button class="add" data-a="lpAdd">' + t('הוספה') + '</button></span>' :
        '<button class="plusbtn" style="width:auto;padding:0 12px;font-size:14px;font-weight:800" data-a="stapleToggle" data-id="' + esc(s.id) + '" data-lp="stapleLP">' + t('נגמר +') + '</button>';
    return '<div class="row' + (on ? '" style="opacity:.6' : '') + '"><span style="font-size:24px">' + esc(s.emoji || catOf(F.SHOPCATS, s.category)[1]) + '</span><button class="grow" style="text-align:start" data-a="stapleEdit" data-id="' + esc(s.id) + '"><div class="t" style="font-weight:700">' + esc(s.name) + '</div><div class="s">' + esc([s.qty, F.placesOf ? F.placesOf(s).join(' / ') : ''].filter(Boolean).join(' · ')) + '</div></button>' + right + '</div>';
  }).join('') : '<div class="empty">' + (q ? t('לא מצאתי.') : t('עוד אין קבועים.')) + '</div>') + '</div>';
  h += '<button class="btn wh" data-a="stapleNew">+ ' + t('קבוע חדש') + '</button>';
  if (hidL.length) h += '<button class="link" data-a="showHidden" style="display:block;margin:10px auto">' + (S.showHidden ? t('חזרה לקבועים') : '🙈 ' + tf('מוסתרים ({n})', { n: hidL.length })) + '</button>';
  return h;
};

/* ---------- Setup ---------- */
F.vSetup = function () {
  var h = '<div class="top"><div class="logo">Fernanda<b>.</b></div><button class="avatar" data-a="settings">' + esc(String(F.auth().name || '?').charAt(0)) + '</button></div>';
  h += F.ferHtml(F.line('welcome', {}));
  if (S.sharedErr) h += '<div class="card" style="background:var(--peach)">⚠️ ' + t('אין לי גישה למרחב המשותף מהקישור. צריך שמי שהזמין ישתף אותו עם המייל הזה:') + ' <b class="ltr">' + esc(F.me()) + '</b></div>';
  h += '<div class="card sh"><div class="h-font" style="font-size:20px">👫 ' + t('מרחב משותף חדש') + '</div><p style="margin:6px 0 0;font-size:14px">' + t('קניות, הוצאות ומשימות משותפות. אחר כך מזמינים את מי שרוצים במייל.') + '</p><button class="btn" data-a="createShared">' + t('יצירה') + '</button></div>';
  h += '<div class="card"><div class="h-font" style="font-size:18px">🔗 ' + t('קיבלת הזמנה?') + '</div><p style="margin:6px 0 0;font-size:14px">' + t('פותחים את קישור ההזמנה, או מדביקים אותו כאן:') + '</p><form class="addline" data-f="joinLink"><input name="q" placeholder="https://…?join=…" dir="ltr"><button class="go" type="submit">›</button></form></div>';
  return h;
};

/* ---------- comments & reactions ---------- */
F.idTime = function (id) { id = String(id || ''); if (/^c_/.test(id) || id.length < 10) return 0; var n = parseInt(id.slice(0, 8), 36); return n > 1.6e12 && n < 2.2e12 ? n : 0; };
F.comments = function (target) { return S.shared ? S.shared.live('comments').filter(function (c) { return c.target === target; }).sort(function (a, b) { return String(a.createdAt).localeCompare(String(b.createdAt)); }) : []; };
F.badge = function (target) {
  var cs = F.comments(target); if (!cs.length) return '';
  var reacts = {}, n = 0;
  cs.forEach(function (c) { if (c.kind === 'react') reacts[c.text] = (reacts[c.text] || 0) + 1; else n++; });
  return Object.keys(reacts).join('') + (n ? ' 💬' + n : '');
};
F.REACTS = ['👍', '❤️', '😂', '😮', '🙄', '🙏'];
F.threadInner = function (target) {
  var cs = F.comments(target), me = F.me();
  var reacts = {}; cs.forEach(function (c) { if (c.kind === 'react') (reacts[c.text] = reacts[c.text] || []).push(c.by); });
  var h = '<div class="chips" style="margin-top:4px">' + F.REACTS.map(function (e) {
    var by = reacts[e] || [], mine = by.indexOf(me) >= 0;
    return '<button type="button" class="chip' + (mine ? ' on' : '') + '" data-a="react" data-t="' + esc(target) + '" data-v="' + e + '" style="padding:4px 10px;font-size:16px">' + e + (by.length ? ' <b style="font-size:12px">' + by.length + '</b>' : '') + '</button>';
  }).join('') + '</div>';
  var texts = cs.filter(function (c) { return c.kind !== 'react'; });
  h += texts.map(function (c) {
    var d = new Date(c.createdAt), when = isNaN(d) ? '' : (ymd(d) === todayStr() ? pad(d.getHours()) + ':' + pad(d.getMinutes()) : F.dueLabel(ymd(d)));
    return '<div class="row" style="align-items:flex-start">' + F.face(c.by, 28) + '<div class="grow"><div class="s">' + esc(F.mname(c.by)) + ' · ' + esc(when) + '</div><div class="t" style="white-space:pre-wrap">' + esc(c.text) + '</div></div>' + (c.by === me ? '<button class="link" data-a="commentDel" data-id="' + esc(c.id) + '" data-t="' + esc(target) + '" style="font-size:12px">✕</button>' : '') + '</div>';
  }).join('');
  h += '<form class="addline" data-f="comment" data-t="' + esc(target) + '"><input name="q" placeholder="' + t('תגובה…') + '" autocomplete="off"><button class="go" type="submit" style="font-size:18px">↩︎</button></form>';
  return h;
};
F.threadHtml = function (target) {
  if (!S.shared || F.members().length < 2) return '';
  return '<div class="lbl">💬 ' + t('תגובות') + '</div><div class="card" style="margin-top:0" data-thread="' + esc(target) + '">' + F.threadInner(target) + '</div>';
};
F.refreshThread = function (target) {
  [].forEach.call(document.querySelectorAll('[data-thread]'), function (el) { if (el.getAttribute('data-thread') === target) el.innerHTML = F.threadInner(target); });
};
F.react = function (target, emoji) {
  var me = F.me(), mine = F.comments(target).filter(function (c) { return c.kind === 'react' && c.by === me && c.text === emoji; })[0];
  var p = mine ? S.shared.remove('comments', mine) : S.shared.append('comments', { id: uid(), target: target, kind: 'react', text: emoji, by: me, createdAt: new Date().toISOString() });
  F.refreshThread(target);
  return F.run(p).then(function () { F.refreshThread(target); });
};
F.comment = function (target, text) {
  var p = S.shared.append('comments', { id: uid(), target: target, kind: 'text', text: text, by: F.me(), createdAt: new Date().toISOString() });
  F.refreshThread(target);
  return F.run(p).then(function () { F.refreshThread(target); });
};

/* ---------- what the others did (Today) ---------- */
F.activity = function () {
  if (!S.shared || F.members().length < 2) return [];
  var me = F.me(), since = Math.max(Date.now() - 3 * 864e5, Number(store.get('fer.seen.' + me) || 0)), out = [];
  var ts = function (s) { var n = Date.parse(s); return isNaN(n) ? 0 : n; };
  S.shared.live('expenses').forEach(function (e) {
    var at = F.idTime(e.id) || ts(e.createdAt);
    if (e.createdBy && e.createdBy !== me && at > since) out.push({ at: at, by: e.createdBy, target: 'exp:' + e.id, icon: catOf(F.CATS, e.category)[1], text: (e.desc || t(catOf(F.CATS, e.category)[2])) + ' · ' + money(e.amountILS || e.amount, 'ILS') });
  });
  S.shared.live('tasks').forEach(function (x) {
    var at = F.idTime(x.id);
    if (x.createdBy && x.createdBy !== me && at > since && (x.owner === me || x.owner === 'all')) out.push({ at: at, by: x.createdBy, target: 'task:' + x.id, icon: x.owner === me ? '📬' : '👫', text: x.title });
    var dt = ts(x.doneAt);
    if (x.done && x.doneBy && x.doneBy !== me && dt > since) out.push({ at: dt, by: x.doneBy, target: 'task:' + x.id, icon: '✅', text: x.title });
  });
  var shopDone = {};
  S.shared.live('shopping').forEach(function (i) { var dt = ts(i.doneAt); if (i.done && i.doneBy && i.doneBy !== me && dt > since) { var k = i.doneBy + ymd(new Date(dt)); (shopDone[k] = shopDone[k] || { at: dt, by: i.doneBy, names: [] }).names.push(i.name); if (dt > shopDone[k].at) shopDone[k].at = dt; } });
  Object.keys(shopDone).forEach(function (k) { var s = shopDone[k]; out.push({ at: s.at, by: s.by, target: '', icon: '🛒', text: s.names.slice(0, 4).join(', ') + (s.names.length > 4 ? '…' : '') }); });
  S.shared.live('comments').forEach(function (c) {
    var at = ts(c.createdAt);
    if (c.by !== me && at > since) out.push({ at: at, by: c.by, target: c.target, icon: c.kind === 'react' ? c.text : '💬', text: (c.kind === 'react' ? '' : c.text + ' · ') + F.targetLabel(c.target) });
  });
  return out.sort(function (a, b) { return b.at - a.at; });
};
F.targetLabel = function (target) {
  var p = String(target).split(':'), id = p.slice(1).join(':');
  var o = p[0] === 'exp' ? S.shared.find('expenses', id) : p[0] === 'task' ? S.shared.find('tasks', id) : p[0] === 'shop' ? S.shared.find('shopping', id) : null;
  if (!o) return '';
  return p[0] === 'exp' ? (o.desc || t(catOf(F.CATS, o.category)[2])) : (o.title || o.name || '');
};
F.activityHtml = function () {
  var list = F.activity(); if (!list.length) return '';
  var h = '<div class="card" style="background:var(--sky)"><div class="card-h"><span class="h-font">👀 ' + t('מה חדש') + '</span><button class="pill wh" data-a="seenAll">✓ ' + t('ראיתי') + '</button></div>';
  h += list.slice(0, 5).map(function (a) {
    var mine = a.target && F.comments(a.target).some(function (c) { return c.kind === 'react' && c.by === F.me() && c.text === '❤️'; });
    return '<div class="row">' + F.face(a.by, 30) + '<button class="grow" style="text-align:start" data-a="openTarget" data-t="' + esc(a.target) + '"><div class="t">' + esc(a.icon) + ' ' + esc(a.text) + '</div><div class="s">' + esc(F.member(a.by).name) + ' · ' + esc(F.agoLabel(a.at)) + '</div></button>' +
      (a.target ? '<button class="chip' + (mine ? ' on' : '') + '" data-a="react" data-t="' + esc(a.target) + '" data-v="❤️" style="padding:4px 9px">❤️</button>' : '') + '</div>';
  }).join('') + '</div>';
  return h;
};
F.agoLabel = function (ms) {
  var m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return t('עכשיו'); if (m < 60) return tf('לפני {n} דק׳', { n: m });
  var d = new Date(ms); if (ymd(d) === todayStr()) return pad(d.getHours()) + ':' + pad(d.getMinutes());
  return F.dueLabel(ymd(d));
};

/* ---------- attachments UI ---------- */
F.filesHtml = function (files, editable) {
  files = files || [];
  var h = '<div class="chips" style="margin-top:6px">' + files.map(function (f, i) {
    var img = /^image\//.test(f.mime || '');
    return '<span class="chip" style="display:inline-flex;align-items:center;gap:6px;padding:4px 8px"><a href="https://drive.google.com/file/d/' + esc(f.id) + '/view" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;display:inline-flex;align-items:center;gap:6px">' +
      (img ? '<img src="https://drive.google.com/thumbnail?id=' + esc(f.id) + '&sz=w120" alt="" style="width:34px;height:34px;object-fit:cover;border-radius:8px;border:1.5px solid var(--ink)" onerror="this.replaceWith(document.createTextNode(\'🖼️\'))">' : '📄') +
      '<span style="max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px">' + esc(f.name || t('קובץ')) + '</span></a>' +
      (editable ? '<button type="button" data-a="fileRm" data-i="' + i + '" style="font-weight:800;padding:0 2px">✕</button>' : '') + '</span>';
  }).join('') + (editable ? '<label class="chip" style="cursor:pointer;background:var(--yel);font-weight:800">📎 ' + t('קבלה / תמונה') + '<input type="file" id="fileIn" accept="image/*,application/pdf" multiple style="display:none"></label>' : '') + '</div>';
  return h;
};
F.filesBlock = function (files) { return '<div class="lbl">📎 ' + t('קבצים') + '</div><div id="filesBox">' + F.filesHtml(files, true) + '</div><div class="hint" id="filesHint"></div>'; };
