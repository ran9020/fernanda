/* Fernanda · rooms: the app is a home and every screen is a room. The drawing also tells what is going on:
   plants grow with the habits, the board shows the real tasks, the jar holds what is left of the budget */
'use strict';

(function () {
  var g = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>'; };
  var r = function (x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"/>'; };
  var c = function (x, y, R, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; };
  var p = function (d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; };
  var use = function (id, x, y, w, h) { return '<use href="#' + id + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; };
  var line = function (d, col, w) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var cut = function (s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (k) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k]; }); };

  /* a pot plant, 60 wide and 96 tall. k: 0 = a sprout, 1 = in full bloom */
  var plant = function (k, pot, bloom) {
    k = Math.max(0, Math.min(1, k)); var top = 62 - 44 * k, s = '', n = Math.round(1 + k * 4), i, y, L, side;
    s += line('M30 66V' + top.toFixed(1), '#5E8C4A', 3.4);
    for (i = 0; i < n; i++) {
      y = 60 - i * (46 * k / n + 3) ; L = 9 + 11 * k - i * 1.2; side = i % 2 ? 1 : -1;
      s += p('M30 ' + y + 'q' + side * L * .3 + ' ' + -L * .95 + ' ' + side * L * 1.15 + ' ' + -L * .75 + 'q' + -side * L * .1 + ' ' + L * .85 + ' ' + -side * L * 1.15 + ' ' + L * .75 + 'z', i % 2 ? '#7DAA5B' : '#6B9A4F');
    }
    if (k < 1) s += p('M30 ' + (top + 3) + 'q-9-3-9-12 9 1 9 12zM30 ' + (top + 3) + 'q9-3 9-12-9 1-9 12z', '#8DBB68');
    else { for (i = 0; i < 6; i++) s += '<ellipse cx="30" cy="' + (top - 9) + '" rx="5" ry="8.500" fill="' + bloom + '" transform="rotate(' + i * 60 + ' 30 ' + top + ')"/>'; s += c(30, top, 5, '#F7D35E'); }
    return s + p('M12 66h36l-4 26q-.6 4-5 4H21q-4.400 0-5-4z', pot) + p('M37 66h11l-4 26q-.6 4-5 4h-6z', '#2B211E', ' opacity=".10"') + r(9, 62, 42, 9, pot, 4.5) + r(9, 62, 42, 9, '#ffffff', 4.5).replace('/>', ' opacity=".28"/>');
  };

  /* a glass jar with coins, 70 by 92. k: how full */
  var jar = function (k) {
    k = Math.max(0, Math.min(1, k)); var h = 58 * k, y = 84 - h, s = p('M14 16h42q0 7 6 11 5 5 5 12v38q0 12-12 12H15Q3 89 3 77V39q0-7 5-12 6-4 6-11z', '#ffffff', ' opacity=".75"');
    if (k > .02) { s += '<clipPath id="jarc"><path d="M7 30h56v46q0 9-9 9H16q-9 0-9-9z"/></clipPath><g clip-path="url(#jarc)">' + r(5, y, 60, h + 6, '#EDBE4B'); for (var q = 0; q < h / 9 + 1; q++) for (var j = 0; j < 4; j++) s += '<ellipse cx="' + (12 + j * 16 + (q % 2) * 7) + '" cy="' + (y + 2 + q * 10) + '" rx="8.500" ry="4.600" fill="#F7D676" stroke="#D9A638" stroke-width="1.300"/>'; s += '</g>'; }
    return s + r(11, 5, 48, 13, 'var(--bur)', 5) + line('M12 42v22', '#ffffff', 4);
  };

  /* small things for the cards, 100 by 100 */
  var THING = {
    flame: p('M50 8q30 26 30 52 0 32-30 34-30-2-30-34 0-16 12-28 2 12 9 14 6-18 9-38z', '#F0925A') + p('M51 44q16 14 16 28 0 18-17 19-17-1-17-18 0-9 7-16 2 7 5 8 5-9 6-21z', '#F9D36A'),
    clock: line('M26 86l8-10M74 86l-8-10', '#5b4335', 7) + c(27, 24, 13, 'var(--bur)') + c(73, 24, 13, 'var(--bur)') + c(50, 52, 35, 'var(--bur)') + c(50, 52, 27, '#FFFBF5') + line('M50 36v17l11 8', '#2B211E', 5),
    bulb: p('M50 6q31 1 31 32 0 16-13 27-4 4-5 9H37q-1-5-5-9-13-11-13-27Q19 7 50 6z', '#F7D35E') + p('M50 6q31 1 31 32 0 16-13 27-4 4-5 9h-9q14-24 4-66z', '#EDBE4B') + line('M40 42l7 8 6-8 7 8', '#fff', 3.6) + r(37, 76, 26, 7, '#8C7D74', 3.5) + r(40, 85, 20, 7, '#6f6058', 3.5)
  };

  /* a window; the sky follows the clock */
  var made = {};
  var win = function (w, h) {
    var H = new Date().getHours(), t = H < 6 || H >= 20 ? 'n' : H < 9 ? 'm' : H < 17 ? 'd' : 'e';
    var col = { n: ['#33416F', '#5A5F9E'], m: ['#BFE0F2', '#FBE3B8'], d: ['#A9D5F0', '#E3F2F8'], e: ['#B79BD0', '#F8BE95'] }[t];
    var sky = made[t] = made[t] || LOOK.wave({ w: w, h: h, scale: 1.5, tex: 'grain', colors: col, at: [.5], soft: .5, f: function (x, y) { return y / h; } }).slice(4, -1).replace(/"/g, '');
    return r(-6, -6, w + 12, h + 12, '#FFFBF5', 8) + '<image href="' + sky + '" width="' + w + '" height="' + h + '" preserveAspectRatio="none"/>' +
      (t === 'n' ? c(w * .7, h * .3, 8, '#FCF1CF') + c(w * .7 - 4, h * .3 - 2, 7, '#3A4877') + c(12, 14, 1.4, '#fff') + c(26, 30, 1.2, '#fff') + c(18, 44, 1.2, '#fff') : t === 'e' ? c(w * .66, h * .68, 11, '#FCE0A6') : c(w * .7, h * .3, 9, '#F9D566')) +
      p('M0 ' + h + 'q' + w * .25 + '-20 ' + w * .5 + '-7t' + w * .5 + '-6V' + h + 'z', t === 'n' ? '#3E5A56' : '#8FB57A') + r(w / 2 - 2, 0, 4, h, '#FFFBF5') + r(0, h * .5 - 2, w, 4, '#FFFBF5') + r(-11, h + 4, w + 22, 8, '#FFFBF5', 4);
  };
  var shadow = function (x, y, rx) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="5" fill="#2B211E" opacity=".10"/>'; };

  /* o: {v, rtl, wall, floor, lead, light, accent, art: what this home chose, tasks:[[time,title]], budget:0..1, habits:[{k,color,e}], shop: n} */
  window.ROOMS = {
    plant: plant, jar: jar, thing: THING,
    H: { today: 262, tasks: 226, money: 226, shop: 226, habits: 226 },
    draw: function (o) {
      var H = this.H[o.v], F0 = H - 44, X = function (x, w) { return o.rtl ? x : 390 - x - w; }, has = function (k) { return o.art.indexOf(k) >= 0; };
      var pets = o.art.filter(function (k) { return /^(dog|tabby|bicolor|chi)$/.test(k); }), big = pets.filter(function (k) { return k === 'dog' || k === 'chi'; })[0], small = pets.filter(function (k) { return k !== big; });
      var s = r(-900, 0, 2200, F0, o.wall) + r(-900, F0, 2200, 60, o.floor) + r(-900, F0 - 5, 2200, 5, '#FFFBF5').replace('/>', ' opacity=".7"/>');
      var leo = has('leo'), mug = leo ? 'lmug' : 'mug', rug = function (x, rx) { return '<ellipse cx="' + x + '" cy="' + (F0 + 25) + '" rx="' + rx + '" ry="14" fill="#3B261B"/><ellipse cx="' + x + '" cy="' + (F0 + 24) + '" rx="' + (rx - 4) + '" ry="11.500" fill="url(#leo)"/>'; };
      var stand = function (id, x, h) { var w = Math.round(h * ({ board: 70 / 98, lelit: 100 / 120, plant: 80 / 110, basket: 1.1, cone: 100 / 104, mug: 90 / 96, note: 80 / 98 }[id] || 100 / 112)); return shadow(X(x, w) + w / 2, F0 + 26, w * .44) + use(id, X(x, w), F0 + 28 - h, w, h); };
      if (o.v === 'today') {
        /* living room */
        s += g(X(150, 74), 92, win(74, 74));
        if (has('stitch')) s += use('stitch', X(28, 62), 84, 62, 69); else if (has('board')) s += use('board', X(34, 48), 88, 48, 67); else s += r(X(34, 50), 92, 50, 60, '#FFFBF5', 5) + p('M' + X(34, 50) + ' 146l16-22 12 14 9-10 13 18z', o.accent) + c(X(34, 50) + 36, 106, 6, o.light);
        var sx = X(12, 196);
        s += g(sx, F0 - 40, r(6, 0, 184, 50, o.light, 18) + r(0, 18, 28, 44, o.accent, 13) + r(168, 18, 28, 44, o.accent, 13) + r(22, 30, 152, 28, o.accent, 10) + r(16, 58, 9, 10, '#5b4335', 3) + r(171, 58, 9, 10, '#5b4335', 3) + r(97, 33, 2, 22, '#2B211E').replace('/>', ' opacity=".10"/>'));
        s += g(sx + 30, F0 - 31, r(0, 0, 34, 32, leo ? 'url(#leo)' : o.lead, 8).replace('/>', ' transform="rotate(-9 17 16)"/>'));
        if (leo) s += rug(X(196, 184) + 92, 90);
        if (small[0]) s += use(small[0], sx + 78, F0 - 60, 60, 67);
        if (big) s += stand(big, 206, big === 'dog' ? 98 : 88);
        else if (!small[0]) s += use(mug, sx + 90, F0 - 32, 36, 38);
        if (small[1]) s += stand(small[1], 306, 64); else s += stand(has('brom') ? 'brom' : 'plant', 310, 78);
      } else if (o.v === 'tasks') {
        /* the board with the real tasks */
        var dark = has('board'), bx = X(24, 236), fg = dark ? '#F6EFE4' : '#2B211E', T = o.tasks.slice(0, 3), e = o.rtl ? 222 : 14, a = o.rtl ? 'start' : 'start';
        s += g(bx, 88, r(0, 0, 236, 98, dark ? '#25242B' : '#FFFBF5', 12) + (dark ? '' : r(0, 0, 236, 22, o.lead, 12) + r(0, 12, 236, 10, o.lead)) +
          '<g font-family="Rubik,sans-serif" direction="' + (o.rtl ? 'rtl' : 'ltr') + '" text-anchor="' + a + '"><text x="' + e + '" y="' + (dark ? 21 : 16) + '" font-size="11.500" font-weight="700" fill="' + (dark ? '#F2CF5B' : '#fff') + '">' + esc(o.boardTitle) + '</text>' +
          (T.length ? T : [['', o.boardEmpty]]).map(function (q, i) { var y = 43 + i * 20; return (q[0] ? '<text x="' + (o.rtl ? 48 : 188) + '" y="' + y + '" font-size="12.500" font-weight="700" fill="' + (dark ? '#F2CF5B' : o.lead) + '">' + esc(q[0]) + '</text>' : '') + '<text x="' + e + '" y="' + y + '" font-size="13.500" fill="' + fg + '">' + esc(cut(q[1], 21)) + '</text>'; }).join('') + '</g>');
        if (leo) s += rug(X(262, 124) + 62, 62);
        s += small[0] ? stand(small[0], 282, 84) : big ? stand(big, 276, 88) : stand('plant', 292, 88);
      } else if (o.v === 'money') {
        /* kitchen counter */
        s += r(-900, F0 - 8, 2200, 60, o.floor) + r(-900, F0 - 12, 2200, 9, '#FFFBF5');
        s += g(X(214, 70), F0 - 98, jar(o.budget));
        s += has('lelit') ? use('lelit', X(84, 76), F0 - 99, 76, 91) + use('mug', X(36, 34), F0 - 44, 34, 36) : has('cone') ? use('cone', X(110, 74), F0 - 85, 74, 77) + use('snake', X(24, 74), F0 - 91, 74, 83) : use('mug', X(104, 58), F0 - 70, 58, 62) + use('mug', X(44, 40), F0 - 51, 40, 43);
        s += small[small.length - 1] ? use(small[small.length - 1], X(300, 72), F0 - 84, 72, 81) : big ? use(big, X(298, 76), F0 - 88, 76, 85) : use('plant', X(306, 60), F0 - 86, 60, 82);
      } else if (o.v === 'shop') {
        s += g(X(26, 86), F0 - 86, r(0, 0, 86, 108, '#FFFBF5', 12) + r(0, 36, 86, 3, o.wall) + r(o.rtl ? 70 : 10, 11, 5, 16, o.accent, 2) + r(o.rtl ? 70 : 10, 48, 5, 24, o.accent, 2) + r(28, 52, 24, 28, '#F7DE85', 2) + line('M33 62h14M33 69h10', '#8C7D74', 2) + c(40, 53, 3, o.lead) + r(8, 106, 12, 7, '#5b4335', 2) + r(66, 106, 12, 7, '#5b4335', 2));
        s += stand('basket', 136, 86) + (small[0] ? stand(small[0], 250, 78) : big ? stand(big, 246, 86) : stand('plant', 258, 84));
        s += g(X(318, 58), F0 - 52, p('M8 22h42l5 58H3z', o.accent) + line('M18 24q0-18 11-18t11 18', '#5b4335', 3.4));
      } else {
        /* window sill: every habit is a plant */
        var hs = o.habits.slice(0, 5), n = hs.length || 1, W = Math.min(74, 300 / n), x0 = (390 - (W * n + (big || small[0] ? 78 : 0))) / 2, i;
        s += r(-900, F0 - 6, 2200, 60, o.floor) + r(-900, F0 - 12, 2200, 10, '#FFFBF5');
        hs.forEach(function (h, j) { var x = X(x0 + W * j, 60); s += g(x, F0 - 105, plant(h.k, h.color, h.k >= 1 ? o.bloom : '') + '<text x="30" y="88" font-size="15" text-anchor="middle">' + esc(h.e) + '</text>'); });
        if (big || small[0]) s += use(big || small[0], X(x0 + W * n + 4, 74), F0 - 93, 74, 83);
      }
      return '<svg viewBox="0 0 390 ' + H + '" width="390" height="' + H + '" style="overflow:visible;display:block;margin:0 auto" aria-hidden="true">' + s + '</svg>';
    }
  };
})();
