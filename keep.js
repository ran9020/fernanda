/* Fernanda · keep: when was the last time, warranties with receipts, papers that expire, subscriptions, the week ahead (needs home.js, corner.js, targets.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'מתי לאחרונה': 'Última vez', 'מתי בפעם האחרונה?': '¿Cuándo fue la última vez?', 'עשיתי': 'Hecho', 'עוד לא סומן': 'Sin marcar', 'לפני {n} ימים': 'Hace {n} días', 'אתמול': 'Ayer', 'בדרך כלל כל {n} ימים': 'En general cada {n} días', 'מה עושים מדי פעם?': '¿Qué hacés cada tanto?', 'לדברים שעושים מדי פעם. בלי תאריך יעד ובלי תזכורות.': 'Para lo que se hace cada tanto. Sin fecha límite ni recordatorios.', 'לנקות את המזגן': 'Limpiar el aire', 'להחליף מצעים': 'Cambiar las sábanas', 'להוריד אבנית': 'Descalcificar', 'לנקות את המקרר': 'Limpiar la heladera', 'הפעמים האחרונות': 'Las últimas veces', 'גם בתאריך אחר': 'En otra fecha', 'להוסיף': 'Agregar', 'למחוק מהרשימה': 'Borrar de la lista', 'סומן להיום ✓': 'Marcado hoy ✓',
    'אחריות': 'Garantías', 'אחריות וקבלות': 'Garantías y recibos', 'מוצר חדש': 'Producto nuevo', 'מה קניתם?': '¿Qué compraron?', 'נקנה ב־': 'Comprado el', 'אחריות לכמה שנים': 'Años de garantía', 'עוד אין כאן מוצרים.': 'Todavía no hay productos.', 'באחריות עד {d}': 'En garantía hasta {d}', 'האחריות נגמרה ב־{d}': 'La garantía venció el {d}', 'חודש לפני שהאחריות נגמרת נפתחת משימה.': 'Un mes antes de que venza se crea una tarea.', 'האחריות על {n} נגמרת ב־{d}': 'La garantía de {n} vence el {d}', 'עם קבלה': 'con recibo', 'בלי קבלה': 'sin recibo', 'הערה': 'Nota',
    'מסמכים': 'Papeles', 'תוקף של מסמכים': 'Vencimiento de papeles', 'מסמך חדש': 'Papel nuevo', 'איזה מסמך?': '¿Qué papel?', 'בתוקף עד': 'Vence el', 'להזכיר לפני': 'Avisar antes', 'שבועיים': 'Dos semanas', 'חודש': 'Un mes', '3 חודשים': '3 meses', '7 חודשים': '7 meses', 'דרכון': 'Pasaporte', 'רישיון נהיגה': 'Licencia de conducir', 'טסט לרכב': 'VTV del auto', 'ביטוח רכב': 'Seguro del auto', 'ביטוח דירה': 'Seguro del hogar', 'עוד אין כאן מסמכים.': 'Todavía no hay papeles.', 'בתוקף עד {d}': 'Vence el {d}', 'פג ב־{d}': 'Venció el {d}', 'לחדש: {n}': 'Renovar: {n}', 'רק השם והתאריך. עדיף לא לכתוב מספרים של מסמכים.': 'Solo el nombre y la fecha. Mejor no anotar números de documentos.', 'בזמן שבחרת נפתחת משימה.': 'En el momento elegido se crea una tarea.',
    'מנויים': 'Suscripciones', 'כמה הם עולים בשנה': 'Cuánto cuestan por año', '{a} בשנה': '{a} por año', '{a} בחודש': '{a} por mes', 'התייקר מ־{a} ל־{b}': 'Subió de {a} a {b}', 'נראה קבוע': 'Parece fijo', 'חוזר כמעט באותו סכום בכל חודש, אבל לא רשום כקבוע': 'Se repite casi igual cada mes, pero no está cargado como fijo', 'עוד אין הוצאות שחוזרות כל חודש.': 'Todavía no hay gastos que se repitan.', 'מחושב לפי החודש האחרון, החלק שלך בלבד.': 'Según el último mes, solo tu parte.',
    'השבוע שלך': 'Tu semana', 'מה מחכה השבוע': 'Lo que viene esta semana', 'אין משימות לשבוע הזה': 'No hay tareas esta semana', 'בקניות': 'Compras', 'נשאר בחודש': 'Queda en el mes', 'הרגלים בשבוע שעבר': 'Hábitos de la semana pasada', '{a} מתוך {b} ימים': '{a} de {b} días', 'סיכום השבוע': 'Resumen semanal', '{n} משימות': '{n} tareas', 'משימה אחת': 'Una tarea', 'כלום': 'Nada'
  });
  var X = F.X, N = X.N, nis = X.nis, pic = X.pic, btn = X.btn, chip = X.chip, book = X.book;
  var at = function (el, k) { return el.getAttribute('data-' + k); }, fv = function (n) { var e = document.querySelector('#sheet [name="' + n + '"]'); return e ? String(e.value || '').trim() : ''; };
  var list = function (b, k) { var v = b ? F.getSet(b, k, []) : []; if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) { v = []; } } return Array.isArray(v) ? v : []; };
  var put = function (b, k, v, msg) { var p = F.run(F.setSet(b, k, v), msg); p.catch(function () {}); F.render(); return p; };
  var sheet = function (kind, title, body, ok) { S.form = Object.assign({ kind: kind }, S.form && S.form.kind === kind ? S.form : {}); F.sheet(X.head(title, ok) + N('<div class="!nx">' + body + '</div>')); };
  var fld = function (n, ph, v, o) { return '<label class="lab" style="display:block">' + ph + '<input class="fld" name="' + n + '" value="' + esc(v == null ? '' : v) + '" autocomplete="off" ' + (o || '') + ' style="margin-top:6px;color:var(--ink)"></label>'; };
  var days = function (a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); };
  var dmy = function (d) { return Number(d.slice(8)) + '.' + Number(d.slice(5, 7)) + '.' + d.slice(2, 4); };
  var addM = function (d, n) { var x = new Date(d + 'T12:00:00'), q = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + n); x.setDate(Math.min(q, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); };
  var ago = function (d) { var n = days(d, todayStr()); return n <= 0 ? t('היום') : n === 1 ? t('אתמול') : tf('לפני {n} ימים', { n: n }); };
  var art = function (n, d) { return pic(X.taskArt(n) || d, 32); };
  var one = function (L, id) { return L.filter(function (x) { return x.id === id; })[0]; };
  var swap = function (L, o) { var had = one(L, o.id); return had ? L.map(function (x) { return x.id === o.id ? o : x; }) : L.concat(o); };

  /* ---------- when was the last time? ---------- */
  var lasts = function () { return list(book(), 'lastDone'); };
  var every = function (x) { var l = x.log || []; return l.length > 2 ? Math.round(days(l[l.length - 1], l[0]) / (l.length - 1)) : 0; };
  F.A.nLast = function () {
    var L = lasts().slice().sort(function (a, b) { return String((a.log || [])[0] || '').localeCompare(String((b.log || [])[0] || '')); }), have = L.map(function (x) { return x.n; }), sug = ['לנקות את המזגן', 'להחליף מצעים', 'להוריד אבנית', 'לנקות את המקרר'].map(t).filter(function (n) { return have.indexOf(n) < 0; });
    sheet('nLast', t('מתי בפעם האחרונה?'), '<p class="lab">' + t('לדברים שעושים מדי פעם. בלי תאריך יעד ובלי תזכורות.') + '</p>' + (L.length ? '<section class="card list">' + L.map(function (x) { var l = (x.log || [])[0], e = every(x); return '<div class="row">' + art(x.n, 'clean') + '<button class="grow" data-a="nLastOne" data-v="' + esc(x.id) + '"><span class="t">' + esc(x.n) + '</span><span class="s">' + (l ? ago(l) : t('עוד לא סומן')) + (e ? ' · ' + tf('בדרך כלל כל {n} ימים', { n: e }) : '') + '</span></button>' + btn('nLastDo', t('עשיתי'), 'pill', { v: x.id }) + '</div>'; }).join('') + '</section>' : '') +
      '<div class="inp" style="margin-top:14px"><input name="n" maxlength="40" placeholder="' + t('מה עושים מדי פעם?') + '" aria-label="' + t('מה עושים מדי פעם?') + '" autocomplete="off"><button data-a="nLastAdd" aria-label="' + t('הוספה') + '">+</button></div>' + (sug.length ? '<div class="chips">' + sug.map(function (n) { return chip('nLastAdd', 0, '+ ' + esc(n), { v: n }); }).join('') + '</div>' : ''));
  };
  F.A.nLastAdd = function (el) { var n = at(el, 'v') || fv('n'); if (!n) return; put(book(), 'lastDone', lasts().concat({ id: uid(), n: n, log: [] })); F.A.nLast(); };
  var stamp = function (id, d) { var L = lasts(), x = one(L, id); if (!x) return; var l = (x.log || []).filter(function (q) { return q !== d; }).concat(d).sort().reverse().slice(0, 12); return put(book(), 'lastDone', swap(L, Object.assign({}, x, { log: l }))); };
  F.A.nLastDo = function (el) { var id = at(el, 'v'), was = one(lasts(), id); stamp(id, todayStr()); F.A.nLast(); F.toast(t('סומן להיום ✓'), 5000, function () { put(book(), 'lastDone', swap(lasts(), was)); F.A.nLast(); }); };
  F.A.nLastOne = function (el) {
    var x = one(lasts(), at(el, 'v')); if (!x) return; S.form = { kind: 'nLastOne', id: x.id };
    sheet('nLastOne', esc(x.n), btn('nLastDo', t('עשיתי'), 'big', { v: x.id }) + '<div class="gd2" style="align-items:end">' + fld('d', t('גם בתאריך אחר'), addDays(todayStr(), -1), 'type="date" max="' + todayStr() + '"') + btn('nLastDate', t('להוסיף'), 'big lite') + '</div>' + ((x.log || []).length ? '<h2>' + t('הפעמים האחרונות') + '</h2><section class="card list">' + x.log.map(function (d) { return '<div class="row"><span class="grow t num">' + dmy(d) + '</span><span class="s">' + ago(d) + '</span><button class="xx" data-a="nLastRm" data-v="' + d + '" aria-label="' + t('מחיקה') + '">✕</button></div>'; }).join('') + '</section>' : '') + btn('nLastDel', t('למחוק מהרשימה'), 'link mid'));
  };
  var again = function (id) { F.A.nLastOne({ getAttribute: function () { return id; } }); };
  F.A.nLastDate = function () { var id = S.form.id, d = fv('d'); if (d && d <= todayStr()) { stamp(id, d); again(id); } };
  F.A.nLastRm = function (el) { var id = S.form.id, L = lasts(), x = one(L, id), d = at(el, 'v'); put(book(), 'lastDone', swap(L, Object.assign({}, x, { log: x.log.filter(function (q) { return q !== d; }) }))); again(id); };
  F.A.nLastDel = function () { var id = S.form.id, x = one(lasts(), id); put(book(), 'lastDone', lasts().filter(function (q) { return q.id !== id; })); F.A.nLast(); F.toast(t('נמחק'), 5000, function () { put(book(), 'lastDone', lasts().concat(x)); F.A.nLast(); }); };

  /* ---------- warranties and papers: a list, a form, and a task when the time comes ---------- */
  var KIND = {
    warr: { t: 'אחריות וקבלות', add: 'מוצר חדש', none: 'עוד אין כאן מוצרים.', hint: 'חודש לפני שהאחריות נגמרת נפתחת משימה.', ic: 'receipt', lead: 30, on: 'באחריות עד {d}', off: 'האחריות נגמרה ב־{d}', task: function (x) { return tf('האחריות על {n} נגמרת ב־{d}', { n: x.n, d: dmy(x.end) }); } },
    docs: { t: 'תוקף של מסמכים', add: 'מסמך חדש', none: 'עוד אין כאן מסמכים.', hint: 'בזמן שבחרת נפתחת משימה.', ic: 'file', lead: 30, on: 'בתוקף עד {d}', off: 'פג ב־{d}', task: function (x) { return tf('לחדש: {n}', { n: x.n }); } }
  };
  var LEAD = [[14, 'שבועיים'], [30, 'חודש'], [90, '3 חודשים'], [210, '7 חודשים']], DOC = [['דרכון', 210], ['רישיון נהיגה', 30], ['טסט לרכב', 30], ['ביטוח רכב', 30], ['ביטוח דירה', 30]];
  /* the ones only I see are kept in my private sheet */
  var both = function (k) { return list(S.shared, k).map(function (x) { return Object.assign({ _b: 1 }, x); }).concat(list(S.priv, k)); };
  var keepList = function (k) {
    var K = KIND[k], td = todayStr(), L = both(k).sort(function (a, b) { return a.end < b.end ? -1 : 1; });
    sheet('nKeep', t(K.t), (L.length ? '<section class="card list">' + L.map(function (x) { var n = days(td, x.end), late = n < 0, soon = !late && n <= (x.lead || K.lead); return '<button class="row full" data-a="nKeepOne" data-k="' + k + '" data-v="' + esc(x.id) + '">' + (k === 'warr' ? art(x.n, 'receipt') : pic(/רכב|auto|רישיון|licencia/i.test(x.n) ? 'ride' : /דרכון|pasaporte/i.test(x.n) ? 'trip' : 'file', 32)) + '<span class="grow"><span class="t">' + esc(x.n) + '</span><span class="s"' + (late || soon ? ' style="color:#A8302B;font-weight:700"' : '') + '>' + tf(late ? K.off : K.on, { d: dmy(x.end) }) + (k === 'warr' ? ' · ' + t((x.files || []).length ? 'עם קבלה' : 'בלי קבלה') : '') + (!x._b && S.shared && !F.solo() ? ' · ' + t('רק אני') : '') + '</span></span><span class="s">›</span></button>'; }).join('') + '</section>' : X.empty(t(K.none))) + btn('nKeepOne', '+ ' + t(K.add), 'big', { k: k, v: '' }) + '<p class="lab">' + t(K.hint) + '</p>');
  };
  F.A.nWarr = function () { keepList('warr'); }; F.A.nDocs = function () { keepList('docs'); };
  F.A.nKeepOne = function (el) {
    var k = at(el, 'k'), x = one(both(k), at(el, 'v')) || { b: todayStr(), y: 1, _b: k === 'warr' ? 1 : 0 }, two = S.shared && !F.solo();
    S.form = { kind: 'nKeepF', k: k, id: x.id || '', files: (x.files || []).slice(), lead: x.lead || KIND[k].lead, sh: S.shared && x._b ? 1 : 0, was: S.shared && x._b ? 1 : 0 };
    var who = two ? '<p class="lab">' + t('מי רואה') + '</p><div class="chips" data-g="sh">' + chip('nKeepC', S.form.sh, t('כולם בבית'), { k: 'sh', v: 1 }) + chip('nKeepC', !S.form.sh, t('רק אני'), { k: 'sh', v: 0 }) + '</div>' : '';
    sheet('nKeepF', x.id ? esc(x.n) : t(KIND[k].add), k === 'warr' ?
      fld('n', t('מה קניתם?'), x.n, 'maxlength="40"') + '<div class="gd2">' + fld('b', t('נקנה ב־'), x.b, 'type="date" max="' + todayStr() + '"') + fld('y', t('אחריות לכמה שנים'), x.y, 'inputmode="decimal"') + '</div>' + '<div class="!oldfiles">' + F.filesBlock(S.form.files).replace(/class="/g, 'class="!') + '</div>' + fld('note', t('הערה'), x.note, 'maxlength="120"') + who + (x.id ? btn('nKeepDel', t('מחיקה'), 'big lite') : '') :
      (x.id ? '' : '<div class="chips" style="margin-top:10px">' + DOC.map(function (d) { return chip('nKeepDoc', 0, t(d[0]), { v: t(d[0]), n: d[1] }); }).join('') + '</div>') + fld('n', t('איזה מסמך?'), x.n, 'maxlength="40"') + fld('end', t('בתוקף עד'), x.end, 'type="date"') + '<p class="lab">' + t('להזכיר לפני') + '</p><div class="chips" data-g="lead">' + LEAD.map(function (l) { return chip('nKeepC', S.form.lead === l[0], t(l[1]), { k: 'lead', v: l[0] }); }).join('') + '</div>' + who + '<p class="lab">' + t('רק השם והתאריך. עדיף לא לכתוב מספרים של מסמכים.') + '</p>' + (x.id ? btn('nKeepDel', t('מחיקה'), 'big lite') : ''), ['nKeepSave', t('שמירה')]);
  };
  var mark = function (k, v) { S.form[k] = Number(v); [].forEach.call(document.querySelectorAll('#sheet [data-a=nKeepC][data-k=' + k + ']'), function (b) { var on = at(b, 'v') === String(v); b.classList.toggle('n-on', on); b.setAttribute('aria-pressed', on); }); };
  F.A.nKeepC = function (el) { mark(at(el, 'k'), at(el, 'v')); };
  F.A.nKeepDoc = function (el) { var i = document.querySelector('#sheet [name=n]'); if (i) i.value = at(el, 'v'); mark('lead', at(el, 'n')); };
  F.A.nKeepSave = function () {
    var f = S.form, k = f.k, o = { id: f.id || uid(), n: fv('n') }; if (!o.n) { F.toast(t(k === 'warr' ? 'מה קניתם?' : 'איזה מסמך?')); return; }
    if (k === 'warr') { o.b = fv('b') || todayStr(); o.y = num(fv('y')) || 1; o.end = addM(o.b, Math.round(o.y * 12)); o.note = fv('note'); o.files = f.files || []; } else { o.end = fv('end'); o.lead = f.lead; if (!o.end) { F.toast(t('צריך תאריך')); return; } }
    var to = f.sh && S.shared ? S.shared : S.priv, from = f.was ? S.shared : S.priv; F.close();
    if (f.id && from !== to) put(from, k, list(from, k).filter(function (x) { return x.id !== f.id; }));
    if (f.sh && o.files && o.files.length) F.shareFiles(o.files, F.others().map(function (m) { return m.email; }));
    put(to, k, swap(list(to, k), o), t('נשמר ✓')).then(check); keepList(k);
  };
  F.A.nKeepDel = function () { var f = S.form, b = f.was ? S.shared : S.priv, L = list(b, f.k); put(b, f.k, L.filter(function (x) { return x.id !== f.id; })); keepList(f.k); F.toast(t('נמחק'), 5000, function () { put(b, f.k, L); keepList(f.k); }); };
  /* one task per item and date. A private item gets a task of my own */
  var check = function () {
    var td = todayStr(); ['warr', 'docs'].forEach(function (k) { [[S.shared, 1], [S.priv, 0]].forEach(function (b) {
      var made = list(b[0], k + 'T'), add = []; list(b[0], k).forEach(function (x) { var key = x.id + '_' + x.end; if (!x.end || x.end < td || made.indexOf(key) >= 0 || td < addDays(x.end, -(x.lead || KIND[k].lead))) return; add.push(key); (b[1] ? X.newTask(KIND[k].task(x), { id: k + '_' + key, due: td, note: x.note || '' }) : F.tasksApi.add({ title: KIND[k].task(x), notes: '', due: td }).then(function (g) { S.gtasks.push(g); })).then(function () { F.render(); }).catch(function () {}); });
      if (add.length) F.setSet(b[0], k + 'T', made.concat(add).slice(-200)).catch(function () {});
    }); });
  };
  var _after = F.afterSync; F.afterSync = function () { var r = _after ? _after.apply(this, arguments) : null; try { check(); } catch (e) { console.warn(e); } return r; };

  /* ---------- subscriptions: everything that comes back every month, per year ---------- */
  var NOT = /rent|bills/, DAILY = /super|food|delivery|transport|clothes|gifts|travel|home/;   /* rent and bills have their own list; daily shopping is not a subscription */
  var subs = X.subs = function () {
    var cur = F.periodOf(todayStr()), G = {}, have = {}, i, o = [];
    for (i = 0; i < 7; i++) F.allItems(F.shiftMonth(cur, -i)).forEach(function (x) { var n = String(x.r.desc || '').trim(), k = x.r.recId ? 'r:' + x.r.recId : 'n:' + n.toLowerCase().replace(/[\s.-]*\d*$/, ''); if (!n && !x.r.recId) return; (G[k] = G[k] || []).push({ d: String(x.r.date).slice(0, 10), a: x.amt, n: n, c: x.r.category }); });
    F.recDefs().forEach(function (d) { if (d.kind === 'income') return; have[String(d.desc || '').toLowerCase()] = 1; if (NOT.test(d.category || '')) return; var a = d._scope === 'priv' ? num(d.amount) : num((d.shares || {})[F.me()]), g = (G['r:' + d.id] || []).sort(function (p, q) { return p.d < q.d ? 1 : -1; }); if (!(a > 0)) return; if (g[0]) a = g[0].a; o.push({ n: d.desc || t(catOf(F.CATS, d.category)[2]), c: d.category, a: a, was: g[1] && g[0].a > g[1].a * 1.01 ? g[1].a : 0, id: d.id, s: d._scope }); });
    Object.keys(G).forEach(function (k) {
      if (k.charAt(0) !== 'n') return; var g = G[k].sort(function (p, q) { return p.d < q.d ? 1 : -1; }), m = {}, ok; if (g.length < 3 || NOT.test(g[0].c || '') || DAILY.test(g[0].c || '') || have[g[0].n.toLowerCase()]) return;
      g.forEach(function (x) { m[x.d.slice(0, 7)] = (m[x.d.slice(0, 7)] || 0) + 1; }); ok = Object.keys(m).length === g.length && days(g[0].d, todayStr()) < 40; var up = 0; for (i = 1; ok && i < g.length; i++) { var q = days(g[i].d, g[i - 1].d), df = Math.abs(g[i].a - g[i - 1].a) / g[i].a; if (df > .01) up++; if (q < 24 || q > 38 || df > .4 || up > 1) ok = false; }
      if (ok) o.push({ n: g[0].n, c: g[0].c, a: g[0].a, was: g[0].a > g[1].a * 1.01 ? g[1].a : 0, auto: 1 });
    });
    return o.sort(function (a, b) { return b.a - a.a; });
  };
  F.A.nSubs = function () {
    var L = subs(), s = L.reduce(function (q, x) { return q + x.a; }, 0), row = function (x) { return '<' + (x.auto ? 'div' : 'button') + ' class="row full"' + (x.auto ? '' : ' data-a="recEdit" data-s="' + x.s + '" data-id="' + esc(x.id) + '"') + '>' + X.cpic(F.catIds(x.c)[0], F.CATS, 32) + '<span class="grow"><span class="t">' + esc(x.n) + '</span><span class="s">' + tf('{a} בחודש', { a: nis(x.a) }) + (x.was ? '</span><span class="s" style="color:#935300;font-weight:700">' + tf('התייקר מ־{a} ל־{b}', { a: nis(x.was), b: nis(x.a) }) : '') + '</span></span><b>' + nis(x.a * 12) + '</b></' + (x.auto ? 'div' : 'button') + '>'; }, R = L.filter(function (x) { return !x.auto; }), A = L.filter(function (x) { return x.auto; }); S.form = { kind: 'nSubs' };
    sheet('nSubs', t('מנויים'), L.length ? '<section class="card hero"><span class="s">' + t('כמה הם עולים בשנה') + '</span><b class="huge">' + nis(s * 12) + '</b><p class="s">' + tf('{a} בחודש', { a: nis(s) }) + '</p></section>' + (R.length ? '<section class="card list" style="margin-top:14px">' + R.map(row).join('') + '</section>' : '') + (A.length ? '<h2>' + t('נראה קבוע') + '</h2><p class="lab">' + t('חוזר כמעט באותו סכום בכל חודש, אבל לא רשום כקבוע') + '</p><section class="card list">' + A.map(row).join('') + '</section>' : '') + '<p class="lab">' + t('מחושב לפי החודש האחרון, החלק שלך בלבד.') + '</p>' : X.empty(t('עוד אין הוצאות שחוזרות כל חודש.')));
  };

  /* ---------- the week ahead ---------- */
  F.A.nWeek = function () {
    var td = todayStr(), end = addDays(td, 6), T = F.allTasks().filter(function (x) { return !x.done && x.due && x.due <= end && F.isMine(x); }).sort(F.taskSort), C = [], i, d, I = X.tgInfo(F.periodOf(td), ''), sh = S.shared ? F.shopItems().filter(function (s) { return !s.done; }) : [], H = F.habits(); S.form = { kind: 'nWeek' };
    for (i = 0; i < 7; i++) { d = addDays(td, i); if (F.calDay && S.cal) F.calDay(d).forEach(function (x) { if (x.kind !== 'busy') C.push([d, x]); }); }
    F.setSet(S.priv, 'weekSeen', td).catch(function () {});
    sheet('nWeek', t('השבוע שלך'), '<h2>' + t('מה מחכה השבוע') + '</h2><section class="card list">' + (T.map(function (x) { return X.trow(x, 1); }).join('') + C.map(function (c) { return '<div class="row">' + pic('meet', 30) + '<span class="grow"><span class="t">' + esc(c[1].title) + '</span><span class="s">' + esc(F.dueLabel(c[0])) + '</span></span><b class="tm num">' + esc(c[1].time || '') + '</b></div>'; }).join('') || '<div class="empty"><p>' + t('אין משימות לשבוע הזה') + '</p></div>') + '</section>' +
      '<section class="card list" style="margin-top:14px">' + '<button class="row full" data-a="nGo" data-v="money">' + pic('bills', 32) + '<span class="grow t">' + t(I.T ? 'נשאר בחודש' : 'הוצאות החודש') + '</span><b>' + nis(I.T ? I.left : I.sp) + ' ›</b></button>' + (S.shared ? '<button class="row full" data-a="nGo" data-v="shop">' + pic('shop', 32) + '<span class="grow"><span class="t">' + t('בקניות') + '</span><span class="s">' + (sh.length ? esc(sh.slice(0, 4).map(function (s) { return s.name; }).join(', ')) + (sh.length > 4 ? '…' : '') : t('הכול יש')) + '</span></span><span class="s">›</span></button>' : '') + '</section>' +
      (H.length ? '<h2>' + t('הרגלים בשבוע שעבר') + '</h2><section class="card list">' + H.map(function (h) { var n = 0; for (i = 1; i <= 7; i++) if (F.hval(h.id, addDays(td, -i)) >= (num(h.goal) || 1)) n++; return '<div class="row"><svg viewBox="0 -8 60 106" width="26" height="46" aria-hidden="true">' + F.habPic(h, n / 7) + '</svg><span class="grow t">' + esc(t(h.name)) + '</span><span class="s">' + tf('{a} מתוך {b} ימים', { a: n, b: 7 }) + '</span></div>'; }).join('') + '</section>' : ''));
  };
  /* on Sunday it waits at the top of today, until it was opened */
  X.weekCard = function () { return new Date().getDay() === 0 && F.ps('weekSeen', '') !== todayStr() ? '<button class="nt" data-a="nWeek"><span class="grow"><span class="s">' + t('השבוע שלך') + '</span><span class="t">' + t('מה מחכה השבוע') + '</span></span>' + pic('star', 34) + '</button>' : ''; };
  X.CARD.week = ['סיכום השבוע', 1, 0, function () { var n = F.allTasks().filter(function (x) { return !x.done && x.due && x.due <= addDays(todayStr(), 6) && F.isMine(x); }).length; return '<button class="card mini" data-a="nWeek"><span class="s">' + t('השבוע שלך') + '</span><b>' + (n === 1 ? t('משימה אחת') : n ? tf('{n} משימות', { n: n }) : t('כלום')) + '</b>' + pic('star', 44) + '</button>'; }];
})();
