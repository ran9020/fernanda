/* Fernanda · forms: the same forms and fields, calmer. Drawings instead of emoji, the fields used less often wait behind "more",
   and every task and reminder can pick a drawing (needs home.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, { 'עוד פרטים': 'Más detalles', 'ציור למשימה': 'Dibujo', 'לפי השם': 'Según el nombre', 'בלי ציור': 'Sin dibujo', 'להחליף': 'Cambiar', 'לבחור': 'Elegir', 'מתעדכנת': 'Actualizando', 'הצלחה': 'Logro', 'לפי אירוע': 'Por evento', 'נעים להכיר': 'Mucho gusto' });
  var X = F.X, box = $('sheet'); if (!box) return;
  var EMO = /^\s*(?:(?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\u{1F3FB}-\u{1F3FF}\uFE0F\u200D♀♂]*\s*)+(?=[^\s\uFE0F\u200D])/u, TAIL = /(\S)\s+(?:\p{Extended_Pictographic}[\u{1F3FB}-\u{1F3FF}\uFE0F]*\s*)+$/u;
  /* these keep their emoji: it is what they are about */
  var KEEP = '[data-a=react],[data-a=habitTap],[data-a=ferEmoji],[data-a=hAdd],[data-a=chip][data-n=habit],[data-a=chip][data-n=emoji],.htile,.nx,textarea,select,.hs-s,.big-e,[data-a=shopCat],[data-a=stapleCat],#catsBox';
  var strip = function (root) {
    [].forEach.call(root.querySelectorAll('.lbl,.sheet-h .h-font,.btn,.seg button,.chip,.row,.hint,.swrow'), function (e) {
      if (e.closest(KEEP)) return;
      [].forEach.call(e.childNodes, function (n) { one(n, e); if (n.nodeType === 1 && /^(SPAN|DIV|B)$/.test(n.tagName) && !n.closest(KEEP)) [].forEach.call(n.childNodes, function (m) { one(m, n); }); });
    });
  };
  var one = function (n, e) {
    if (n.nodeType !== 3 || !n.nodeValue.trim()) return; var v = n.nodeValue, w = v.replace(EMO, function (m) { return /[✓✕✔↩⚠]/.test(m) ? m : ''; }); if (e.classList.contains('h-font') || e.parentNode && e.parentNode.classList && e.parentNode.classList.contains('sheet-h')) w = w.replace(TAIL, '$1'); if (w !== v) n.nodeValue = w;
  };
  var MENU = { shopQuick: 'super', expAny: 'bills', incomeNew: 'income', habitPick: 'habit', taskNew: 'task', calNew: 'meet', remNew: 'bell' }, SETS = { me: 'fernanda', home: 'home', money: 'income', cats: 'gift', shop: 'super', notif: 'bell', conn: 'meet', data: 'file' };
  IC.task = IC.task || '<rect x="6" y="6" width="28" height="28" rx="9" fill="#F2CF5B"/><path d="M13 20.500l5 5 9.500-11" fill="none" stroke="#2B211E" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>';
  var pass = function () {
    var sh = box.querySelector('.sheet'); if (!sh) return;
    [].forEach.call(sh.querySelectorAll('.menu button'), function (b) { var e = b.querySelector('.e'), k = MENU[b.getAttribute('data-a')]; if (e && k && !e.firstElementChild) e.innerHTML = X.pic(k, 36); });
    [].forEach.call(sh.querySelectorAll('.irow[data-v] .ic'), function (e) { var k = SETS[e.parentNode.getAttribute('data-v')]; if (k && !e.firstElementChild) { e.innerHTML = X.pic(k, 32); e.style.background = 'none'; } });
    [].forEach.call(sh.querySelectorAll('[data-a=catChip]'), function (b) { if (b.querySelector('svg,.n-emo')) return; var inc = S.form && S.form.mk === 'income', k = S.form && S.form.kind, L = k === 'shop' || k === 'staple' ? F.SHOPCATS : inc ? F.INCOME : F.CATS, id = b.getAttribute('data-v'), c = catOf(L, id); if (c[0] !== id) return; b.classList.add('catp'); b.innerHTML = X.N(X.cpic(id, L, 26)) + '<span>' + esc(t(c[2])) + '</span>'; });
    var hd = sh.querySelector('.sheet-h .h-font'); if (hd && !hd.firstElementChild && /^(✅|☑️|⏰|🛒)$/.test(hd.textContent.trim())) hd.innerHTML = X.pic({ '🛒': 'super', '⏰': 'bell' }[hd.textContent.trim()] || 'task', 32);
    strip(sh); more(sh); artRow(); tidy(sh);
  };
  /* settings rows with a switch: the emoji sits one level deeper. Placeholders lose theirs too */
  var deep = function (n, e) { [].forEach.call(n.childNodes, function (c) { one(c, e); if (c.nodeType === 1 && !c.closest(KEEP)) deep(c, e); }); };
  var tidy = function (r) {
    [].forEach.call(r.querySelectorAll('.row'), function (e) { if (e.querySelector(':scope > .toggle') && !e.closest(KEEP)) deep(e, e); });
    [].forEach.call(r.querySelectorAll('input[placeholder]'), function (i) { var a = i.placeholder, b = a.replace(EMO, ''); if (b !== a) i.placeholder = b; });
    [].forEach.call(r.querySelectorAll('.chip[data-n=habit]'), function (e) { [].forEach.call(e.childNodes, function (c) { one(c, e); }); });
    [].forEach.call(r.querySelectorAll('.card > div > div,.card > div,.card span'), function (e) { if (e.childElementCount === 0 && /איך משתמשים|Cómo/.test(e.textContent)) one(e.firstChild, e); });
  };
  /* the categories window and small windows on top live outside the sheet */
  new MutationObserver(function (L) { L.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && /^(catsBox|ovl)$/.test(n.id)) try { strip(n); tidy(n); [].forEach.call(n.querySelectorAll('.ctabs button,.sheet-h .h-font'), function (b) { one(b.firstChild, b); }); } catch (e) {} }); }); }).observe(document.body, { childList: true });
  var app_ = $('app'); if (app_) new MutationObserver(function () { [].forEach.call(app_.querySelectorAll('.oldview input[placeholder],.oldview .empty'), function (i) { if (i.placeholder) { var b = i.placeholder.replace(EMO, ''); if (b !== i.placeholder) i.placeholder = b; } }); }).observe(app_, { childList: true, subtree: true });

  /* everything from the first of these labels on goes behind one button, unless something is already filled in */
  var FROM = { exp: ['event'], money: ['methodBox'], task: ['repeat'] };
  var more = function (sh) {
    var f = S.form; if (!f || !FROM[f.kind] || sh.querySelector('details.nmore') || sh.querySelector('.viewsheet')) return;
    var key = FROM[f.kind][0], el = sh.querySelector('[name="' + key + '"],#' + key + ',[data-chips="' + key + '"]'); if (!el) return; while (el && el.parentNode !== sh) el = el.parentNode; if (!el) return;
    var st = el.previousElementSibling; if (!st || !st.classList.contains('lbl')) st = el;
    var d = document.createElement('details'), n = st, L = []; d.className = 'nmore'; d.innerHTML = '<summary>' + t('עוד פרטים') + '</summary>';
    while (n) { if (n.matches('[data-a=taskDel],[data-a=expDel],[data-a=moneyDel],.thread,[data-f=comment]') || /Del$/.test(n.getAttribute('data-a') || '')) break; if (n.classList.contains('lbl') && n.nextElementSibling && n.nextElementSibling.querySelector && n.nextElementSibling.querySelector('[data-f=comment]')) break; L.push(n); n = n.nextElementSibling; }
    sh.insertBefore(d, st); L.forEach(function (q) { d.appendChild(q); });
    var r = f.e || f.m || (f.x && (f.x.raw || f.x)); d.open = !!(r && (r.event || r.method || r.recId || (r.files && r.files.length) || r.note || (f.x && (f.x.repeat || f.x.note))) || (d.querySelector('[name=event]') || {}).value || (d.querySelector('[name=note]') || {}).value);
  };

  /* ---------- shopping: tapping a name opens its form at once, in the list, in supermarket mode and in the regular products ---------- */
  F.A.shopEdit = function (el) { var it = S.shared.find('shopping', el.getAttribute('data-id')); if (it) F.shopForm(it); };
  F.A.stapleEdit = function (el) { var sp = S.shared.find('staples', el.getAttribute('data-id')); if (sp) F.shopForm(null, sp); };
  var rows0 = F.superRows;
  F.superRows = function () { return rows0.apply(this, arguments).replace(/(data-a="superChk" data-id="([^"]*)"><\/button><span[^>]*>[^<]*<\/span><div class="grow")>/g, '$1 role="button" tabindex="0" data-a="shopEdit" data-id="$2">'); };
  var shop0 = F.shopForm;
  F.shopForm = function (it, staple) {
    var r = shop0.apply(this, arguments), sh = box.querySelector('.sheet'); if (!sh || !it) return r;
    var d = document.createElement('details'), th = sh.querySelector('[data-thread]'), mk = sh.querySelector('[data-a=makeStaple]'), del = sh.querySelector('[data-a=shopDel]'); d.className = 'nmore';
    d.innerHTML = '<summary>' + t('עוד פרטים') + '</summary>' + (it.addedBy && !F.solo() ? '<div class="lbl">' + t('הוסיף/ה') + ': ' + esc(F.member(it.addedBy).name) + '</div>' : '') + '<button class="btn wh" data-a="nBought">' + t(it.done ? 'לא נקנה' : 'נקנה') + '</button>';
    if (mk) d.appendChild(mk);
    if (th) { d.appendChild(th.previousElementSibling); d.appendChild(th); d.open = F.comments('shop:' + it.id).length > 0; }
    sh.insertBefore(d, del); return r;
  };
  F.A.nBought = function () { var it = S.form && S.form.it; if (!it) return; F.close(); F.shopToggle(it.id); };
  box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing && S.form && /^(shop|staple)$/.test(S.form.kind) && /^(name|emoji)$/.test(e.target.name || '') ) { e.preventDefault(); F.saveShop(); } });

  /* ---------- the drawing of a task ---------- */
  var PICK = ['health', 'clean', 'bills', 'basket', 'super', 'gift', 'cake', 'trip', 'ride', 'book', 'home', 'pets', 'litter', 'plant', 'lelit', 'nesp', 'tami', 'soda', 'ninja', 'wear', 'fun', 'coffee', 'food', 'meet', 'star', 'heart', 'dog', 'tabby', 'bicolor', 'chi', 'stitch', 'lmug'];
  var HOME = /^(litter|lelit|nesp|tami|soda|ninja|dog|tabby|bicolor|chi|stitch)$/;
  var artRow = X.artRow = function () {
    var f = S.form, sh = box.querySelector('.sheet'); if (!sh || !f || !/^(task|rem)$/.test(f.kind)) return; var i = sh.querySelector('input[name=title]'); if (!i) return;
    var e = sh.querySelector('.artrow'), k = f.nart == null ? X.taskArt(i.value) : f.nart === 'none' || f.nart === 'auto' ? (f.nart === 'auto' ? X.guessArt(i.value) : '') : f.nart, key = k + '|' + f.nart + '|' + !!f.nopen; if (e && e.getAttribute('data-k') === key) return;
    if (!e) { e = document.createElement('div'); e.className = 'nx artrow'; i.parentNode.insertBefore(e, i.nextSibling); } e.setAttribute('data-k', key);
    var L = PICK.filter(function (q) { return ART2.has(q) && (!HOME.test(q) || X.has(q)) && (q !== 'lmug' || X.has('leo')); });
    e.innerHTML = X.N('<button type="button" class="arto" data-a="nArtOpen" aria-expanded="' + !!f.nopen + '"><span class="artp">' + (k ? X.pic(k, 34) : '') + '</span><span class="grow">' + t('ציור למשימה') + '</span><span class="s">' + t(k ? 'להחליף' : 'לבחור') + '</span></button>' + (f.nopen ? '<div class="ics">' + L.map(function (q) { return '<button type="button" data-a="nArt" data-v="' + q + '" class="' + (q === k ? 'on' : '') + '" aria-pressed="' + (q === k) + '">' + X.pic(q, 34) + '</button>'; }).join('') + '</div><div class="chips"><button type="button" class="chip" data-a="nArt" data-v="auto">' + t('לפי השם') + '</button><button type="button" class="chip" data-a="nArt" data-v="none">' + t('בלי ציור') + '</button></div>' : ''));
  };
  F.A.nArtOpen = function () { S.form.nopen = !S.form.nopen; artRow(); };
  F.A.nArt = function (el) { S.form.nart = el.getAttribute('data-v'); S.form.nopen = false; artRow(); };
  box.addEventListener('input', function (e) { if (e.target.name === 'title') artRow(); });
  var keep = function (fn, pub) { return function () { var f = S.form, i = box.querySelector('input[name=title]'), v = i ? i.value.trim() : ''; if (f && f.nart != null && v && X.taskArt(v) !== (f.nart === 'none' ? '' : f.nart)) { if (f.nart === 'auto') { var pr = [S.shared, S.priv]; pr.forEach(function (b) { if (!b) return; var m = Object.assign({}, F.getSet(b, 'taskArt', {}) || {}), q = v.toLowerCase().replace(/\s+/g, ' ').slice(0, 60); if (m[q]) { delete m[q]; F.setSet(b, 'taskArt', m).catch(function () {}); } }); } else X.saveArt(v, f.nart, pub && f.owner !== F.me()).catch(function () {}); } return fn.apply(this, arguments); }; };
  F.saveTask = keep(F.saveTask, true); if (F.saveRem) F.saveRem = keep(F.saveRem, false);

  var busy = false;
  try { new MutationObserver(function () { if (busy) return; busy = true; try { pass(); } catch (e) { console.warn(e); } setTimeout(function () { busy = false; }, 0); }).observe(box, { childList: true, subtree: true }); } catch (e) {}
})();
