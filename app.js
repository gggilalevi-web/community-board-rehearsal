// Boots each section. Each init is isolated so one broken section never blanks the page.
(function () {
  'use strict';

  function safeInit(name, fn) {
    try {
      fn();
    } catch (err) {
      console.warn('[' + name + '] init failed:', err);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var DATA = window.DATA;
    safeInit('Calendar', function () {
      window.Calendar.init(document.getElementById('calendar-root'), DATA);
    });
    safeInit('Members', function () {
      window.Members.init(document.getElementById('members-root'), DATA);
    });
    safeInit('TipCountdown', function () {
      window.TipCountdown.init(
        document.getElementById('tip-root'),
        document.getElementById('countdown-root'),
        DATA
      );
    });
  });
})();
