/* Offline support. Bump VERSION whenever any app file changes so phones pick up the update. */
var VERSION = 'mera-wird-v5';
var FILES = [
  './', 'index.html', 'style.css', 'app.js', 'data.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'fonts/amiri-arabic-400-normal.woff2', 'fonts/amiri-arabic-700-normal.woff2',
  'fonts/noto-nastaliq-urdu-arabic-400-normal.woff2', 'fonts/noto-nastaliq-urdu-arabic-700-normal.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Open from the saved copy at once, refresh the copy quietly in the background. */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(function (cache) {
      return cache.match(e.request, { ignoreSearch: true }).then(function (hit) {
        var net = fetch(e.request).then(function (res) {
          if (res && res.ok) cache.put(e.request, res.clone());
          return res;
        }).catch(function () { return hit; });
        return hit || net;
      });
    })
  );
});

/* Background check (only some Android phones run this) and tapping a notification. */
function kvOpen() {
  return new Promise(function (res) {
    var rq = indexedDB.open('mera-wird', 1);
    rq.onupgradeneeded = function () { rq.result.createObjectStore('kv'); };
    rq.onerror = function () { res(null); };
    rq.onsuccess = function () { res(rq.result); };
  });
}
function kvGet(db, k) { return new Promise(function (res) { var g = db.transaction('kv').objectStore('kv').get(k); g.onsuccess = function () { res(g.result || null); }; g.onerror = function () { res(null); }; }); }
function kvPut(db, k, v) { return new Promise(function (res) { var tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = function () { res(true); }; tx.onerror = function () { res(null); }; }); }
function pad2(n) { return n < 10 ? '0' + n : '' + n; }
function check() {
  return kvOpen().then(function (db) {
    if (!db) return;
    return Promise.all([kvGet(db, 'snap'), kvGet(db, 'last')]).then(function (r) {
      var snap = r[0], last = r[1] || {};
      if (!snap || !snap.on || !snap.t) return;
      var d = new Date(), nm = d.getHours() * 60 + d.getMinutes(), today = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
      var idx = -1;
      [0, 1].forEach(function (i) { var m = snap.t[i].split(':'); var v = (+m[0]) * 60 + (+m[1]); if (v <= nm && (idx < 0 || v > ((+snap.t[idx].split(':')[0]) * 60 + (+snap.t[idx].split(':')[1])))) idx = i; });
      if (idx < 0) return;
      var fire = last[idx] !== today;
      [0, 1].forEach(function (i) { var m = snap.t[i].split(':'); if ((+m[0]) * 60 + (+m[1]) <= nm) last[i] = today; });
      return kvPut(db, 'last', last).then(function () {
        if (!fire) return;
        var same = snap.day === today;
        if (same && snap.goals && !snap.pending) return;
        return self.registration.showNotification(snap.title, { body: same ? snap.body : snap.generic, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'wird-' + today + '-' + idx });
      });
    });
  }).catch(function () {});
}
self.addEventListener('periodicsync', function (e) { if (e.tag === 'wird-check') e.waitUntil(check()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow('./');
  }));
});
