/* Fernanda · guests: edit the guest guide from here (Wi-Fi, phones, details, password), with no file to upload.
   The guide is an encrypted page that this home already has online. The details and the page's key are encrypted with the guests' password and written to one cell of a
   small sheet that anyone with the link can read; the guide reads that cell. So a change shows at once, and an old password stops opening the new details.
   Nothing about a home is in this public file (needs home.js, corner.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'מדריך האורחים': 'La guía para visitas', 'לערוך את מדריך האורחים': 'Editar la guía para visitas', 
    'מדביקים פעם אחת את הקישור שהאורחים מקבלים, כולל הסיסמה שבסוף. אחרי זה עורכים הכול מכאן.': 'Peguen una sola vez el link que reciben las visitas, con la contraseña del final. Después se edita todo desde acá.', 'הקישור לאורחים': 'El link para las visitas', 'לחבר': 'Conectar', 'מחבר…': 'Conectando…', 'הקישור לא נפתח. כדאי להעתיק אותו שוב, עד הסוף.': 'El link no se abrió. Cópienlo de nuevo, completo.', 'המדריך מחובר ✓': 'Guía conectada ✓',
    'להעתיק': 'Copiar', 'הועתק ✓': 'Copiado ✓', 'לפתוח': 'Abrir', 'הקישור נפתח בלי להקליד סיסמה.': 'El link se abre sin escribir la contraseña.', 'אחרי השמירה הראשונה יופיע כאן קישור חדש לשליחה.': 'Después de guardar por primera vez va a aparecer acá el link nuevo para mandar.',
    'שם הרשת': 'Nombre de la red', 'סיסמת ה־Wi-Fi': 'Contraseña del Wi-Fi', 'טלפונים': 'Teléfonos', 'על הבית': 'Sobre la casa', 'מה שנשאר ריק לא מופיע לאורחים. מספיק לכתוב בשפה אחת, אבל אז כולם רואים אותה.': 'Lo que queda vacío no les aparece a las visitas. Alcanza con un idioma, pero entonces todos ven ese.', 'עוד שפות': 'Más idiomas',
    'חניה ותחבורה': 'Estacionamiento y transporte', 'כשהמגירה של ארגז החול מלאה': 'Cuando se llena el cajón del arenero', 'מגבות ומצעים': 'Toallas y sábanas', 'מים רותחים': 'Agua hirviendo', 'כמה זמן לחכות למים חמים': 'Cuánto esperar el agua caliente', 'מזגן': 'Aire acondicionado', 'טלוויזיה': 'Tele', 'כביסה': 'Lavarropas', 'זבל ומיחזור': 'Basura y reciclaje', 'לפני שעוזבים': 'Antes de irse',
    'סיסמה לאורחים': 'Contraseña para las visitas', 'להציע סיסמה חדשה': 'Proponer una nueva', 'אחרי שינוי צריך לשלוח לאורחים את הקישור החדש. הקישור הקודם כבר לא יראה את הפרטים.': 'Si la cambian, hay que mandar el link nuevo. El anterior ya no muestra los datos.', 'הסיסמה צריכה לפחות 12 תווים, ולא רק מספרים': 'La contraseña necesita 12 caracteres o más, y no solo números',
    'כל האוטומציות של הבית מחוברות ✓': 'Todas las automatizaciones de la casa están conectadas ✓', 'הקוד של הבית לא מתאים': 'El código de la casa no coincide', 'שומר…': 'Guardando…', 'נשמר. האורחים כבר רואים את זה ✓': 'Guardado. Las visitas ya lo ven ✓', 'לא נשמר. בדקו את החיבור ונסו שוב.': 'No se guardó. Revisen la conexión y prueben de nuevo.', 'גוגל לא הרשה לפתוח את הפרטים לאורחים. נסו שוב.': 'Google no permitió abrir los datos a las visitas. Prueben de nuevo.', 'להתנתק מהמדריך': 'Desconectar la guía', 'להתנתק? המדריך נשאר באוויר, רק העריכה מכאן נסגרת.': '¿Desconectar? La guía sigue en línea, solo se cierra la edición desde acá.'
  });
  var X = F.X, N = X.N, btn = X.btn, book = X.book, SH = 'https://sheets.googleapis.com/v4/spreadsheets', DR = 'https://www.googleapis.com/drive/v3/files/';
  /* rows about the home that can be filled here: ['house/Laundry', 'כביסה']. Ran, 31.12: not in Fernanda for now, so empty. Answers already saved are kept */
  var ASK = [];
  var WORDS = 'apple bagel beach berry bird boat bread brick bridge brush cactus camel candle carrot castle cherry cloud clover cocoa coral corn cotton daisy dance dolphin donkey drum eagle falcon feather fern fig flute forest fox garden garlic ginger giraffe grape guitar hammock harbor hazel hippo honey island ivory jacket jasmine jelly jungle kettle kite koala ladder lagoon lamp lemon lilac lime lion lotus mango maple marble meadow melon mint mirror moon mosaic mustard nectar noodle oasis ocean olive onion orange orchid otter owl paint palm panda papaya parrot peach peanut pepper piano picnic pillow planet plum pocket pony poppy potato puzzle quilt rabbit radio rain raven ribbon river rocket sail salad sand sesame shell silver sofa spoon star sugar summer sunset tango teapot tiger tomato tulip turtle velvet violet waffle walnut willow window yogurt zebra'.split(' ');

  /* ---------- the lock: the same steps as in the guide's own page ---------- */
  var ROUNDS = 1e6, te = new TextEncoder(), un = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }, b64 = function (u) { var s = ''; u.forEach(function (c) { s += String.fromCharCode(c); }); return btoa(s); };
  var norm = function (s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-\u2010-\u2015]/g, ''); };
  var keyOf = function (pw, salt, n, use) { return crypto.subtle.importKey('raw', te.encode(norm(pw)), 'PBKDF2', false, ['deriveKey']).then(function (k) { return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: n }, k, { name: 'AES-GCM', length: 256 }, false, [use]); }); };
  /* one text: rounds.salt.iv.data */
  var lock = function (pw, o) { var s = crypto.getRandomValues(new Uint8Array(16)), v = crypto.getRandomValues(new Uint8Array(12)); return keyOf(pw, s, ROUNDS, 'encrypt').then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: v }, k, te.encode(JSON.stringify(o))); }).then(function (d) { return [ROUNDS, b64(s), b64(v), b64(new Uint8Array(d))].join('.'); }); };
  var unlock = function (pw, txt) { var p = String(txt).split('.'); return keyOf(pw, un(p[1]), +p[0], 'decrypt').then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(p[2]) }, k, un(p[3])); }).then(function (d) { return JSON.parse(new TextDecoder().decode(d)); }); };
  var pick = function (m) { var a = new Uint32Array(1), top = Math.floor(4294967296 / m) * m; do crypto.getRandomValues(a); while (a[0] >= top); return a[0] % m; };
  var newPw = function () { var w = [], x; while (w.length < 4) { x = WORDS[pick(WORDS.length)]; if (w.indexOf(x) < 0) w.push(x); } return w.join('-') + '-' + (100 + pick(900)); };
  var weak = function (p) { p = norm(p); return p.length < 12 || /^\d+$/.test(p) || new Set(p).size < 6; };

  /* ---------- the page and the sheet ---------- */
  var got = function () { var g = book() ? F.getSet(book(), 'guestGuide', null) : null; return g && g.url && g.k ? g : null; };
  var page = function (url) { return fetch(url, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('page'); return r.text(); }).then(function (h) { return JSON.parse(new DOMParser().parseFromString(h, 'text/html').getElementById('blob').textContent); }); };
  var cell = function (id) { return fetch('https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?tqx=out:json&headers=0&range=A1&t=' + Date.now(), { credentials: 'omit', cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('sheet'); return r.text(); }).then(function (s) { return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)).table.rows[0].c[0].v; }); };
  var link = function (g) { return g.url + '#k=' + encodeURIComponent(norm(g.pw)) + (g.id && g.id !== g.pid ? '&s=' + g.id : ''); };
  var connect = function (txt) {
    var m = String(txt || '').trim().match(/^(https:\/\/[^#?\s]+)#(\S+)$/), q = {}, g; if (!m) return Promise.reject(new Error('link'));
    m[2].split('&').forEach(function (p) { var i = p.indexOf('='); q[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); }); if (!q.k) return Promise.reject(new Error('link'));
    return page(m[1]).then(function (b) {
      g = { url: m[1], pw: q.k, id: q.s || b.id || '', pid: b.id || '', a: {} };
      var own = function () { return b.w ? unlock(q.k, b.w).then(function (o) { return { k: o.k, a: {} }; }) : Promise.reject(new Error('pw')); };
      return g.id ? cell(g.id).then(function (c) { return unlock(q.k, c); }).catch(own) : own();
    }).then(function (o) { g.k = o.k; g.a = o.a || {}; return g; });
  };
  var openToAll = function (g) {
    var P = DR + g.id + '/permissions?sendNotificationEmail=false', add = function (b) { return F.gfetch(P, { method: 'POST', body: b }); };
    return add({ type: 'anyone', role: 'reader' }).then(function () { return Promise.all(F.others().map(function (m) { return add({ type: 'user', role: 'writer', emailAddress: m.email }).catch(function () {}); })); }, function (e) { if (e.auth) throw e; e.open = 1; throw e; }).then(function () { g.pub = 1; });
  };
  var save = function (g) {
    var p = g.id ? Promise.resolve() : F.gfetch(SH, { method: 'POST', body: { properties: { title: 'Fernanda – מדריך האורחים' }, sheets: [{ properties: { title: 'guide' } }] } }).then(function (j) { g.id = j.spreadsheetId; g.pub = 0; return F.setSet(book(), 'guestGuide', g); });
    return p.then(function () { return lock(g.pw, { k: g.k, a: g.a }); })
      .then(function (c) { return F.gfetch(SH + '/' + g.id + '/values/A1?valueInputOption=RAW', { method: 'PUT', body: { values: [[c]] } }); })
      .then(function () { return g.pub ? 0 : openToAll(g); })
      .then(function () { return F.setSet(book(), 'guestGuide', g); }).then(function () { return F.setSet(book(), 'guideUrl', link(g)); });
  };

  /* ---------- the window ---------- */
  var fld = function (n, ph, v, o) { return '<label class="lab" style="display:block">' + ph + '<input class="fld" name="' + n + '" value="' + esc(v == null ? '' : v) + '" autocomplete="off" autocapitalize="none" spellcheck="false" ' + (o || '') + ' style="margin-top:6px;color:var(--ink)"></label>'; };
  var area = function (n, ph, v, dir) { return '<label class="lab" style="display:block">' + ph + '<textarea class="fld" name="' + n + '" rows="2" dir="' + dir + '" style="margin-top:6px;color:var(--ink);height:auto;padding:12px 18px;line-height:1.4;resize:vertical">' + esc(v || '') + '</textarea></label>'; };
  var val = function (n) { var e = document.querySelector('#sheet [name="' + n + '"]'); return e ? String(e.value || '').trim() : ''; };
  var people = function (g) { var L = F.members().map(function (m) { return m.name; }), old = {}; (g.a.tel || []).forEach(function (r) { old[r[0]] = r[1]; if (L.indexOf(r[0]) < 0) L.push(r[0]); }); if (!L.length) L.push(F.auth().name || ''); return L.map(function (n) { return [n, old[n] || '']; }); };
  var draw = function () {
    var g = got(), h; S.form = { kind: 'nGuide' };
    if (!g) h = '<section class="card">' + t('מדביקים פעם אחת את הקישור שהאורחים מקבלים, כולל הסיסמה שבסוף. אחרי זה עורכים הכול מכאן.') + '</section>' + fld('u', t('הקישור לאורחים'), '', 'type="url" dir="ltr" placeholder="https://"') + btn('nGuideIn', t('לחבר'), 'big');
    else {
      var a = g.a || {}, x = a.x || {}, es = F.lang === 'es', main = es ? 2 : 0; S.form.tel = people(g);
      h = '<section class="card">' + (g.pub ? '<b>' + t('הקישור לאורחים') + '</b><p dir="ltr" style="overflow-wrap:anywhere;margin:6px 0;font-size:14px" id="glink">' + esc(link(g)) + '</p>' + btn('nGuideCopy', t('להעתיק'), 'chip on') + ' <a class="chip" style="display:inline-flex;align-items:center;min-height:44px;color:var(--ink);text-decoration:none" target="_blank" rel="noopener" href="' + esc(link(g)) + '">' + t('לפתוח') + '</a><p class="s" style="margin:8px 0 0">' + t('הקישור נפתח בלי להקליד סיסמה.') + '</p>' : t('אחרי השמירה הראשונה יופיע כאן קישור חדש לשליחה.')) + '</section>' +
        '<h2>Wi-Fi</h2>' + fld('wifi', t('שם הרשת'), a.wifi, 'dir="ltr"') + fld('wpw', t('סיסמת ה־Wi-Fi'), a.wpw, 'dir="ltr"') +
        '<h2>' + t('טלפונים') + '</h2>' + S.form.tel.map(function (r, i) { return fld('tel' + i, esc(r[0]), r[1], 'type="tel" dir="ltr"'); }).join('') +
        (!ASK.length ? '' : '<h2>' + t('על הבית') + '</h2><p class="lab">' + t('מה שנשאר ריק לא מופיע לאורחים. מספיק לכתוב בשפה אחת, אבל אז כולם רואים אותה.') + '</p>' + ASK.map(function (q, i) { var v = x[q[0]] || [], L = [['עברית', 'rtl'], ['English', 'ltr'], ['Español', 'ltr']]; return area('x' + i + '_' + main, t(q[1]), v[main], L[main][1]) + '<details class="gmore"><summary class="link inl" style="font-family:inherit;cursor:pointer;padding:10px 0">' + t('עוד שפות') + '</summary>' + [0, 1, 2].filter(function (j) { return j !== main; }).map(function (j) { return area('x' + i + '_' + j, L[j][0], v[j], L[j][1]); }).join('') + '</details>'; }).join('')) +
        '<h2>' + t('סיסמה לאורחים') + '</h2>' + fld('pw', t('אחרי שינוי צריך לשלוח לאורחים את הקישור החדש. הקישור הקודם כבר לא יראה את הפרטים.'), g.pw, 'dir="ltr"') + btn('nGuidePw', t('להציע סיסמה חדשה'), 'link mid') + btn('nGuideSave', t('שמירה'), 'big') + btn('nGuideOut', t('להתנתק מהמדריך'), 'link mid');
    }
    F.sheet(X.head(t('מדריך האורחים')) + N('<div class="!nx">' + h + '<p class="lab" id="gmsg" role="status" style="min-height:1.5em;font-weight:700"></p></div>'));
  };
  var msg = function (s) { var e = $('gmsg'); if (e) { e.textContent = s; if (s) e.scrollIntoView({ block: 'nearest' }); } }, busy = function (el, on) { if (el) el.disabled = on; };
  F.guideOn = function () { return !!got(); }; F.guideGot = got;
  F.A.nGuide = function () {
    draw(); var g = got(); if (!g || !g.id || g.pid === g.id) return;
    /* once the page itself knows the sheet, the link gets shorter */
    page(g.url).then(function (b) { if (b.id !== g.id) return; g.pid = b.id; return F.setSet(book(), 'guestGuide', g).then(function () { return F.setSet(book(), 'guideUrl', link(g)); }).then(function () { var e = $('glink'); if (e) { e.textContent = link(g); e.parentNode.querySelector('a').href = link(g); } }); }).catch(function () {});
  };
  /* the link already saved for the guests connects the guide by itself, once. Whoever disconnected stays disconnected */
  F.guideAuto = function () {
    if (got() || !book() || F.getSet(book(), 'guestGuide', null)) return Promise.resolve(); var u = F.getSet(book(), 'guideUrl', '');
    return /^https:\/\/[^#]+#\S*k=/.test(u || '') ? connect(u).then(function (g) { if (g.id) g.pub = 1; return F.setSet(book(), 'guestGuide', g); }) : Promise.resolve();
  };
  /* everything about the home, for the people who live here: a second file next to the guide, locked with a code of its own. The guests' link doesn't open it.
     The code arrives once in a link (#home=…), is tried, and is then kept in the home's shared settings */
  var HC = 'fer.hcode', store = F.store || { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
  var clean = function (c) { return String(c || '').toLowerCase().replace(/[^a-z2-7]/g, ''); };
  (function () { var m = (location.hash || '').match(/^#home=([\w-]+)$/); if (!m) return; store.set(HC, clean(m[1])); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} })();
  F.homeRead = function () {
    var g = got(), b = book(), wait = clean(store.get(HC)), have = b ? clean(F.getSet(b, 'homeCode', '')) : ''; if (!g || !b || !(wait || have)) return Promise.resolve(null);
    var open = function (c) { return fetch(new URL('home.json', g.url).href, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('home'); return r.json(); }).then(function (o) { return crypto.subtle.digest('SHA-256', te.encode(c)).then(function (h) { return crypto.subtle.importKey('raw', h, 'AES-GCM', false, ['decrypt']); }).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(o.v) }, k, un(o.d)); }); }).then(function (d) { return JSON.parse(new TextDecoder().decode(d)); }); };
    if (!wait || wait === have) { if (wait) store.set(HC, null); return open(have); }
    return open(wait).then(function (d) { return F.setSet(b, 'homeCode', wait).then(function () { store.set(HC, null); F.toast(t('כל האוטומציות של הבית מחוברות ✓'), 4000); return d; }); }, function (e) { if (e && e.name === 'OperationError') { store.set(HC, null); F.toast(t('הקוד של הבית לא מתאים'), 4000); } if (have) return open(have); throw e; });
  };
  F.homeWaits = function () { return !!store.get(HC); };
  /* the words of the guide itself, for the smart home page. They are read as data, nothing in them is run */
  F.guideRead = function () {
    var g = got(); if (!g) return Promise.resolve(null);
    return page(g.url).then(function (b) { return crypto.subtle.importKey('raw', un(g.k), 'AES-GCM', false, ['decrypt']).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(b.v) }, k, un(b.d)); }); }).then(function (d) {
      var s = new TextDecoder().decode(d), i = s.indexOf('const S=['), j = s.indexOf('const TEL', i); if (i < 0 || j < 0) throw new Error('shape');
      return JSON.parse(s.slice(i + 8, j).trim().replace(/;$/, '').replace(/\.map\(\(\[a,b\]\)=>\[\[a,a,a\],b\]\)/g, ''));
    });
  };
  F.A.nGuideIn = function (el) { busy(el, true); msg(t('מחבר…')); connect(val('u')).then(function (g) { if (g.id) g.pub = 1; return F.setSet(book(), 'guestGuide', g); }).then(function () { if (F.guidePull) F.guidePull(1); draw(); F.toast(t('המדריך מחובר ✓')); }).catch(function (e) { busy(el, false); if (e && e.auth) { F.handleErr(e); return; } msg(t('הקישור לא נפתח. כדאי להעתיק אותו שוב, עד הסוף.')); }); };
  F.A.nGuideCopy = function (el) { var s = $('glink').textContent; navigator.clipboard.writeText(s).then(function () { el.textContent = t('הועתק ✓'); setTimeout(function () { el.textContent = t('להעתיק'); }, 2000); }, function () { getSelection().selectAllChildren($('glink')); }); };
  F.A.nGuidePw = function () { document.querySelector('#sheet [name=pw]').value = newPw(); };
  F.A.nGuideOut = function () { if (confirm(t('להתנתק? המדריך נשאר באוויר, רק העריכה מכאן נסגרת.'))) F.setSet(book(), 'guestGuide', {}).then(draw, F.handleErr); };
  F.A.nGuideSave = function (el) {
    var g = JSON.parse(JSON.stringify(got())), pw = val('pw'), x = {}, a; if (weak(pw)) { msg(t('הסיסמה צריכה לפחות 12 תווים, ולא רק מספרים')); return; }
    a = { wifi: val('wifi'), wpw: val('wpw'), tel: S.form.tel.map(function (r, i) { return [r[0], val('tel' + i)]; }).filter(function (r) { return r[1]; }) };
    ASK.forEach(function (q, i) { var v = [0, 1, 2].map(function (j) { return val('x' + i + '_' + j); }); if (v.some(Boolean)) x[q[0]] = v; }); Object.keys((g.a || {}).x || {}).forEach(function (k) { if (!ASK.some(function (q) { return q[0] === k; })) x[k] = g.a.x[k]; });
    a.x = x; g.a = a; g.pw = pw; busy(el, true); msg(t('שומר…'));
    save(g).then(function () { if (S.form && S.form.kind === 'nGuide' && $('gmsg')) draw(); F.toast(t('נשמר. האורחים כבר רואים את זה ✓'), 4000); }).catch(function (e) { busy(el, false); if (e && e.auth) { F.handleErr(e); return; } msg(t(e && e.open ? 'גוגל לא הרשה לפתוח את הפרטים לאורחים. נסו שוב.' : 'לא נשמר. בדקו את החיבור ונסו שוב.')); });
  };
})();
