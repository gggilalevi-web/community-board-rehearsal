// Calendar section (US-001, US-002). Month grid in Asia/Jerusalem time, RTL, vanilla JS.
// Contract: window.Calendar.init(root, DATA); DATA.events = [{id, title, starts_at, type, location}].
(function () {
  'use strict';

  var TZ = 'Asia/Jerusalem';
  var WEEKDAYS = [
    { short: 'א׳', long: 'ראשון' },
    { short: 'ב׳', long: 'שני' },
    { short: 'ג׳', long: 'שלישי' },
    { short: 'ד׳', long: 'רביעי' },
    { short: 'ה׳', long: 'חמישי' },
    { short: 'ו׳', long: 'שישי' },
    { short: 'ש׳', long: 'שבת' }
  ];
  var TYPE_LABELS = { session: 'סשן', club_meeting: 'מפגש מועדון' };

  var partsFmt = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  // Month names: format a noon-UTC date in UTC so the zone never shifts the day.
  var monthFmt = new Intl.DateTimeFormat('he-IL', { timeZone: 'UTC', month: 'long', year: 'numeric' });
  var monthOnlyFmt = new Intl.DateTimeFormat('he-IL', { timeZone: 'UTC', month: 'long' });

  // Israel wall-clock parts of an instant.
  function israelParts(date) {
    var out = {};
    partsFmt.formatToParts(date).forEach(function (p) { out[p.type] = p.value; });
    return {
      y: Number(out.year), m: Number(out.month), d: Number(out.day),
      hh: out.hour, mm: out.minute
    };
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }
  function utcNoon(y, m, d) { return new Date(Date.UTC(y, m - 1, d, 12)); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function groupEvents(events) {
    var byDay = {};
    (events || []).forEach(function (ev) {
      var when = new Date(ev.starts_at);
      if (isNaN(when.getTime())) return;
      var p = israelParts(when);
      var key = dayKey(p.y, p.m, p.d);
      (byDay[key] = byDay[key] || []).push({ ev: ev, time: p.hh + ':' + p.mm, sort: when.getTime() });
    });
    Object.keys(byDay).forEach(function (k) {
      byDay[k].sort(function (a, b) { return a.sort - b.sort; });
    });
    return byDay;
  }

  function countLabel(n) {
    if (n === 0) return 'אין אירועים';
    if (n === 1) return 'אירוע אחד';
    return n + ' אירועים';
  }

  function init(root, DATA) {
    if (!root) return;
    var byDay = groupEvents(DATA && DATA.events);
    var t = israelParts(new Date());
    var today = { y: t.y, m: t.m, d: t.d };
    var view = { y: today.y, m: today.m };
    var selected = { y: today.y, m: today.m, d: today.d };

    root.innerHTML = '';
    var wrap = el('div', 'cal');

    var nav = el('div', 'cal-nav');
    var prev = el('button', 'cal-nav-btn', '›');
    prev.type = 'button';
    prev.setAttribute('aria-label', 'החודש הקודם');
    var title = el('p', 'cal-month');
    title.setAttribute('aria-live', 'polite');
    title.id = 'cal-month-title';
    var next = el('button', 'cal-nav-btn', '‹');
    next.type = 'button';
    next.setAttribute('aria-label', 'החודש הבא');
    // In RTL the first child sits on the right: "previous" on the right, "next" on the left.
    nav.appendChild(prev);
    nav.appendChild(title);
    nav.appendChild(next);

    var head = el('div', 'cal-weekdays');
    head.setAttribute('aria-hidden', 'true');
    WEEKDAYS.forEach(function (w) {
      var h = el('abbr', 'cal-weekday', w.short);
      h.title = w.long;
      head.appendChild(h);
    });

    var grid = el('div', 'cal-grid');
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-labelledby', 'cal-month-title');

    var details = el('div', 'cal-day');
    details.setAttribute('aria-live', 'polite');

    wrap.appendChild(nav);
    wrap.appendChild(head);
    wrap.appendChild(grid);
    wrap.appendChild(details);
    root.appendChild(wrap);

    function isSame(a, y, m, d) { return a.y === y && a.m === m && a.d === d; }

    function renderGrid() {
      title.textContent = monthFmt.format(utcNoon(view.y, view.m, 1));
      grid.innerHTML = '';
      var firstDow = utcNoon(view.y, view.m, 1).getUTCDay(); // 0 = Sunday
      var daysInMonth = new Date(Date.UTC(view.y, view.m, 0)).getUTCDate();
      var monthName = monthOnlyFmt.format(utcNoon(view.y, view.m, 1));

      for (var i = 0; i < firstDow; i++) grid.appendChild(el('span', 'cal-cell cal-cell--empty'));

      for (var d = 1; d <= daysInMonth; d++) {
        var key = dayKey(view.y, view.m, d);
        var count = (byDay[key] || []).length;
        var btn = el('button', 'cal-cell');
        btn.type = 'button';
        btn.dataset.day = String(d);
        btn.appendChild(el('span', 'cal-num', String(d)));
        var label = d + ' ב' + monthName + ' ' + view.y + ', ' + countLabel(count);
        if (isSame(today, view.y, view.m, d)) {
          btn.classList.add('cal-cell--today');
          btn.setAttribute('aria-current', 'date');
          label = 'היום, ' + label;
        }
        if (count) {
          btn.classList.add('cal-cell--has-events');
          btn.appendChild(el('span', 'cal-dot'));
        }
        var isSel = isSame(selected, view.y, view.m, d);
        if (isSel) btn.classList.add('cal-cell--selected');
        btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        btn.setAttribute('aria-label', label);
        grid.appendChild(btn);
      }
    }

    function renderDay() {
      details.innerHTML = '';
      var key = dayKey(selected.y, selected.m, selected.d);
      var items = byDay[key] || [];
      details.appendChild(el('h3', 'cal-day-title',
        'אירועים ב-' + pad(selected.d) + '.' + pad(selected.m) + '.' + selected.y));
      if (!items.length) {
        details.appendChild(el('p', 'cal-empty', 'אין אירועים ביום זה'));
        return;
      }
      var list = el('ul', 'cal-events');
      items.forEach(function (item) {
        var ev = item.ev;
        var li = el('li', 'cal-event');
        var time = el('time', 'cal-time', item.time);
        time.setAttribute('datetime', ev.starts_at);
        var body = el('div', 'cal-event-body');
        body.appendChild(el('p', 'cal-event-title', ev.title));
        var meta = el('p', 'cal-event-meta');
        if (ev.location) meta.appendChild(el('span', 'cal-location', ev.location));
        if (TYPE_LABELS[ev.type]) {
          meta.appendChild(el('span', 'cal-type cal-type--' + ev.type, TYPE_LABELS[ev.type]));
        }
        body.appendChild(meta);
        li.appendChild(time);
        li.appendChild(body);
        list.appendChild(li);
      });
      details.appendChild(list);
    }

    function shiftMonth(delta) {
      var m = view.m + delta;
      view.y += Math.floor((m - 1) / 12);
      view.m = ((m - 1) % 12 + 12) % 12 + 1;
      renderGrid();
    }

    prev.addEventListener('click', function () { shiftMonth(-1); });
    next.addEventListener('click', function () { shiftMonth(1); });
    // Cells are native buttons, so Enter and Space fire click.
    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('button.cal-cell');
      if (!btn) return;
      selected = { y: view.y, m: view.m, d: Number(btn.dataset.day) };
      renderGrid();
      renderDay();
      var again = grid.querySelector('button[data-day="' + selected.d + '"]');
      if (again) again.focus();
    });

    renderGrid();
    renderDay();
  }

  window.Calendar = { init: init };
})();
