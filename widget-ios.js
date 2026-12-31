/* Fernanda · the iPhone widget. Runs inside the Scriptable app, not in the site.
   A short script on the phone downloads this file, so a new look arrives without copying anything again.
   conf: { url, box, app, site, es }. The page wid.js runs the same file to show how it will look */
module.exports = async function (conf) {
  const es = !!conf.es, rtl = !es, T = (h, s) => es ? s : h, fam = config.widgetFamily || conf.fam || 'medium';
  const ask = String((typeof args !== 'undefined' && args.widgetParameter) || conf.param || '').trim();
  const fm = FileManager.local(), dir = fm.joinPath(fm.cacheDirectory(), 'fernanda-w1'); if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
  const keep = fm.joinPath(dir, 'last.json');

  /* ---------- the data. With no network the last one is shown, with its time ---------- */
  const get = async u => { const r = new Request(u); r.timeoutInterval = 12; return await r.loadJSON(); };
  let d, old = false;
  try {
    d = conf.data || await get(conf.url); if (!d.ok && !conf.box) throw new Error(d.error || d.msg || '?');
    if (conf.box && !conf.data) { const p = await get(conf.box); if (!p.ok) throw new Error(p.error || '?'); d = Object.assign({}, d.ok ? d : {}, p.card); }
    if (!conf.data) fm.writeString(keep, JSON.stringify(d));
  } catch (e) { if (fm.fileExists(keep)) { d = JSON.parse(fm.readString(keep)); old = true; } else d = { bad: String(e.message || e) }; }

  const K = d.tasks || {}, L = Object.assign({ bg: '#F6F0E4', card: '#FFFBF5', ink: '#2B211E', lead: '#8C2A33', muted: '#8A7A70', wall: '#F5D3DD', hab: '#F3D9C4', shop: '#D2E0F2', room: 'c' }, K.look || {});
  const c = (h, a) => new Color(h, a == null ? 1 : a), now = new Date(), p2 = n => ('0' + n).slice(-2), day = now.getFullYear() + '-' + p2(now.getMonth() + 1) + '-' + p2(now.getDate()), hm = p2(now.getHours()) + ':' + p2(now.getMinutes());
  const stale = !!K.day && K.day !== day;   /* yesterday's amounts are not today's */
  const habits = (d.habits || []).map(h => stale ? Object.assign({}, h, { v: 0, s: '0/' + String(h.s || '').split('/').pop() }) : h);
  const pick = K.pick || {}, shown = pick.n == null ? habits : habits.slice(0, pick.n), noList = !!pick.nl && shown.length > 0;   /* chosen in Fernanda */
  const rows = stale ? [] : (K.rows || (K.open || []).map(t => ({ t: t }))).filter(r => !(r.e && r.e < hm));

  /* ---------- helpers. Hebrew rows are built from right to left ---------- */
  const F = (n, b) => b ? Font.boldRoundedSystemFont(n) : Font.mediumRoundedSystemFont(n);
  const txt = (s, v, n, col, b, lines) => { const t = s.addText(String(v)); t.font = F(n, b); t.textColor = col || c(L.ink); t.lineLimit = lines || 1; t.minimumScaleFactor = .75; return t; };
  const row = (s, parts, gap) => { const r = s.addStack(); r.layoutHorizontally(); r.centerAlignContent(); (rtl ? parts.slice().reverse() : parts).forEach((f, i) => { if (i && gap) r.addSpacer(gap); if (f === 0) r.addSpacer(); else f(r); }); return r; };
  const mid = (s, f) => row(s, [0, f, 0]);
  const pics = {};
  const img = async n => {
    if (pics[n]) return pics[n]; const f = fm.joinPath(dir, n + '.png'); let i = null;
    if (!conf.data && fm.fileExists(f)) i = fm.readImage(f);
    if (!i) try { const r = new Request(conf.site + 'icons/w/' + n + '.png'); r.timeoutInterval = 12; i = await r.loadImage(); if (i && !conf.data) fm.writeImage(f, i); } catch (e) { i = null; }
    return pics[n] = i;
  };
  const draw = (w, h, f) => { const x = new DrawContext(); x.size = new Size(w, h); x.opaque = false; x.respectScreenScale = true; f(x); return x.getImage(); };
  const CUPS = { cupr: [100, 98], tumb: [100, 137], botr: [56, 160], botm: [56, 160], lmug: [90, 96], coffee: [40, 40] };
  /* a cup or a bottle fills up, a plant grows */
  const habPic = async (h, H) => {
    const k = Math.max(0, Math.min(1, h.g ? h.v / h.g : 0)), q = CUPS[h.p];
    if (!q) { const i = await img('plant' + (h.pc || 0) + '-' + Math.round(k * 4)); return i && { i: i, w: H * 60 / 106, h: H }; }
    const a = await img(h.p), w = H * q[0] / q[1], lv = H * k; if (!a) return null; const e = await img(h.p + '-e'); if (!e) return { i: a, w: w, h: H };
    const top = lv > 0 && lv < H ? draw(w, lv, x => x.drawImageInRect(a, new Rect(0, lv - H, w, H))) : null;
    return { w: w, h: H, i: draw(w, H, x => { x.drawImageInRect(k >= 1 ? a : e, new Rect(0, 0, w, H)); if (top) { x.drawImageInRect(top, new Rect(0, H - lv, w, lv)); x.setFillColor(c('#5FA9CC')); x.fillRect(new Rect(1, H - lv, w - 2, 1.5)); } }) };
  };
  const bar = (s, k, w) => { const i = draw(w, 6, x => { const r = (ww, col) => { const p = new Path(); p.addRoundedRect(new Rect(rtl ? w - ww : 0, 0, ww, 6), 3, 3); x.addPath(p); x.setFillColor(col); x.fillPath(); }; r(w, c(L.muted, .2)); if (k > 0) r(Math.max(6, w * Math.min(1, k)), c(L.lead)); }); mid(s, r => { const m = r.addImage(i); m.imageSize = new Size(w, 6); }); };
  const card = (s, pad, side) => { const b = s.addStack(); b.layoutVertically(); b.backgroundColor = c(L.card); b.cornerRadius = 18; b.setPadding(pad || 10, side == null ? 12 : side, pad || 10, side == null ? 12 : side); return b; };
  const pot = async (s, h, H, w, plain) => {
    const b = plain ? s : card(s, 8, 1), m = await habPic(h, H); if (!plain) b.size = new Size(w, 0);
    b.addSpacer(); mid(b, r => { if (m) { const i = r.addImage(m.i); i.imageSize = new Size(m.w, m.h); } else txt(r, h.e || '•', H * .5); }); b.addSpacer(5);
    mid(b, r => txt(r, h.n, plain ? 16 : 12.5, c(L.ink), true)); mid(b, r => txt(r, h.s || h.v + '/' + h.g, plain ? 13 : 11, c(L.muted)).minimumScaleFactor = .55); b.addSpacer(4); bar(b, h.g ? h.v / h.g : 0, Math.max(40, w - 34)); b.addSpacer();
  };
  const line = (s, r, n) => row(s, [x => { const i = x.addImage(SFSymbol.named(r.k === 'cal' ? 'calendar' : r.k === 'rem' ? 'bell.fill' : 'circle').image); i.imageSize = new Size(n, n); i.tintColor = c(r.k === 'cal' ? L.lead : L.muted); }, x => txt(x, r.t || T('משימה', 'Tarea'), n), 0].concat(r.at ? [x => txt(x, r.at, n - 1, c(L.lead), true)] : []), 6);
  const list = (s, max, n) => {
    if (stale) { txt(s, T('לפתוח את פרננדה כדי לראות את היום', 'Abrí Fernanda para ver el día'), n, c(L.muted), false, 3).rightAlignText(); return; }
    if (!rows.length) { row(s, [x => txt(x, K.total ? T('זהו להיום', 'Listo por hoy') : T('יום פנוי', 'Día libre'), n, c(L.muted)), 0]); return; }
    rows.slice(0, max).forEach((r, i) => { if (i) s.addSpacer(7); line(s, r, n); });
    if (rows.length > max) { s.addSpacer(6); row(s, [x => txt(x, T('ועוד ', 'y ') + (rows.length - max) + T('', ' más'), n - 2, c(L.muted)), 0]); }
  };
  const names = K.shop || [], cnt = d.shop || names.length;
  const shopLine = (s, n, short) => row(s, [x => txt(x, T('קניות', 'Compras'), n, c(L.ink), true), x => txt(x, cnt ? short ? T('ברשימה', 'en la lista') : names.length ? names.slice(0, 4).join(', ') : String(cnt) : T('אין מה לקנות', 'Nada por comprar'), n, c(L.muted)), 0].concat(cnt ? [x => txt(x, cnt, n, c(L.lead), true)] : []), 6);
  const DN = es ? ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] : ['יום ראשון', 'יום שני', 'יום שלישי', 'יום רביעי', 'יום חמישי', 'יום שישי', 'שבת'];
  const head = (s, n) => row(s, [x => txt(x, DN[now.getDay()], n, c(L.ink), true), x => txt(x, now.getDate() + '.' + (now.getMonth() + 1), n - 3, c(L.muted)), 0].concat(old ? [x => txt(x, T('בלי רשת', 'sin red'), 10, c(L.muted))] : []), 6);

  /* ---------- the three sizes. Widgets are a little narrower or wider on each iPhone ---------- */
  const sw = Device.screenSize().width, W = { 375: 321, 390: 338, 393: 338, 402: 349, 414: 348, 428: 364, 430: 364 }[sw] || Math.floor(Math.min(376, sw * .845));
  const w = new ListWidget(); w.backgroundColor = c(L.bg); w.url = conf.app; w.refreshAfterDate = new Date(Date.now() + 15 * 60e3);
  const isShop = ask ? /קניות|compras|shop/i.test(ask) : pick.s === 'shop', isDay = ask ? /היום|hoy|today/i.test(ask) : pick.s === 'day', isHab = ask ? /הרגלים|h[aá]bitos|habits/i.test(ask) : noList, one = ask ? habits.filter(h => String(h.n).trim() === ask)[0] : habits.filter(h => h.id === pick.s)[0];
  if (d.bad) { w.setPadding(14, 14, 14, 14); row(w, [x => txt(x, 'Fernanda', 16, c(L.lead), true), 0]); w.addSpacer(6); txt(w, T('לא הצלחתי לקרוא: ', 'No pude leer: ') + d.bad, 12, c(L.muted), false, 4); }
  else if (fam === 'small') {
    w.setPadding(12, 12, 12, 12);
    if (isShop) { w.backgroundColor = c(L.shop); row(w, [x => txt(x, T('קניות', 'Compras'), 17, c(L.ink), true), 0, x => txt(x, cnt, 17, c(L.lead), true)]); w.addSpacer(6); (names.length ? names.slice(0, 5) : [cnt ? '' : T('אין מה לקנות', 'Nada por comprar')]).forEach(n => { row(w, [x => txt(x, n, 14), 0]); w.addSpacer(2); }); w.addSpacer(); }
    else if (isDay || !habits.length) { w.backgroundColor = c(L.wall); head(w, 17); w.addSpacer(8); list(w, 4, 13); w.addSpacer(); }
    else { w.backgroundColor = c(L.hab); w.addSpacer(); await pot(w, one || habits[0], 82, 128, true); w.addSpacer(); }
  } else if (fam === 'medium') {
    w.setPadding(10, 10, 10, 10);
    if (isHab && habits.length) { const A = shown.length ? shown : habits, n = Math.min(4, A.length), r = w.addStack(); r.layoutHorizontally(); w.backgroundColor = c(L.hab); const O = A.slice(0, n); if (rtl) O.reverse(); for (let i = 0; i < n; i++) { if (i) r.addSpacer(7); await pot(r, O[i], 64, Math.floor((W - 20 - 7 * (n - 1)) / n)); } }
    else {
      const r = w.addStack(), n = Math.min(2, shown.length); r.layoutHorizontally(); w.backgroundColor = c(L.wall);
      const left = s => { const b = card(s, 11); b.size = new Size(W - 20 - n * 77, 0); head(b, 16); b.addSpacer(8); list(b, rows.length > 3 ? 2 : 3, 13); b.addSpacer(); if (!stale && !pick.ns) shopLine(b, 12, n > 1); };
      const H = async s => { const O = shown.slice(0, n); if (rtl) O.reverse(); for (let i = 0; i < n; i++) { if (i) s.addSpacer(7); await pot(s, O[i], 62, 70); } };
      if (rtl) { await H(r); if (n) r.addSpacer(7); left(r); } else { left(r); if (n) r.addSpacer(7); await H(r); }
    }
  } else {
    w.setPadding(0, 0, 10, 0);
    const top = w.addStack(), room = await img('room-' + L.room); top.layoutHorizontally(); top.backgroundColor = c(L.wall); top.setPadding(10, 0, 0, 0); top.addSpacer(); if (room) { const i = top.addImage(room), h = Math.min(74, (W - 20) * room.size.height / room.size.width); i.imageSize = new Size(Math.round(h * room.size.width / room.size.height), Math.round(h)); } else top.addSpacer(20); top.addSpacer(); w.addSpacer(8);
    const wrap = async f => { const r = w.addStack(); r.layoutHorizontally(); r.setPadding(0, 10, 0, 10); await f(r); };
    await wrap(async r => { const b = card(r, 10); head(b, 16); if (!noList) { b.addSpacer(7); list(b, shown.length ? pick.ns ? 3 : 2 : 6, 14); } if (!stale && !pick.ns) { b.addSpacer(8); shopLine(b, 13); } }); w.addSpacer(8);
    if (shown.length) await wrap(async r => { const O = shown.slice(0, 3); if (rtl) O.reverse(); for (let i = 0; i < O.length; i++) { if (i) r.addSpacer(8); await pot(r, O[i], noList ? 84 : 46, Math.floor((W - 20 - 8 * (O.length - 1)) / O.length)); } }); else w.addSpacer();
  }
  if (conf.data) return w;
  if (config.runsInWidget) Script.setWidget(w); else if (fam === 'large') await w.presentLarge(); else await w.presentMedium();
  Script.complete();
};
