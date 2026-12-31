/* Fernanda · targets: a monthly target per category with its pace, what is really left, where the money went, a month report;
   the strip of places in the house tab; minus and undo in habits (needs home.js, corner.js, cups.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, { 'הפילטר': 'El filtro' });
  Object.assign(window.ES || {}, {
    'באמת נשאר': 'Queda de verdad', 'הבית': 'Casa', 'הפתק': 'Nota', 'נשאר מהיעד': 'Queda del objetivo', 'חריגה של {a}': 'Te pasaste por {a}', 'הוצאות עד היום': 'Gastado hasta hoy', 'עוד יירדו החודש': 'Todavía se van a debitar', '{n} ב־{d}': '{n} el {d}', 'בערך {a} ליום, ל־{n} ימים': 'Unos {a} por día, por {n} días',
    'לקבוע יעד לחודש': 'Poner un objetivo mensual', 'בקצב טוב': 'Buen ritmo', 'מהר מדי': 'Demasiado rápido', 'חריגה': 'Excedido', '{a} מתחת לקצב': '{a} por debajo del ritmo', '{a} מעל הקצב': '{a} por encima del ritmo', 'הקצב': 'Ritmo', 'מה שהוצאת': 'Lo que gastaste',
    'יעדים לפי קטגוריה': 'Objetivos por categoría', 'נשארו {a} ל־{n} ימים': 'Quedan {a} para {n} días', 'נשארו {a}': 'Quedan {a}', 'בלי יעד': 'Sin objetivo', 'לקבוע יעד': 'Poner objetivo', 'יעד': 'Objetivo', 'סך היעדים: {a} מתוך {b}': 'Suma de objetivos: {a} de {b}', 'כל היעדים': 'Todos los objetivos',
    'לאן הלך הכסף': 'A dónde se fue la plata', '{n} פעמים': '{n} veces', 'פעם אחת': 'Una vez', 'היעד ל{c}': 'Objetivo: {c}', 'היעד לחודש כולו': 'Objetivo del mes', 'כמה לכל היותר בחודש?': '¿Cuánto como máximo por mes?', 'בחודשים הקודמים הוצאת בממוצע {a}': 'En los meses anteriores gastaste en promedio {a}', 'כמו הממוצע: {a}': 'Como el promedio: {a}', 'קצת פחות: {a}': 'Un poco menos: {a}', 'להוריד את היעד': 'Quitar el objetivo', 'חודשים קודמים': 'Meses anteriores', 'לשנות את היעד': 'Cambiar el objetivo',
    'איך עמדתי ביעדים': 'Cómo me fue con los objetivos', 'סיכום חודש, והצעה לחודש הבא': 'Resumen del mes y propuesta para el próximo', 'עמדת ב־{a} מתוך {b} יעדים': 'Cumpliste {a} de {b} objetivos', 'עוד לא נקבעו יעדים.': 'Todavía no hay objetivos.', '{a} מתוך {b}': '{a} de {b}', 'בתוך היעד': 'Dentro del objetivo', 'לעדכן ל־{a}': 'Cambiar a {a}', 'הסיכום של {m} מוכן': 'El resumen de {m} está listo', 'החודש עוד לא נגמר, אז זה המצב עד היום.': 'El mes no terminó: así va hasta hoy.',
    'לא לספור ביעד': 'No contar en el objetivo', 'לספור ביעד': 'Contar en el objetivo', 'לא ביעד': 'fuera del objetivo', 'ההוצאה נשארת ברשימה, אבל לא נספרת ביעד': 'El gasto sigue en la lista, pero no cuenta en el objetivo', 'נספרת ביעד ✓': 'Cuenta en el objetivo ✓', '{c}: חרגת מהיעד ב־{a}': '{c}: te pasaste por {a}', '{c}: הקצב מהיר. נשארו {a} ל־{n} ימים': '{c}: vas rápido. Quedan {a} para {n} días',
    'הגדרות של הכסף': 'Ajustes de dinero', 'יעד לחודש': 'Objetivo mensual', 'יעד משותף לחודש': 'Objetivo compartido', 'החודש מתחיל ב־': 'El mes empieza el', 'אמצעי תשלום': 'Medios de pago', 'יום סגירת חשבון': 'Día de saldar cuentas', 'קטגוריות וחנויות': 'Categorías y tiendas', 'לא נקבע': 'Sin definir',
    'לפי הממוצע של {n} חודשים': 'Según el promedio de {n} meses', 'לפי חודש אחד בלבד. כדאי לעדכן בעוד חודש': 'Según un solo mes. Conviene revisarlo en un mes', 'לפי חודש אחד לא מלא, אז ייתכן שזה נמוך מדי': 'Según un mes incompleto, puede quedar bajo', 'הערכה לפי הימים שעברו החודש. כדאי לעדכן בעוד חודש': 'Estimado con los días de este mes. Conviene revisarlo en un mes', 'עוד אין מספיק הוצאות רשומות כדי להציע': 'Todavía no hay suficientes gastos para proponer', '{a} בחודש': '{a} por mes', 'הצעה לתקציב שלך': 'Propuesta de presupuesto', 'היעדים שלך': 'Tus objetivos', 'אפשר לשנות כל סכום. שדה ריק: בלי יעד.': 'Podés cambiar cualquier monto. Vacío: sin objetivo.', 'למלא הכול לפי ההצעה': 'Completar con la propuesta', 'סך היעדים': 'Suma de objetivos', 'יעד לחודש כולו': 'Objetivo del mes', 'בלי הוצאות לאחרונה': 'Sin gastos recientes', 'להציע לי תקציב לפי מה שכבר רשום': 'Proponerme un presupuesto con lo registrado', 'יעדים והצעות': 'Objetivos y propuestas',
    'להוסיף {n}': 'Sumar {n}',
    'חיות': 'Mascotas', 'אורחים': 'Visitas', 'טיול': 'Viaje', 'בית חכם': 'Google', 'פילטר': 'Filtro', 'הכרטיסים במסך היום': 'Las tarjetas de Hoy', 'להוריד {n}': 'Restar {n}', 'נוסף: {n}': 'Sumado: {n}', 'ירד: {n}': 'Restado: {n}', 'בוטל ✓': 'Deshecho ✓'
  });
  var X = F.X, N = X.N, nis = X.nis, pic = X.pic, btn = X.btn, book = X.book;
  var at = function (el, k) { return el.getAttribute('data-' + k); }, fv = function (n) { var e = document.querySelector('#sheet [name="' + n + '"]'); return e ? String(e.value || '').trim() : ''; };
  var sheet = function (kind, title, body, ok) { S.form = Object.assign({ kind: kind }, S.form && S.form.kind === kind ? S.form : {}); F.sheet(X.head(title, ok) + N('<div class="!nx">' + body + '</div>')); };
  var days = function (a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); };
  var dm = function (d) { return Number(d.slice(8)) + '.' + Number(d.slice(5, 7)); };
  var cname = function (k) { return t(catOf(F.CATS, k)[2]); };
  var tgs = function () { return F.ps('catBudgets', {}) || {}; };

  /* ---------- expenses that stay out of the target ---------- */
  var out = function () { var l = F.ps('noTg', []); return Array.isArray(l) ? l : []; };
  X.noTg = function (e) { return !!e && !!e.id && out().indexOf(e.id) >= 0; };
  var _view = F.viewSheet;
  F.viewSheet = function (o) {
    var k = o.rec && o.rec.kind, r = o.rec && o.rec.r;
    if ((k === 'exp' || k === 'money') && r && r.kind !== 'income') o.acts = (o.acts || []).concat('<button class="btn wh" data-a="nNoTg" data-id="' + esc(r.id) + '">' + t(X.noTg(r) ? 'לספור ביעד' : 'לא לספור ביעד') + '</button>');
    return _view.call(this, o);
  };
  F.A.nNoTg = function (el) {
    var id = at(el, 'id'), l = out(), was = l.indexOf(id) >= 0; l = was ? l.filter(function (x) { return x !== id; }) : l.concat(id).slice(-400);
    F.close(); F.setSet(S.priv, 'noTg', l).catch(F.handleErr); seen = null; F.render(); F.toast(t(was ? 'נספרת ביעד ✓' : 'ההוצאה נשארת ברשימה, אבל לא נספרת ביעד'), 3500);
  };

  /* ---------- the numbers of one month. cat = '' is the whole month ---------- */
  var share = function (d) { if (d._scope === 'priv') return num(d.amount); var s = d.shares || {}; return num(s[F.me()]); };
  /* fixed expenses that will still come in before the month ends */
  var coming = function (key) {
    var rg = F.periodRange(key), td = todayStr(), L = []; if (td > rg[1]) return L;
    F.recDefs().forEach(function (d) {
      if (d.kind === 'income' || !d.start || !(share(d) > 0)) return;
      [monthKey(rg[0]), monthKey(rg[1])].filter(function (m, i, a) { return a.indexOf(m) === i; }).forEach(function (m) {
        var p = m.split('-'), last = new Date(Number(p[0]), Number(p[1]), 0).getDate(), dt = m + '-' + pad(Math.min(num(d.day) || 1, last));
        if (m < d.start || dt <= td || dt < rg[0] || dt > rg[1]) return;
        L.push({ d: dt, n: d.desc || cname(d.category), c: d.category, amt: share(d) * ((F._tgRate || {})[d.currency] || 1) });
        if (d.currency && d.currency !== 'ILS' && !(F._tgRate || {})[d.currency]) F.rate(d.currency).then(function (r) { (F._tgRate = F._tgRate || {})[d.currency] = r; F.render(); }).catch(function () {});
      });
    });
    return L.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
  };
  X.tgSoon = function () { return coming(F.periodOf(todayStr())).reduce(function (s, q) { return s + q.amt; }, 0); };
  var partOf = function (x, cat) { if (!cat) return x.amt; var o = {}; F.catAdd(o, x.r.category, x.amt); return num(o[cat]); };
  var info = X.tgInfo = function (key, cat) {
    var rg = F.periodRange(key), td = todayStr(), n = days(rg[0], rg[1]) + 1, el = Math.max(0, Math.min(n, days(rg[0], td) + 1)), T = cat ? num(tgs()[cat]) : num(F.ps('budget', 0)), day = [], fix = [], i, sp = 0, fx = 0, L = [];
    for (i = 0; i < n; i++) { day.push(0); fix.push(0); }
    F.allItems(key).forEach(function (x) { if (X.off(x.r)) return; var a = partOf(x, cat); if (!(a > 0)) return; var j = days(rg[0], String(x.r.date).slice(0, 10)); if (!(j >= 0 && j < n)) return; L.push(x); day[j] += a; sp += a; if (x.r.recId) { fix[j] += a; fx += a; } });
    var up = coming(key).filter(function (q) { return !cat || F.catIds(q.c).indexOf(cat) >= 0; }), soon = up.reduce(function (s, q) { return s + q.amt; }, 0);
    up.forEach(function (q) { fix[days(rg[0], q.d)] += q.amt; });
    /* the pace: fixed expenses on their own day, the rest spread evenly over the month */
    var free = Math.max(0, T - fx - soon), exp = [], s = 0; for (i = 0; i < n; i++) { s += fix[i]; exp.push(s + free * (i + 1) / n); }
    var now = el ? exp[Math.min(n, el) - 1] : 0, left = T - sp - soon, over = T && sp + soon > T + .5, fast = T && !over && el < n && sp > now + Math.max(T * .05, 10);
    return { T: T, sp: sp, fx: fx, soon: soon, up: up, day: day, exp: exp, now: now, left: left, n: n, el: el, dl: Math.max(0, n - el), st: !T ? '' : over ? 'over' : fast ? 'fast' : 'ok', rg: rg, L: L, cur: td >= rg[0] && td <= rg[1] };
  };
  /* the average of the last months that have expenses in them */
  var past = function (key, cat, n) { var o = [], i, k; for (i = 1; i <= (n || 3); i++) { k = F.shiftMonth(key, -i); var A = F.allItems(k); if (!A.length) continue; o.push({ k: k, a: A.reduce(function (s, x) { return s + (X.off(x.r) ? 0 : partOf(x, cat)); }, 0) }); } return o; };
  /* which months a proposal stands on: up to three whole ones. A first month that began in its middle doesn't count, a current one that is almost over does.
     With no whole month at all: an estimate from the days so far, or nothing in the first week */
  var basis = function () {
    var cur = F.periodOf(todayStr()), P = past(cur, ''), rg = F.periodRange(cur), n = days(rg[0], rg[1]) + 1, el = days(rg[0], todayStr()) + 1, o = P.map(function (p) { return p.k; }), k = o[o.length - 1];
    if (k && !F.allItems(F.shiftMonth(k, -1)).length) { var f = F.allItems(k).filter(function (x) { return !x.r.recId; }).map(function (x) { return String(x.r.date).slice(0, 10); }).sort()[0]; if (!f || days(F.periodRange(k)[0], f) > 7) { o.pop(); if (!o.length && el / n < .9) return { m: [], one: k }; } }
    if (el / n >= .9 && F.allItems(cur).length) o = [cur].concat(o).slice(0, 3);
    return { m: o, est: !o.length && el >= 7 && F.allItems(cur).length ? el / n : 0 };
  };
  var avg = X.tgAvg = function (cat, B) {
    B = B || basis(); if (B.m.length) return B.m.reduce(function (s, k) { return s + F.allItems(k).reduce(function (q, x) { return q + (X.off(x.r) ? 0 : partOf(x, cat)); }, 0); }, 0) / B.m.length;
    if (B.one) return F.allItems(B.one).reduce(function (q, x) { return q + (X.off(x.r) ? 0 : partOf(x, cat)); }, 0);
    if (!B.est) return 0; var I = info(F.periodOf(todayStr()), cat); return I.fx + I.soon + (I.sp - I.fx) / B.est;
  };
  var basisTxt = function (B) { return B.m.length > 1 ? tf('לפי הממוצע של {n} חודשים', { n: B.m.length }) : B.m.length ? t('לפי חודש אחד בלבד. כדאי לעדכן בעוד חודש') : B.one ? t('לפי חודש אחד לא מלא, אז ייתכן שזה נמוך מדי') : B.est ? t('הערכה לפי הימים שעברו החודש. כדאי לעדכן בעוד חודש') : t('עוד אין מספיק הוצאות רשומות כדי להציע') };
  var round = function (a) { var u = a < 300 ? 10 : a < 2000 ? 50 : 100; return Math.max(u, Math.ceil(a / u - .001) * u); };

  /* ---------- drawing ---------- */
  var COL = { ok: '#6E9B52', fast: '#DE8F2E', over: '#C2413B', '': 'var(--pop)' }, INK = { ok: '#47702D', fast: '#935300', over: '#A8302B' }, LAB = { ok: 'בקצב טוב', fast: 'מהר מדי', over: 'חריגה' };
  var tag = function (I) { return I.st ? '<span class="tgt" style="color:' + INK[I.st] + ';background:' + COL[I.st] + '26">' + t(LAB[I.st]) + '</span>' : ''; };
  var bar = function (I) { var p = Math.min(100, I.T ? I.sp / I.T * 100 : 0), q = I.T ? Math.min(100 - p, I.soon / I.T * 100) : 0; return '<span class="tgb"><i style="width:' + p + '%;background:' + COL[I.st] + '"></i>' + (q > 0 ? '<i style="width:' + q + '%;background:' + COL[I.st] + ';opacity:.35"></i>' : '') + (I.cur && I.T && I.el < I.n ? '<u style="inset-inline-start:' + Math.min(99, I.now / I.T * 100) + '%"></u>' : '') + '</span>'; };
  var graph = function (I) {
    var W = 320, H = 116, mx = Math.max(I.T, I.sp + I.soon, I.exp[I.n - 1] || 0, 1) * 1.06, rtl = F.lang !== 'es', x = function (i) { var v = 4 + (W - 8) * i / Math.max(1, I.n); return (rtl ? W - v : v).toFixed(1); }, y = function (v) { return (H - 4 - (H - 14) * v / mx).toFixed(1); };
    var P = 'M' + x(0) + ' ' + y(0), s = 0, i, e = 'M' + x(0) + ' ' + y(0), m = I.cur ? I.el : I.n; for (i = 0; i < m; i++) { s += I.day[i]; P += 'L' + x(i + 1) + ' ' + y(s); } for (i = 0; i < I.n; i++) e += 'L' + x(i + 1) + ' ' + y(I.exp[i]);
    var c = COL[I.st] || 'var(--lead)';
    return '<svg class="tgg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t('מה שהוצאת') + ' ' + nis(I.sp).replace(/<[^>]*>/g, '')) + '">' + (I.T ? '<path d="M4 ' + y(I.T) + 'H' + (W - 4) + '" stroke="var(--muted)" stroke-width="1" opacity=".45"/><path d="' + e + '" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>' : '') +
      '<path d="' + P + 'L' + x(m) + ' ' + y(0) + 'Z" fill="' + c + '" opacity=".14"/><path d="' + P + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + x(m) + '" cy="' + y(s) + '" r="5" fill="' + c + '" stroke="var(--card)" stroke-width="2"/></svg>' +
      '<div class="tgx"><span class="num">' + dm(I.rg[0]) + '</span>' + (I.T ? '<span><i style="background:' + c + '"></i>' + t('מה שהוצאת') + '</span><span><i class="ds"></i>' + t('הקצב') + '</span>' : '') + '<span class="num">' + dm(I.rg[1]) + '</span></div>';
  };
  var leftTxt = function (I) { return !I.T ? '' : I.left < -.5 ? tf('חריגה של {a}', { a: nis(-I.left) }) : I.cur && I.dl > 1 ? tf('נשארו {a} ל־{n} ימים', { a: nis(I.left), n: I.dl }) : tf('נשארו {a}', { a: nis(I.left) }); };
  var pace = function (I) { if (!I.T || !I.cur || I.st === 'over' || I.el >= I.n) return ''; var d = I.now - I.sp; return Math.abs(d) < Math.max(10, I.T * .02) ? '' : tf(d > 0 ? '{a} מתחת לקצב' : '{a} מעל הקצב', { a: nis(Math.abs(d)) }); };

  /* the top card: what is really left */
  X.tgHero = function (key, used, b0, offs, inc) {
    var I = info(key, ''), h = '';
    var prev = F.shiftMonth(F.periodOf(todayStr()), -1); if (I.cur && I.el <= 7 && Object.keys(tgs()).length && F.ps('repSeen', '') !== prev && F.allItems(prev).length) h += '<button class="more m2" data-a="nRep" data-k="' + prev + '"><span>' + esc(tf('הסיכום של {m} מוכן', { m: F.periodLabel(prev) })) + '</span><b>›</b></button>';
    h += '<section class="card hero"><span class="s tgr"><span>' + t(!I.T ? 'הוצאות החודש' : I.left < -.5 ? 'חריגה' : I.cur ? 'באמת נשאר' : 'נשאר מהיעד') + '</span>' + tag(I) + '</span><b class="huge">' + nis(I.T ? Math.abs(I.left) : I.sp) + '</b>';
    if (I.T) h += (I.cur && I.left > 0 && I.dl > 1 ? '<p class="s">' + tf('בערך {a} ליום, ל־{n} ימים', { a: nis(Math.floor(I.left / I.dl)), n: I.dl }) + '</p>' : '') + graph(I);
    else h += '<p class="s"><button class="link" data-a="nTgSet" data-v="" style="min-height:44px">' + t('לקבוע יעד לחודש') + '</button></p>';
    if (I.T || I.soon) h += '<div class="tgl">' + (I.T ? '<button data-a="nTgSet" data-v=""><span>' + t('יעד') + '</span><b>' + nis(I.T) + ' ›</b></button><p><span>' + t('הוצאות עד היום') + '</span><b>' + nis(I.sp) + '</b></p>' : '') + (I.soon ? '<button data-a="nRec"><span>' + t('עוד יירדו החודש') + '<small>' + esc(I.up.slice(0, 3).map(function (q) { return tf('{n} ב־{d}', { n: q.n, d: dm(q.d) }); }).join(', ') + (I.up.length > 3 ? '…' : '')) + '</small></span><b>' + nis(I.soon) + ' ›</b></button>' : '') + '</div>';
    if (inc) h += '<p class="s">' + tf('הכנסות: {a}', { a: nis(inc) }) + '</p>';
    var on = Object.keys(offs); if (on.length) h += '<p class="s">' + tf('לא נכנס לתקציב: {n}', { n: on.map(function (n) { return esc(n) + ', ' + nis(offs[n]); }).join(' · ') }) + '</p>';
    return h + btn('expAny', '+ ' + t('הוצאה'), 'big flat') + '</section>';
  };

  X.tgCats = function (key) {
    var by = {}, B = tgs(); F.allItems(key).forEach(function (x) { if (!X.off(x.r)) F.catAdd(by, x.r.category, x.amt); });
    var A = Object.keys(B).filter(function (k) { return num(B[k]) > 0; }).map(function (k) { return [k, info(key, k)]; }).sort(function (a, b) { return b[1].sp / b[1].T - a[1].sp / a[1].T; }), O = Object.keys(by).filter(function (k) { return by[k] > .004 && !(num(B[k]) > 0); }).sort(function (a, b) { return by[b] - by[a]; }), h = '';
    var tt = A.reduce(function (s, a) { return s + a[1].T; }, 0), m = num(F.ps('budget', 0));
    if (A.length) h += '<h2>' + t('יעדים לפי קטגוריה') + btn('catBudgets', t('יעדים והצעות'), 'link inl') + '</h2><section class="card list tgs">' + A.map(function (a) { var I = a[1]; return '<button class="tgc" data-a="nTg" data-v="' + esc(a[0]) + '">' + X.cpic(a[0], F.CATS, 34) + '<span class="grow"><span class="cl"><b>' + esc(cname(a[0])) + '</b>' + tag(I) + '</span>' + bar(I) + '<span class="cl s"><span>' + leftTxt(I) + '</span><span>' + tf('{a} מתוך {b}', { a: nis(I.sp), b: nis(I.T) }) + '</span></span></span></button>'; }).join('') + (m ? '<p class="s tgsum">' + tf('סך היעדים: {a} מתוך {b}', { a: nis(tt), b: nis(m) }) + '</p>' : '') + '</section>';
    if (O.length) h += '<h2>' + t(A.length ? 'בלי יעד' : 'הוצאות לפי קטגוריה') + (A.length ? '' : btn('catBudgets', t('לקבוע יעד'), 'link inl')) + '</h2><section class="card list">' + O.slice(0, S.nMore ? 40 : 4).map(function (k) { return '<button class="row full" data-a="nTg" data-v="' + esc(k) + '">' + X.cpic(k, F.CATS, 32) + '<span class="grow t">' + esc(cname(k)) + '</span><b>' + nis(by[k]) + '</b><span class="s">›</span></button>'; }).join('') + (O.length > 4 ? btn('nMore', S.nMore ? t('פחות') : tf('עוד {n}', { n: O.length - 4 }), 'addrow') : '') + '</section>';
    if (!A.length && O.length) h = '<div style="margin-top:16px">' + btn('catBudgets', t('להציע לי תקציב לפי מה שכבר רשום'), 'big lite') + '</div>' + h;
    return h;
  };

  /* by shop: the same name with different capitals, spaces or a branch number is one shop */
  var shops = function (L, amt) { var o = {}; L.forEach(function (x) { if (x.inc) return; var n = String(x.r.desc || '').trim(), k = n.toLowerCase().replace(/[\s"'׳״.,-]*\d*$/, '').replace(/\s+/g, ' '); if (!k) return; var q = o[k] = o[k] || { n: n.replace(/\s*\d+$/, '') || n, a: 0, c: 0, r: x.r }; q.a += amt(x); q.c++; }); return Object.keys(o).map(function (k) { return o[k]; }).sort(function (a, b) { return b.a - a.a; }); };
  var shopRows = function (L, n) { var mx = L.length ? L[0].a : 1; return L.slice(0, n).map(function (q) { return '<div class="row">' + X.cpic(F.catIds(q.r.category)[0], F.CATS, 30) + '<span class="grow"><span class="cl"><span class="t">' + esc(q.n) + '</span><b>' + nis(q.a) + '</b></span><span class="bar thin"><i style="width:' + Math.max(3, q.a / mx * 100) + '%"></i></span><span class="s">' + (q.c === 1 ? t('פעם אחת') : tf('{n} פעמים', { n: q.c })) + '</span></span></div>'; }).join(''); };
  X.tgShops = function (all, amt) { var L = shops(all, amt); return L.length > 2 ? '<h2>' + t('לאן הלך הכסף') + '</h2><section class="card list">' + shopRows(L, S.nShops ? 40 : 5) + (L.length > 5 ? btn('nShopsMore', S.nShops ? t('פחות') : tf('עוד {n}', { n: L.length - 5 }), 'addrow') : '') + '</section>' : ''; };
  F.A.nShopsMore = function () { S.nShops = !S.nShops; F.render(); };

  /* one category */
  F.A.nTg = function (el) {
    var k = at(el, 'v'), key = S.allP || F.periodOf(todayStr()), I = info(key, k), P = past(key, k, 5), mx = Math.max.apply(null, P.map(function (p) { return p.a; }).concat([I.T, 1])), L = shops(I.L.map(function (x) { return { r: x.r, amt: partOf(x, k) }; }), function (x) { return x.amt; }), pt = pace(I); S.form = { kind: 'nTg' };
    sheet('nTg', esc(cname(k)), '<section class="card hero"><span class="s tgr"><span>' + (I.T ? leftTxt(I) : t('הוצאות החודש')) + '</span>' + tag(I) + '</span><b class="huge">' + nis(I.sp) + '</b>' + (I.T ? '<p class="s">' + tf('מתוך {a}', { a: nis(I.T) }) + (pt ? ' · ' + pt : '') + '</p>' : '') + graph(I) + btn('nTgSet', t(I.T ? 'לשנות את היעד' : 'לקבוע יעד'), I.T ? 'big lite' : 'big flat', { v: k }) + '</section>' +
      (P.length ? '<h2>' + t('חודשים קודמים') + '</h2><section class="card list">' + P.map(function (p) { return '<div class="row"><span class="grow"><span class="cl"><span class="t">' + esc(F.periodLabel(p.k)) + '</span><b>' + nis(p.a) + '</b></span><span class="bar thin"><i style="width:' + Math.min(100, p.a / mx * 100) + '%' + (I.T ? ';background:' + COL[p.a > I.T ? 'over' : 'ok'] : '') + '"></i></span></span></div>'; }).join('') + '</section>' : '') +
      (L.length > 1 ? '<h2>' + t('לאן הלך הכסף') + '</h2><section class="card list">' + shopRows(L, 6) + '</section>' : '') +
      (I.L.length ? '<h2>' + t('כל ההוצאות') + '</h2><section class="card list">' + I.L.map(function (x) { return X.mrow({ p: x.src === 'priv', r: x.r, mine: x.amt, full: x.full || x.amt }); }).join('') + '</section>' : ''));
  };

  /* choosing a target, with a proposal from what was really spent */
  F.A.nTgSet = function (el) {
    var k = at(el, 'v') || '', T = k ? num(tgs()[k]) : num(F.ps('budget', 0)), BB = basis(), a = avg(k, BB), r = round(a), l = round(a * .9); S.form = { kind: 'nTgSet', k: k };
    sheet('nTgSet', k ? esc(tf('היעד ל{c}', { c: cname(k) })) : t('היעד לחודש כולו'), '<label class="lab" style="display:block">' + t('כמה לכל היותר בחודש?') + '<span class="tgin"><input name="v" class="fld num" inputmode="decimal" autocomplete="off" value="' + (T || '') + '" placeholder="' + (a ? r : '') + '"><b>₪</b></span></label>' + (a ? '<p class="lab">' + tf('{a} בחודש', { a: nis(a) }) + ', ' + basisTxt(BB) + '</p><div class="chips">' + X.chip('nTgPick', 0, tf('כמו הממוצע: {a}', { a: nis(r) }), { v: r }) + (l < r ? X.chip('nTgPick', 0, tf('קצת פחות: {a}', { a: nis(l) }), { v: l }) : '') + '</div>' : '') + (T ? btn('nTgDel', t('להוריד את היעד'), 'big lite') : ''), ['nTgSave', t('שמירה')]);
  };
  F.A.nTgPick = function (el) { var i = document.querySelector('#sheet [name=v]'); if (i) i.value = at(el, 'v'); };
  var saveT = function (k, v) { var p, o; if (k) { o = Object.assign({}, tgs()); if (v > 0) o[k] = v; else delete o[k]; p = F.setSet(S.priv, 'catBudgets', o); } else p = F.setSet(S.priv, 'budget', v > 0 ? v : 0); seen = null; F.run(p, t('נשמר ✓')).catch(function () {}); F.render(); };
  F.A.nTgSave = function () { var k = S.form.k, v = num(fv('v').replace(/[₪,\s]/g, '')); F.close(); saveT(k, v); };
  F.A.nTgDel = function () { var k = S.form.k; F.close(); saveT(k, 0); };
  F.A.budgetSet = function () { F.A.nTgSet({ getAttribute: function () { return ''; } }); };
  /* all the targets in one window, with a proposal for each one and for the whole month. Nothing is saved until "save" */
  F.catBudgetSheet = function () {
    var B = tgs(), BB = basis(), none = !Object.keys(B).some(function (k) { return num(B[k]) > 0; }), m = num(F.ps('budget', 0)), all = avg('', BB), any = 0;
    var R = F.CATS.map(function (c) { var a = avg(c[0], BB); return { k: c[0], a: a, p: a >= 5 ? round(a) : 0, T: num(B[c[0]]) }; }).sort(function (x, y) { return y.a - x.a; });
    var row = function (q) { if (q.p) any = 1; return '<label class="row tga">' + X.cpic(q.k, F.CATS, 32) + '<span class="grow"><span class="t">' + esc(cname(q.k)) + '</span>' + (q.p ? '<span class="s">' + tf('{a} בחודש', { a: nis(q.a) }) + '</span>' : '') + '</span><input class="fld num" inputmode="decimal" autocomplete="off" name="cb_' + esc(q.k) + '" data-p="' + (q.p || '') + '" value="' + (q.T || (none && q.p) || '') + '" placeholder="' + (q.p || '–') + '"></label>'; };
    var used = R.filter(function (q) { return q.p || q.T; }).map(row).join(''), rest = R.filter(function (q) { return !q.p && !q.T; }).map(row).join('');
    S.form = { kind: 'nTgAll', auto: !m };
    sheet('nTgAll', t('יעדים לפי קטגוריה'), '<section class="card tgp"><b>' + t(any ? none ? 'הצעה לתקציב שלך' : 'היעדים שלך' : 'היעדים שלך') + '</b><p class="s">' + basisTxt(BB) + '. ' + t('אפשר לשנות כל סכום. שדה ריק: בלי יעד.') + '</p>' + (any && !none ? '<div class="chips">' + X.chip('nTgFill', 0, t('למלא הכול לפי ההצעה')) + '</div>' : '') + '</section>' +
      (used ? '<section class="card list" style="margin-top:14px">' + used + '</section>' : '') +
      '<section class="card" style="margin-top:14px"><div class="cl"><span>' + t('סך היעדים') + '</span><b id="tgSum"></b></div><label class="row tga" style="padding-bottom:0"><span class="grow"><span class="t">' + t('יעד לחודש כולו') + '</span>' + (all >= 5 ? '<span class="s">' + tf('{a} בחודש', { a: nis(all) }) + '</span>' : '') + '</span><input class="fld num" inputmode="decimal" autocomplete="off" name="all" value="' + (m || '') + '"></label></section>' +
      (rest ? '<h2>' + t('בלי הוצאות לאחרונה') + '</h2><section class="card list">' + rest + '</section>' : ''), ['nTgAllSave', t('שמירה')]);
    tgSum();
  };
  var inp = function () { return [].slice.call(document.querySelectorAll('#sheet [name^=cb_]')); }, val = function (e) { return num(String(e.value).replace(/[₪,\s]/g, '')); };
  var tgSum = function () { var e = document.getElementById('tgSum'), a = document.querySelector('#sheet [name=all]'); if (!e || !a) return; var s = inp().reduce(function (q, i) { return q + Math.max(0, val(i)); }, 0); e.innerHTML = nis(s); if (S.form && S.form.auto) a.value = s || ''; };
  document.addEventListener('input', function (ev) { if (!S.form || S.form.kind !== 'nTgAll') return; if (ev.target.name === 'all') S.form.auto = false; else if (/^cb_/.test(ev.target.name)) tgSum(); });
  F.A.nTgFill = function () { inp().forEach(function (i) { if (i.getAttribute('data-p')) i.value = i.getAttribute('data-p'); }); tgSum(); };
  F.A.nTgAllSave = function () {
    var o = Object.assign({}, tgs()), m = val(document.querySelector('#sheet [name=all]')); inp().forEach(function (i) { var k = i.name.slice(3), v = val(i); if (v > 0) o[k] = v; else delete o[k]; });
    F.close(); seen = null; F.run(Promise.all([F.setSet(S.priv, 'catBudgets', o), F.setSet(S.priv, 'budget', m > 0 ? m : 0)]), t('נשמר ✓')).catch(function () {}); F.render();
  };

  /* ---------- the month report ---------- */
  F.A.nRep = function (el) {
    var cur = F.periodOf(todayStr()), key = el && at(el, 'k') || (info(cur, '').el <= 7 ? F.shiftMonth(cur, -1) : cur), B = tgs(), K = Object.keys(B).filter(function (k) { return num(B[k]) > 0; }), I = info(key, ''), ok = 0; S.form = { kind: 'nRep' };
    var rows = K.map(function (k) { return [k, info(key, k)]; }).sort(function (a, b) { return b[1].sp / b[1].T - a[1].sp / a[1].T; }).map(function (a) {
      var i = a[1], o = i.sp > i.T + .5, n = round(i.sp); if (!o) ok++;
      return '<div class="row">' + X.cpic(a[0], F.CATS, 32) + '<span class="grow"><span class="cl"><b>' + esc(cname(a[0])) + '</b><span style="font-weight:700;color:' + INK[o ? 'over' : 'ok'] + '">' + (o ? '+' + nis(i.sp - i.T) : '✓') + '</span></span><span class="s">' + tf('{a} מתוך {b}', { a: nis(i.sp), b: nis(i.T) }) + '</span></span>' + (o && key < cur && n > num(B[a[0]]) ? btn('nRepUp', tf('לעדכן ל־{a}', { a: nis(n) }), 'pill', { v: a[0], n: n, k: key }) : '') + '</div>'; }).join('');
    sheet('nRep', t('איך עמדתי ביעדים'), '<div class="mnav"><button class="xx" data-a="nRep" data-k="' + F.shiftMonth(key, -1) + '" aria-label="' + t('חודש קודם') + '">‹</button><b>' + esc(F.periodLabel(key)) + '</b><button class="xx" data-a="nRep" data-k="' + F.shiftMonth(key, 1) + '" aria-label="' + t('חודש הבא') + '"' + (key >= cur ? ' disabled' : '') + '>›</button></div>' + (key === cur ? '<p class="lab">' + t('החודש עוד לא נגמר, אז זה המצב עד היום.') + '</p>' : '') +
      '<section class="card hero"><span class="s">' + t('כל ההוצאות') + '</span><b class="huge">' + nis(I.sp) + '</b><p class="s">' + (I.T ? tf('מתוך {a}', { a: nis(I.T) }) : '') + (K.length ? (I.T ? ' · ' : '') + tf('עמדת ב־{a} מתוך {b} יעדים', { a: ok, b: K.length }) : '') + '</p>' + graph(I) + '</section>' + (rows ? '<section class="card list" style="margin-top:14px">' + rows + '</section>' : '<p class="lab">' + t('עוד לא נקבעו יעדים.') + '</p>' + btn('catBudgets', t('לקבוע יעד'), 'big')));
    if (key < cur && F.ps('repSeen', '') < key) { F.setSet(S.priv, 'repSeen', key).catch(function () {}); }
  };
  F.A.nRepUp = function (el) { var o = Object.assign({}, tgs()); o[at(el, 'v')] = Number(at(el, 'n')); F.setSet(S.priv, 'catBudgets', o).catch(F.handleErr); F.toast(t('נשמר ✓')); F.render(); el.remove(); };

  /* everything about money that used to sit in the settings */
  X.moneySet = function (ln) {
    var B = num(F.ps('budget', 0)), sb = S.shared ? num(F.ss('budget', 0)) : 0, two = S.shared && !F.solo();
    return '<h2>' + t('הגדרות של הכסף') + '</h2><section class="card list set2">' + [['budgetSet', 'יעד לחודש', B ? nis(B) : t('לא נקבע')], ['catBudgets', 'יעדים לפי קטגוריה', Object.keys(tgs()).length || t('לא נקבע')], two && ['sbudgetSet', 'יעד משותף לחודש', sb ? nis(sb) : t('לא נקבע')], ['monthStartSet', 'החודש מתחיל ב־', F.mStart()], two && ['settleDay', 'יום סגירת חשבון', num(F.ss('settleDay', 1)) || 1], ['methodsSheet', 'אמצעי תשלום', ''], ['catsManage', 'קטגוריות וחנויות', '']].filter(Boolean).map(function (r) { return '<button class="row full" data-a="' + r[0] + '"><span class="grow t">' + t(r[1]) + '</span><span class="s">' + r[2] + ' ›</span></button>'; }).join('') + '</section>';
  };

  /* ---------- a word when a target gets into trouble, right after it happens ---------- */
  var seen = null, rank = { ok: 0, fast: 1, over: 2 };
  var watch = function () {
    if (!S.ready || !S.priv) return; var key = F.periodOf(todayStr()), B = tgs(), now = {}, say = ''; Object.keys(B).forEach(function (k) { if (!(num(B[k]) > 0)) return; var I = info(key, k); now[k] = I.st; if (I.dl < 2 && I.st === 'fast') return; if (seen && seen[k] && rank[I.st] > rank[seen[k]]) say = I.st === 'over' ? tf('{c}: חרגת מהיעד ב־{a}', { c: cname(k), a: nis(-I.left) }) : tf('{c}: הקצב מהיר. נשארו {a} ל־{n} ימים', { c: cname(k), a: nis(I.left), n: I.dl }); });
    seen = now; if (say) setTimeout(function () { F.toast(say.replace(/<[^>]*>/g, ''), 5000); }, 2300);
  };
  var _r = F.render; F.render = function () { var r = _r.apply(this, arguments); try { watch(); } catch (e) { console.warn(e); } return r; };

  /* ---------- the house tab: one row with everything that belongs to the home ---------- */
  X.petUrgent = function () { var b = S.catBox && S.catBox.box; return F.pets().some(function (p) { return p.vac && X.dnum(p.vac) < 15; }) || !!(b && (b.wasteFull || b.litterLow)); };
  /* what the home itself reports: the box, the filter and the water heater, as small cards instead of buttons */
  X.houseCards = function () {
    var b = X.boxOn(), f = X.filtLeft(), H = X.heatLine && X.heatLine(), L = []; if (!b && !f && !H) return '';
    if (b) L.push(['nBoxGo', t('ארגז החול'), pic('litter', 46), X.boxLine()]);
    L.push(['nFiltGo', t('הפילטר'), AIR.replace('width="36" height="36"', 'width="46" height="46"'), f || { v: t('להגדיר'), s: '' }]);
    if (H) L.push(['nHeat', t('הדוד היום'), H.pic, H]);
    return '<div class="hcards" style="grid-template-columns:repeat(' + L.length + ',minmax(0,1fr))">' + L.map(function (q) { var o = q[3]; return '<button class="' + (o.bad ? 'bad' : '') + '" data-a="' + q[0] + '">' + q[2] + '<span class="s">' + q[1] + '</span><b>' + o.v + '</b><span class="s">' + (o.s || '') + '</span>' + (o.k == null ? '' : '<span class="pbar"><i style="width:' + Math.round(o.k * 100) + '%"></i></span>') + '</button>'; }).join('') + '</div>';
  };
  X.places = function () {
    var pets = F.pets().length, x = F.trip(), L = [pets && ['nPetsGo', 'pets', 'חיות'], ['nGuests', 'home', 'אורחים'], [x ? 'nTripGo' : 'nTripEdit', 'trip', 'טיול'], ['nHouse', 'bulb', 'בית חכם'], S.shared && !F.solo() && ['nNote', 'paste', 'פתק'], !X.houseCards() && ['nFiltGo', 'air', 'פילטר'], ['nLast', 'clean', 'מתי לאחרונה'], ['nWarr', 'receipt', 'אחריות'], ['nDocs', 'file', 'מסמכים']].filter(Boolean);
    var n = L.length, c = n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : n % 5 === 0 ? 5 : 4;   /* full rows, so the edges line up with the cards */
    return '<div class="places" style="--c:' + c + ';--n:' + n + '">' + L.map(function (q) { return '<button data-a="' + q[0] + '"><span>' + (q[1] === 'air' ? AIR : q[1] === 'bulb' ? '<svg viewBox="0 0 100 100" width="36" height="36" aria-hidden="true">' + ROOMS.thing.bulb + '</svg>' : pic(q[1], 36)) + (q[1] === 'pets' && F.pets().some(function (p) { return p.vac && X.dnum(p.vac) < 15; }) ? '<i>!</i>' : '') + '</span>' + t(q[2]) + '</button>'; }).join('') + '</div>';
  };
  var AIR = '<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><rect x="10" y="4" width="20" height="32" rx="5" fill="#fff" stroke="#D9D2C6" stroke-width="1.500"/><circle cx="20" cy="13" r="5" fill="#A9CBEF"/><g fill="#C9C2B6"><rect x="14" y="22" width="12" height="2" rx="1"/><rect x="14" y="26" width="12" height="2" rx="1"/><rect x="14" y="30" width="12" height="2" rx="1"/></g></svg>';
  F.A.nTripGo = function () { F.close(); F.go('trip'); };
  F.A.nFiltGo = function () { var c = X.filtCard(); if (/data-a="nFilt"/.test(c) && /class="more"/.test(c)) return F.A.nFilt(); S.form = { kind: 'nFiltV' }; sheet('nFiltV', t('הפילטר של מטהר האוויר'), c.replace(/^<h2>[^<]*/, '<h2>')); };

  /* ---------- habits: a minus next to every plus, and undo after a tap ---------- */
  var hs = F.habitSheet;
  F.habitSheet = function (h) {
    var r = hs.apply(this, arguments), v = F.hval(h.id);
    [].forEach.call(document.querySelectorAll('#sheet .htile'), function (b) {
      var q = num(b.getAttribute('data-v')), w = document.createElement('div'), m = document.createElement('button'), n = F.isMl(h) ? q + ' ' + t('מ״ל') : F.hnum(h, q); w.className = 'hcell'; b.parentNode.insertBefore(w, b); w.appendChild(b);
      m.className = 'hminus'; m.textContent = '−'; m.setAttribute('data-a', 'hAdd'); m.setAttribute('data-id', h.id); m.setAttribute('data-v', -Math.min(q, v || q)); m.setAttribute('aria-label', tf('להוריד {n}', { n: n })); m.disabled = !(v > 0); var p = document.createElement('button'), s = document.createElement('div'); p.className = 'hplus'; p.textContent = '+'; p.setAttribute('data-a', 'hAdd'); p.setAttribute('data-id', h.id); p.setAttribute('data-v', q); p.setAttribute('aria-label', tf('להוסיף {n}', { n: n })); s.className = 'hstep'; s.appendChild(m); s.appendChild(p); w.appendChild(s);
    });
    return r;
  };
  /* reaching the goal from inside the window: what is behind the party is up to date too */
  var add = F.A.hAdd; F.A.hAdd = function (el) { var h = S.priv.find('habits', at(el, 'id')), r = add.apply(this, arguments); if (h && $('celebrate').innerHTML) F.habitSheet(h); return r; };
  var tap = F.A.habitTap;
  F.A.habitTap = function (el) {
    var h = S.priv.find('habits', at(el, 'id')), a = h && F.hval(h.id), r = tap.apply(this, arguments); if (!h) return r; var b = F.hval(h.id);
    if (b > a && !$('celebrate').innerHTML) F.toast(tf('נוסף: {n}', { n: t(h.name) + ' ' + F.hnum(h, b - a) + ' ' + F.hunit(h) }), 5000, function () { F.setHabitDay(h, todayStr(), Math.max(0, F.hval(h.id) - (b - a))); F.toast(t('בוטל ✓')); });
    return r;
  };
})();
