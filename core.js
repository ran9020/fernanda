/* Fernanda · core: utils, auth, Google APIs, data layer */
'use strict';
var F = window.F = {};

/* ---------- utils ---------- */
var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function ymd(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function todayStr() { return ymd(new Date()); }
function addDays(s, n) { var d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); }
function addMonths(s, n) { var d = new Date(s + 'T12:00:00'); var day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); var last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(day, last)); return ymd(d); }
function monthKey(s) { return String(s || '').slice(0, 7); }
function nowHM() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function num(v) { var n = Number(String(v == null ? '' : v).replace(/[^\d.\-]/g, '')); return isFinite(n) ? n : 0; }
function r2(n) { return Math.round(n * 100) / 100; }
var store = {
  get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del: function (k) { try { localStorage.removeItem(k); } catch (e) {} },
  json: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
};
F.SYM = { ILS: '₪', USD: '$', EUR: '€', ARS: 'AR$', GBP: '£' };
function money(n, cur, dec) {
  n = Number(n) || 0;
  var neg = n < 0; n = Math.abs(n);
  var d = dec != null ? dec : (Math.round(n) === n ? 0 : (n >= 1000 ? 0 : 2));
  var s = n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  return (neg ? '-' : '') + (F.SYM[cur || 'ILS'] || cur) + s;
}

/* ---------- i18n ---------- */
F.lang = store.get('fer.lang') || 'he';
function t(s) { if (F.lang === 'es' && window.ES && ES[s] != null) return ES[s]; return s; }
function tf(s, o) { return t(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }

/* ---------- auth (implicit redirect flow; works in iOS PWA) ---------- */
var CFG = window.FERNANDA_CONFIG || {};
var SCOPES = ['openid', 'email', 'profile',
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/tasks',
  'https://www.googleapis.com/auth/calendar.events'].join(' ');
var auth = store.json('fer.auth', { token: '', exp: 0, email: '', name: '', picture: '' });
function saveAuth() { store.set('fer.auth', JSON.stringify(auth)); }
function tokenValid(m) { return !!auth.token && auth.exp > Date.now() + (m || 30000); }
function qs(o) { return Object.keys(o).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(o[k]); }).join('&'); }
function parseQs(s) { var o = {}; String(s || '').split('&').forEach(function (kv) { if (!kv) return; var i = kv.indexOf('='); if (i < 0) return; o[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); }); return o; }
F.startLogin = function (silent, more) {
  var st = Math.random().toString(36).slice(2);
  store.set('fer.state', st);
  store.set('fer.back', location.search.indexOf('join=') >= 0 ? location.search : '');
  if (silent) store.set('fer.silentAt', String(Date.now()));
  var p = { client_id: CFG.clientId, redirect_uri: location.origin + location.pathname, response_type: 'token', scope: more ? SCOPES + ' ' + more : SCOPES, include_granted_scopes: 'true', state: st };
  if (auth.email) p.login_hint = auth.email;
  p.prompt = silent ? 'none' : 'select_account';
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + qs(p));
};
F.handleRedirect = function () {
  var h = location.hash || '';
  if (h.indexOf('access_token=') < 0 && h.indexOf('error=') < 0) return null;
  var p = parseQs(h.slice(1));
  var back = store.get('fer.back') || '';
  try { history.replaceState(null, '', location.pathname + back); } catch (e) { location.hash = ''; }
  if (p.error) return { error: p.error };
  if (p.state !== store.get('fer.state')) return { error: 'state' };
  var granted = String(p.scope || '');
  auth.token = p.access_token;
  auth.exp = Date.now() + (Number(p.expires_in) || 3600) * 1000;
  auth.scopes = granted;
  saveAuth();
  return { ok: true, scope: granted };
};
F.missingScopes = function () {
  var g = String(auth.scopes || '');
  if (!g) return [];
  return ['spreadsheets', 'drive.file'].filter(function (s) { return g.indexOf('auth/' + s) < 0; });
};
F.logout = function () {
  try { if (auth.token) fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(auth.token), { method: 'POST', mode: 'no-cors' }); } catch (e) {}
  auth = { token: '', exp: 0, email: '', name: '', picture: '' }; saveAuth();
  store.del('fer.cache'); store.del('fer.silentAt');
  location.reload();
};
F.auth = function () { return auth; };
F.configured = function () { return CFG.clientId && CFG.clientId.indexOf('PASTE') < 0; };

