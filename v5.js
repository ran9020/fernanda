/* Fernanda · v5: Fernanda steps back (plain, useful lines; no character tile) · your own favourite GIFs */
(function () {
  var css = [
    '.fl{color:var(--muted);font-size:14px;margin:10px 4px 0;text-align:start}',
    '.mygifs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}',
    '.mygifs .g{position:relative;border:2.5px solid var(--ink);border-radius:14px;overflow:hidden;aspect-ratio:1;background:#fff}',
    '.mygifs .g img,.mygifs .g video{width:100%;height:100%;object-fit:cover;display:block}',
    '.mygifs .g button{position:absolute;top:4px;inset-inline-end:4px;width:26px;height:26px;border-radius:50%;background:var(--ink);color:#fff;font-weight:900;line-height:1}',
    '.mygifs label{border:2.5px dashed var(--ink);border-radius:14px;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;cursor:pointer;text-align:center;font-size:13px;padding:6px}'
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

  /* ---------- favourite GIFs, kept on this phone ---------- */
  var DB = null;
  var db = function () {
    if (DB) return DB;
    DB = new Promise(function (ok, no) {
      var r = indexedDB.open('fer-gifs', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('g', { keyPath: 'id' }); };
      r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); };
    });
    return DB;
  };
  var tx = function (mode, fn) { return db().then(function (d) { return new Promise(function (ok, no) { var x = d.transaction('g', mode), s = x.objectStore('g'), out = fn(s); x.oncomplete = function () { ok(out && out.result); }; x.onerror = function () { no(x.error); }; }); }); };
  S.myGifs = [];
  F.loadGifs = function () {
    return tx('readonly', function (s) { return s.getAll(); }).then(function (all) {
      S.myGifs.forEach(function (g) { if (g.url) URL.revokeObjectURL(g.url); });
      S.myGifs = (all || []).map(function (g) { return { id: g.id, type: g.type, url: URL.createObjectURL(g.blob) }; });
      return S.myGifs;
    }).catch(function () { return []; });
  };
  F.loadGifs();
  var media = function (g, big) {
    var sty = big ? ' style="max-width:100%;max-height:220px;border-radius:18px;border:2.5px solid var(--ink)"' : '';
    return /^video/.test(g.type) ? '<video src="' + g.url + '" autoplay loop muted playsinline' + sty + '></video>' : '<img src="' + g.url + '" alt=""' + sty + '>';
  };
  F.myGifsHtml = function () {
    return '<div class="lbl">⭐ ' + t('הגיפים שלי') + '</div><div class="hint">' + t('בוואטסאפ: לחיצה ארוכה על GIF ← שמירה. אחר כך מוסיפים אותו מהגלריה. בחגיגות יופיעו בעיקר הגיפים שלך. נשמר בטלפון הזה.') + '</div>' +
      F.myGifsGrid();
  };
  F.myGifsGrid = function () {
    return '<div class="mygifs" id="myGifs">' + S.myGifs.map(function (g) { return '<div class="g">' + media(g) + '<button data-a="gifDel" data-id="' + esc(g.id) + '" aria-label="' + t('מחיקה') + '">×</button></div>'; }).join('') +
      '<label>＋<br>' + t('מהגלריה') + '<input type="file" id="gifFile" accept="image/gif,video/*,image/webp" multiple style="display:none"></label></div>';
  };
  var _gs = F.gifSheet;
  F.gifSheet = function () {
    var r = _gs.apply(this, arguments);
    var sh = document.querySelector('#sheet .sheet') || $('sheet'); if (sh) sh.insertAdjacentHTML('beforeend', F.myGifsHtml());
    return r;
  };
  var redraw = function () { var b = $('myGifs'); if (b) b.outerHTML = F.myGifsGrid(); };
  document.addEventListener('change', function (ev) {
    if (ev.target.id !== 'gifFile') return;
    var files = [].slice.call(ev.target.files || []); ev.target.value = ''; if (!files.length) return;
    var big = files.filter(function (f) { return f.size > 8e6; }); if (big.length) F.toast(t('קובץ גדול מדי (עד 8MB)'));
    files = files.filter(function (f) { return f.size <= 8e6; });
    tx('readwrite', function (s) { files.forEach(function (f) { s.put({ id: uid(), type: f.type || 'image/gif', blob: f, at: Date.now() }); }); })
      .then(F.loadGifs).then(function () { redraw(); F.toast(tf('נוספו {n} ⭐', { n: files.length })); }).catch(function () { F.toast(t('לא הצלחתי לשמור')); });
  });
  F.A.gifDel = function (el) { var id = el.getAttribute('data-id'); tx('readwrite', function (s) { s.delete(id); }).then(F.loadGifs).then(redraw).catch(function () {}); };
  /* celebrations: mostly your own GIFs, sometimes GIPHY */
  var _cel = F.celebrate;
  F.celebrate = function (emoji, title, line) {
    var r = _cel.apply(this, arguments);
    [].forEach.call(document.querySelectorAll('#celebrate .alt'), function (x) { x.remove(); });
    if (S.myGifs.length && F.ps('gifs', true) !== false && Math.random() < 0.75) {
      var g = S.myGifs[Math.floor(Math.random() * S.myGifs.length)], big = document.querySelector('#celebrate .box .big-e');
      if (big) big.outerHTML = '<div>' + media(g, true) + '</div>';
    }
    return r;
  };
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
