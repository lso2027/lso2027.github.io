/* ==========================================================================
   LSO 2027 website: shared helpers                     (file: js/lso-core.js)
   You should not need to edit this file. Content lives in the data/ folder.
   ========================================================================== */
(function () {
  'use strict';

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var TYPE_LABELS = {
    lecture: 'Lecture', handson: 'Hands-on', talk: 'Talk', panel: 'Panel',
    presentations: 'Presentations', tutorial: 'Tutorial', break: '', other: ''
  };
  var IST_OFFSET_MIN = 330;

  /* ---------- 1. Read the data files, and note any that failed ---------- */
  var problems = [];
  var SITE = window.LSO_SITE;
  if (!SITE || typeof SITE !== 'object') { problems.push('data/site.js'); SITE = {}; }
  var RAW_SPEAKERS = window.LSO_SPEAKERS;
  if (!Array.isArray(RAW_SPEAKERS)) { problems.push('data/speakers.js'); RAW_SPEAKERS = []; }
  var SCHEDULE = window.LSO_SCHEDULE;
  if (!SCHEDULE || typeof SCHEDULE !== 'object') { problems.push('data/schedule.js'); SCHEDULE = {}; }
  SCHEDULE.slots = SCHEDULE.slots || {};
  SCHEDULE.days = Array.isArray(SCHEDULE.days) ? SCHEDULE.days : [];

  function warn(msg) { if (window.console) console.warn('LSO website: ' + msg); }

  /* ---------- 2. Small text and date helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
  function isTBA(name) {
    var n = norm(name);
    return !n || n === 'tba' || n === 'tbd' || n.indexOf('to be announced') === 0;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parseYMD(ymd) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(ymd || '').trim());
    return m ? { y: +m[1], m: +m[2], d: +m[3] } : null;
  }
  function parseHM(hm) {
    var m = /^(\d{1,2})[:.](\d{2})/.exec(String(hm || '').trim());
    return m ? { h: +m[1], m: +m[2] } : null;
  }
  function minutes(hm) { var t = parseHM(hm); return t ? t.h * 60 + t.m : 99999; }
  function weekdayIndex(ymd) {
    var p = parseYMD(ymd);
    return p ? new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay() : 0;
  }
  function fmtDate(ymd, style) {
    var p = parseYMD(ymd);
    if (!p) return String(ymd || '');
    var wd = WEEKDAYS[weekdayIndex(ymd)], mon = MONTHS[p.m - 1];
    switch (style) {
      case 'short':    return wd.slice(0, 3) + ' ' + p.d + ' ' + mon.slice(0, 3); // Mon 12 Apr
      case 'day':      return String(p.d);                                       // 12
      case 'wdShort':  return wd.slice(0, 3);                                    // Mon
      case 'wd':       return wd;                                                // Monday
      case 'monShort': return mon.slice(0, 3);                                   // Apr
      case 'dayMonth': return p.d + ' ' + mon;                                   // 12 April
      case 'medium':   return wd + ', ' + p.d + ' ' + mon;                      // Monday, 12 April
      default:         return wd + ', ' + p.d + ' ' + mon + ' ' + p.y;          // Monday, 12 April 2027
    }
  }
  function dateRange(a, b) {
    var p = parseYMD(a), q = parseYMD(b);
    if (!p) return '';
    if (!q) return p.d + ' ' + MONTHS[p.m - 1] + ' ' + p.y;
    if (p.y === q.y && p.m === q.m) return p.d + '–' + q.d + ' ' + MONTHS[p.m - 1] + ' ' + p.y;
    if (p.y === q.y) return p.d + ' ' + MONTHS[p.m - 1] + ' – ' + q.d + ' ' + MONTHS[q.m - 1] + ' ' + p.y;
    return p.d + ' ' + MONTHS[p.m - 1] + ' ' + p.y + ' – ' + q.d + ' ' + MONTHS[q.m - 1] + ' ' + q.y;
  }
  function fmtTime(hm) {
    var t = parseHM(hm);
    if (!t) return String(hm || '');
    if (String(SCHEDULE.timeFormat || '24h').toLowerCase() === '12h') {
      return (t.h % 12 || 12) + ':' + pad(t.m) + (t.h < 12 ? ' am' : ' pm');
    }
    return pad(t.h) + ':' + pad(t.m);
  }
  function fmtRange(s) {
    if (!s.start) return '';
    return fmtTime(s.start) + (s.end ? '–' + fmtTime(s.end) : '');
  }
  /* A date + time in India (IST, UTC+5:30) as a timestamp */
  function istMs(ymd, hm) {
    var p = parseYMD(ymd), t = parseHM(hm) || { h: 0, m: 0 };
    if (!p) return NaN;
    return Date.UTC(p.y, p.m - 1, p.d, t.h, t.m) - IST_OFFSET_MIN * 60000;
  }
  function todayIST(nowMs) {
    var d = new Date(nowMs + IST_OFFSET_MIN * 60000);
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }

  /* "Now". Add ?preview=2027-04-13T10:15 to the address to see the site as it
     would look at that moment (Indian time). Useful to check the live program. */
  var PREVIEW_MS = (function () {
    var m = /[?&]preview=(\d{4}-\d{2}-\d{2})(?:T(\d{1,2}:\d{2}))?/.exec(window.location.search);
    return m ? istMs(m[1], m[2] || '09:00') : null;
  })();
  var PREVIEW_START = Date.now();
  function now() { return PREVIEW_MS === null ? Date.now() : PREVIEW_MS + (Date.now() - PREVIEW_START); }

  /* ---------- 3. Speakers ---------- */
  var SPEAKERS = RAW_SPEAKERS.filter(function (s) { return s && typeof s === 'object' && !s.hidden; })
    .map(function (s, i) {
      return {
        id: 'speaker-' + (i + 1),
        name: String(s.name || '').trim() || 'To be announced',
        affiliation: s.affiliation || '',
        photo: s.photo || '',
        photoPosition: s.photoPosition || '',
        link: s.link || '',
        topic: s.topic || '',
        bio: s.bio || '',
        placeholder: isTBA(s.name)
      };
    });
  if (String(SITE.speakerOrder || 'as-listed').toLowerCase() === 'first-name') {
    SPEAKERS.sort(function (a, b) {
      if (a.placeholder !== b.placeholder) return a.placeholder ? 1 : -1;   // "To be announced" last
      return a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
    });
  }
  function findSpeaker(name) {
    var n = norm(name);
    if (!n || isTBA(n)) return null;
    for (var i = 0; i < SPEAKERS.length; i++) if (norm(SPEAKERS[i].name) === n) return SPEAKERS[i];
    return null;
  }

  /* ---------- 4. Program: resolve slots into real times ---------- */
  function resolveSession(s, date) {
    var slot = null;
    if (s.slot) {
      slot = SCHEDULE.slots[s.slot];
      if (!slot) warn('the slot "' + s.slot + '" used on ' + date + ' is not in the slot list in data/schedule.js.');
    }
    slot = slot || {};
    var type = String(s.type || slot.type || 'lecture').toLowerCase().replace(/[^a-z]/g, '');
    var people = s.speakers || s.speaker || [];
    if (!Array.isArray(people)) people = [people];
    people = people.map(function (x) { return String(x || '').trim(); }).filter(Boolean);
    var start = s.start || slot.start || '';
    var end = s.end || slot.end || '';
    return {
      date: date,
      slot: s.slot || '',
      start: start,
      end: end,
      startMs: istMs(date, start),
      endMs: istMs(date, end || start),
      title: s.title || slot.title || TYPE_LABELS[type] || 'Session',
      type: type,
      typeLabel: Object.prototype.hasOwnProperty.call(TYPE_LABELS, type) ? TYPE_LABELS[type] : '',
      speakers: people,
      room: s.room || slot.room || '',
      details: s.details || s.note || ''
    };
  }
  var DAYS = SCHEDULE.days.filter(function (d) { return d && typeof d === 'object' && d.date; })
    .map(function (d) {
      var list = d.breakDay ? [] : (Array.isArray(d.sessions) ? d.sessions : [])
        .filter(function (s) { return s && typeof s === 'object'; })
        .map(function (s) { return resolveSession(s, d.date); });
      list.sort(function (a, b) { return minutes(a.start) - minutes(b.start); });
      return {
        date: d.date,
        isBreak: !!d.breakDay,
        venue: d.venue || '',
        title: d.title || '',
        note: d.note || '',
        sessions: list
      };
    })
    .sort(function (a, b) { return istMs(a.date) - istMs(b.date); });
  var teachNo = 0;
  DAYS.forEach(function (d) { d.number = d.isBreak ? 0 : ++teachNo; d.id = 'day-' + d.date; });

  // Warn about schedule names that do not match a speaker card
  DAYS.forEach(function (d) {
    d.sessions.forEach(function (s) {
      s.speakers.forEach(function (n) {
        if (!isTBA(n) && !findSpeaker(n)) warn('"' + n + '" (' + d.date + ' ' + s.start + ') is not in data/speakers.js, so it is shown without a link.');
      });
    });
  });

  function sessionsOf(name) {
    var n = norm(name), out = [];
    DAYS.forEach(function (d) {
      d.sessions.forEach(function (s) {
        if (s.speakers.some(function (x) { return norm(x) === n; })) out.push(s);
      });
    });
    return out;
  }
  function teachingDays() { return DAYS.filter(function (d) { return !d.isBreak && d.sessions.length; }); }
  function firstDate() { return SITE.startDate || (DAYS[0] && DAYS[0].date) || ''; }
  function lastDate() { return SITE.endDate || (DAYS.length && DAYS[DAYS.length - 1].date) || ''; }

  /* before / during / after the school, with the current and next session */
  function status(t) {
    t = t || now();
    var td = teachingDays();
    var startMs = td.length ? td[0].sessions[0].startMs : istMs(firstDate(), '09:00');
    var lastDay = td[td.length - 1];
    var endMs = lastDay ? lastDay.sessions[lastDay.sessions.length - 1].endMs : istMs(lastDate(), '18:00');
    if (isNaN(startMs)) return { phase: 'unknown' };
    if (t < startMs) {
      var days = Math.ceil((istMs(firstDate(), '00:00') - t) / 86400000);
      return { phase: 'before', daysToGo: Math.max(days, 0), startMs: startMs };
    }
    if (t >= endMs) return { phase: 'after' };
    var current = null, next = null, today = todayIST(t), day = null;
    DAYS.forEach(function (d) {
      if (d.date === today) day = d;
      d.sessions.forEach(function (s) {
        if (s.startMs <= t && t < s.endMs) current = s;
        if (!next && s.startMs > t && s.type !== 'break') next = s;   // skip tea and lunch
      });
    });
    return { phase: 'during', today: today, day: day, current: current, next: next };
  }
  /* Highlight sessions that are on now; call again every minute */
  function markLive(root) {
    var t = now();
    (root || document).querySelectorAll('[data-start-ms]').forEach(function (el) {
      var a = +el.getAttribute('data-start-ms'), b = +el.getAttribute('data-end-ms');
      el.classList.toggle('is-live', a <= t && t < b);
      el.classList.toggle('is-past', t >= b);
    });
  }
  function every(minutesN, fn) { fn(); return setInterval(fn, minutesN * 60000); }
  /* "at 11:00" if the session is today, otherwise "Tue 13 Apr at 11:00" */
  function whenText(s) {
    var today = todayIST(now());
    return (s.date === today ? '' : fmtDate(s.date, 'short') + ' ') + 'at ' + fmtTime(s.start);
  }

  /* ---------- 5. People, logos and images ---------- */
  var SILHOUETTE = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
    '<circle cx="32" cy="24" r="11"/><path d="M11 58c1.6-12 10-19.5 21-19.5S51.4 46 53 58z"/></svg>';
  function initials(name) {
    var parts = String(name || '').replace(/^(prof|dr|mr|ms|mrs)\.?\s+/i, '')
      .trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase();
  }
  function avatarHTML(person, cls) {
    cls = cls || 'lso-avatar';
    if (person.photo) {
      return '<img class="' + cls + '" src="' + esc(person.photo) + '" alt="" loading="lazy" decoding="async"' +
        ' data-initials="' + esc(initials(person.name)) + '"' +
        (person.photoPosition ? ' style="object-position:' + esc(person.photoPosition) + '"' : '') + '>';
    }
    if (person.placeholder || isTBA(person.name)) {
      return '<span class="' + cls + ' is-placeholder" aria-hidden="true">' + SILHOUETTE + '</span>';
    }
    return '<span class="' + cls + ' is-initials" aria-hidden="true">' + esc(initials(person.name)) + '</span>';
  }
  /* A logo image that turns into the organisation's name if the file is missing */
  function logoHTML(item, cls, onDark) {
    var src = (onDark && item.logoOnDark) || item.logo;
    var label = item.short || item.name || '';
    if (!src) return '<span class="logo-fallback ' + (cls || '') + '">' + esc(label) + '</span>';
    return '<img class="' + (cls || '') + '" src="' + esc(src) + '" alt="' + esc(item.name || label) + '"' +
      ' data-fallback-text="' + esc(label) + '" decoding="async">';
  }
  function wireFallbacks(root) {
    root = root || document;
    root.querySelectorAll('img[data-initials]').forEach(function (img) {
      var fail = function () {
        var span = document.createElement('span');
        span.className = img.className + ' is-initials';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = img.getAttribute('data-initials');
        img.replaceWith(span);
      };
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
      else img.addEventListener('error', fail, { once: true });
    });
    root.querySelectorAll('img[data-fallback-text]').forEach(function (img) {
      var fail = function () {
        var span = document.createElement('span');
        span.className = 'logo-fallback ' + img.className;
        span.textContent = img.getAttribute('data-fallback-text');
        img.replaceWith(span);
      };
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
      else img.addEventListener('error', fail, { once: true });
    });
  }
  function affClass(aff) {
    var a = norm(aff);
    if (/\biim\b|management/.test(a)) return 'is-iimb';
    if (/iisc|science/.test(a)) return 'is-iisc';
    return 'is-other';
  }
  function speakerLine(names, linkClass) {
    return names.map(function (n) {
      var sp = findSpeaker(n);
      if (!sp) return '<span>' + esc(n) + '</span>';
      return '<button type="button" class="' + (linkClass || 'speaker-link') + '" data-speaker="' + esc(sp.id) + '">' +
        esc(sp.name) + '</button>';
    }).join(', ');
  }

  /* ---------- 6. Registration button ---------- */
  function registration() {
    var r = SITE.registration || {};
    var st = String(r.status || 'soon').toLowerCase();
    var text = (r.buttonText || {})[st] ||
      { soon: 'Registration opens soon', open: 'Apply now', closed: 'Registration closed' }[st] || 'Registration';
    return { status: st, text: text, url: st === 'open' ? (r.url || '') : '', data: r };
  }
  function registrationButton(cls) {
    var r = registration();
    if (r.url) return '<a class="' + cls + '" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.text) + '</a>';
    return '<span class="' + cls + ' is-disabled" aria-disabled="true">' + esc(r.text) + '</span>';
  }

  /* ---------- 7. Speaker pop-up ---------- */
  var dialog = null, lastOpener = null;
  function openSpeaker(idOrName, opener) {
    var sp = null;
    for (var i = 0; i < SPEAKERS.length; i++) if (SPEAKERS[i].id === idOrName) sp = SPEAKERS[i];
    sp = sp || findSpeaker(idOrName);
    if (!sp) return;
    lastOpener = opener || document.activeElement;
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'lso-dialog';
      dialog.setAttribute('aria-labelledby', 'lso-dialog-title');
      document.body.appendChild(dialog);
      dialog.addEventListener('click', function (e) {
        if (e.target === dialog || e.target.closest('[data-close]')) closeDialog();
      });
      dialog.addEventListener('close', function () { if (lastOpener && lastOpener.focus) lastOpener.focus(); });
    }
    var sessions = sessionsOf(sp.name);
    var html = '<div class="lso-dialog__inner">' +
      '<button class="lso-dialog__close" type="button" data-close aria-label="Close">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="lso-dialog__media">' + avatarHTML(sp, 'lso-dialog__photo') + '</div>' +
      '<div class="lso-dialog__body">' +
      '<h2 class="lso-dialog__name" id="lso-dialog-title">' + esc(sp.name) + '</h2>' +
      (sp.affiliation ? '<p class="lso-dialog__aff">' + esc(sp.affiliation) + '</p>' : '') +
      (sp.topic ? '<p class="lso-dialog__topic">' + esc(sp.topic) + '</p>' : '') +
      (sp.bio ? '<p class="lso-dialog__bio">' + esc(sp.bio) + '</p>' : '') +
      (sessions.length ? '<h3 class="lso-dialog__sub">Sessions</h3><ul class="lso-dialog__sessions">' +
        sessions.map(function (s) {
          return '<li><span class="lso-dialog__when">' + esc(fmtDate(s.date, 'short')) + ', ' + esc(fmtRange(s)) + '</span> ' +
            '<span class="lso-dialog__what">' + esc(s.title) + '</span></li>';
        }).join('') + '</ul>' : '') +
      (sp.link ? '<p class="lso-dialog__link"><a href="' + esc(sp.link) + '" target="_blank" rel="noopener">Visit web page</a></p>' : '') +
      '</div></div>';
    dialog.innerHTML = html;
    wireFallbacks(dialog);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    var closeBtn = dialog.querySelector('.lso-dialog__close');
    if (closeBtn) closeBtn.focus();
  }
  function closeDialog() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
  }
  /* Any element with data-speaker="speaker-3" opens that speaker's pop-up */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-speaker]') : null;
    if (el) { e.preventDefault(); openSpeaker(el.getAttribute('data-speaker'), el); }
  });

  /* ---------- 8. Tabs with keyboard support ---------- */
  function wireTabs(tablist, onSelect) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      if (onSelect) onSelect(tab);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, j = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % tabs.length;
        if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
        if (k === 'Home') j = 0;
        if (k === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
    return { select: select, tabs: tabs };
  }

  /* ---------- 9. Show a clear message if a data file has a typo ---------- */
  function reportProblems() {
    if (!problems.length) return;
    var box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#8E0E15;color:#fff;' +
      'padding:14px 18px;border-radius:8px;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25)';
    box.innerHTML = '<strong>The website could not read ' + problems.join(' and ') + '.</strong> ' +
      'A comma, quotation mark or bracket probably went missing in the last edit. Undo that change, or press F12 and ' +
      'open the Console tab to see which line has the problem.';
    document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reportProblems);
  else reportProblems();

  /* ---------- 10. Public helpers for the layout scripts ---------- */
  window.LSO = {
    site: SITE,
    speakers: SPEAKERS,
    days: DAYS,
    schedule: SCHEDULE,
    problems: problems,
    esc: esc,
    isTBA: isTBA,
    fmtDate: fmtDate,
    fmtTime: fmtTime,
    fmtRange: fmtRange,
    dateRange: function () { return dateRange(firstDate(), lastDate()); },
    firstDate: firstDate,
    lastDate: lastDate,
    istMs: istMs,
    now: now,
    status: status,
    teachingDays: teachingDays,
    findSpeaker: findSpeaker,
    sessionsOf: sessionsOf,
    speakerLine: speakerLine,
    avatarHTML: avatarHTML,
    logoHTML: logoHTML,
    wireFallbacks: wireFallbacks,
    affClass: affClass,
    initials: initials,
    registration: registration,
    registrationButton: registrationButton,
    openSpeaker: openSpeaker,
    markLive: markLive,
    every: every,
    whenText: whenText,
    wireTabs: wireTabs,
    eventTitle: function () {
      return [SITE.seriesName, SITE.eventType, SITE.year].filter(Boolean).join(' ');
    },
    breakDays: function () { return DAYS.filter(function (d) { return d.isBreak; }); },
    hasRealSpeakers: function () { return SPEAKERS.some(function (s) { return !s.placeholder; }); }
  };
})();
