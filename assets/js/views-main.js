/* شاشات: لوحة التحكم، الطلبة، ملف الطالب */
(function () {
  'use strict';

  var DB = window.DB, UI = window.UI, Charts = window.Charts, Icons = UI.Icons;

  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .trim()
      .toLowerCase();
  }

  function greeting() {
    var h = new Date().getHours();
    if (h < 12) return 'صباح الخير';
    if (h < 17) return 'مساء الخير';
    return 'مساء الخير';
  }

  function scoreKind(v) { return v >= 85 ? '' : v >= 70 ? 'progress--amber' : 'progress--red'; }

  /* ============================ لوحة التحكم ============================ */

  function dashboard() {
    var fees = DB.feesSummary();
    var trend = DB.attendanceTrend(7);
    var todayRate = trend[trend.length - 1] ? trend[trend.length - 1].value : 0;
    var avgAll = Math.round(DB.students.reduce(function (s, x) { return s + x.average; }, 0) / DB.students.length);
    var absentToday = DB.students.filter(function (s) {
      var last = s.attendance[s.attendance.length - 1];
      return last && last.status === 'absent';
    }).length;

    var months = ['يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    var lineData = months.map(function (m, i) {
      return { label: m, value: Math.round(avgAll - 6 + i * 1.6 + (i % 2 ? 1 : -1)) };
    });

    var alerts = [];
    DB.atRisk(2).forEach(function (s) {
      alerts.push({ kind: 'warn', icon: 'alert', title: s.name, text: 'حضور ' + s.attendanceRate + '% في ' + DB.className(s.classId), href: '#/students/' + s.id });
    });
    var lateCount = DB.students.filter(function (s) { return s.fees.status === 'late'; }).length;
    alerts.push({ kind: 'danger', icon: 'wallet', title: lateCount + ' طالب', text: 'رسوم متأخرة محتاجة متابعة', href: '#/fees' });
    alerts.push({ kind: 'info', icon: 'calendar', title: 'جدول الأسبوع', text: '٧ حصص يومياً، من الأحد للخميس', href: '#/classes' });

    var top = DB.topStudents(5);

    return '' +
      '<section class="hero">' +
        '<div>' +
          '<div class="hero__eyebrow">' + UI.dateLabel(new Date()) + '</div>' +
          '<h2 class="hero__title">' + greeting() + '، أ. أحمد</h2>' +
          '<p class="hero__sub">دي نظرة سريعة على مدارسك النهاردة: الحضور، التحصيل، والتنبيهات اللي محتاجة متابعة.</p>' +
        '</div>' +
        '<div class="hero__stats">' +
          '<div class="hero__stat"><b>' + todayRate + '%</b><span>حضور اليوم</span></div>' +
          '<div class="hero__stat"><b>' + fees.rate + '%</b><span>تحصيل الرسوم</span></div>' +
          '<div class="hero__stat"><b>' + avgAll + '</b><span>متوسط الدرجات</span></div>' +
        '</div>' +
      '</section>' +

      '<section class="kpis">' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon">' + Icons.users + '</span><span class="kpi__label">الطلبة</span></div>' +
          '<div class="kpi__value num">' + DB.students.length + ' <small>طالب</small></div>' +
          '<div class="kpi__foot">في ' + DB.classes.length + ' فصول و' + DB.schools.length + ' مدارس' + Charts.spark([52, 54, 55, 57, 58, 59, 60]) + '</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon kpi__icon--blue">' + Icons.teacher + '</span><span class="kpi__label">المدرسون</span></div>' +
          '<div class="kpi__value num">' + DB.teachers.length + ' <small>مدرس</small></div>' +
          '<div class="kpi__foot">متوسط الخبرة ٦ سنوات' + Charts.spark([10, 10, 11, 11, 12, 12, 12]) + '</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon">' + Icons.check + '</span><span class="kpi__label">حضور اليوم</span></div>' +
          '<div class="kpi__value num">' + todayRate + '% <small>من الطلبة</small></div>' +
          '<div class="kpi__foot"><span class="delta delta--up">' + Icons.arrowUp + ' ١٫٨٪</span> عن أمس' + Charts.spark(trend.map(function (t) { return t.value; })) + '</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon kpi__icon--amber">' + Icons.wallet + '</span><span class="kpi__label">المتأخرات</span></div>' +
          '<div class="kpi__value num">' + UI.num(fees.remaining) + ' <small>ج.م</small></div>' +
          '<div class="kpi__foot"><span class="delta delta--down">' + Icons.arrowDown + ' ٣٪</span> من إجمالي المستحق' + Charts.spark([70, 68, 66, 63, 60, 58, 56], 'var(--amber)') + '</div></article>' +
      '</section>' +

      '<section class="grid grid--2">' +
        '<article class="card">' +
          '<div class="card__head"><div><div class="card__title">الحضور آخر ٧ أيام دراسية</div><div class="card__sub">نسبة الطلبة الحاضرين من إجمالي المدرسة</div></div>' +
            '<div class="card__actions"><span class="badge badge--ok">' + DB.students.length + ' طالب</span></div></div>' +
          Charts.barChart({ data: trend, max: 100, height: 210, showValues: true }) +
        '</article>' +
        '<article class="card">' +
          '<div class="card__head"><div><div class="card__title">تحصيل الرسوم</div><div class="card__sub">إجمالي المستحق ' + UI.money(fees.total) + '</div></div></div>' +
          Charts.donut({
            segments: [
              { label: 'مدفوع', value: fees.paid, color: 'var(--brand-2)' },
              { label: 'متأخر', value: fees.remaining, color: 'var(--amber)' }
            ],
            centerLabel: fees.rate + '%', centerSub: 'نسبة التحصيل', size: 186, thickness: 20
          }) +
          '<div class="legend">' +
            '<div class="legend__row"><span class="legend__dot" style="background:var(--brand-2)"></span><span class="legend__label">مدفوع</span><span class="legend__val num">' + UI.money(fees.paid) + '</span></div>' +
            '<div class="legend__row"><span class="legend__dot" style="background:var(--amber)"></span><span class="legend__label">متأخر</span><span class="legend__val num">' + UI.money(fees.remaining) + '</span></div>' +
          '</div>' +
        '</article>' +
      '</section>' +

      '<section class="grid grid--sidebar mt">' +
        '<article class="card">' +
          '<div class="card__head"><div><div class="card__title">متوسط الدرجات</div><div class="card__sub">متوسط عام لكل المدارس خلال آخر ٦ شهور</div></div>' +
            '<div class="card__actions"><span class="badge badge--info">' + avgAll + ' درجة</span></div></div>' +
          Charts.lineChart({ data: lineData, height: 200 }) +
        '</article>' +
        '<article class="card">' +
          '<div class="card__head"><div class="card__title">محتاج متابعة</div><div class="card__actions"><a class="btn btn--ghost btn--sm" href="#/reports">التقارير</a></div></div>' +
          '<div class="stack">' + alerts.map(function (a) {
            return '<a class="flex" href="' + a.href + '" style="padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);gap:11px">' +
              '<span class="kpi__icon kpi__icon--' + (a.kind === 'danger' ? 'red' : a.kind === 'warn' ? 'amber' : 'blue') + '">' + Icons[a.icon] + '</span>' +
              '<div style="min-width:0"><div style="font-size:12.5px;font-weight:700">' + UI.esc(a.title) + '</div><div class="tiny muted">' + UI.esc(a.text) + '</div></div>' +
              '<span style="margin-right:auto;color:var(--muted)">' + Icons.left + '</span></a>';
          }).join('') + '</div>' +
        '</article>' +
      '</section>' +

      '<section class="card mt card--flush">' +
        '<div class="card__head" style="padding:18px 20px 0;margin-bottom:12px"><div><div class="card__title">أعلى الطلبة</div><div class="card__sub">حسب المتوسط العام</div></div>' +
          '<div class="card__actions"><a class="btn btn--ghost btn--sm" href="#/students">كل الطلبة ' + Icons.left + '</a></div></div>' +
        '<div class="table-wrap"><table class="table cards-mobile"><thead><tr><th>الطالب</th><th>المدرسة</th><th>الفصل</th><th>الحضور</th><th>المتوسط</th><th>الرسوم</th></tr></thead><tbody>' +
          top.map(function (s) {
            return '<tr data-href="#/students/' + s.id + '">' +
              '<td><div class="cell-user">' + UI.avatar(s.name, s.gender === 'f' ? 'avatar--f' : '') + '<div><div class="cell-user__name">' + UI.esc(s.name) + '</div><div class="cell-user__meta num">' + s.code + '</div></div></div></td>' +
              '<td class="nowrap hide-sm">' + UI.esc(DB.schoolById[s.schoolId].branch) + '</td>' +
              '<td class="nowrap hide-sm">' + UI.esc(DB.className(s.classId)) + '</td>' +
              '<td><div class="mini-bar">' + UI.progress(s.attendanceRate) + '<span class="tiny num">' + s.attendanceRate + '%</span></div></td>' +
              '<td class="num" style="font-weight:800">' + s.average + '</td>' +
              '<td>' + UI.feeBadge(s.fees.status) + '</td>' +
            '</tr>';
          }).join('') + '</tbody></table></div>' +
      '</section>';
  }

  /* ============================ الطلبة ============================ */

  function students() {
    var state = window.App.state;
    var classOpts = '<option value="all">كل الفصول</option>' + DB.classes.map(function (c) {
      return '<option value="' + c.id + '">' + UI.esc(c.gradeShort + ' (' + c.section + ') - ' + DB.schoolById[c.schoolId].branch) + '</option>';
    }).join('');

    var rows = DB.students.map(function (s) {
      return '<tr data-href="#/students/' + s.id + '" data-name="' + UI.esc(s.name) + '" data-code="' + s.code + '" data-school="' + s.schoolId + '" data-class="' + s.classId + '" data-fee="' + s.fees.status + '">' +
        '<td><div class="cell-user">' + UI.avatar(s.name, s.gender === 'f' ? 'avatar--f' : '') + '<div><div class="cell-user__name">' + UI.esc(s.name) + '</div><div class="cell-user__meta num">' + s.code + '</div></div></div></td>' +
        '<td class="nowrap muted hide-sm">' + UI.esc(DB.schoolById[s.schoolId].branch) + '</td>' +
        '<td class="nowrap hide-sm">' + UI.esc(DB.className(s.classId)) + '</td>' +
        '<td><div class="mini-bar">' + UI.progress(s.attendanceRate, s.attendanceRate < 90 ? 'amber' : '') + '<span class="tiny num">' + s.attendanceRate + '%</span></div></td>' +
        '<td class="num" style="font-weight:700">' + s.average + '</td>' +
        '<td>' + UI.feeBadge(s.fees.status) + '</td>' +
        '<td class="chev">' + Icons.left + '</td>' +
      '</tr>';
    }).join('');

    return '' +
      '<div class="page-head"><div><h1 class="page-head__title">الطلبة</h1>' +
        '<div class="page-head__sub">' + DB.students.length + ' طالب وطالبة في ' + DB.classes.length + ' فصول</div></div>' +
        '<div class="page-head__actions"><button class="btn btn--ghost" data-action="export">' + Icons.download + ' تصدير</button>' +
        '<button class="btn btn--primary" data-action="export">+ إضافة طالب</button></div></div>' +

      '<div class="toolbar">' +
        '<label class="search"><span class="search__icon">' + Icons.search + '</span>' +
          '<input class="search__input" id="st-q" data-table-filter type="search" placeholder="ابحث بالاسم أو الكود..." value="' + UI.esc(state.q) + '"></label>' +
        '<select class="select" id="st-school" data-table-filter aria-label="المدرسة">' + window.App.schoolOptions(state.school) + '</select>' +
        '<select class="select" id="st-class" data-table-filter aria-label="الفصل">' + classOpts + '</select>' +
        '<select class="select" id="st-fee" data-table-filter aria-label="حالة الرسوم">' +
          '<option value="all">كل حالات الرسوم</option><option value="paid">مدفوع</option><option value="partial">سداد جزئي</option><option value="late">متأخر</option></select>' +
        '<span class="toolbar__count" id="st-count">' + DB.students.length + ' طالب</span>' +
      '</div>' +

      '<div class="card card--flush"><div class="table-wrap"><table class="table cards-mobile">' +
        '<thead><tr><th>الطالب</th><th class="hide-sm">المدرسة</th><th class="hide-sm">الفصل</th><th>الحضور</th><th>المتوسط</th><th>الرسوم</th><th></th></tr></thead>' +
        '<tbody id="st-body">' + rows + '</tbody></table></div>' +
        '<div class="empty" id="st-empty" hidden><b>مفيش نتائج</b>جرّب تغيّر البحث أو الفلاتر.</div></div>';
  }

  function applyFilter() {
    var q = norm(document.getElementById('st-q') ? document.getElementById('st-q').value : '');
    var school = document.getElementById('st-school') ? document.getElementById('st-school').value : 'all';
    var cls = document.getElementById('st-class') ? document.getElementById('st-class').value : 'all';
    var fee = document.getElementById('st-fee') ? document.getElementById('st-fee').value : 'all';
    var rows = document.querySelectorAll('#st-body tr');
    var shown = 0;
    rows.forEach(function (r) {
      var ok = true;
      if (q && norm(r.dataset.name).indexOf(q) === -1 && norm(r.dataset.code).indexOf(q) === -1) ok = false;
      if (school !== 'all' && r.dataset.school !== school) ok = false;
      if (cls !== 'all' && r.dataset.class !== cls) ok = false;
      if (fee !== 'all' && r.dataset.fee !== fee) ok = false;
      r.hidden = !ok;
      if (ok) shown++;
    });
    var count = document.getElementById('st-count');
    if (count) count.textContent = shown + ' طالب';
    var empty = document.getElementById('st-empty');
    if (empty) empty.hidden = shown > 0;
  }

  /* ============================ ملف الطالب ============================ */

  function studentProfile(state, params) {
    var s = DB.byId[params[0]];
    if (!s) return '<div class="empty"><b>الطالب غير موجود</b>ارجع لقائمة الطلبة.</div>';
    var cls = DB.classById[s.classId];
    var school = DB.schoolById[s.schoolId];
    var fees = s.fees;
    var last28 = s.attendance.slice(-28);

    var dayNames = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
    var calHtml = '<div class="cal">' + dayNames.map(function (d) { return '<div class="cal__head">' + d + '</div>'; }).join('') +
      last28.map(function (a) {
        var d = new Date(a.date + 'T00:00:00');
        var cls2 = a.status === 'present' ? 'cal__day--present' : a.status === 'late' ? 'cal__day--late' : 'cal__day--absent';
        return '<div class="cal__day ' + cls2 + '" title="' + a.date + '">' + d.getDate() + '</div>';
      }).join('') + '</div>';

    var invoices = [
      { label: 'مصروفات دراسية - الفصل الأول', amount: 2500, paid: Math.min(fees.paid, 2500) },
      { label: 'كتب وأنشطة', amount: 1050, paid: Math.max(0, Math.min(fees.paid - 2500, 1050)) },
      { label: 'تأمين وخدمات', amount: 300, paid: Math.max(0, fees.paid - 3550) }
    ];

    return '' +
      '<a class="backlink" href="#/students">' + Icons.left + ' رجوع لقائمة الطلبة</a>' +
      '<section class="profile-head">' +
        UI.avatar(s.name, 'avatar--lg' + (s.gender === 'f' ? ' avatar--f' : '')) +
        '<div class="profile-head__main"><h2>' + UI.esc(s.name) + '</h2>' +
          '<div class="profile-head__meta">' +
            '<span class="badge">' + Icons.school + ' ' + UI.esc(school.branch) + '</span>' +
            '<span class="badge">' + UI.esc(cls.gradeShort + ' (' + cls.section + ')') + '</span>' +
            '<span class="badge badge--info">' + UI.esc(cls.track) + '</span>' +
            '<span class="badge num">' + s.code + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="profile-head__actions">' +
          '<button class="btn btn--ghost" data-action="print">' + Icons.print + ' طباعة الملف</button>' +
          '<button class="btn btn--primary" data-action="export">' + Icons.download + ' تصدير PDF</button>' +
        '</div>' +
      '</section>' +

      '<section class="grid grid--3 mt">' +
        '<article class="card"><div class="card__head"><div class="card__title">الحضور</div><div class="card__actions">' + UI.badge(s.attendanceRate + '%', s.attendanceRate >= 90 ? 'ok' : 'warn', true) + '</div></div>' +
          '<div class="flex" style="gap:18px">' + Charts.ring(s.attendanceRate, 104, 10, s.attendanceRate >= 90 ? 'var(--brand)' : 'var(--amber)') +
          '<div class="stack" style="gap:6px;flex:1">' +
            '<div class="between small"><span class="muted">حضور</span><b class="num">' + s.present + ' يوم</b></div>' +
            '<div class="between small"><span class="muted">تأخير</span><b class="num">' + s.late + ' يوم</b></div>' +
            '<div class="between small"><span class="muted">غياب</span><b class="num">' + s.absent + ' يوم</b></div>' +
          '</div></div></article>' +

        '<article class="card"><div class="card__head"><div class="card__title">المتوسط العام</div><div class="card__actions">' + UI.badge(s.average >= 85 ? 'ممتاز' : s.average >= 70 ? 'جيد' : 'يحتاج دعم', s.average >= 85 ? 'ok' : s.average >= 70 ? 'warn' : 'danger') + '</div></div>' +
          '<div class="kpi__value num" style="font-size:34px">' + s.average + ' <small>من ١٠٠</small></div>' +
          '<div class="small muted" style="margin:4px 0 12px">' + s.grades.length + ' مادة دراسية</div>' +
          s.grades.slice(0, 3).map(function (g) {
            return '<div class="subject-row"><span class="subject-row__name">' + UI.esc(DB.SUBJECTS[g.key].short) + '</span>' + UI.progress(g.score, scoreKind(g.score) ? scoreKind(g.score).replace('progress--', '') : '') + '<span class="subject-row__score num">' + g.score + '</span></div>';
          }).join('') + '</article>' +

        '<article class="card"><div class="card__head"><div class="card__title">الرسوم</div><div class="card__actions">' + UI.feeBadge(fees.status) + '</div></div>' +
          '<div class="kpi__value num" style="font-size:28px">' + UI.num(fees.remaining) + ' <small>ج.م متبقي</small></div>' +
          '<div class="small muted" style="margin:4px 0 12px">من إجمالي ' + UI.money(fees.total) + '</div>' +
          UI.progress((fees.paid / fees.total) * 100, fees.status === 'late' ? 'amber' : '') +
          '<div class="between tiny muted" style="margin-top:8px"><span>مدفوع ' + UI.money(fees.paid) + '</span><span>استحقاق ' + UI.shortDate(fees.due) + '</span></div>' +
        '</article>' +
      '</section>' +

      '<section class="grid grid--sidebar mt">' +
        '<article class="card"><div class="card__head"><div><div class="card__title">الدرجات حسب المادة</div><div class="card__sub">الفصل الدراسي الأول</div></div>' +
          '<div class="card__actions">' + UI.badge('أعلى ' + Math.max.apply(null, s.grades.map(function (g) { return g.score; })), 'ok') + '</div></div>' +
          s.grades.map(function (g) {
            return '<div class="subject-row"><span class="subject-row__name" title="' + UI.esc(g.name) + '">' + UI.esc(g.name) + '</span>' +
              UI.progress(g.score, scoreKind(g.score) ? scoreKind(g.score).replace('progress--', '') : '') +
              '<span class="subject-row__score num">' + g.score + '</span></div>';
          }).join('') +
        '</article>' +

        '<div class="stack">' +
          '<article class="card"><div class="card__head"><div><div class="card__title">سجل الحضور</div><div class="card__sub">آخر ٢٨ يوم دراسي</div></div></div>' +
            calHtml +
            '<div class="flex tiny muted" style="margin-top:12px;gap:14px"><span class="flex" style="gap:5px"><span class="legend__dot" style="background:var(--brand-2)"></span>حضور</span>' +
            '<span class="flex" style="gap:5px"><span class="legend__dot" style="background:var(--amber)"></span>تأخير</span>' +
            '<span class="flex" style="gap:5px"><span class="legend__dot" style="background:var(--red)"></span>غياب</span></div>' +
          '</article>' +
          '<article class="card"><div class="card__head"><div class="card__title">بيانات أساسية</div></div>' +
            '<dl class="dl"><div><dt>تاريخ الميلاد</dt><dd class="num">' + s.birth + '</dd></div>' +
            '<div><dt>ولي الأمر</dt><dd>' + UI.esc(s.guardian) + '</dd></div>' +
            '<div><dt>الهاتف</dt><dd class="num" dir="ltr" style="text-align:right">' + s.phone + '</dd></div>' +
            '<div><dt>العنوان</dt><dd>' + UI.esc(s.address) + '</dd></div></dl>' +
          '</article>' +
        '</div>' +
      '</section>' +

      '<section class="card mt card--flush">' +
        '<div class="card__head" style="padding:18px 20px 0;margin-bottom:12px"><div><div class="card__title">الرسوم والمدفوعات</div><div class="card__sub">' + UI.money(fees.paid) + ' مدفوع من ' + UI.money(fees.total) + '</div></div>' +
        '<div class="card__actions">' + UI.feeBadge(fees.status) + '</div></div>' +
        '<div class="table-wrap"><table class="table cards-mobile"><thead><tr><th>البيان</th><th>المبلغ</th><th>المدفوع</th><th>المتبقي</th><th>الحالة</th><th>تاريخ الاستحقاق</th></tr></thead><tbody>' +
          invoices.map(function (inv) {
            var rem = inv.amount - inv.paid;
            var st = rem <= 0 ? 'paid' : inv.paid > 0 ? 'partial' : 'late';
            return '<tr><td style="font-weight:600">' + inv.label + '</td><td class="num">' + UI.money(inv.amount) + '</td>' +
              '<td class="num">' + UI.money(inv.paid) + '</td><td class="num">' + UI.money(rem) + '</td>' +
              '<td>' + UI.feeBadge(st) + '</td><td class="num muted">' + UI.shortDate(fees.due) + '</td></tr>';
          }).join('') + '</tbody></table></div>' +
      '</section>';
  }

  Object.assign(window.Views, {
    dashboard: dashboard,
    students: students,
    student: studentProfile,
    applyFilter: applyFilter
  });
})();
