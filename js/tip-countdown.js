// Daily tip (US-004, BR-2) and next-club-meeting countdown (US-005, BR-1). Vanilla JS.
// Contract: window.TipCountdown.init(tipRoot, countdownRoot, DATA)
//   DATA.tips   = [{id, body, field_id}]   DATA.fields = [{id, label}]
//   DATA.events = [{id, title, starts_at (ISO with Israel offset), type}]
// Every "now" is read from `new Date()` on each tick, so the page (and tests that stub Date)
// always reflect the current instant. All calendar maths is done in Asia/Jerusalem.
(function () {
  'use strict';

  var TZ = 'Asia/Jerusalem';
  var DAY_MS = 86400000;
  var WEEKDAY_LETTERS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳']; // Sunday first
  var STARTED_TEXT = 'המפגש התחיל';

  var partsFmt = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  // Israel wall-clock parts of an instant.
  function israelParts(date) {
    var out = {};
    partsFmt.formatToParts(date).forEach(function (p) { out[p.type] = p.value; });
    return { y: Number(out.year), m: Number(out.month), d: Number(out.day), hh: out.hour, mm: out.minute };
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey(p) { return p.y + '-' + pad(p.m) + '-' + pad(p.d); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // ---------- Daily tip ----------

  // 1-based day of the year of the Israeli calendar date (UTC arithmetic, zone-proof).
  function israelDayOfYear(now) {
    var p = israelParts(now);
    return Math.round((Date.UTC(p.y, p.m - 1, p.d) - Date.UTC(p.y, 0, 1)) / DAY_MS) + 1;
  }

  function tipForDate(tips, now) {
    if (!tips || !tips.length) return null;
    return tips[israelDayOfYear(now) % tips.length];
  }

  function fieldLabel(fields, id) {
    for (var i = 0; i < (fields || []).length; i++) {
      if (fields[i].id === id) return fields[i].label;
    }
    return id || '';
  }

  function renderTip(root, data, now) {
    root.textContent = '';
    var tip = tipForDate(data.tips, now);
    if (!tip) {
      root.appendChild(el('p', 'placeholder', 'אין טיפ להיום'));
      return;
    }
    var fig = el('figure', 'tc-tip');
    fig.setAttribute('data-tip-id', tip.id);
    fig.appendChild(el('blockquote', 'tc-tip-body', tip.body));
    var cap = el('figcaption', 'tc-tip-meta');
    cap.appendChild(el('span', 'tc-tip-label', 'תחום: '));
    cap.appendChild(el('span', 'chip tc-field', fieldLabel(data.fields, tip.field_id)));
    fig.appendChild(cap);
    root.appendChild(fig);
  }

  // ---------- Countdown ----------

  function clubMeetings(events) {
    return (events || [])
      .filter(function (ev) { return ev && ev.type === 'club_meeting'; })
      .map(function (ev) { return { ev: ev, t: new Date(ev.starts_at).getTime() }; })
      .filter(function (m) { return !isNaN(m.t); })
      .sort(function (a, b) { return a.t - b.t; });
  }

  // State for this instant:
  //  - 'started': a club meeting began earlier on the current Israeli day, or no future one is left
  //    (shows "המפגש התחיל" until Israeli midnight, then the next meeting takes over);
  //  - 'upcoming': counting down to the earliest club meeting still in the future;
  //  - 'none': there are no club meetings at all.
  function countdownState(meetings, now) {
    var nowMs = now.getTime();
    var today = dayKey(israelParts(now));
    var lastPast = null;
    var next = null;
    for (var i = 0; i < meetings.length; i++) {
      if (meetings[i].t <= nowMs) lastPast = meetings[i];
      else { next = meetings[i]; break; }
    }
    if (lastPast && (!next || dayKey(israelParts(new Date(lastPast.t))) === today)) {
      return { kind: 'started', meeting: lastPast };
    }
    if (next) return { kind: 'upcoming', meeting: next, ms: next.t - nowMs };
    return { kind: 'none' };
  }

  // Whole seconds rounded up: at the stubbed/actual start instant a 7-day gap reads 7 / 00 / 00 / 00,
  // and the last second reads 00:00:01 rather than zero before the meeting starts.
  function splitMs(ms) {
    var s = Math.ceil(ms / 1000);
    return {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60
    };
  }

  // "יום ב׳, 07.12, 10:00" in Israel time.
  function formatMeetingDate(t) {
    var p = israelParts(new Date(t));
    var weekday = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
    return 'יום ' + WEEKDAY_LETTERS[weekday] + ', ' + pad(p.d) + '.' + pad(p.m) + ', ' + p.hh + ':' + p.mm;
  }

  // Hebrew counts with the dual / singular forms.
  function heCount(n, one, two, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    return n + ' ' + many;
  }

  // Screen-reader summary: minute resolution only, so it changes at most once a minute.
  function minuteSummary(parts) {
    return 'נותרו ' +
      heCount(parts.days, 'יום אחד', 'יומיים', 'ימים') + ', ' +
      heCount(parts.hours, 'שעה אחת', 'שעתיים', 'שעות') + ' ו־' +
      heCount(parts.minutes, 'דקה אחת', 'שתי דקות', 'דקות');
  }

  var UNITS = [
    { key: 'days', label: 'ימים' },
    { key: 'hours', label: 'שעות' },
    { key: 'minutes', label: 'דקות' },
    { key: 'seconds', label: 'שניות' }
  ];

  function Countdown(root, data) {
    this.root = root;
    this.meetings = clubMeetings(data.events);
    this.view = null;      // 'started:<id>' | 'upcoming:<id>' | 'none'
    this.nums = null;
    this.summary = null;
  }

  Countdown.prototype.build = function (state) {
    var root = this.root;
    root.textContent = '';
    this.nums = null;
    this.summary = null;

    if (state.kind === 'none') {
      root.appendChild(el('p', 'placeholder', 'אין מפגש מועדון מתוכנן'));
      return;
    }

    var ev = state.meeting.ev;
    var head = el('div', 'tc-meeting');
    head.appendChild(el('p', 'tc-meeting-title', ev.title));
    var when = el('p', 'tc-meeting-date');
    var time = el('time', null, formatMeetingDate(state.meeting.t));
    time.setAttribute('datetime', ev.starts_at);
    when.appendChild(time);
    head.appendChild(when);

    if (state.kind === 'started') {
      root.appendChild(head);
      var started = el('p', 'tc-started', STARTED_TEXT);
      started.setAttribute('role', 'status');
      root.appendChild(started);
      return;
    }

    root.appendChild(head);
    var grid = el('div', 'tc-grid');
    grid.setAttribute('aria-hidden', 'true'); // ticking digits are visual only
    this.nums = {};
    var self = this;
    UNITS.forEach(function (u) {
      var box = el('div', 'tc-unit');
      var num = el('span', 'tc-num', '0');
      num.setAttribute('data-unit', u.key);
      box.appendChild(num);
      box.appendChild(el('span', 'tc-unit-label', u.label));
      grid.appendChild(box);
      self.nums[u.key] = num;
    });
    root.appendChild(grid);

    this.summary = el('p', 'tc-sr-only');
    this.summary.setAttribute('aria-live', 'polite');
    this.summary.setAttribute('aria-atomic', 'true');
    root.appendChild(this.summary);
  };

  Countdown.prototype.update = function (now) {
    var state = countdownState(this.meetings, now);
    var view = state.kind === 'none' ? 'none' : state.kind + ':' + state.meeting.ev.id;
    if (view !== this.view) {
      this.build(state);
      this.view = view;
    }
    if (state.kind !== 'upcoming') return;

    var parts = splitMs(state.ms);
    var nums = this.nums;
    UNITS.forEach(function (u) {
      var text = u.key === 'days' ? String(parts.days) : pad(parts[u.key]);
      if (nums[u.key].textContent !== text) nums[u.key].textContent = text;
    });
    var summary = minuteSummary(parts);
    if (this.summary.textContent !== summary) this.summary.textContent = summary;
  };

  // ---------- Init ----------

  window.TipCountdown = {
    init: function (tipRoot, countdownRoot, data) {
      data = data || {};
      var now = new Date();
      var tipDay = dayKey(israelParts(now));
      if (tipRoot) renderTip(tipRoot, data, now);

      var countdown = countdownRoot ? new Countdown(countdownRoot, data) : null;
      if (countdown) countdown.update(now);

      setInterval(function () {
        var t = new Date();
        // Page left open past Israeli midnight: switch to the next day's tip.
        var key = dayKey(israelParts(t));
        if (tipRoot && key !== tipDay) {
          tipDay = key;
          renderTip(tipRoot, data, t);
        }
        if (countdown) countdown.update(t);
      }, 1000);
    },
    // Exposed for checks only; the page uses init().
    _tipForDate: tipForDate,
    _israelDayOfYear: israelDayOfYear
  };
})();