/* ---------- Google fetch ---------- */
function AuthError(msg) { this.message = msg; this.auth = true; }
AuthError.prototype = Object.create(Error.prototype);
function gfetch(url, opts) {
  opts = opts || {};
  if (!tokenValid()) return Promise.reject(new AuthError('expired'));
  var headers = { Authorization: 'Bearer ' + auth.token };
  if (opts.body && typeof opts.body !== 'string') { headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(opts.body); }
  return fetch(url, { method: opts.method || 'GET', headers: headers, body: opts.body }).then(function (r) {
    if (r.status === 401) throw new AuthError('401');
    if (r.status === 204) return {};
    return r.text().then(function (txt) {
      var j = {}; try { j = txt ? JSON.parse(txt) : {}; } catch (e) {}
      if (!r.ok) {
        var m = (j.error && (j.error.message || j.error.status)) || ('HTTP ' + r.status);
        var err = new Error(m); err.status = r.status; err.api = url.split('/')[2]; throw err;
      }
      return j;
    });
  });
}
F.gfetch = gfetch;
F.AuthError = AuthError;
var SHEETS = 'https://sheets.googleapis.com/v4/spreadsheets';
var DRIVE = 'https://www.googleapis.com/drive/v3';
var TASKS = 'https://tasks.googleapis.com/tasks/v1';

F.userinfo = function () {
  return gfetch('https://www.googleapis.com/oauth2/v3/userinfo').then(function (u) {
    auth.email = String(u.email || '').toLowerCase(); auth.name = u.given_name || u.name || ''; auth.picture = u.picture || ''; saveAuth(); return u;
  });
};

