/* ============================================================
   مِنهاج — بيانات تجريبية (وهمية بالكامل)
   لا يوجد هنا أي اسم أو بيانات حقيقية. كل الأسماء مولّدة عشوائياً
   من قوائم أسماء شائعة، وكل الأرقام للعرض فقط.
   ============================================================ */
(function () {
  'use strict';

  var seed = 20261213;
  function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }

  var SUBJECTS = {
    arabic:         { name: 'اللغة العربية', short: 'عربي' },
    english:        { name: 'اللغة الإنجليزية', short: 'إنجليزي' },
    math:           { name: 'الرياضيات', short: 'رياضيات' },
    physics:        { name: 'الفيزياء', short: 'فيزياء' },
    chemistry:      { name: 'الكيمياء', short: 'كيمياء' },
    ict:            { name: 'تكنولوجيا المعلومات والاتصالات', short: 'ICT' },
    programming:    { name: 'البرمجة بلغة Python', short: 'برمجة' },
    networks:       { name: 'شبكات الحاسب', short: 'شبكات' },
    security:       { name: 'أمن المعلومات', short: 'أمن معلومات' },
    german:         { name: 'اللغة الألمانية', short: 'ألماني' },
    entrepreneurship: { name: 'ريادة الأعمال', short: 'ريادة' },
    pe:             { name: 'التربية الرياضية', short: 'رياضة' },
    major:          { name: 'مقرر التخصص', short: 'تخصص' }
  };

  var schools = [
    { id: 'sch-cai', name: 'مدرسة WE للتكنولوجيا التطبيقية', branch: 'القاهرة الجديدة', governorate: 'القاهرة', code: 'WE-CAI-01' },
    { id: 'sch-alx', name: 'مدرسة WE للتكنولوجيا التطبيقية', branch: 'الإسكندرية', governorate: 'الإسكندرية', code: 'WE-ALX-02' },
    { id: 'sch-mny', name: 'مدرسة WE للتكنولوجيا التطبيقية', branch: 'المنيا', governorate: 'المنيا', code: 'WE-MNY-03' },
    { id: 'sch-ast', name: 'مدرسة WE للتكنولوجيا التطبيقية', branch: 'أسيوط', governorate: 'أسيوط', code: 'WE-AST-04' }
  ];

  var teachersSeed = [
    { name: 'محمود الشافعي',     gender: 'm', subject: 'math',           schools: ['sch-cai', 'sch-alx'], join: 2019, rating: 4.7, periods: 22, phone: '0100 214 7781' },
    { name: 'هالة منصور',        gender: 'f', subject: 'english',        schools: ['sch-cai', 'sch-mny'], join: 2021, rating: 4.8, periods: 21, phone: '0111 906 3320' },
    { name: 'طارق الجندي',       gender: 'm', subject: 'physics',        schools: ['sch-cai', 'sch-ast'], join: 2018, rating: 4.5, periods: 20, phone: '0122 480 5519' },
    { name: 'سلمى عبد العال',    gender: 'f', subject: 'ict',            schools: ['sch-cai', 'sch-alx'], join: 2022, rating: 4.9, periods: 24, phone: '0106 733 1904' },
    { name: 'كريم الفولي',       gender: 'm', subject: 'programming',    schools: ['sch-alx', 'sch-mny'], join: 2020, rating: 4.6, periods: 23, phone: '0114 288 6642' },
    { name: 'منة الله حجازي',    gender: 'f', subject: 'arabic',         schools: ['sch-alx', 'sch-ast'], join: 2017, rating: 4.4, periods: 19, phone: '0109 512 8807' },
    { name: 'شريف البنا',        gender: 'm', subject: 'networks',       schools: ['sch-mny', 'sch-ast'], join: 2021, rating: 4.7, periods: 22, phone: '0128 640 2255' },
    { name: 'ياسمين زايد',       gender: 'f', subject: 'chemistry',      schools: ['sch-cai', 'sch-mny'], join: 2023, rating: 4.5, periods: 18, phone: '0112 375 9013' },
    { name: 'عمر غانم',          gender: 'm', subject: 'entrepreneurship', schools: ['sch-alx', 'sch-ast'], join: 2022, rating: 4.3, periods: 16, phone: '0101 448 7736' },
    { name: 'رنا السباعي',       gender: 'f', subject: 'german',         schools: ['sch-mny', 'sch-cai'], join: 2020, rating: 4.6, periods: 17, phone: '0115 209 4468' },
    { name: 'حسام الشامي',       gender: 'm', subject: 'pe',             schools: ['sch-alx', 'sch-mny'], join: 2019, rating: 4.2, periods: 15, phone: '0127 861 3390' },
    { name: 'دينا قنديل',        gender: 'f', subject: 'security',       schools: ['sch-ast', 'sch-cai'], join: 2023, rating: 4.8, periods: 19, phone: '0107 592 1184' }
  ];

  var teachers = teachersSeed.map(function (t, i) {
    var id = 'T-' + pad(101 + i, 3);
    return {
      id: id,
      name: (t.gender === 'f' ? 'أ. ' : 'أ. ') + t.name,
      gender: t.gender,
      subject: t.subject,
      schools: t.schools,
      join: t.join,
      rating: t.rating,
      periods: t.periods,
      phone: t.phone,
      email: 'teacher' + (i + 1) + '@minhaj.demo',
      classes: []
    };
  });

  var majorTeacher = { 'sch-cai': 'T-104', 'sch-alx': 'T-105', 'sch-mny': 'T-105', 'sch-ast': 'T-107' };

  function schoolSubjects(schoolId) {
    var keys = teachers.filter(function (t) { return t.schools.indexOf(schoolId) > -1; })
      .map(function (t) { return t.subject; });
    keys.push('major');
    return keys;
  }

  function schoolSubjectList(schoolId) {
    var keys = teachers.filter(function (t) { return t.schools.indexOf(schoolId) > -1; })
      .map(function (t) { return t.subject; });
    keys.push('major');
    return keys;
  }

  var classes = [];
  var classLetters = ['أ', 'ب'];
  schools.forEach(function (s, si) {
    for (var g = 1; g <= 2; g++) {
      var id = 'C-' + pad(si * 2 + g, 3);
      classes.push({
        id: id,
        schoolId: s.id,
        grade: g === 1 ? 'الصف الأول الثانوي' : 'الصف الثاني الثانوي',
        gradeShort: g === 1 ? 'أولى ثانوي' : 'ثانية ثانوي',
        section: classLetters[(g - 1) % 2],
        track: 'تكنولوجيا المعلومات',
        room: 'قاعة ' + (g === 1 ? 'A' : 'B') + (si + 1),
        students: []
      });
    }
  });

  var maleFirst = ['أحمد', 'محمود', 'مصطفى', 'عمر', 'يوسف', 'كريم', 'زياد', 'مروان', 'إسلام', 'عبد الرحمن', 'سيف', 'أدهم', 'معاذ', 'خالد', 'هاني', 'بلال', 'وليد', 'أيمن', 'شريف', 'طارق'];
  var femaleFirst = ['مريم', 'فاطمة', 'سلمى', 'نور', 'ياسمين', 'هنا', 'جنى', 'رقية', 'ملك', 'أميرة', 'دينا', 'رنا', 'شروق', 'إسراء', 'بسنت', 'حبيبة', 'منة الله', 'أسماء', 'هبة', 'سارة'];
  var family = ['عبد الرحمن', 'الشافعي', 'الجندي', 'مرسي', 'سليمان', 'عبد العال', 'الفولي', 'الشريف', 'عوض الله', 'حجازي', 'البنا', 'زايد', 'غانم', 'السباعي', 'الشامي', 'منصور', 'الجزار', 'قنديل', 'النجار', 'الطوخي', 'رزق', 'الصعيدي', 'الهواري', 'بدران', 'عثمان', 'لطفي', 'فتحي', 'الخولي', 'الديب', 'عبد الحميد'];

  var usedNames = {};
  function makeName(gender) {
    for (var i = 0; i < 200; i++) {
      var first = pick(gender === 'f' ? femaleFirst : maleFirst);
      var full = first + ' ' + pick(family);
      if (!usedNames[full]) { usedNames[full] = 1; return full; }
    }
    return 'طالب تجريبي';
  }

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  function schoolDaysBack(count) {
    var out = [], d = new Date(today.getTime());
    while (out.length < count) {
      var day = d.getDay(); // 5 = Friday, 6 = Saturday
      if (day !== 5 && day !== 6) out.push(new Date(d.getTime()));
      d.setDate(d.getDate() - 1);
    }
    return out.reverse();
  }

  var DAYS = schoolDaysBack(40);

  var students = [];
  var counter = 0;

  classes.forEach(function (cls, ci) {
    var count = ci % 2 === 0 ? 8 : 7;
    for (var k = 0; k < count; k++) {
      counter++;
      var gender = rnd() > 0.5 ? 'm' : 'f';
      var name = makeName(gender);
      var ability = ri(62, 96);
      var profile = rnd();
      var subjects = schoolSubjects(cls.schoolId);
      var grades = subjects.map(function (key) {
        var score = clamp(Math.round(ability + ri(-13, 12)), 45, 100);
        return { key: key, name: SUBJECTS[key].name, score: score };
      });
      var presentRate = profile > 0.8 ? ri(95, 100) : profile > 0.35 ? ri(88, 96) : ri(74, 88);
      var attendance = DAYS.map(function (d) {
        var r = rnd() * 100;
        var status = r < presentRate ? 'present' : (r < presentRate + (100 - presentRate) * 0.55 ? 'late' : 'absent');
        return { date: d.toISOString().slice(0, 10), status: status };
      });
      var present = attendance.filter(function (a) { return a.status === 'present'; }).length;
      var late = attendance.filter(function (a) { return a.status === 'late'; }).length;
      var absent = attendance.length - present - late;
      var rate = Math.round(((present + late) / attendance.length) * 100);

      var totalFees = 3850;
      var paidOptions = [3850, 3850, 3850, 3850, 3850, 3850, 2500, 2000, 1150, 0];
      var paid = paidOptions[ri(0, paidOptions.length - 1)];
      var feeStatus = paid >= totalFees ? 'paid' : paid > 0 ? 'partial' : 'late';

      var avg = Math.round(grades.reduce(function (s, g) { return s + g.score; }, 0) / grades.length);
      var code = 'WE' + (cls.gradeShort === 'أولى ثانوي' ? '1' : '2') + '-' + (2400 + counter);

      students.push({
        id: 'S-' + pad(counter, 4),
        code: code,
        name: name,
        gender: gender,
        classId: cls.id,
        schoolId: cls.schoolId,
        birth: (cls.gradeShort === 'أولى ثانوي' ? 2010 : 2009) + '-' + pad(ri(1, 12), 2) + '-' + pad(ri(1, 28), 2),
        guardian: pick(['محمد', 'أحمد', 'مصطفى', 'إبراهيم', 'سامي', 'عاطف', 'هشام', 'صلاح']) + ' ' + name.split(' ')[1],
        phone: '010' + ri(10000000, 99999999),
        address: schools.filter(function (s) { return s.id === cls.schoolId; })[0].branch + ' - ' + pick(['شارع الجمهورية', 'شارع النصر', 'شارع الهرم', 'كورنيش النيل', 'شارع الجيش', 'ميدان المحطة']),
        grades: grades,
        average: avg,
        attendance: attendance,
        attendanceRate: rate,
        present: present,
        late: late,
        absent: absent,
        fees: { total: totalFees, paid: paid, remaining: totalFees - paid, status: feeStatus, due: '2026-11-15' }
      });
      cls.students.push('S-' + pad(counter, 4));
    }
  });

  // ربط المدرسين بالفصول
  teachers.forEach(function (t) {
    classes.forEach(function (c) {
      if (t.schools.indexOf(c.schoolId) > -1) t.classes.push(c.id);
    });
  });

  var byId = {};
  students.forEach(function (s) { byId[s.id] = s; });
  var classById = {};
  classes.forEach(function (c) { classById[c.id] = c; });
  var schoolById = {};
  schools.forEach(function (s) { schoolById[s.id] = s; });
  var teacherById = {};
  teachers.forEach(function (t) { teacherById[t.id] = t; });

  function studentsOfClass(classId) {
    return students.filter(function (s) { return s.classId === classId; });
  }

  function className(classId) {
    var c = classById[classId];
    if (!c) return '';
    return c.gradeShort + ' (' + c.section + ')';
  }

  function schoolName(schoolId) {
    var s = schoolById[schoolId];
    return s ? s.name + ' - ' + s.branch : '';
  }

  function teacherOfSubject(schoolId, subjectKey) {
    if (subjectKey === 'major') {
      var mid = majorTeacher[schoolId];
      return teacherById[mid] ? teacherById[mid].name : 'مشرف التخصص';
    }
    var t = teachers.filter(function (x) { return x.subject === subjectKey && x.schools.indexOf(schoolId) > -1; })[0];
    return t ? t.name : 'معلم المادة';
  }

  var WEEK = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];

  function timetableFor(classId) {
    var cls = classById[classId];
    var subjects = schoolSubjectList(cls.schoolId);
    var days = WEEK.map(function (dayName, di) {
      var periods = [];
      var k = 0;
      for (var p = 0; p < 7; p++) {
        if (p === 3) { periods.push({ break: true, label: 'فسحة' }); continue; }
        var key = subjects[(di * 2 + k) % subjects.length];
        k++;
        periods.push({
          key: key,
          subject: SUBJECTS[key].name,
          short: SUBJECTS[key].short,
          teacher: teacherOfSubject(cls.schoolId, key),
          room: cls.room
        });
      }
      return { day: dayName, periods: periods };
    });
    return days;
  }

  var statusLabel = { paid: 'مدفوع', partial: 'سداد جزئي', late: 'متأخر' };

  function feesSummary() {
    var total = 0, paid = 0, late = 0;
    students.forEach(function (s) {
      total += s.fees.total;
      paid += s.fees.paid;
      late += s.fees.remaining;
    });
    return { total: total, paid: paid, remaining: total - paid, late: late, rate: Math.round((paid / total) * 100) };
  }

  function attendanceTrend(days) {
    days = days || 7;
    var out = [];
    var sample = DAYS.slice(-days);
    sample.forEach(function (d, i) {
      var iso = d.toISOString().slice(0, 10);
      var total = 0, ok = 0;
      students.forEach(function (s) {
        var rec = s.attendance.filter(function (a) { return a.date === iso; })[0];
        if (!rec) return;
        total++;
        if (rec.status !== 'absent') ok++;
      });
      var wd = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][d.getDay()];
      out.push({
        label: wd + ' ' + d.getDate(),
        value: total ? Math.round((ok / total) * 100) : 0,
        date: iso
      });
    });
    return out;
  }

  function gradeBands() {
    var bands = [
      { label: '95 - 100', min: 95, max: 100, count: 0 },
      { label: '85 - 94', min: 85, max: 94, count: 0 },
      { label: '75 - 84', min: 75, max: 84, count: 0 },
      { label: '65 - 74', min: 65, max: 74, count: 0 },
      { label: 'أقل من 65', min: 0, max: 64, count: 0 }
    ];
    students.forEach(function (s) {
      bands.forEach(function (b) { if (s.average >= b.min && s.average <= b.max) b.count++; });
    });
    return bands;
  }

  function schoolStats() {
    return schools.map(function (s) {
      var list = students.filter(function (x) { return x.schoolId === s.id; });
      var fees = { total: 0, paid: 0 };
      var att = 0, avg = 0;
      list.forEach(function (x) { fees.total += x.fees.total; fees.paid += x.fees.paid; att += x.attendanceRate; avg += x.average; });
      return {
        school: s,
        students: list.length,
        classes: classes.filter(function (c) { return c.schoolId === s.id; }).length,
        teachers: teachers.filter(function (t) { return t.schools.indexOf(s.id) > -1; }).length,
        attendance: list.length ? Math.round(att / list.length) : 0,
        average: list.length ? Math.round(avg / list.length) : 0,
        feesRate: fees.total ? Math.round((fees.paid / fees.total) * 100) : 0,
        fees: fees
      };
    });
  }

  function topStudents(n) {
    return students.slice().sort(function (a, b) { return b.average - a.average || b.attendanceRate - a.attendanceRate; }).slice(0, n || 5);
  }

  function atRisk(n) {
    return students.filter(function (s) { return s.attendanceRate < 90 || s.average < 65; })
      .sort(function (a, b) { return a.attendanceRate - b.attendanceRate; })
      .slice(0, n || 4);
  }

  var feesAll = feesSummary();

  window.DB = {
    SUBJECTS: SUBJECTS,
    schools: schools,
    classes: classes,
    students: students,
    teachers: teachers,
    week: WEEK,
    statusLabel: statusLabel,
    byId: byId,
    classById: classById,
    schoolById: schoolById,
    teacherById: teacherById,
    studentsOfClass: studentsOfClass,
    className: className,
    schoolName: schoolName,
    schoolSubjects: schoolSubjects,
    timetableFor: timetableFor,
    feesSummary: function () { return feesAll; },
    attendanceTrend: attendanceTrend,
    gradeBands: gradeBands,
    schoolStats: schoolStats,
    topStudents: topStudents,
    atRisk: atRisk,
    today: today
  };
})();
