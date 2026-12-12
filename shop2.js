/* Fernanda · shop2: stores (learned, editable, mergeable, hideable), hidden staples, split supermarket mode, "⋯ more" menus */
(function () {
  var css = [
    '.shopbar{display:grid;grid-template-columns:1fr auto;gap:10px;margin-top:12px}.shopbar .btn{margin:0}.shopbar .btn.wh{padding:0 16px;width:auto}',
    'details.more{margin-top:16px}details.more summary{list-style:none;cursor:pointer;text-align:center;font-weight:800;color:var(--muted);padding:10px;border:2px dashed var(--dash);border-radius:16px}',
    'details.more summary::-webkit-details-marker{display:none}details.more[open] summary{margin-bottom:6px}',
    'details.sect{margin-top:12px}details.sect>summary{list-style:none;cursor:pointer;font-weight:800;padding:12px 14px;border:2.5px solid var(--ink);border-radius:18px;background:var(--sand);display:flex;justify-content:space-between}',
    'details.sect>summary::-webkit-details-marker{display:none}details.sect[open]>summary{border-radius:18px 18px 0 0;border-bottom-width:0}details.sect>.card{margin-top:0;border-radius:0 0 20px 20px}',
    '.strow{display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1.5px dashed var(--dash)}.strow:first-child{border-top:0}.strow input{flex:1;min-width:0}.strow .n{min-width:34px;text-align:center;font-weight:800;color:var(--muted)}',
    '.strow.off input{opacity:.45}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var norm = function (s) { return String(s || '').trim().replace(/\s+/g, ' '); };
  F.placesOf = function (x) { var out = []; String((x && x.place) || '').split(/\s*[,،]\s*/).forEach(function (p) { p = norm(p); if (p && out.indexOf(p) < 0) out.push(p); }); return out; };
  F.storeHidden = function () { return F.ss('storeHidden', []) || []; };
  F.stapleHidden = function () { return F.ss('stapleHidden', []) || []; };
  F.storeCounts = function () {
    var c = {};
    var add = function (x) { F.placesOf(x).forEach(function (p) { c[p] = (c[p] || 0) + 1; }); };
    if (S.shared) { S.shared.live('shopping').forEach(add); S.shared.live('staples').forEach(add); }
    Object.keys(F.prices ? F.prices() : {}).forEach(function (k) { Object.keys(F.prices()[k]).forEach(function (s) { if (s !== '?' && !(s in c)) c[s] = 0; }); });
    return c;
  };
  F.storeList = function (withHidden) {
    var c = F.storeCounts(), hid = F.storeHidden();
    return Object.keys(c).filter(function (s) { return withHidden || hid.indexOf(s) < 0; }).sort(function (a, b) { return c[b] - c[a] || a.localeCompare(b, 'he'); });
  };
  /* chips inside the item / staple form */
  F.storeChipsHtml = function (sel) {
    var list = F.storeList(false); sel.forEach(function (s) { if (list.indexOf(s) < 0) list.push(s); });
    return '<div class="chips">' + list.map(function (s) { return '<button type="button" class="chip' + (sel.indexOf(s) >= 0 ? ' on' : '') + '" data-a="storeTog" data-v="' + esc(s) + '">🏪 ' + esc(s) + '</button>'; }).join('') +
      '<button type="button" class="chip" data-a="storeAdd" style="border-style:dashed">＋ ' + t('חנות') + '</button></div>';
  };
  F.A.storeTog = function (el) {
    var v = el.getAttribute('data-v'), f = S.form; if (!f) return; f.places = f.places || [];
    var i = f.places.indexOf(v);
    if (i >= 0) f.places.splice(i, 1); else { if (f.kind !== 'staple') f.places = []; f.places.push(v); }
    $('storeBox').innerHTML = F.storeChipsHtml(f.places);
  };
  F.A.storeAdd = function () {
    var v = norm(prompt(t('שם החנות:')) || ''); if (!v || !S.form) return;
    if (S.form.kind !== 'staple') S.form.places = [];
    if ((S.form.places || []).indexOf(v) < 0) (S.form.places = S.form.places || []).push(v);
    $('storeBox').innerHTML = F.storeChipsHtml(S.form.places);
  };

  /* hide / unhide a staple */
  F.A.stapleHide = function (el) {
    var id = el.getAttribute('data-id'), l = F.stapleHidden().slice(), i = l.indexOf(id);
    if (i >= 0) l.splice(i, 1); else l.push(id);
    F.close(); F.run(F.setSet(S.shared, 'stapleHidden', l), i >= 0 ? t('חזר לקבועים') : t('הוסתר 🙈')).catch(function () {});
  };
  F.A.showHidden = function () { S.showHidden = !S.showHidden; F.render(); };

  /* stores screen: rename (same name = merge), hide */
  F.storesSheet = function () {
    var c = F.storeCounts(), hid = F.storeHidden(), list = F.storeList(true);
    S.form = { kind: 'stores' };
    var h = head('🏪 ' + t('החנויות שלנו'));
    h += '<div class="hint">' + t('לשנות שם: כותבים בשורה. לאחד כפילויות: נותנים לשתיהן אותו שם. המתג מסתיר חנות מהבחירה.') + '</div>';
    h += '<div class="card" id="storeRows">' + (list.length ? list.map(function (s) {
      var off = hid.indexOf(s) >= 0;
      return '<div class="strow' + (off ? ' off' : '') + '" data-old="' + esc(s) + '"><input value="' + esc(s) + '"><span class="n num">' + (c[s] || 0) + '</span><button class="toggle' + (off ? '' : ' on') + '" data-a="storeVis" aria-label="' + t('להציג') + '"></button></div>';
    }).join('') : '<div class="empty">' + t('עוד אין חנויות. הן נלמדות במצב סופר.') + '</div>') + '</div>';
    F.sheet(h);
  };
  F.A.storesSheet = function () { F.close(); F.storesSheet(); };
  F.A.storeVis = function (el) { el.classList.toggle('on'); el.closest('.strow').classList.toggle('off', !el.classList.contains('on')); };
  F.saveStores = function () {
    var map = {}, hid = [];
    [].forEach.call(document.querySelectorAll('#storeRows .strow'), function (r) {
      var o = r.getAttribute('data-old'), n = norm(r.querySelector('input').value) || o;
      if (n !== o) map[o] = n;
      if (!r.querySelector('.toggle').classList.contains('on') && hid.indexOf(n) < 0) hid.push(n);
    });
    F.close();
    var ps = [F.setSet(S.shared, 'storeHidden', hid)];
    if (Object.keys(map).length) {
      var fix = function (x) { var a = F.placesOf(x), b = []; a.forEach(function (p) { p = map[p] || p; if (b.indexOf(p) < 0) b.push(p); }); return a.join(',') === b.join(',') ? null : b.join(', '); };
      ['shopping', 'staples'].forEach(function (tab) { S.shared.live(tab).forEach(function (x) { var v = fix(x); if (v != null) ps.push(S.shared.update(tab, x, { place: v })); }); });
      var pr = F.prices(), changed = false;
      Object.keys(pr).forEach(function (k) { Object.keys(pr[k]).forEach(function (s) { if (map[s]) { var cur = pr[k][map[s]]; if (!cur || String(cur[1]) < String(pr[k][s][1])) pr[k][map[s]] = pr[k][s]; delete pr[k][s]; changed = true; } }); });
      if (changed) ps.push(F.setSet(S.shared, 'prices', pr));
      var cur = F.ps('superStore', ''); if (map[cur]) ps.push(F.setSet(S.priv, 'superStore', map[cur]));
    }
    F.run(Promise.all(ps), t('נשמר ✓')).then(function () { F.render(); }).catch(function () {});
  };
  var _save = F.A.save;
  F.A.save = function () { if (S.form && S.form.kind === 'stores') return F.saveStores(); return _save.apply(this, arguments); };

  /* store suggestions when entering supermarket mode: learned stores first */
  var _ss = F.superStores;
  F.superStores = function () {
    var hid = F.storeHidden(), out = F.storeList(false);
    _ss().forEach(function (s) { if (out.indexOf(s) < 0 && hid.indexOf(s) < 0) out.push(s); });
    return out.slice(0, 10);
  };

  /* supermarket mode: here / not in this store / staples you can get here */
  F.vSuper = function () {
    var store = F.ps('superStore', ''), q = String(S.superQ || '').trim().toLowerCase();
    var open = F.shopItems().filter(function (i) { return !i.done; }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'he'); });
    var est = 0, known = 0; open.forEach(function (i) { var p = F.priceOf(i.name, store), v = p.here || (p.all[0] && p.all[0].v) || 0; if (v) { est += v * (num(i.qty) || 1); known++; } });
    var h = F.topbar('🛒 ' + (store ? esc(store) : t('בסופר')));
    h += '<div class="superon"><div class="grow">' + tf('חסרים {n}', { n: open.length }) + (known ? '<div class="s" style="font-weight:400;font-size:13px">' + esc(tf('בערך {a} ל־{k} מוצרים עם מחיר', { a: money(est, 'ILS', 0), k: known })) + '</div>' : '') + '</div><button class="btn" style="margin:0;width:auto;padding:0 16px;height:42px;white-space:nowrap" data-a="superOff">' + t('סיימתי ✓') + '</button></div>';
    h += '<input id="superQ" style="margin-top:12px" placeholder="🔍 ' + t('חיפוש ברשימה…') + '" value="' + esc(S.superQ || '') + '" autocomplete="off">';
    h += '<div id="superBody">' + F.superBody(open, q, store) + '</div>';
    h += '<form class="addline" data-f="shopAdd"><input name="q" placeholder="' + t('שכחנו משהו? להוסיף…') + '" autocomplete="off"><button class="go" type="submit">+</button></form>';
    if (S.superUndo) h += '<div class="undobar"><span class="grow">✓ ' + esc(S.superUndo.name) + '</span><button class="link" data-a="superUndo">' + t('בטל') + '</button></div>';
    return h;
  };
  F.superBody = function (open, q, store) {
    var here = open, away = [];
    if (store) { here = []; open.forEach(function (i) { var pl = F.placesOf(i); (!pl.length || pl.indexOf(store) >= 0 ? here : away).push(i); }); }
    var h = '<div class="card" id="superList">' + F.superRows(here, q, store) + '</div>';
    var awayF = away.filter(function (i) { return !q || String(i.name).toLowerCase().indexOf(q) >= 0; });
    if (away.length) h += '<details class="sect"' + (q && awayF.length ? ' open' : '') + '><summary><span>🏪 ' + t('לא בסופר הזה') + '</span><span class="pill wh">' + away.length + '</span></summary><div class="card">' + (awayF.length ? F.superRows(awayF, '', store, true) : '<div class="empty">' + t('לא מצאתי.') + '</div>') + '</div></details>';
    if (store) {
      var inList = {}; open.forEach(function (i) { if (i.stapleId) inList[i.stapleId] = 1; inList['n:' + String(i.name).toLowerCase()] = 1; });
      var hid = F.stapleHidden();
      var sts = S.shared.live('staples').filter(function (s) { return hid.indexOf(s.id) < 0 && F.placesOf(s).indexOf(store) >= 0 && !inList[s.id] && !inList['n:' + String(s.name).toLowerCase()] && (!q || String(s.name).toLowerCase().indexOf(q) >= 0); })
        .sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'he'); });
      if (sts.length) h += '<details class="sect"' + (q ? ' open' : '') + '><summary><span>📦 ' + t('קבועים שיש פה ולא ברשימה') + '</span><span class="pill wh">' + sts.length + '</span></summary><div class="card">' + sts.map(function (s) {
        return '<div class="row"><span style="font-size:22px">' + esc(s.emoji || catOf(F.SHOPCATS, s.category)[1]) + '</span><div class="grow"><div class="t">' + esc(s.name) + '</div></div><button class="plusbtn" data-a="stapleToggle" data-id="' + esc(s.id) + '">+</button></div>';
      }).join('') + '</div></details>';
    }
    return h;
  };
  var _rows = F.superRows;
  F.superRows = function (list, q, store, showPlace) {
    var h = _rows(list, q, store);
    if (!showPlace) return h;
    list.forEach(function (i) { var pl = F.placesOf(i).join(' / '); if (pl) h = h.replace('data-a="superChk" data-id="' + esc(i.id) + '"></button>', 'data-a="superChk" data-id="' + esc(i.id) + '"></button>').replace('<div class="t">' + esc(i.name), '<div class="t">' + esc(i.name) + ' <span class="muted" style="font-weight:400;font-size:13px">· ' + esc(pl) + '</span>'); });
    return h;
  };
  /* search inside supermarket mode re-renders all sections */
  document.addEventListener('input', function (ev) {
    if (ev.target.id !== 'superQ') return;
    ev.stopImmediatePropagation();
    S.superQ = ev.target.value; var box = $('superBody'); if (!box) return;
    var open = F.shopItems().filter(function (i) { return !i.done; }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'he'); });
    box.innerHTML = F.superBody(open, S.superQ.trim().toLowerCase(), F.ps('superStore', ''));
  }, true);
  /* checking in supermarket mode teaches where the item is bought */
  var _chk = F.A.superChk;
  F.A.superChk = function (el) {
    var store = F.ps('superStore', ''), id = el.getAttribute('data-id'), it = S.shared.find('shopping', id);
    if (store && it) {
      var pl = F.placesOf(it), ps = [];
      if (pl.indexOf(store) < 0) ps.push(S.shared.update('shopping', it, { place: store }));
      var sp = it.stapleId && S.shared.find('staples', it.stapleId);
      if (sp && F.placesOf(sp).indexOf(store) < 0) ps.push(S.shared.update('staples', sp, { place: F.placesOf(sp).concat([store]).join(', ') }));
      if (ps.length) Promise.all(ps).catch(function () {});
    }
    return _chk.apply(this, arguments);
  };

  /* money: rarely-used buttons go into "⋯ more" at the bottom */
  F.moneyMore = function () {
    var app = $('app'); if (!app || S.view !== 'money') return;
    var picks = [].slice.call(app.querySelectorAll(':scope > [data-a=recList], :scope > label.btn')).concat([].slice.call(app.querySelectorAll('[data-a=sumOpen]')));
    if (!picks.length) return;
    var d = document.createElement('details'); d.className = 'more'; d.innerHTML = '<summary>⋯ ' + t('עוד') + '</summary>';
    picks.forEach(function (el) {
      var g = el.parentNode; el.style.margin = ''; el.classList.add('wh'); el.classList.remove('mint'); d.appendChild(el);
      if (g && g.classList && g.classList.contains('grid2') && g.children.length === 1) { g.style.display = 'block'; }
    });
    app.appendChild(d);
  };
  var _r = F.render;
  F.render = function () {
    var open = !!document.querySelector('#app details.more[open]');
    _r.apply(this, arguments);
    try { F.moneyMore(); } catch (e) {}
    if (open) { var d = document.querySelector('#app details.more'); if (d) d.open = true; }
  };
})();