/* ---------- Sheets table layer ---------- */
function colLetter(n) { var s = ''; n++; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
var JSON_FIELDS = { shares: 1, quick: 1, value: 0, days: 1, files: 1, paid: 1, prefs: 1, reminders: 1, tasks: 1, widget: 1, busy: 1 };
function decode(headers, row) {
  var o = {};
  headers.forEach(function (h, i) {
    var v = row[i]; if (v === undefined || v === null) v = '';
    if (JSON_FIELDS[h] && typeof v === 'string' && v) { try { v = JSON.parse(v); } catch (e) {} }
    if (v === 'TRUE') v = true; if (v === 'FALSE') v = false;
    o[h] = v;
  });
  return o;
}
function encode(headers, o) {
  return headers.map(function (h) {
    var v = o[h];
    if (v === undefined || v === null) return '';
    if (typeof v === 'object') return JSON.stringify(v);
    if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
    return v;
  });
}
function Book(id, schema) { this.id = id; this.schema = schema; this.t = {}; }
Book.prototype.load = function () {
  var self = this, tabs = Object.keys(this.schema);
  var url = SHEETS + '/' + this.id + '/values:batchGet?' + tabs.map(function (n) { return 'ranges=' + encodeURIComponent("'" + n + "'!A1:Z"); }).join('&') + '&valueRenderOption=UNFORMATTED_VALUE';
  return gfetch(url).catch(function (e) {
    if (e.status === 400 && /Unable to parse range/i.test(e.message)) return self.ensureTabs().then(function () { return gfetch(url); });
    throw e;
  }).then(function (j) {
    var fix = [];
    (j.valueRanges || []).forEach(function (vr, i) {
      var name = tabs[i], want = self.schema[name], vals = vr.values || [];
      var head = (vals[0] || []).map(String);
      var missing = want.filter(function (h) { return head.indexOf(h) < 0; });
      if (!head.length || missing.length) { head = head.concat(missing); fix.push({ name: name, head: head }); }
      var rows = [];
      for (var r = 1; r < vals.length; r++) { var o = decode(head, vals[r]); o._r = r + 1; rows.push(o); }
      self.t[name] = { head: head, rows: rows };
    });
    if (!fix.length) return self;
    return gfetch(SHEETS + '/' + self.id + '/values:batchUpdate', { method: 'POST', body: { valueInputOption: 'RAW', data: fix.map(function (f) { return { range: "'" + f.name + "'!A1", values: [f.head] }; }) } }).then(function () { return self; });
  });
};
Book.prototype.ensureTabs = function () {
  var self = this;
  return gfetch(SHEETS + '/' + this.id + '?fields=sheets.properties.title').then(function (j) {
    var have = (j.sheets || []).map(function (s) { return s.properties.title; });
    var add = Object.keys(self.schema).filter(function (n) { return have.indexOf(n) < 0; });
    if (!add.length) return;
    return gfetch(SHEETS + '/' + self.id + ':batchUpdate', { method: 'POST', body: { requests: add.map(function (n) { return { addSheet: { properties: { title: n } } }; }) } });
  });
};
Book.prototype.rows = function (name) { return (this.t[name] && this.t[name].rows) || []; };
Book.prototype.live = function (name) { return this.rows(name).filter(function (r) { return !r.deleted; }); };
Book.prototype.find = function (name, id) { return this.rows(name).filter(function (r) { return String(r.id) === String(id); })[0]; };
Book.prototype.head = function (name) { return (this.t[name] && this.t[name].head) || this.schema[name]; };
Book.prototype.append = function (name, o) {
  var self = this, head = this.head(name);
  o.updatedAt = o.updatedAt || new Date().toISOString();
  if (!this.t[name]) this.t[name] = { head: head, rows: [] };
  var tbl = this.t[name];
  var local = Object.assign({}, o); local._r = 0; tbl.rows.push(local);
  return gfetch(SHEETS + '/' + this.id + '/values/' + encodeURIComponent("'" + name + "'!A1") + ':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS', { method: 'POST', body: { values: [encode(head, o)] } }).then(function (j) {
    var rng = (j.updates && j.updates.updatedRange) || '';
    var m = rng.match(/![A-Z]+(\d+)/); if (m) local._r = Number(m[1]);
    return local;
  }, function (e) { tbl.rows.splice(tbl.rows.indexOf(local), 1); throw e; });
};
Book.prototype.update = function (name, o, patch) {
  var self = this, head = this.head(name);
  var prev = Object.assign({}, o);
  Object.assign(o, patch || {}); o.updatedAt = new Date().toISOString();
  if (!o._r) return Promise.reject(new Error('row not saved yet'));
  var range = "'" + name + "'!A" + o._r + ':' + colLetter(head.length - 1) + o._r;
  return gfetch(SHEETS + '/' + this.id + '/values/' + encodeURIComponent(range) + '?valueInputOption=RAW', { method: 'PUT', body: { values: [encode(head, o)] } }).then(function () { return o; }, function (e) { Object.assign(o, prev); throw e; });
};
Book.prototype.appendMany = function (name, list) {
  if (!list.length) return Promise.resolve([]);
  var self = this, head = this.head(name), now = new Date().toISOString();
  if (!this.t[name]) this.t[name] = { head: head, rows: [] };
  var tbl = this.t[name];
  var locals = list.map(function (o) { o.updatedAt = o.updatedAt || now; var l = Object.assign({}, o); l._r = 0; tbl.rows.push(l); return l; });
  return gfetch(SHEETS + '/' + this.id + '/values/' + encodeURIComponent("'" + name + "'!A1") + ':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS', { method: 'POST', body: { values: list.map(function (o) { return encode(head, o); }) } }).then(function (j) {
    var m = ((j.updates && j.updates.updatedRange) || '').match(/![A-Z]+(\d+)/);
    if (m) locals.forEach(function (l, i) { l._r = Number(m[1]) + i; });
    return locals;
  });
};
F.readOther = function (id) {
  return gfetch(SHEETS + '/' + id + '?fields=sheets.properties.title').then(function (j) {
    var names = (j.sheets || []).map(function (s) { return s.properties.title; });
    var url = SHEETS + '/' + id + '/values:batchGet?' + names.map(function (n) { return 'ranges=' + encodeURIComponent("'" + n + "'!A1:Z"); }).join('&') + '&valueRenderOption=UNFORMATTED_VALUE&dateTimeRenderOption=SERIAL_NUMBER';
    return gfetch(url).then(function (r) { var out = {}; (r.valueRanges || []).forEach(function (vr, i) { out[names[i]] = vr.values || []; }); return out; });
  });
};
Book.prototype.remove = function (name, o) { return this.update(name, o, { deleted: true }); };
Book.prototype.snapshot = function () { return { id: this.id, t: this.t }; };
Book.prototype.restore = function (s) { if (s && s.id === this.id && s.t) this.t = s.t; };
F.Book = Book;

F.createBook = function (title, schema, kind) {
  var sheets = Object.keys(schema).map(function (n) { return { properties: { title: n } }; });
  return gfetch(SHEETS, { method: 'POST', body: { properties: { title: title, locale: 'en_US' }, sheets: sheets } }).then(function (j) {
    var id = j.spreadsheetId;
    return gfetch(SHEETS + '/' + id + '/values:batchUpdate', { method: 'POST', body: { valueInputOption: 'RAW', data: Object.keys(schema).map(function (n) { return { range: "'" + n + "'!A1", values: [schema[n]] }; }) } })
      .then(function () { return gfetch(DRIVE + '/files/' + id, { method: 'PATCH', body: { appProperties: { fernanda: kind } } }).catch(function () {}); })
      .then(function () { return id; });
  });
};
F.findBook = function (kind) {
  var q = "appProperties has { key='fernanda' and value='" + kind + "' } and trashed=false and 'me' in owners";
  return gfetch(DRIVE + '/files?q=' + encodeURIComponent(q) + '&fields=files(id,name,createdTime)&orderBy=createdTime').then(function (j) { var f = (j.files || [])[0]; return f ? f.id : ''; });
};
F.shareBook = function (id, email) {
  return gfetch(DRIVE + '/files/' + id + '/permissions?sendNotificationEmail=true&emailMessage=' + encodeURIComponent('Fernanda 💁🏻‍♀️'), { method: 'POST', body: { type: 'user', role: 'writer', emailAddress: email } });
};
F.bookTitle = function (id) { return gfetch(SHEETS + '/' + id + '?fields=properties.title').then(function (j) { return j.properties.title; }); };

/* ---------- Google Tasks ---------- */
F.tasksApi = {
  list: function () {
    var since = new Date(Date.now() - 3 * 864e5).toISOString();
    var all = [];
    function page(tok) {
      return gfetch(TASKS + '/lists/@default/tasks?maxResults=100&showCompleted=true&showHidden=true&completedMin=' + encodeURIComponent(since) + (tok ? '&pageToken=' + tok : '')).then(function (j) {
        all = all.concat(j.items || []);
        if (j.nextPageToken && all.length < 400) return page(j.nextPageToken);
      });
    }
    // completedMin hides open tasks in some cases, so fetch open separately
    function open(tok) {
      return gfetch(TASKS + '/lists/@default/tasks?maxResults=100&showCompleted=false' + (tok ? '&pageToken=' + tok : '')).then(function (j) {
        (j.items || []).forEach(function (it) { if (!all.some(function (a) { return a.id === it.id; })) all.push(it); });
        if (j.nextPageToken && all.length < 500) return open(j.nextPageToken);
      });
    }
    return page().then(function () { return open(); }).then(function () { return all.filter(function (x) { return !x.deleted && x.title; }); });
  },
  add: function (o) {
    var body = { title: o.title }; if (o.notes) body.notes = o.notes; if (o.due) body.due = o.due + 'T00:00:00.000Z';
    return gfetch(TASKS + '/lists/@default/tasks', { method: 'POST', body: body });
  },
  patch: function (id, p) { return gfetch(TASKS + '/lists/@default/tasks/' + id, { method: 'PATCH', body: p }); },
  del: function (id) { return gfetch(TASKS + '/lists/@default/tasks/' + id, { method: 'DELETE' }); }
};

/* ---------- schemas ---------- */
F.SHARED = {
  members: ['id', 'email', 'name', 'emoji', 'color', 'joinedAt', 'updatedAt', 'deleted'],
  expenses: ['id', 'date', 'desc', 'category', 'amount', 'currency', 'amountILS', 'paidBy', 'shares', 'mode', 'note', 'createdBy', 'createdAt', 'updatedAt', 'deleted', 'files', 'paid', 'event', 'recId', 'method'],
  recurring: ['id', 'desc', 'category', 'amount', 'currency', 'paidBy', 'shares', 'mode', 'day', 'start', 'active', 'event', 'createdBy', 'updatedAt', 'deleted', 'rotate'],
  settlements: ['id', 'date', 'from', 'to', 'amount', 'note', 'createdBy', 'updatedAt', 'deleted'],
  shopping: ['id', 'name', 'emoji', 'qty', 'place', 'category', 'done', 'doneAt', 'addedBy', 'stapleId', 'updatedAt', 'deleted', 'doneBy'],
  staples: ['id', 'name', 'emoji', 'qty', 'place', 'category', 'updatedAt', 'deleted'],
  tasks: ['id', 'title', 'owner', 'createdBy', 'due', 'time', 'repeat', 'done', 'doneAt', 'doneBy', 'note', 'updatedAt', 'deleted', 'files'],
  comments: ['id', 'target', 'kind', 'text', 'by', 'createdAt', 'updatedAt', 'deleted'],
  status: ['id', 'tz', 'lang', 'key', 'prefs', 'reminders', 'tasks', 'widget', 'updatedAt', 'busy'],
  settings: ['id', 'value', 'updatedAt']
};
F.PRIVATE = {
  habits: ['id', 'name', 'emoji', 'goal', 'unit', 'step', 'fav', 'order', 'color', 'quick', 'updatedAt', 'deleted'],
  habitlog: ['id', 'date', 'habit', 'count', 'updatedAt'],
  money: ['id', 'kind', 'date', 'desc', 'category', 'amount', 'currency', 'amountILS', 'note', 'updatedAt', 'deleted', 'files', 'recId', 'method'],
  recurring: ['id', 'kind', 'desc', 'category', 'amount', 'currency', 'day', 'start', 'active', 'updatedAt', 'deleted'],
  taskmeta: ['id', 'time', 'repeat', 'updatedAt', 'files'],
  reminders: ['id', 'title', 'time', 'days', 'private', 'habit', 'active', 'updatedAt', 'deleted', 'date'],
  settings: ['id', 'value', 'updatedAt']
};

/* ---------- exchange rates ---------- */
F.rate = function (cur) {
  if (!cur || cur === 'ILS') return Promise.resolve(1);
  var c = store.json('fer.rates', null);
  if (c && c.at > Date.now() - 12 * 36e5 && c.r[cur]) return Promise.resolve(1 / c.r[cur]);
  return fetch('https://open.er-api.com/v6/latest/ILS').then(function (r) { return r.json(); }).then(function (j) {
    if (!j || !j.rates || !j.rates[cur]) throw new Error('rate');
    store.set('fer.rates', JSON.stringify({ at: Date.now(), r: j.rates }));
    return 1 / j.rates[cur];
  });
};

/* ---------- attachments (Drive, drive.file scope) ---------- */
F.uploadFile = function (file, shareWith) {
  var meta = { name: file.name || ('Fernanda ' + new Date().toISOString().slice(0, 16).replace('T', ' ')), mimeType: file.type || 'application/octet-stream', appProperties: { fernanda: 'file' } };
  var getFolder = function () {
    var key = 'fer.folder.' + auth.email;
    var id = store.get(key);
    if (id) return Promise.resolve(id);
    var q = "appProperties has { key='fernanda' and value='folder' } and trashed=false and 'me' in owners";
    return gfetch(DRIVE + '/files?q=' + encodeURIComponent(q) + '&fields=files(id)').then(function (j) {
      if (j.files && j.files[0]) return j.files[0].id;
      return gfetch(DRIVE + '/files?fields=id', { method: 'POST', body: { name: 'Fernanda – קבצים', mimeType: 'application/vnd.google-apps.folder', appProperties: { fernanda: 'folder' } } }).then(function (f) { return f.id; });
    }).then(function (fid) { store.set(key, fid); return fid; });
  };
  return getFolder().then(function (folder) {
    meta.parents = [folder];
    var fd = new FormData();
    fd.append('metadata', new Blob([JSON.stringify(meta)], { type: 'application/json' }));
    fd.append('file', file);
    if (!tokenValid()) throw new AuthError('expired');
    return fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink', { method: 'POST', headers: { Authorization: 'Bearer ' + auth.token }, body: fd }).then(function (r) {
      if (r.status === 401) throw new AuthError('401');
      return r.json().then(function (j) { if (!r.ok) throw new Error((j.error && j.error.message) || 'upload'); return j; });
    });
  }).then(function (f) {
    var shares = (shareWith || []).map(function (em) {
      return gfetch(DRIVE + '/files/' + f.id + '/permissions?sendNotificationEmail=false', { method: 'POST', body: { type: 'user', role: 'reader', emailAddress: em } }).catch(function () {});
    });
    return Promise.all(shares).then(function () { return { id: f.id, name: f.name, mime: f.mimeType, by: auth.email }; });
  });
};
F.shareFiles = function (files, emails) {
  var me = auth.email;
  return Promise.all((files || []).filter(function (f) { return f.by === me; }).map(function (f) {
    return Promise.all(emails.map(function (em) { return gfetch(DRIVE + '/files/' + f.id + '/permissions?sendNotificationEmail=false', { method: 'POST', body: { type: 'user', role: 'reader', emailAddress: em } }).catch(function () {}); }));
  }));
};
