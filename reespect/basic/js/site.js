// ReeSpect Wellness basic mockup: live open/closed status, today's hours, phone menu.
// The page works fully without this file; it only adds the live touches.
(function () {
  'use strict';

  var TIMEZONE = 'America/Denver';
  var OPEN = 10 * 60; // 10:00 AM
  var CLOSE = 16 * 60 + 30; // 4:30 PM
  var OPEN_DAYS = [2, 3, 5, 6]; // Tue, Wed, Fri, Sat
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var WEEKDAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  /** Weekday and minutes past midnight in Centennial, whatever the visitor's own time zone. */
  function nowInStudio() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: TIMEZONE, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
      }).formatToParts(new Date());
      var get = function (type) {
        var part = parts.filter(function (p) { return p.type === type; })[0];
        return part ? part.value : '';
      };
      return { day: WEEKDAY_INDEX[get('weekday')], minutes: Number(get('hour')) * 60 + Number(get('minute')) };
    } catch (err) {
      return null; // very old browser: keep the static hours text
    }
  }

  function isOpenDay(day) { return OPEN_DAYS.indexOf(day) !== -1; }

  function statusFor(now) {
    if (isOpenDay(now.day) && now.minutes >= OPEN && now.minutes < CLOSE) {
      return { open: true, text: 'Open now · until 4:30 PM' };
    }
    if (isOpenDay(now.day) && now.minutes < OPEN) {
      return { open: false, text: 'Closed now · opens today at 10 AM' };
    }
    for (var offset = 1; offset <= 7; offset += 1) {
      var next = (now.day + offset) % 7;
      if (isOpenDay(next)) {
        var when = offset === 1 ? 'tomorrow' : DAY_NAMES[next];
        return { open: false, text: 'Closed now · opens ' + when + ' at 10 AM' };
      }
    }
    return { open: false, text: 'Closed now' };
  }

  function updateHours() {
    var now = nowInStudio();
    if (!now || now.day === undefined) return;
    var status = statusFor(now);
    document.querySelectorAll('[data-status]').forEach(function (el) {
      el.classList.toggle('is-open', status.open);
      var text = el.querySelector('[data-status-text]');
      if (text) text.textContent = status.text;
    });
    document.querySelectorAll('.hours tr[data-day]').forEach(function (row) {
      row.classList.toggle('is-today', Number(row.getAttribute('data-day')) === now.day);
    });
  }

  function initMenu() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 761px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  updateHours();
  window.setInterval(updateHours, 60 * 1000);
  initMenu();
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
