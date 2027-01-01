# راستی‌آزمایی نوبت ۱۲: بسته پیش‌نمایش و شروط تحویل
تاریخ: 2026-12-24
شاخه: dadyar/ai-chat-private-20261101
هدف: ثبت شواهد قابل بازتولید؛ این سند مجوز استقرار نیست.

## سرشاخه و PR
- PR17 از فیلد `head_sha` خود GitHub بازخوانی شد: `7ca4699812bc0b8e55666f23f9cb5da54466510e`.
- PR17 باز و Draft است؛ Review submissions و inline review threads در زمان بررسی خالی‌اند.
- متن قدیمی داخل بدنه PR که SHA `88ad955...` را Current HEAD معرفی می‌کند، با فیلد زنده `head_sha` تعارض دارد؛ برای این نوبت SHA زنده PR یعنی `7ca469...` مبناست.
- فایل `dadyar-preview/index.html` در همین SHA بازخوانی شد؛ Git blob: `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`.
- فایل آزمون امنیت آفلاین در همین SHA بازخوانی شد؛ Git blob: `0891ae2fd1501bf1848cef7110e66e3a208c828a`.

## CI دقیق همین SHA
- Push Stage-0: Run `51456133291`, completed/success.
- Push Public Preview: Run `51456133293`, completed/success.
- Public Preview jobs `build-public-preview` و `roundtrip-verify`: هر دو success.
- مراحل مشاهده‌شده: syntax، ممیزی امضای اسرار در تاریخچه، آزمون‌های قراردادی، audit وضعیت انتشار، آزمون Chromium و موبایل، ساخت payload عمومی، Manifest، سرو HTTP روی زیرمسیر محلی، ZIP verification، upload و download-by-artifact-ID/round-trip verification.
- سه اجرای PR-triggered روی همین SHA: `51456143217`, `51456140643`, `51456140184`؛ هر سه completed/success در Job اصلی.
- Stage-0 PR runها ممکن است Job audit ثانویه را Skip کنند؛ این را شکست تلقی نکنید و نتیجه را با Push workflow مخلوط نکنید.

## Artifact قابل تحویل برای بازبینی
- تنها Artifact این نوبت از Public Preview Run `51456133293` است؛ Stage-0 Artifact تولید نمی‌کند.
- Artifact ID: `17715700413`.
- نام: `dadyar-public-preview-review-7ca4699812bc0b8e55666f23f9cb5da54466510e`.
- حجم: 19,912 bytes.
- GitHub digest: `sha256:a3a8a5c5a0f368ee59696eee6757151dde3adc4ee4eaa02e557b8fa65f91178b`.
- ایجاد: `2026-12-23T22:45:29Z`; انقضا: `2026-12-30T22:45:27Z`.
- Artifact فقط برای بازبینی است. پیش از تحویل به اپراتور باید ZIP دریافت، محتویات و Manifest آن بررسی و SHA فایل‌های مقصد در Sandbox با همان Manifest تطبیق داده شود. از Artifact قدیمی یا SHA دیگر استفاده نشود.

## مرز محصول و امنیت
- پیش‌نمایش همچنان آفلاین است: CSP شامل `connect-src 'none'` است و آزمون قراردادی منع API/network/storage را بررسی می‌کند.
- گزارش چک از داده ساختگی ساخته می‌شود؛ متن خام پرسش آزاد در گزارش درج نمی‌شود.
- چهار مورد چک‌لیست، تصمیم approved و اتصال بازبینی به همان گزارش برای فعال‌سازی export لازم‌اند.
- هویت بازبین در نسخه آفلاین احراز نمی‌شود؛ این تأیید، تأیید حقوقی یا مجوز انتشار نیست.
- منبع رسمی احراز‌شده و نسخه معتبر قانون در تاریخ واقعه هنوز برای پاسخ حقوقی فراهم نشده است؛ پیش‌نمایش نباید پاسخ حقوقی قطعی تولید کند.
- API عمومی و گفت‌وگوی هوشمند عمومی خاموش‌اند.

## شروط حل‌نشده انتشار
- `backup_restore_verified=false`: بکاپ ۱۴۰٫۳۸ مگابایتی صرفاً گزارش شده؛ Restore مستقل در Sandbox اثبات نشده.
- `destination_verified=false`: SHA فایل‌های مقصد و مسیر canonical مقصد اثبات نشده.
- `reviewer_authentication=not_verified`.
- `deployment_authorized=false`.

## اقدام دقیق اپراتور مجاز ایران‌هاست
1. Document Root و دیتابیس مستقل برای Sandbox ایجاد کند.
2. بکاپ را در همان محیط جداگانه Restore و ابزار/نسخه/زمان/نتیجه را ثبت کند.
3. سلامت اتصال و schema را بدون انتشار مقادیر رکوردهای واقعی گزارش کند.
4. فقط payload عمومی Artifact بالا را در Sandbox قرار دهد؛ handoff و اسناد اپراتور نباید در Document Root باشند.
5. SHA-256 فایل‌های مقصد را با Manifest همان Artifact تطبیق دهد و canonical path/Symlink را ثبت کند.
6. با HTTPS، مسیر دقیق `/dadyar-preview/` را آزمایش کند: HTTP 200، بدون redirect ناخواسته، noindex، هدرهای امنیتی و Network Log بدون API یا درخواست خارجی.
7. آزمون موبایل را روی مقصد آزمایشی ثبت کند.
8. اپراتور دوم Restore، مقصد و آزمون شبکه را بازبینی و امضا کند؛ مالک برای همان Commit مجوز مشخص بدهد.

رمز، OTP، API key، cookie، DSN، dump دیتابیس، فایل بکاپ یا داده موکل نباید وارد Git یا گفتگو شود. این سند فقط فهرست شواهد و وضعیت را ثبت می‌کند؛ هیچ استقرار یا Restore را ادعا نمی‌کند.
