/* Fernanda · v5: Fernanda steps back (plain, useful lines; no character tile) */
(function () {
  var css = [
    '.fl{color:var(--muted);font-size:14px;margin:10px 4px 0;text-align:start}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- plain lines instead of the character's jokes ---------- */
  var PLAIN = {
    taskAdded: ['המשימה נוספה ✓', 'Tarea agregada ✓'], taskGiven: ['נשלח ל־{who} ✓', 'Se la pasaste a {who} ✓'],
    expenseAdded: ['נשמר: {amt}', 'Guardado: {amt}'], shopAdded: ['נוסף לרשימה: {item}', 'Agregado a la lista: {item}'],
    noTasks: ['אין משימות להיום', 'No hay tareas para hoy'], empty: ['אין משימות משותפות', 'No hay tareas compartidas'],
    shopEmpty: ['הרשימה ריקה', 'La lista está vacía'], allDone: ['הכול בוצע להיום ✓', 'Todo hecho por hoy ✓'],
    overdue: ['{n} משימות באיחור', '{n} tareas atrasadas'], overBudget: ['חרגת מהתקציב ב־{amt}', 'Te pasaste del presupuesto por {amt}'],
    nearBudget: ['נוצלו {pct}% מהתקציב', 'Usaste el {pct}% del presupuesto'],
    reminder: ['הפוש מגיע בין {time} ל־{time5}.', 'El aviso llega entre {time} y {time5}.']
  };
  F.line = function (ctx, vars) {
    var p = PLAIN[ctx]; if (!p) return { he: '', es: '' };
    var fill = function (s) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return vars && vars[k] != null ? vars[k] : ''; }); };
    return { he: fill(p[0]), es: fill(p[1]) };
  };
  F.ferHtml = function (line) {
    var s = line ? (F.lang === 'es' ? line.es : line.he) : '';
    return s ? '<div class="fl">' + esc(s) + '</div>' : '';
  };
  /* empty states: one plain sentence and the next step */
  F.emptyStates = function () {
    var app = $('app'); if (!app) return;
    var cfg = { tasks: ['אין משימות', '+ ' + t('משימה'), 'taskNew'], money: ['אין רשומות החודש', '+ ' + t('הוספה'), 'addSheet'] }[S.view];
    if (!cfg) return;
    [].forEach.call(app.querySelectorAll('.empty'), function (e) {
      if (e.getAttribute('data-x')) return; e.setAttribute('data-x', 1);
      e.outerHTML = '<div class="emptyx"><p>' + esc(t(cfg[0])) + '</p><button class="btn wh" style="width:auto;padding:0 18px;margin:0 auto" data-a="' + cfg[2] + '">' + esc(cfg[1]) + '</button></div>';
    });
  };
  /* the character tile leaves the board (still in the library) */
  var _def = F.boardDefault;
  if (_def) F.boardDefault = function () { return _def.apply(this, arguments).filter(function (x) { return x.t !== 'fer'; }); };
  var _board = F.board;
  F.board = function () {
    var b = _board.apply(this, arguments);
    if (S.priv && !store.get('fer.bv5')) {
      store.set('fer.bv5', '1');
      var n = b.filter(function (x) { return x.t !== 'fer'; });
      if (n.length !== b.length) { b = n; try { F.boardSave(b); } catch (e) {} }
    }
    return b;
  };

  /* celebrations: one language only */
  var _cel = F.celebrate;
  F.celebrate = function () { var r = _cel.apply(this, arguments); [].forEach.call(document.querySelectorAll('#celebrate .alt'), function (x) { x.remove(); }); return r; };
})();

