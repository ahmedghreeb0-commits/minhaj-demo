# مِنهاج — منصة إدارة مدارس (نسخة تجريبية)

موقع ثابت (HTML / CSS / JavaScript) لمنصة إدارة مدرسية مصرية، عربي RTL بخط Cairo، بهوية أخضر وأبيض.
بيانات العرض وهمية بالكامل، ومفيش أي اتصال بسيرفر أو قاعدة بيانات.

## التشغيل محلياً

الموقع يشتغل بفتح `index.html` مباشرة في المتصفح، لكن بعض المتصفحات (زي Chrome) بتمنع تحميل ملف الخط من `file://`، فالخط بيبان مختلف. عشان تشوفه صح شغّله بسيرفر بسيط:

```bash
# من داخل الفولدر
python3 -m http.server 8080
# ثم افتح http://localhost:8080
```

أو لو عندك Node:

```bash
npx serve .
```

## الشاشات

| المسار | الشاشة |
| --- | --- |
| `#/login` | تسجيل الدخول (إدارة / مدرس) بشكل تجريبي |
| `#/dashboard` | لوحة التحكم: أرقام سريعة ورسوم بيانية |
| `#/students` | قائمة الطلبة مع بحث وفلاتر (مدرسة، فصل، حالة الرسوم) |
| `#/students/S-0001` | ملف الطالب: الحضور، الدرجات، الرسوم |
| `#/teachers` | قائمة المدرسين |
| `#/teachers/T-101` | ملف المدرس |
| `#/classes` | الفصول والجدول الدراسي |
| `#/fees` | الرسوم: مستحق / مدفوع / متأخر |
| `#/reports` | التقارير والملخص التنفيذي |

في كل الشاشات: زر للوضع الليلي، وبحث سريع في الشريط العلوي (⌘K أو Ctrl+K).

## شكل الفولدر

```
school-platform-demo/
├── index.html
├── README.md
└── assets/
    ├── css/styles.css       التنسيقات + خط Cairo مضمّن (base64)
    ├── js/
    │   ├── data.js          بيانات وهمية (4 مدارس، 60 طالب، 12 مدرس)
    │   ├── charts.js        رسوم SVG بدون مكتبات
    │   ├── ui.js            أدوات واجهة وأيقونات
    │   ├── shell.js         الدخول والقائمة والتوجيه
    │   ├── views-main.js    لوحة التحكم والطلبة وملف الطالب
    │   └── views-more.js    المدرسون والفصول والرسوم والتقارير
```

مفيش أي مكتبات خارجية ولا CDN، وخط Cairo مضمّن داخل `styles.css` نفسه، فالموقع يشتغل أوفلاين بالكامل من ملف واحد للتصميم.

## النشر على GitHub Pages

1. اعمل repository جديد على GitHub (مثلاً `minhaj-demo`).
2. من داخل الفولدر:

```bash
git init
git add .
git commit -m "نسخة تجريبية من منصة مِنهاج"
git branch -M main
git remote add origin https://github.com/<username>/minhaj-demo.git
git push -u origin main
```

3. من صفحة الـ repository: **Settings → Pages**.
4. تحت **Build and deployment** اختار **Source: Deploy from a branch**، والفرع `main` والفولدر `/ (root)`، ثم **Save**.
5. بعد دقيقة إلى دقيقتين الرابط يبقى شغال على الشكل:
   `https://<username>.github.io/minhaj-demo/`

ملاحظة: المشروع ثابت بالكامل، فمفيش build step ولا Actions مطلوبة.

## النشر على Cloudflare Pages

**عن طريق لوحة التحكم:**

1. ادخل على <https://dash.cloudflare.com> واختار **Workers & Pages** ثم **Create** ثم **Pages** ثم **Upload assets**.
2. سمّي المشروع (مثلاً `minhaj-demo`) وارفع محتويات الفولدر (ملف `index.html` لازم يكون في الجذر، مش جوه فولدر إضافي).
3. اضغط **Deploy site**، والرابط يبقى شكله:
   `https://minhaj-demo.pages.dev`

**أو من الطرفية بـ Wrangler:**

```bash
npm i -g wrangler
wrangler login
wrangler pages deploy . --project-name minhaj-demo
```

**أو عن طريق GitHub:** من Cloudflare Pages اختار **Connect to Git**، واختار الـ repository، وحدد:
- Framework preset: **None**
- Build command: (اتركها فاضية)
- Build output directory: `/`

كل مرة تعمل push على `main`، Cloudflare ينشر نسخة جديدة لوحده.

## ملاحظات

- كل الأسماء والأرقام والدرجات والرسوم مولّدة عشوائياً للعرض، ومفيش أي بيانات حقيقية لطلبة أو مدرسين.
- تسجيل الدخول شكلي: أي بريد وكلمة مرور بيدخلوا، لأنها نسخة تجريبية بدون سيرفر.
- لو عايز تربطها ببيانات حقيقية بعدين، أنسب نقطة للبدء هي `assets/js/data.js` (نفس شكل الكائنات) أو استبدالها بنداء API.

## النسخة المنشورة

https://ahmedghreeb0-commits.github.io/minhaj-demo/
