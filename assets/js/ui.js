/* أدوات صغيرة مشتركة: أيقونات، تنسيق أرقام، شارات، توست */
(function () {
  'use strict';

  var s = function (d, extra) {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>';
  };

  var Icons = {
    grid: s('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
    users: s('<path d="M16 19v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V19"/><circle cx="9" cy="7" r="3.4"/><path d="M22 19v-1.5a4 4 0 0 0-3-3.8"/><path d="M16.5 4.2a3.4 3.4 0 0 1 0 6.4"/>'),
    teacher: s('<path d="M12 3 2.5 8 12 13l9.5-5L12 3Z"/><path d="M6 10.5V15c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M21.5 8v6"/>'),
    calendar: s('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>'),
    wallet: s('<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H18a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8.5Z"/><path d="M3 9h13"/><circle cx="17" cy="13.5" r="1.2" fill="currentColor" stroke="none"/>'),
    chart: s('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    search: s('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.6-3.6"/>'),
    bell: s('<path d="M18 15.5V11a6 6 0 1 0-12 0v4.5L4.5 18h15L18 15.5Z"/><path d="M9.5 21a2.6 2.6 0 0 0 5 0"/>'),
    moon: s('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>'),
    sun: s('<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>'),
    menu: s('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: s('<path d="m6 6 12 12M18 6 6 18"/>'),
    left: s('<path d="m14 6-6 6 6 6"/>'),
    down: s('<path d="m6 9 6 6 6-6"/>'),
    download: s('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>'),
    print: s('<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'),
    check: s('<path d="m5 12.5 4.5 4.5L19 7"/>'),
    alert: s('<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9.5v4"/><circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none"/>'),
    logout: s('<path d="M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7"/><path d="M17 8.5 20.5 12 17 15.5"/><path d="M10 12h10.5"/>'),
    book: s('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z"/>'),
    school: s('<path d="M3 10.5 12 5l9 5.5"/><path d="M5 10.5V20h14v-9.5"/><path d="M9.5 20v-5h5v5"/>'),
    phone: s('<path d="M6.5 3h3l1.5 4-2 1.5a11 11 0 0 0 5 5L15.5 12l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z"/>'),
    mail: s('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'),
    clock: s('<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>'),
    star: s('<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.9l-5.3 2.8 1.1-5.9L3.5 9.7l5.9-.8L12 3.5Z" fill="currentColor" stroke="none"/>'),
    spark: s('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.5 6.5 2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5"/>'),
    filter: s('<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>'),
    arrowUp: s('<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>', ' width="12" height="12"'),
    arrowDown: s('<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>', ' width="12" height="12"'),
    shield: s('<path d="M12 3 4.5 6v6c0 4.4 3 7.4 7.5 9 4.5-1.6 7.5-4.6 7.5-9V6L12 3Z"/><path d="m9 12 2 2 4-4"/>')
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function num(n) { return Number(n || 0).toLocaleString('en-US'); }
  function money(n) { return num(n) + ' ج.م'; }
  function pct(n) { return Math.round(n) + '%'; }

  function initials(name) {
    var parts = String(name).replace(/^أ\.\s*/, '').trim().split(/\s+/);
    return (parts[0] || '').charAt(0) + (parts[1] ? parts[1].charAt(0) : '');
  }

  function avatar(name, cls) {
    return '<span class="avatar ' + (cls || '') + '">' + esc(initials(name)) + '</span>';
  }

  function badge(text, kind, dot) {
    return '<span class="badge' + (kind ? ' badge--' + kind : '') + '">' + (dot ? '<span class="badge__dot"></span>' : '') + esc(text) + '</span>';
  }

  function feeBadge(status) {
    var map = { paid: ['مدفوع', 'ok'], partial: ['سداد جزئي', 'info'], late: ['متأخر', 'danger'] };
    var v = map[status] || ['غير محدد', ''];
    return badge(v[0], v[1], true);
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('is-on'); }, 2400);
  }

  function progress(value, kind) {
    var v = Math.max(0, Math.min(100, value));
    return '<div class="progress' + (kind ? ' progress--' + kind : '') + '"><div class="progress__bar" style="width:' + v + '%"></div></div>';
  }

  function dateLabel(d) {
    return d.toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  function shortDate(iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' });
  }

  window.UI = {
    Icons: Icons, esc: esc, num: num, money: money, pct: pct,
    initials: initials, avatar: avatar, badge: badge, feeBadge: feeBadge,
    toast: toast, progress: progress, dateLabel: dateLabel, shortDate: shortDate
  };
})();
