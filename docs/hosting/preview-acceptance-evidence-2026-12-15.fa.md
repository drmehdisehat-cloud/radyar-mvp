# یادداشت پذیرش پیش‌نمایش دادیار — ۱۴۰۵/۰۹/۲۴

## مبنای قابل بازتولید
- شاخه: `dadyar/ai-chat-private-20261101`
- SHA بررسی‌شده: `88ad95552113e62cb9e95beff99404f7c7fc2d09`
- تغییر این SHA: آزمون قرارداد امنیت آفلاین پیش‌نمایش.
- فایل رابط در همین شاخه: `dadyar-preview/index.html`، Git Blob: `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`.

## شواهد CI روی SHA دقیق
- Push stage-0: [49011576628](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576628) — completed/success.
- Push بسته بازبینی: [49011576606](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576606) — completed/success.
- PR CI: [49011582505](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582505)، [49011582709](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582709)، [49011582433](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011582433) — هر سه completed/success.
- Artifact تاریخی همین بسته: [16632394239](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/49011576606/artifacts/16632394239). این شناسه صرفاً شاهد تاریخی است؛ پیش از استفاده باید وجود و انقضا دوباره بررسی و SHA فایل دریافت‌شده مجدداً محاسبه شود.

## آزمون تاریخی چک
- Commit `4d4f7530c47f438a1d89e18afef246cec026391f` مستقیماً بررسی شد.
- اجرای [42206234440](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/42206234440) completed/success؛ Job آن شامل Syntax، ممیزی اسرار تاریخچه، همه آزمون‌های قراردادی، release guard، شکاف شواهد چک و مرورگر headless بود.
- این اجرای تاریخی، جایگزین CI فعلی یا آزمون میزبانی واقعی نیست.

## شروط غیرقابل‌چشم‌پوشی
- داده‌های آزمون فقط ساختگی‌اند؛ نقش‌های وکیل، قاضی، دادستان، ضابط و سردفتر صرفاً شبیه‌سازی آموزشی‌اند.
- رابط فعلی CSP با `connect-src 'none'` دارد؛ این ادعای آزمون زنده شبکه روی دامنه نیست.
- تأیید بازبینی داخل مرورگر محلی است و هویت بازبین را احراز نمی‌کند.
- هیچ منبع حقوقی رسمیِ نسخه‌بندی‌شده و بازبینی‌شده برای پاسخ قطعی در این پیش‌نمایش احراز نشده؛ در نبود منبع باید صریحاً عدم ارائه پاسخ مستند اعلام شود.
- `backup_restore_verified=false`، `destination_verified=false`، `reviewer_authentication=not-implemented` و `deployment_authorized=false` تا ارائه شواهد مستقل باقی می‌مانند.
- هیچ ادعای HTTP 200، نصب روی `/dadyar-preview/` یا صفر بودن درخواست شبکه روی میزبان واقعی بدون آزمون همان میزبان مجاز نیست.

## اقدام اپراتور هاست
در Sandbox خارج از Document Root تولید: Restore واقعی بکاپ؛ ثبت fingerprint مستقل دیتابیس؛ اجرای `SELECT 1` و کنترل جداول؛ اعتبارسنجی realpath مقصد، رد symlink/hardlink و تطبیق SHA-256 فایل‌ها با Artifact دقیق؛ سپس آزمون HTTPS و موبایل 390×844 و ثبت Network Log. گزارش باید فاقد رمز، OTP، کلید API و اطلاعات موکل باشد.

## وضعیت
`NOT_READY`. این یادداشت مجوز بارگذاری، merge، فعال‌سازی API یا تغییر main، DNS، فایل‌های اصلی یا دیتابیس تولید نیست.