/* ---------- paste in the add sheet: a screenshot becomes an expense, text goes into the line ---------- */
(function () {
  var _as = F.addSheet;
  F.addSheet = function () {
    var r = _as.apply(this, arguments);
    var imp = document.querySelector('#sheet #anyFile'); var lab = imp && imp.closest('label');
    if (lab && !document.querySelector('#sheet [data-a=addPaste]')) {
      var g = document.createElement('div'); g.className = 'grid2'; g.style.marginTop = '12px';
      lab.parentNode.insertBefore(g, lab);
      g.innerHTML = '<button class="btn wh" style="margin:0" data-a="addPaste">📋 ' + t('הדבקה') + '</button>';
      lab.style.margin = '0'; g.appendChild(lab);
    }
    return r;
  };
  var useImage = function (blob) {
    F.close();
    if (F.members().length > 1 && store.get('fer.expScope') !== 'priv') F.expenseForm(null); else F.moneyForm(null, 'expense');
    setTimeout(function () { F.readReceipt(new File([blob], 'screenshot.png', { type: blob.type || 'image/png' }), true); }, 150);
  };
  var useText = function (txt) {
    txt = String(txt || '').trim();
    if (!txt) { F.toast(t('הלוח ריק. מעתיקים צילום מסך או טקסט ואז מדביקים')); return; }
    var q = $('quickQ'); if (!q) return;
    q.value = txt.replace(/\s*\n\s*/g, ', ').slice(0, 300); q.focus(); q.dispatchEvent(new Event('input', { bubbles: true }));
  };
  F.A.addPaste = function () {
    var fail = function () { F.toast(t('אין גישה ללוח. לחיצה ארוכה בשורה למעלה ← הדבקה')); var q = $('quickQ'); if (q) q.focus(); };
    if (!navigator.clipboard) return fail();
    (navigator.clipboard.read ? navigator.clipboard.read() : Promise.reject()).then(function (items) {
      for (var i = 0; i < items.length; i++) {
        var it = items[i], img = (it.types || []).filter(function (x) { return /^image\//.test(x); })[0];
        if (img) return it.getType(img).then(useImage);
        if ((it.types || []).indexOf('text/plain') >= 0) return it.getType('text/plain').then(function (b) { return b.text(); }).then(useText);
      }
      useText('');
    }).catch(function () { (navigator.clipboard.readText ? navigator.clipboard.readText() : Promise.reject()).then(useText, fail); });
  };
  /* pasting a screenshot straight into the line works too */
  document.addEventListener('paste', function (ev) {
    if (ev.target.id !== 'quickQ') return; var cd = ev.clipboardData;
    if (cd && cd.files && cd.files.length && /^image\//.test(cd.files[0].type)) { ev.preventDefault(); useImage(cd.files[0]); }
  });
})();

/* ---------- "my Fernanda": each user can set their own picture (in-app, and a try at the home-screen icon) ---------- */
(function () {
  F.ferPic = function () { return S.priv ? F.ps('ferPic', '') || '' : store.get('fer.pic') || ''; };
  var shrink = function (file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var n = 180, c = document.createElement('canvas'); c.width = n; c.height = n; var x = c.getContext('2d');
        x.fillStyle = '#FDF3E7'; x.fillRect(0, 0, n, n);
        var s = Math.min(img.width, img.height), sx = (img.width - s) / 2, sy = (img.height - s) / 2;
        x.drawImage(img, sx, sy, s, s, 0, 0, n, n); URL.revokeObjectURL(url);
        ok(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { URL.revokeObjectURL(url); no(new Error('img')); };
      img.src = url;
    });
  };
  /* home-screen icon: point the touch icon and the manifest at the user's picture */
  var _ai = F.applyIcon;
  F.applyIcon = function () {
    var p = F.ferPic();
    if (!p) return _ai ? _ai.apply(this, arguments) : null;
    var l = document.querySelector('link[rel=apple-touch-icon]'); if (l) l.href = p;
    try {
      var m = { name: 'Fernanda', short_name: 'Fernanda', start_url: location.pathname, display: 'standalone', background_color: '#FDF3E7', theme_color: '#9D2E37', icons: [{ src: p, sizes: '180x180', type: 'image/jpeg', purpose: 'any' }] };
      var ml = document.querySelector('link[rel=manifest]'); if (ml) ml.href = URL.createObjectURL(new Blob([JSON.stringify(m)], { type: 'application/manifest+json' }));
    } catch (e) {}
  };
  F.ferPicSheet = function () {
    S.form = { kind: 'ferpic' };
    var p = F.ferPic();
    var h = head('🖼️ ' + t('פרננדה שלי'), false);
    h += '<div style="text-align:center;margin:8px 0 14px">' + (p ? '<img src="' + p + '" alt="" style="width:120px;height:120px;border-radius:28px;object-fit:cover">' : '<div style="font-size:72px">' + F.ferFace(110) + '</div>') + '</div>';
    h += '<label class="btn" style="cursor:pointer">📷 ' + (p ? t('להחליף תמונה') : t('להעלות תמונה או סטיקר')) + '<input type="file" id="ferPicFile" accept="image/*" style="display:none"></label>';
    if (p) h += '<button class="btn wh" data-a="ferPicDel">' + t('לחזור לאימוג׳י') + '</button>';
    h += '<div class="hint">' + t('רק אצלך. מופיעה בתוך האפליקציה, ואפשר לנסות גם כאייקון:') + '</div>';
    h += '<div class="card" style="font-size:14px;line-height:1.7">' + t('1. למחוק את פרננדה ממסך הבית.') + '<br>' + t('2. לפתוח את הלינק בספארי ולהיכנס.') + '<br>' + t('3. שיתוף ← הוספה למסך הבית.') + '<br>' + t('4. בהגדרות ← התראות, להפעיל שוב פוש (התקנה חדשה צריכה אישור חדש).') + '</div>';
    h += '<div class="hint">' + t('אם האייקון נשאר הרגיל, אייפון לא קיבל אותו. בתוך האפליקציה התמונה תעבוד בכל מקרה.') + '</div>';
    F.sheet(h);
  };
  F.A.ferPicSheet = function () { F.ferPicSheet(); };
  F.A.ferPicDel = function () { F.run(F.setSet(S.priv, 'ferPic', '')).then(function () { store.del ? store.del('fer.pic') : store.set('fer.pic', ''); location.reload(); }).catch(function () {}); };
  document.addEventListener('change', function (ev) {
    if (ev.target.id !== 'ferPicFile') return; var f = ev.target.files && ev.target.files[0]; ev.target.value = ''; if (!f) return;
    shrink(f).then(function (d) {
      store.set('fer.pic', d);
      return F.run(F.setSet(S.priv, 'ferPic', d), t('נשמר ✓')).then(function () { F.applyIcon(); F.ferPicSheet(); });
    }).catch(function () { F.toast(t('לא הצלחתי לקרוא את התמונה')); });
  });
  /* settings: a row under "me & home" */
  var _sr = F.setRows;
  if (_sr) F.setRows = function () {
    var R = _sr.apply(this, arguments), p = F.ferPic();
    (R.groups.me = R.groups.me || []).unshift('<button class="row" style="width:100%" data-a="ferPicSheet"><span class="grow" style="text-align:start">🖼️ ' + t('פרננדה שלי') + '</span>' + (p ? '<img src="' + p + '" alt="" style="width:30px;height:30px;border-radius:8px;object-fit:cover">' : '<span>' + F.ferFace(28) + '</span>') + '<span class="muted">›</span></button>');
    return R;
  };
  /* celebrations without a GIF show the picture instead of the emoji */
  var _cel = F.celebrate;
  F.celebrate = function () {
    var r = _cel.apply(this, arguments), p = F.ferPic(), big = document.querySelector('#celebrate .box .big-e');
    if (p && big) big.innerHTML = '<img src="' + p + '" alt="" style="width:110px;height:110px;border-radius:26px;object-fit:cover">';
    return r;
  };
  /* apply as early as possible (before "Add to Home Screen") and again once the private book is loaded */
  try { F.applyIcon(); } catch (e) {}
  var _as = F.afterSync;
  F.afterSync = function () { var r = _as ? _as.apply(this, arguments) : null; try { var p = F.ps('ferPic', ''); if (p && p !== store.get('fer.pic')) store.set('fer.pic', p); F.applyIcon(); } catch (e) {} return r; };
})();
