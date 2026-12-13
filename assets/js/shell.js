/* الهيكل العام: الدخول، القائمة، الشريط العلوي، التوجيه بين الشاشات */
(function () {
  'use strict';

  var DB = window.DB, UI = window.UI, Icons = UI.Icons;
  window.Views = window.Views || {};

  var state = {
    school: 'all',
    q: '',
    classId: 'all',
    fee: 'all',
    role: 'admin',
    theme: 'light',
    authed: false
  };

  var ROUTES = [
    { re: /^#\/login$/, name: 'login', title: 'تسجيل الدخول', crumb: 'مِنهاج' },
    { re: /^#\/dashboard$/, name: 'dashboard', title: 'لوحة التحكم', crumb: 'الرئيسية' },
    { re: /^#\/students$/, name: 'students', title: 'الطلبة', crumb: 'السجلات' },
    { re: /^#\/students\/(.+)$/, name: 'student', title: 'ملف الطالب', crumb: 'الطلبة' },
    { re: /^#\/teachers$/, name: 'teachers', title: 'المدرسون', crumb: 'السجلات' },
    { re: /^#\/teachers\/(.+)$/, name: 'teacher', title: 'ملف المدرس', crumb: 'المدرسون' },
    { re: /^#\/classes$/, name: 'classes', title: 'الفصول والجدول', crumb: 'السجلات' },
    { re: /^#\/fees$/, name: 'fees', title: 'الرسوم', crumb: 'المالية' },
    { re: /^#\/reports$/, name: 'reports', title: 'التقارير', crumb: 'الرئيسية' }
  ];

  var NAV = [
    { label: 'الرئيسية', items: [
      { route: 'dashboard', text: 'لوحة التحكم', icon: 'grid' },
      { route: 'reports', text: 'التقارير', icon: 'chart' }
    ] },
    { label: 'السجلات', items: [
      { route: 'students', text: 'الطلبة', icon: 'users', badge: '60' },
      { route: 'teachers', text: 'المدرسون', icon: 'teacher' },
      { route: 'classes', text: 'الفصول والجدول', icon: 'calendar' },
      { route: 'fees', text: 'الرسوم', icon: 'wallet' }
    ] }
  ];

  function parseHash() {
    var hash = location.hash || '#/dashboard';
    var qIndex = hash.indexOf('?');
    var query = {};
    if (qIndex > -1) {
      hash.slice(qIndex + 1).split('&').forEach(function (kv) {
        var p = kv.split('=');
        if (p[0]) query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
      });
      hash = hash.slice(0, qIndex);
    }
    if (query.q) state.q = query.q;
    if (query.school) state.school = query.school;
    for (var i = 0; i < ROUTES.length; i++) {
      var m = hash.match(ROUTES[i].re);
      if (m) return { route: ROUTES[i], params: m.slice(1), query: query };
    }
    return { route: ROUTES[1], params: [], query: query };
  }

  function schoolOptions(selected, allLabel) {
    return '<option value="all">' + (allLabel || 'كل المدارس') + '</option>' + DB.schools.map(function (s) {
      return '<option value="' + s.id + '"' + (selected === s.id ? ' selected' : '') + '>' + UI.esc(s.branch) + '</option>';
    }).join('');
  }

  function themeIcon() {
    return state.theme === 'dark' ? Icons.sun : Icons.moon;
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    try { localStorage.setItem('minhaj.theme', state.theme); } catch (e) {}
  }

  function renderLogin() {
    var brand = [
      { t: 'كل مدارسك في شاشة واحدة', s: 'حضور، درجات، رسوم، وجداول في مكان واحد بدل ملفات متفرقة.' },
      { t: 'أرقام تتحدّث لوحدها', s: 'لوحة التحكم بتجمّع بيانات الفصول والمدارس أولاً بأول.' },
      { t: 'تقارير جاهزة للاجتماع', s: 'تقارير الحضور والتحصيل والدرجات جاهزة للطباعة أو التصدير.' }
    ];

    var html = '' +
      '<div class="login">' +
        '<section class="login__brand">' +
          '<div class="brandmark">' +
            '<span class="brandmark__logo">' + Icons.book + '</span>' +
            '<div><div class="brandmark__name">مِنهاج</div><div class="brandmark__sub">منصة إدارة مدارس التكنولوجيا التطبيقية</div></div>' +
          '</div>' +
          '<div>' +
            '<h1 class="login__headline">إدارة المدرسة<br>من غير ورق ولا ملفات متفرقة</h1>' +
            '<p class="login__lede">الطلبة والمدرسون والفصول والجدول والرسوم والتقارير، كلها في منصة واحدة سريعة وواضحة.</p>' +
            '<ul class="login__features">' + brand.map(function (f) {
              return '<li><span class="tick">' + Icons.check + '</span><div><b>' + f.t + '</b><span>' + f.s + '</span></div></li>';
            }).join('') + '</ul>' +
          '</div>' +
          '<div class="login__glance">' +
            '<div class="glance"><div class="glance__num">' + DB.schools.length + '</div><div class="glance__label">مدارس</div></div>' +
            '<div class="glance"><div class="glance__num">' + DB.students.length + '</div><div class="glance__label">طالب وطالبة</div></div>' +
            '<div class="glance"><div class="glance__num">' + DB.teachers.length + '</div><div class="glance__label">مدرس</div></div>' +
          '</div>' +
        '</section>' +
        '<section class="login__panel">' +
          '<button class="iconbtn login__theme" data-action="theme" aria-label="تبديل الوضع الليلي">' + themeIcon() + '</button>' +
          '<div class="login__card">' +
            '<h1>أهلاً بيك تاني</h1>' +
            '<p class="muted">ادخل بحسابك للوصول إلى لوحة المدرسة.</p>' +
            '<div class="roles" role="tablist">' +
              '<button role="tab" aria-selected="' + (state.role === 'admin') + '" data-action="role" data-role="admin">' + Icons.shield + ' إدارة المدرسة</button>' +
              '<button role="tab" aria-selected="' + (state.role === 'teacher') + '" data-action="role" data-role="teacher">' + Icons.teacher + ' مدرس</button>' +
            '</div>' +
            '<div class="hint">' + Icons.spark + '<span>نسخة تجريبية: اضغط «دخول تجريبي» على طول، مفيش باسورد حقيقي.</span></div>' +
            '<form id="login-form">' +
              '<div class="field"><label for="lg-email">البريد الإلكتروني</label>' +
                '<div class="input-wrap"><input class="input" id="lg-email" type="email" value="' + (state.role === 'admin' ? 'admin@minhaj.demo' : 'teacher@minhaj.demo') + '" dir="ltr" autocomplete="off">' +
                '<span class="input-wrap__icon">' + Icons.mail + '</span></div></div>' +
              '<div class="field"><label for="lg-pass">كلمة المرور</label>' +
                '<div class="input-wrap"><input class="input" id="lg-pass" type="password" value="demo1234" dir="ltr">' +
                '<span class="input-wrap__icon">' + Icons.shield + '</span></div></div>' +
              '<button class="btn btn--primary btn--block" type="submit">دخول تجريبي ' + Icons.left + '</button>' +
            '</form>' +
            '<p class="login__foot">البيانات المعروضة <b>وهمية بالكامل</b> لأغراض العرض فقط.</p>' +
          '</div>' +
        '</section>' +
      '</div>' +
      '<div class="toast" id="toast" role="status"></div>';

    document.getElementById('app').innerHTML = html;
  }

  function renderShell(route, params) {
    var navHtml = NAV.map(function (group) {
      return '<div class="nav__label">' + group.label + '</div>' + group.items.map(function (item) {
        var active = route.name === item.route || (route.name === 'student' && item.route === 'students') || (route.name === 'teacher' && item.route === 'teachers');
        return '<a class="nav__item' + (active ? ' is-active' : '') + '" href="#/' + item.route + '">' + Icons[item.icon] + '<span>' + item.text + '</span>' + (item.badge ? '<span class="pill">' + item.badge + '</span>' : '') + '</a>';
      }).join('');
    }).join('');

    var view = (window.Views[route.name] || function () { return ''; })(state, params);

    var html = '' +
      '<div class="app">' +
        '<aside class="sidebar" id="sidebar">' +
          '<div class="sidebar__brand">' +
            '<span class="sidebar__logo">' + Icons.book + '</span>' +
            '<div><div class="sidebar__name">مِنهاج</div><div class="sidebar__tag">إدارة المدارس</div></div>' +
          '</div>' +
          '<nav class="nav">' + navHtml + '</nav>' +
          '<div class="sidebar__foot">' +
            '<div class="demo-card"><b>نسخة تجريبية</b>بيانات وهمية للعرض. مفيش أي بيانات حقيقية.</div>' +
            '<div class="userchip">' + UI.avatar('أحمد غريب') +
              '<div class="userchip__meta"><div class="userchip__name">أحمد غريب</div><div class="userchip__role">' + (state.role === 'teacher' ? 'مدرس' : 'إدارة المدرسة') + '</div></div>' +
              '<button class="iconbtn" data-action="logout" aria-label="تسجيل الخروج">' + Icons.logout + '</button>' +
            '</div>' +
          '</div>' +
        '</aside>' +
        '<div class="scrim" id="scrim"></div>' +
        '<div class="main">' +
          '<header class="topbar">' +
            '<button class="iconbtn mobile-only" data-action="menu" aria-label="القائمة">' + Icons.menu + '</button>' +
            '<div class="topbar__title"><div class="topbar__crumb">' + route.crumb + '</div><div class="topbar__h">' + route.title + '</div></div>' +
            '<div class="topbar__actions">' +
              '<label class="search"><span class="search__icon">' + Icons.search + '</span>' +
                '<input class="search__input" id="global-search" type="search" placeholder="ابحث عن طالب..." value="' + UI.esc(state.q) + '">' +
                '<span class="search__kbd">⌘K</span></label>' +
              '<select class="select select--sm" data-filter="school" aria-label="المدرسة">' + schoolOptions(state.school) + '</select>' +
              '<button class="iconbtn" data-action="theme" aria-label="الوضع الليلي">' + themeIcon() + '</button>' +
              '<button class="iconbtn" data-action="bell" aria-label="التنبيهات">' + Icons.bell + '<span class="iconbtn__dot"></span></button>' +
              UI.avatar('أحمد غريب') +
            '</div>' +
          '</header>' +
          '<main class="view" id="view">' + view + '</main>' +
        '</div>' +
      '</div>' +
      '<div class="toast" id="toast" role="status"></div>';

    document.getElementById('app').innerHTML = html;
    labelTables();
  }

  function labelTables() {
    document.querySelectorAll('table.cards-mobile').forEach(function (t) {
      var heads = Array.prototype.map.call(t.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
      t.querySelectorAll('tbody tr').forEach(function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) {
          if (i > 0 && heads[i] && !td.hasAttribute('data-label')) td.setAttribute('data-label', heads[i]);
        });
      });
    });
  }

  function render() {
    var parsed = parseHash();
    if (parsed.route.name === 'login') {
      renderLogin();
      window.scrollTo(0, 0);
      return;
    }
    renderShell(parsed.route, parsed.params);
    window.scrollTo(0, 0);
  }

  function navigate(hash) {
    if (location.hash === hash) { render(); } else { location.hash = hash; }
  }

  function closeDrawer() {
    var sb = document.getElementById('sidebar');
    var sc = document.getElementById('scrim');
    if (sb) sb.classList.remove('is-open');
    if (sc) sc.classList.remove('is-on');
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-action], [data-href], [data-chip]');
      if (!el) return;

      if (el.hasAttribute('data-href')) {
        if (e.target.closest('button, a')) return;
        navigate(el.getAttribute('data-href'));
        return;
      }

      var action = el.getAttribute('data-action');
      if (action === 'theme') {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        render();
        return;
      }
      if (action === 'logout') { state.authed = false; navigate('#/login'); return; }
      if (action === 'menu') {
        document.getElementById('sidebar').classList.add('is-open');
        document.getElementById('scrim').classList.add('is-on');
        return;
      }
      if (action === 'close-drawer') { closeDrawer(); return; }
      if (action === 'bell') { UI.toast('٣ تنبيهات جديدة: غياب متكرر وفواتير متأخرة'); return; }
      if (action === 'export') { UI.toast('التصدير للعرض فقط في النسخة التجريبية'); return; }
      if (action === 'print') { UI.toast('الطباعة متاحة في النسخة الكاملة'); return; }
      if (action === 'role') { state.role = el.getAttribute('data-role'); render(); return; }
    });

    document.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('[data-filter="school"]')) {
        state.school = t.value;
        render();
        return;
      }
      if (t.matches('[data-filter="class"]')) {
        state.classId = t.value;
        if (window.Views.classesRefresh) window.Views.classesRefresh(t.value);
        return;
      }
      if (t.matches('[data-filter="fee"]')) {
        state.fee = t.value;
        if (window.Views.feesRefresh) window.Views.feesRefresh();
        return;
      }
      if (t.matches('[data-table-filter]')) {
        if (window.Views.applyFilter) window.Views.applyFilter();
      }
    });

    document.addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 'global-search') {
        state.q = t.value;
        if (parseHash().route.name !== 'students') {
          navigate('#/students?q=' + encodeURIComponent(t.value));
        } else if (window.Views.applyFilter) {
          window.Views.applyFilter();
        }
        return;
      }
      if (t.matches('[data-table-filter]') && window.Views.applyFilter) window.Views.applyFilter();
    });

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        var s = document.getElementById('global-search');
        if (s) s.focus();
      }
    });

    document.addEventListener('submit', function (e) {
      if (e.target.id === 'login-form') {
        e.preventDefault();
        state.authed = true;
        navigate('#/dashboard');
      }
    });

    document.addEventListener('click', function (e) {
      var sc = e.target.closest('#scrim');
      if (sc) closeDrawer();
    });
  }

  function start() {
    try {
      var saved = localStorage.getItem('minhaj.theme');
      if (saved) state.theme = saved;
    } catch (e) {}
    applyTheme();
    bind();
    window.addEventListener('hashchange', render);
    if (!location.hash) location.hash = '#/dashboard';
    render();
  }

  window.App = { state: state, navigate: navigate, render: render, schoolOptions: schoolOptions };
  document.addEventListener('DOMContentLoaded', start);
})();
