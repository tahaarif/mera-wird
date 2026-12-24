/* Mera Wird. Plain JavaScript, no libraries, no server. Everything is saved on this phone. */
(function () {
  'use strict';
  var D = window.WIRD_DATA;
  var KEY = 'mera-wird-v1';
  var VERSION = '3';
  var $app = document.getElementById('app');
  var $toast = document.getElementById('toast');

  /* ---------------- words ---------------- */
  var T = {
    en: {
      appName: 'My Daily Wird', today: 'Today', reached: 'Target reached', tap: 'TAP', undo: 'Undo', reset: 'Reset',
      resetSure: 'Tap again to reset', start: 'Start', pause: 'Pause', resume: 'Resume', stopwatch: 'Stopwatch',
      running: 'Running', paused: 'Paused', finishedIn: 'Finished in', records: 'Records', meaning: 'Meaning',
      target: 'Daily target', done: 'Done', close: 'Close', settings: 'Settings', language: 'Language',
      showOnHome: 'Show on home screen', del: 'Delete', sure: 'Tap again', addOwn: '+ Add my own', name: 'Name',
      textOpt: 'What to read (optional)', backup: 'Backup', copy: 'Copy', copied: 'Copied', restore: 'Restore',
      restoreSure: 'Tap again to restore', restored: 'Restored', badBackup: 'That text is not a backup from this app.',
      backupHint: 'Copy this text and keep it safe, for example send it to yourself on WhatsApp. To restore on a new phone, paste it here and tap Restore.',
      alarmTip: 'For a daily reminder, set an alarm in your phone\u2019s Clock app.',
      install: 'Install app', notNow: 'Not now', installAndroid: 'In Chrome tap \u22EE, then \u201CInstall app\u201D or \u201CAdd to Home screen\u201D.',
      installIos: 'In Safari tap Share, then \u201CAdd to Home Screen\u201D.', installNote: 'Installing keeps your count safe and opens the app like any other.',
      bestTime: 'Best time', curStreak: 'Streak now', bestStreak: 'Best streak', daysDone: 'Days completed', rounds: 'Finished rounds',
      noRounds: 'No finished rounds yet. Press Start, then tap up to the target.', share: 'Share today\u2019s count',
      saveWarn: 'This browser may not keep your count. Install the app to be safe.',
      updated: 'App updated. Close it and open it again to see the changes.', nothing: 'Nothing to show. Open Settings to turn items back on.',
      days: 'days', day: 'day', streakChip: function (n) { return n + (n === 1 ? '-day streak' : '-day streak'); },
      choose: 'Choose your language', saved: 'Saved on this phone', back: 'Back', how: 'How?', showWatch: 'Show stopwatch',
      installShort: 'Install the app to keep your count safe', installTitle: 'Install the app',
      salam: 'Assalamu alaikum', yourName: 'Your name', nameAsk: 'What is your name?', nameWhy: 'The app will use it to greet you. It stays on this phone.',
      cont: 'Continue', nameLbl: 'Your name',
      noGoals: 'Choose a surah or dhikr below to begin.', allDone: 'All your goals are done today. MashaAllah!',
      goalsDone: function (d, n) { return d + ' of ' + n + ' goals done today'; },
      reached2: function (n) { return n + ', today\u2019s target reached. MashaAllah!'; },
      remTitle: 'Reminders', remOn: 'Remind me twice a day', remFirst: 'First reminder', remSecond: 'Second reminder',
      remExplain: 'If today\u2019s goal is not finished, the app reminds you at these two times. Your goals are the items you have been reading in the last two weeks. Set each goal with the number button on its page.',
      remAllow: 'Allow notifications', remGranted: 'Notifications are allowed.', remTest: 'Send a test',
      remDenied: 'Notifications are blocked. Open your phone\u2019s Settings, find this app or browser, and allow notifications.',
      remNeedInstall: 'On iPhone, notifications work only after you add the app to the Home Screen. Do that first, then open it from the icon.',
      remNoSupport: 'This browser cannot show notifications.',
      remHonest: 'Phones can delay or skip notifications while the app is closed. For a reminder that always rings, add it to your phone\u2019s calendar.',
      remCal: 'Add to phone calendar', remCalDone: 'File saved. Open it to add the reminders.',
      remBanner: 'Turn on reminders to check your goal twice a day', remBannerBtn: 'Turn on', remTestBody: 'This is a test. Reminders are working.',
      remStill: 'still to do today', remMore: 'more', remAllDone: 'all your goals are done today. MashaAllah!', remAsk: 'have you done your wird today?',
      calTitle: 'My Daily Wird: check your goal', reminders: 'Reminders',
      hideCount: 'Hide the count', showCount: 'Show the count', hideCountSet: 'Hide the count while counting'
    },
    ur: {
      appName: 'میرا ورد', today: 'آج', reached: 'آج کا ہدف پورا ہوا', tap: 'گنیں', undo: 'ایک کم', reset: 'صفر',
      resetSure: 'دوبارہ دبائیں', start: 'شروع', pause: 'روکیں', resume: 'جاری رکھیں', stopwatch: 'گھڑی',
      running: 'چل رہی ہے', paused: 'رکی ہوئی', finishedIn: 'مکمل ہونے کا وقت', records: 'ریکارڈ', meaning: 'ترجمہ',
      target: 'روزانہ ہدف', done: 'ٹھیک ہے', close: 'بند کریں', settings: 'ترتیبات', language: 'زبان',
      showOnHome: 'ہوم اسکرین پر دکھائیں', del: 'مٹائیں', sure: 'دوبارہ دبائیں', addOwn: '+ اپنا ورد شامل کریں', name: 'نام',
      textOpt: 'کیا پڑھنا ہے (اختیاری)', backup: 'ڈیٹا کا بیک اپ', copy: 'کاپی', copied: 'کاپی ہو گیا', restore: 'واپس لائیں',
      restoreSure: 'واپس لانے کے لیے دوبارہ دبائیں', restored: 'واپس آ گیا', badBackup: 'یہ متن اس ایپ کا بیک اپ نہیں ہے۔',
      backupHint: 'یہ متن کاپی کر کے محفوظ رکھیں، مثلاً واٹس ایپ پر خود کو بھیج دیں۔ نئے فون پر واپس لانے کے لیے اسے یہاں پیسٹ کریں اور «واپس لائیں» دبائیں۔',
      alarmTip: 'روزانہ یاد دہانی کے لیے اپنے فون کی گھڑی (Clock) میں الارم لگائیں۔',
      install: 'انسٹال کریں', notNow: 'ابھی نہیں', installAndroid: 'Chrome میں ⋮ دبائیں، پھر «Install app» یا «Add to Home screen» چنیں۔',
      installIos: 'Safari میں Share کا بٹن دبائیں، پھر «Add to Home Screen» چنیں۔', installNote: 'انسٹال کرنے سے آپ کی گنتی محفوظ رہتی ہے اور ایپ عام ایپ کی طرح کھلتی ہے۔',
      bestTime: 'بہترین وقت', curStreak: 'موجودہ سلسلہ', bestStreak: 'سب سے لمبا سلسلہ', daysDone: 'مکمل دن', rounds: 'مکمل ہونے والے دور',
      noRounds: 'ابھی کوئی دور مکمل نہیں ہوا۔ «شروع» دبائیں، پھر ہدف تک گنیں۔', share: 'آج کی گنتی بھیجیں',
      saveWarn: 'ہو سکتا ہے یہ براؤزر گنتی محفوظ نہ رکھے۔ ایپ انسٹال کر لیں۔',
      updated: 'ایپ اپ ڈیٹ ہو گئی۔ اسے بند کر کے دوبارہ کھولیں۔', nothing: 'کچھ نہیں دکھانے کو۔ ترتیبات کھول کر چیزیں دوبارہ آن کریں۔',
      days: 'دن', day: 'دن', streakChip: function (n) { return n + ' دن مسلسل'; },
      choose: 'اپنی زبان چنیں', saved: 'اس فون پر محفوظ', back: 'پیچھے', how: 'کیسے؟', showWatch: 'گھڑی دکھائیں',
      installShort: 'گنتی محفوظ رکھنے کے لیے ایپ انسٹال کر لیں', installTitle: 'ایپ انسٹال کریں',
      salam: 'السلام علیکم', yourName: 'آپ کا نام', nameAsk: 'آپ کا نام کیا ہے؟', nameWhy: 'ایپ آپ کو نام سے مخاطب کرے گی۔ یہ صرف اسی فون پر رہتا ہے۔',
      cont: 'آگے چلیں', nameLbl: 'آپ کا نام',
      noGoals: 'شروع کرنے کے لیے نیچے سے کوئی سورت یا ذکر چنیں۔', allDone: 'آج کے تمام اہداف مکمل ہو گئے۔ ماشاءاللہ!',
      goalsDone: function (d, n) { return 'آج ' + n + ' میں سے ' + d + ' اہداف مکمل'; },
      reached2: function (n) { return n + '، آج کا ہدف پورا ہو گیا۔ ماشاءاللہ!'; },
      remTitle: 'یاد دہانی', remOn: 'دن میں دو بار یاد دلائیں', remFirst: 'پہلی یاد دہانی', remSecond: 'دوسری یاد دہانی',
      remExplain: 'اگر آج کا ہدف پورا نہ ہوا ہو تو ایپ ان دو وقتوں پر یاد دلائے گی۔ آپ کے اہداف وہ ہیں جو آپ نے پچھلے دو ہفتوں میں پڑھے ہیں۔ ہر ہدف اس کے صفحے پر نمبر والے بٹن سے مقرر کریں۔',
      remAllow: 'اطلاعات کی اجازت دیں', remGranted: 'اطلاعات کی اجازت مل چکی ہے۔', remTest: 'آزمائشی اطلاع بھیجیں',
      remDenied: 'اطلاعات بند ہیں۔ فون کی ترتیبات (Settings) میں اس ایپ یا براؤزر کو ڈھونڈ کر اطلاعات کی اجازت دیں۔',
      remNeedInstall: 'آئی فون پر اطلاعات صرف اس کے بعد چلتی ہیں جب ایپ ہوم اسکرین پر شامل ہو۔ پہلے یہ کریں، پھر آئیکن سے کھولیں۔',
      remNoSupport: 'یہ براؤزر اطلاعات نہیں دکھا سکتا۔',
      remHonest: 'ایپ بند ہو تو فون اطلاع میں دیر کر سکتا ہے یا اسے چھوڑ سکتا ہے۔ ہر حال میں بجنے والی یاد دہانی کے لیے اسے فون کے کیلنڈر میں شامل کریں۔',
      remCal: 'فون کے کیلنڈر میں شامل کریں', remCalDone: 'فائل محفوظ ہو گئی۔ یاد دہانیاں شامل کرنے کے لیے اسے کھولیں۔',
      remBanner: 'دن میں دو بار ہدف کی یاد دہانی کے لیے اطلاعات آن کریں', remBannerBtn: 'آن کریں', remTestBody: 'یہ آزمائش ہے۔ یاد دہانی چل رہی ہے۔',
      remStill: 'آج باقی ہے', remMore: 'مزید', remAllDone: 'آج کے تمام اہداف مکمل ہو گئے۔ ماشاءاللہ!', remAsk: 'کیا آج آپ نے اپنا ورد کر لیا؟',
      calTitle: 'میرا ورد: اپنا ہدف دیکھیں', reminders: 'یاد دہانی',
      hideCount: 'گنتی چھپائیں', showCount: 'گنتی دکھائیں', hideCountSet: 'گنتی کرتے وقت گنتی چھپائیں'
    }
  };

  /* ---------------- tiny DOM helper ---------------- */
  function h(tag, p) {
    var e = document.createElement(tag);
    p = p || {};
    for (var k in p) {
      var v = p[k];
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k === 'style') e.style.cssText = v;
      else if (k === 'text') e.textContent = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(e, x); }); return; }
    e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  function svg(d) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = d; return s;
  }
  var ICON = {
    back: '<path d="M15 5l-7 7 7 7"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.3 4-.8M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'
  };
  var FLAME = '<path d="M12 2c1 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-1.7.7-3 1.6-4C9.6 9 11 9 11 7c0-1.8.3-3.4 1-5z"/>';

  /* ---------------- saved state ---------------- */
  var S = null, storageOK = true;
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function blank() { return { v: 1, lang: null, name: '', rem: { on: true, t: ['13:00', '20:00'] }, dismissRem: false, hidden: {}, targets: {}, days: {}, timers: {}, rounds: [], custom: [], dismissInstall: false, showWatch: false, hideCount: false, t: 0 }; }
  function norm(x) {
    var b = blank();
    if (!x || typeof x !== 'object') return b;
    b.lang = x.lang === 'ur' || x.lang === 'en' ? x.lang : null;
    ['hidden', 'targets', 'days', 'timers'].forEach(function (k) { if (x[k] && typeof x[k] === 'object' && !Array.isArray(x[k])) b[k] = x[k]; });
    b.rounds = Array.isArray(x.rounds) ? x.rounds.filter(function (r) { return r && typeof r.ms === 'number' && r.id; }).slice(-300) : [];
    b.custom = Array.isArray(x.custom) ? x.custom.filter(function (c) { return c && c.id && typeof c.name === 'string'; }) : [];
    b.dismissInstall = !!x.dismissInstall; b.showWatch = !!x.showWatch; b.hideCount = !!x.hideCount; b.dismissRem = !!x.dismissRem;
    b.name = typeof x.name === 'string' ? x.name.replace(/\s+/g, ' ').trim().slice(0, 40) : '';
    if (x.rem && typeof x.rem === 'object') {
      b.rem.on = x.rem.on !== false;
      if (Array.isArray(x.rem.t)) [0, 1].forEach(function (i) { if (typeof x.rem.t[i] === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(x.rem.t[i])) b.rem.t[i] = x.rem.t[i]; });
    }
    Object.keys(b.days).forEach(function (k) {                      // drop anything that is not a proper day record
      var day = b.days[k];
      if (!day || typeof day !== 'object' || Array.isArray(day)) { delete b.days[k]; return; }
      Object.keys(day).forEach(function (id) {
        var r = day[id];
        if (!r || typeof r !== 'object' || typeof r.c !== 'number' || r.c < 0) delete day[id]; else r.done = !!r.done;
      });
    });
    Object.keys(b.timers).forEach(function (id) {
      var w = b.timers[id];
      if (!w || typeof w !== 'object' || typeof w.acc !== 'number') delete b.timers[id];
    });
    return b;
  }
  function load() {
    try {
      var j = localStorage.getItem(KEY);
      return j ? norm(JSON.parse(j)) : blank();
    } catch (e) { storageOK = false; return blank(); }
  }
  var persisted = false;
  function save() {
    S.t = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storageOK = false; }
    snapSoon();
    if (!persisted) {                                   // ask the browser not to clear our data
      persisted = true;
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    }
  }
  function L() { return T[S && S.lang || 'en']; }

  /* ---------------- items, counts, streaks ---------------- */
  function allItems() {
    var cs = S.custom.map(function (c) {
      return { id: c.id, kind: 'custom', nameAr: c.name, nameUr: c.name, nameEn: c.name, bism: false, text: c.text || '', verses: [] };
    });
    return D.items.concat(cs);
  }
  function getItem(id) { var a = allItems(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function titleOf(it) { return S.lang === 'ur' ? it.nameUr : it.nameEn; }
  function target(id) { return S.targets[id] || 111; }
  function rec(id) {
    var k = dayKey();
    if (!S.days[k]) S.days[k] = {};
    if (!S.days[k][id]) S.days[k][id] = { c: 0, done: false };
    return S.days[k][id];
  }
  function peek(id, k) { var d = S.days[k || dayKey()]; return d && d[id] ? d[id] : { c: 0, done: false }; }
  function rollDay() {
    var k = dayKey();
    Object.keys(S.timers).forEach(function (id) { if (S.timers[id].day !== k) delete S.timers[id]; });
  }
  function parseKey(k) { var p = k.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]); }
  function doneKeys(id) { return Object.keys(S.days).filter(function (k) { return S.days[k][id] && S.days[k][id].done; }).sort(); }
  function streakNow(id) {
    var d = new Date(), n = 0;
    if (!peek(id, dayKey(d)).done) d.setDate(d.getDate() - 1);     // today not finished yet does not break the streak
    while (peek(id, dayKey(d)).done) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function streakBest(id) {
    var ks = doneKeys(id), best = 0, run = 0, prev = null;
    ks.forEach(function (k) {
      var t = parseKey(k);
      run = (prev !== null && Math.round((t - prev) / 86400000) === 1) ? run + 1 : 1;
      if (run > best) best = run; prev = t;
    });
    return best;
  }
  function roundsOf(id) { return S.rounds.filter(function (r) { return r.id === id; }); }
  function bestMs(id) { var b = null; roundsOf(id).forEach(function (r) { if (b === null || r.ms < b) b = r.ms; }); return b; }

  /* ---------------- stopwatch ---------------- */
  function tm(id) { var t = S.timers[id]; return t && t.day === dayKey() ? t : null; }
  function elapsed(id) { var t = tm(id); if (!t) return 0; return t.acc + (t.run ? Math.max(0, Date.now() - t.st) : 0); }
  function fmt(ms) {
    var s = Math.floor(ms / 1000), tenth = Math.floor((ms % 1000) / 100), m = Math.floor(s / 60), hr = Math.floor(m / 60);
    if (hr > 0) return hr + ':' + pad(m % 60) + ':' + pad(s % 60);
    return m + ':' + pad(s % 60) + '.' + tenth;
  }
  function fmtRound(ms) {
    var s = Math.round(ms / 1000), m = Math.floor(s / 60), hr = Math.floor(m / 60);
    return hr > 0 ? hr + ':' + pad(m % 60) + ':' + pad(s % 60) : m + ':' + pad(s % 60);
  }
  function dateLabel(k) {
    var p = k.split('-').map(Number);
    try { return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString(S.lang === 'ur' ? 'ur-PK' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
    catch (e) { return k; }
  }

  /* ---------------- small helpers ---------------- */
  var toastTimer = null;
  function toast(msg) {
    $toast.textContent = msg; $toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { $toast.classList.remove('show'); }, 3200);
  }
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function applyLang() {
    var ur = S.lang === 'ur';
    document.documentElement.lang = ur ? 'ur' : 'en';
    document.documentElement.dir = ur ? 'rtl' : 'ltr';
  }
  function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function isIos() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function toAr(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(d); }); }

  var wl = null;
  function wake() { try { if (navigator.wakeLock && !wl) navigator.wakeLock.request('screen').then(function (l) { wl = l; l.addEventListener('release', function () { wl = null; }); }).catch(function () {}); } catch (e) {} }
  function unwake() { try { if (wl) { wl.release(); wl = null; } } catch (e) {} }

  var ticker = null, R = null, deferred = null;
  function stopTick() { if (ticker) { clearInterval(ticker); ticker = null; } }

  /* ---------------- bottom sheets ---------------- */
  var openSheets = [];
  function sheet(build, onclose) {
    var back = h('div', { class: 'sheet' });
    var panel = h('div', { class: 'panel', role: 'dialog', 'aria-modal': 'true' });
    back.appendChild(panel);
    function close() {
      if (!back.parentNode) return;
      back.parentNode.removeChild(back); openSheets = openSheets.filter(function (s) { return s !== close; });
      if (onclose) onclose();
    }
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    build(panel, close);
    document.body.appendChild(back); openSheets.push(close);
    return close;
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openSheets.length) openSheets[openSheets.length - 1](); });
  function closeBtn(close) { return h('button', { class: 'pbtn ghost', type: 'button', text: L().close, onclick: close }); }

  /* ---------------- routing ---------------- */
  function currentId() { try { return decodeURIComponent(location.hash.replace(/^#/, '')); } catch (e) { return ''; } }
  function route() {
    stopTick(); unwake(); R = null;
    openSheets.slice().forEach(function (c) { c(); });
    rollDay();
    if (!S.lang) { viewLang(); return; }
    applyLang();
    if (!S.name) { viewName(); return; }
    var id = currentId();
    var it = id && getItem(id);
    if (it) viewCounter(it); else viewHome();
  }
  window.addEventListener('hashchange', route);
  var pushed = false;
  function go(id) {
    var nh = id ? '#' + encodeURIComponent(id) : '';
    if (id) pushed = true;
    if (location.hash === nh) { route(); return; }          // same place: draw it again
    location.hash = nh;                                    // different place: hashchange draws it
  }
  function goHome() { if (pushed) { pushed = false; history.back(); } else go(''); }

  /* ---------------- first screen: language ---------------- */
  function viewLang() {
    document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr';
    $app.textContent = '';
    $app.appendChild(h('div', { class: 'screen' },
      h('div', { class: 'choose' },
        h('h1', { text: 'Choose your language · اپنی زبان چنیں' }),
        h('button', { class: 'big', type: 'button', text: 'اردو', onclick: function () { pickLang('ur'); } }),
        h('button', { class: 'big', type: 'button', text: 'English', onclick: function () { pickLang('en'); } }))));
  }
  function pickLang(l) { S.lang = l; save(); applyLang(); route(); }

  /* ---------------- second screen: name ---------------- */
  function viewName() {
    var t = L();
    $app.textContent = '';
    var inp = h('input', { class: 'field namefield', type: 'text', maxlength: '40', autocomplete: 'given-name', 'aria-label': t.nameLbl, placeholder: t.yourName, dir: 'auto' });
    function submit() {
      var n = inp.value.replace(/\s+/g, ' ').trim();
      if (!n) { inp.focus(); return; }
      S.name = n.slice(0, 40); save();
      route();                                              // show the home screen at once; the permission question appears over it
      if (notifSupported() && Notification.permission === 'default') askPerm(function () { if (!R && !openSheets.length && !currentId()) route(); });
    }
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    $app.appendChild(h('div', { class: 'screen' },
      h('div', { class: 'choose' },
        h('h1', { text: t.nameAsk }),
        inp,
        h('p', { class: 'muted center', text: t.nameWhy }),
        h('button', { class: 'big', type: 'button', text: t.cont, onclick: submit }))));
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 50);
  }

  /* ---------------- home ---------------- */
  function viewHome() {
    var t = L();
    $app.textContent = '';
    var list = h('div', { class: 'list' });
    // storage warning, install help
    var goals = goalItems(), pend = goals.filter(function (g) { return !peek(g.id).done; });
    list.appendChild(h('div', { class: 'greet' },
      h('div', { class: 'hi', text: t.salam + (S.lang === 'ur' ? '، ' : ', ') + S.name }),
      h('div', { class: 'muted', text: !goals.length ? t.noGoals : !pend.length ? t.allDone : t.goalsDone(goals.length - pend.length, goals.length) })));
    if (!storageOK) list.appendChild(h('div', { class: 'banner', text: t.saveWarn }));
    if (notifSupported() && Notification.permission === 'default' && S.rem.on && !S.dismissRem) list.appendChild(remBanner());
    if (!isStandalone() && !S.dismissInstall) list.appendChild(installBanner());
    var shown = allItems().filter(function (it) { return !S.hidden[it.id]; });
    if (!shown.length) list.appendChild(h('p', { class: 'muted', text: t.nothing }));
    shown.forEach(function (it) {
      var r = peek(it.id), tg = target(it.id), st = streakNow(it.id);
      var pct = Math.min(100, r.c / tg * 100);
      list.appendChild(h('button', { class: 'card', type: 'button', onclick: function () { go(it.id); } },
        h('div', { class: 'row' },
          h('div', { class: 'ttl', text: titleOf(it) }),
          r.done ? h('span', { class: 'tick', 'aria-label': t.reached }, svg(ICON.check)) : null),
        (it.kind === 'custom' || S.lang === 'ur') ? null : h('p', { class: 'ar', lang: 'ar', dir: 'rtl', text: it.nameAr }),
        h('div', { class: 'meta' },
          h('span', { dir: 'ltr', text: r.c + ' / ' + tg }),
          st > 0 ? h('span', { class: 'flame' }, svg(FLAME), t.streakChip(st)) : null),
        h('div', { class: 'pb', 'aria-hidden': 'true' }, h('i', { style: 'width:' + pct + '%' }))));
    });
    list.appendChild(h('button', { class: 'card add', type: 'button', text: t.addOwn, onclick: addOwnSheet }));
    $app.appendChild(h('div', { class: 'screen' },
      h('div', { class: 'bar-top' },
        h('button', { class: 'ibtn', type: 'button', 'aria-label': t.reminders, onclick: remindersSheet }, svg(ICON.bell)),
        h('h1', { text: t.appName }),
        h('button', { class: 'ibtn', type: 'button', 'aria-label': t.settings, onclick: settingsSheet }, svg(ICON.gear))),
      list));
  }
  function installBanner() {
    var t = L(), box = h('div', { class: 'banner' }, h('div', { text: t.installShort }));
    var btns = h('div', { class: 'btns' });
    btns.appendChild(deferred
      ? h('button', { class: 'pbtn', type: 'button', text: t.install, onclick: doInstall })
      : h('button', { class: 'pbtn', type: 'button', text: t.how, onclick: installSheet }));
    btns.appendChild(h('button', { class: 'pbtn ghost', type: 'button', text: t.notNow, onclick: function () { S.dismissInstall = true; save(); route(); } }));
    box.appendChild(btns); return box;
  }
  function installSheet() {
    var t = L();
    sheet(function (p, close) {
      p.appendChild(h('h2', { text: t.installTitle }));
      p.appendChild(h('p', { text: isIos() ? t.installIos : t.installAndroid }));
      p.appendChild(h('p', { class: 'muted', text: t.installNote }));
      p.appendChild(closeBtn(close));
    });
  }
  function doInstall() {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; route(); }).catch(function () {});
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; if (S && S.lang && !location.hash) route(); });
  window.addEventListener('appinstalled', function () { deferred = null; });

  /* ---------------- counter ---------------- */
  function readerNodes(it) {
    var out = [];
    if (it.kind === 'custom') return [h('span', { text: it.text || it.nameAr })];
    if (it.bism) out.push(h('span', { class: 'bis', text: D.bism }));
    it.verses.forEach(function (v, i) {
      out.push(h('span', { text: v.a }));
      if (it.kind === 'surah' && it.verses.length > 1) out.push(h('span', { class: 'n', 'aria-label': String(i + 1), text: toAr(i + 1) }));
      out.push(document.createTextNode(' '));
    });
    return out;
  }
  function fit() {
    if (!R) return;
    var lo = 20, hi = 72, best = lo, avail = R.reader.clientHeight - 10;
    if (avail <= 0) return;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1; R.text.style.fontSize = mid + 'px';
      if (R.text.scrollHeight <= avail) { best = mid; lo = mid + 1; } else hi = mid - 1;
    }
    R.text.style.fontSize = best + 'px';
  }
  window.addEventListener('resize', fit);

  function viewCounter(it) {
    var t = L(), id = it.id;
    var hasMeaning = it.kind !== 'custom';
    R = {};
    R.text = h('p', { class: 'text' + (it.kind === 'custom' ? ' plain' : ''), lang: it.kind === 'custom' ? null : 'ar', dir: it.kind === 'custom' ? 'auto' : 'rtl' }, readerNodes(it));
    R.reader = h('div', { class: 'reader' }, R.text);
    R.streak = h('span', { class: 'chip flamechip' }, svg(FLAME), h('span'));
    R.time = h('div', { class: 'time', role: 'timer', text: '0:00.0' });
    R.wl = h('span', { class: 'lbl' });
    R.wbtn = h('button', { class: 'wbtn', type: 'button', onclick: function () { toggleWatch(id); } });
    R.fill = h('i');
    R.pbar = h('div', { class: 'pbar', 'aria-hidden': 'true' }, R.fill);
    R.eye = h('button', { class: 'ibtn eyebtn', type: 'button', onclick: function () { S.hideCount = !S.hideCount; save(); update(it); } });
    R.state = h('span', { class: 'lbl' });
    R.count = h('span', { class: 'count', role: 'status', 'aria-live': 'polite', text: '0' });
    R.tg = h('button', { class: 'tg', type: 'button', 'aria-label': t.target, onclick: function () { targetSheet(it); } });
    R.undo = h('button', { class: 'sbtn', type: 'button', text: t.undo, onclick: function () { undo(id); } });
    R.reset = h('button', { class: 'sbtn', type: 'button', text: t.reset, onclick: function () { resetCount(id); } });
    R.tap = h('button', { class: 'tap', type: 'button', text: t.tap, 'aria-label': t.tap, onclick: function () { tapCount(it); } });
    var chips = h('div', { class: 'chips' }, R.streak,
      hasMeaning ? h('button', { class: 'chip', type: 'button', text: t.meaning, onclick: function () { meaningSheet(it); } }) : null);
    $app.textContent = '';
    $app.appendChild(h('div', { class: 'screen' },
      h('div', { class: 'bar-top' },
        h('button', { class: 'ibtn', type: 'button', 'aria-label': t.back, onclick: goHome }, (function () { var s = svg(ICON.back); s.setAttribute('class', 'flip'); return s; })()),
        h('h1', { text: titleOf(it) }),
        h('button', { class: 'ibtn', type: 'button', 'aria-label': t.records, onclick: function () { recordsSheet(it); } }, svg(ICON.trophy))),
      chips, R.reader,
      h('section', { class: 'dock' }, h('div', { class: 'dock-in' },
        S.showWatch ? h('div', { class: 'watch' }, h('div', null, R.wl, R.time), R.wbtn) : null,
        R.pbar,
        h('div', { class: 'main' },
          h('div', { class: 'readout' }, R.state,
            h('div', { class: 'big-n' }, R.count, R.tg, R.eye),
            h('div', { class: 'small' }, R.undo, R.reset)),
          R.tap)))));
    update(it); fit(); wake();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }
  function update(it) {
    if (!R) return;
    var t = L(), id = it.id, r = peek(id), tg = target(id), w = tm(id), run = !!(w && w.run);
    var hid = !!S.hideCount;                                 // hidden: no number, no bar, no label, but every tap still counts
    R.count.textContent = hid ? '\u2022\u2022\u2022' : r.c;
    R.count.setAttribute('aria-live', hid ? 'off' : 'polite');
    R.tg.textContent = '/ ' + tg;
    R.fill.style.width = Math.min(100, r.c / tg * 100) + '%';
    R.pbar.style.visibility = hid ? 'hidden' : '';
    R.state.textContent = r.done && !hid ? t.reached : '';
    R.state.className = 'lbl' + (r.done && !hid ? ' donebar' : '');
    R.eye.textContent = ''; R.eye.appendChild(svg(hid ? ICON.eyeOff : ICON.eye));
    R.eye.setAttribute('aria-label', hid ? t.showCount : t.hideCount); R.eye.setAttribute('aria-pressed', String(hid));
    R.undo.disabled = r.c === 0;
    var st = streakNow(id);
    R.streak.style.display = st > 0 ? '' : 'none';
    R.streak.lastChild.textContent = t.streakChip(st);
    var fin = !!(w && w.logged && !run && r.c >= tg);
    R.time.textContent = fmt(elapsed(id));
    R.time.className = 'time' + (fin ? ' fin' : '');
    R.wl.textContent = fin ? t.finishedIn : (run ? t.running : (w && w.acc > 0 ? t.paused : t.stopwatch));
    R.wbtn.textContent = run ? t.pause : (w && w.acc > 0 && !w.logged ? t.resume : t.start);
    R.wbtn.className = 'wbtn' + (run ? ' on' : '');
    R.wbtn.disabled = r.c >= tg && !run;
    R.reset.textContent = t.reset; R.reset.className = 'sbtn'; armed = false; clearTimeout(armTimer);
    if (run) startTick(id); else stopTick();
  }
  function startTick(id) {
    if (ticker) return;
    ticker = setInterval(function () { if (R) R.time.textContent = fmt(elapsed(id)); }, 100);
  }
  function finishRound(id) {                               // reaching the target stops the stopwatch and records the round
    var w = tm(id);
    if (w && !w.logged && (w.run || w.acc > 0)) {
      var ms = elapsed(id);
      w.acc = ms; w.run = false; w.st = 0; w.logged = true;
      S.rounds.push({ d: dayKey(), id: id, ms: ms, t: Date.now() });
      S.rounds = S.rounds.slice(-300);
    }
  }
  function tapCount(it) {
    rollDay();
    var id = it.id, r = rec(id), tg = target(id);
    r.c++;
    var finished = false;
    if (r.c === tg) {
      r.done = true; finished = true;
      finishRound(id);
    }
    save(); update(it);
    if (!S.hideCount) { R.count.classList.remove('bump'); void R.count.offsetWidth; R.count.classList.add('bump'); }
    R.reset.className = 'sbtn'; R.reset.textContent = L().reset; armed = false;
    if (finished) { buzz([60, 80, 60, 80, 120]); toast(L().reached2(S.name)); } else buzz(12);
  }
  function undo(id) {
    var it = getItem(id), r = rec(id);
    if (r.c > 0) { r.c--; save(); update(it); }
  }
  var armed = false, armTimer = null;
  function resetCount(id) {
    var it = getItem(id);
    if (!armed) {
      armed = true; R.reset.textContent = L().resetSure; R.reset.className = 'sbtn warn';
      clearTimeout(armTimer); armTimer = setTimeout(function () { armed = false; if (R) { R.reset.textContent = L().reset; R.reset.className = 'sbtn'; } }, 3000);
      return;
    }
    armed = false; clearTimeout(armTimer);
    var r = rec(id); r.c = 0;                                  // the finished-today mark stays, so the streak is safe
    delete S.timers[id];
    save(); update(it);
  }
  function toggleWatch(id) {
    var it = getItem(id), w = tm(id);
    if (w && w.run) { w.acc = elapsed(id); w.run = false; w.st = 0; }
    else {
      if (!w || w.logged) w = S.timers[id] = { day: dayKey(), run: false, st: 0, acc: 0, logged: false };
      w.st = Date.now(); w.run = true;
    }
    save(); update(it);
  }
  document.addEventListener('visibilitychange', function () {
    if (!S || !S.lang) return;
    if (document.visibilityState === 'visible') {
      var k = dayKey(); rollDay(); checkReminders();
      if (R) { var it = getItem(currentId()); if (it) { update(it); wake(); } }
      else if (!openSheets.length) route();
    } else unwake();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === ' ' || e.key === 'Enter') && R && document.activeElement === document.body && !openSheets.length) {
      e.preventDefault(); R.tap.click();
    }
  });

  /* ---------------- sheets: target, meaning, records ---------------- */
  function targetSheet(it) {
    var t = L(), id = it.id, v = target(id), PRE = [11, 33, 41, 100, 111, 313, 500, 1000];
    sheet(function (p, close) {
      var out = h('output', { text: String(v) });
      var quick = h('div', { class: 'quick' });
      function paint() {
        out.textContent = v;
        Array.prototype.forEach.call(quick.children, function (b) { b.setAttribute('aria-pressed', String(+b.dataset.n === v)); });
      }
      PRE.forEach(function (n) { quick.appendChild(h('button', { type: 'button', 'data-n': n, text: String(n), onclick: function () { v = n; paint(); } })); });
      p.appendChild(h('h2', { text: t.target }));
      p.appendChild(h('div', { class: 'stepper' },
        h('button', { type: 'button', 'aria-label': '-', text: '\u2212', onclick: function () { v = Math.max(1, v - 1); paint(); } }), out,
        h('button', { type: 'button', 'aria-label': '+', text: '+', onclick: function () { v = Math.min(100000, v + 1); paint(); } })));
      p.appendChild(quick);
      p.appendChild(h('button', { class: 'pbtn', type: 'button', text: t.done, onclick: function () {
        S.targets[id] = v;
        var r = rec(id);
        if (r.c >= v) { r.done = true; finishRound(id); }
        save(); close(); update(it);
      } }));
      paint();
    });
  }
  function meaningSheet(it) {
    var t = L();
    sheet(function (p, close) {
      p.appendChild(h('h2', { text: titleOf(it) }));
      it.verses.forEach(function (v) {
        p.appendChild(h('div', { class: 'tr' }, h('div', { class: 'a', lang: 'ar', dir: 'rtl', text: v.a }),
          h('div', { class: 'm', text: S.lang === 'ur' ? v.u : v.e })));
      });
      p.appendChild(closeBtn(close));
    });
  }
  function shareText(it) {
    var r = peek(it.id), tg = target(it.id), st = streakNow(it.id), name = titleOf(it);
    return S.lang === 'ur'
      ? name + ': ' + r.c + '/' + tg + (r.done ? ' ✓' : '') + (st ? ' · ' + st + ' دن مسلسل' : '') + ' — میرا ورد'
      : name + ': ' + r.c + '/' + tg + (r.done ? ' ✓' : '') + (st ? ' · ' + st + '-day streak' : '') + ' — My Daily Wird';
  }
  function recordsSheet(it) {
    var t = L(), id = it.id;
    sheet(function (p, close) {
      var best = bestMs(id), rs = roundsOf(id).slice().reverse().slice(0, 40);
      p.appendChild(h('h2', { text: titleOf(it) + ' · ' + t.records }));
      function stat(label, val) { return h('div', { class: 'stat' }, h('span', { class: 'muted', text: label }), h('b', { text: val })); }
      p.appendChild(h('div', { class: 'stats' },
        stat(t.curStreak, String(streakNow(id))), stat(t.bestStreak, String(streakBest(id))),
        stat(t.daysDone, String(doneKeys(id).length)), stat(t.bestTime, best === null ? '–' : fmtRound(best))));
      p.appendChild(h('h3', { text: t.rounds }));
      if (!rs.length) p.appendChild(h('p', { class: 'muted', text: t.noRounds }));
      else {
        var ul = h('ul', { class: 'rows' });
        rs.forEach(function (r) {
          ul.appendChild(h('li', null,
            h('span', null, h('span', { class: 'tm', text: fmtRound(r.ms) }), r.ms === best ? h('span', { class: 'best', text: '★' }) : null),
            h('span', { class: 'muted', text: dateLabel(r.d) })));
        });
        p.appendChild(ul);
      }
      p.appendChild(h('button', { class: 'pbtn ghost', type: 'button', text: t.share, onclick: function () {
        var txt = shareText(it);
        if (navigator.share) navigator.share({ text: txt }).catch(function () {});
        else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
      } }));
      p.appendChild(closeBtn(close));
    });
  }

  /* ---------------- sheets: add my own, settings ---------------- */
  function addOwnSheet() {
    var t = L();
    sheet(function (p, close) {
      var name = h('input', { class: 'field', type: 'text', maxlength: '60', 'aria-label': t.name, placeholder: t.name });
      var text = h('textarea', { class: 'field arabic', 'aria-label': t.textOpt, placeholder: t.textOpt, dir: 'auto' });
      p.appendChild(h('h2', { text: t.addOwn.replace(/^\+\s*/, '') }));
      p.appendChild(name); p.appendChild(text);
      p.appendChild(h('button', { class: 'pbtn', type: 'button', text: t.done, onclick: function () {
        var n = name.value.trim(); if (!n) { name.focus(); return; }
        var id = 'c' + Date.now();
        S.custom.push({ id: id, name: n, text: text.value.trim() });
        save(); close(); go(id);
      } }));
      p.appendChild(closeBtn(close));
    });
  }
  function settingsSheet() {
    var t = L();
    sheet(function (p, close) {
      p.appendChild(h('h2', { text: t.settings }));
      // language
      p.appendChild(h('h3', { text: t.language }));
      var seg = h('div', { class: 'seg' });
      [['ur', 'اردو'], ['en', 'English']].forEach(function (x) {
        seg.appendChild(h('button', { type: 'button', text: x[1], 'aria-pressed': String(S.lang === x[0]), onclick: function () { S.lang = x[0]; save(); applyLang(); close(); route(); } }));
      });
      p.appendChild(seg);
      // what to show
      p.appendChild(h('h3', { text: t.showOnHome }));
      allItems().forEach(function (it) {
        var cb = h('input', { type: 'checkbox', id: 'sh-' + it.id });
        cb.checked = !S.hidden[it.id];
        cb.addEventListener('change', function () { if (cb.checked) delete S.hidden[it.id]; else S.hidden[it.id] = true; save(); });
        var row = h('div', { class: 'toggle' }, h('label', { for: 'sh-' + it.id, text: titleOf(it) }), cb);
        if (it.kind === 'custom') {
          var armedDel = false;
          var del = h('button', { class: 'del', type: 'button', text: t.del });
          del.addEventListener('click', function () {
            if (!armedDel) { armedDel = true; del.textContent = t.sure; return; }
            S.custom = S.custom.filter(function (c) { return c.id !== it.id; }); delete S.hidden[it.id]; save(); close(); route();
          });
          row.insertBefore(del, cb);
        }
        p.appendChild(row);
      });
      var wcb = h('input', { type: 'checkbox', id: 'sh-watch' });
      wcb.checked = !!S.showWatch;
      wcb.addEventListener('change', function () { S.showWatch = wcb.checked; save(); });
      p.appendChild(h('div', { class: 'toggle' }, h('label', { for: 'sh-watch', text: t.showWatch }), wcb));
      var hcb = h('input', { type: 'checkbox', id: 'sh-hide' });
      hcb.checked = !!S.hideCount;
      hcb.addEventListener('change', function () { S.hideCount = hcb.checked; save(); });
      p.appendChild(h('div', { class: 'toggle' }, h('label', { for: 'sh-hide', text: t.hideCountSet }), hcb));
      // reminder tip
      p.appendChild(h('button', { class: 'pbtn ghost', type: 'button', text: t.reminders, onclick: remindersSheet }));
      p.appendChild(h('h3', { text: t.nameLbl }));
      var nm = h('input', { class: 'field', type: 'text', maxlength: '40', 'aria-label': t.nameLbl, dir: 'auto' });
      nm.value = S.name;
      nm.addEventListener('change', function () { var n = nm.value.replace(/\s+/g, ' ').trim().slice(0, 40); if (n) { S.name = n; save(); } else nm.value = S.name; });
      p.appendChild(nm);
      // install help
      if (!isStandalone()) {
        p.appendChild(h('h3', { text: t.install }));
        p.appendChild(h('p', { class: 'muted', text: isIos() ? t.installIos : t.installAndroid }));
        if (deferred) p.appendChild(h('button', { class: 'pbtn', type: 'button', text: t.install, onclick: doInstall }));
      }
      // backup
      p.appendChild(h('h3', { text: t.backup }));
      p.appendChild(h('p', { class: 'muted', text: t.backupHint }));
      var ta = h('textarea', { class: 'field', dir: 'ltr', 'aria-label': t.backup, spellcheck: 'false' });
      ta.value = JSON.stringify(S);
      p.appendChild(ta);
      var cp = h('button', { class: 'pbtn ghost', type: 'button', text: t.copy, onclick: function () {
        var done = function () { toast(t.copied); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done).catch(function () { ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} });
        else { ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} }
      } });
      var armedRestore = false;
      var rs = h('button', { class: 'pbtn warn', type: 'button', text: t.restore, onclick: function () {
        var obj; try { obj = JSON.parse(ta.value); } catch (e) { obj = null; }
        if (!obj || obj.v !== 1 || !obj.days || typeof obj.days !== 'object' || Array.isArray(obj.days)) { toast(t.badBackup); return; }
        if (!armedRestore) { armedRestore = true; rs.textContent = t.restoreSure; return; }
        var keepLang = S.lang, keepName = S.name; S = norm(obj); S.lang = S.lang || keepLang; S.name = S.name || keepName; save(); toast(t.restored); close(); applyLang(); route();
      } });
      p.appendChild(h('div', { class: 'seg' }, cp, rs));
      p.appendChild(h('p', { class: 'muted', text: (storageOK ? t.saved : t.saveWarn) + ' · v' + VERSION }));
      p.appendChild(closeBtn(close));
    }, function () { route(); });
  }

  /* ---------------- goals and reminders ---------------- */
  // Goals = the visible items that were counted in the last 14 days.
  function goalItems() {
    var lim = Date.now() - 14 * 864e5, used = {};
    Object.keys(S.days).forEach(function (k) {
      if (parseKey(k) < lim - 864e5) return;
      Object.keys(S.days[k]).forEach(function (id) { if (S.days[k][id].c > 0) used[id] = true; });
    });
    return allItems().filter(function (it) { return used[it.id] && !S.hidden[it.id]; });
  }
  function messageNow() {
    var t = L(), goals = goalItems(), pend = goals.filter(function (g) { return !peek(g.id).done; });
    var body;
    if (!goals.length) body = S.name + (S.lang === 'ur' ? '، ' : ', ') + t.remAsk;
    else if (!pend.length) body = S.name + (S.lang === 'ur' ? '، ' : ', ') + t.remAllDone;
    else {
      var parts = pend.slice(0, 3).map(function (g) { return titleOf(g) + ' (' + peek(g.id).c + '/' + target(g.id) + ')'; });
      body = S.name + (S.lang === 'ur' ? '، ' : ', ') + t.remStill + ': ' + parts.join(S.lang === 'ur' ? '، ' : ', ') + (pend.length > 3 ? ' +' + (pend.length - 3) + ' ' + t.remMore : '');
    }
    return { title: t.appName, body: body, pending: pend.length, goals: goals.length, generic: S.name + (S.lang === 'ur' ? '، ' : ', ') + t.remAsk };
  }
  function toMin(hm) { var p = String(hm).split(':'); return (+p[0]) * 60 + (+p[1]); }

  function notifSupported() { return 'Notification' in window && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol); }
  function askPerm(cb) {
    var done = false;
    function fin(p) { if (done) return; done = true; if (cb) cb(p); if (p === 'granted') registerBackground(); }
    try { var r = Notification.requestPermission(fin); if (r && r.then) r.then(fin, function () { fin('denied'); }); } catch (e) { fin('denied'); }
  }
  function notify(title, body, tag) {
    var o = { body: body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: tag || 'wird', lang: S.lang === 'ur' ? 'ur' : 'en', dir: S.lang === 'ur' ? 'rtl' : 'ltr' };
    navigator.serviceWorker.ready.then(function (reg) { return reg.showNotification(title, o); })
      .catch(function () { try { new Notification(title, o); } catch (e) {} });
  }

  // small shared store (the service worker reads it too)
  function kv(mode, fn) {
    return new Promise(function (res) {
      try {
        var rq = indexedDB.open('mera-wird', 1);
        rq.onupgradeneeded = function () { rq.result.createObjectStore('kv'); };
        rq.onerror = function () { res(null); };
        rq.onsuccess = function () {
          try { var tx = rq.result.transaction('kv', mode); fn(tx.objectStore('kv'), res); tx.oncomplete = function () { rq.result.close(); }; } catch (e) { res(null); }
        };
      } catch (e) { res(null); }
    });
  }
  function kvGet(k) { return kv('readonly', function (st, res) { var g = st.get(k); g.onsuccess = function () { res(g.result || null); }; g.onerror = function () { res(null); }; }); }
  function kvSet(k, v) { return kv('readwrite', function (st, res) { var q = st.put(v, k); q.onsuccess = function () { res(true); }; q.onerror = function () { res(null); }; }); }
  var snapTimer = null;
  function snapSoon() {                                    // keep a copy for the background check
    clearTimeout(snapTimer);
    snapTimer = setTimeout(function () {
      if (!S || !S.name || !S.lang) return;
      var m = messageNow();
      kvSet('snap', { day: dayKey(), on: !!S.rem.on, t: S.rem.t, title: m.title, body: m.body, generic: m.generic, pending: m.pending, goals: m.goals });
    }, 400);
  }
  function registerBackground() {                          // best effort, only some Android phones support it
    try {
      navigator.serviceWorker.ready.then(function (reg) {
        if (reg.periodicSync && S.rem.on) reg.periodicSync.register('wird-check', { minInterval: 4 * 3600 * 1000 }).catch(function () {});
      }).catch(function () {});
    } catch (e) {}
  }

  // runs while the app is open
  function checkReminders() {
    if (!S || !S.lang || !S.name || !S.rem.on) return;
    var now = new Date(), nm = now.getHours() * 60 + now.getMinutes(), today = dayKey();
    kvGet('last').then(function (last) {
      last = last || {};
      var idx = -1;
      [0, 1].forEach(function (i) { if (toMin(S.rem.t[i]) <= nm && (idx < 0 || toMin(S.rem.t[i]) > toMin(S.rem.t[idx]))) idx = i; });
      if (idx < 0) return;
      var fire = last[idx] !== today;
      [0, 1].forEach(function (i) { if (toMin(S.rem.t[i]) <= nm) last[i] = today; });
      kvSet('last', last);
      if (!fire || nm - toMin(S.rem.t[idx]) > 60) return;   // opened late: stay quiet, the home screen shows progress
      var m = messageNow();
      if (m.goals && !m.pending) return;                    // everything done: no nagging
      if (notifSupported() && Notification.permission === 'granted') notify(m.title, m.body, 'wird-' + today + '-' + idx);
      else toast(m.body);
    });
  }
  setInterval(function () { if (document.visibilityState === 'visible') checkReminders(); }, 30000);

  function remBanner() {
    var t = L(), box = h('div', { class: 'banner' }, h('div', { text: t.remBanner }));
    box.appendChild(h('div', { class: 'btns' },
      h('button', { class: 'pbtn', type: 'button', text: t.remBannerBtn, onclick: function () { askPerm(function () { route(); }); } }),
      h('button', { class: 'pbtn ghost', type: 'button', text: t.notNow, onclick: function () { S.dismissRem = true; save(); route(); } })));
    return box;
  }

  function icsText() {
    var t = L(), d = new Date(), ymd = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    function esc(x) { return String(x).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mera Wird//EN', 'CALSCALE:GREGORIAN'];
    [0, 1].forEach(function (i) {
      var hm = S.rem.t[i].replace(':', ''), e = new Date(2000, 0, 1, +S.rem.t[i].slice(0, 2), +S.rem.t[i].slice(3) + 15), hm2 = pad(e.getHours()) + pad(e.getMinutes());
      out.push('BEGIN:VEVENT', 'UID:mera-wird-' + i + '-' + ymd + '@mera-wird', 'DTSTAMP:' + stamp,
        'DTSTART:' + ymd + 'T' + hm + '00', 'DTEND:' + ymd + 'T' + hm2 + '00', 'RRULE:FREQ=DAILY',
        'SUMMARY:' + esc(t.calTitle), 'DESCRIPTION:' + esc(S.name + ': ' + t.remAsk),
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(t.calTitle), 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT');
    });
    out.push('END:VCALENDAR');
    return out.join('\r\n') + '\r\n';
  }
  function downloadIcs() {
    try {
      var url = URL.createObjectURL(new Blob([icsText()], { type: 'text/calendar' }));
      var a = h('a', { href: url, download: 'mera-wird-reminders.ics' });
      document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
      toast(L().remCalDone);
    } catch (e) {}
  }

  function remindersSheet() {
    sheet(function (p, close) {
      function paint() {
        var t = L();
        p.textContent = '';
        p.appendChild(h('h2', { text: t.remTitle }));
        p.appendChild(h('p', { class: 'muted', text: t.remExplain }));
        var cb = h('input', { type: 'checkbox', id: 'rem-on' });
        cb.checked = !!S.rem.on;
        cb.addEventListener('change', function () { S.rem.on = cb.checked; save(); if (cb.checked) registerBackground(); });
        p.appendChild(h('div', { class: 'toggle' }, h('label', { for: 'rem-on', text: t.remOn }), cb));
        [[0, t.remFirst], [1, t.remSecond]].forEach(function (x) {
          var inp = h('input', { class: 'field time-in', type: 'time', id: 'rem-t' + x[0], dir: 'ltr', 'aria-label': x[1] });
          inp.value = S.rem.t[x[0]];
          inp.addEventListener('change', function () {
            if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(inp.value)) { inp.value = S.rem.t[x[0]]; return; }
            S.rem.t[x[0]] = inp.value; save();
            kvGet('last').then(function (l) { l = l || {}; delete l[x[0]]; kvSet('last', l); });
          });
          p.appendChild(h('div', { class: 'toggle' }, h('label', { for: 'rem-t' + x[0], text: x[1] }), inp));
        });
        if (!notifSupported()) p.appendChild(h('p', { class: 'note', text: isIos() && !isStandalone() ? t.remNeedInstall : t.remNoSupport }));
        else if (Notification.permission === 'default') p.appendChild(h('button', { class: 'pbtn', type: 'button', text: t.remAllow, onclick: function () { askPerm(paint); } }));
        else if (Notification.permission === 'denied') p.appendChild(h('p', { class: 'note', text: t.remDenied }));
        else {
          p.appendChild(h('p', { class: 'muted', text: '✓ ' + t.remGranted }));
          p.appendChild(h('button', { class: 'pbtn ghost', type: 'button', text: t.remTest, onclick: function () { notify(t.appName, S.name + (S.lang === 'ur' ? '، ' : ', ') + t.remTestBody, 'wird-test'); } }));
        }
        p.appendChild(h('p', { class: 'muted', text: t.remHonest }));
        p.appendChild(h('button', { class: 'pbtn ghost', type: 'button', text: t.remCal, onclick: downloadIcs }));
        p.appendChild(closeBtn(close));
      }
      paint();
    });
  }

  /* ---------------- start ---------------- */
  S = load();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    var hadController = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {   // a new version took over: refresh quietly if nothing is in progress
      if (!hadController || reloaded) { hadController = true; return; }
      if (R || openSheets.length || currentId()) return;
      reloaded = true; location.reload();
    });
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      reg.addEventListener('updatefound', function () {
        var nw = reg.installing;
        if (nw) nw.addEventListener('statechange', function () {
          if (nw.state === 'installed' && navigator.serviceWorker.controller && S && S.lang) toast(L().updated);
        });
      });
    }).catch(function () {});
  }
  route();
  checkReminders(); snapSoon(); if (notifSupported() && Notification.permission === 'granted') registerBackground();
})();
