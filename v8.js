/* Fernanda · v8: the grain color wave, the drawings of each home, color palettes (needs look.js) */
'use strict';

(function () {
  if (!window.LOOK) return;
  var W = LOOK.wave;
  Object.assign(window.ES || {}, {
    'הציורים בבית שלנו': 'Los dibujos de casa', 'מה שתבחרו יופיע אצל כל מי שגר איתכם בבית. בלי בחירה מופיעים ציורים ניטרליים.': 'Lo que elijan lo ven todos los de la casa. Sin elegir, aparecen dibujos neutros.',
    'כלבה': 'Perra', 'חתול מפוספס': 'Gato rayado', 'חתול עם לבן': 'Gato con blanco', 'צ׳יוואווה': 'Chihuahua', 'מכונת אספרסו': 'Máquina de espresso', 'לוח טיסות': 'Tablero de vuelos',
    'הצבעים שלי': 'Mis colores', 'רק אצלך. לאחרים בבית יש צבעים משלהם.': 'Solo para vos. Los demás eligen los suyos.', 'בורדו': 'Bordó', 'ים': 'Mar', 'יער': 'Bosque', 'לילך': 'Lila', 'שקיעה': 'Atardecer', 'לק': 'Esmalte', 'צמח לשון': 'Sansevieria', 'ברומליה': 'Bromelia', 'כוס גלידה': 'Taza de helado', 'חישוק רקמה': 'Bastidor de bordado'
  });

  /* ---------- palettes: each one is a full set, so text stays readable. Areas are [card, wave, text] ---------- */
  var PAL = {
    bur: { n: 'בורדו', bg: '#F6EFE4', card: '#FFFBF5', ink: '#2B211E', lead: '#8E2B33', pop: '#F2CF5B', soft: '#EADFCF', dash: '#EFE5D7', muted: '#8C7D74', ora: '#E9A27F', oraS: '#EBC9AE',
      task: ['#F7DE85', '#F2CF5B', '#5A4206'], money: ['#CBD7A6', '#B8C98A', '#3A4A16'], shop: ['#C3D7F0', '#8FB4E3', '#1E3F66'], habit: ['#F3C6D6', '#EDAFC5', '#6E2343'] },
    sea: { n: 'ים', bg: '#EDF3F4', card: '#FBFDFD', ink: '#1A2A33', lead: '#1F5673', pop: '#F2CF5B', soft: '#D9E5E8', dash: '#DFE9EB', muted: '#637A83', ora: '#F0A585', oraS: '#F6D3C4',
      task: ['#F6E3A0', '#EFCF6B', '#544006'], money: ['#BFE0D4', '#8CCDB6', '#17493B'], shop: ['#BCD9EE', '#7FB6E0', '#173F63'], habit: ['#F6CFC2', '#EFA994', '#6E2C19'] },
    wood: { n: 'יער', bg: '#F3F1E6', card: '#FDFCF5', ink: '#222B20', lead: '#2F5D3A', pop: '#E8C558', soft: '#E3E3D0', dash: '#E9E8D8', muted: '#73775F', ora: '#E3A06F', oraS: '#EFD0B2',
      task: ['#F3E0A0', '#E8C865', '#53420A'], money: ['#C9DCAB', '#A6C47F', '#2E4A14'], shop: ['#C2DFD8', '#88C0B6', '#17463F'], habit: ['#F2D0BC', '#E3A888', '#6A3113'] },
    lilac: { n: 'לילך', bg: '#F4F0F7', card: '#FDFBFE', ink: '#2A2233', lead: '#6A3F8F', pop: '#F3D06A', soft: '#E6DDEE', dash: '#EBE4F1', muted: '#7D7189', ora: '#F0A9A0', oraS: '#F5D2CC',
      task: ['#F8E3A6', '#F3CF70', '#574207'], money: ['#C9E0CB', '#9CCBA4', '#24481F'], shop: ['#CBD3F5', '#9DACEC', '#29356F'], habit: ['#EBCBEC', '#D59ADB', '#5E2466'] },
    sun: { n: 'שקיעה', bg: '#FBEFE6', card: '#FFFAF5', ink: '#33201A', lead: '#B8402A', pop: '#F6B94A', soft: '#F2DFD0', dash: '#F5E5D9', muted: '#8B7065', ora: '#EE8A66', oraS: '#F6CBB4',
      task: ['#FBD9A0', '#F6B95F', '#5C3A05'], money: ['#DFE3AE', '#C2C878', '#434812'], shop: ['#D3D6EE', '#A5ACDC', '#33396F'], habit: ['#F4BFCB', '#E98CA4', '#6B1B33'] },
    lak: { n: 'לק', bg: '#F1F9F8', card: '#FCFEFD', ink: '#2B1F3A', lead: '#C7257A', pop: '#F5B83D', soft: '#DDEEED', dash: '#E2F0EF', muted: '#6B7480', ora: '#F58A4B', oraS: '#FBD0B4',
      task: ['#FBDDA0', '#F7B64E', '#5A3A05'], money: ['#D9EBA0', '#B4D651', '#3A4D0B'], shop: ['#AEE6EA', '#4CC7D3', '#0C4A52'], habit: ['#DCC8F0', '#A77BD1', '#45246B'] }
  };
  var P, pal = '';
  /* k of color a over color b */
  var mix = function (a, b, k) { var h = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }; return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(h(a, i) * k + h(b, i) * (1 - k)).toString(16)).slice(-2); }).join(''); };
  var OF = { tasks: 'task', next: 'task', cal: 'task', month: 'money', insight: 'money', debt: 'money', shared: 'money', shop: 'shop', streak: 'habit', habits: 'habit' };
  /* the room of every screen */
  var WALL = function (v) { return { tasks: P.task[0], money: P.money[0], shop: P.shop[0], habits: P.oraS }[v] || P.habit[0]; };
  var room = function (v) {
    var w = WALL(v), day = v === 'habits' && S.habDay ? S.habDay : todayStr(), bud = num(F.ps('budget', 0)), left = 1;
    try { left = bud ? 1 - F.allTotal(F.periodOf(todayStr())) / bud : .5; } catch (e) {}
    var td = v === 'tasks' && F.todayTasks ? F.todayTasks().filter(function (x) { return !x.done; }) : [];
    return ROOMS.draw({
      v: v, rtl: F.lang !== 'es', wall: mix(w, P.card, .8), floor: mix(P.ora, mix(w, P.card, .7), .35), lead: P.lead, light: mix(P.shop[1], P.card, .6), accent: P.shop[1], bloom: P.habit[1], art: F.homeArt(),
      budget: left, boardTitle: t('היום'), boardEmpty: t('הכול בוצע ✨'), tasks: td.map(function (x) { return [x.time || '', x.title]; }),
      habits: v === 'habits' ? F.habits().map(function (h) { return { k: F.hval(h.id, day) / (num(h.goal) || 1), color: h.color || P.shop[0], e: h.emoji || '' }; }) : []
    });
  };

  var css = '' +
    /* the wave behind the top of every screen */
    '#v8top{position:absolute;top:0;left:0;right:0;height:calc(var(--rh) + var(--safe-t));padding-top:var(--safe-t);background:var(--rw);overflow:hidden;pointer-events:none;border-radius:0 0 34px 34px}' +
    '#app .top{position:relative}#app .icon-btn,#app .avatar{background:var(--card)}html body #app .title,html body #app .logo{font-size:27px}' +
    'html:not(.r-today) #app .top{margin-bottom:calc(var(--rh) - 80px + 4px)}.r-today #app .dhead{height:calc(var(--rh) - 80px);margin:0 2px 18px!important;padding-top:10px;display:flex;flex-direction:column;align-items:flex-start;gap:2px}' +
    /* cards: flat light tints, dark text, room to breathe */
    '.board{gap:14px!important;margin-top:18px!important}.tile{padding:13px 15px!important}.tile::before{display:none}' +
    'html body .tile.tile[data-t]{background:var(--card)!important;color:var(--ink)!important}.tile .tfill{display:none!important}.tile .tl{font-weight:600;color:var(--muted)}.tile.focus{box-shadow:none!important}' +
    '.tile .tpic{position:absolute;inset-inline-end:10px;bottom:10px;width:46px;height:58px;pointer-events:none}.tile .tpic.big{width:76px;height:116px;bottom:12px;inset-inline-end:14px}.tile .tplus{background:var(--lt)!important;color:var(--bur)!important}.tile[data-t^="h:"] .tpic:not(.big){inset-inline-end:58px;width:36px}.tile:has(.tpic.big) .tplus{inset-inline-end:auto;inset-inline-start:12px;bottom:12px}.tile[data-t=month] .bar{width:62%}.tile .ts{max-width:calc(100% - 44px)}.tile[data-t=debt] .ts,.tile[data-t^="h:"] .ts{max-width:none}' +
    'html .tile .tb{font-size:28px;margin-top:4px}' +
    /* leftovers of the old black outlines */
    '.updating .box,.ios .grp,.sheet-h .setback,#catsBox .ctabs button,.superhd,.superon,.cweek,.smart,details.sect>summary,.calconnect,.calup,.htile,.cmp>div,.wheel,.week .d,.inlist{border:0!important;box-shadow:none!important}.ios .grp{background:var(--card);border-radius:24px}.qstep button,.qbox .qb,.selck{border-color:transparent!important;background:var(--soft)}' +
    '.updating .face{border:0!important;box-shadow:none!important;border-radius:50%;background:var(--a-task)}.who .av{border:0!important;box-shadow:none!important}.who button.on .av{outline:2.5px solid var(--bur);outline-offset:2px}.who button.on .av::after{display:none}.ios .mface,.card.sh .mface{border:0!important}' +
    '.bar{border:0!important;background:rgba(43,33,30,.12)!important}' +
    /* empty lists get someone to keep them company */
    '.empty svg.v8e{display:block;width:74px;height:82px;margin:4px auto 6px}' +
    /* pickers in settings */
    '.artg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}.artg button{background:var(--card);border-radius:22px;padding:12px 4px 10px;display:grid;justify-items:center;gap:6px;font-size:13.5px;font-weight:700}.artg button[aria-pressed=true],.palg button[aria-pressed=true]{box-shadow:inset 0 0 0 2.5px var(--ink)}.artg button[aria-pressed=true]{background:var(--a-task)}' +
    '.palg{display:grid;gap:10px;margin-top:14px}.palg button{border-radius:22px;min-height:64px;padding:0 18px;display:flex;align-items:center;justify-content:space-between;font-size:18px}.palg i{display:inline-block;width:26px;height:26px;border-radius:50%;margin-inline-start:-7px;border:2px solid #fff}' +
    /* login */
    '.login{background:var(--bg) no-repeat center top/cover!important;color:var(--ink)!important}html .login .langs,html .login .langs button,html .login .note{color:var(--ink)}html .login .name,html .login .msg{color:var(--bur)}html .login .gbtn{background:var(--bur)!important;color:#fff!important;box-shadow:none!important}html .login .gbtn>*{color:#fff}html .login .gbtn .g{color:var(--bur)}.login .blob1,.login .blob2{display:none}' +
    'html .login .face{background:none!important;box-shadow:none!important;border-radius:0!important;width:270px!important;height:130px!important}.login .face svg{max-width:270px;height:130px}';
  /* the palette over v6's fixed colors (v6css moves itself to the end of the head, so this is more specific) */
  var palCss = function () {
    var B = 'html body ', a = function (sel, k) { return sel.split(',').map(function (x) { return B + x; }).join(',') + '{background:' + mix(P[k][0], P.card, .55) + '!important;color:var(--ink)!important}'; };
    var lt = mix(P.lead, P.card, .1), on = '{background:' + P.lead + '!important;color:#fff!important}', soft = '{background:' + lt + '!important;color:' + P.lead + '!important}';
    return 'html:root{--bg:' + P.bg + ';--ink:' + P.ink + ';--bur:' + P.lead + ';--yel:' + P.pop + ';--card:' + P.card + ';--soft:' + mix(P.soft, P.card, .55) + ';--sand:' + P.soft + ';--dash:' + P.dash + ';--muted:' + P.muted + ';--mint:' + P.money[1] + ';--mintS:' + P.money[0] + ';--sky:' + P.shop[0] + ';--teal:' + P.shop[1] + ';--peach:' + P.habit[0] + ';--ora:' + P.ora + ';--a-task:' + P.task[0] + ';--lt:' + lt + '}' +
      Object.keys(OF).map(function (k) { return a('.tile[data-t="' + k + '"]', OF[k]); }).join('') + a('.tile[data-t="house"]', 'shop') +
      a('.btn.mint', 'money') + a('#sheet .menu button[data-a=shopQuick]', 'shop') + a('#sheet .menu button[data-a=expAny],#sheet .menu button[data-a=incomeNew]', 'money') +
      a('#sheet .menu button[data-a=taskNew],#sheet .menu button[data-a=remNew],#sheet .menu button[data-a=calNew]', 'task') + a('#sheet .menu button[data-a=habitPick]', 'habit') +
      a('.v6-money .hero', 'money') + a('.v6-money .debt', 'task') + a('button.superbtn', 'shop') + a('.superon.superon', 'shop') + B + '#sheet .ios .card.sh{background:var(--card)!important}' + B + '.v6-money [style*="background:var(--mintS)"],' + B + '.v6-money [style*="background:var(--sky)"]{background:var(--card)!important}' +
      B + '.title{color:var(--ink)!important}' + B + '.pill{background:' + lt + ';color:' + P.lead + '}' +
      /* one lead color for what is chosen or pressed, instead of black */
      B + '#app .btn:not(.wh):not(.superbtn):not(.mint)' + soft + B + '#sheet .btn:not(.wh):not(.mint)' + on + B + '.sheet-h .ok' + on +
      B + '.addline .go,' + B + '.plusbtn,' + B + '.hb-q .p' + soft + B + '.chip.on,' + B + '.chip.ink.on' + soft + B + '.chip:not(.on){background:var(--card)!important}' + B + '#sheet .chip:not(.on){background:var(--soft)!important}' +
      B + '.seg{background:var(--soft)}' + B + '.seg button.on{background:var(--card)!important;color:var(--ink)!important;box-shadow:0 1px 4px rgba(43,33,30,.1)}' +
      B + '.chk.on,' + B + '.toggle.on' + on + B + '.chk.on,' + B + '.toggle.on{border-color:' + P.lead + '!important}' + B + '.cday{background:var(--card)!important}' + B + '.cday.on,' + B + '.hb-d .on' + on + B + '.btn.wh{background:var(--card)}' + B + '#sheet .btn.wh{background:var(--soft)}' +
      /* a light tab bar */
      B + '.tabbar{background:var(--card);box-shadow:0 6px 24px rgba(43,33,30,.10)}' + B + '.tabbar button:not(.plus){color:var(--muted)}' + B + '.tabbar button.on{color:' + P.lead + '}' + B + '.tabbar button.on::after{display:none}' + B + '.tbadge{background:' + lt + ';color:' + P.lead + ';font-weight:700}' +
      B + '.tabbar .plus{color:#fff;box-shadow:0 6px 16px ' + P.lead + '40!important}';
  };

  F.pal = function () { start(); return { k: pal, P: P }; };

  /* ---------- drawings ---------- */
  var svg = function (vb, w, h, body, cls) { return '<svg class="' + (cls || 'v8art') + '" viewBox="' + vb + '" width="' + w + '" height="' + h + '" aria-hidden="true">' + body + '</svg>'; };
  var use = function (id, x, y, w, h) { return '<use href="#' + id + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; };
  /* who and what lives in this home: id, name, size in a row (0 = a thing, not a pet). Saved in the shared space, so every home sees its own */
  var KIT = [['dog', 'כלבה', 100, 112], ['tabby', 'חתול מפוספס', 64, 72], ['bicolor', 'חתול עם לבן', 64, 72], ['chi', 'צ׳יוואווה', 74, 83], ['snake', 'צמח לשון', 0, 0], ['brom', 'ברומליה', 0, 0], ['cone', 'כוס גלידה', 0, 0], ['stitch', 'חישוק רקמה', 0, 0], ['lelit', 'מכונת אספרסו', 0, 0], ['board', 'לוח טיסות', 0, 0], ['nesp', 'נספרסו', 0, 0], ['ninja', 'נינג׳ה', 0, 0], ['tami', 'תמי 4', 0, 0], ['soda', 'סודהסטרים', 0, 0], ['litter', 'ארגז חול', 0, 0], ['cupr', 'ספל ירוק', 0, 0], ['botr', 'בקבוק מנטה', 0, 0], ['botm', 'בקבוק צהוב', 0, 0], ['leo', 'מנומר', 0, 0]];
  var kit = function (id) { return KIT.filter(function (k) { return k[0] === id; })[0]; };
  F.homeArt = function () {
    var v = S.ready ? (S.shared ? F.ss('art', null) : F.ps('art', null)) : store.json('fer.art', null);
    if (Array.isArray(v)) { if (S.ready) store.set('fer.art', JSON.stringify(v)); return v.filter(kit); }
    /* nobody chose yet: follow the pet icon picked on this phone, otherwise neutral drawings */
    var ic = String(store.get('fer.icon') || '').split('-')[0];
    return ic === 'chi' ? ['chi', 'snake', 'brom', 'cone', 'stitch', 'nesp', 'ninja', 'leo'] : ic === 'dog' || ic === 'cats' ? ['dog', 'tabby', 'bicolor', 'lelit', 'board', 'cupr', 'ninja', 'tami', 'soda', 'litter', 'botr', 'botm'] : [];
  };
  var animals = function () { return F.homeArt().filter(function (k) { return kit(k)[2]; }); };
  /* a row of drawings standing on one line */
  var row = function (list) {
    var x = 0, H = 112, b = list.map(function (d) { var r = use(d[0], x, H - d[2], d[1], d[2]); x += d[1] - 4; return r; }).join('');
    return { b: b, w: x + 4, h: H };
  };
  var draw = function (r, h, cls) { return svg('0 0 ' + r.w + ' ' + r.h, Math.round(r.w * h / r.h), h, r.b, cls); };
  /* the biggest pet in the middle, the others around it */
  var pets = function () {
    var a = animals(), all = F.homeArt(), out = [], th = [['brom', 72, 81], ['cone', 54, 56], ['snake', 72, 81], ['stitch', 62, 69]].filter(function (d) { return all.indexOf(d[0]) >= 0; });
    if (!a.length && th.length) return row(th.slice(0, 3));
    if (!a.length) return row([['mug', 62, 66], ['plant', 68, 94], ['note', 58, 71]]);
    if (a.length === 1) return row(th.length > 1 ? [th[0], [a[0], 96, 108], th[1]] : [[a[0], 98, 110], th[0] || ['plant', 60, 82]]);
    a.map(function (k) { var d = kit(k); return [k, d[2], d[3]]; }).sort(function (p, q) { return q[2] - p[2]; }).forEach(function (d, i) { if (i % 2) out.unshift(d); else out.push(d); });
    return row(out);
  };
  var buddy = function () { var a = animals(); return a.filter(function (k) { return k !== 'dog'; })[0] || a[0]; };
  /* an empty list shows one thing from the home */
  var one = function (v) {
    var a = F.homeArt(), pick = function (l, d) { return l.filter(function (k) { return a.indexOf(k) >= 0; })[0] || d; };
    return v === 'tasks' ? pick(['board', 'stitch'], 'note') : v === 'money' ? pick(['lelit', 'cone'], 'jar') : v === 'shop' ? buddy() || 'basket' : buddy() || 'plant';
  };

  /* ---------- painting ---------- */
  var st = document.createElement('style'), done = false, hero = document.createElement('div');
  hero.id = 'v8top'; hero.setAttribute('aria-hidden', 'true');
  function paint(v) {
    var h = room(v), de = document.documentElement; if (hero._k === h) return; hero._k = h; hero.innerHTML = h;
    de.classList.toggle('r-today', v === 'today'); hero.style.setProperty('--rw', mix(WALL(v), P.card, .8)); de.style.setProperty('--rh', ROOMS.H[v] + 'px');
  }
  function setPal(k) {
    if (!PAL[k]) k = 'bur'; if (k === pal) return;
    pal = k; P = PAL[k];
    st.textContent = css + palCss();
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', P.bg);
  }
  /* saved in the private sheet (follows the person to every device), with a copy on the phone for the first paint */
  var myPal = function () { var v = S.priv && S.ready ? F.ps('pal', null) : null; if (v) { if (store.get('fer.pal') !== v) store.set('fer.pal', v); return v; } return store.get('fer.pal') || (/^chi/.test(String(store.get('fer.icon') || '')) ? 'lak' : 'bur'); };
  function start() {
    setPal(myPal()); if (done) return; done = true;
    LOOK.art(); st.id = 'v8css'; document.head.appendChild(st);
    document.body.insertBefore(hero, document.getElementById('app'));
  }
  var login = function () {
    var l = document.getElementById('login'); if (!l || l.classList.contains('hide')) return;
    var f = l.querySelector('.face'); if (f) f.innerHTML = draw(pets(), 130, 'v8l');
    if (l._w === pal) return; l._w = pal;
    l.style.setProperty('background-image', W({ w: 520, h: 900, scale: 1, tex: 'grain', colors: [mix(P.habit[1], P.bg, .85), mix(P.habit[0], P.bg, .8), P.bg], at: [.26, .7], soft: .3, f: function (x, y) { var u = Math.max(0, x / 520); return y / (210 + 190 * Math.pow(u, 1.5) + 22 * Math.sin(u * 6)) * .86; } }), 'important');
  };

  /* cards on the board: a small drawing instead of an emoji. Habits grow a plant, the month fills the jar */
  function tiles(app) {
    [].forEach.call(app.querySelectorAll('.board .tile'), function (el) {
      var k = el.getAttribute('data-t'), pic = '', tl = el.querySelector('.tl'); if (el.querySelector('.tpic')) return;
      if (k.indexOf('h:') === 0) { var h = S.priv.find('habits', k.slice(2)); if (h) { var big = el.offsetHeight > 160; pic = '<svg class="tpic' + (big ? ' big' : '') + '" viewBox="0 0 60 98">' + ROOMS.plant(F.hval(h.id) / (num(h.goal) || 1), h.color || P.shop[0], P.habit[1]) + '</svg>'; } }
      else if (k === 'month') { var b = num(F.ps('budget', 0)); pic = '<svg class="tpic" viewBox="0 0 70 94">' + ROOMS.jar(b ? 1 - F.allTotal(F.periodOf(todayStr())) / b : .5).replace(/jarc/g, 'jart') + '</svg>'; }
      else { var id = { tasks: 'note', shop: 'basket', house: 'astro' }[k], d = ROOMS.thing[{ streak: 'flame', next: 'clock', insight: 'bulb' }[k]] || (id && use(id, 0, 0, 100, 100)); if (d) pic = '<svg class="tpic" viewBox="0 0 100 100">' + d + '</svg>'; }
      if (pic) el.insertAdjacentHTML('beforeend', pic);
      if (tl && pic && tl.firstChild && tl.firstChild.nodeType === 3) tl.firstChild.nodeValue = tl.firstChild.nodeValue.replace(/^[^\p{L}\d]+/u, '');
    });
  }
  var _r = F.render;
  F.render = function () {
    start(); var out = _r.apply(this, arguments), v = S.needSetup || !/^(tasks|money|shop|habits)$/.test(S.view) ? 'today' : S.view; paint(v);
    var app = document.getElementById('app');
    if (S.needSetup) { hero.innerHTML = ''; hero._k = ''; }
    tiles(app);
    /* words are enough on tabs and big buttons */
    [].forEach.call(app.querySelectorAll('.seg button, .btn'), function (b) { var n = b.firstChild; if (n && n.nodeType === 3 && b.children.length === 0) { var x = n.nodeValue.replace(/^[^\p{L}\d+]+/u, ''); if (x && x !== n.nodeValue) n.nodeValue = x; } });
    [].forEach.call(app.querySelectorAll('.empty'), function (e) { if (!e.querySelector('svg')) e.insertAdjacentHTML('afterbegin', svg('0 0 100 112', 74, 82, use(one(v), 0, 0, 100, 112), 'v8e')); });
    return out;
  };
  var _sl = F.showLogin;
  F.showLogin = function () { start(); var r = _sl.apply(this, arguments); login(); return r; };

  /* ---------- settings: my colors, the drawings of our home ---------- */
  var _rows = F.setRows;
  F.setRows = function () {
    var R = _rows.apply(this, arguments), me = R.groups.me = R.groups.me || [];
    var r = function (a, txt, sum) { return '<button class="row" style="width:100%" data-a="' + a + '"><span class="grow" style="text-align:start">' + txt + '</span><span class="muted">' + sum + ' ›</span></button>'; };
    me.unshift(r('palSheet', '🎨 ' + t('הצבעים שלי'), t(P ? P.n : 'בורדו')), r('artSheet', '🐾 ' + t('הציורים בבית שלנו'), ''));
    return R;
  };
  var hd = function (x) { return '<div class="sheet-h"><button class="setback" data-a="setPage" data-v="me">‹ ' + t('הגדרות') + '</button><span class="h-font">' + t(x) + '</span><button class="ok" data-a="close">' + t('סיום') + '</button></div>'; };
  F.A.palSheet = function () {
    S.form = { kind: 'pal' };
    F.sheet(hd('הצבעים שלי') + '<div class="palg">' + Object.keys(PAL).map(function (k) {
      var q = PAL[k];
      return '<button class="h-font" data-a="palPick" data-v="' + k + '" aria-pressed="' + (k === pal) + '" style="color:' + q.ink + ';background:' + q.card + '"><span>' + t(q.n) + '</span><span>' + [q.lead, q.habit[1], q.task[1], q.money[1], q.shop[1]].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span></button>';
    }).join('') + '</div><div class="hint">' + t('רק אצלך. לאחרים בבית יש צבעים משלהם.') + '</div>');
  };
  F.A.palPick = function (el) {
    var k = el.getAttribute('data-v'); store.set('fer.pal', k);
    if (S.priv) F.run(F.setSet(S.priv, 'pal', k)).catch(function () {});
    setPal(k); F.render(); F.A.palSheet();
  };
  F.A.artSheet = function () {
    start(); var a = F.homeArt(); S.form = { kind: 'art' };
    F.sheet(hd('הציורים בבית שלנו') + '<div class="artg">' + KIT.map(function (k) { return '<button data-a="artPick" data-v="' + k[0] + '" aria-pressed="' + (a.indexOf(k[0]) >= 0) + '">' + svg('0 0 100 112', 78, 86, use(k[0], 0, 0, 100, 112), 'v8k') + '<span>' + t(k[1]) + '</span></button>'; }).join('') +
      '</div><div class="hint">' + t('מה שתבחרו יופיע אצל כל מי שגר איתכם בבית. בלי בחירה מופיעים ציורים ניטרליים.') + '</div>');
  };
  F.A.artPick = function (el) {
    var k = el.getAttribute('data-v'), a = F.homeArt().slice(), i = a.indexOf(k), book = S.shared || S.priv; if (!book) return;
    if (i >= 0) a.splice(i, 1); else a.push(k);
    F.run(F.setSet(book, 'art', a)).catch(function () {}); F.render(); F.A.artSheet();
  };
})();
