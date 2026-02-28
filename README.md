# Delta Plus Gamification Platform (Arabic RTL)

منصة داخلية لإدارة المهام وتحفيز الأداء بنظام نقاط ومستويات وشارات داخل شركة **Delta Plus**.

## التقنية
- **Frontend:** Next.js (واجهة عربية RTL متجاوبة).
- **Backend:** Node.js + Express.
- **Database:** MongoDB + Mongoose.
- **Architecture:** MVC modules مع فصل للخدمات (قابلة للتحويل إلى Clean Architecture بسهولة).

## الأدوار المدعومة
- المدير العام
- المدير المالي
- مدير المشاريع
- مساعد مدير المشاريع
- قائد فريق
- الفنيون التقنيون

## الميزات الأساسية
- Dashboard احترافية KPI + Leaderboard.
- نظام إدارة مهام من التعيين إلى الاعتماد.
- احتساب نقاط عادل بعد اعتماد المهمة وفق: الجهد + الصعوبة + الجودة + كفاءة الوقت.
- مستويات وشارات ديناميكية.
- تقارير PDF/Excel.
- صلاحيات حسب الدور.
- مشاريع، أهداف يومية/أسبوعية/شهرية.
- إشعارات (جاهزة للتوسعة عبر Queue/WebSocket).
- Audit Log لكل العمليات المهمة.
- تصميم حديث RTL يعمل على الموبايل والكمبيوتر.

## هيكل المشروع
- `frontend/`: واجهة Next.js RTL.
- `backend/`: API + منطق النقاط + التقارير.

## تشغيل سريع
### 1) backend
```bash
cd backend
npm install
npm run dev
```

### 2) frontend
```bash
cd frontend
npm install
npm run dev
```

ثم افتح: `http://localhost:3000`

## API (مختصر)
- `POST /api/tasks` إنشاء مهمة.
- `PATCH /api/tasks/:id/submit` إرسال للاعتماد.
- `PATCH /api/tasks/:id/approve` اعتماد المهمة ومنح النقاط.
- `GET /api/reports/leaderboard.xlsx` تصدير Excel.
- `GET /api/reports/executive.pdf` تصدير PDF.

> ملاحظة: يوجد `mockAuth` للتجربة السريعة. في الإنتاج استبدله بـ JWT + RBAC كامل.
