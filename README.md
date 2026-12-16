# سينما برو · CinemaPro

منصة عرض وتحميل للأعمال مفتوحة الترخيص، مبنية بـ Next.js + Tailwind.

```bash
npm install
npm run dev      # التطوير
npm run build    # يُنتج موقعاً ثابتاً في المجلد out/
```

## النشر على GitHub Pages
1. ارفع المشروع إلى مستودع **عام** على GitHub.
2. من Settings ← Pages اختر Source: **GitHub Actions**.
3. كل دفع إلى الفرع `main` ينشر الموقع تلقائياً.

## الإعلانات (AdSense)
انسخ `.env.example` إلى `.env.local` وضع معرّفاتك. على GitHub: Settings ← Variables ← `NEXT_PUBLIC_ADSENSE_CLIENT`.

## دليل الأفلام والمسلسلات والأنمي

يُبنى الدليل بالأمر `node scripts/fetch-catalog.mjs`، ويحدّثه GitHub Actions تلقائياً كل يوم. إذا تعطّل المصدر يبقى آخر نسخة ناجحة.

- **بدون إعداد:** البيانات من ويكي بيانات (CC0) عبر QLever، والقصص من ويكيبيديا (CC BY-SA)، والصور من ويكيميديا كومنز مع ذكر صاحبها ورخصتها. الإعلانات مسموحة.
- **مع TMDB:** أضف في المستودع Settings ← Secrets and variables ← Actions:
  - سرّ (Secret) باسم `TMDB_API_KEY`: مفتاح API أو Read Access Token من حسابك على themoviedb.org.
  - متغيّر (Variable) اختياري `TMDB_REGION` (افتراضياً `SA`) لبيانات «أين تشاهده».
  - رخصة TMDB المجانية **غير تجارية**، لذلك تُطفأ الإعلانات تلقائياً مع بيانات TMDB. بعد حصولك على موافقة TMDB التجارية المكتوبة أضف المتغيّر `TMDB_COMMERCIAL` بقيمة `1`.
