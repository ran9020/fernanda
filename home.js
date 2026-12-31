/* Fernanda · home: the screens. Today is one list by day, money is one screen with one filter, tasks open from today.
   Data, forms and actions are the same as before; only the way they are shown is new (needs look.js, rooms.js, art2.js, v8.js) */
'use strict';

(function () {
  Object.assign(window.ES || {}, {
    'משימה אחת להיום': 'Una tarea para hoy', '{n} משימות להיום': '{n} tareas para hoy', 'אין יותר משימות להיום': 'No quedan tareas para hoy', 'משהו להיום': 'algo para hoy', 'כל המשימות והתזכורות': 'Todas las tareas y recordatorios', 'כל המשימות': 'Todas las tareas',
    'לחיצה מוסיפה, גרירה לצד משנה': 'un toque suma, deslizar cambia', 'תקלה בארגז החול': 'Problema en el arenero', 'המגירה של הארגז מלאה': 'Cajón del arenero lleno', 'חסר חול בארגז': 'Faltan piedritas', 'חיה': 'la mascota', 'חריגה של {a} מהתקציב': 'Te pasaste {a} del presupuesto', 'הדוד דלוק כבר יותר מ־4 שעות': 'El termotanque lleva más de 4 horas prendido', 'להציג פחות': 'Ver menos', 'עוד': 'Más', 'עוד {n} באותו יום': '{n} más ese día', 'שלושת הראשונים רואים מיד. השאר מחכים מתחת ל"עוד".': 'Los tres primeros se ven siempre. El resto queda en "Más".', 'מתחת ל"עוד"': 'En "Más"',
    'יום פנוי': 'Día libre', 'זהו להיום': 'Nada más por hoy', 'עוד אין כאן כלום': 'Todavía no hay nada', 'הוספה ל{d}': 'Agregar para {d}', 'לסדר את הכרטיסים': 'Ordenar las tarjetas', 'הכרטיסים בבית': 'Tarjetas de inicio', 'אפשר להוסיף': 'Para agregar', 'הרשימה של היום נשארת תמיד למעלה.': 'La lista de hoy siempre queda arriba.',
    'לחיצה מוסיפה': 'tocar suma', 'נשאר בתקציב': 'Queda del presupuesto', 'חריגה מהתקציב': 'Pasado del presupuesto', 'הוצאות החודש': 'Gastos del mes', 'צריך לקנות': 'Hay que comprar', 'הכול יש': 'Hay de todo', '{a} ועוד {n}': '{a} y {n} más', 'מה להגיד': 'Qué decir', 'לגלות': 'Descubrir', 'סגורים': 'A mano',
    'רצף: {h}': 'Racha: {h}', 'באיחור': 'Atrasado', 'תזכורת': 'Recordatorio', 'פגישה': 'Reunión', 'כל היום': 'Todo el día', '{n} פעמים ביום': '{n} veces por día', 'פתק מ{w}': 'Nota de {w}', 'של {w}': 'De {w}', 'משותף': 'Compartido', 'בוצעו ({n})': 'Hechas ({n})', 'תזכורות': 'Recordatorios', 'משימה חדשה… (מחר 18:00)': 'Tarea nueva… (mañana 18:00)',
    'אחר כך': 'Más adelante', 'השבוע': 'Esta semana', 'בלי תאריך': 'Sin fecha', 'של מי ההוצאות': 'De quién son los gastos', 'רק שלי': 'Solo míos', 'שילמתי': 'Pagué yo', 'שולם ע״י {w}': 'Pagó {w}', 'סך הכול {a}': 'Total {a}', 'החלק שלך {a}': 'Tu parte {a}', 'בלי שכירות וחשבונות {a}': 'Sin alquiler ni cuentas {a}',
    'הוצאות לפי קטגוריה': 'Gastos por categoría', 'מתוך {a}': 'de {a}', 'פחות': 'Menos', 'עוד {n}': '{n} más', 'כל ההוצאות': 'Todos los gastos', 'הצגת הכול': 'Ver todo', 'בחירה': 'Seleccionar', 'חיפוש: שם, סכום, קטגוריה': 'Buscar: nombre, monto, categoría', 'עוד בכסף': 'Más de dinero', 'חצי שנה אחורה': 'Últimos seis meses', 'לפי אמצעי תשלום, והשוואה לחודש שעבר': 'Por medio de pago, y contra el mes anterior', 'סיכום חודשי': 'Resumen del mes',
    'הוצאות והכנסות קבועות': 'Gastos e ingresos fijos', 'תקציב לפי קטגוריה': 'Presupuesto por categoría', 'ייבוא מהבנק או מהאשראי': 'Importar del banco o la tarjeta', 'אקסל, CSV או PDF': 'Excel, CSV o PDF', 'לייבא כמשותף': 'Importar como compartido', 'הוצאות: {a}': 'Gastos: {a}', 'הוצאות: {a} מתוך {b}': 'Gastos: {a} de {b}', 'בערך {a} ליום': 'unos {a} por día', 'הכנסות: {a}': 'Ingresos: {a}', 'להגדיר תקציב חודשי': 'Definir presupuesto mensual',
    'מגיע לך מ{w}': '{w} te debe', 'מגיע ל{w} ממך': 'Le debés a {w}', '{a} ← {b}': '{a} → {b}', 'ביניכם': 'Entre ustedes', 'לסגור': 'Saldar', 'סגירת חשבון': 'Saldado', 'אין כאן כלום': 'Acá no hay nada', 'חסר עכשיו': 'Falta ahora', 'מוצרים קבועים': 'Productos fijos', 'מה חסר? (חלב, 2 לחם)': '¿Qué falta? (leche, 2 pan)', 'כל החנויות': 'Todas las tiendas', 'אני בסופר': 'Estoy en el súper', 'הכול יש. המקרר מרוצה': 'Hay de todo. La heladera, feliz', 'כבר נקנה': 'Ya comprado', 'ניקוי': 'Limpiar', 'להפוך להוצאה': 'Convertir en gasto',
    'לחיצה על מוצר שנגמר מוסיפה אותו לרשימה.': 'Tocar un producto que se acabó lo suma a la lista.', 'ברשימה': 'En la lista', 'נגמר +': 'Se acabó +', 'מוצר קבוע': 'producto fijo', 'נגמר? {n}': '¿Se acabó? {n}', 'לפני {d} ימים, בדרך כלל כל {e}': 'Hace {d} días, normalmente cada {e}', 'להוסיף': 'Agregar', 'לא עכשיו': 'Ahora no', 'אפשר לתקן': 'se puede corregir', 'פרח!': '¡Floreció!', '{n} ברצף': '{n} seguidos', 'הרגל חדש': 'hábito nuevo', 'חזרה': 'Volver', 'יום בחודש שבו סוגרים חשבון: {d}': 'Día del mes para saldar: {d}',
    'סופרים ימים': 'Cuenta regresiva', 'החיות': 'Mascotas', 'אורחים בדרך': 'Visitas en camino', 'מה פרננדה אומרת': 'Qué dice Fernanda', 'הדבר הבא היום': 'Lo próximo de hoy', 'הוצאנו יחד החודש': 'Gastamos juntos este mes', 'רצף הרגלים': 'Racha de hábitos', 'אולי נגמר?': '¿Se habrá acabado?', 'הטיול': 'El viaje', 'קודם יותר': 'Subir', 'להוריד': 'Quitar', 'הבית החכם': 'Casa inteligente', 'ראיתי הכול': 'Visto', 'לא נכנס לתקציב: {n}': 'Fuera del presupuesto: {n}', 'לכל חיה יש מקום': 'Un lugar para cada mascota', 'תקציב משותף': 'Presupuesto compartido', 'סינון לפי טיול או אירוע': 'Filtrar por viaje o evento', 'עם קטגוריה': 'Por categoría', '{n} ימים': '{n} días', 'יום אחד': '1 día', 'השוואה לתקופה הקודמת: {p}': 'Contra el período anterior: {p}', 'לא צוין': 'Sin especificar', 'איך שולם': 'Cómo se pagó', 'לחבר את היומן של גוגל': 'Conectar Google Calendar', 'חיפוש': 'Buscar', 'כמות': 'Cantidad', 'מוסתרים ({n})': 'Ocultos ({n})', 'חזרה לקבועים': 'Volver a los fijos', 'חודש': 'Mes', 'מנומר': 'Animal print', 'ספל מנומר': 'Taza animal print', 'תיק מנומר': 'Bolso animal print',
    'נספרסו': 'Nespresso', 'נינג׳ה': 'Ninja', 'תמי 4': 'Tami 4', 'סודהסטרים': 'SodaStream', 'ארגז חול': 'Arenero', 'ספל ירוק': 'Taza verde', 'בקבוק מנטה': 'Botella menta', 'בקבוק צהוב': 'Botella amarilla', 'מה חסר?': '¿Qué falta?'
  });

  /* ---------- small helpers ---------- */
  var ES_ = function () { return F.lang === 'es'; };
  /* class names in this file are written short and get an n- prefix, so they never meet the older styles. "!name" stays as it is */
  var N = function (h) { return h.replace(/class="([^"]*)"/g, function (_, c) { return 'class="' + c.split(' ').filter(Boolean).map(function (k) { return k.charAt(0) === '!' ? k.slice(1) : /^(a2|aic|num|h-font)$/.test(k) ? k : 'n-' + k; }).join(' ') + '"'; }); };
  var nis = function (n, d) { return '<bdi class="num">' + money(n, 'ILS', d == null ? 0 : d) + '</bdi>'; };
  var nis2 = function (n) { return nis(n, Math.abs(n - Math.round(n)) < .005 ? 0 : 2); };
  var pic = function (k, n) { return ART2.pic(k, n || 34); };
  var data = function (o) { return Object.keys(o || {}).map(function (k) { return ' data-' + k + '="' + esc(o[k]) + '"'; }).join(''); };
  var btn = function (a, txt, cls, o) { return '<button data-a="' + a + '" class="' + (cls || '') + '"' + data(o) + '>' + txt + '</button>'; };
  var chip = function (a, on, txt, o) { return '<button data-a="' + a + '" class="chip' + (on ? ' on' : '') + '" aria-pressed="' + !!on + '"' + data(o) + '>' + txt + '</button>'; };
  var UI = { sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>', find: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-5H9v5H4z"/>', plant: '<path d="M12 13V8M12 9Q6 9 5 4q7 0 7 5zM12 11q6 0 7-5-7 0-7 5zM6 13h12l-1.500 7h-9z"/>', coin: '<path d="M7 7h10q3 2 3 6v4q0 3-3 3H7q-3 0-3-3v-4q0-4 3-6zM7 4h10v3H7zM8 14h8"/>', bag: '<path d="M5 8h14l1.500 12h-17zM8.500 10V8q0-4 3.500-4t3.500 4v2"/>' };
  var ui = function (n) { return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + UI[n] + '</svg>'; };
  var use = function (i, x, y, w, h) { return '<use href="#' + i + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; };
  var thing = function (k, n) { return '<svg class="pic" viewBox="0 0 100 100" width="' + n + '" height="' + n + '" aria-hidden="true">' + ROOMS.thing[k] + '</svg>'; };
  var mix = ART2.mix, has = function (k) { return F.homeArt().indexOf(k) >= 0; };
  var bag = function () { return has('leo') ? 'lbag' : 'basket'; };
  var book = function () { return S.shared || S.priv; };
  var dnum = function (d) { return Math.round((new Date(d + 'T12:00:00') - new Date(todayStr() + 'T12:00:00')) / 864e5); };
  var dname = function (d) { var n = dnum(d), x = new Date(d + 'T12:00:00'); if (n >= 0 && n < 7) return F.dueLabel(d); if (n === -1) return t('אתמול'); return x.getDate() + '.' + (x.getMonth() + 1); };
  var DOW = function (i) { return (ES_() ? ['D', 'L', 'M', 'X', 'J', 'V', 'S'] : ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'])[i]; };
  var wday = function (d) { return new Date(d + 'T12:00:00').getDay(); };
  /* other screens (corner.js, forms.js) use the same helpers */
  var X = F.X = { N: N, nis: nis, nis2: nis2, pic: pic, btn: btn, chip: chip, use: use, thing: thing, mix: mix, has: has, book: book, dnum: dnum, dname: dname, wday: wday, data: data };

  /* category -> drawing. A category that someone made keeps its own emoji */
  var CP = { super: 'super', food: 'food', delivery: 'other', rent: 'rent', bills: 'bills', home: 'home', transport: 'ride', fun: 'fun', health: 'health', pets: 'pets', travel: 'trip', gifts: 'gift', clothes: 'wear', other: 'other', salary: 'income', side: 'income', refund: 'income', veg: 'veg', fridge: 'dairy', freezer: 'dairy', pantry: 'pantry', drinks: 'drink', clean: 'clean' };
  IC.delivery = '<circle cx="11" cy="31" r="4.500" fill="#2B211E"/><circle cx="29" cy="31" r="4.500" fill="#2B211E"/><circle cx="11" cy="31" r="1.800" fill="#FFFBF5"/><circle cx="29" cy="31" r="1.800" fill="#FFFBF5"/><path d="M6 27q0-7 7-7h8v5h5l1-13h-4V9h7l2 18z" fill="#B5494F"/><rect x="4" y="9" width="14" height="11" rx="2" fill="#EDBE4B"/><path d="M4 13h14" stroke="#D9A638" stroke-width="2"/>';
  IC.freezer = '<path d="M20 4v32M6 12l28 16M34 12L6 28" stroke="#8FB4E3" stroke-width="3.200" stroke-linecap="round"/><path d="M15 7l5 4 5-4M15 33l5-4 5 4M6 18l5-3-1-6M34 22l-5 3 1 6M34 18l-5-3 1-6M6 22l5 3-1 6" stroke="#C3D7F0" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  CP.delivery = 'delivery'; CP.freezer = 'freezer';
  var cpic = X.cpic = function (id, list, n) {
    var c = catOf(list || F.CATS, id), k = CP[c[0]] || (/פרח|flor/i.test(c[2]) ? 'plant' : ''), ov = (F.catOv ? F.catOv() : {})[c[0]];
    return k && !(ov && ov[0]) ? pic(k, n) : '<span class="emo" style="width:' + (n || 34) + 'px;font-size:' + Math.round((n || 34) * .72) + 'px">' + esc(c[1]) + '</span>';
  };

  /* ---------- a drawing for every task, from its name; a choice is remembered by the name, so it stays when the task repeats ---------- */
  var tkey = function (s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 60); };
  var RULE = [
    [/ארגז|חול( |$)|petkit|פטקיט|arenero|piedritas/i, 'litter'], [/באסקט|בסקט|לליט|lelit|אספרסו|פולי קפה|אבנית|descalcif/i, ['lelit', 'nesp', 'coffee']], [/נספרסו|קפסול|nespresso|cápsula|capsula/i, ['nesp', 'coffee']], [/תמי ?4|תמי ארבע|פילטר מים|filtro de agua/i, ['tami', 'coffee']], [/סודה|בלון גז|soda/i, ['soda', 'drink']], [/נינג|ninja|גריל/i, ['ninja', 'food']],
    [/מתנה|regalo/i, 'gift'], [/כלב|perr[oa]/i, ['dog', 'chi', 'pets']], [/חתול|gat[oa]/i, ['cats', 'pets']], [/וטרינר|חיסון|veterinari/i, ['@pet', 'pets']], [/צמח|עציץ|להשקות|דשן|planta|regar/i, ['plant', 'snake', 'habit']], [/רקמה|לרקום|bordar/i, ['stitch', 'star']], [/ספר(ייה)?(\s|$)|ספרייה|לקרוא|libro|leer/i, 'book'],
    [/רופא|תור |בדיקה|בדיקות|תרופ|ויטמין|כדור|médic|medic|turno|vitamina/i, 'health'], [/לשלם|חשבון|ארנונה|חשמל|pagar|factura/i, 'bills'], [/טיסה|דרכון|מזוודה|vuelo|pasaporte|valija/i, 'trip'], [/יום הולדת|עוגה|cumple|torta/i, 'cake'], [/כביסה|מצעים|מגבות|לנקות|כלים|לשטוף|שואב|lavar|limpiar|toallas/i, 'clean'], [/פילטר|מסנן|filtro/i, 'home'], [/סופר|קניות|לקנות|comprar|súper/i, 'basket'], [/מוסך|רכב|דלק|auto|nafta/i, 'ride']
  ];
  var petRule = function (s) { var L = F.pets ? F.pets() : []; for (var i = 0; i < L.length; i++) if (L[i].n && L[i].n.length > 1 && String(s).toLowerCase().indexOf(L[i].n.toLowerCase()) >= 0) return L[i].id; return ''; };
  X.guessArt = function (s) {
    for (var i = 0; i < RULE.length; i++) if (RULE[i][0].test(s || '')) {
      var o = [].concat(RULE[i][1]), k;
      if (o[0] === 'litter') return 'litter';
      if (i > 5 || o[0] === '@pet') { k = petRule(s); if (k) return k; }
      for (var j = 0; j < o.length; j++) { k = o[j]; if (k === '@pet') continue; if (IC[k] || has(k) || (k === 'cats' && (has('tabby') || has('bicolor'))) || k === 'basket') return k; }
      return '';
    }
    return petRule(s);
  };
  var amap = function () { return Object.assign({}, S.shared ? F.ss('taskArt', {}) || {} : {}, S.priv ? F.ps('taskArt', {}) || {} : {}); };
  X.taskArt = function (title) { var m = S._am || amap(), k = m[tkey(title)]; return k === 'none' ? '' : k && ART2.has(k) ? k : X.guessArt(title); };
  X.saveArt = function (title, k, shared) {
    var b = shared && S.shared ? S.shared : S.priv; if (!b || !tkey(title)) return Promise.resolve();
    var m = Object.assign({}, F.getSet(b, 'taskArt', {}) || {}), ks; delete m[tkey(title)]; m[tkey(title)] = k; ks = Object.keys(m); while (ks.length > 150) delete m[ks.shift()];
    return F.setSet(b, 'taskArt', m);
  };
  var tpic = function (title, n) { var k = X.taskArt(title); return k ? '<span class="pf">' + pic(k, IC[k] ? (n || 34) : Math.round((n || 34) * 1.24)) + '</span>' : ''; };

  /* ---------- the room at the top ---------- */
  var WALLS = { bur: ['#F5D3DD', '#F8E6A3', '#D8E1BA', '#D2E0F2', '#F3D9C4'], sea: ['#F7DAD0', '#F6E8B6', '#CDE7DD', '#CBE1F1', '#F8E0D5'], wood: ['#F4DACB', '#F4E6B4', '#D5E3BC', '#CFE5DF', '#F2DAC4'], lilac: ['#EFD5F0', '#F9E9BA', '#D5E7D7', '#D6DCF7', '#F7DDD8'], sun: ['#F6CBD4', '#FCE1B4', '#E6E9C1', '#DCDFF2', '#F8D7C5'], lak: ['#E3D3F3', '#FBE4B5', '#E0EFB3', '#BEEBEE', '#FCDCC6'] };
  var VI = { today: 0, tasks: 1, money: 2, shop: 3, habits: 4, pets: 0, trip: 3, house: 0, box: 0 };
  var P = X.P = function () { return F.pal().P; }, wall = X.wall = function (v) { return (WALLS[F.pal().k] || WALLS.bur)[VI[v] || 0]; };
  var budget = X.budget = function () {
    var bud = num(F.ps('budget', 0)), used = 0; F.allItems(F.periodOf(todayStr())).forEach(function (x) { if (!X.off(x.r)) used += x.amt; });
    var soon = X.tgSoon ? X.tgSoon() : 0;   /* fixed expenses still to come this month */
    return { bud: bud, used: used, left: bud - used - soon, k: bud ? Math.max(0, 1 - (used + soon) / bud) : .5 };
  };
  /* expenses of a trip that is kept out of the monthly budget */
  X.off = function (e) { var l = S.shared ? F.ss('offEvents', []) : []; return X.noTg && X.noTg(e) || !!e.event && Array.isArray(l) && l.indexOf(e.event) >= 0; };
  var R = function (x, y, w, h, f, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"/>'; };
  var sh = function (x, y, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="5" fill="#2B211E" opacity=".10"/>'; };
  var svg226 = function (s) { return '<svg viewBox="0 0 390 226" width="390" height="226" style="overflow:visible;display:block" aria-hidden="true">' + s + '</svg>'; };
  var ANIM = /^(dog|tabby|bicolor|chi)$/;
  var kitchen = function (v) {
    var p = P(), w = wall(v), FL = 182, fl = mix(p.ora, w, .35), pets = F.homeArt().filter(function (k) { return ANIM.test(k); }), s, x, buddy = v === 'money' ? pets.filter(function (k) { return k !== 'dog'; }).pop() || pets[0] : pets.filter(function (k) { return k !== 'dog'; })[0] || pets[0];
    var row = function (list, x0, max, base) { x = x0; return list.filter(function (q) { return has(q[0]); }).map(function (q) { if (x + q[1] > max) return ''; var r = use(q[0] === 'leo' ? 'lmug' : q[0], x, base - q[2], q[1], q[2]); x += q[1] + 6; return r; }).join(''); };
    if (v === 'money') {
      s = R(-900, FL - 8, 2200, 60, fl) + R(-900, FL - 12, 2200, 9, '#FFFBF5');
      var line = row([['cupr', 38, 37], has('leo') ? ['leo', 47, 50] : ['snake', 60, 67], ['cone', 57, 59], ['lelit', 71, 85], ['nesp', 56, 77], ['ninja', 84, 65]], 8, 218, FL - 6);
      if (!line) { line = use('plant', 30, FL - 92, 62, 85) + use('mug', 118, FL - 55, 46, 49); x = 186; }
      s += line + '<g transform="translate(' + Math.min(268, Math.max(x + 4, 190)) + ' ' + (FL - 5 - 72) + ') scale(.78)">' + ROOMS.jar(budget().k) + '</g>';
      if (buddy) s += sh(346, FL + 11, 30) + use(buddy, 308, FL - 66, 72, 81);
    } else {
      s = R(-900, FL, 2200, 60, fl) + R(-900, FL - 5, 2200, 5, '#FFFBF5') + '<g transform="translate(26 ' + (FL - 86) + ')">' + R(0, 0, 86, 108, '#FFFBF5', 12) + R(0, 36, 86, 3, w) + R(70, 11, 5, 16, p.shop[1], 2) + R(8, 106, 12, 7, '#5b4335', 2) + R(66, 106, 12, 7, '#5b4335', 2) + '</g>';
      s += R(122, FL - 26, 112, 46, mix(p.ora, p.card, .45), 5) + R(118, FL - 32, 120, 8, '#FFFBF5', 3) + R(177, FL - 20, 2, 36, w) + R(168, FL - 8, 4, 12, '#5b4335', 2) + R(184, FL - 8, 4, 12, '#5b4335', 2);
      s += row([['tami', 62, 69], ['nesp', 44, 61], ['soda', 34, 80], ['cone', 48, 50]], 124, 234, FL - 32) || use('plant', 156, FL - 32 - 70, 51, 70);
      s += sh(284, FL + 20, 32) + use(bag(), 246, FL - 46, 76, 69) + (buddy ? sh(352, FL + 22, 26) + use(buddy, 322, FL - 46, 62, 69) : '');
    }
    return svg226(s);
  };
  X.scene = function (v, s) { var w = wall(v); return '<div class="room rs" style="background:' + w + '">' + svg226('<rect x="-900" y="182" width="2200" height="60" fill="' + mix(P().ora, w, .35) + '"/><rect x="-900" y="177" width="2200" height="5" fill="#FFFBF5" opacity=".7"/>' + s); };
  var hot = X.hot = function (a, x, y, w, h, n, o) { return '<button class="hot" data-a="' + a + '" aria-label="' + esc(n) + '"' + data(o) + ' style="left:calc(50% + ' + (x - 195) + 'px);top:' + y + 'px;width:' + w + 'px;height:' + h + 'px"></button>'; };
  var room = function (v) {
    var w = wall(v), p = P(), day = v === 'habits' && S.habDay ? S.habDay : todayStr(), in_, x = '';
    if (v === 'money' || v === 'shop') in_ = kitchen(v);
    else in_ = ROOMS.draw({
      v: v, rtl: !ES_(), wall: w, floor: mix(p.ora, w, .35), lead: p.lead, light: mix(p.shop[0], p.card, .6), accent: p.shop[1], bloom: p.habit[1], art: F.homeArt(), budget: 1, boardTitle: t('היום'), boardEmpty: t('הכול בוצע ✨'),
      tasks: v === 'tasks' ? F.todayTasks().filter(function (q) { return !q.done; }).map(function (q) { return [q.time || '', q.title]; }) : [],
      habits: v === 'habits' ? F.habits().map(function (h) { return { k: F.hval(h.id, day) / (num(h.goal) || 1), color: h.color || p.shop[0], e: '' }; }) : []
    });
    if (v === 'today' && F.pets && F.pets().length) x += hot('nGo', 40, 74, 310, 100, t('החיות'), { v: 'pets' });
    if (v === 'shop' && !F.solo() && F.noteText) x += '<button class="stick" data-a="nNote">' + esc(F.noteText() || '+ ' + t('פתק')) + '</button>';
    return '<div class="room' + (v === 'today' ? '' : ' rs') + '" style="background:' + w + '">' + in_ + x + '</div>';
  };
  X.room = room;

  /* ---------- header: me, the name of the screen, search. The dot shows that everything is saved ---------- */
  var _top = F.topbar;
  var top_ = X.top = function (title, back, line) {
    var h = '', a;
    if (back) h = btn('nGo', '‹', 'rb', { v: back === 1 ? 'tasks' : back }).replace('<button', '<button aria-label="' + t('חזרה') + '"');
    else { a = _top(''); a = a.slice(a.indexOf('<button class="avatar"')); h = a.slice(0, a.indexOf('</button>') + 9).replace(/class="/g, 'class="!').replace('"!avatar"', '"!avatar"').replace('!sdot busy', '!sdot !busy'); }
    return '<header>' + h + '<h1>' + title + '</h1><button class="rb" data-a="gSearch" aria-label="' + t('חיפוש') + '">' + ui('find') + '</button></header><div class="!ptr" id="ptr">' + t('משחררים לרענון…') + '</div>' + (line == null ? '' : '<p class="line">' + line + '</p>');
  };
  var face = X.face = function (e, n) { return '<span class="ws">' + F.face(e, n || 28).replace(/class="/g, 'class="!') + '</span>'; };

  /* ---------- one row for anything that has a day ---------- */
  var trow = X.trow = function (x, showDay) {
    var late = !x.done && x.due && x.due < todayStr(), sub = [], cm = x.kind === 's' ? F.badge('task:' + x.id) : '';
    if (x.due && (late || showDay)) sub.push('<span' + (late ? ' class="late"' : '') + '>' + esc(F.dueLabel(x.due)) + '</span>');
    if (x.repeat) sub.push(esc(t({ day: 'כל יום', week: 'כל שבוע', week2: 'כל שבועיים', month: 'כל חודש', month2: 'כל חודשיים', month3: 'כל 3 חודשים' }[x.repeat] || x.repeat)));
    if (x.kind === 's' && x.createdBy && x.createdBy !== F.me() && x.owner === F.me()) sub.push(esc(tf('מאת {who}', { who: F.member(x.createdBy).name })));
    var sz = X.snzSub ? X.snzSub(x) : ''; if (sz) sub.push(sz); if (x.files && x.files.length) sub.push('📎'); if (cm) sub.push(esc(cm.trim()));
    var id = data({ k: x.kind, id: x.id });
    return '<div class="row !row' + (x.done ? ' done' : '') + '"><button class="ck" data-a="taskToggle"' + id + ' aria-label="' + t(x.done ? 'לא בוצע' : 'בוצע') + ': ' + esc(x.title) + '">' + (x.done ? '✓' : '') + '</button><button class="grow" data-a="taskEdit"' + id + '><span class="t">' + esc(x.title) + '</span>' + (sub.length ? '<span class="s">' + sub.join(' · ') + '</span>' : '') + '</button>' + tpic(x.title) + (x.time ? '<b class="tm num">' + esc(x.time) + '</b>' : '') +
      (x.kind === 's' && x.owner !== F.me() && !F.solo() ? x.owner === 'all' ? '<span class="ws two2">' + F.members().slice(0, 3).map(function (m) { return F.face(m.email, 24).replace(/class="/g, 'class="!'); }).join('') + '</span>' : face(x.owner, 26) : '') + '</div>';
  };
  var remRow = function (r) {
    var tm = F.remTimes(r), rn = F.rndOf && F.rndOf(r), nx = rn ? rn.a + '–' + rn.b : tm.filter(function (q) { return q >= nowHM(); })[0] || tm[0];
    return '<div class="row !row"><span class="ck bell">' + pic('bell', 26) + '</span><button class="grow" data-a="remEdit" data-id="' + esc(r.id) + '"><span class="t">' + esc(r.title) + '</span><span class="s">' + t('תזכורת') + (rn ? ' · ' + t('בזמנים אקראיים') : tm.length > 1 ? ' · ' + esc(tf('{n} פעמים ביום', { n: tm.length })) : '') + '</span></button>' + tpic(r.title) + '<b class="tm num" dir="ltr">' + esc(nx || '') + '</b></div>';
  };
  var calRow = function (x) {
    if (x.kind === 'busy') return '<div class="row !busyrow">' + face(x.who, 26) + '<span class="grow"><span class="t">' + esc(x.title) + '</span><span class="s">' + esc(x.name) + '</span></span>' + (x.time ? '<b class="tm num" dir="ltr">' + esc(x.time + (x.end ? '–' + x.end : '')) + '</b>' : '<span class="s">' + t('כל היום') + '</span>') + '</div>';
    return '<div class="row !row"' + (x.col ? ' style="box-shadow:inset ' + (ES_() ? '' : '-') + '4px 0 ' + x.col + '"' : '') + '><span class="ck cal">' + (x.who ? face(x.who, 28) : pic('meet', 28)) + '</span><button class="grow" data-a="calOpen" data-id="' + esc(x.id) + '"><span class="t">' + esc(x.title) + '</span><span class="s">' + [x.time ? '' : t('כל היום'), x.time && x.end ? '<bdi class="num">' + esc(x.time + '–' + x.end) + '</bdi>' : '', x.loc ? esc(x.loc) : '', x.cn ? esc(x.cn) : ''].filter(Boolean).join(' · ') + '</span></button>' + (x.time ? '<b class="tm num">' + esc(x.time) + '</b>' : '') + '</div>';
  };
  /* everything that happens on one day: late first, then by the hour, then the rest */
  /* today shows only what is still ahead: a meeting leaves when it ends, a reminder after its last time. An open task stays, its hour passing doesn't make it done */
  var gone = X.gone = function (d, s, e) { if (d !== todayStr() || !s) return false; if (e && e < s) return false; return (e || s) < nowHM(); };
  var dayRows = function (d) {
    var td = todayStr(), L = [], hid = 0;
    (d === td ? F.todayTasks() : F.allTasks().filter(function (x) { return x.due === d && F.isMine(x); })).forEach(function (x) { L.push([(x.done ? '4' : x.due < td ? '0' + x.due : x.time ? '2' + x.time : '3'), trow(x)]); });
    if (F.reminders) F.reminders().filter(function (r) { return r.time && F.remToday(r, d); }).forEach(function (r) { var tm = F.remTimes(r), rn = F.rndOf && F.rndOf(r), nx = tm.filter(function (q) { return !gone(d, q); })[0]; if (rn ? gone(d, rn.b) : !nx) { hid++; return; } L.push(['2' + (rn ? tm[0] || rn.a : nx), remRow(r)]); });
    if (F.calDay && S.cal) F.calDay(d).forEach(function (x) { if (x.kind === 'busy' && F.solo()) return; if (gone(d, x.time, x.end)) { hid++; return; } L.push([x.time ? '2' + x.time : '1', calRow(x)]); });
    L = L.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; }).map(function (x) { return x[1]; }); L.hid = hid; return L;
  };
  /* when something ends while the screen is open, it leaves by itself */
  var hid0 = null; setInterval(function () { if (document.visibilityState !== 'visible' || !S.ready || S.view !== 'today' || document.querySelector('#sheet:not(.hide)')) return; var a = document.activeElement; if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return; try { var n = todayStr() + dayRows(todayStr()).hid; if (hid0 !== null && n !== hid0) F.render(); hid0 = n; } catch (e) {} }, 30000);
  var emptyBox = X.empty = function (txt, k) { var a = F.homeArt().filter(function (q) { return ANIM.test(q); }); k = k || a[0] || bag(); return '<div class="empty">' + '<svg width="74" height="82" viewBox="0 0 74 82" aria-hidden="true">' + use(k, 0, 0, 74, 82) + '</svg><p>' + txt + '</p></div>'; };

  /* ---------- the cards on the home screen ---------- */
  var mini = function (a, s, b, pc, o) { return '<button class="card mini" data-a="' + a + '"' + data(o) + '><span class="s">' + s + '</span><b>' + b + '</b>' + pc + '</button>'; };
  var ndays = X.ndays = function (n) { return n === 0 ? t('היום') : n === 1 ? t('יום אחד') : tf('{n} ימים', { n: n }); };
  var best = function () { var r = null; F.habits().forEach(function (h) { var n = F.streak(h); if (!r || n > r.n) r = { h: h, n: n }; }); return r; };
  /* [name, half width?, only with someone else?, draw] */
  var CARD = X.CARD = {
    habits: ['הרגלים', 0, 0, function () {
      var hs = F.habits(); hs = hs.filter(function (h) { return h.fav; }).concat(hs.filter(function (h) { return !h.fav; })).slice(0, S.nTod ? 6 : 3); if (!hs.length) return '';
      return '<h2>' + t('הרגלים') + ' <small>' + t('לחיצה מוסיפה, גרירה לצד משנה') + '</small></h2><div class="pots">' + hs.map(function (h) { var v = F.hval(h.id), g = num(h.goal) || 1; return '<button class="pot" data-a="habitTap" data-id="' + esc(h.id) + '" data-lp="habitOpen"><svg viewBox="0 -8 60 106" width="56" height="99" aria-hidden="true">' + F.habPic(h, v / g) + '</svg><span class="t">' + esc(t(h.name)) + '</span><span class="s"><bdi class="num">' + esc(F.hpair(h, v)) + '</bdi></span><span class="pbar" aria-hidden="true"><i style="width:' + Math.min(100, Math.round(v / g * 100)) + '%"></i></span></button>'; }).join('') + '</div>';
    }],
    counts: ['סופרים ימים', 0, 0, function () { return F.countRow ? F.countRow() : ''; }],
    money: ['נשאר בתקציב', 1, 0, function () { var b = budget(); return mini('nGo', t(!b.bud ? 'הוצאות החודש' : b.left < 0 ? 'חריגה מהתקציב' : 'באמת נשאר'), nis(b.bud ? Math.abs(b.left) : b.used), (b.bud ? '<span class="s">' + tf('מתוך {a}', { a: nis(b.bud) }) + '</span>' : '') + '<svg viewBox="0 0 70 92" width="38" height="50" aria-hidden="true">' + ROOMS.jar(b.k).replace(/jarc/g, 'jarh') + '</svg>', { v: 'money' }); }],
    shop: ['צריך לקנות', 1, 0, function () { if (!S.shared) return ''; var o = F.shopItems().filter(function (s) { return !s.done; }), n = o.length, nm = o.slice(0, n > 3 ? 2 : 3).map(function (s) { return esc(s.name); }).join(', '); return mini('nGo', t('צריך לקנות'), n ? '<span class="nms">' + (n > 3 ? tf('{a} ועוד {n}', { a: nm, n: n - 2 }) : nm) + '</span>' : t('הכול יש'), '<svg width="52" height="47" aria-hidden="true">' + use(bag(), 0, 0, 52, 47) + '</svg>', { v: 'shop' }); }],
    pets: ['החיות', 1, 0, function () { return F.petCard ? F.petCard(mini) : ''; }],
    house: ['הבית החכם', 1, 0, function () { return mini('nHouse', t('הבית החכם'), t('מה להגיד'), thing('bulb', 44)); }],
    trip: ['הטיול', 1, 0, function () { return F.tripCard ? F.tripCard(mini) : ''; }],
    next: ['הדבר הבא היום', 1, 0, function () { var a = F.agendaLater()[0]; return mini('agendaSheet', a ? esc(a.title || '') : t('הדבר הבא היום'), a ? '<span class="num">' + esc(a.time) + '</span>' : t('יום פנוי'), thing('clock', 44)); }],
    debt: ['מה מצב החוב?', 1, 1, function () { var d = F.myDebt(); return mini('nDebt', S.nRid && d ? t(d.toMe ? 'מגיע לך' : 'מגיע ממך') : t('מה מצב החוב?'), !S.nRid ? t('לגלות') : d ? nis(d.amount) : t('סגורים'), (S.nRid && d ? '<span class="s">' + esc(F.debtHint(d.amount)) + '</span>' : '') + pic('gift', 44)); }],
    shared: ['הוצאנו יחד החודש', 1, 1, function () { return mini('nShared', t('הוצאנו יחד החודש'), nis(F.sumILS(F.sharedExp(monthKey(todayStr())))), pic('coffee', 44)); }],
    streak: ['רצף הרגלים', 1, 0, function () { var b = best(); return b ? mini('habitOpen', tf('רצף: {h}', { h: esc(t(b.h.name)) }), ndays(b.n).replace(t('היום'), '0'), thing('flame', 44), { id: b.h.id }) : ''; }],
    fer: ['מה פרננדה אומרת', 0, 0, function () { var l = F.homeLine(), s = l && (ES_() ? l.es : l.he); return s ? '<div class="card wd">' + (F.ferFace ? F.ferFace(44) : pic('fernanda', 40)) + '<span class="grow t">' + esc(s) + '</span></div>' : ''; }],
    insight: ['תובנות', 0, 0, function () { var L = F.insights(); if (!L.length) return ''; var i = ((S._insI || 0) + (S._insBump || 0)) % L.length; return '<button class="card wd" data-a="insightNext">' + thing('bulb', 40) + '<span class="grow t">' + esc(String(L[i]).replace(/^[^\p{L}\d]+/u, '')) + '</span><span class="s">›</span></button>'; }],
    maybe: ['אולי נגמר?', 0, 0, function () { return maybe(); }],
    news: ['מה חדש', 0, 1, function () { var L = F.activity(); return L.length ? '<h2>' + t('מה חדש') + btn('seenAll', t('ראיתי הכול'), 'link inl') + '</h2><section class="card list">' + L.slice(0, 3).map(function (a) { return '<div class="row">' + face(a.by, 30) + '<button class="grow" data-a="openTarget" data-t="' + esc(a.target) + '"><span class="t">' + esc(a.text) + '</span><span class="s">' + esc(F.member(a.by).name + ' · ' + F.agoLabel(a.at)) + '</span></button>' + (a.target ? '<button class="rb sm" data-a="react" data-t="' + esc(a.target) + '" data-v="❤️" aria-label="❤️">❤️</button>' : '') + '</div>'; }).join('') + (L.length > 3 ? btn('inbox', tf('עוד {n}', { n: L.length - 3 }), 'addrow') : '') + '</section>' : ''; }],
    box: ['ארגז החול', 1, 0, function () { return F.boxTile ? F.boxTile(mini) : ''; }],
    heater: ['כמה הדוד היה דלוק', 1, 0, function () { return X.heatCard ? X.heatCard(mini) : ''; }],
    guests: ['אורחים בדרך', 0, 0, function () { return '<button class="card wd" data-a="nGuests">' + pic('home', 40) + '<span class="grow t">' + t('אורחים בדרך') + '?</span><span class="s">›</span></button>'; }]
  };
  var MAPT = { next: 'next', debt: 'debt', shared: 'shared', streak: 'streak', fer: 'fer' };
  X.cards = function () {
    var c = F.ps('cards', null); if (typeof c === 'string') { try { c = JSON.parse(c); } catch (e) { c = null; } }
    if (!Array.isArray(c)) {
      c = ['habits', 'money', 'shop', 'counts', 'insight', 'maybe', 'news']; if (S.heater) c.splice(3, 0, 'heater');
      /* cards that were put on the old board on purpose come along */
      if (F.ps('board', null)) F.board().forEach(function (b) { if (MAPT[b.t] && c.indexOf(MAPT[b.t]) < 0) c.splice(4, 0, MAPT[b.t]); });
    }
    return c.filter(function (k) { return CARD[k]; });
  };
  var okCard = function (k) { return !(CARD[k][2] && F.solo()); };
  /* Today opens with little: what needs attention, the next few lines of the day and the first three cards. The rest waits under "more" */
  var TOP = 3, FEW = 4;
  X.alerts = function () {
    var A = [], b = S.catBox && S.catBox.box, B = budget();
    if (b && X.boxOn && X.boxOn()) { if (b.error) A.push(['nBoxGo', 'litter', t('תקלה בארגז החול')]); else if (b.wasteFull) A.push(['nBoxGo', 'litter', t('המגירה של הארגז מלאה')]); else if (b.litterLow) A.push(['nBoxGo', 'litter', t('חסר חול בארגז')]); }
    F.pets && F.pets().forEach(function (p) { var n = p.vac ? dnum(p.vac) : 99; if (n < 15) A.push(['nPet1', p.id, esc(tf('חיסון ל{n}', { n: p.n || t('חיה') })) + ', ' + (n < 0 ? t('באיחור') : X.ndays(n)), p.id]); });
    if (B.bud && B.left < 0 && X.cards().slice(0, TOP).indexOf('money') < 0) A.push(['nGo', 'rent', esc(tf('חריגה של {a} מהתקציב', { a: nis(-B.left) })), 'money']);
    if (S.heater && S.heater.on && S.heater.unsure) A.push(['nHeat', 'bell', t('הדוד דלוק כבר יותר מ־4 שעות')]);
    return A.length ? '<section class="card list alerts">' + A.map(function (a) { return '<button class="row full" data-a="' + a[0] + '" data-v="' + (a[3] || '') + '">' + pic(a[1], 32) + '<span class="grow t">' + a[2] + '</span><span class="s">›</span></button>'; }).join('') + '</section>' : '';
  };
  var cardsHtml = function () {
    var L = X.cards().filter(okCard).map(function (k) { var x = ''; try { x = CARD[k][3](); } catch (e) { console.warn(k, e); } return x && [k, x]; }).filter(Boolean), R = L.slice(TOP);
    return stack(L.slice(0, TOP)) + (R.length ? '<button class="more fold" data-a="nTodMore" aria-expanded="' + !!S.nTod + '"><span>' + t(S.nTod ? 'להציג פחות' : 'עוד') + (S.nTod ? '' : ': <small>' + R.map(function (q) { return t(CARD[q[0]][0]); }).join(', ') + '</small>') + '</span><b>' + (S.nTod ? '▴' : '▾') + '</b></button>' : '') + (S.nTod ? stack(R) : '') + (S.nTod || !R.length ? btn('nArrange', t('לסדר את הכרטיסים'), 'link mid') : '');
  };
  var stack = function (L) {
    var h = '', buf = []; var flush = function () { if (buf.length) h += '<div class="two' + (buf.length % 2 ? ' odd' : '') + '">' + buf.join('') + '</div>'; buf = []; };
    L.forEach(function (q) { var k = q[0], x = q[1]; if (CARD[k][1]) buf.push(x); else { flush(); h += x; } }); flush(); return h;
  };
  var maybe = function () { var x = F.smartSuggest ? F.smartSuggest()[0] : null; return x ? '<div class="card wd">' + pic('dairy', 40) + '<span class="grow"><span class="t">' + esc(tf('נגמר? {n}', { n: x.n })) + '</span><span class="s">' + esc(tf('לפני {d} ימים, בדרך כלל כל {e}', { d: x.since, e: x.every })) + '</span></span>' + btn('smartAdd', t('להוסיף'), 'pill', { v: x.n }) + '<button class="xx" data-a="smartSnoozeAll" aria-label="' + t('לא עכשיו') + '">✕</button></div>' : ''; };

  /* ---------- today ---------- */
  var V = {};
  V.today = function () {
    var td = todayStr(), sel = S.calSel && S.calSel >= td && S.calSel <= addDays(td, 6) ? S.calSel : td, now = new Date(), i, h;
    var left = F.todayTasks().filter(function (x) { return !x.done; }).length, es = ES_(), M = es ? ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] : ['בינואר', 'בפברואר', 'במרץ', 'באפריל', 'במאי', 'ביוני', 'ביולי', 'באוגוסט', 'בספטמבר', 'באוקטובר', 'בנובמבר', 'בדצמבר'];
    var nm = es ? ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][now.getDay()] : now.getDay() === 6 ? 'שבת' : 'יום ' + ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי'][now.getDay()];
    h = top_(nm, 0, now.getDate() + (es ? ' de ' : ' ') + M[now.getMonth()] + ' · ' + (left ? left === 1 ? t('משימה אחת להיום') : tf('{n} משימות להיום', { n: left }) : t('אין יותר משימות להיום'))) + room('today') + '<div class="cols"><div>';
    if (F.noteCard) h += F.noteCard(); if (X.weekCard) h += X.weekCard(); h += X.alerts();
    h += '<div class="days">'; for (i = 0; i < 7; i++) { var d = addDays(td, i), n = F.dayItems(d).filter(function (x) { return x.kind !== 'busy' && x.kind !== 'r' && !(x.kind === 'cal' && gone(d, x.time, x.end)); }).length; h += '<button data-a="calSel" data-d="' + d + '" class="' + (sel === d ? 'on' : '') + '" aria-pressed="' + (sel === d) + '"><span>' + (i ? DOW(wday(d)) : t('היום')) + '</span><b class="num">' + Number(d.slice(8)) + '</b><i class="' + (n ? 'dot' : '') + '"></i></button>'; } h += '</div>';
    var L = dayRows(sel), cut = L.length > FEW + 1 && S.nDayAll !== sel;
    h += '<section class="card list">' + (L.length ? (cut ? L.slice(0, FEW) : L).join('') + (cut ? btn('nDayMore', esc(tf('עוד {n} באותו יום', { n: L.length - FEW })) + ' ▾', 'addrow', { d: sel }) : '') : emptyBox(sel === td ? L.hid ? t('זהו להיום') : t('יום פנוי') : t('עוד אין כאן כלום'))) + '<div class="dfoot">' + btn('nAddDay', '+ ' + esc(tf('הוספה ל{d}', { d: ES_() ? F.dueLabel(sel).toLowerCase() : F.dueLabel(sel) })), 'addrow', { d: sel }) + (S.cal && X.calChips && !X.calChips() ? btn('nCals', t('יומנים'), 'addrow') : '') + '</div></section>' + (S.cal && X.calChips ? X.calChips() : '');
    if (S.calErr === 'api') h += '<p class="lab">' + t('צריך להפעיל את Google Calendar API בפרויקט בגוגל קלאוד, ואז לרענן.') + '</p>';
    if (!/calendar/.test(String(F.auth().scopes || ''))) h += '<button class="more m2" data-a="calConnect"><span>' + t('לחבר את היומן של גוגל') + '</span><b>›</b></button>';
    return h + '</div><div>' + cardsHtml() + '</div></div>';
  };

  /* ---------- all tasks ---------- */
  V.tasks = function () {
    var me = F.me(), td = todayStr(), f = S.nT || 'all', solo = F.solo(), all = F.allTasks(), st = S.taskStatus === 'done', others = F.others();
    var L = all.filter(function (x) { return solo || f === 'all' || (f === 'me' ? x.kind === 'g' || x.owner === me : f === 'both' ? x.owner === 'all' : x.owner === f); });
    var h = top_(t('הבית')) + room('tasks') + X.houseCards() + X.places() + '<h2>' + t('משימות') + '</h2>';
    if (!solo) h += '<div class="chips scroll">' + chip('nTf', f === 'all', t('הכול'), { v: 'all' }) + chip('nTf', f === 'me', t('שלי'), { v: 'me' }) + others.map(function (o) { return chip('nTf', f === o.email, esc(tf('של {w}', { w: o.name })), { v: o.email }); }).join('') + chip('nTf', f === 'both', t('משותף'), { v: 'both' }) + '</div>';
    h += '<form class="inp" data-f="quickTask"' + (solo ? ' style="margin-top:18px"' : '') + '><input name="q" placeholder="' + t('משימה חדשה… (מחר 18:00)') + '" aria-label="' + t('משימה') + '" autocomplete="off" enterkeyhint="done"><button aria-label="' + t('הוספה') + '">+</button></form><div class="gcols">';
    var g = function (n, l, day) { return l.length ? '<div><h2>' + n + '</h2><section class="card list">' + l.map(function (x) { return trow(x, day); }).join('') + '</section></div>' : ''; };
    var o = L.filter(function (x) { return !x.done; }).sort(F.taskSort), wk = addDays(td, 7), n = o.length;
    h += g(t('באיחור'), o.filter(function (x) { return x.due && x.due < td; }), 1) + g(t('היום'), o.filter(function (x) { return x.due === td; })) + g(t('השבוע'), o.filter(function (x) { return x.due > td && x.due <= wk; }), 1) + g(t('אחר כך'), o.filter(function (x) { return x.due > wk; }), 1) + g(t('בלי תאריך'), o.filter(function (x) { return !x.due; }));
    var R_ = F.reminders ? F.reminders() : [];
    if (f === 'all' || f === 'me') h += '<div><h2>' + t('תזכורות') + (R_.length ? btn('remList', t('הכול'), 'link inl') : '') + '</h2><section class="card list">' + R_.slice(0, 6).map(remRow).join('') + btn('remNew', '+ ' + t('תזכורת'), 'addrow') + '</section></div>';
    h += '</div>'; if (!n) h += '<section class="card" style="margin-top:14px">' + emptyBox(t('אין משימות')) + '</section>';
    var D = L.filter(function (x) { return x.done; }).sort(function (a, b) { return a.doneAt < b.doneAt ? 1 : -1; });
    if (D.length) h += btn('nDone', tf('בוצעו ({n})', { n: D.length }) + (st ? ' ▴' : ' ▾'), 'link') + (st ? '<section class="card list">' + D.slice(0, 80).map(function (x) { return trow(x, 1); }).join('') + '</section>' : '');
    if (S.tasksErr) h += '<section class="card" style="margin-top:12px">' + (S.tasksErr === 'api' ? t('צריך להפעיל את Google Tasks API בפרויקט בגוגל קלאוד, ואז לרענן.') : esc(S.tasksErr)) + '</section>';
    return h + btn('taskNew', '+ ' + t('משימה'), 'big');
  };

  /* ---------- money. One filter for the whole screen: categories, total and list always agree ---------- */
  var per = function () { var c = F.periodOf(todayStr()); if (!S.allP || S.allP > c) S.allP = c; return S.allP; };
  var paidBy = function (e, w) { return num(F.paidOf(e)[w]) > 0; };
  var whole = function () { var f = S.nM || 'all'; return f !== 'all' && f !== 'me'; };
  var items = X.items = function (key) {
    var r = F.periodRange(key), inR = function (d) { d = String(d || '').slice(0, 10); return d >= r[0] && d <= r[1]; }, me = F.me(), f = F.solo() && S.nM !== 'me' ? 'all' : S.nM || 'all', out = [];
    if (S.priv && (f === 'all' || f === 'me' || f === 'p:' + me)) S.priv.live('money').forEach(function (m) { if (inR(m.date) && !(f !== 'all' && f !== 'me' && m.kind === 'income')) out.push({ p: 1, inc: m.kind === 'income', r: m, mine: num(m.amountILS || m.amount), full: num(m.amountILS || m.amount) }); });
    if (S.shared && f !== 'me') S.shared.live('expenses').forEach(function (e) { if (!inR(e.date)) return; var my = F.myShare(e); if (f === 'all' && !(my > 0)) return; if (f.indexOf('p:') === 0 && !paidBy(e, f.slice(2))) return; out.push({ r: e, mine: my, full: num(e.amountILS || e.amount) }); });
    return out;
  };
  var amtOf = function (x) { return whole() ? x.full : x.mine; };
  V.money = function () {
    var key = per(), cur = F.periodOf(todayStr()), solo = F.solo(), me = F.me(), f = S.nM || 'all', all = items(key), b0 = num(F.ps('budget', 0)), h = top_(t('כסף')) + room('money');
    var used = 0, offs = {}, inc = 0; F.allItems(key).forEach(function (x) { if (X.off(x.r)) { var on = X.noTg(x.r) ? x.r.desc || t('הוצאה') : x.r.event; offs[on] = (offs[on] || 0) + x.amt; } else used += x.amt; });
    var rg = F.periodRange(key); if (S.priv) S.priv.live('money').forEach(function (m) { if (m.kind === 'income' && m.date >= rg[0] && m.date <= rg[1]) inc += num(m.amountILS || m.amount); });
    h += '<div class="mnav"><button class="xx" data-a="allP" data-n="-1" aria-label="' + t('חודש קודם') + '">‹</button><b>' + esc(F.periodLabel(key)) + '</b><button class="xx" data-a="allP" data-n="1" aria-label="' + t('חודש הבא') + '"' + (key >= cur ? ' disabled' : '') + '>›</button></div><div class="cols"><div>';
    h += X.tgHero(key, used, b0, offs, inc);
    if (!solo && F.members().length > 1) {
      var D = F.debts(), sd = num(F.ss('settleDay', 1)) || 1;
      h += (D.length ? D : [null]).map(function (d) { return '<section class="card us">' + (d ? face(d.from === me ? d.to : d.from, 40) : '<span class="ws two2">' + F.members().slice(0, 3).map(function (m) { return F.face(m.email, 34).replace(/class="/g, 'class="!'); }).join('') + '</span>') + '<span class="grow"><span class="s">' + (!d ? t('ביניכם') : esc(d.to === me ? tf('מגיע לך מ{w}', { w: F.member(d.from).name }) : d.from === me ? tf('מגיע ל{w} ממך', { w: F.member(d.to).name }) : tf('{a} ← {b}', { a: F.member(d.from).name, b: F.member(d.to).name }))) + '</span><b>' + (d ? nis(d.amount) : t('סגורים')) + '</b></span>' + (d ? '<button class="pill" data-a="settle" data-from="' + esc(d.from) + '" data-to="' + esc(d.to) + '" data-amt="' + d.amount + '">' + t('לסגור') + '</button>' : '') + '</section>'; }).join('') + (D.length ? '<p class="lab">' + tf('יום בחודש שבו סוגרים חשבון: {d}', { d: sd }) + '</p>' : '');
    }
    if (!solo && S.shared) h += '<h2>' + t('של מי ההוצאות') + '</h2><div class="chips">' + chip('nMf', f === 'all', t('הכול'), { v: 'all' }) + chip('nMf', f === 'me', t('רק שלי'), { v: 'me' }) + chip('nMf', f === 'both', t('משותף'), { v: 'both' }) + chip('nMf', f === 'p:' + me, t('שילמתי'), { v: 'p:' + me }) + F.others().map(function (o) { return chip('nMf', f === 'p:' + o.email, esc(tf('שולם ע״י {w}', { w: o.name })), { v: 'p:' + o.email }); }).join('') + '</div>';
    S.nEv = '';
    var by = {}, tot = 0, my = 0, fix = 0; all.forEach(function (x) { if (x.inc) return; var a = amtOf(x), c = F.catIds(x.r.category); F.catAdd(by, x.r.category, a); tot += a; my += x.mine; if (c.indexOf('rent') >= 0 || c.indexOf('bills') >= 0) fix += a; });
    if (f !== 'all' || S.nEv) { var sb = f === 'both' ? num(F.ss('budget', 0)) : 0; h += '<p class="line sum">' + [tf('סך הכול {a}', { a: nis(tot) }), whole() && Math.abs(tot - my) > .5 ? tf('החלק שלך {a}', { a: nis(my) }) : '', f === 'both' && fix ? tf('בלי שכירות וחשבונות {a}', { a: nis(tot - fix) }) : ''].filter(Boolean).join(' · ') + '</p>' + (sb ? '<p class="s sumb">' + t('תקציב משותף') + ': ' + tf('מתוך {a}', { a: nis(sb) }) + '</p><div class="bar' + (tot > sb ? ' over' : '') + '"><i style="width:' + Math.min(100, tot / sb * 100) + '%"></i></div>' : ''); }
    var ks = Object.keys(by).filter(function (k) { return by[k] > .004; }).sort(function (a, b) { return by[b] - by[a]; }), mx = by[ks[0]] || 1, cb = {};
    if (S.nCat && ks.indexOf(S.nCat) < 0) S.nCat = '';
    if (f === 'all') h += X.tgCats(key);
    else if (ks.length) h += '<h2>' + t('הוצאות לפי קטגוריה') + '</h2><section class="card cats">' + ks.slice(0, S.nMore ? 40 : 5).map(function (k) { var B = num(cb[k]), ov = B && by[k] > B; return '<button data-a="nCat" data-v="' + esc(k) + '" class="cat' + (S.nCat === k ? ' on' : '') + '" aria-pressed="' + (S.nCat === k) + '">' + cpic(k, F.CATS, 32) + '<span class="grow"><span class="cl"><span>' + esc(t(catOf(F.CATS, k)[2])) + '</span><b>' + nis(by[k]) + '<small> ' + (B ? tf('מתוך {a}', { a: nis(B) }) : tot ? Math.round(by[k] / tot * 100) + '%' : '') + '</small></b></span><span class="bar thin' + (ov ? ' over' : '') + '"><i style="width:' + Math.min(100, by[k] / (B || mx) * 100) + '%"></i></span></span></button>'; }).join('') + (ks.length > 5 ? btn('nMore', S.nMore ? t('פחות') : tf('עוד {n}', { n: ks.length - 5 }), 'addrow') : '') + '</section>';
    h += X.tgShops(all, amtOf) + '</div><div><h2>' + (S.nCat ? esc(t(catOf(F.CATS, S.nCat)[2])) + btn('nCat', t('הצגת הכול'), 'link inl', { v: S.nCat }) : t('כל ההוצאות') + (all.length ? btn(S.selMode ? 'selEnd' : 'selStart', t(S.selMode ? 'ביטול' : 'בחירה'), 'link inl') : '')) + '</h2>';
    var L = all.filter(function (x) { return !S.nCat || !x.inc && F.catIds(x.r.category).indexOf(S.nCat) >= 0; }).concat(!S.nCat && !S.nEv && (f === 'all' || f === 'both') && S.shared && !solo ? S.shared.live('settlements').filter(function (s) { return s.date >= rg[0] && s.date <= rg[1]; }).map(function (s) { return { st: 1, r: s }; }) : []).sort(function (a, b) { return a.r.date < b.r.date ? 1 : a.r.date > b.r.date ? -1 : String(b.r.createdAt || b.r.updatedAt || '').localeCompare(String(a.r.createdAt || a.r.updatedAt || '')); });
    if (L.length > 4) h += '<div class="inp sm"><input id="nq" placeholder="' + t('חיפוש: שם, סכום, קטגוריה') + '" aria-label="' + t('חיפוש') + '" autocomplete="off" value="' + esc(S.nQ || '') + '"></div>';
    h += '<section class="card list" id="nl">' + (L.length ? L.map(function (x, i) { return (i && L[i - 1].r.date === x.r.date ? '' : '<p class="dayh">' + esc(dname(x.r.date)) + '</p>') + mrow(x); }).join('') : '<div class="empty"><p>' + t('אין כאן כלום') + '</p></div>') + '</section>';
    var ln = function (a, k, n, s, r) { return '<button class="row full" data-a="' + a + '">' + pic(k, 32) + '<span class="grow"><span class="t">' + n + '</span>' + (s ? '<span class="s">' + s + '</span>' : '') + '</span><span class="s">' + (r == null ? '' : r) + ' ›</span></button>'; };
    h += '<h2>' + t('עוד בכסף') + '</h2><section class="card list">' + ln('nRep', 'star', t('איך עמדתי ביעדים'), t('סיכום חודש, והצעה לחודש הבא')) + ln('nTrend', 'money', t('חצי שנה אחורה'), t('לפי אמצעי תשלום, והשוואה לחודש שעבר')) + ln('nSum', 'receipt', t('סיכום חודשי')) + ln('nSubs', 'fun', t('מנויים'), t('כמה הם עולים בשנה')) + ln('nRec', 'rent', t('הוצאות והכנסות קבועות'), '', F.recDefs('priv').length + (S.shared && !solo ? F.recDefs('shared').length : 0)) +
      '<label class="row full">' + pic('file', 32) + '<span class="grow"><span class="t">' + t('ייבוא מהבנק או מהאשראי') + '</span><span class="s">' + t('אקסל, CSV או PDF') + '</span></span><span class="s">›</span><input type="file" id="bankFile" hidden></label>' + (S.shared && !solo ? '<label class="row full">' + pic('file', 32) + '<span class="grow t">' + t('לייבא כמשותף') + '</span><span class="s">›</span><input type="file" id="sharedFile" hidden></label>' : '') + '</section>';
    return h + X.moneySet(ln) + '</div></div>';
  };
  var mrow = X.mrow = function (x) {
    var e = x.r, w;
    if (x.st) return '<div class="row">' + face(e.from, 32) + '<span class="grow"><span class="t">' + t('סגירת חשבון') + '</span><span class="s">' + esc(F.mname(e.from) + (ES_() ? ' → ' : ' ← ') + F.mname(e.to) + (e.note ? ' · ' + e.note : '')) + '</span></span><b>' + nis2(num(e.amount)) + '</b><button class="xx" data-a="settleDel" data-id="' + esc(e.id) + '" aria-label="' + t('מחיקה') + '">✕</button></div>';
    var sub = [], list = x.inc ? F.INCOME : F.CATS, two = !x.p && e.paid && Object.keys(e.paid).length > 1;
    if (!x.p) { w = two ? t('שניכם שילמתם') : e.paidBy === F.me() ? t('שילמתי') : tf('שולם ע״י {w}', { w: F.member(e.paidBy).name }); sub.push(esc(w)); if (Math.abs(x.full - x.mine) > .01) sub.push(whole() ? tf('החלק שלך {a}', { a: nis2(x.mine) }) : tf('מתוך {a}', { a: nis2(x.full) })); }
    if (e.currency && e.currency !== 'ILS') sub.push('<bdi>' + money(num(e.amount), e.currency) + '</bdi>');
    var ml = F.methodLabel ? F.methodLabel(e.method) : ''; if (e.recId) sub.push(t('קבועה')); if (e.event) sub.push(esc(e.event)); if (X.noTg(e)) sub.push(t('לא ביעד')); if (!x.p) { var bd = F.badge('exp:' + e.id).trim(); if (bd) sub.push(esc(bd)); }
    var nm = e.desc || t(catOf(list, e.category)[2]);
    return '<button class="row full !row" data-a="' + (x.p ? 'moneyEdit' : 'expEdit') + '" data-id="' + esc(e.id) + '" data-q="' + esc((nm + ' ' + F.catIds(e.category).map(function (k) { return t(catOf(list, k)[2]); }).join(' ') + ' ' + x.full + ' ' + x.mine + ' ' + (e.note || '') + ' ' + ml).toLowerCase()) + '">' + cpic(e.category, list, 34) + '<span class="grow"><span class="t">' + esc(nm) + '</span>' + (sub.length ? '<span class="s">' + sub.join(' · ') + '</span>' : '') + '</span><b><bdi' + (x.inc ? ' class="inc"' : '') + '>' + (x.inc ? '+' : '') + nis2(amtOf(x)) + '</bdi></b></button>';
  };
  var filt = function () { var q = $('nq'), l = $('nl'); if (!l) return; var v = q ? q.value.trim().toLowerCase().replace(/[₪,]/g, '') : ''; [].forEach.call(l.children, function (r) { var s = r.getAttribute('data-q'); r.style.display = !v || (s && s.replace(/[₪,]/g, '').indexOf(v) >= 0) ? '' : 'none'; }); };
  document.addEventListener('input', function (e) { if (e.target.id === 'nq') { S.nQ = e.target.value; filt(); } });
  X.trend = function () {
    var key = per(), ks = [], i, tots, mx, all = F.allItems(key), tot = 0, bm = {}; for (i = 5; i >= 0; i--) ks.push(F.shiftMonth(key, -i)); tots = ks.map(F.allTotal); mx = Math.max.apply(null, tots.concat([1]));
    all.forEach(function (x) { tot += x.amt; var k = x.r.method || ''; bm[k] = (bm[k] || 0) + x.amt; });
    var pv = tots[4], pc = pv ? Math.round((tot - pv) / pv * 100) : null, mk = Object.keys(bm).filter(function (k) { return bm[k] > .004; }).sort(function (a, b) { return bm[b] - bm[a]; });
    S.form = { kind: 'nTrend' };
    F.sheet(X.head(t('חצי שנה אחורה')) + N('<div class="!nx"><section class="card hy">' + tots.map(function (x, j) { return '<button data-a="nTrendGo" data-k="' + ks[j] + '"><b class="num">' + (x / 1000).toFixed(1) + 'K</b><i style="height:' + Math.max(4, x / mx * 110) + 'px' + (ks[j] === key ? ';background:var(--bur)' : '') + '"></i><span class="s">' + esc(F.monthName(ks[j]).slice(0, 3)) + '</span></button>'; }).join('') + '</section>' +
      (pc == null ? '' : '<p class="lab">' + tf('השוואה לתקופה הקודמת: {p}', { p: '<bdi>' + (pc > 0 ? '+' : '') + pc + '%</bdi>' }) + ' (' + nis(pv) + ')</p>') + (mk.length ? '<h2>' + t('איך שולם') + '</h2><section class="card list">' + mk.map(function (k) { return '<div class="row"><span class="grow t">' + esc(k ? F.methodLabel(k).replace(/^[^\p{L}\d]+/u, '') : t('לא צוין')) + '</span><b>' + nis(bm[k]) + '</b></div>'; }).join('') + '</section>' : '') + '</div>'));
  };
  X.head = function (title, ok) { return '<div class="sheet-h"><button class="x" data-a="close">' + t(ok ? 'ביטול' : 'סגירה') + '</button><span class="h-font">' + title + '</span>' + (ok ? '<button class="ok" data-a="' + ok[0] + '">' + ok[1] + '</button>' : '<span style="width:60px"></span>') + '</div>'; };

  /* ---------- shopping ---------- */
  var AISLE = [
    ['freezer', /קפוא|גלידה|ארטיק|שלגון|congelad|helado/], ['clean', /נייר|טואלט|מגבונ|סבון|שמפו|מרכך|כביסה|מדיח|אקונומיקה|ספוג|שקיות|אשפה|משחת|דאודורנט|papel|jab[oó]n|champ|detergente|esponja|lavandina/], ['drinks', /קולה|מיץ|בירה|יין|סודה|מים מינר|jugo|cerveza|vino|gaseosa/],
    ['pantry', /לחם|פית|אורז|פסטה|קמח|סוכר|מלח|שמן|קפה|קפסול|תה(?=\s|$)|שימורי|טונה|רסק|עדש|חומוס|טחינה|קורנפלקס|גרנולה|דבש|ריבה|שוקולד|עוגי|חטיף|אגוז|pan(?=\s|$)|arroz|fideos|harina|az[uú]car|sal(?=\s|$)|aceite|caf[eé]|yerba|at[uú]n|chocolate|galletit/],
    ['fridge', /חלב|גבינ|קוטג|יוגורט|שמנת|חמאה|ביצים|ביצה|עוף|בשר|נקניק|סלמון|דג(?=\s|$)|דגים|טופו|מעדן|leche|queso|yogur|crema|manteca|huevo|pollo|carne|jam[oó]n|pescado|tofu/],
    ['veg', /עגבני|מלפפונ|בצל|שום|תפוח|בננ|לימון|אבוקדו|גזר|חסה|פלפל|חציל|קישוא|כרוב|ברוקולי|תרד|כוסברה|פטרוזיל|נענע|בטטה|פטריות|תפוז|קלמנטינ|ענבים|אבטיח|מלון|תות|אגס|מנגו|tomate|pepino|cebolla|ajo|papa|manzana|banana|lim[oó]n|palta|zanahoria|lechuga|morr[oó]n|berenjena|naranja|uva|frutilla/]
  ];
  var aisle = function (i) {
    var c = i.category || 'other', has_ = function (k) { return F.SHOPCATS.some(function (x) { return x[0] === k; }); }; if (c !== 'other' && has_(c)) return c;
    var n = String(i.name || '').toLowerCase(); for (var k = 0; k < AISLE.length; k++) if (AISLE[k][1].test(n) && has_(AISLE[k][0])) return AISLE[k][0]; return 'other';
  };
  var groups = function (L, row) { return F.SHOPCATS.map(function (c) { var l = L.filter(function (i) { return aisle(i) === c[0]; }); return l.length ? '<section class="card list dep"><div class="dh">' + cpic(c[0], F.SHOPCATS, 30) + '<b>' + esc(t(c[2])) + '</b></div>' + l.map(row).join('') + '</section>' : ''; }).join(''); };
  var emo = function (e) { return e ? '<span class="emo e2">' + esc(e) + '</span>' : ''; };
  X.qn = function (v) { var p = F.qParse(v); return esc(String(Math.round(p.n * 1000) / 1000)) + (p.u && p.u !== 'יח׳' ? '<small>' + esc(t(p.u)) + '</small>' : ''); };
  F.qStepHtml = function (i) { var b = function (d, c) { return '<button data-a="qInc" data-id="' + esc(i.id) + '" data-d="' + d + '" aria-label="' + c + '">' + c + '</button>'; }; return '<span class="qstep">' + b(-1, '−') + '<b class="num">' + X.qn(i.qty) + '</b>' + b(1, '+') + '</span>'; };
  var srow = function (s) {
    var p = F.qParse(s.qty), q = X.qn(s.qty), sub = [p.note, F.placesOf(s).join(' / '), s.done && s.doneBy && s.doneBy !== F.me() ? F.member(s.doneBy).name : '', F.badge('shop:' + s.id).trim()].filter(Boolean).join(' · ');
    return '<div class="row !row' + (s.done ? ' done' : '') + '"><button class="ck" data-a="shopToggle" data-id="' + esc(s.id) + '" aria-pressed="' + !!s.done + '" aria-label="' + t('נקנה') + '">' + (s.done ? '✓' : '') + '</button><button class="in3" data-a="shopEdit" data-id="' + esc(s.id) + '">' + (s.emoji ? emo(s.emoji) : '<span class="emo e2">' + cpic(aisle(s), F.SHOPCATS, 26) + '</span>') + '<span class="grow"><span class="t">' + esc(s.name) + '</span>' + (sub ? '<span class="s">' + esc(sub) + '</span>' : '') + '</span></button>' + (s.done ? '' : '<span class="qs"><button data-a="qInc" data-id="' + esc(s.id) + '" data-d="-1" aria-label="−">−</button>') + '<button class="qq num" data-a="shopEdit" data-id="' + esc(s.id) + '" aria-label="' + t('כמות') + '">' + (s.done ? '⋯' : q) + '</button>' + (s.done ? '' : '<button data-a="qInc" data-id="' + esc(s.id) + '" data-d="1" aria-label="+">+</button></span>') + '</div>';
  };
  V.shop = function () {
    if (!S.shared) return top_(t('קניות')) + room('shop') + '<section class="card" style="margin-top:18px">' + emptyBox(t('צריך קודם מרחב משותף')) + '</section>';
    if (S.shopView !== 'staples' && F.superOn()) {
      var tb = F.topbar, ttl = ''; F.topbar = function (x) { ttl = String(x).replace(/^🛒\s*/, ''); return ''; };
      try { var sv = F.vSuper(); } finally { F.topbar = tb; }
      return top_(ttl) + '<div class="!oldview !sup">' + N_(sv) + '</div>';
    }
    var st = S.shopView === 'staples', items_ = F.shopItems(), open = items_.filter(function (i) { return !i.done; }), got = items_.filter(function (i) { return i.done; }), h = top_(t('קניות')) + room('shop');
    h += '<div class="seg" style="margin-top:16px"><button data-a="shopBack" class="' + (st ? '' : 'on') + '">' + t('חסר עכשיו') + (open.length ? ' · ' + open.length : '') + '</button><button data-a="staples" class="' + (st ? 'on' : '') + '">' + t('מוצרים קבועים') + '</button></div>';
    if (st) return h + staples();
    h += '<form class="inp" data-f="shopAdd"><input name="q" placeholder="' + t('מה חסר? (חלב, 2 לחם)') + '" aria-label="' + t('מה חסר?') + '" autocomplete="off" enterkeyhint="done" list="stapleNames"><button aria-label="' + t('הוספה') + '">+</button></form><datalist id="stapleNames">' + S.shared.live('staples').map(function (s) { return '<option value="' + esc(s.name) + '">'; }).join('') + '</datalist>';
    var sg = F.smartSuggest(); if (sg.length) h += '<div class="sg"><p class="lab">' + t('אולי נגמר?') + btn('smartSnoozeAll', t('לא עכשיו'), 'link inl') + '</p><div class="chips scroll">' + sg.map(function (x) { return chip('smartAdd', 0, '+ ' + esc(x.n), { v: x.n }).replace('<button', '<button title="' + esc(tf('לפני {d} ימים, בדרך כלל כל {e}', { d: x.since, e: x.every })) + '"'); }).join('') + '</div></div>';
    var pl = {}; open.forEach(function (i) { F.placesOf(i).forEach(function (p) { pl[p] = (pl[p] || 0) + 1; }); }); var hid = F.storeHidden(), pk = Object.keys(pl).filter(function (p) { return hid.indexOf(p) < 0; }).sort(function (a, b) { return pl[b] - pl[a]; });
    if (S.shopPlace && !pl[S.shopPlace]) S.shopPlace = '';
    if (pk.length > 1) h += '<div class="chips scroll">' + chip('shopPlace', !S.shopPlace, t('כל החנויות'), { v: '' }) + pk.map(function (p) { return chip('shopPlace', S.shopPlace === p, esc(p) + ' <small>' + pl[p] + '</small>', { v: p }); }).join('') + '</div>';
    var L = open.filter(function (i) { return !S.shopPlace || F.placesOf(i).indexOf(S.shopPlace) >= 0; });
    h += open.length ? btn('superStart', t('אני בסופר'), 'big') : '<section class="card" style="margin-top:14px">' + emptyBox(t('הכול יש. המקרר מרוצה')) + '</section>';
    h += '<div class="gcols">' + groups(L, srow) + '</div>';
    if (got.length) h += '<h2>' + t('כבר נקנה') + btn('shopClear', t('ניקוי'), 'link inl') + '</h2><section class="card list">' + got.map(srow).join('') + '</section>' + btn('shopToExp', t('להפוך להוצאה'), 'big lite');
    return h;
  };
  var N_ = function (h) { return h.replace(/class="/g, 'class="!').replace(/class="([^"]*)"/g, function (_, c) { return 'class="' + c.split(' ').map(function (k) { return k.charAt(0) === '!' ? k : '!' + k; }).join(' ') + '"'; }); };
  var staples = function () {
    var q = S.stapleQ.trim().toLowerCase(), hid = F.stapleHidden(), h = '<p class="lab">' + t('לחיצה על מוצר שנגמר מוסיפה אותו לרשימה.') + '</p>', inL = {};
    F.shopItems().forEach(function (i) { if (!i.done) { if (i.stapleId) inL[i.stapleId] = 1; inL['n:' + String(i.name).toLowerCase()] = 1; } });
    var L = S.shared.live('staples').filter(function (s) { return (!q || String(s.name).toLowerCase().indexOf(q) >= 0) && (!S.stapleCat || (s.category || 'other') === S.stapleCat) && (S.showHidden ? hid.indexOf(s.id) >= 0 : hid.indexOf(s.id) < 0); }).sort(function (a, b) { return String(a.name).localeCompare(b.name, 'he'); });
    h += '<div class="inp sm"><input id="stapleQ" placeholder="' + t('חיפוש') + '" aria-label="' + t('חיפוש') + '" autocomplete="off" value="' + esc(S.stapleQ) + '"></div>';
    h += '<div class="gcols">' + groups(L, function (s) {
      var on = inL[s.id] || inL['n:' + String(s.name).toLowerCase()], lp = S.lpStaple && S.lpStaple.id === s.id, sub = [s.qty && F.qFmt ? F.qFmt(F.qParse(s.qty)) : s.qty, F.placesOf(s).join(' / ')].filter(Boolean).join(' · ');
      return '<div class="row !row">' + emo(s.emoji) + '<button class="grow" data-a="stapleEdit" data-id="' + esc(s.id) + '"><span class="t">' + esc(s.name) + '</span>' + (sub ? '<span class="s">' + esc(sub) + '</span>' : '') + '</button>' + (on ? '<button class="s inl2" data-a="stapleToggle" data-id="' + esc(s.id) + '">✓ ' + t('ברשימה') + '</button>' : lp ? '<span class="qs"><button data-a="lpQty" data-n="-1">−</button><b>' + esc(S.lpStaple.qty || '1') + '</b><button data-a="lpQty" data-n="1">+</button></span>' + btn('lpAdd', t('הוספה'), 'pill') : '<button class="pill" data-a="stapleToggle" data-id="' + esc(s.id) + '" data-lp="stapleLP">' + t('נגמר +') + '</button>') + '</div>';
    }) + '</div>';
    if (!L.length) h += '<section class="card"><div class="empty"><p>' + t(q ? 'לא מצאתי.' : 'עוד אין מוצרים קבועים.') + '</p></div></section>';
    return h + btn('stapleNew', '+ ' + t('מוצר קבוע'), 'big lite') + (hid.length ? btn('showHidden', S.showHidden ? t('חזרה לקבועים') : tf('מוסתרים ({n})', { n: hid.length }), 'link mid') : '');
  };

  F.habPic = function (h, k) { return ROOMS.plant(k, h.color || P().shop[0], P().habit[1]); }; F.habCup = function () { return ''; };   /* cups.js adds bottles */

  /* drawings of categories and small signs for the older windows */
  F.picCat = function (id, list, n) { return N('<span class="pci">' + cpic(id, list, n || 26) + '</span>'); };
  F.hasPic = function (id, list) { return /<svg/.test(cpic(id, list, 20)); };
  F.insPic = function (e) { return e === '💡' ? pic('bulb', 30) : e === '🔥' ? thing('flame', 30) : e === '🎉' ? pic('star', 30) : e; };
  var setup0 = F.vSetup;
  F.vSetup = function () {
    var h = setup0.apply(this, arguments), i = h.indexOf('</div>', h.indexOf('</button>')) + 6;
    return '<div class="nx nosearch">' + N(top_(t('נעים להכיר')) + room('today')) + '</div><div class="oldview setup">' + h.slice(i).replace('👫 ', '').replace('🔗 ', '').replace('⚠️ ', '') + '</div>';
  };

  /* ---------- habits: a plant each, any day can be corrected ---------- */
  V.habits = function () {
    var td = todayStr(), d = S.habDay && S.habDay <= td ? S.habDay : td, hs = F.habits(), h = top_(t('הרגלים')) + room('habits'), i, x;
    if (!hs.length) return h + '<section class="card" style="margin-top:18px">' + emptyBox(t('עוד אין הרגלים.'), 'plant') + '</section>' + btn('habitNew', '+ ' + t('הרגל חדש'), 'big');
    var met = function (y, q) { return F.hval(y.id, q) >= (num(y.goal) || 1); }, sun = addDays(d, -wday(d)), dm = function (q) { return Number(q.slice(8)) + '.' + Number(q.slice(5, 7)); };
    h += '<div class="mnav"><button class="xx" data-a="habWeek" data-v="-1" aria-label="' + t('שבוע קודם') + '">‹</button><b dir="ltr" class="num">' + dm(sun) + ' – ' + dm(addDays(sun, 6)) + '</b><button class="xx" data-a="habWeek" data-v="1" aria-label="' + t('שבוע הבא') + '"' + (addDays(sun, 6) >= td ? ' disabled' : '') + '>›</button></div><div class="cols"><div><div class="days">';
    for (i = 0; i < 7; i++) { x = addDays(sun, i); h += '<button data-a="habDay" data-d="' + x + '" class="' + (x === d ? 'on' : '') + '" aria-pressed="' + (x === d) + '"' + (x > td ? ' disabled' : '') + '><span>' + (x === td ? t('היום') : DOW(i)) + '</span><b class="num">' + Number(x.slice(8)) + '</b><i class="' + (x <= td && hs.every(function (y) { return met(y, x); }) ? 'dot' : '') + '"></i></button>'; }
    h += '</div><h2>' + esc(F.dateLabel(d)) + (d === td ? '' : ' <small>' + t('אפשר לתקן') + '</small>' + btn('habDay', t('חזרה להיום'), 'link inl', { d: td })) + '</h2><section class="card list">' + hs.map(function (y) {
      var v = F.hval(y.id, d), g = num(y.goal) || 1, n = F.streak(y), id = data({ id: y.id });
      return '<div class="row hab"><svg viewBox="0 -8 60 106" width="40" height="71" aria-hidden="true">' + F.habPic(y, v / g) + '</svg><button class="grow" data-a="habitOpen"' + id + '><span class="t">' + esc(t(y.name)) + '</span><span class="s">' + (v >= g ? t(F.habCup(y) ? 'מלא!' : 'פרח!') : esc(tf('יעד: {g} {u}', { g: F.hnum(y, g), u: F.hunit(y) }).trim())) + (n > 1 ? ' · ' + tf('{n} ברצף', { n: n }) : '') + '</span></button><span class="hq" dir="ltr"><button class="st" data-a="habStep"' + id + ' data-v="-1" aria-label="' + t('להוריד') + '">−</button><button class="n num" data-a="habExact"' + id + ' aria-label="' + t('לשנות כמות') + '">' + esc(F.hnum(y, v)) + '</button><button class="st p" data-a="habStep"' + id + ' data-v="1" aria-label="' + t('הוספה') + '">+</button></span></div>';
    }).join('') + btn('habitNew', '+ ' + t('הרגל חדש'), 'addrow') + '</section></div><div>';
    var mk = S.habMonth || monthKey(d), only = S.habOnly && hs.filter(function (y) { return y.id === S.habOnly; })[0], nd = new Date(Number(mk.slice(0, 4)), Number(mk.slice(5)), 0).getDate(), L = only ? [only] : hs;
    h += '<div class="mnav top2"><button class="xx" data-a="habMonth" data-v="-1" aria-label="' + t('חודש קודם') + '">‹</button><b>' + esc(F.monthName(mk)) + '</b><button class="xx" data-a="habMonth" data-v="1" aria-label="' + t('חודש הבא') + '"' + (mk >= monthKey(td) ? ' disabled' : '') + '>›</button></div>' + (hs.length > 1 ? '<div class="chips scroll">' + chip('habOnly', !only, t('הכול'), { id: '' }) + hs.map(function (y) { return chip('habOnly', only === y, esc(t(y.name)), { id: y.id }); }).join('') + '</div>' : '') + '<section class="card cal">';
    for (i = 0; i < 7; i++) h += '<span class="wdn">' + DOW(i).charAt(0) + '</span>'; for (i = wday(mk + '-01'); i > 0; i--) h += '<span></span>';
    for (i = 1; i <= nd; i++) { x = mk + '-' + pad(i); var k = x > td ? 0 : L.reduce(function (s, y) { return s + Math.min(1, F.hval(y.id, x) / (num(y.goal) || 1)); }, 0) / L.length; h += '<button data-a="habDay" data-d="' + x + '" data-up="1" class="cd num' + (x === d ? ' on' : '') + '"' + (x > td ? ' disabled' : ' style="background:' + mix(P().habit[1], P().dash, Math.round(k * 85) / 100) + '"') + '>' + i + '</button>'; }
    return h + '</section><p class="lab">' + t('כמה שיותר צבע, יותר הרגלים הושלמו') + '</p></div></div>';
  };
  F.V2 = V;

  /* ---------- rendering ---------- */
  var draw = function () { var v = V[S.view] ? S.view : 'today'; S._am = amap(); try { return '<div class="nx v-' + v + '" style="--wall:' + wall(v) + '">' + N(V[v]()) + '</div>'; } finally { S._am = null; } };
  F.vToday = draw; F.vTasks = draw; F.vMoney = draw; F.vShop = draw;
  var _r = F.render;
  F.render = function () {
    /* a home that follows the phone's old pet icon gets its drawings written down once, so everyone in it sees the same */
    if (S.ready && S.shared && !S._artSaved) { S._artSaved = 1; if (F.ss('art', null) == null && F.homeArt().length) { var a = F.homeArt(), old = /^(dog|cats|chi)/.test(String(store.get('fer.icon') || '')); if (old) F.setSet(S.shared, 'art', a).catch(function () {}); } }
    var r = _r.apply(this, arguments), nx = !S.needSetup;
    document.documentElement.classList.toggle('nx-on', nx); document.documentElement.classList.toggle('leo', nx && has('leo'));
    if (nx) { filt(); var m = document.querySelector('meta[name=theme-color]'); if (m && S.ready) m.setAttribute('content', wall(V[S.view] ? S.view : 'today')); [].forEach.call(document.querySelectorAll('.tabbar [data-tab]'), function (b) { var k = b.getAttribute('data-tab'), on = k === S.view || (k === 'tasks' && ['pets', 'trip', 'house', 'box'].indexOf(S.view) >= 0); b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); }
    return r;
  };

  /* tab bar: today, habits, +, money, shopping */
  var bar = $('tabbar');
  if (bar) bar.innerHTML = [['today', 'sun', 'היום'], ['tasks', 'home', 'הבית'], ['habits', 'plant', 'הרגלים'], ['money', 'coin', 'כסף'], ['shop', 'bag', 'קניות'], ['add']].map(function (b) { return b[1] ? '<button data-a="' + (b[0] === 'habits' ? 'habits' : 'tab') + '" data-tab="' + b[0] + '" data-v6="1"><span class="i">' + ui(b[1]) + '</span><span data-i18n>' + b[2] + '</span></button>' : '<button data-a="tab" data-tab="add" class="plus" data-v6="1" aria-label="+"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>'; }).join('');

  /* ---------- actions ---------- */
  var at = function (el, k) { return el.getAttribute('data-' + k); };
  var arrange = function () {
    var on = X.cards(), off = Object.keys(CARD).filter(function (k) { return on.indexOf(k) < 0; }); S.form = { kind: 'nArr' };
    var row = function (k, b) { return '<div class="row"><span class="grow t">' + t(CARD[k][0]) + '</span>' + b + '</div>'; }, L = on.filter(okCard), O = off.filter(okCard);
    F.sheet(X.head(t('הכרטיסים בבית')) + N('<div class="!nx"><p class="lab">' + t('שלושת הראשונים רואים מיד. השאר מחכים מתחת ל"עוד".') + '</p><section class="card list">' + L.map(function (k, i) { return (i === TOP ? '<p class="lab cutl">' + t('מתחת ל"עוד"') + '</p>' : '') + row(k, (i ? '<button class="xx" data-a="nCup" data-v="' + k + '" aria-label="' + t('קודם יותר') + '">↑</button>' : '') + '<button class="xx" data-a="nCt" data-v="' + k + '" aria-label="' + t('להוריד') + '">−</button>'); }).join('') + '</section>' + (O.length ? '<h2>' + t('אפשר להוסיף') + '</h2><section class="card list">' + O.map(function (k) { return row(k, '<button class="xx" data-a="nCt" data-v="' + k + '" aria-label="' + t('הוספה') + '">+</button>'); }).join('') + '</section>' : '') + '<p class="lab">' + t('הרשימה של היום נשארת תמיד למעלה.') + '</p></div>'));
  };
  var saveCards = function (c) { var s = $('sheet').querySelector('.sheet'), y = s ? s.scrollTop : 0; F.run(F.setSet(S.priv, 'cards', c)).catch(function () {}); F.render(); arrange(); s = $('sheet').querySelector('.sheet'); if (s) s.scrollTop = y; };
  Object.assign(F.A, {
    nGo: function (el) { var v = at(el, 'v'); F.close(); if (v === 'shop') S.shopView = 'list'; S.nQ = ''; F.go(v); },
    nTodMore: function () { S.nTod = !S.nTod; F.render(); }, nDayMore: function (el) { S.nDayAll = at(el, 'd'); F.render(); }, nPet1: function (el) { S.nPet = at(el, 'v'); F.go('pets'); },
    nAddDay: function (el) { F.taskForm(null, { due: at(el, 'd') }); },
    nTf: function (el) { S.nT = at(el, 'v'); S.tasksTab = S.nT === 'both' ? 'shared' : 'all'; F.render(); }, nDone: function () { S.taskStatus = S.taskStatus === 'done' ? 'open' : 'done'; F.render(); },
    nMf: function (el) { var v = at(el, 'v'); S.nM = S.nM === v ? 'all' : v; S.nCat = ''; F.render(); }, nEv: function (el) { var v = at(el, 'v'); S.nEv = S.nEv === v ? '' : v; F.render(); }, nCat: function (el) { var v = at(el, 'v'); S.nCat = S.nCat === v ? '' : v; F.render(); }, nMore: function () { S.nMore = !S.nMore; F.render(); },
    nTrend: function () { X.trend(); }, nTrendGo: function (el) { S.allP = at(el, 'k'); F.close(); F.render(); }, nSum: function () { F.summarySheet(); }, nRec: function () { F.recList(); },
    nArrange: arrange, nCup: function (el) { var c = X.cards(), v = at(el, 'v'), i = c.indexOf(v), j = i - 1; while (j > 0 && !okCard(c[j])) j--; c.splice(i, 1); c.splice(Math.max(0, j), 0, v); saveCards(c); }, nCt: function (el) { var c = X.cards(), v = at(el, 'v'), i = c.indexOf(v); if (i < 0) c.push(v); else c.splice(i, 1); saveCards(c); },
    nDebt: function () { if (S.nRid) { S.nRid = 0; S.nM = 'both'; F.go('money'); return; } S.nRid = 1; F.render(); clearTimeout(F._ridT); F._ridT = setTimeout(function () { S.nRid = 0; if (S.view === 'today') F.render(); }, 8000); },
    nShared: function () { S.nM = 'both'; F.go('money'); }, boardEditSet: function () { F.close(); F.go('today'); arrange(); }, boardEdit: function () {}
  });
  /* old ways in keep working: a link to money with a tab, a new task from the tasks screen */
  var _go = F.go; F.go = function (v) { if (v === 'money' && S.moneyTab === 'shared') { S.nM = 'both'; S.moneyTab = 'all'; } S.selMode = false; return _go.apply(this, arguments); };
  S.moneyTab = 'all';
})();
