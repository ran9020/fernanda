/* Fernanda · wid: what the iPhone widget gets, the short script for Scriptable, and a preview drawn by the widget's own code (needs home.js, cups.js, widget.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'פגישות': 'Reuniones', 'מה מוצג בקטן': 'Qué muestra el chico', 'היום שלי': 'Mi día', 'מה מוצג בבינוני ובגדול': 'Qué muestran el mediano y el grande', 'הרגלים, לפי הסדר שלוחצים. בבינוני רואים שניים, בגדול שלושה.': 'Hábitos, en el orden en que los toquen. En el mediano se ven dos, en el grande tres.', 'נשמר לבד. באייפון זה מתעדכן תוך כמה דקות, בלי להעתיק שוב את הסקריפט.': 'Se guarda solo. En el iPhone se actualiza en unos minutos, sin copiar el script de nuevo.',
    'ווידג׳ט לאייפון': 'Widget para iPhone', 'ככה הוא ייראה, עם הנתונים שלך': 'Así se va a ver, con tus datos', 'קטן': 'Chico', 'בינוני': 'Mediano', 'גדול': 'Grande', 'להעתיק את הסקריפט': 'Copiar el script',
    'מתקינים מה־App Store את Scriptable (חינם).': 'Instalá Scriptable del App Store (gratis).', 'כאן מעתיקים את הסקריפט. ב־Scriptable לוחצים + ומדביקים.': 'Copiá el script acá. En Scriptable tocá + y pegalo.', 'במסך הבית מוסיפים ווידג׳ט של Scriptable, לחיצה ארוכה עליו, עריכה, ובוחרים את הסקריפט.': 'En la pantalla de inicio agregá un widget de Scriptable, mantenelo apretado, editar, y elegí el script.',
    'מעתיקים פעם אחת. אחר כך העיצוב מתעדכן לבד.': 'Se copia una sola vez. Después el diseño se actualiza solo.', 'ווידג׳ט ישן צריך להחליף פעם אחת בסקריפט החדש.': 'El widget viejo hay que reemplazarlo una vez con el script nuevo.',
    'רוצה ווידג׳ט אחר? בעריכה שלו, בשדה Parameter, כותבים: היום, קניות, הרגלים, או שם של הרגל.': '¿Querés otro widget? Al editarlo, en Parameter escribí: hoy, compras, hábitos, o el nombre de un hábito.',
    'בווידג׳ט אי אפשר לגרור. לחיצה עליו פותחת את פרננדה בספארי, והוא מתרענן בערך כל רבע שעה, מתי שהאייפון מחליט.': 'En el widget no se puede arrastrar. Al tocarlo se abre Fernanda en Safari, y se actualiza más o menos cada 15 minutos, cuando el iPhone decide.',
    'התצוגה המקדימה לא נטענה': 'No se pudo cargar la vista previa', 'קיצורי דרך': 'Atajos', 'כתובות לקיצורי דרך': 'Enlaces para atajos', 'קודם צריך לחבר את הסקריפט של גוגל.': 'Primero hay que conectar el script de Google.'
  });
  var X = F.X, POT = ['#9ED7E6', '#FBC4A4', '#E9B83B', '#A5C48B'];
  var rgb = function (h) { var m = /^#([0-9a-f]{6})$/i.exec(h || ''); return m ? [0, 2, 4].map(function (i) { return parseInt(m[1].slice(i, i + 2), 16); }) : null; };
  var near = function (h) { var a = rgb(h), b = 0, z = 1e9; if (a) POT.forEach(function (p, i) { var q = rgb(p), s = 0; q.forEach(function (v, j) { s += (v - a[j]) * (v - a[j]); }); if (s < z) { z = s; b = i; } }); return b; };

  /* what each person chose to see on the iPhone: s = the small one, h = habits in order, off = kinds that are hidden */
  var conf0 = function () { return Object.assign({}, S.priv ? F.ps('wid', null) : null); };
  /* the names of the shopping list and of calendar events go only to the private card (full), never to the shared sheet */
  F.widgetMore = function (w, full) {
    try {
      var P = X.P(), td = todayStr(), hide = !!F.ps('hideTitles', false), R = [];
      var C = conf0(), off = C.off || {}, all = {}, seen = {}, shown, was = w.habits.slice(); was.forEach(function (o) { all[o.id] = o; });
      /* a habit that isn't on the home page can be chosen too, but only for the private card */
      if (full) F.habits().forEach(function (h) { if (all[h.id]) return; var v = F.hval(h.id); all[h.id] = { id: h.id, e: h.emoji, n: t(h.name), v: v, g: num(h.goal) || 1, s: F.hpair(h, v) + (F.isMl(h) ? ' ' + F.hunit(h) : '') }; });
      shown = C.h ? C.h.map(function (id) { return all[id]; }).filter(Boolean) : was;
      w.habits = shown.concat(all[C.s] || [], was).filter(function (o) { return seen[o.id] ? 0 : seen[o.id] = 1; });
      w.habits.forEach(function (o) { var h = S.priv.find('habits', o.id); if (!h) return; o.p = F.habCup(h) || 'plant'; if (o.p === 'plant') o.pc = near(h.color); });
      F.todayTasks().forEach(function (x) { if (!x.done) R.push({ t: String(x.kind === 'g' && hide ? '' : x.title).slice(0, 60), at: x.time || '', k: '', o: x.due < td ? '0' : x.time ? '2' + x.time : '3' }); });
      if (F.reminders) F.reminders().forEach(function (r) { if (r.private && !full || !r.time || !F.remToday(r, td) || F.rndOf && F.rndOf(r)) return; F.remTimes(r).filter(function (q) { return q >= nowHM(); }).slice(0, 1).forEach(function (q) { R.push({ t: String(r.title).slice(0, 60), at: q, e: q, k: 'rem', o: '2' + q }); }); });
      if (full && F.calDay && S.cal) F.calDay(td).forEach(function (x) { if (x.kind === 'busy' || X.gone(td, x.time, x.end)) return; R.push({ t: String(hide ? t('פגישה') : x.title).slice(0, 60), at: x.time || '', e: x.end || '', k: 'cal', o: x.time ? '2' + x.time : '1' }); });
      R = R.filter(function (r) { return !off[r.k || 'task']; });
      w.tasks.pick = { s: C.s || '', n: C.h || C.s ? shown.length : null, nl: off.task && off.cal && off.rem ? 1 : 0, ns: off.shop ? 1 : 0 };
      R.sort(function (a, b) { return a.o < b.o ? -1 : a.o > b.o ? 1 : 0; }); R = R.slice(0, 8); R.forEach(function (r) { delete r.o; });
      w.tasks.rows = R; w.tasks.day = td;
      w.tasks.look = { bg: P.bg, card: P.card, ink: P.ink, lead: P.lead, muted: P.muted, wall: X.wall('today'), hab: X.wall('habits'), shop: X.wall('shop'), room: X.has('soda') || X.has('cupr') ? 'a' : X.has('leo') ? 'b' : 'c' };
      if (full) w.tasks.shop = openShop().slice(0, 6).map(function (x) { return String(x.name || '').slice(0, 30); });
    } catch (e) { console.warn(e); }
    return w;
  };
  var openShop = function () { return F.shopOpen ? F.shopOpen() : S.shared ? S.shared.live('shopping').filter(function (x) { return !x.done; }) : []; };

  /* ---------- the short script. It keeps the last downloaded file, so no network is not a problem ---------- */
  F.scriptableCode = function () {
    var site = location.origin + location.pathname.replace(/[^\/]*$/, ''), c = F.widgetConf ? F.widgetConf() : '';
    return ['// Fernanda widget · Scriptable. Private: it holds your own keys',
      'const conf = ' + JSON.stringify({ url: F.workerUrl() + '?k=' + F.widgetKey(), box: c || '', app: site, site: site, es: F.lang === 'es' }) + ';',
      'const fm = FileManager.local(), f = fm.joinPath(fm.documentsDirectory(), "fernanda-widget.js");',
      'try {',
      '  const r = new Request(conf.site + "widget-ios.js?d=" + new Date().toISOString().slice(0, 13)); r.timeoutInterval = 12;',
      '  const s = await r.loadString(); if (r.response.statusCode === 200 && s.indexOf("module.exports") > 0) fm.writeString(f, s);',
      '} catch (e) {}',
      'await importModule(f)(conf);'].join('\n');
  };

  /* ---------- the preview: a small copy of Scriptable's building blocks, drawn as HTML ---------- */
  var mock = function (fam, param, data) {
    var css = function (o) { return Object.keys(o).map(function (k) { return k + ':' + o[k]; }).join(';'); }, col = function (c) { return c ? c.v : 'transparent'; };
    var Color = function (h, a) { var q = rgb(h) || [0, 0, 0]; this.v = 'rgba(' + q.join(',') + ',' + (a == null ? 1 : a) + ')'; };
    var Size = function (w, h) { this.width = w; this.height = h; }, Rect = function (x, y, w, h) { this.x = x; this.y = y; this.width = w; this.height = h; };
    var Stack = function (v) { this.k = []; this.v = v; this.p = [0, 0, 0, 0]; };
    Stack.prototype = {
      layoutHorizontally: function () { this.v = false; }, layoutVertically: function () { this.v = true; }, centerAlignContent: function () { this.c = 1; }, setPadding: function (a, b, c, d) { this.p = [a, b, c, d]; },
      addStack: function () { var s = new Stack(false); this.k.push(s); return s; }, addSpacer: function (n) { this.k.push({ grow: n == null, html: function () { return '<i style="flex:' + (n == null ? '1 1 0' : '0 0 ' + n + 'px') + '"></i>'; } }); },
      addText: function (s) { var o = { rightAlignText: function () { this.r = 1; }, html: function (v) { return '<span dir="auto" style="' + css({ font: o.font, color: col(o.textColor), overflow: 'hidden', 'text-overflow': 'ellipsis', 'white-space': (o.lineLimit || 1) > 1 ? 'normal' : 'nowrap', 'min-width': 0, 'flex-shrink': /^[\d.:]+$/.test(s) ? 0 : 1, 'text-align': o.r ? 'right' : 'start' }) + '">' + esc(s) + '</span>'; } }; this.k.push(o); return o; },
      addImage: function (i) { var o = { html: function () { var z = o.imageSize || i; return i.sf ? '<svg viewBox="0 0 24 24" style="flex:none" width="' + z.width + '" height="' + z.height + '" fill="none" stroke="' + col(o.tintColor) + '" stroke-width="2.400">' + i.sf + '</svg>' : '<img alt="" style="flex:none" src="' + i.src + '" width="' + z.width + '" height="' + z.height + '">'; } }; this.k.push(o); return o; },
      tall: function () { return this.v ? this.k.some(function (x) { return x.grow || x.tall && x.tall(); }) : this.k.some(function (x) { return x.tall && x.tall(); }); },
      html: function (v) { var z = this.size || {}, s = { display: 'flex', 'flex-direction': this.v ? 'column' : 'row', 'align-items': this.v ? 'stretch' : this.c ? 'center' : 'stretch', padding: this.p.join('px ') + 'px', background: col(this.backgroundColor), 'border-radius': (this.cornerRadius || 0) + 'px', 'min-width': 0, 'box-sizing': 'border-box', flex: v && !z.height && this.tall() ? '1 1 0' : z.width || z.height ? 'none' : this.backgroundColor && !v ? '1 1 0' : 'none' }; if (z.width) s.width = z.width + 'px'; if (z.height) s.height = z.height + 'px'; if (this.backgroundImage) s['background-image'] = 'url(' + this.backgroundImage.src + ')', s['background-size'] = 'cover', s['background-position'] = 'center bottom'; var me = this; return '<div style="' + css(s) + '">' + this.k.map(function (x) { return x.html(me.v); }).join('') + '</div>'; }
    };
    var LW = function () { Stack.call(this, true); }; LW.prototype = Stack.prototype;
    var DC = function () { this.o = []; };
    DC.prototype = { drawImageInRect: function (i, r) { this.o.push(function (x) { x.drawImage(i.el, r.x, r.y, r.width, r.height); }); }, setFillColor: function (c) { this.o.push(function (x) { x.fillStyle = c.v; }); }, fillRect: function (r) { this.o.push(function (x) { x.fillRect(r.x, r.y, r.width, r.height); }); }, addPath: function (p) { this.o.push(function (x) { x.beginPath(); p.r.forEach(function (q) { x.roundRect(q[0].x, q[0].y, q[0].width, q[0].height, q[1]); }); }); }, fillPath: function () { this.o.push(function (x) { x.fill(); }); }, getImage: function () { var e = document.createElement('canvas'), x; e.width = Math.max(1, this.size.width * 3); e.height = Math.max(1, this.size.height * 3); x = e.getContext('2d'); x.scale(3, 3); this.o.forEach(function (f) { f(x); }); return { el: e, src: e.toDataURL(), width: this.size.width, height: this.size.height }; } };
    var Pth = function () { this.r = []; }; Pth.prototype.addRoundedRect = function (a, r) { this.r.push([a, r]); };
    var Req = function (u) { this.u = u; }; Req.prototype.loadImage = function () { var n = this.u.split('/').pop().replace('.png', ''), u = (window.WPNG || {})[n] || this.u; return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok({ el: i, src: u, width: i.width, height: i.height, size: { width: i.width, height: i.height } }); }; i.onerror = no; i.src = u; }); };
    var fm = { cacheDirectory: function () { return ''; }, joinPath: function (a, b) { return a + b; }, fileExists: function () { return false; }, createDirectory: function () {} };
    var fnt = function (w) { return function (n) { return w + ' ' + n + 'px/1.25 -apple-system,ui-rounded,Rubik,sans-serif'; }; };
    var sf = { calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2v5M16 2v5"/>', 'bell.fill': '<path d="M5 17V11a7 7 0 0 1 14 0v6l2 2H3z"/><path d="M10 22h4"/>', circle: '<circle cx="12" cy="12" r="9.500"/>' };
    var m = { exports: null };
    return code().then(function (src) {
      new Function('module', 'config', 'args', 'FileManager', 'Request', 'Color', 'Font', 'Size', 'Rect', 'Path', 'DrawContext', 'ListWidget', 'SFSymbol', 'Script', 'Device', src)(m, { widgetFamily: fam }, { widgetParameter: param }, { local: function () { return fm; } }, Req, Color, { boldRoundedSystemFont: fnt(700), mediumRoundedSystemFont: fnt(500) }, Size, Rect, Pth, DC, LW, { named: function (n) { return { image: { sf: sf[n] || sf.circle } }; } }, {}, { screenSize: function () { return { width: 400 }; } });
      return m.exports({ data: data, site: '', app: '', es: F.lang === 'es' });
    }).then(function (w) { w.backgroundColor = w.backgroundColor || new Color('#fff'); w.size = { width: { small: 158, medium: 338, large: 338 }[fam], height: fam === 'large' ? 354 : 158 }; w.cornerRadius = 24; return '<div dir="ltr" class="!wprev">' + w.html(true) + '</div>'; });
  };
  var src = null, code = function () { return src || (src = window.WSRC ? Promise.resolve(window.WSRC) : fetch('widget-ios.js').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })).catch(function (e) { src = null; throw e; }); };
  F.widgetPreview = function (fam, param) { var w = F.widgetCard(); return mock(fam, param || '', Object.assign({ ok: true, shop: openShop().length }, w)); };

  /* ---------- the window ---------- */
  var old = F.widgetSheet;
  var fill = function () {
    [['small', ''], ['small', t('קניות')], ['medium', ''], ['large', '']].forEach(function (q, i) { F.widgetPreview(q[0], q[1]).then(function (h) { var e = $('wp' + i); if (e) e.innerHTML = X.N(h); }).catch(function (e) { console.warn(e); var b = $('wp0'); if (b) b.textContent = t('התצוגה המקדימה לא נטענה'); }); });
  };
  var mine = function () { return F.habits().map(function (h) { return { id: h.id, n: t(h.name) }; }); }, first = function (C) { var L = F.habits(); return (C.h || L.filter(function (h) { return h.fav; }).slice(0, 3).map(function (h) { return h.id; })).filter(function (id) { return L.some(function (h) { return h.id === id; }); }); };
  var small = function (C, H) { return C.s === 'day' || C.s === 'shop' || H.some(function (o) { return o.id === C.s; }) ? C.s : first(C)[0] || 'day'; };
  var choose = function () {
    var C = conf0(), H = mine(), off = C.off || {}, sel = first(C), sm = small(C, H);
    return '<h2>' + t('מה מוצג בקטן') + '</h2><div class="chips wrap">' + H.map(function (o) { return X.chip('nWs', sm === o.id, esc(o.n), { v: o.id }); }).join('') + X.chip('nWs', sm === 'day', t('היום שלי'), { v: 'day' }) + X.chip('nWs', sm === 'shop', t('קניות'), { v: 'shop' }) + '</div>' +
      '<h2>' + t('מה מוצג בבינוני ובגדול') + '</h2><div class="chips wrap">' + [['task', 'משימות'], ['cal', 'פגישות'], ['rem', 'תזכורות'], ['shop', 'קניות']].map(function (q) { return X.chip('nWo', !off[q[0]], t(q[1]), { v: q[0] }); }).join('') + '</div>' +
      (H.length ? '<p class="lab">' + t('הרגלים, לפי הסדר שלוחצים. בבינוני רואים שניים, בגדול שלושה.') + '</p><div class="chips wrap">' + H.map(function (o) { var i = sel.indexOf(o.id); return X.chip('nWh', i >= 0, (i >= 0 ? '<b class="num">' + (i + 1) + '</b> ' : '') + esc(o.n), { v: o.id }); }).join('') + '</div>' : '');
  };
  var saveW = function (C) { F.setSet(S.priv, 'wid', C).then(function () { return F.writeStatus(); }).catch(F.handleErr); var e = $('wch'); if (e) e.innerHTML = X.N(choose()); fill(); };
  F.A.nWs = function (el) { var C = conf0(); C.s = el.getAttribute('data-v'); saveW(C); };
  F.A.nWo = function (el) { var C = conf0(), k = el.getAttribute('data-v'); C.off = Object.assign({}, C.off); if (C.off[k]) delete C.off[k]; else C.off[k] = 1; saveW(C); };
  F.A.nWh = function (el) { var C = conf0(), k = el.getAttribute('data-v'), L = first(C), i = L.indexOf(k); if (i >= 0) L.splice(i, 1); else L.push(k); C.h = L; saveW(C); };
  F.widgetSheet = function () {
    S.form = null; var step = function (n, s) { return '<div class="row"><b class="num wstep">' + n + '</b><span class="grow">' + s + '</span></div>'; }, on = !!F.workerUrl();
    F.sheet(X.head(t('ווידג׳ט לאייפון')) + X.N('<div class="!nx"><p class="lab">' + t('ככה הוא ייראה, עם הנתונים שלך') + '</p><div class="wps"><div id="wp0"></div><div id="wp1"></div><div id="wp2"></div><div id="wp3"></div></div><div id="wch">' + choose() + '</div><p class="lab">' + t('נשמר לבד. באייפון זה מתעדכן תוך כמה דקות, בלי להעתיק שוב את הסקריפט.') + '</p>' +
      '<section class="card list">' + step(1, t('מתקינים מה־App Store את Scriptable (חינם).')) + step(2, t('כאן מעתיקים את הסקריפט. ב־Scriptable לוחצים + ומדביקים.')) + step(3, t('במסך הבית מוסיפים ווידג׳ט של Scriptable, לחיצה ארוכה עליו, עריכה, ובוחרים את הסקריפט.')) + '</section>' +
      (on ? X.btn('copyScriptable', t('להעתיק את הסקריפט'), 'big') : '<p class="lab">' + t('קודם צריך לחבר את הסקריפט של גוגל.') + '</p>') +
      ['מעתיקים פעם אחת. אחר כך העיצוב מתעדכן לבד.', 'ווידג׳ט ישן צריך להחליף פעם אחת בסקריפט החדש.', 'רוצה ווידג׳ט אחר? בעריכה שלו, בשדה Parameter, כותבים: היום, קניות, הרגלים, או שם של הרגל.', 'בווידג׳ט אי אפשר לגרור. לחיצה עליו פותחת את פרננדה בספארי, והוא מתרענן בערך כל רבע שעה, מתי שהאייפון מחליט.'].map(function (s) { return '<p class="lab">' + t(s) + '</p>'; }).join('') +
      X.btn('nShortcuts', t('כתובות לקיצורי דרך'), 'link mid') + '</div>'));
    fill();
  };
  F.A.nShortcuts = function () { old(); };
})();
