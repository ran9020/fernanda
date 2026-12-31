/* Fernanda · steps: an iPhone Shortcut sends steps per day, and they fill a habit in your own private sheet.
   The address of the mailbox is kept in the shared sheet and each key in its owner's private sheet, never in this file */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'צעדים מהאייפון': 'Pasos del iPhone', 'מחובר': 'Conectado', 'לא מחובר': 'Sin conectar',
    'הצעדים נכנסים לבד להרגל "צעדים". רק לך רואים אותם בפרננדה.': 'Los pasos entran solos al hábito "Pasos". En Fernanda solo los ves vos.',
    'שלב ראשון, פעם אחת לכל הבית: מדביקים כאן את הכתובת של תיבת הצעדים.': 'Primer paso, una sola vez para toda la casa: pegá acá la dirección del buzón de pasos.',
    'זו לא כתובת של תיבת צעדים': 'Esa no es la dirección de un buzón de pasos', 'התיבה לא עונה. לבדוק שהגישה היא Anyone.': 'El buzón no responde. Revisá que el acceso sea Anyone.',
    'לחבר את האייפון שלי': 'Conectar mi iPhone', 'יעד יומי של {n} צעדים, אפשר לשנות מתי שרוצים.': 'Meta diaria de {n} pasos, la podés cambiar cuando quieras.',
    'עוד לא הגיע כלום מהאייפון.': 'Todavía no llegó nada del iPhone.', 'הגיע לאחרונה: {t}': 'Última vez: {t}', 'לבדוק עכשיו': 'Revisar ahora', 'לשנות את היעד': 'Cambiar la meta',
    'העתקת הכתובת שלי': 'Copiar mi dirección', 'הכתובת אישית. לא לשתף אותה.': 'La dirección es personal. No la compartas.', 'ניתוק': 'Desconectar', 'לנתק את הצעדים? ההרגל וההיסטוריה יישארו.': '¿Desconectar los pasos? El hábito y el historial quedan.', 'נותק': 'Desconectado', 'לא הצלחתי לנתק. לנסות שוב כשיש חיבור.': 'No se pudo desconectar. Probá de nuevo con conexión.',
    'קיצור הדרך': 'El atajo', 'שירוץ לבד': 'Que se ejecute solo',
    'הקיצור לא שלח נתונים. לבדוק שיש לו גישה לצעדים באפליקציית הבריאות.': 'El atajo no mandó datos. Revisá que tenga acceso a los pasos en Salud.',
    'מספר הימים ומספר הצעדים לא תואמים. לבדוק את Group By: Day.': 'Los días y los pasos no coinciden. Revisá "Agrupar por: Día".',
    'התאריך לא בפורמט הנכון. צריך yyyy-MM-dd.': 'La fecha no tiene el formato correcto. Tiene que ser yyyy-MM-dd.',
    'הצעדים לא הגיעו כמספר. לבדוק שנבחר Value.': 'Los pasos no llegaron como número. Revisá que esté elegido "Valor".',
    'אין חיבור לתיבת הצעדים כרגע.': 'No hay conexión con el buzón de pasos.', 'עודכן מהאייפון ✓': 'Actualizado desde el iPhone ✓'
  });

  var GOAL = 10000, busy = false, last = null;
  var url = function () { return String((S.shared && F.ss('stepsUrl', '')) || ''); };
  var conf = function () { return (S.priv && F.ps('steps', null)) || null; };
  var habit = function () { var c = conf(), h = c && S.priv.find('habits', c.habit); return h && !h.deleted ? h : null; };
  var ask = function (q) { return fetch(url() + '?k=' + encodeURIComponent(conf().key) + (q || '')).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error || 'steps'); return j; }); };
  var ERR = { empty: 'הקיצור לא שלח נתונים. לבדוק שיש לו גישה לצעדים באפליקציית הבריאות.', mismatch: 'מספר הימים ומספר הצעדים לא תואמים. לבדוק את Group By: Day.', date: 'התאריך לא בפורמט הנכון. צריך yyyy-MM-dd.', number: 'הצעדים לא הגיעו כמספר. לבדוק שנבחר Value.' };

  /* ---------- from the mailbox into the habit ---------- */
  var put = function (h, d, v) {
    var l = F.hlog(h.id, d);
    if (l && !l._r) return Promise.resolve();
    return l ? S.priv.update('habitlog', l, { count: v }) : S.priv.append('habitlog', { id: d + '_' + h.id, date: d, habit: h.id, count: v });
  };
  F.stepsPull = function () {
    if (busy || !url() || !habit()) return Promise.resolve(false);
    busy = true;
    return ask().then(function (j) {
      last = j; var h = habit(); if (!h) return false;
      var td = todayStr(), g = num(h.goal) || 1, was = F.hval(h.id, td), p = Promise.resolve(), n = 0;
      /* never lower a day, so a manual correction upwards stays */
      Object.keys(j.days).sort().forEach(function (d) { var v = num(j.days[d]); if (d <= td && v > F.hval(h.id, d)) { n++; p = p.then(function () { return put(h, d, v); }); } });
      if (!n) return true;
      return p.then(function () {
        F.cacheSave && F.cacheSave(); F.render();
        var v = F.hval(h.id, td);
        if (was < g && v >= g) { var o = { habit: t(h.name), v: F.hnum(h, v), goal: F.hnum(h, g), unit: F.hunit(h) }; F.celebrate(h.emoji || '👟', tf('{habit}: יעד!', o), F.line('habitGoal', o)); }
        return true;
      });
    }).then(function (r) { busy = false; return r; }, function (e) { busy = false; throw e; });
  };
  var _after = F.afterSync;
  F.afterSync = function () { var r = _after ? _after.apply(this, arguments) : null; F.stepsPull().catch(function () {}); return r; };

  /* five digits on both sides are wide for a small tile */
  var _tile = F.tileHtml;
  F.tileHtml = function (b) {
    var h = _tile.apply(this, arguments), y = b.t.indexOf('h:') === 0 && habit(); if (!y || b.t !== 'h:' + y.id) return h;
    var v = F.hval(y.id), c = function (n) { return num(n).toLocaleString('en-US'); };
    return h.replace(F.hpair(y, v), '<span dir="ltr" style="font-size:.72em">' + c(v) + '/' + c(y.goal) + '</span>');
  };

  /* ---------- the screen ---------- */
  var L = function (he, es) { return F.lang === 'es' ? es : he; };
  var A = function (en, es) { return '<b><bdi>' + (F.lang === 'es' ? es + ' (' + en + ')' : en) + '</bdi></b>'; };
  var ol = function (list) { return '<div class="card" style="margin-top:0"><ol style="margin:0;padding-inline-start:20px;line-height:1.65;font-size:14.5px">' + list.map(function (x) { return '<li style="margin:7px 0">' + x + '</li>'; }).join('') + '</ol></div>'; };
  var guide = function () {
    var find = A('Find Health Samples', 'Buscar muestras médicas'), get = A('Get Contents of URL', 'Obtener contenido de URL');
    return '<div class="lbl">1. ' + t('קיצור הדרך') + '</div>' + ol([
      L('פותחים את אפליקציית ' + A('Shortcuts') + ', לוחצים + וקוראים לקיצור Fernanda.', 'Abrí la app ' + A('Shortcuts', 'Atajos') + ', tocá + y llamá al atajo Fernanda.'),
      L('מוסיפים את הפעולה ' + find + ' וקובעים: ', 'Agregá la acción ' + find + ' y elegí: ') + '<br>' + [A('Type: Steps', 'Tipo: Pasos'), A('Start Date: is in the last 7 days', 'Fecha de inicio: en los últimos 7 días'), A('Group By: Day', 'Agrupar por: Día')].join('<br>') + '<br>' + L('ההגבלה ' + A('Limit') + ' כבויה.', A('Limit', 'Límite') + ' apagado.') + '<br>' + L('לא לבחור ב־' + A('Log Health Sample') + ', היא רושמת צעדים ולא קוראת אותם.', 'No elijas ' + A('Log Health Sample', 'Registrar muestra médica') + ': esa anota pasos, no los lee.'),
      L('מוסיפים את הפעולה ' + get + ' ומדביקים בה את הכתובת האישית מלמעלה.', 'Agregá la acción ' + get + ' y pegá tu dirección personal de arriba.'),
      L('פותחים את החץ שלה וקובעים ', 'Abrí la flecha y elegí ') + A('Method: POST', 'Método: POST') + L(' ו־', ' y ') + A('Request Body: JSON', 'Cuerpo: JSON') + '.',
      L('מוסיפים שדה ', 'Agregá un campo ') + A('Text', 'Texto') + L('. בצד שכתוב בו ', '. Donde dice ') + A('Key', 'Clave') + L(' כותבים ', ' escribí ') + '<b><bdi>dates</bdi></b>' + L('. לידו, באותה שורה, בערך בוחרים את המשתנה ', '. Al lado, en la misma fila, en el valor elegí la variable ') + A('Health Samples', 'Muestras médicas') + L(', לוחצים עליו ובוחרים ', ', tocala y elegí ') + A('Start Date', 'Fecha de inicio') + L('. פורמט התאריך: ', '. Formato de fecha: ') + A('Custom', 'Personalizado') + ' <b dir="ltr" style="white-space:nowrap">yyyy-MM-dd</b>.',
      L('מוסיפים עוד שדה ', 'Agregá otro campo ') + A('Text', 'Texto') + L(', וב־', ', y en ') + A('Key', 'Clave') + L(' כותבים ', ' escribí ') + '<b><bdi>steps</bdi></b>' + L(', עם אותו משתנה, והפעם בוחרים ', ', con la misma variable, y ahora elegí ') + A('Value', 'Valor') + '.',
      L('לוחצים ▶ ומאשרים כל מה שהאייפון שואל, כולל ', 'Tocá ▶ y aceptá todo lo que pregunte el iPhone, incluso ') + A('Always Allow', 'Permitir siempre') + L('. חוזרים לכאן ולוחצים "לבדוק עכשיו".', '. Volvé acá y tocá "Revisar ahora".')
    ]) + '<div class="lbl">2. ' + t('שירוץ לבד') + ' · iOS 27</div>' + ol([
      L('פותחים את הקיצור Fernanda לעריכה. בחלון התחתון, מעל רשימת הפעולות, לוחצים ', 'Abrí el atajo Fernanda para editarlo. En la ventana de abajo, arriba de la lista de acciones, tocá ') + A('Automation', 'Automatización') + L(' ובוחרים ', ' y elegí ') + A('App', 'App') + '.',
      L('בוחרים אפליקציה שפותחים פעם או פעמיים ביום, למשל מזג האוויר, ומסמנים ', 'Elegí una app que abras una o dos veces por día, por ejemplo Clima, y marcá ') + A('Is Opened', 'Se abre') + '.',
      L('לוחצים על החץ ליד הטריגר: ', 'Tocá la flecha al lado del disparador: ') + A('Automation', 'Automatización') + L(' דלוק, ', ' prendido, ') + A('Confirm Before Run', 'Confirmar antes de ejecutar') + L(' כבוי. שומרים, וזהו.', ' apagado. Guardá, y listo.')
    ]) + '<div class="lbl">2. ' + t('שירוץ לבד') + ' · iOS 26</div>' + ol([
      L('ב־Shortcuts עוברים ל־', 'En Atajos andá a ') + A('Automation', 'Automatización') + L(', לוחצים + ובוחרים ', ', tocá + y elegí ') + A('App', 'App') + '.',
      L('בוחרים אפליקציה שפותחים פעם או פעמיים ביום, מסמנים ', 'Elegí una app que abras una o dos veces por día, marcá ') + A('Is Opened', 'Se abre') + L(' ו־', ' y ') + A('Run Immediately', 'Ejecutar inmediatamente') + '.',
      A('Notify When Run', 'Notificar al ejecutar') + L(' נשאר כבוי. בוחרים את הקיצור Fernanda, וזהו.', ' queda apagado. Elegí el atajo Fernanda, y listo.')
    ]) + '<div class="hint">' + L('השמות יכולים להיות קצת אחרים בגרסת ה־iOS שלך.', 'Los nombres pueden variar un poco según tu versión de iOS.') + '</div>';
  };
  var when = function (ms) { var d = new Date(ms); return d.toLocaleString(F.lang === 'es' ? 'es' : 'he-IL', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }); };
  F.stepsSheet = function () {
    var h = '<div class="sheet-h"><span class="h-font" style="font-size:22px">👟 ' + t('צעדים מהאייפון') + '</span><button class="x" data-a="close">' + t('סגירה') + '</button></div>';
    var c = conf(), y = habit();
    if (!url()) {
      h += '<div class="hint">' + t('שלב ראשון, פעם אחת לכל הבית: מדביקים כאן את הכתובת של תיבת הצעדים.') + '</div><div class="field"><input name="stepsUrl" dir="ltr" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off"></div><button class="btn" data-a="stepsUrl">' + t('שמירה') + '</button>';
    } else if (!c || !y) {
      h += '<div class="card"><p style="margin:0">' + t('הצעדים נכנסים לבד להרגל "צעדים". רק לך רואים אותם בפרננדה.') + '</p><p class="muted" style="margin:8px 0 0">' + tf('יעד יומי של {n} צעדים, אפשר לשנות מתי שרוצים.', { n: GOAL.toLocaleString('en-US') }) + '</p></div><button class="btn" data-a="stepsOn">' + t('לחבר את האייפון שלי') + '</button>';
    } else {
      var td = todayStr(), msg = last && last.error ? '⚠️ ' + t(ERR[last.error] || last.error) : last && last.at ? tf('הגיע לאחרונה: {t}', { t: when(last.at) }) : t('עוד לא הגיע כלום מהאייפון.');
      h += '<div class="card"><div class="h-font num" style="font-size:30px" dir="ltr">' + F.hval(y.id, td).toLocaleString('en-US') + ' / ' + num(y.goal).toLocaleString('en-US') + '</div><div class="muted" id="stepsMsg">' + esc(msg) + '</div></div>' +
        '<button class="btn" data-a="stepsCheck">' + t('לבדוק עכשיו') + '</button><button class="btn wh" data-a="habitEdit" data-id="' + esc(y.id) + '">' + t('לשנות את היעד') + '</button>' +
        '<button class="btn wh" data-a="copyLink" data-v="' + esc(url() + '?k=' + c.key) + '">📋 ' + t('העתקת הכתובת שלי') + '</button><div class="hint">🔑 ' + t('הכתובת אישית. לא לשתף אותה.') + '</div>' + guide() +
        '<button class="btn wh" data-a="stepsOff" style="color:var(--bur)">' + t('ניתוק') + '</button>';
    }
    F.sheet(h); S.form = { kind: 'steps' };
    var sh = document.querySelector('#sheet .sheet'); if (sh && c && y) sh.classList.add('full');
  };
  var again = function () { if (S.form && S.form.kind === 'steps') F.stepsSheet(); };

  Object.assign(F.A, {
    stepsOpen: function () { F.stepsSheet(); if (conf() && url()) F.stepsPull().then(again, function () {}); },
    stepsUrl: function () {
      var u = fv('stepsUrl').split('?')[0];
      if (!/^https:\/\/script\.google\.com\/(a\/)?macros\/.+\/exec$/.test(u)) { F.toast(t('זו לא כתובת של תיבת צעדים'), 4000); return; }
      fetch(u).then(function (r) { return r.json(); }).then(function (j) {
        if (j.app !== 'Fernanda steps') { F.toast(t('זו לא כתובת של תיבת צעדים'), 4000); return; }
        F.run(setSet(S.shared, 'stepsUrl', u), t('נשמר')).then(again).catch(function () {});
      }, function () { F.toast(t('התיבה לא עונה. לבדוק שהגישה היא Anyone.'), 5000); });
    },
    stepsOn: function () {
      if (busy) return; busy = true;
      var key = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      var old = F.habits().filter(function (x) { return /^(צעדים|הליכה|pasos|steps)$/i.test(String(x.name).trim()) && num(x.goal) >= 1000; })[0], id = old ? old.id : uid();
      /* shown at home as a tile on the board */
      var p = old ? Promise.resolve() : S.priv.append('habits', { id: id, name: 'צעדים', emoji: '👟', goal: GOAL, unit: 'צעדים', step: 1000, fav: false, order: F.habits().length + 1, color: '#A9E2D0', quick: [{ l: '+1000', v: 1000 }] });
      F.run(p.then(function () { return setSet(S.priv, 'steps', { key: key, habit: id }); }).then(function () {
        var b = F.board(); if (!b.some(function (x) { return x.t === 'h:' + id; })) return setSet(S.priv, 'board', b.concat([{ t: 'h:' + id, s: 's' }]));
      })).then(function () { busy = false; last = null; again(); }, function () { busy = false; });
    },
    stepsCheck: function () {
      F.stepsPull().then(function () { again(); if (last && last.at && !last.error) F.toast(t('עודכן מהאייפון ✓')); }, function () { F.toast('⚠️ ' + t('אין חיבור לתיבת הצעדים כרגע.'), 4000); });
    },
    stepsOff: function () {
      if (!confirm(t('לנתק את הצעדים? ההרגל וההיסטוריה יישארו.'))) return;
      ask('&act=del').then(function () { return F.run(setSet(S.priv, 'steps', null), t('נותק')); }).then(function () { last = null; again(); }, function () { F.toast('⚠️ ' + t('לא הצלחתי לנתק. לנסות שוב כשיש חיבור.'), 4000); });
    }
  });

  var _rows = F.setRows;
  F.setRows = function () {
    var R = _rows.apply(this, arguments);
    if (S.priv && S.shared) (R.groups.conn = R.groups.conn || []).push('<button class="row" style="width:100%" data-a="stepsOpen"><span class="grow" style="text-align:start">👟 ' + t('צעדים מהאייפון') + '</span><span class="muted">' + (habit() ? t('מחובר') : '') + ' ›</span></button>');
    return R;
  };
})();
