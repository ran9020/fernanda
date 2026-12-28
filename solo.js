/* Fernanda · alone or together. "Alone" only hides what needs two people; nothing is deleted, and switching back shows it all again */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'איך משתמשים בפרננדה?': '¿Cómo usan Fernanda?', 'לבד': 'Sola/o', 'ביחד': 'Juntos',
    'לבד: בלי חלוקת הוצאות, חובות ומשימות של אחרים. שום דבר לא נמחק, ואפשר לחזור לביחד בכל רגע.': 'Sola/o: sin gastos compartidos, deudas ni tareas de otros. No se borra nada y se puede volver cuando quieras.',
    'ביחד: הוצאות משותפות, מי חייב למי ומשימות אחד לשני.': 'Juntos: gastos compartidos, quién le debe a quién y tareas para el otro.'
  });
  var css = [
    /* two-people controls: expense splitting, task owner tabs, shared money tab, monthly settling */
    '[data-a=expNew],[data-a=toShared],[data-a=toPersonal],[data-a=settleDay],[data-a=sbudgetSet],[data-a=copyTasksToggle]', '.seg button[data-a=mt][data-t=shared]', '[data-a=libCat][data-v=together]', '.chips [data-v=together]',
    '.card.debt,.debt', '.busyrow,.ag[data-k=busy],.crow.k-busy'
  ].map(function (s) { return s.split(',').map(function (x) { return 'html.solo ' + x; }).join(',') + '{display:none!important}'; }).join('') + 'html.solo .seg:has(>[data-a=tt]){display:none!important}' +
    '.solo2{display:grid;gap:8px}.solo2 .chips{margin:0}.solo2 .hint{margin:0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var _members = F.members, _member = F.member, peek = false;
  /* nobody chose: a home with one person is "alone", and turns into "together" when someone joins */
  F.solo = function () { if (!S.priv || !S.ready) return false; var v = F.ps('solo', null); return v === 'yes' ? true : v === 'no' ? false : _members().length < 2; };
  F.members = function () { var a = _members(), me; if (peek || !F.solo()) return a; me = F.me(); return a.filter(function (m) { return m.email === me; }); };
  /* names on older rows still come from the full list */
  F.member = function (email) { var p = peek; peek = true; try { return _member(email); } finally { peek = p; } };
  /* opening something that was already split shows everyone in it, so saving never changes the split by accident */
  ['expenseForm', 'recForm'].forEach(function (n) {
    var f = F[n]; if (!f) return;
    F[n] = function (e) { var others = e && e.shares && Object.keys(e.shares).some(function (k) { return k !== F.me(); }); if (others) peek = true; return f.apply(this, arguments); };
  });
  var _close = F.close; F.close = function () { peek = false; return _close.apply(this, arguments); };

  var _all = F.allTasks;
  F.allTasks = function () { var a = _all.apply(this, arguments), me; if (!F.solo()) return a; me = F.me(); return a.filter(function (x) { return x.kind !== 's' || x.owner === me || x.owner === 'all'; }); };
  ['shared', 'debt'].forEach(function (k) { var T = F.TILES[k], ok = T && T.ok; if (T) T.ok = function () { return !F.solo() && (!ok || ok()); }; });
  if (F.TILES.act) { var _ok = F.TILES.act.ok; F.TILES.act.ok = function () { return !F.solo() && (!_ok || _ok()); }; }
  /* saving the board while alone keeps the cards that are only hidden */
  var _set = F.setSet;
  F.setSet = function (book, key, val) {
    if (key === 'board' && Array.isArray(val) && F.solo()) {
      var old = F.ps('board', null); if (typeof old === 'string') { try { old = JSON.parse(old); } catch (e) { old = null; } }
      if (Array.isArray(old)) val = val.concat(old.filter(function (x) { return x && /^(shared|debt|act)$/.test(x.t) && !val.some(function (y) { return y.t === x.t; }); }));
    }
    return _set(book, key, val);
  };
  /* only the notifications that can arrive */
  var types = F.PUSH_TYPES;
  if (Array.isArray(types)) Object.defineProperty(F, 'PUSH_TYPES', { configurable: true, get: function () { return F.solo() ? types.filter(function (x) { return !/^(task|done|expense|comment|settle)$/.test(x[0]); }) : types; }, set: function (v) { types = v; } });

  var _r = F.render;
  F.render = function () {
    var on = F.solo(); document.documentElement.classList.toggle('solo', on);
    if (on) { if (S.moneyTab === 'shared') S.moneyTab = 'all'; if (S.tasksTab !== 'all') S.tasksTab = 'all'; }
    return _r.apply(this, arguments);
  };

  /* the examples in the add window, without the shared one */
  var _add = F.addSheet;
  F.addSheet = function () {
    var r = _add.apply(this, arguments);
    if (F.solo()) [].forEach.call(document.querySelectorAll('#sheet input[placeholder]'), function (i) { i.placeholder = i.placeholder.replace(/ (משותף|compartido|mitá)(?=\s|$)/i, ''); });
    return r;
  };

  var _rows = F.setRows;
  F.setRows = function () {
    var R = _rows.apply(this, arguments), on = F.solo();
    var b = function (v, txt) { return '<button class="chip' + ((v === 'yes') === on ? ' on' : '') + '" data-a="soloSet" data-v="' + v + '">' + t(txt) + '</button>'; };
    (R.groups.me = R.groups.me || []).unshift('<div class="row"><div class="grow solo2"><span>' + (on ? '🙋' : '👫') + ' ' + t('איך משתמשים בפרננדה?') + '</span><div class="chips">' + b('yes', 'לבד') + b('no', 'ביחד') + '</div><div class="hint">' + t(on ? 'לבד: בלי חלוקת הוצאות, חובות ומשימות של אחרים. שום דבר לא נמחק, ואפשר לחזור לביחד בכל רגע.' : 'ביחד: הוצאות משותפות, מי חייב למי ומשימות אחד לשני.') + '</div></div></div>');
    return R;
  };
  F.A.soloSet = function (el) {
    var v = el.getAttribute('data-v'), one = _members().length < 2; if (!S.priv) return;
    /* alone in a home of one is the default: leave it open, so that someone who joins is seen right away */
    F.run(F.setSet(S.priv, 'solo', v === 'yes' && one ? '' : v)).catch(function () {});
    S.payers = null; F.render(); F.settings();
  };
})();
