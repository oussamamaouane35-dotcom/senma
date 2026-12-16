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
