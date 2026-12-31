/* Fernanda · house: the smart home as a page of its own, in the same shape as the guest guide.
   The words come from the shared sheet of each home, so nothing about a home is in this public file (needs home.js, corner.js, v7.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'ש׳': 'h', 'כמה הדוד היה דלוק': 'Cuánto estuvo prendido el termotanque', 'הדוד היום': 'Termotanque hoy', 'דלוק עכשיו': 'prendido ahora', 'כבוי עכשיו': 'apagado ahora', 'הדוד': 'El termotanque', 'דלוק מאז {t}': 'prendido desde las {t}', '{m} דק׳': '{m} min', '{h} ש׳ {m} דק׳': '{h} h {m} min', '{h} שעות': '{h} h', 'שעה': '1 h',
    'יותר מ־4 שעות ברצף. אולי פספסתי את הכיבוי, כדאי להציץ.': 'Más de 4 horas seguidas. Quizás no vi que se apagó, conviene mirar.', 'הספירה לפי מה שגוגל רואה, החל מ־{d}. אם הדוד התנתק מהרשת, הזמן הזה לא נספר נכון.': 'Se cuenta según lo que ve Google, desde el {d}. Si el termotanque pierde la red, ese tiempo no se cuenta bien.', 'שבוע אחרון': 'Última semana',
    'פספסתי היום כיבוי אחד, אז ייתכן שהזמן האמיתי ארוך יותר.': 'Hoy no vi un apagado, así que el tiempo real puede ser mayor.',
    'מה להגיד': 'Qué decir', 'השלטים': 'Los controles', 'לפי השעה': 'Según la hora', 'טוב לדעת': 'Bueno saber', 'מתחילים ב־Hey Google ואז אומרים אחד מאלה.': 'Empiecen con Hey Google y digan una de estas.', 'לחפש: קפה, לילה, bye…': 'Buscar: café, noche, bye…', 'לא מצאתי.': 'No encontré nada.',
    'לחיצה': 'Un toque', 'כפולה': 'Doble', 'החזקה': 'Mantener', 'המשפטים שהוספנו': 'Frases que agregamos', 'להוסיף משפט': 'Agregar una frase', 'לערוך את המשפטים': 'Editar las frases', 'לטעון מדריך מקובץ': 'Cargar una guía desde un archivo', 'להחליף את המדריך מקובץ': 'Reemplazar la guía desde un archivo',
    'כל האוטומציות, נבדקו מול גוגל הום ב־{d} בשעה {h}': 'Todas las automatizaciones, revisadas con Google Home el {d} a las {h}', 'מקובץ שנטען בעבר, לא מתעדכן לבד': 'De un archivo cargado antes, no se actualiza solo', 'רק מה שבמדריך לאורחים': 'Solo lo que está en la guía para visitas',
    'מהמדריך לאורחים': 'De la guía para visitas', 'השלט בחדר האורחים': 'El control del cuarto de huéspedes', 'רק שלנו': 'Solo nuestro', 'לערוך מה שרק אנחנו רואים': 'Editar lo que solo vemos nosotros', 'להוסיף משהו שרק אנחנו רואים': 'Agregar algo que solo vemos nosotros',
    'הטקסט הזה פרטי: רק מי שבבית הזה רואה אותו, והוא לא מופיע במדריך לאורחים. מה שכתוב במדריך נכנס לעמוד לבד.': 'Este texto es privado: solo lo ve la gente de esta casa y no aparece en la guía para visitas. Lo que dice la guía entra solo a esta página.',
    'כל שורה: מה אומרים = מה קורה. שורה שמתחילה ב־# היא כותרת. אפשר גם ספרדית, אחרי הסימן |': 'Cada línea: qué se dice = qué pasa. Una línea que empieza con # es un título. Para otro idioma, usen el signo |', 'נשמר ✓': 'Guardado ✓', 'לא נשמר. נסו שוב.': 'No se guardó. Prueben de nuevo.', 'לחבר את המדריך לאורחים': 'Conectar la guía para visitas', 'עוד אין כאן כלום. מחברים את המדריך לאורחים פעם אחת, והעמוד מתמלא לבד.': 'Todavía no hay nada. Conecten la guía para visitas una vez y la página se llena sola.',
    'המדריך לאורחים': 'La guía para visitas', 'לפתוח את המדריך לאורחים': 'Abrir la guía para visitas', 'או גם': 'También', 'מה הבית יודע לעשות, ואיך מבקשים': 'Qué sabe hacer la casa y cómo pedirlo'
  });
  var X = F.X, N = X.N, btn = X.btn, LG = function () { return F.lang === 'es' ? 'es' : 'he'; };
  var x = function (v) { return v == null ? '' : typeof v === 'string' ? v : v[LG()] || v.he || v.en || ''; }, T = function (v) { return '<bdi>' + esc(x(v)) + '</bdi>'; };
  var says = function () { var v = F.getSet(X.book(), 'says', []); if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) { v = []; } } return Array.isArray(v) ? v : []; };
  var guide = function () { var u = X.book() ? F.getSet(X.book(), 'guideUrl', '') : ''; return /^https:\/\//.test(u || '') ? u : ''; };

  /* ---------- where the words come from: the text this home keeps for itself (shared, private), then the guest guide, read by itself ---------- */
  var strip = function (v) { return Array.isArray(v) ? { he: plain(v[0]), en: plain(v[1]), es: plain(v[2]) } : plain(v); }, plain = function (s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, ''); };
  var GK = 'fer.gdoc', gd = null, busyG = 0, atG = 0;
  var gdoc = function () { var g = F.guideGot && F.guideGot(); if (!g) return null; if (!gd) { try { gd = JSON.parse(store.get(GK) || 'null'); } catch (e) {} } return gd && gd.u === g.url ? gd : null; };
  F.guidePull = function (force) {
    if (!F.guideAuto || busyG || !force && Date.now() - atG < 6e5) return Promise.resolve(); busyG = 1; atG = Date.now(); var g;
    return F.guideAuto().then(function () { g = F.guideGot(); return F.guideRead(); }).then(function (S_) {
      if (!S_) { atG = 0; return; }
      return F.homeRead().catch(function (e) { console.warn('home', e); return (gdoc() || {}).all || null; }).then(function (all) {
      var sec = function (id) { return S_.filter(function (s) { return s[0] === id; })[0] || [0, 0, 0, 0, []]; }, rows = function (id) { return (sec(id)[4] || []).filter(function (r) { return r && r[1]; }).map(function (r) { return { say: strip(r[0]), what: strip(r[1]) }; }); };
      var v = rows('voice'), n = sec('voice')[5], wall = rows('smart').filter(function (r) { return /switch/i.test(r.say.en || ''); }), o = { u: g.url, say: v, rem: rows('room').filter(function (r) { return /^(on|off)$/i.test(r.say.en || r.say); }), tip: (n ? [{ say: strip(n[0]), what: strip(n[1]) }] : []).concat(wall), all: all };
      var was = JSON.stringify(gdoc()); gd = o; store.set(GK, JSON.stringify(o)); if (was !== JSON.stringify(o) && S.view === 'house') F.render();
      });
    }).catch(function (e) { console.warn('guide', e); }).then(function () { busyG = 0; });
  };
  var ownText = function () { var v = X.book() ? F.getSet(X.book(), 'ownHome', '') : ''; return typeof v === 'string' ? v : ''; };
  var two = function (s) { var p = String(s).split('|'); return p.length > 1 ? { he: p[0].trim(), es: p.slice(1).join('|').trim() } : p[0].trim(); };
  var own = function () {
    var G = [], g = null; ownText().split(/\r?\n/).forEach(function (l) {
      l = l.trim(); if (!l) return; if (l[0] === '#') { G.push(g = { n: two(l.replace(/^#+\s*/, '')), L: [] }); return; } if (!g) G.push(g = { n: t('רק שלנו'), L: [] });
      var i = l.indexOf('='), a = (i < 0 ? '' : l.slice(0, i)).trim(), k = a.split(' / '); g.L.push({ say: i < 0 ? '' : two(k[0]), also: k.slice(1).join(' · '), what: two(i < 0 ? l : l.slice(i + 1)) });
    });
    G.forEach(function (q) { var n = x(q.n); q.k = /שלט|control/i.test(n) ? 'rem' : /שעה|hora/i.test(n) ? 'day' : /טוב לדעת|saber/i.test(n) ? 'tip' : 'say'; }); return G.filter(function (q) { return q.L.length; });
  };
  /* a file that was loaded in the past is used until the home has its own text */
  var filed = function () { var q = gdoc(); return q && q.all || (ownText() ? null : F.house()); };
  F.hasHouse = function () { return !!(ownText() || F.house() || gdoc()); };
  var low = function (v) { return String((v && (v.en || v.he)) || v || '').trim().toLowerCase(); };

  /* ---------- drawings, one for each part ---------- */
  var pal = function () { var w = {}; ['today', 'tasks', 'money', 'shop', 'habits'].forEach(function (k) { w[k] = X.wall(k); }); return w; };
  var art = function (bg, s) { return '<svg class="gart" viewBox="0 0 220 120" aria-hidden="true"><rect width="220" height="120" rx="20" fill="' + bg + '"/><path d="M0 100h220q0 20-20 20H20q-20 0-20-20z" fill="#2B211E" opacity=".12"/>' + s + '</svg>'; };
  var remote = function (a, b, w) { return '<rect x="' + a + '" y="' + b + '" width="44" height="86" rx="13" fill="#FFFBF5"/><path d="M' + (a + 36) + ' ' + (b + 2.6) + 'q8 4 8 10.400v60q0 6.400-8 10.400z" fill="' + w + '" opacity=".55"/><path d="M' + a + ' ' + (b + 43) + 'h44" stroke="#D9CFC0" stroke-width="2"/><text x="' + (a + 18.5) + '" y="' + (b + 27) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#2B211E" font-family="Rubik,sans-serif">On</text><text x="' + (a + 18.5) + '" y="' + (b + 69) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#2B211E" font-family="Rubik,sans-serif">Off</text>'; };
  var speaker = function (a, b) { return '<path d="M' + a + ' ' + (b + 40) + 'q-5-42 28-42t28 42z" fill="#FFFBF5"/><path d="M' + (a + 34) + ' ' + (b - 1) + 'q26 4 22 41h-14q4-28-8-41z" fill="#E6DCCD"/><g><circle cx="' + (a + 18) + '" cy="' + (b + 16) + '" r="3" fill="#5C93D1"/><circle cx="' + (a + 27) + '" cy="' + (b + 16) + '" r="3" fill="#C2413B"/><circle cx="' + (a + 36) + '" cy="' + (b + 16) + '" r="3" fill="#E9B83B"/></g>'; };
  var lamp = function (a, b, h) { return '<path d="M' + (a + 24) + ' ' + (b + 26) + 'v' + h + 'M' + (a + 8) + ' ' + (b + 26 + h) + 'h32" stroke="#5b4335" stroke-width="5" stroke-linecap="round"/><path d="M' + (a + 4) + ' ' + (b + 28) + 'L' + (a - 16) + ' ' + (b + 26 + h) + 'h80l-20-' + (h - 2) + 'z" fill="#FFF3C4" opacity=".55"/><path d="M' + (a + 12) + ' ' + b + 'h24l12 30H' + a + 'z" fill="#E9B83B"/>'; };
  var ARTS = {
    say: function (P) { return speaker(30, 60) + '<path d="M104 18h86q12 0 12 12v28q0 12-12 12h-60l-20 14 4-15q-22 0-22-12V30q0-12 12-12z" fill="' + P.lead + '"/><path d="M112 36h70M112 52h44" stroke="#FFFBF5" stroke-width="6" stroke-linecap="round"/>'; },
    rem: function (P) { return remote(52, 16, P.shop[1]) + remote(122, 16, P.habit[1]); },
    day: function (P) { return '<circle cx="62" cy="50" r="22" fill="#F2CF5B"/><path d="M62 16v-8M62 92v-8M28 50h-8M104 50h-8M38 26l-6-6M86 26l6-6M38 74l-6 6M86 74l6 6" stroke="#F2CF5B" stroke-width="5" stroke-linecap="round"/><path d="M166 24a28 28 0 1 0 24 44 24 24 0 0 1-24-44z" fill="' + P.lead + '"/>'; },
    tip: function () { return '<g transform="translate(74 18) scale(.74)">' + ROOMS.thing.bulb + '</g>'; }
  };

  /* ---------- the water heater: how long it was on today. The count comes from the home's worker, the minutes since then are added here ---------- */
  var mins = function () { var q = S.heater; if (!q) return 0; var m = num(q.today); if (q.on && S.catBox && S._catAt) m += Math.max(0, Math.min(10, Math.floor((Date.now() - S._catAt) / 6e4))); return m; };
  var dur = function (m) { m = Math.round(num(m)); var a = Math.floor(m / 60), b = m % 60; return !a ? tf('{m} דק׳', { m: b }) : !b ? a === 1 ? t('שעה') : tf('{h} שעות', { h: a }) : tf('{h} ש׳ {m} דק׳', { h: a, m: b }); };
  var hmOf = function (iso) { var d = new Date(iso); return isNaN(d) ? '' : pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  var tank = function (on, n) { return '<svg viewBox="0 0 60 72" width="' + Math.round(n * .83) + '" height="' + n + '" aria-hidden="true"><path d="M20 60v9M40 60v9" stroke="#8A7A70" stroke-width="5" stroke-linecap="round"/><rect x="9" y="4" width="42" height="58" rx="17" fill="#E3EDF1"/><path d="M38 4.500a17 17 0 0 1 13 16.500v24a17 17 0 0 1-13 16.500z" fill="#C7D8E0"/><circle cx="28" cy="25" r="8" fill="#FFFBF5"/><path d="M28 25l4-4" stroke="#8C2A33" stroke-width="2.500" stroke-linecap="round"/>' + (on ? '<path d="M28 39c7 6 8 10 5 14a7 7 0 0 1-11-1c-2-4 1-6 2-8 1 2 2 2 2 2s2-3 2-7z" fill="#E8833A"/>' : '<circle cx="28" cy="47" r="4" fill="#B9C8D0"/>') + '</svg>'; };
  X.heatLine = function () { var q = S.heater, m = mins(); return q && { v: '<span class="num">' + Math.floor(m / 60) + ':' + pad(m % 60) + '</span> ' + t('ש׳'), s: t(q.on ? 'דלוק עכשיו' : 'כבוי עכשיו'), pic: tank(q.on, 46), bad: q.unsure && q.on }; };
  X.heatCard = function (mini) { var q = S.heater; if (!q) return ''; return mini('nHeat', t('הדוד היום'), '<span class="heatv">' + esc(dur(mins())) + '</span>', '<span class="s">' + t(q.on ? 'דלוק עכשיו' : 'כבוי עכשיו') + '</span>' + tank(q.on, 46)); };
  F.A.nHeat = function () {
    var q = S.heater, td = todayStr(), D = [], i, mx = 60; if (!q) return; S.form = null; for (i = 0; i < 7; i++) { var d = addDays(td, -i), v = i ? num((q.days || {})[d]) : mins(); mx = Math.max(mx, v); D.push([d, v, i && q.first && d < String(q.first).slice(0, 10)]); }
    F.sheet(X.head(t('הדוד')) + N('<div class="!nx"><div class="heath">' + tank(q.on, 110) + '<b>' + esc(dur(mins())) + '</b><span class="s">' + (q.on ? esc(q.since ? tf('דלוק מאז {t}', { t: hmOf(q.since) }) : t('דלוק עכשיו')) : t('כבוי עכשיו')) + '</span></div>' + (q.unsure ? '<section class="card">' + t(q.on ? 'יותר מ־4 שעות ברצף. אולי פספסתי את הכיבוי, כדאי להציץ.' : 'פספסתי היום כיבוי אחד, אז ייתכן שהזמן האמיתי ארוך יותר.') + '</section>' : '') +
      '<h2>' + t('שבוע אחרון') + '</h2><section class="card list">' + D.map(function (r) { return '<div class="row"><span class="heatd">' + esc(F.dueLabel(r[0])) + '</span><span class="grow heatb"><i style="width:' + Math.round(r[1] / mx * 100) + '%"></i></span><span class="s">' + (r[2] ? '–' : esc(dur(r[1]))) + '</span></div>'; }).join('') + '</section><p class="lab">' + esc(tf('הספירה לפי מה שגוגל רואה, החל מ־{d}. אם הדוד התנתק מהרשת, הזמן הזה לא נספר נכון.', { d: q.first ? X.dname ? X.dname(String(q.first).slice(0, 10)) : String(q.first).slice(0, 10) : '' })) + '</p></div>'));
  };

  /* ---------- the parts ---------- */
  var phrase = function (a) { return '<div>' + (x(a.say) ? '<h3>' + T(a.say) + '</h3>' : '') + (a.also ? '<small>' + t('או גם') + ': ' + T(a.also) + '</small>' : '') + (x(a.what) ? '<p>' + esc(x(a.what)) + '</p>' : '') + '</div>'; };
  var groups = function () {
    var d = filed(), G = own().filter(function (g) { return g.k === 'say'; }).concat((d && d.say || []).map(function (g) { return { n: g.name, L: g.items || [] }; })), S_ = says(), q = gdoc(), have = {};
    G.forEach(function (g) { g.L.forEach(function (a) { [a.say].concat(String(x(a.also) || '').split(' · ')).forEach(function (s) { have[low(s)] = 1; }); }); });
    if (q) { q = q.say.filter(function (a) { return !have[low(a.say)]; }); if (q.length) G.push({ n: t('מהמדריך לאורחים'), L: q }); }
    if (S_.length) G.push({ n: t('המשפטים שהוספנו'), L: S_.map(function (r) { return { say: r[0], what: r[1] }; }) }); return G; };
  var sayList = function (q) {
    q = String(q || '').trim().toLowerCase();
    var h = groups().map(function (g) { var L = g.L.filter(function (a) { return !q || [x(g.n), x(a.say), x(a.also), x(a.what)].join(' ').toLowerCase().indexOf(q) >= 0; }); return L.length ? '<h4>' + T(g.n) + '</h4><div class="grows">' + L.map(phrase).join('') + '</div>' : ''; }).join('');
    return h || '<p>' + t('לא מצאתי.') + '</p>';
  };
  var side = function (n, L) { return '<div class="rside"><b>' + n + '</b>' + (L || []).map(function (a) { return '<p><small>' + t({ p: 'לחיצה', d: 'כפולה', h: 'החזקה' }[a[0]] || '') + '</small>' + T(a[1]) + '</p>'; }).join('') + '</div>'; };
  var parts = function () {
    var d = filed() || {}, q = gdoc() || { rem: [], tip: [] }, O = own(), of = function (k) { return O.filter(function (g) { return g.k === k; }).map(function (g) { return '<h4>' + T(g.n) + '</h4><div class="grows">' + g.L.map(phrase).join('') + '</div>'; }).join(''); }, w = pal(), P = X.P(), R = [], add = function (id, n, bg, a, body) { var old = R.filter(function (r) { return r.id === id; })[0]; if (old) { old.h = old.h.replace(/<\/div><\/section>$/, function (m) { return body + m; }); return; } R.push({ id: id, n: n, h: '<section class="gs" id="g-' + id + '" style="background:' + bg + '">' + art(X.mix(bg, '#2B211E', .93), ARTS[a](P)) + '<div class="gtx"><h2>' + t(n) + '</h2>' + body + '</div></section>' }); };
    if (groups().length) add('say', 'מה להגיד', w.today, 'say', '<p>' + t('מתחילים ב־Hey Google ואז אומרים אחד מאלה.') + '</p><input type="search" class="fld" id="gq" placeholder="' + t('לחפש: קפה, לילה, bye…') + '" aria-label="' + t('לחפש: קפה, לילה, bye…') + '" autocomplete="off"><div id="gl">' + sayList('') + '</div>');
    var r_ = of('rem') || (!(d.remotes || []).length && q.rem.length ? '<h4>' + t('השלט בחדר האורחים') + '</h4><div class="grows">' + q.rem.map(phrase).join('') + '</div>' : ''); if (r_) add('rem', 'השלטים', w.habits, 'rem', r_);
    if ((d.remotes || []).length) add('rem', 'השלטים', w.habits, 'rem', '<div class="grows">' + d.remotes.map(function (r) { return '<div><h3>' + T(r.name) + '</h3><div class="rsides">' + side('On', r.on) + side('Off', r.off) + '</div></div>'; }).join('') + '</div>');
    if (of('day')) add('day', 'לפי השעה', w.tasks, 'day', of('day'));
    if (d.day && d.day.parts) add('day', 'לפי השעה', w.tasks, 'day', '<p>' + T(d.day.title) + '. ' + esc(x(d.day.note)) + '</p><div class="grows">' + d.day.parts.map(function (p) { return '<div><h3>' + T(p.n) + '</h3><small>' + esc(x(p.when)) + '</small><p>' + esc(x(p.what)) + '</p></div>'; }).join('') + '</div>' + (d.day.after ? '<p>' + esc(x(d.day.after)) + '</p>' : ''));
    var tp = of('tip') + (q.tip.length && !(d.notes || []).length ? '<h4>' + t('מהמדריך לאורחים') + '</h4><div class="grows">' + q.tip.map(phrase).join('') + '</div>' : ''); if (tp) add('tip', 'טוב לדעת', w.money, 'tip', tp);
    if ((d.notes || []).length) add('tip', 'טוב לדעת', w.money, 'tip', '<div class="grows">' + d.notes.map(function (n) { return '<div><h3>' + T(n.title) + '</h3>' + n.items.map(function (i) { return '<p>' + esc(x(i)) + '</p>'; }).join('') + '</div>'; }).join('') + '</div>');
    return R;
  };
  F.V2.house = function () {
    if (F.guidePull) F.guidePull();
    var P = X.P(), R = parts(), g = guide(), room = lamp(52, 64, 88) + '<rect x="128" y="146" width="138" height="9" rx="4" fill="#5b4335"/><path d="M140 155v40M254 155v40" stroke="#5b4335" stroke-width="6"/>' + speaker(146, 106) + X.use('plant', 214, 96, 36, 50) + '<g transform="translate(292 70)">' + remote(0, 0, P.shop[1]) + '</g>';
    var h = X.top(t('הבית החכם'), 1) + X.scene('house', room) + '</div><p class="line">' + t('מה הבית יודע לעשות, ואיך מבקשים') + '</p>';
    if (R.length > 1) h += '<div class="chips scroll gnav">' + R.map(function (p) { return btn('nGpart', t(p.n), 'chip', { v: p.id }); }).join('') + '</div>';
    if (S.heater) h += '<button class="card wd heatw" data-a="nHeat">' + tank(S.heater.on, 44) + '<span class="grow"><span class="t">' + t('הדוד היום') + '</span><span class="s">' + t(S.heater.on ? 'דלוק עכשיו' : 'כבוי עכשיו') + '</span></span><b>' + esc(dur(mins())) + '</b></button>';
    if (!R.length) h += '<section class="card" style="margin-top:14px">' + X.empty(t('עוד אין כאן כלום. מחברים את המדריך לאורחים פעם אחת, והעמוד מתמלא לבד.'), 'plant') + '</section>';
    var A_ = (gdoc() || {}).all, at_ = A_ && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(A_.checked || '') ? A_.checked : ''; if (at_) h += '<p class="lab gat">' + esc(tf('כל האוטומציות, נבדקו מול גוגל הום ב־{d} בשעה {h}', { d: +at_.slice(8, 10) + '.' + +at_.slice(5, 7) + '.' + at_.slice(0, 4), h: at_.slice(11, 16) })) + '</p>'; else if (!A_ && !ownText() && (F.house() || gdoc())) h += '<p class="lab gat">' + t(F.house() ? 'מקובץ שנטען בעבר, לא מתעדכן לבד' : 'רק מה שבמדריך לאורחים') + '</p>';
    h += '<div class="gpage">' + R.map(function (p) { return p.h; }).join('') + '</div>';
    if (g) h += '<a class="more" target="_blank" rel="noopener" href="' + esc(g) + '"><span>' + t('המדריך לאורחים') + '</span><b>›</b></a>';
    if (X.book()) h += btn('nGuide', t(F.guideOn() ? 'לערוך את מדריך האורחים' : 'לחבר את המדריך לאורחים'), 'big lite') + btn('nSays', t(says().length ? 'לערוך את המשפטים' : 'להוסיף משפט'), 'link mid');
    if (X.book()) h += btn('nOwn', t(ownText() ? 'לערוך מה שרק אנחנו רואים' : 'להוסיף משהו שרק אנחנו רואים'), 'link mid');
    if (S.shared && !ownText()) h += '<label class="link mid gfile">' + t(F.house() ? 'להחליף את המדריך מקובץ' : 'לטעון מדריך מקובץ') + '<input type="file" id="gfile" accept=".json,application/json"></label>';
    return h;
  };
  /* a file loaded in the past opens as text, so the first save loses nothing */
  var asText = function (d) {
    if (!d) return ''; var B = function (v) { return String(!v || typeof v === 'string' ? v || '' : v.es && v.es !== v.he ? v.he + ' | ' + v.es : v.he).replace(/\s*\n\s*/g, ' '); }, o = [], K = { p: ['לחיצה', 'un toque'], d: ['כפולה', 'doble'], h: ['החזקה', 'mantener'] }, pair = function (v, k) { return v && typeof v === 'object' ? v[k] || v.he : v || ''; };
    (d.say || []).forEach(function (g) { o.push('# ' + B(g.name)); (g.items || []).forEach(function (a) { o.push(pair(a.say, 'he') + (a.also ? ' / ' + pair(a.also, 'he').split(' · ').join(' / ') : '') + ' = ' + B(a.what)); }); o.push(''); });
    (d.remotes || []).forEach(function (r) { o.push('# שלט: ' + pair(r.name, 'he') + ' | Control: ' + pair(r.name, 'es')); ['on', 'off'].forEach(function (k) { (r[k] || []).forEach(function (a) { var c = k === 'on' ? 'On' : 'Off', q = K[a[0]] || [a[0], a[0]]; o.push(c + ', ' + q[0] + ' | ' + c + ', ' + q[1] + ' = ' + B(a[1])); }); }); o.push(''); });
    if (d.day && d.day.parts) { o.push('# לפי השעה | Según la hora'); d.day.parts.forEach(function (q) { o.push(B(q.n) + ' = ' + pair(q.when, 'he') + '. ' + pair(q.what, 'he') + ' | ' + pair(q.when, 'es') + '. ' + pair(q.what, 'es')); }); if (d.day.after) o.push(B(d.day.after)); o.push(''); }
    if ((d.notes || []).length) { o.push('# טוב לדעת | Bueno saber'); d.notes.forEach(function (n) { (n.items || []).forEach(function (i) { o.push(B(i)); }); }); }
    return o.join('\n').trim();
  };
  F.A.nOwn = function () {
    S.form = { kind: 'nOwn' };
    F.sheet(X.head(t('רק שלנו')) + N('<div class="!nx"><p class="lab">' + t('הטקסט הזה פרטי: רק מי שבבית הזה רואה אותו, והוא לא מופיע במדריך לאורחים. מה שכתוב במדריך נכנס לעמוד לבד.') + '</p><textarea class="fld gown" id="gown" dir="auto" rows="14" aria-label="' + t('רק שלנו') + '" placeholder="# ' + t('מה להגיד') + '&#10;Movie time = …">' + esc(ownText() || asText(F.house())) + '</textarea><p class="lab">' + t('כל שורה: מה אומרים = מה קורה. שורה שמתחילה ב־# היא כותרת. אפשר גם ספרדית, אחרי הסימן |') + '</p>' + btn('nOwnSave', t('שמירה'), 'big') + '</div>'));
  };
  F.A.nOwnSave = function (el) { var v = $('gown').value.trim(); el.disabled = true; F.setSet(X.book(), 'ownHome', v).then(function () { F.close(); F.render(); F.toast(t('נשמר ✓')); }).catch(function (e) { el.disabled = false; if (e && e.auth) F.handleErr(e); else F.toast(t('לא נשמר. נסו שוב.')); }); };
  /* opened from the link with the home's own code: connect it and show the page */
  if (F.homeWaits && F.homeWaits()) var hw = setInterval(function () { if (!S.ready || S.syncing || !X.book() || busyG) return; clearInterval(hw); F.guidePull(1).then(function () { if (!F.homeWaits()) F.go('house'); }); }, 700);
  F.A.nHouse = F.A.houseOpen = function () { F.close(); F.go('house'); };
  F.A.nGpart = function (el) { var e = $('g-' + el.getAttribute('data-v')); if (e) e.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
  document.addEventListener('input', function (e) { if (e.target.id === 'gq') { var l = $('gl'); if (l) l.innerHTML = N(sayList(e.target.value)); } });
  document.addEventListener('change', function (e) { if (e.target.id === 'gfile' && e.target.files[0]) { F.importPlanFile(e.target.files[0]); e.target.value = ''; } });
})();
