/* شاشات: المدرسون، ملف المدرس، الفصول والجدول، الرسوم، التقارير */
(function () {
  'use strict';

  var DB = window.DB, UI = window.UI, Charts = window.Charts, Icons = UI.Icons;

  /* ============================ المدرسون ============================ */

  function teachers() {
    var cards = DB.teachers.map(function (t) {
      var schoolNames = t.schools.map(function (id) { return DB.schoolById[id].branch; }).join(' / ');
      var studentsCount = 0;
      t.classes.forEach(function (cid) { studentsCount += DB.studentsOfClass(cid).length; });
      return '<article class="teacher-card" data-href="#/teachers/' + t.id + '">' +
        '<div class="teacher-card__top">' + UI.avatar(t.name, t.gender === 'f' ? 'avatar--f' : '') +
          '<div style="min-width:0"><div class="teacher-card__name">' + UI.esc(t.name) + '</div>' +
          '<div class="teacher-card__sub">' + UI.esc(DB.SUBJECTS[t.subject].name) + '</div></div>' +
          '<span class="rating" style="margin-right:auto">' + Icons.star + ' ' + t.rating.toFixed(1) + '</span>' +
        '</div>' +
        '<div class="flex" style="gap:6px;flex-wrap:wrap"><span class="badge">' + Icons.school + ' ' + UI.esc(schoolNames) + '</span></div>' +
        '<div class="teacher-card__meta">' +
          '<div><b class="num">' + t.classes.length + '</b>فصول</div>' +
          '<div><b class="num">' + studentsCount + '</b>طالب</div>' +
          '<div><b class="num">' + t.periods + '</b>حصة/أسبوع</div>' +
          '<div style="margin-right:auto;color:var(--brand);font-weight:700;font-size:11.5px;align-self:center">عرض الملف ' + Icons.left + '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    return '' +
      '<div class="page-head"><div><h1 class="page-head__title">المدرسون</h1>' +
        '<div class="page-head__sub">' + DB.teachers.length + ' مدرس ومدرسة على ' + DB.schools.length + ' مدارس</div></div>' +
        '<div class="page-head__actions"><button class="btn btn--ghost" data-action="export">' + Icons.download + ' تصدير</button>' +
        '<button class="btn btn--primary" data-action="export">+ إضافة مدرس</button></div></div>' +
      '<div class="teachers">' + cards + '</div>';
  }

  function teacherProfile(state, params) {
    var t = DB.teacherById[params[0]];
    if (!t) return '<div class="empty"><b>المدرس غير موجود</b>ارجع لقائمة المدرسين.</div>';
    var years = 2026 - t.join;
    var studentsCount = 0, classAtt = 0, classAvg = 0, supportCount = 0, all = [];
    t.classes.forEach(function (cid) {
      var list = DB.studentsOfClass(cid);
      studentsCount += list.length;
      all = all.concat(list);
    });
    if (all.length) {
      classAtt = Math.round(all.reduce(function (a, x) { return a + x.attendanceRate; }, 0) / all.length);
      classAvg = Math.round(all.reduce(function (a, x) { return a + x.average; }, 0) / all.length);
      supportCount = all.filter(function (x) { return x.attendanceRate < 90 || x.average < 65; }).length;
    }
    var clsRows = t.classes.map(function (cid) {
      var list = DB.studentsOfClass(cid);
      var att = list.length ? Math.round(list.reduce(function (s, x) { return s + x.attendanceRate; }, 0) / list.length) : 0;
      var avg = list.length ? Math.round(list.reduce(function (s, x) { return s + x.average; }, 0) / list.length) : 0;
      return '<tr><td style="font-weight:700">' + UI.esc(DB.className(cid)) + '</td><td class="muted nowrap hide-sm">' + UI.esc(DB.schoolById[DB.classById[cid].schoolId].branch) + '</td>' +
        '<td class="num">' + list.length + '</td>' +
        '<td><div class="mini-bar">' + UI.progress(att) + '<span class="tiny num">' + att + '%</span></div></td>' +
        '<td class="num" style="font-weight:700">' + avg + '</td></tr>';
    }).join('');

    return '' +
      '<a class="backlink" href="#/teachers">' + Icons.left + ' رجوع لقائمة المدرسين</a>' +
      '<section class="profile-head">' +
        UI.avatar(t.name, 'avatar--lg' + (t.gender === 'f' ? ' avatar--f' : '')) +
        '<div class="profile-head__main"><h2>' + UI.esc(t.name) + '</h2>' +
          '<div class="profile-head__meta">' +
            '<span class="badge badge--ok">' + UI.esc(DB.SUBJECTS[t.subject].name) + '</span>' +
            t.schools.map(function (id) { return '<span class="badge">' + UI.esc(DB.schoolById[id].branch) + '</span>'; }).join('') +
            '<span class="rating">' + Icons.star + ' ' + t.rating.toFixed(1) + ' من ٥</span>' +
          '</div>' +
        '</div>' +
        '<div class="profile-head__actions"><button class="btn btn--ghost" data-action="print">' + Icons.print + ' طباعة</button>' +
        '<button class="btn btn--primary" data-action="export">' + Icons.download + ' تصدير الملف</button></div>' +
      '</section>' +

      '<section class="grid grid--3 mt">' +
        '<article class="card"><div class="card__head"><div class="card__title">حصص أسبوعية</div></div>' +
          '<div class="kpi__value num">' + t.periods + ' <small>حصة</small></div>' +
          '<div class="small muted" style="margin-top:4px">موزعة على ' + t.classes.length + ' فصول</div></article>' +
        '<article class="card"><div class="card__head"><div class="card__title">الطلبة</div></div>' +
          '<div class="kpi__value num">' + studentsCount + ' <small>طالب</small></div>' +
          '<div class="small muted" style="margin-top:4px">في كل الفصول المسندة إليه</div></article>' +
        '<article class="card"><div class="card__head"><div class="card__title">سنوات الخبرة</div></div>' +
          '<div class="kpi__value num">' + years + ' <small>سنة</small></div>' +
          '<div class="small muted" style="margin-top:4px">انضم في عام ' + t.join + '</div></article>' +
      '</section>' +

      '<section class="card mt"><div class="card__head"><div><div class="card__title">مؤشرات الأداء</div><div class="card__sub">متوسط الفصول المسندة للمدرس</div></div></div>' +
        '<div class="statline">' +
          '<div class="stat"><div class="stat__label">متوسط حضور الفصول</div><div class="stat__value num">' + classAtt + '%</div>' + UI.progress(classAtt) + '</div>' +
          '<div class="stat"><div class="stat__label">متوسط درجات الفصول</div><div class="stat__value num">' + classAvg + ' <small>من ١٠٠</small></div>' + UI.progress(classAvg) + '</div>' +
          '<div class="stat"><div class="stat__label">طلبة يحتاجون دعم</div><div class="stat__value num">' + supportCount + ' <small>طالب</small></div><div class="tiny muted" style="margin-top:6px">حضور أقل من ٩٠٪ أو متوسط أقل من ٦٥</div></div>' +
        '</div>' +
      '</section>' +

      '<section class="grid grid--sidebar mt">' +
        '<article class="card card--flush"><div class="card__head" style="padding:18px 20px 0;margin-bottom:12px"><div class="card__title">الفصول المسندة</div></div>' +
          '<div class="table-wrap"><table class="table cards-mobile"><thead><tr><th>الفصل</th><th>المدرسة</th><th>الطلبة</th><th>الحضور</th><th>المتوسط</th></tr></thead><tbody>' + clsRows + '</tbody></table></div>' +
        '</article>' +
        '<article class="card"><div class="card__head"><div class="card__title">بيانات التواصل</div></div>' +
          '<dl class="dl" style="grid-template-columns:1fr">' +
            '<div><dt>الهاتف</dt><dd class="num" dir="ltr" style="text-align:right">' + t.phone + '</dd></div>' +
            '<div><dt>البريد الإلكتروني</dt><dd dir="ltr" style="text-align:right">' + t.email + '</dd></div>' +
            '<div><dt>المادة الأساسية</dt><dd>' + UI.esc(DB.SUBJECTS[t.subject].name) + '</dd></div>' +
          '</dl>' +
          '<div class="divider"></div>' +
          '<div class="tiny muted">ملاحظة: البريد والهاتف وهميان بالكامل في النسخة التجريبية.</div>' +
        '</article>' +
      '</section>';
  }

  /* ============================ الفصول والجدول ============================ */

  function classesView(state) {
    var schoolId = state.school;
    var list = DB.classes.filter(function (c) { return schoolId === 'all' || c.schoolId === schoolId; });
    if (!list.length) list = DB.classes;
    var selected = DB.classById[state.classSel] || list[0];
    if (selected.schoolId !== (schoolId === 'all' ? selected.schoolId : schoolId)) {
      if (schoolId !== 'all') selected = list[0];
    }
    var days = DB.timetableFor(selected.id);

    var chips = '<div class="chips" style="margin-bottom:14px">' +
      '<button class="chip" data-school-pick="all" aria-pressed="' + (schoolId === 'all') + '">كل المدارس</button>' +
      DB.schools.map(function (s) {
        return '<button class="chip" data-school-pick="' + s.id + '" aria-pressed="' + (schoolId === s.id) + '">' + UI.esc(s.branch) + '</button>';
      }).join('') + '</div>';

    var classCards = list.map(function (c) {
      var st = DB.studentsOfClass(c.id);
      var att = st.length ? Math.round(st.reduce(function (a, x) { return a + x.attendanceRate; }, 0) / st.length) : 0;
      return '<button class="class-card" data-class-pick="' + c.id + '" aria-pressed="' + (selected.id === c.id) + '">' +
        '<div class="class-card__name">' + UI.esc(c.gradeShort + ' (' + c.section + ')') + '</div>' +
        '<div class="class-card__meta">' + UI.esc(DB.schoolById[c.schoolId].branch) + ' · ' + UI.esc(c.track) + '</div>' +
        '<div class="class-card__row">' + Icons.users + '<span class="num">' + st.length + ' طالب</span><span style="margin-right:auto" class="badge badge--ok">' + att + '%</span></div>' +
      '</button>';
    }).join('');

    var head = '<tr><th class="tt__period">الحصة</th>' + days.map(function (d) { return '<th>' + d.day + '</th>'; }).join('') + '</tr>';
    var body = '';
    for (var p = 0; p < 7; p++) {
      body += '<tr><td class="tt__period">' + (p + 1) + '</td>' + days.map(function (d) {
        var slot = d.periods[p];
        if (slot.break) return '<td><div class="tt__slot tt__slot--break">' + slot.label + '</div></td>';
        var tech = ['ict', 'programming', 'networks', 'security', 'major'].indexOf(slot.key) > -1;
        return '<td><div class="tt__slot' + (tech ? ' tt__slot--tech' : '') + '"><b>' + UI.esc(slot.short) + '</b><span>' + UI.esc(slot.teacher.replace('أ. ', '')) + '</span></div></td>';
      }).join('') + '</tr>';
    }

    return '' +
      '<div class="page-head"><div><h1 class="page-head__title">الفصول والجدول</h1>' +
        '<div class="page-head__sub">' + DB.classes.length + ' فصول موزعة على ' + DB.schools.length + ' مدارس</div></div>' +
        '<div class="page-head__actions"><button class="btn btn--ghost" data-action="export">' + Icons.download + ' تصدير الجدول</button>' +
        '<button class="btn btn--primary" data-action="export">+ إضافة حصة</button></div></div>' +
      chips +
      '<div class="class-grid">' + classCards + '</div>' +
      '<section class="card mt">' +
        '<div class="card__head"><div><div class="card__title">جدول ' + UI.esc(DB.className(selected.id)) + '</div>' +
          '<div class="card__sub">' + UI.esc(DB.schoolById[selected.schoolId].branch) + ' · ' + UI.esc(selected.room) + ' · ٧ حصص يومياً</div></div>' +
          '<div class="card__actions"><span class="badge badge--info">' + UI.esc(selected.track) + '</span></div></div>' +
        '<div class="table-wrap"><table class="tt"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
      '</section>';
  }

  /* ============================ الرسوم ============================ */

  function fees() {
    var f = DB.feesSummary();
    var lateCount = DB.students.filter(function (s) { return s.fees.status === 'late'; }).length;
    var partialCount = DB.students.filter(function (s) { return s.fees.status === 'partial'; }).length;
    var paidCount = DB.students.filter(function (s) { return s.fees.status === 'paid'; }).length;

    var schoolBars = DB.schoolStats().map(function (x) {
      return '<div class="fee-school"><div class="fee-school__top"><span class="badge">' + UI.esc(x.school.branch) + '</span>' +
        '<span class="tiny muted">' + UI.money(x.fees.paid) + ' من ' + UI.money(x.fees.total) + '</span><b class="num">' + x.feesRate + '%</b></div>' +
        UI.progress(x.feesRate, x.feesRate < 60 ? 'amber' : '') + '</div>';
    }).join('');

    var rows = DB.students.map(function (s) {
      return '<tr data-fee-row data-school="' + s.schoolId + '" data-status="' + s.fees.status + '" data-href="#/students/' + s.id + '">' +
        '<td><div class="cell-user">' + UI.avatar(s.name, 'avatar--sm' + (s.gender === 'f' ? ' avatar--f' : '')) +
          '<div><div class="cell-user__name">' + UI.esc(s.name) + '</div><div class="cell-user__meta num">' + s.code + '</div></div></div></td>' +
        '<td class="nowrap muted hide-sm">' + UI.esc(DB.className(s.classId)) + '</td>' +
        '<td class="num">' + UI.num(s.fees.total) + '</td>' +
        '<td class="num" style="color:var(--brand);font-weight:700">' + UI.num(s.fees.paid) + '</td>' +
        '<td class="num" style="font-weight:700">' + UI.num(s.fees.remaining) + '</td>' +
        '<td>' + UI.feeBadge(s.fees.status) + '</td>' +
        '<td class="num muted nowrap">' + UI.shortDate(s.fees.due) + '</td>' +
      '</tr>';
    }).join('');

    return '' +
      '<div class="page-head"><div><h1 class="page-head__title">الرسوم</h1>' +
        '<div class="page-head__sub">متابعة المستحق والمدفوع والمتأخر لكل طالب</div></div>' +
        '<div class="page-head__actions"><button class="btn btn--ghost" data-action="export">' + Icons.download + ' كشف حساب</button>' +
        '<button class="btn btn--primary" data-action="export">+ تسجيل دفعة</button></div></div>' +

      '<section class="kpis">' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon kpi__icon--blue">' + Icons.wallet + '</span><span class="kpi__label">إجمالي المستحق</span></div>' +
          '<div class="kpi__value num">' + UI.num(f.total) + ' <small>ج.م</small></div><div class="kpi__foot">' + DB.students.length + ' طالب</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon">' + Icons.check + '</span><span class="kpi__label">المحصّل</span></div>' +
          '<div class="kpi__value num">' + UI.num(f.paid) + ' <small>ج.م</small></div><div class="kpi__foot"><span class="delta delta--up">' + f.rate + '%</span> من الإجمالي</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon kpi__icon--amber">' + Icons.alert + '</span><span class="kpi__label">المتبقي</span></div>' +
          '<div class="kpi__value num">' + UI.num(f.remaining) + ' <small>ج.م</small></div><div class="kpi__foot">' + lateCount + ' طالب متأخر</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon kpi__icon--red">' + Icons.users + '</span><span class="kpi__label">حالة السداد</span></div>' +
          '<div class="kpi__value num">' + paidCount + ' <small>مدفوع بالكامل</small></div><div class="kpi__foot">' + partialCount + ' سداد جزئي · ' + lateCount + ' متأخر</div></article>' +
      '</section>' +

      '<section class="grid grid--sidebar">' +
        '<article class="card"><div class="card__head"><div><div class="card__title">التحصيل حسب المدرسة</div><div class="card__sub">نسبة المدفوع من إجمالي المستحق</div></div></div>' + schoolBars + '</article>' +
        '<article class="card"><div class="card__head"><div class="card__title">ملخص سريع</div></div>' +
          Charts.donut({ segments: [
            { label: 'مدفوع', value: paidCount, color: 'var(--brand-2)' },
            { label: 'جزئي', value: partialCount, color: 'var(--blue)' },
            { label: 'متأخر', value: lateCount, color: 'var(--amber)' }
          ], centerLabel: f.rate + '%', centerSub: 'نسبة التحصيل', size: 168, thickness: 18 }) +
          '<div class="legend">' +
            '<div class="legend__row"><span class="legend__dot" style="background:var(--brand-2)"></span><span class="legend__label">مدفوع بالكامل</span><span class="legend__val num">' + paidCount + '</span></div>' +
            '<div class="legend__row"><span class="legend__dot" style="background:var(--blue)"></span><span class="legend__label">سداد جزئي</span><span class="legend__val num">' + partialCount + '</span></div>' +
            '<div class="legend__row"><span class="legend__dot" style="background:var(--amber)"></span><span class="legend__label">متأخر</span><span class="legend__val num">' + lateCount + '</span></div>' +
          '</div></article>' +
      '</section>' +

      '<div class="toolbar mt">' +
        '<select class="select" id="fee-school" data-fee-filter aria-label="المدرسة">' + window.App.schoolOptions('all') + '</select>' +
        '<select class="select" id="fee-status" data-fee-filter aria-label="الحالة">' +
          '<option value="all">كل الحالات</option><option value="paid">مدفوع</option><option value="partial">سداد جزئي</option><option value="late">متأخر</option></select>' +
        '<span class="toolbar__count" id="fee-count">' + DB.students.length + ' سجل</span>' +
      '</div>' +

      '<section class="card card--flush"><div class="table-wrap"><table class="table cards-mobile">' +
        '<thead><tr><th>الطالب</th><th class="hide-sm">الفصل</th><th>المستحق</th><th>المدفوع</th><th>المتبقي</th><th>الحالة</th><th>الاستحقاق</th></tr></thead>' +
        '<tbody id="fee-body">' + rows + '</tbody></table></div>' +
        '<div class="empty" id="fee-empty" hidden><b>مفيش نتائج</b>غيّر الفلتر وجرّب تاني.</div></section>';
  }

  function feesFilter() {
    var school = document.getElementById('fee-school') ? document.getElementById('fee-school').value : 'all';
    var status = document.getElementById('fee-status') ? document.getElementById('fee-status').value : 'all';
    var rows = document.querySelectorAll('#fee-body tr');
    var shown = 0;
    rows.forEach(function (r) {
      var ok = (school === 'all' || r.dataset.school === school) && (status === 'all' || r.dataset.status === status);
      r.hidden = !ok;
      if (ok) shown++;
    });
    var c = document.getElementById('fee-count');
    if (c) c.textContent = shown + ' سجل';
    var e = document.getElementById('fee-empty');
    if (e) e.hidden = shown > 0;
  }

  /* ============================ التقارير ============================ */

  function reports() {
    var stats = DB.schoolStats();
    var bands = DB.gradeBands();
    var top = DB.topStudents(5);
    var risk = DB.atRisk(4);
    var f = DB.feesSummary();
    var avgAll = Math.round(DB.students.reduce(function (s, x) { return s + x.average; }, 0) / DB.students.length);

    return '' +
      '<div class="page-head"><div><h1 class="page-head__title">التقارير</h1>' +
        '<div class="page-head__sub">ملخص تنفيذي للفصل الدراسي الأول ٢٠٢٦ / ٢٠٢٧</div></div>' +
        '<div class="page-head__actions"><button class="btn btn--ghost" data-action="print">' + Icons.print + ' طباعة</button>' +
        '<button class="btn btn--primary" data-action="export">' + Icons.download + ' تصدير PDF</button></div></div>' +

      '<section class="kpis">' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon">' + Icons.users + '</span><span class="kpi__label">إجمالي الطلبة</span></div>' +
          '<div class="kpi__value num">' + DB.students.length + '</div><div class="kpi__foot">' + DB.classes.length + ' فصول</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon kpi__icon--blue">' + Icons.chart + '</span><span class="kpi__label">المتوسط العام</span></div>' +
          '<div class="kpi__value num">' + avgAll + ' <small>/ ١٠٠</small></div><div class="kpi__foot"><span class="delta delta--up">+٢٫٤</span> عن الشهر الماضي</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon">' + Icons.check + '</span><span class="kpi__label">متوسط الحضور</span></div>' +
          '<div class="kpi__value num">' + Math.round(DB.students.reduce(function (s, x) { return s + x.attendanceRate; }, 0) / DB.students.length) + '%</div><div class="kpi__foot">آخر ٤٠ يوم دراسي</div></article>' +
        '<article class="kpi"><div class="kpi__top"><span class="kpi__icon kpi__icon--amber">' + Icons.wallet + '</span><span class="kpi__label">نسبة التحصيل</span></div>' +
          '<div class="kpi__value num">' + f.rate + '%</div><div class="kpi__foot">' + UI.money(f.paid) + ' من ' + UI.money(f.total) + '</div></article>' +
      '</section>' +

      '<section class="grid grid--2">' +
        '<article class="card"><div class="card__head"><div><div class="card__title">الحضور حسب المدرسة</div><div class="card__sub">نسبة الحضور لكل فرع</div></div></div>' +
          Charts.barChart({ data: stats.map(function (x) { return { label: x.school.branch, value: x.attendance }; }), max: 100, height: 210, showValues: true }) +
        '</article>' +
        '<article class="card"><div class="card__head"><div><div class="card__title">توزيع المتوسطات</div><div class="card__sub">عدد الطلبة في كل فئة درجات</div></div></div>' +
          Charts.barChart({ data: bands.map(function (b) { return { label: b.label, value: b.count }; }), height: 210, showValues: true }) +
        '</article>' +
      '</section>' +

      '<section class="grid grid--sidebar mt">' +
        '<article class="card card--flush"><div class="card__head" style="padding:18px 20px 0;margin-bottom:12px"><div><div class="card__title">التحصيل حسب المدرسة</div><div class="card__sub">المدفوع مقابل المستحق</div></div></div>' +
          '<div class="table-wrap"><table class="table cards-mobile"><thead><tr><th>المدرسة</th><th>الطلبة</th><th>الحضور</th><th>المتوسط</th><th>التحصيل</th></tr></thead><tbody>' +
          stats.map(function (x) {
            return '<tr><td style="font-weight:700">' + UI.esc(x.school.branch) + '</td><td class="num">' + x.students + '</td>' +
              '<td class="num">' + x.attendance + '%</td><td class="num">' + x.average + '</td>' +
              '<td><div class="mini-bar">' + UI.progress(x.feesRate) + '<span class="tiny num">' + x.feesRate + '%</span></div></td></tr>';
          }).join('') + '</tbody></table></div></article>' +

        '<article class="card"><div class="card__head"><div class="card__title">أعلى ٥ طلاب</div></div>' +
          '<div class="rank">' + top.map(function (s, i) {
            return '<a class="rank__row" href="#/students/' + s.id + '"><span class="rank__n rank__n--' + (i + 1) + '">' + (i + 1) + '</span>' +
              '<div><div class="rank__name">' + UI.esc(s.name) + '</div><div class="rank__meta">' + UI.esc(DB.schoolById[s.schoolId].branch) + ' · ' + UI.esc(DB.className(s.classId)) + '</div></div>' +
              '<span class="rank__score num">' + s.average + '</span></a>';
          }).join('') + '</div></article>' +
      '</section>' +

      '<section class="card mt"><div class="card__head"><div><div class="card__title">طلبة محتاجين دعم</div><div class="card__sub">حضور أقل من ٩٠٪ أو متوسط أقل من ٦٥</div></div>' +
        '<div class="card__actions"><a class="btn btn--ghost btn--sm" href="#/students">كل الطلبة</a></div></div>' +
        '<div class="table-wrap"><table class="table cards-mobile"><thead><tr><th>الطالب</th><th>المدرسة</th><th>الفصل</th><th>الحضور</th><th>المتوسط</th><th>الرسوم</th></tr></thead><tbody>' +
        risk.map(function (s) {
          return '<tr data-href="#/students/' + s.id + '"><td><div class="cell-user">' + UI.avatar(s.name, 'avatar--sm' + (s.gender === 'f' ? ' avatar--f' : '')) +
            '<div><div class="cell-user__name">' + UI.esc(s.name) + '</div><div class="cell-user__meta num">' + s.code + '</div></div></div></td>' +
            '<td class="nowrap muted hide-sm">' + UI.esc(DB.schoolById[s.schoolId].branch) + '</td><td class="hide-sm">' + UI.esc(DB.className(s.classId)) + '</td>' +
            '<td><div class="mini-bar">' + UI.progress(s.attendanceRate, 'amber') + '<span class="tiny num">' + s.attendanceRate + '%</span></div></td>' +
            '<td class="num">' + s.average + '</td><td>' + UI.feeBadge(s.fees.status) + '</td></tr>';
        }).join('') + '</tbody></table></div></section>' +

      '<section class="card mt"><div class="card__head"><div class="card__title">خلاصة</div></div>' +
        '<p class="small" style="line-height:2;color:var(--ink-2)">المدارس الأربع فيها ' + DB.students.length + ' طالب في ' + DB.classes.length + ' فصول، بمتوسط عام ' + avgAll + ' درجة. ' +
        'نسبة الحضور ' + Math.round(DB.students.reduce(function (s, x) { return s + x.attendanceRate; }, 0) / DB.students.length) + '%، والتحصيل وصل ' + f.rate + '% من إجمالي ' + UI.money(f.total) + '. ' +
        'المحتاج لدعم: ' + DB.atRisk(99).length + ' طالب في الحضور أو الدرجات، و' + DB.students.filter(function (s) { return s.fees.status === 'late'; }).length + ' طالب برسوم متأخرة.</p>' +
      '</section>';
  }

  /* أحداث خاصة بهذه الشاشات */
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-school-pick]');
    if (chip) {
      window.App.state.school = chip.getAttribute('data-school-pick');
      window.App.state.classSel = null;
      window.App.render();
      return;
    }
    var cc = e.target.closest('[data-class-pick]');
    if (cc) {
      window.App.state.classSel = cc.getAttribute('data-class-pick');
      window.App.render();
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.matches('[data-fee-filter]')) feesFilter();
  });
  document.addEventListener('change', function (e) {
    if (e.target.matches('[data-fee-filter]')) feesFilter();
  });

  Object.assign(window.Views, {
    teachers: teachers,
    teacher: teacherProfile,
    classes: classesView,
    fees: fees,
    reports: reports
  });
})();
