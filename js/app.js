/* LSO 2027, Option B: builds the page from the files in data/. No need to edit. */
(function () {
  'use strict';
  var L = window.LSO, S = L.site, esc = L.esc;

  function slot(name) { return document.querySelector('[data-slot="' + name + '"]'); }
  function fill(name, html) { var el = slot(name); if (el) el.innerHTML = html; return el; }
  function lower(s) { return String(s || '').toLowerCase(); }
  // Text that may contain links written as [words](https://...)
  function rich(s) {
    return esc(s).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (m, words, url) {
      return '<a href="' + url + '" target="_blank" rel="noopener">' + words + '</a>';
    });
  }
  function toMin(hm) { var m = /^(\d{1,2})[:.](\d{2})/.exec(hm || ''); return m ? (+m[1]) * 60 + (+m[2]) : 9999; }
  function contactLink() {
    var c = S.contact || {};
    return c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '<a href="#organizers">Contact the organizers</a>';
  }
  function breakText() {
    return L.breakDays().map(function (d) { return L.fmtDate(d.date, 'wd') + ' ' + L.fmtDate(d.date, 'dayMonth'); }).join(' and ');
  }
  function regLink(extra) {
    var r = L.registration();
    if (r.url) return '<a class="button button--red ' + (extra || '') + '" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.text) + '</a>';
    return '<a class="button button--soft ' + (extra || '') + '" href="#registration">' + esc(r.text) + '</a>';
  }

  /* ---------- Rail and landing ---------- */
  function renderRail() {
    fill('rail-dates', esc(L.dateRange()));
    fill('rail-city', esc(S.city || ''));
    fill('rail-cta', regLink());
    fill('rail-hosts', (S.hosts || []).map(function (h) {
      return '<a href="' + esc(h.url || '#') + '" target="_blank" rel="noopener" title="' + esc(h.name || h.short) + '">' + L.logoHTML(h) + '</a>';
    }).join(''));
  }
  function renderHero() {
    fill('series', esc(S.seriesName || ''));
    fill('event-type', esc(S.eventType || ''));
    var b0 = breakText();
    fill('hero-meta', '<span class="hero__dates">' + esc(L.dateRange()) + '</span>');
    var hosts = S.hosts || [];
    var iimb = hosts.filter(function (h) { return L.affClass(h.short + ' ' + h.name) === 'is-iimb'; })[0];
    var iisc = hosts.filter(function (h) { return L.affClass(h.short + ' ' + h.name) === 'is-iisc'; })[0];
    function cap(name) { return esc(String(name).replace(/,?\s*(Bangalore|Bengaluru)$/i, '')) + '<br>Bangalore'; }
    if (iisc) fill('cap-iisc', cap(iisc.name));
    if (iimb) fill('cap-iimb', cap(iimb.name));
  }
  function renderStatus() {
    var st = L.status(), html = '';
    if (st.phase === 'before') html = st.daysToGo <= 1 ? 'Starts tomorrow.' : 'Starts in <strong>' + st.daysToGo + ' days</strong>.';
    else if (st.phase === 'during') {
      if (st.current && st.current.type !== 'break') html = 'On now: <strong>' + esc(st.current.title) + '</strong>, until ' + esc(L.fmtTime(st.current.end)) + '.';
      else if (st.next) html = 'Next: <strong>' + esc(st.next.title) + '</strong> ' + esc(L.whenText(st.next)) + '.';
    } else if (st.phase === 'after') html = esc(S.shortName || 'The school') + ' has ended. Thank you for taking part.';
    fill('status', html);
  }

  /* ---------- About ---------- */
  var ICONS = {     // small line icons for the About bullet points
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M7.5 4h9v4.5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H5a2.5 2.5 0 0 0 3.2 3.9M16.5 6H19a2.5 2.5 0 0 1-3.2 3.9"/>' +
      '<path d="M12 13v3.5M8.5 20h7M10 16.5h4l.5 3.5h-5z"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="9" cy="8" r="3.2"/><path d="M3.2 19.5c.7-3.4 3-5.2 5.8-5.2s5.1 1.8 5.8 5.2"/>' +
      '<circle cx="16.8" cy="8.8" r="2.6"/><path d="M16.2 14.4c2.5-.2 4.3 1.5 4.8 4.4"/></svg>'
  };
  function renderAbout() {
    fill('summary', esc(S.summary || ''));
    var H = S.highlights || {}, hl = (H.items || []).map(function (x) {
      return typeof x === 'string' ? { text: x, icon: '' } : { text: (x && x.text) || '', icon: (x && x.icon) || '' };
    }).filter(function (x) { return String(x.text).trim(); });
    fill('about', (S.about || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      (hl.length ? (H.intro ? '<p>' + esc(H.intro) + '</p>' : '') + '<ul class="highlights">' + hl.map(function (x) {
        var ic = ICONS[x.icon] ? x.icon : 'dot';
        return '<li><span class="highlights__icon highlights__icon--' + ic + '" aria-hidden="true">' + (ICONS[ic] || '') + '</span>' +
          '<span>' + esc(x.text) + '</span></li>';
      }).join('') + '</ul>' : ''));
    var facts = [
      ['When', esc(L.dateRange())],
      ['Where', (S.hosts || []).map(function (h) { return esc(h.short || h.name); }).join(' and ') + (S.city ? '<small>' + esc(S.city) + '</small>' : '')],
      ['Format', esc(S.format || '')],
      ['Who should attend', (S.audience || []).map(function (a) { return '<span class="facts__line">' + esc(a) + '</span>'; }).join('')]
    ].filter(function (f) { return f[1]; });
    fill('facts', facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join(''));
  }

  /* ---------- Speakers ---------- */
  function renderSpeakers() {
    fill('speakers-intro', L.hasRealSpeakers() ? 'Select a speaker to read more and see their sessions.' : 'Speakers will be announced soon.');
    fill('speakers', L.speakers.map(function (s) {
      var inner = L.avatarHTML(s, 'speaker__photo') +
        '<span class="speaker__name">' + esc(s.name) + '</span>' +
        (s.affiliation ? '<span class="speaker__aff">' + esc(s.affiliation) + '</span>' : '') +
        (s.topic ? '<span class="speaker__topic">' + esc(s.topic) + '</span>' : '');
      if (s.placeholder) return '<li class="speaker is-tba"><div class="speaker__button">' + inner + '</div></li>';
      return '<li class="speaker"><button class="speaker__button" type="button" data-speaker="' + esc(s.id) + '" aria-haspopup="dialog">' + inner + '</button></li>';
    }).join(''));
  }

  /* ---------- Program ---------- */
  function who(s) {
    // Sessions without a speaker show no speaker line
    return s.speakers.length ? L.speakerLine(s.speakers) : '';
  }
  function liveAttrs(s) { return ' data-start-ms="' + s.startMs + '" data-end-ms="' + s.endMs + '"'; }

  function buildWeek(days, today) {
    var cols = ['84px'].concat(days.map(function (d) { return d.isBreak ? '46px' : 'minmax(0, 1fr)'; }));
    var starts = [];
    days.forEach(function (d) { d.sessions.forEach(function (s) { if (starts.indexOf(s.start) < 0) starts.push(s.start); }); });
    starts.sort(function (a, b) { return toMin(a) - toMin(b); });
    var out = ['<div class="week__corner" style="grid-row:1;grid-column:1"></div>'];
    days.forEach(function (d, i) {
      out.push('<div class="week__day' + (d.date === today ? ' is-today' : '') + '" style="grid-row:1;grid-column:' + (i + 2) + '">' +
        (d.isBreak ? '<strong>' + esc(L.fmtDate(d.date, 'day')) + '</strong><span>' + esc(L.fmtDate(d.date, 'wdShort')) + '</span>'
          : '<strong>' + esc(L.fmtDate(d.date, 'wdShort')) + ' ' + esc(L.fmtDate(d.date, 'day')) + '</strong><span>' +
            esc(d.venue || ('Day ' + d.number)) + '</span>') + '</div>');
    });
    starts.forEach(function (st, r) {
      var row = r + 2, counts = {};
      days.forEach(function (d) { d.sessions.forEach(function (s) { if (s.start === st) { var k = L.fmtRange(s); counts[k] = (counts[k] || 0) + 1; } }); });
      var label = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0];
      out.push('<div class="week__time" style="grid-row:' + row + ';grid-column:1">' + esc(label) + '</div>');
      var i = 0;
      while (i < days.length) {
        var d = days[i];
        if (d.isBreak) { i++; continue; }
        var s = d.sessions.filter(function (x) { return x.start === st; })[0];
        if (!s) { out.push('<div class="week__empty" style="grid-row:' + row + ';grid-column:' + (i + 2) + '"></div>'); i++; continue; }
        var range = L.fmtRange(s), rangeHtml = range !== label ? '<span class="week__range">' + esc(range) + '</span>' : '';
        if (s.type === 'break') {
          var j = i + 1;
          while (j < days.length && !days[j].isBreak) {
            var s2 = days[j].sessions.filter(function (x) { return x.start === st; })[0];
            if (s2 && s2.type === 'break' && s2.title === s.title && s2.end === s.end) j++; else break;
          }
          out.push('<div class="week__break" style="grid-row:' + row + ';grid-column:' + (i + 2) + ' / ' + (j + 2) + '">' + esc(s.title) + '</div>');
          i = j;
          continue;
        }
        var w = who(s);
        out.push('<div class="week__cell session--' + esc(s.type) + '"' + liveAttrs(s) + ' style="grid-row:' + row + ';grid-column:' + (i + 2) + '">' +
          rangeHtml + '<span class="week__title">' + esc(s.title) + '</span>' + (w ? '<span class="week__who">' + w + '</span>' : '') + '</div>');
        i++;
      }
    });
    days.forEach(function (d, i) {
      if (d.isBreak) out.push('<div class="week__off" style="grid-row:2 / ' + (starts.length + 2) + ';grid-column:' + (i + 2) + '"><span>' +
        esc(L.fmtDate(d.date, 'wd')) + ': break day</span></div>');
    });
    return '<div class="week" style="grid-template-columns:' + cols.join(' ') + '">' + out.join('') + '</div>';
  }

  function buildDayList(days, today) {
    var pills = days.map(function (d) {
      return '<button class="daypill' + (d.isBreak ? ' is-break' : '') + '" type="button" role="tab" id="pill-' + d.id + '" aria-controls="dv-' + d.id + '" aria-selected="false" tabindex="-1">' +
        '<span>' + esc(L.fmtDate(d.date, 'wdShort')) + '</span><strong>' + esc(L.fmtDate(d.date, 'day')) + '</strong></button>';
    }).join('');
    var views = days.map(function (d) {
      var head = '<div class="dayview__head"><h3>' + esc(L.fmtDate(d.date)) + '</h3><p>' +
        esc(d.isBreak ? 'Break day' : ['Day ' + d.number, d.title, d.venue].filter(Boolean).join('. ')) + '</p></div>';
      var body = d.isBreak ? '<p class="dayview__off">' + esc(d.note || 'No sessions on this day.') + '</p>'
        : '<ol class="slots">' + d.sessions.map(function (s) {
          var w = who(s), showTag = s.typeLabel && lower(s.title).indexOf(lower(s.typeLabel)) === -1;
          return '<li class="session--' + esc(s.type) + '"' + liveAttrs(s) + '><span class="slot__time">' + esc(L.fmtRange(s)) + '</span><div>' +
            '<span class="slot__title">' + esc(s.title) + '</span>' + (w && s.type !== 'break' ? '<span class="slot__who">' + w + '</span>' : '') +
            (s.room || s.details ? '<span class="slot__who">' + esc([s.room, s.details].filter(Boolean).join('. ')) + '</span>' : '') +
            (showTag && s.type !== 'break' ? '<span class="slot__tag">' + esc(s.typeLabel) + '</span>' : '') + '</div></li>';
        }).join('') + '</ol>';
      return '<div class="dayview" role="tabpanel" id="dv-' + d.id + '" aria-labelledby="pill-' + d.id + '" hidden>' + head + body + '</div>';
    }).join('');
    return '<div class="daylist"><div class="daypills" role="tablist" aria-label="Days of the school">' + pills + '</div>' + views + '</div>';
  }

  function renderProgram() {
    var days = L.days, el = slot('program');
    fill('program-intro', esc(L.schedule.timeZoneNote || ''));
    if (!days.length) { el.innerHTML = '<p>The program will be posted here.</p>'; return; }
    var st = L.status(), today = st.phase === 'during' ? st.today : null;
    el.innerHTML = buildWeek(days, today) + buildDayList(days, today);
    var ctl = L.wireTabs(el.querySelector('.daypills'));
    var start = 0;
    days.forEach(function (d, i) { if (d.date === today) start = i; });
    if (!today) { for (var i = 0; i < days.length; i++) { if (!days[i].isBreak) { start = i; break; } } }
    ctl.select(ctl.tabs[start], false);
  }

  /* ---------- Online preparatory courses ---------- */
  function renderPrep() {
    var P = S.prepCourses || {};
    var list = (P.courses || []).filter(function (c) { return String(c || '').trim(); });
    var intro = String(P.intro || '').trim();
    if (!list.length && !intro) {             // nothing to show: hide the section and its menu link
      var sec = document.getElementById('preparatory-courses');
      var a = document.querySelector('.rail__nav a[href="#preparatory-courses"]');
      if (sec) sec.hidden = true;
      if (a) a.parentNode.hidden = true;
      return;
    }
    fill('prep-intro', esc(intro));
    var ol = slot('prep-courses');
    if (!list.length) { if (ol) ol.parentNode.removeChild(ol); return; }   // intro line only
    fill('prep-courses', list.map(function (c, i) {
      var t = String(c).trim(), m = /^hands-on\s*:\s*/i.exec(t);
      return '<li><span class="prep__no">' + (i + 1) + '</span><span class="prep__title">' +
        (m ? '<span class="prep__tag">Hands-on</span>' + esc(t.slice(m[0].length)) : esc(t)) + '</span></li>';
    }).join(''));
  }

  /* ---------- Registration ---------- */
  function renderRegistration() {
    var r = L.registration(), R = r.data || {};
    fill('registration-intro', rich(R.intro || ''));
    var dates = (R.keyDates || []).map(function (k) { return '<li><span>' + esc(k.label) + '</span><span>' + esc(k.date) + '</span></li>'; }).join('');
    var fees = (R.fees || []).map(function (f) { return '<tr><th scope="row">' + esc(f.category) + '</th><td>' + esc(f.amount) + '</td></tr>'; }).join('');
    var inc = (R.includes || []).length ? '<ul class="reg-includes">' + R.includes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '';
    fill('registration',
      (dates ? '<div class="reg-block"><h3>Key dates</h3><ol class="reg-rows">' + dates + '</ol></div>' : '') +
      (fees ? '<div class="reg-block"><h3>Fees</h3><table class="reg-rows"><tbody>' + fees + '</tbody></table>' +
        (R.feeNote ? '<p class="note">' + esc(R.feeNote) + '</p>' : '') + inc + '</div>' : '') +
      '<div class="reg-cta">' + (r.url ? regLink() : '<span class="button is-disabled">' + esc(r.text) + '</span>') +
      '<span>Questions? ' + contactLink() + '</span></div>');
  }

  /* ---------- Venue (same layout as Option A) ---------- */
  function renderVenue() {
    var V = S.venue || {};
    fill('venue-intro', esc(V.intro || ''));
    fill('campuses', (V.campuses || []).map(function (c) {
      return '<article class="campus ' + L.affClass(c.name + ' ' + (c.fullName || '')) + '">' +
        (c.photo ? '<img class="campus__photo" src="' + esc(c.photo) + '" alt="' + esc(c.fullName || c.name) + ' campus" loading="lazy"' +
          (c.photoPosition ? ' style="object-position:' + esc(c.photoPosition) + '"' : '') + '>' : '') +
        '<div class="campus__body"><h3 class="campus__name">' + esc(c.name) + '</h3>' +
        (c.fullName ? '<p class="campus__full">' + esc(c.fullName) + '</p>' : '') +
        (c.address ? '<p class="campus__addr">' + esc(c.address) + '</p>' : '') +
        (c.room ? '<p class="campus__room">' + esc(c.room) + '</p>' : '') +
        (c.mapUrl ? '<p class="campus__map"><a class="button button--line" href="' + esc(c.mapUrl) + '" target="_blank" rel="noopener">Open in Google Maps</a></p>' : '') +
        '</div></article>';
    }).join(''));
    var items = (V.travel || []).map(function (t) { return [t.mode, t.text]; });
    fill('travel', items.length ? '<dl class="travel">' + items.map(function (t) {
      return '<div class="travel__item"><dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd></div>';
    }).join('') + '</dl>' : '');
  }

  /* ---------- Accommodation ---------- */
  function renderAccommodation() {
    var A = S.accommodation || {};
    if (typeof A === 'string') A = { intro: A };
    var opts = (A.options || []).map(function (o) {
      return '<li class="stay"><strong class="stay__name">' + (o.link ? '<a href="' + esc(o.link) + '" target="_blank" rel="noopener">' + esc(o.name) + '</a>' : esc(o.name)) +
        '</strong>' + (o.details ? '<span class="stay__details">' + esc(o.details) + '</span>' : '') + '</li>';
    }).join('');
    fill('accommodation', '<p class="accommodation__intro">' + rich(A.intro || 'To be announced.') + '</p>' + (opts ? '<ul class="stays">' + opts + '</ul>' : ''));
  }

  /* ---------- Organizers: one row per institute ---------- */
  function renderOrganizers() {
    var rows = [], byAff = {};
    (S.organizers || []).forEach(function (o) {
      var key = String(o.affiliation || '').trim();
      if (!byAff[key]) { byAff[key] = []; rows.push(key); }
      byAff[key].push(o);
    });
    rows.sort(function (a, b) { return (a === '') - (b === ''); });   // people without an affiliation last
    fill('organizers', rows.map(function (aff) {
      return '<div class="org-row ' + L.affClass(aff) + '"><h3 class="org-row__inst">' + esc(aff) + '</h3><ul class="org-row__names">' +
        byAff[aff].map(function (o) {
          var name = o.link ? '<a href="' + esc(o.link) + '" target="_blank" rel="noopener">' + esc(o.name) + '</a>' : esc(o.name);
          return '<li class="org ' + L.affClass(o.affiliation) + '">' + L.avatarHTML(o, 'org__photo') +
            '<span class="org__text"><span class="org__name">' + name + '</span>' +
            (o.department ? '<span class="org__dept">' + esc(o.department) + '</span>' : '') +
            '<span class="org__aff">' + esc(o.affiliation || 'Affiliation to be added') + '</span></span></li>';
        }).join('') + '</ul></div>';
    }).join(''));
  }

  /* ---------- Sponsors ---------- */
  function renderSponsors() {
    var SP = S.sponsors || {}, groups = SP.groups || [];
    var html = groups.map(function (g, gi) {
      var tiles = (g.logos || []).map(function (s) {
        var inner = L.logoHTML({ name: s.name, short: s.name, logo: s.logo });
        return '<li>' + (s.url ? '<a class="wall__tile" href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' + esc(s.name) + '">' + inner + '</a>'
          : '<div class="wall__tile">' + inner + '</div>') + '</li>';
      }).join('');
      if (gi === groups.length - 1) for (var i = 0; i < (+SP.openSlots || 0); i++) tiles += '<li><div class="wall__tile wall__tile--open">Your logo here</div></li>';
      var title = groups.length > 1 || (g.name && g.name !== 'Sponsors') ? '<h3 class="sponsor-group__title">' + esc(g.name) + '</h3>' : '';
      return '<div class="sponsor-group">' + title + '<ul class="wall">' + tiles + '</ul></div>';
    }).join('');
    if (SP.invite) html += '<p class="sponsor-invite">' + esc(SP.invite) + ' ' + contactLink() + '</p>';
    fill('sponsors', html);
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var c = S.contact || {};
    var past = (S.pastEditions || []).map(function (p) {
      var label = esc(p.host) + ', ' + esc(p.year);
      return '<li>' + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + label + '</a>' : label) + '</li>';
    }).join('');
    fill('footer',
      '<div><strong>' + esc(S.shortName || '') + '</strong><p>' + esc(L.eventTitle()) + '</p><p>' + esc(L.dateRange()) + (S.city ? ', ' + esc(S.city) : '') + '</p>' +
      '</div>' +
      (past ? '<div><h3>Earlier editions</h3><ul>' + past + '</ul></div>' : '<div></div>') +
      '<div><h3>Contact</h3>' + (c.note ? '<p>' + esc(c.note) + '</p>' : '') +
      (c.email ? '<p><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></p>' : '<p><a href="#organizers">Organizers</a></p>') +
      (c.phone ? '<p>' + esc(c.phone) + '</p>' : '') + '</div>' +
      '<p class="footer__bottom">© ' + esc(S.year || '') + ' ' + esc(S.shortName || '') + ' organizers. Hosted jointly by ' +
      (S.hosts || []).map(function (h) { return esc(h.short || h.name); }).join(' and ') + '.</p>');
  }

  /* ---------- Navigation ---------- */
  function wireNav() {
    var btn = document.querySelector('.rail__menu'), panel = document.getElementById('rail-nav');
    function setOpen(open) {
      panel.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
      document.documentElement.style.overflow = open ? 'hidden' : '';
    }
    btn.addEventListener('click', function () { setOpen(!panel.classList.contains('is-open')); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('is-open')) { setOpen(false); btn.focus(); } });
    if ('IntersectionObserver' in window) {
      var links = {};
      document.querySelectorAll('.rail__nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && links[en.target.id]) Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-active', k === en.target.id); });
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  renderRail();
  renderHero();
  renderAbout();
  renderSpeakers();
  renderProgram();
  renderPrep();
  renderRegistration();
  renderVenue();
  renderAccommodation();
  renderOrganizers();
  renderSponsors();
  renderFooter();
  wireNav();
  L.wireFallbacks(document);
  L.every(1, function () { renderStatus(); L.markLive(document); });
})();
