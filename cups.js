/* Fernanda · cups: the cups and bottles of the home as buttons in a habit, and a calmer habit sheet (needs home.js, forms.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, { 'ציור': 'Dibujo', 'לבחור מהבית': 'De casa', 'כוס ירוקה': 'Taza verde', 'כוס זכוכית': 'Vaso de vidrio', 'בקבוק ירוק': 'Botella verde', 'בקבוק צהוב': 'Botella amarilla', 'כוס קפה': 'Taza de café', 'ספל מנומר': 'Taza leopardo', 'האימוג׳י': 'El emoji', 'מלא!': '¡Lleno!', 'עציץ': 'Planta', 'מה מתמלא': 'Qué se llena', 'גוררים כדי לשנות': 'Arrastrá para cambiar', 'כמה היום': 'Cuánto hoy', 'עודכן: {n}': 'Actualizado: {n}',
    'כמה נשאר בבקבוק?': '¿Cuánto queda en la botella?', 'מורידים את הקו עד לגובה המים שרואים מלמעלה.': 'Bajá la línea hasta donde ves el agua desde arriba.', 'מלא': 'Llena', 'כמעט מלא': 'Casi llena', 'שלושה רבעים': 'Tres cuartos', 'קצת יותר מחצי': 'Un poco más de la mitad', 'חצי': 'La mitad', 'קצת פחות מחצי': 'Un poco menos de la mitad', 'רבע': 'Un cuarto', 'כמעט ריק': 'Casi vacía', 'ריק': 'Vacía', 'מילאתי את הבקבוק': 'Llené la botella', 'שתית {n}': 'Tomaste {n}', 'תוקן': 'Corregido', 'הבקבוק התמלא, בלי לשנות כמה שתית': 'Botella recargada, sin cambiar lo que tomaste' });
  var X = F.X, box = $('sheet'); if (!X || !box) return;

  /* the everyday glass: smooth rim, arched facets, thick base */
  var GLASS = '<path d="M11 12L20 124q1 8 9 8h42q8 0 9-8l9-112z" fill="#E3F0F5"/><path d="M14.500 52L20 124q1 8 9 8h42q8 0 9-8l5.500-72q-35 9-71 0z" fill="#A9D3E6"/>' +
    '<path d="M15.500 66q7-16 15.500 0l4 54H21zM33 66q8.500-16 16 0v54H37zM51 66q7.500-16 16 0l-4 54H51zM69 66q8.500-16 15.500 0l-5.500 54H65z" fill="#C9E5F0"/>' +
    '<path d="M20 122h60l-.500 4q-1 8-8.500 8H29q-7.500 0-8.500-8z" fill="#86B7CE"/><ellipse cx="50" cy="12" rx="39" ry="7" fill="#F6FBFD" stroke="#8FBACD" stroke-width="3"/><path d="M11 13L20 124q1 9 9 9h42q8 0 9-9l9-111" fill="none" stroke="#8FBACD" stroke-width="3" stroke-linejoin="round"/><path d="M20 26l1.500 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
  /* key: width and height of the drawing, name, usual amount */
  var CUP = { cupr: [100, 98, 'כוס ירוקה', 180], tumb: [100, 137, 'כוס זכוכית', 300], botr: [56, 160, 'בקבוק ירוק', 745], botm: [56, 160, 'בקבוק צהוב', 500], lmug: [90, 96, 'ספל מנומר', 250], coffee: [40, 40, 'כוס קפה', 180] };
  var draw = function (k, h) {
    if (k === 'coffee') return X.pic('coffee', h);
    var c = CUP[k]; if (!c) return ''; var w = Math.round(h * c[0] / c[1]);
    if (k === 'tumb') return '<svg viewBox="0 0 100 137" width="' + w + '" height="' + h + '" aria-hidden="true">' + GLASS + '</svg>';
    return '<svg viewBox="0 0 ' + c[0] + ' ' + c[1] + '" width="' + w + '" height="' + h + '" aria-hidden="true"><use href="#' + k + '" width="' + c[0] + '" height="' + c[1] + '"/></svg>';
  };
  /* this home's own cups and bottles, then the ones that suit anyone */
  var mine = function () { return X.has('soda') || X.has('cupr'); };
  var keys = function () { return (mine() ? ['cupr', 'tumb', 'botr', 'botm'] : X.has('leo') ? ['lmug', 'tumb', 'coffee'] : ['tumb', 'coffee']); };
  /* a chosen drawing wins; without one, the name decides; '-' keeps the emoji */
  var pick = function (q) {
    if (!q || q.p === '-') return ''; if (q.p && CUP[q.p]) return q.p;
    var n = String(q.n || '').toLowerCase(), v = num(q.v), own = mine();
    if (/קפה|ספל|תה(\s|$)|café|coffee|taza|mug/.test(n)) return own ? 'cupr' : X.has('leo') ? 'lmug' : 'coffee';
    if (/בקבוק|botella|bottle|סודה/.test(n)) return own ? (/צהוב|amarill/.test(n) || v === 500 ? 'botm' : 'botr') : '';
    if (/כוס|vaso|glass/.test(n)) return 'tumb';
    return '';
  };
  F.cupPic = function (q, h) { var k = pick(q); return k ? draw(k, h) : ''; };

  var wet = function (h) { return F.isMl(h) || /כוס|ליטר|vaso|litro/i.test(h.unit || ''); };

  /* ---------- a drink habit fills its own cup or bottle; everything else stays a plant ---------- */
  var look = function (h) { return (F.getSet(S.priv, 'habArt', {}) || {})[h.id] || ''; };
  F.habCup = function (h) {
    if (!h || !wet(h)) return ''; var k = look(h); if (k === 'plant') return ''; if (CUP[k]) return k;
    return (h.quick || []).map(pick).filter(Boolean)[0] || '';
  };
  var pic0 = F.habPic, nid = 0;
  F.habPic = function (h, k) {
    var c = F.habCup(h); return c ? paint(c, k) : pic0.apply(this, arguments);
  };
  var paint = function (c, k) {
    var C = CUP[c];
    k = Math.max(0, Math.min(1, k || 0)); var s = Math.min(58 / C[0], 102 / C[1]), w = C[0] * s, H = C[1] * s, x = 30 - w / 2, y = 97 - H, id = 'cf' + (++nid), lv = 97 - H * k;
    var d = c === 'coffee' ? '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" viewBox="0 0 40 40">' + IC.coffee + '</svg>' : c === 'tumb' ? '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" viewBox="0 0 100 137">' + GLASS + '</svg>' : '<use href="#' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '"/>';
    return '<ellipse cx="30" cy="96.500" rx="' + (w * .5).toFixed(1) + '" ry="2.500" fill="#2B211E" opacity=".12"/><g opacity=".26">' + d + '</g>' + (k > 0 ? '<clipPath id="' + id + '"><rect x="-10" y="' + lv.toFixed(1) + '" width="80" height="120"/></clipPath><g clip-path="url(#' + id + ')">' + d + '</g>' + (k < 1 ? '<path d="M' + (x + 1).toFixed(1) + ' ' + lv.toFixed(1) + 'h' + (w - 2).toFixed(1) + '" stroke="#5FA9CC" stroke-width="1.600" stroke-linecap="round"/>' : '') : '');
  };

  /* ---------- dragging: up and down on the drawing, along the bar, or with the arrow keys. It starts from where it is, so a touch by mistake changes nothing ---------- */
  var stepOf = function (h) { return F.isMl(h) ? 50 : (num(h.goal) || 1) >= 1000 ? 100 : /ליטר|liter|litro|ל׳/i.test(h.unit || '') ? .05 : num(h.step) > 0 && num(h.step) < 1 ? num(h.step) : 1; };
  var slide = function (h, d) {
    var g = num(h.goal) || 1, v0 = F.hval(h.id), v = v0, mx = Math.max(g, v0), dr = d.querySelector('.hdrag'), sl = d.querySelector('.hslide'), svg = dr.querySelector('svg'), knob = dr.querySelector('.hknob'), c = CUP[F.habCup(h)];
    var st = stepOf(h), H = c ? c[1] * Math.min(58 / c[0], 102 / c[1]) : 0, rtl = F.lang !== 'es', px = 163 / 106;
    var show = function () {
      var k = v / g, p = Math.min(1, v / mx) * 100; svg.innerHTML = F.habPic(h, k); knob.style.display = c ? '' : 'none'; knob.style.top = ((105 - H * Math.min(1, k)) * px).toFixed(1) + 'px';
      sl.querySelector('.hbar i').style.width = p + '%'; sl.querySelector('.hthumb').style[rtl ? 'right' : 'left'] = p + '%'; d.querySelector('.hv').textContent = F.hnum(h, v);
      var s = d.querySelector('.hstat'); if (s && v !== v0) s.textContent = v >= g ? t('הגעת ליעד היום') : tf('עוד {n} {u} ליעד', { n: F.hnum(h, g - v), u: F.hunit(h) });
      sl.setAttribute('aria-valuemin', 0); sl.setAttribute('aria-valuemax', F.hnum(h, mx)); sl.setAttribute('aria-valuenow', F.hnum(h, v)); sl.setAttribute('aria-valuetext', F.hnum(h, v) + ' ' + F.hunit(h));
    };
    var save = function () {
      if (v === v0) return show(); var a = v0, b = v, sh = box.querySelector('.sheet'), y = sh ? sh.scrollTop : 0, foc = document.activeElement === sl; if (S._lastAdd) delete S._lastAdd[h.id]; F.setHabitDay(h, todayStr(), b);
      var won = !!$('celebrate').innerHTML; F.habitSheet(h); sh = box.querySelector('.sheet'); if (sh) sh.scrollTop = y; if (foc) { var n = box.querySelector('.hslide'); if (n) n.focus(); }
      if (!won) F.toast(tf('עודכן: {n}', { n: t(h.name) + ' ' + F.hnum(h, b) + ' ' + F.hunit(h) }), 5000, function () { F.setHabitDay(h, todayStr(), a); if (box.querySelector('.hsheet')) F.habitSheet(h); F.toast(t('בוטל ✓')); });
    };
    [[dr, 1], [sl, 0]].forEach(function (q) {
      var el = q[0], up = q[1], at = null, on = false;
      el.addEventListener('touchstart', function (e) { e.stopPropagation(); }, { passive: true });   /* not the drag that closes the window */
      el.addEventListener('pointerdown', function (e) { if (e.button) return; at = up ? e.clientY : e.clientX; on = false; try { el.setPointerCapture(e.pointerId); } catch (x) {} });
      el.addEventListener('pointermove', function (e) {
        if (at == null) return; var m = up ? at - e.clientY : (e.clientX - at) * (rtl ? -1 : 1), len = up ? (H || 90) * px : sl.offsetWidth; if (!on && Math.abs(m) < 5) return; on = true; d.classList.add('on');
        v = Math.max(0, Math.min(mx, Math.round((v0 + m / len * mx) / st) * st)); if (v0 + m / len * mx >= mx) v = mx; v = r2(v); show();
      });
      var end = function (e) { if (at == null) return; at = null; d.classList.remove('on'); if (e.type === 'pointercancel') { v = v0; show(); } else if (on) save(); };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    });
    var kt; sl.addEventListener('keydown', function (e) { var k = { ArrowUp: 1, ArrowDown: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key]; if (!k) return; e.preventDefault(); v = r2(Math.max(0, Math.min(mx, v + k * st))); show(); clearTimeout(kt); kt = setTimeout(function () { if (sl.isConnected) save(); }, 700); });
    show();
  };

  /* ---------- one bottle: it can't be seen through, so the person marks how high the water is, seen from above. What went down is added to the day.
     botLv = { habit: { bottle: { f: how full, p: how full before the last sip, t: when } } } ---------- */
  var lvAll = function () { return F.getSet(S.priv, 'botLv', {}) || {}; };
  var lvGet = function (h, i) { var a = (lvAll()[h.id] || {})[i]; return a && a.f >= 0 && a.f <= 1 ? a : { f: 1, p: 1, t: 0 }; };
  var lvSet = function (h, i, o) { var m = Object.assign({}, lvAll()), a = Object.assign({}, m[h.id] || {}); a[i] = o; m[h.id] = a; F.setSet(S.priv, 'botLv', m).catch(function () {}); };
  var lvName = function (f) { return t(f >= 1 ? 'מלא' : f > .82 ? 'כמעט מלא' : f > .67 ? 'שלושה רבעים' : f > .52 ? 'קצת יותר מחצי' : f > .48 ? 'חצי' : f > .32 ? 'קצת פחות מחצי' : f > .17 ? 'רבע' : f > 0 ? 'כמעט ריק' : 'ריק'); };
  var FIX = 3 * 60000;   /* right after a sip, moving back up corrects it; later it means the bottle was filled */
  var again = function (h) { var sh = box.querySelector('.hsheet'), y = sh ? sh.scrollTop : 0; if (!sh) return; F.habitSheet(h); sh = box.querySelector('.sheet'); if (sh) sh.scrollTop = y; };
  var bottles = function (h, after) {
    if (!wet(h)) return; var seen = {}, L = [];
    (h.quick || []).forEach(function (q) { var k = pick(q), id = (q.n || k || 'b') + '|' + num(q.v); if (num(q.v) > 0 && (/^bot/.test(k) || /בקבוק|botella|bottle/i.test(q.n || '')) && !seen[id]) { seen[id] = 1; L.push([q, /^bot/.test(k) ? k : 'botr', id]); } });
    L.slice(0, 2).reverse().forEach(function (b) {
      var e = document.createElement('div'); e.className = 'hhero hbot'; e.style.setProperty('--c', '#A9D3E6');
      e.innerHTML = '<div class="hdrag"><svg viewBox="0 -8 60 106" width="92" height="163" aria-hidden="true"></svg><i class="hknob"></i></div><div class="grow"><b class="hbq">' + t('כמה נשאר בבקבוק?') + '</b>' + (L.length > 1 && b[0].n ? '<div class="hg">' + esc(t(b[0].n)) + '</div>' : '') + '<div class="hbl" aria-live="polite"></div><div class="hslide" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label="' + t('כמה נשאר בבקבוק?') + '"><div class="hbar"><i></i></div><b class="hthumb"></b></div><div class="hnote">' + t('מורידים את הקו עד לגובה המים שרואים מלמעלה.') + '</div><button type="button" class="hfill">' + t('מילאתי את הבקבוק') + '</button></div>';
      after.parentNode.insertBefore(e, after.nextSibling); one(h, b, e);
    });
  };
  var one = function (h, b, d) {
    var cap = num(b[0].v), k = b[1], c = CUP[k], id = b[2], o = lvGet(h, id), f0 = o.f, f = f0, dr = d.querySelector('.hdrag'), sl = d.querySelector('.hslide'), H = c[1] * Math.min(58 / c[0], 102 / c[1]), rtl = F.lang !== 'es', px = 163 / 106;
    var amt = function (x) { return F.isMl(h) ? Math.round(cap * x) : r2(cap * x); };
    var show = function () {
      dr.querySelector('svg').innerHTML = paint(k, f); dr.querySelector('.hknob').style.top = ((105 - H * f) * px).toFixed(1) + 'px';
      sl.querySelector('.hbar i').style.width = f * 100 + '%'; sl.querySelector('.hthumb').style[rtl ? 'right' : 'left'] = f * 100 + '%';
      d.querySelector('.hbl').textContent = lvName(f); sl.setAttribute('aria-valuenow', Math.round(f * 100)); sl.setAttribute('aria-valuetext', lvName(f)); d.querySelector('.hfill').style.display = f0 < 1 ? '' : 'none';
    };
    var save = function (fill) {
      if (f === f0) return show(); var day = todayStr(), v0 = F.hval(h.id), now = Date.now(), fix = !fill && f > f0 && f <= o.p && now - o.t < FIX, dv = f < f0 || fix ? r2(amt(f0) - amt(f)) : 0, v = r2(Math.max(0, v0 + dv));
      var foc = document.activeElement === sl, done = v - v0; if (S._lastAdd) delete S._lastAdd[h.id];
      lvSet(h, id, f < f0 ? { f: f, p: now - o.t < FIX ? Math.max(o.p, f0) : f0, t: now } : fix ? { f: f, p: o.p, t: now } : { f: f, p: f, t: 0 });
      if (done) F.setHabitDay(h, day, v); var won = !!$('celebrate').innerHTML; again(h); if (foc) { var n = box.querySelector('.hbot .hslide'); if (n) n.focus(); }
      if (!won) F.toast(f < f0 ? tf('שתית {n}', { n: F.hnum(h, done) + ' ' + F.hunit(h) }) : fix ? t('תוקן') : t('הבקבוק התמלא, בלי לשנות כמה שתית'), 5000, function () { lvSet(h, id, o); if (done) F.setHabitDay(h, day, r2(Math.max(0, F.hval(h.id, day) - done))); again(h); F.toast(t('בוטל ✓')); });
    };
    [[dr, 1], [sl, 0]].forEach(function (q) {
      var el = q[0], up = q[1], at = null, on = false;
      el.addEventListener('touchstart', function (e) { e.stopPropagation(); }, { passive: true });
      el.addEventListener('pointerdown', function (e) { if (e.button) return; at = up ? e.clientY : e.clientX; on = false; try { el.setPointerCapture(e.pointerId); } catch (x) {} });
      el.addEventListener('pointermove', function (e) {
        if (at == null) return; var m = up ? at - e.clientY : (e.clientX - at) * (rtl ? -1 : 1); if (!on && Math.abs(m) < 5) return; on = true; d.classList.add('on');
        f = Math.max(0, Math.min(1, Math.round((f0 + m / (up ? H * px : sl.offsetWidth)) * 20) / 20)); show();
      });
      var end = function (e) { if (at == null) return; at = null; d.classList.remove('on'); if (e.type === 'pointercancel') { f = f0; show(); } else if (on) save(); };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    });
    var kt; sl.addEventListener('keydown', function (e) { var g = { ArrowUp: 1, ArrowDown: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key]; if (!g) return; e.preventDefault(); f = Math.max(0, Math.min(1, Math.round(f * 20 + g) / 20)); show(); clearTimeout(kt); kt = setTimeout(function () { if (sl.isConnected) save(); }, 700); });
    d.querySelector('.hfill').addEventListener('click', function () { f = 1; save(true); });
    show();
  };

  /* ---------- the habit cards on Today: a sideways drag changes the amount. Up and down stays with the page, so scrolling is as before ---------- */
  (function () {
    var q = null, stop = 0;
    var undo = function () { if (!q) return; q.el.classList.remove('drag'); q = null; };
    document.addEventListener('pointerdown', function (e) {
      var el = e.target.closest && e.target.closest('.n-pot[data-id]'), h = el && !e.button && S.priv && S.priv.find('habits', el.getAttribute('data-id')); if (!h) { q = null; return; }
      var g = num(h.goal) || 1, v = F.hval(h.id); q = { el: el, h: h, g: g, v0: v, v: v, mx: Math.max(g, v), x: e.clientX, y: e.clientY, st: stepOf(h), on: 0, id: e.pointerId };
    });
    document.addEventListener('pointermove', function (e) {
      if (!q || e.pointerId !== q.id) return; var dx = (e.clientX - q.x) * (F.lang === 'es' ? 1 : -1), dy = e.clientY - q.y;
      if (!q.on) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { q = null; return; } if (Math.abs(dx) < 8 || F._lpFired) return; q.on = 1; q.el.classList.add('drag'); try { q.el.setPointerCapture(q.id); } catch (x) {} }
      if (!q.el.isConnected) { q = null; return; }
      var t0 = q.v0 + dx / Math.max(90, q.el.offsetWidth) * q.mx; q.v = t0 >= q.mx ? q.mx : r2(Math.max(0, Math.round(t0 / q.st) * q.st));
      q.el.querySelector('svg').innerHTML = F.habPic(q.h, q.v / q.g); q.el.querySelector('.n-s bdi').textContent = F.hpair(q.h, q.v); q.el.querySelector('.n-pbar i').style.width = Math.min(100, q.v / q.g * 100) + '%';
    });
    document.addEventListener('pointerup', function (e) {
      if (!q || e.pointerId !== q.id) return; var w = q; undo(); if (!w.on) return; stop = Date.now(); F._lpFired = false;
      if (w.v === w.v0) { F.render(); return; } if (S._lastAdd) delete S._lastAdd[w.h.id]; F.setHabitDay(w.h, todayStr(), w.v);
      if (!$('celebrate').innerHTML) F.toast(tf('עודכן: {n}', { n: t(w.h.name) + ' ' + F.hnum(w.h, w.v) + ' ' + F.hunit(w.h) }), 5000, function () { F.setHabitDay(w.h, todayStr(), w.v0); F.toast(t('בוטל ✓')); });
    });
    document.addEventListener('pointercancel', function (e) { if (q && e.pointerId === q.id) { var was = q.on; undo(); if (was) F.render(); } });
    document.addEventListener('click', function (e) { if (Date.now() - stop < 350 && e.target.closest && e.target.closest('.n-pot')) { stop = 0; e.stopPropagation(); e.preventDefault(); } }, true);
  })();

  /* ---------- the habit sheet: its plant instead of the ring, the cups as they look at home ---------- */
  var hs0 = F.habitSheet;
  F.habitSheet = function (h) {
    var r = hs0.apply(this, arguments), sh = box.querySelector('.sheet'), ring = sh && sh.querySelector('.ring'); if (!ring) return r;
    var v = F.hval(h.id), g = num(h.goal) || 1, col = h.color || '#9ED7E6', st = sh.querySelector('.hstat'), d = document.createElement('div'); sh.classList.add('hsheet');
    d.className = 'hhero'; d.style.setProperty('--c', col);
    d.innerHTML = '<div class="hdrag"><svg viewBox="0 -8 60 106" width="92" height="163" aria-hidden="true">' + F.habPic(h, v / g) + '</svg><i class="hknob"></i></div><div class="grow"><div class="hv num">' + ring.querySelector('.hv').innerHTML + '</div><div class="hg">' + ring.querySelector('.hg').innerHTML + '</div><div class="hslide" role="slider" tabindex="0" aria-label="' + t('כמה היום') + '"><div class="hbar"><i></i></div><b class="hthumb"></b></div></div>';
    ring.parentNode.replaceChild(d, ring); if (st) { st.textContent = st.textContent.replace(/^✓\s*/, ''); d.querySelector('.grow').appendChild(st); }
    var qs = (h.quick || []).filter(function (q) { return num(q.v) > 0 && (q.e || q.n); });
    [].forEach.call(sh.querySelectorAll('.htile'), function (b, i) { var p = qs[i] && wet(h) ? F.cupPic(qs[i], 64) : '', e = b.querySelector('.e'); if (p && e) { e.innerHTML = p; e.classList.add('cup'); } });
    [].forEach.call(sh.querySelectorAll('.hlinks button,.hlinkbtn'), function (b) { b.textContent = b.textContent.replace(/^(✏️|💡|↩️)\s*/, ''); });
    var note = document.createElement('div'); note.className = 'hnote'; note.textContent = t('גוררים כדי לשנות'); d.querySelector('.grow').appendChild(note); slide(h, d); bottles(h, d);
    [].forEach.call(sh.querySelectorAll('.wbars i'), function (b) { if (b.offsetHeight > 4 || b.style.height !== '4px') b.style.background = col; });
    return r;
  };

  /* ---------- editing: the same drawings in the list, and a row to pick from ---------- */
  var cu0 = F.contUI;
  F.contUI = function () {
    var r = cu0.apply(this, arguments), f = S.form, b = $('contBox'); if (!f || !b || !wet({ unit: F.curUnit() })) return r;
    [].forEach.call(b.querySelectorAll('.cont'), function (e, i) { var p = F.cupPic(f.conts[i], 38), s = e.firstElementChild; if (p && s) { s.innerHTML = p; s.className = 'cupi'; } });
    return r;
  };
  var hf0 = F.habitForm;
  var lookRow = function () {
    var e = $('lookRow'), f = S.form; if (!e || !f) return; var k = f.look || F.habCup(f.h) || 'plant';
    e.innerHTML = ['plant'].concat(keys()).map(function (q) { return '<button type="button" data-a="lookPick" data-v="' + q + '" class="' + (q === k ? 'on' : '') + '" aria-pressed="' + (q === k) + '"><span>' + (q === 'plant' ? '<svg viewBox="0 -8 60 106" width="33" height="58" aria-hidden="true">' + ROOMS.plant(1, f.color, '#F0B9C6') + '</svg>' : draw(q, 58)) + '</span><small>' + t(q === 'plant' ? 'עציץ' : CUP[q][2]) + '</small></button>'; }).join('');
  };
  F.habitForm = function (h) {
    var r = hf0.apply(this, arguments), b = $('contBox'); if (!h || !b || !wet(h)) return r;
    b.insertAdjacentHTML('afterend', '<div class="lbl">' + t('מה מתמלא') + '</div><div class="cuprow" id="lookRow"></div>'); lookRow(); return r;
  };
  F.A.lookPick = function (el) { S.form.look = el.getAttribute('data-v'); lookRow(); };
  var sh0 = F.saveHabit;
  F.saveHabit = function () {
    var f = S.form; if (f && f.h && f.look) { var m = Object.assign({}, F.getSet(S.priv, 'habArt', {}) || {}); m[f.h.id] = f.look; F.setSet(S.priv, 'habArt', m).catch(function () {}); }
    return sh0.apply(this, arguments);
  };
  var cf0 = F.contForm, cur = null;
  var row = function () {
    var e = $('cupRow'); if (!e) return; var k = cur.p === '-' ? '' : pick({ p: cur.p, n: $('cN').value, v: F._contVals[F.wheelIdx('contWheel')] });
    e.innerHTML = keys().map(function (q) { return '<button type="button" data-a="cupPick" data-v="' + q + '" class="' + (q === k ? 'on' : '') + '" aria-pressed="' + (q === k) + '"><span>' + draw(q, 58) + '</span><small>' + t(CUP[q][2]) + '</small></button>'; }).join('') + '<button type="button" data-a="cupPick" data-v="-" class="' + (k ? '' : 'on') + '" aria-pressed="' + !k + '"><span class="em">' + esc($('cE').value || '🥤') + '</span><small>' + t('האימוג׳י') + '</small></button>';
  };
  F.contForm = function (i) {
    var c = i == null ? null : S.form.conts[i], r = cf0.apply(this, arguments), g = $('cE'); cur = { p: c ? c.p || '' : '-', isNew: !c };
    if (!g || !wet({ unit: F.curUnit() })) { cur = null; return r; }
    var d = document.createElement('div'); d.innerHTML = '<div class="lbl">' + t('ציור') + '</div><div class="cuprow" id="cupRow"></div>'; g = g.parentNode; g.parentNode.insertBefore(d, g.nextSibling);
    $('cE').addEventListener('input', row); row(); return r;
  };
  F.A.cupPick = function (el) {
    var k = el.getAttribute('data-v'), n = $('cN'), names = Object.keys(CUP).map(function (q) { return t(CUP[q][2]); }); cur.p = k;
    if (k !== '-' && cur.isNew) {
      if (!n.value.trim() || names.indexOf(n.value.trim()) >= 0) n.value = t(CUP[k][2]);
      if (F.isMl({ unit: F.curUnit() })) { var w = $('contWheel'), j = F._contVals.indexOf(CUP[k][3]); if (w && j >= 0) w.scrollTop = j * 40; }
    }
    row();
  };
  var sv0 = F.A.contSave;
  F.A.contSave = function (el) {
    var i = el.getAttribute('data-i'), p = cur ? cur.p : null, r = sv0.apply(this, arguments), L = S.form && S.form.conts;
    if (p != null && L) { L[i === '' ? L.length - 1 : Number(i)].p = p; F.contUI(); } cur = null; return r;
  };
  /* "another amount": quarter, half and three quarters of each cup */
  var oa0 = F.otherAmount;
  F.otherAmount = function (h) {
    var r = oa0.apply(this, arguments), qs = (h.quick || []).filter(function (q) { return num(q.v) > 0; }).slice(0, 3);
    [].forEach.call(document.querySelectorAll('#ovl [data-a=hFrac]'), function (b, i) { var q = qs[Math.floor(i / 3)], p = q && F.cupPic(q, 26); if (p) { b.classList.add('cupf'); b.innerHTML = p + '<span>' + ['¼', '½', '¾'][i % 3] + '</span>'; } });
    return r;
  };
})();
