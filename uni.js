/* Fernanda · uni: one categories & stores editor everywhere · quantity = number + unit with steppers · back to the same screen after a reload · clearer supermarket header */
(function () {
  var css = [
    '.qbox{display:flex;align-items:center;gap:8px;margin-top:10px}',
    '.qbox .qb{width:46px;height:46px;flex:none;border:2.5px solid var(--ink);border-radius:14px;background:#fff;font-size:22px;font-weight:900}',
    '.qbox select{flex:1;min-width:0;height:46px;text-align:center;text-align-last:center;font-size:20px;font-weight:800;-webkit-appearance:none;appearance:none}',
    '.qstep{display:flex;align-items:center;gap:4px;flex:none}',
    '.qstep button{width:28px;height:28px;border:2px solid var(--ink);border-radius:9px;background:#fff;font-weight:900;line-height:1;padding:0}',
    '.qstep b{min-width:44px;text-align:center;font-size:13px;white-space:nowrap}',
    '.superhd{display:flex;align-items:center;gap:10px;background:var(--mint);border:2.5px solid var(--ink);border-radius:20px;padding:12px 14px;margin-top:12px}',
    '.superhd .nums{display:flex;gap:14px;flex:1;min-width:0}',
    '.superhd .nums div{line-height:1.1}.superhd .nums b{display:block;font-size:22px}.superhd .nums small{font-size:12px;font-weight:700}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ======================= categories: one editor for expenses / income / shopping / stores ======================= */
  var SETS = {
    exp: { arr: function () { return F.CATS; }, cust: 'customCats', ov: 'catOv', hid: 'catHidden', title: 'הוצאות' },
    inc: { arr: function () { return F.INCOME; }, cust: 'incCustom', ov: 'incOv', hid: 'incHidden', title: 'הכנסות' },
    shop: { arr: function () { return F.SHOPCATS; }, cust: 'shopCustom', ov: 'shopOv', hid: 'shopHidden', title: 'קניות' }
  };
  var BASE = { inc: F.INCOME.slice(), shop: F.SHOPCATS.slice() };
  var sortCats = function (a) {
    var o = a.filter(function (c) { return c[0] === 'other'; }), r = a.filter(function (c) { return c[0] !== 'other'; });
    r.sort(function (x, y) { return t(x[2]).localeCompare(t(y[2]), F.lang === 'es' ? 'es' : 'he'); });
    return r.concat(o);
  };
  F.applySet = function (k) {
    if (k === 'exp') { F.applyCustomCats(); return; }
    if (!S.shared) return;
    var s = SETS[k], ov = F.ss(s.ov, {}) || {}, cust = F.ss(s.cust, []) || [];
    var all = BASE[k].concat(cust.filter(function (c) { return !BASE[k].some(function (b) { return b[0] === c[0]; }); })).map(function (c) { var o = ov[c[0]]; return o ? [c[0], o[0] || c[1], o[1] || c[2]] : c; });
    var arr = s.arr(); arr.length = 0; [].push.apply(arr, sortCats(all));
  };
  F.applyAllCats = function () { try { F.applySet('inc'); F.applySet('shop'); } catch (e) {} };
  F.hiddenOf = function (k) { return F.ss(SETS[k].hid, []) || []; };

  F.catsManage = function (kind) {
    kind = kind || 'exp'; S.catsKind = kind;
    var old = $('catsBox'); if (old) old.remove();
    var tabs = [['exp', '💸 ' + t('הוצאות')], ['inc', '💰 ' + t('הכנסות')], ['shop', '🛒 ' + t('קניות')], ['store', '🏪 ' + t('חנויות')], ['rules', '📏 ' + t('כללים')]];
    var h = '<div class="sheet-h"><button class="x" data-a="catsClose">' + t('ביטול') + '</button><span class="h-font">🏷️ ' + t('קטגוריות וחנויות') + '</span><button class="ok" data-a="catsSave">' + t('שמירה') + '</button></div>';
    h += '<div class="seg" style="margin-top:6px">' + tabs.map(function (x) { return '<button data-a="catsTab" data-k="' + x[0] + '" class="' + (x[0] === kind ? 'on' : '') + '" style="font-size:13px;padding:0 4px">' + x[1] + '</button>'; }).join('') + '</div>';
    if (kind === 'store') {
      var c = F.storeCounts(), hidS = F.storeHidden(), list = F.storeList(true);
      h += '<div class="hint">' + t('לשנות שם: כותבים בשורה. לאחד כפילויות: נותנים לשתיהן אותו שם. המתג מסתיר חנות מהבחירה.') + '</div>';
      h += '<div class="card" id="storeRows">' + (list.length ? list.map(function (s) {
        var off = hidS.indexOf(s) >= 0;
        return '<div class="strow' + (off ? ' off' : '') + '" data-old="' + esc(s) + '"><input value="' + esc(s) + '"><span class="n num">' + (c[s] || 0) + '</span><button class="toggle' + (off ? '' : ' on') + '" data-a="storeVis"></button></div>';
      }).join('') : '<div class="empty">' + t('עוד אין חנויות. הן נלמדות במצב סופר.') + '</div>') + '</div>';
      h += '<button class="btn wh" data-a="storeNewRow">＋ ' + t('חנות') + '</button>';
    } else {
      F.applySet(kind);
      var arr = SETS[kind].arr(), hid = F.hiddenOf(kind);
      h += '<div class="hint">' + t('משנים שם או אימוג׳י ישר בשורה. המתג מסתיר קטגוריה מהבחירה (הוצאות ישנות נשארות איתה). משותף לשניכם.') + '</div><div class="card" id="catRows">';
      h += arr.map(function (c) {
        var off = hid.indexOf(c[0]) >= 0;
        return '<div class="cedrow' + (off ? ' off' : '') + '" data-id="' + esc(c[0]) + '"><span class="cew">' + (F.picCat && F.hasPic(c[0], arr) ? '<i>' + F.picCat(c[0], arr, 32) + '</i>' : '') + '<input class="ce" value="' + esc(c[1]) + '"></span><input class="cn" value="' + esc(t(c[2])) + '">' + (c[0] === 'other' ? '<span style="width:52px"></span>' : '<button class="toggle' + (off ? '' : ' on') + '" data-a="catVis"></button>') + '</div>';
      }).join('') + '</div>';
      h += '<button class="btn wh" data-a="catNewRow">＋ ' + t('קטגוריה חדשה') + '</button>';
    }
    var box = document.createElement('div'); box.className = 'scrim'; box.style.zIndex = 45; box.id = 'catsBox'; box.innerHTML = '<div class="sheet">' + h + '</div>';
    document.body.appendChild(box);
  };
  var rowNew = function (boxId, html) { var b = $(boxId); if (!b) return; var e = b.querySelector('.empty'); if (e) e.remove(); b.insertAdjacentHTML('beforeend', html); var ins = b.lastElementChild.querySelectorAll('input'); ins[ins.length - 1].focus(); };
  var saveCatsTab = function () {
    var kind = S.catsKind, ps = [];
    if (kind === 'store') {
      var map = {}, hidS = [], added = [];
      [].forEach.call(document.querySelectorAll('#storeRows .strow'), function (r) {
        var o = r.getAttribute('data-old'), n = String(r.querySelector('input').value).trim().replace(/\s+/g, ' ');
        if (!o) { if (n) added.push(n); return; }
        n = n || o; if (n !== o) map[o] = n;
        if (!r.querySelector('.toggle').classList.contains('on') && hidS.indexOf(n) < 0) hidS.push(n);
      });
      ps.push(F.setSet(S.shared, 'storeHidden', hidS));
      if (added.length) { var ex = F.ss('storeExtra', []) || []; added.forEach(function (a) { if (ex.indexOf(a) < 0) ex.push(a); }); ps.push(F.setSet(S.shared, 'storeExtra', ex)); }
      if (Object.keys(map).length) {
        var fix = function (x) { var a = F.placesOf(x), b = []; a.forEach(function (p) { p = map[p] || p; if (b.indexOf(p) < 0) b.push(p); }); return a.join(',') === b.join(',') ? null : b.join(', '); };
        ['shopping', 'staples'].forEach(function (tab) { S.shared.live(tab).forEach(function (x) { var v = fix(x); if (v != null) ps.push(S.shared.update(tab, x, { place: v })); }); });
        var pr = F.prices(), ch = false;
        Object.keys(pr).forEach(function (k) { Object.keys(pr[k]).forEach(function (s) { if (map[s]) { var cur = pr[k][map[s]]; if (!cur || String(cur[1]) < String(pr[k][s][1])) pr[k][map[s]] = pr[k][s]; delete pr[k][s]; ch = true; } }); });
        if (ch) ps.push(F.setSet(S.shared, 'prices', pr));
        var ex2 = (F.ss('storeExtra', []) || []).map(function (s) { return map[s] || s; }); ps.push(F.setSet(S.shared, 'storeExtra', ex2));
        var cs = F.ps('superStore', ''); if (map[cs]) ps.push(F.setSet(S.priv, 'superStore', map[cs]));
      }
      return Promise.all(ps);
    }
    var set = SETS[kind], base = {}; (kind === 'exp' ? F.BASE_CATS : BASE[kind]).forEach(function (c) { base[c[0]] = c; });
    var cust = (F.ss(set.cust, []) || []).slice(), ov = {}, hid = [];
    [].forEach.call(document.querySelectorAll('#catRows .cedrow'), function (r) {
      var id = r.getAttribute('data-id'), e = r.querySelector('.ce').value.trim(), n = r.querySelector('.cn').value.trim(), tg = r.querySelector('.toggle');
      if (!id) { if (n) cust.push([(kind === 'exp' ? 'c_' : kind + '_') + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), e || '🏷️', n]); return; }
      if (tg && !tg.classList.contains('on')) hid.push(id);
      var b = base[id];
      if (b) { var de = e && e !== b[1], dn = n && n !== t(b[2]) && n !== b[2]; if (de || dn) ov[id] = [de ? e : '', dn ? n : '']; }
      else cust.forEach(function (c, i) { if (c[0] === id) cust[i] = [id, e || c[1], n || c[2]]; });
    });
    return Promise.all([F.setSet(S.shared, set.ov, ov), F.setSet(S.shared, set.hid, hid), F.setSet(S.shared, set.cust, cust)]);
  };
  Object.assign(F.A, {
    catsManage: function (el) { F.catsManage((el && el.getAttribute && el.getAttribute('data-k')) || 'exp'); },
    catsTab: function (el) { var k = el.getAttribute('data-k'); if (k === 'rules') { var b = $('catsBox'); if (b) b.remove(); F.rulesSheet(); return; } F.catsManage(k); },
    catNewRow: function () { rowNew('catRows', '<div class="cedrow"><input class="ce" value="🏷️"><input class="cn" placeholder="' + t('שם') + '"><span style="width:52px"></span></div>'); },
    storeNewRow: function () { rowNew('storeRows', '<div class="strow"><input placeholder="' + t('שם החנות:') + '"><span class="n"></span><span style="width:52px"></span></div>'); },
    catsSave: function () {
      var bx = $('catsBox');
      F.run(saveCatsTab(), t('נשמר ✓')).then(function () {
        if (bx) bx.remove();
        F.applyCustomCats(); F.applyAllCats();
        F.refreshFormCats(); F.render();
      }).catch(function () {});
    }
  });
  /* stores added by hand show up even before any item uses them */
  var _sc = F.storeCounts;
  F.storeCounts = function () { var c = _sc(); (F.ss('storeExtra', []) || []).forEach(function (s) { if (!(s in c)) c[s] = 0; }); return c; };

  /* every category picker in a form: hide hidden ones, add ✏️ */
  F.formCatKind = function () {
    var f = S.form || {};
    if (f.kind === 'shop' || f.kind === 'staple') return 'shop';
    if (f.mk === 'income') return 'inc';
    return '';
  };
  F.decorateCats = function () {
    var k = F.formCatKind(), box = document.querySelector('#sheet [data-chips=category]'); if (!k || !box || box.getAttribute('data-dec')) return;
    box.setAttribute('data-dec', 1);
    var hid = F.hiddenOf(k);
    [].forEach.call(box.querySelectorAll('[data-a=chip]'), function (b) { if (hid.indexOf(b.getAttribute('data-v')) >= 0 && !b.classList.contains('on')) b.style.display = 'none'; });
    box.insertAdjacentHTML('beforeend', '<button type="button" class="chip" data-a="catsManage" data-k="' + k + '" style="border-style:dashed">✏️ ' + t('עריכה') + '</button>');
  };
  F.refreshFormCats = function () {
    var k = F.formCatKind(), box = document.querySelector('#sheet [data-chips=category]');
    if (box && k) {
      var arr = SETS[k].arr(), cur = (S.form && S.form.category) || '';
      box.outerHTML = chips('category', arr.map(function (c) { return [c[0], c[1] + ' ' + t(c[2])]; }), cur);
      F.decorateCats();
    }
    var cb = $('catBox'); if (cb && S.form) cb.innerHTML = F.catChipsHtml(S.form.category);
  };
  var _sheet = F.sheet;
  F.sheet = function (html, onMount) {
    F.applyAllCats();
    var r = _sheet.call(this, html, function (el) { try { F.decorateCats(); } catch (e) {} if (onMount) return onMount.apply(this, arguments); });
    try { F.decorateCats(); } catch (e) {}
    return r;
  };
  var _r0 = F.render;
  F.render = function () { F.applyAllCats(); return _r0.apply(this, arguments); };

  /* ======================= quantity: number + unit ======================= */
  var U = { 'יח׳': 1, 'ק״ג': .5, 'גרם': 100, 'ליטר': .5, 'חבילה': 1 };
  F.UNITS = Object.keys(U);
  var unitOf = function (u) {
    u = String(u || '').trim().replace(/[׳']$/, '');
    if (!u || /^(יח|יחידה|יחידות|unidad(es)?|u)$/i.test(u)) return 'יח׳';
    if (/^(ק"ג|ק״ג|קג|קילו|קילוגרם|kg|kilo)$/i.test(u)) return 'ק״ג';
    if (/^(גר|גרם|ג|g|gr)$/i.test(u)) return 'גרם';
    if (/^(ליטר|ל|l|lt|litro)$/i.test(u)) return 'ליטר';
    if (/^(חבילה|חבילות|חב|pack|paquete)$/i.test(u)) return 'חבילה';
    if (/^ראשים$/.test(u)) return 'ראש';
    if (/^בקבוקים$/.test(u)) return 'בקבוק';
    if (/^קופסאות$/.test(u)) return 'קופסה';
    return u;
  };
  F.qParse = function (q) {
    var s = String(q || '').trim(), note = '';
    var nm = s.split(/\s*·\s*/); s = nm[0]; note = nm.slice(1).join(' · ');
    if (!s) return { n: 1, u: 'יח׳', note: note, empty: true };
    s = s.replace(/^חצי(?=\s|$)/, '0.5').replace(/^רבע(?=\s|$)/, '0.25').replace(/^(\d+)\s*\/\s*(\d+)/, function (m, a, b) { return String(Number(a) / Number(b)); });
    var m = s.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
    if (m) return { n: Number(m[1].replace(',', '.')), u: unitOf(m[2]), note: note };
    var u2 = unitOf(s);
    if (U[u2]) return { n: 1, u: u2, note: note };
    return { n: 1, u: 'יח׳', note: (s + (note ? ' · ' + note : '')) };
  };
  var r3 = function (x) { return Math.round(x * 1000) / 1000; };
  F.qFmt = function (p) { return (r3(p.n) + ' ' + (p.u === 'יח׳' && F.lang === 'es' ? 'u.' : t(p.u))) + (p.note ? ' · ' + p.note : ''); };
  F.qStore = function (p) { return r3(p.n) + ' ' + p.u + (p.note ? ' · ' + p.note : ''); };
  F.qStepOf = function (p) { var s = U[p.u] || 1; if (p.u === 'ק״ג' && p.n <= .5) s = .25; return s; };
  F.qNum = function (q) { return F.qParse(q).n; };
  var opts = function (u, cur) {
    var a = [];
    if (u === 'ק״ג') { a = [.25, .5, .75]; for (var i = 1; i <= 10; i += .5) a.push(i); }
    else if (u === 'גרם') { for (var g = 50; g <= 2000; g += 50) a.push(g); }
    else if (u === 'ליטר') { for (var l = .5; l <= 6; l += .5) a.push(l); }
    else { for (var n = 1; n <= 30; n++) a.push(n); }
    if (a.indexOf(cur) < 0) { a.push(cur); a.sort(function (x, y) { return x - y; }); }
    return a.map(function (v) { return '<option value="' + v + '"' + (v === cur ? ' selected' : '') + '>' + r3(v) + '</option>'; }).join('');
  };
  F.qtyHtml = function (q) {
    var p = F.qParse(q); S.form.q = p;
    var units = F.UNITS.slice(); if (units.indexOf(p.u) < 0) units.push(p.u);
    return '<div id="qtyBox"><input type="hidden" name="qty" value="' + esc(F.qStore(p)) + '"><div class="qbox"><button type="button" class="qb" data-a="qStep" data-d="-1">−</button><select id="qSel" aria-label="' + t('כמות') + '">' + opts(p.u, p.n) + '</select><button type="button" class="qb" data-a="qStep" data-d="1">+</button></div>' +
      '<div class="chips" style="margin-top:8px">' + units.map(function (u) { return '<button type="button" class="chip' + (u === p.u ? ' on' : '') + '" data-a="qUnit" data-v="' + esc(u) + '">' + esc(t(u)) + '</button>'; }).join('') + '<button type="button" class="chip" data-a="qUnitNew" style="border-style:dashed">＋</button></div>' +
      '<input class="field" id="qNote" placeholder="' + t('הערה (למשל: הכי גדול שיש)') + '" value="' + esc(p.note || '') + '"></div>';
  };
  var qRedraw = function () { var b = $('qtyBox'); if (b) b.outerHTML = F.qtyHtml(F.qStore(S.form.q)); };
  var qSync = function () { var h = document.querySelector('#sheet [name=qty]'); if (h) h.value = F.qStore(S.form.q); };
  Object.assign(F.A, {
    qStep: function (el) { var p = S.form.q, d = Number(el.getAttribute('data-d')); p.n = Math.max(F.qStepOf(p) === .25 && d < 0 ? .25 : F.qStepOf(p), r3(p.n + d * F.qStepOf(p))); if (d < 0 && p.n < .25) p.n = .25; qRedraw(); },
    qUnit: function (el) { var p = S.form.q, u = el.getAttribute('data-v'); if (u === p.u) return; p.u = u; p.n = u === 'גרם' ? 500 : u === 'ק״ג' ? 1 : 1; qRedraw(); },
    qUnitNew: function () { var u = String(prompt(t('יחידה חדשה (למשל: בקבוק)')) || '').trim(); if (!u) return; S.form.q.u = u; S.form.q.n = 1; qRedraw(); }
  });
  document.addEventListener('change', function (ev) { if (ev.target.id === 'qSel' && S.form && S.form.q) { S.form.q.n = Number(ev.target.value); qSync(); } });
  document.addEventListener('input', function (ev) { if (ev.target.id === 'qNote' && S.form && S.form.q) { S.form.q.note = ev.target.value.trim(); qSync(); } });
  /* swap the free-text quantity in the item / staple form */
  var _sf = F.shopForm;
  F.shopForm = function (it, staple) {
    var r = _sf.apply(this, arguments);
    var inp = document.querySelector('#sheet input[name=qty]');
    if (inp && S.form) { var src = it || staple || {}; var w = document.createElement('div'); inp.parentNode.insertBefore(w, inp); inp.remove(); w.outerHTML = '<div class="lbl">' + t('כמות') + '</div>' + F.qtyHtml(src.qty); }
    return r;
  };
  /* − / + next to every item in the list (and in supermarket mode) */
  F.qStepHtml = function (i) {
    var p = F.qParse(i.qty);
    return '<span class="qstep"><button data-a="qInc" data-id="' + esc(i.id) + '" data-d="-1" aria-label="−">−</button><b class="num">' + esc(F.qFmt(p).split(' · ')[0]) + '</b><button data-a="qInc" data-id="' + esc(i.id) + '" data-d="1" aria-label="+">+</button></span>';
  };
  F.A.qInc = function (el) {
    var it = S.shared.find('shopping', el.getAttribute('data-id')); if (!it) return;
    var p = F.qParse(it.qty), d = Number(el.getAttribute('data-d')), s = F.qStepOf(p), n = r3(p.n + d * s);
    if (n <= 0) { if (!confirm(tf('להוריד את {n} מהרשימה?', { n: it.name }))) return; F.run(S.shared.remove('shopping', it)).catch(function () {}); return; }
    p.n = n; F.run(S.shared.update('shopping', it, { qty: F.qStore(p) })).then(function () { F.render(); }).catch(function () {});
  };
  var _sr = F.superRows;
  F.superRows = function (list, q, store, showPlace) {
    var h = _sr.apply(this, arguments);
    list.forEach(function (i) {
      var mark = '<input class="sprice" data-id="' + esc(i.id) + '"';
      h = h.replace(mark, F.qStepHtml(i) + mark).replace(' <span class="muted" style="font-weight:400">· ' + esc(i.qty) + '</span>', '');
    });
    return h;
  };

  /* ======================= supermarket header: clear numbers ======================= */
  var _vsup = F.vSuper;
  F.vSuper = function () {
    var h = _vsup.apply(this, arguments), store = F.ps('superStore', ''), since = F.ps('superAt', '');
    var open = F.shopItems().filter(function (i) { return !i.done; });
    var got = F.shopItems().filter(function (i) { return i.done && i.doneAt && String(i.doneAt) >= String(since); }).length;
    var est = 0, known = 0; open.forEach(function (i) { var p = F.priceOf(i.name, store), v = p.here || (p.all[0] && p.all[0].v) || 0; if (v) { est += v * (F.qNum(i.qty) || 1); known++; } });
    var spent = Math.round((S.superSpent || 0) * 100) / 100;
    var cell = function (v, l) { return '<div><b class="num">' + v + '</b><small>' + l + '</small></div>'; };
    var hd = '<div class="superhd"><div class="nums">' + cell(open.length, t('חסרים')) + cell(got, t('בעגלה')) + (spent ? cell(money(spent, 'ILS', 0), t('עד עכשיו')) : '') + (known ? cell('~' + money(est, 'ILS', 0), t('לשאר')) : '') + '</div><button class="btn" style="margin:0;width:auto;padding:0 14px;height:42px;white-space:nowrap" data-a="superOff">' + t('סיימתי ✓') + '</button></div>';
    var a = h.indexOf('<div class="superon">'), b = h.indexOf('</button></div>', a);
    return a < 0 ? h : h.slice(0, a) + hd + h.slice(b + 15);
  };

  F.A.storesSheet = function () { F.close(); F.catsManage('store'); };

  /* ======================= duplicates when adding to the list ======================= */
  var _add = F.addShop;
  F.addShop = function (raw) {
    var s = String(raw || '').trim(); if (!s || /[,،]/.test(s)) return _add.apply(this, arguments);
    var m = s.match(/^(\d+(?:\.\d+)?)\s+(.+)$/), name = (m ? m[2] : s).trim(), low = name.toLowerCase();
    var open = F.shopItems().filter(function (i) { return !i.done; });
    var exact = open.filter(function (i) { return String(i.name).toLowerCase() === low; })[0];
    if (exact && !m) { var p = F.qParse(exact.qty); p.n = r3(p.n + F.qStepOf(p)); F.run(S.shared.update('shopping', exact, { qty: F.qStore(p) })).then(function () { F.toast(tf('{n} כבר ברשימה, עכשיו {q}', { n: exact.name, q: F.qFmt(p) })); }).catch(function () {}); return; }
    if (!exact) {
      var w = low.split(/\s+/)[0];
      var sim = open.filter(function (i) { var o = String(i.name).toLowerCase(); return w.length > 1 && (o.split(/\s+/)[0] === w || o.indexOf(low) >= 0 || low.indexOf(o) >= 0); })[0];
      if (sim && confirm(tf('כבר יש "{x}" ברשימה. לאחד איתו? (ביטול = להוסיף בנפרד)', { x: sim.name }))) {
        var p2 = F.qParse(sim.qty); p2.n = r3(p2.n + F.qStepOf(p2)); if (name !== sim.name) p2.note = [p2.note, name].filter(Boolean).join(' · ');
        F.run(S.shared.update('shopping', sim, { qty: F.qStore(p2) })).catch(function () {}); return;
      }
    }
    return _add.apply(this, arguments);
  };

  /* ======================= aisle order: learns the order you pick things in each store ======================= */
  var _chk = F.A.superChk;
  F.A.superChk = function (el) {
    var it = S.shared.find('shopping', el.getAttribute('data-id')), store = F.ps('superStore', '');
    if (it && store) { S.aisleSess = S.aisleSess || {}; var c = it.category || 'other'; if (!(c in S.aisleSess)) S.aisleSess[c] = Object.keys(S.aisleSess).length; }
    return _chk.apply(this, arguments);
  };
  var _off = F.A.superOff;
  F.A.superOff = function () {
    var store = F.ps('superStore', ''), sess = S.aisleSess || {}, ks = Object.keys(sess); S.aisleSess = null;
    if (store && ks.length > 1) {
      var all = F.ss('aisle', {}) || {}, cur = all[store] || {};
      ks.forEach(function (c) { var v = sess[c] / (ks.length - 1); cur[c] = c in cur ? r3(cur[c] * .6 + v * .4) : r3(v); });
      all[store] = cur; F.setSet(S.shared, 'aisle', all).catch(function () {});
    }
    return _off.apply(this, arguments);
  };
  var _body = F.superBody;
  F.superBody = function (open, q, store) {
    var a = store && (F.ss('aisle', {}) || {})[store];
    if (a) open = open.slice().sort(function (x, y) { var sx = (x.category || 'other') in a ? a[x.category || 'other'] : .5, sy = (y.category || 'other') in a ? a[y.category || 'other'] : .5; return sx - sy || String(x.name).localeCompare(String(y.name), 'he'); });
    return _body.call(this, open, q, store);
  };

  /* ======================= back to the same place after a reload ======================= */
  var NAV = 'fer.nav';
  try {
    var nv = JSON.parse(localStorage.getItem(NAV) || 'null');
    if (nv && Date.now() - nv.t < 30 * 6e4) {
      ['view', 'moneyTab', 'tasksTab', 'shopView', 'month'].forEach(function (k) { if (nv[k] != null) S[k] = nv[k]; });
      F._navScroll = nv.y || 0;
    }
  } catch (e) {}
  var saveNav = function () { try { localStorage.setItem(NAV, JSON.stringify({ t: Date.now(), view: S.view, moneyTab: S.moneyTab, tasksTab: S.tasksTab, shopView: S.shopView, month: S.month, y: window.scrollY })); } catch (e) {} };
  var _r1 = F.render;
  F.render = function () {
    var r = _r1.apply(this, arguments); saveNav();
    if (F._navScroll && S.shared) { var y = F._navScroll; F._navScroll = 0; setTimeout(function () { window.scrollTo(0, y); }, 60); }
    return r;
  };
  window.addEventListener('scroll', function () { clearTimeout(F._navT); F._navT = setTimeout(saveNav, 300); }, { passive: true });
  document.addEventListener('visibilitychange', saveNav);
})();
