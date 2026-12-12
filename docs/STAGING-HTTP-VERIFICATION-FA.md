# راستی‌آزمایی HTTP پیش‌نمایش در محیط staging مستقل

**وضعیت: ابزار بررسی فقط‌خواندنی؛ نه Restore، نه استقرار و نه مجوز انتشار.**

این مرحله فقط پس از ایجاد محیط staging جداگانه و کپی کنترل‌شده فایل با ابزار stage-preview-isolated اجرا می‌شود. مقصد باید از قبل با ابزار verify-preview-destination و SHA-1 فایل Git بازبینی‌شده اعتبارسنجی شده باشد.

## پیش‌نیازهای میزبان

- یک hostname آزمایشی مستقل از mehdisehat.ir با TLS معتبر؛ IP literal، localhost، دامنه‌های `.local`، `.internal`، `.test` و `home.arpa` رد می‌شوند.
- پیش از اتصال، تمام پاسخ‌های A/AAAA با DNS سیستم بررسی می‌شوند؛ هر پاسخ خصوصی، loopback، link-local، multicast، documentation یا reserved باعث توقف می‌شود. همان آدرس‌های عمومیِ بررسی‌شده مستقیماً به callback مربوط به socket داده می‌شوند تا درخواست HTTPS دوباره DNS را resolve نکند؛ نام میزبان همچنان برای TLS SNI و اعتبارسنجی گواهی حفظ می‌شود.
- محدودیت دسترسی در لایه میزبان یا شبکه، پیش از سرو فایل؛ مانند allowlist یا VPN. این ابزار احراز هویت ایجاد نمی‌کند.
- مسیر دقیق و بدون redirect برابر /dadyar-preview/.
- فایل سرو‌شده باید همان بایت‌های فایل مقصد اعتبارسنجی‌شده باشد.
- هیچ cookie، داده موکل، کلید API، سرویس backend یا اتصال خروجی به API لازم نیست.
- میزبان باید هدرهای `Cache-Control: no-store`، `Strict-Transport-Security: max-age=31536000` (حداقل یک سال)، `X-Content-Type-Options: nosniff`، `Referrer-Policy: no-referrer`، `X-Frame-Options: DENY`، `Cross-Origin-Resource-Policy: same-origin`، `Permissions-Policy: camera=(), microphone=(), geolocation=()` و `X-Robots-Tag: noindex, nofollow, noarchive` را ارسال کند. HSTS با `max-age` تکراری، مقدار نامعتبر/کمتر از یک سال یا directive ناشناخته رد می‌شود.
- هدر `Content-Security-Policy` باید تمام directiveهای meta را با همان مقادیر حفظ کند و علاوه بر آن `frame-ancestors 'none'` داشته باشد؛ این directive فقط در هدر HTTP قابل اعمال است و نباید به meta منتقل شود.
- اپراتور باید origin دقیق staging را از کانال مورد اعتماد مالک دریافت و در متغیر محیطی DADYAR_STAGING_ORIGIN pin کند. ابزار بدون این pin هیچ درخواست شبکه‌ای نمی‌فرستد و origin ورودی CLI را به‌تنهایی قابل اعتماد نمی‌داند.

## اجرا

SHA-256 فایل مقصدِ قبلاً اعتبارسنجی‌شده را در محیط staging محاسبه کنید. مقدار DADYAR_STAGING_ORIGIN باید فقط scheme و authority میزبان staging باشد، بدون مسیر، query، fragment یا credential:

~~~~sh
sha256sum /ABSOLUTE/ISOLATED-STAGING/dadyar-preview/index.html
DADYAR_STAGING_ORIGIN=https://STAGING-HOST \
  node scripts/verify-staging-preview-http.cjs \
  https://STAGING-HOST/dadyar-preview/ \
  EXPECTED_REVIEWED_SHA256
~~~~

آدرس باید HTTPS باشد و نباید شامل username/password، query یا fragment باشد. origin درخواست باید دقیقاً با origin pin شده، شامل hostname و port، برابر باشد. دامنه اصلی mehdisehat.ir و همه زیردامنه‌های آن عمداً رد می‌شوند. از pin کردن origin تولید، localhost، دامنه‌های نامرتبط یا میزبان کنترل‌نشده خودداری کنید. hostname و TLS staging باید از کانال مستقل مالک تأیید شوند. انتقال با `Accept-Encoding: identity` انجام می‌شود؛ پاسخ فشرده‌شده پذیرفته نمی‌شود تا SHA-256 دقیقاً روی بایت‌های خام HTML سرو‌شده محاسبه شود.

## معیار موفقیت

ابزار فقط در صورت تحقق هم‌زمان موارد زیر موفق می‌شود:

1. origin درخواست دقیقاً با DADYAR_STAGING_ORIGIN مورد اعتماد مالک برابر باشد؛ بدون pin، درخواست شبکه ممنوع است.
2. پاسخ HTTP دقیقاً 200 باشد و هیچ redirect رخ ندهد.
3. Content-Type برابر text/html باشد و پاسخ cookie تنظیم نکند.
4. هدرهای امنیتی HTTP دقیقاً مطابق سیاست بالا باشند؛ CSP هدر باید سیاست meta را بدون تضعیف حفظ کند و `frame-ancestors 'none'` را در سطح HTTP اضافه کند.
5. اندازه پاسخ از یک مگابایت بیشتر نباشد.
6. SHA-256 بایت‌های دریافتی دقیقاً با فایل مقصد بازبینی‌شده برابر باشد.
7. صفحه فارسی RTL، viewport موبایل، noindex و no-referrer داشته باشد.
8. CSP با default-src و connect-src بسته باشد و هش دقیق اسکریپت و stylesheet با بایت‌های inline تطبیق کند.
9. هیچ API شبکه‌ای، ذخیره‌سازی مرورگر یا منبع خارجی در اسکریپت و صفحه وجود نداشته باشد.
10. کنترل پرسش آزاد و دریافت گزارشِ غیرفعال تا زمان تأیید بازبینی در صفحه موجود باشد.

خروجی موفق با وضعیت STAGING_HTTP_VERIFIED_NOT_DEPLOYED پایان می‌یابد و صریحاً deployment_authorized=false و restore_proven=false باقی می‌ماند.

## مرز اثبات

این بررسی فقط ثابت می‌کند پاسخ HTTPS محیط staging در لحظه آزمون، بایت‌های دقیق فایل مقصد را با قرارداد آفلاین مورد انتظار ارائه کرده است. این بررسی:

- قابلیت بازیابی بکاپ را اثبات نمی‌کند؛
- هویت بازبین را احراز نمی‌کند؛
- صحت حقوقی یا اعتبار نسخه قانون در تاریخ واقعه را تأیید نمی‌کند؛
- دسترسی عمومی یا انتشار روی سایت اصلی را مجاز نمی‌کند.

تا تکمیل Restore مستقل، احراز هویت واقعی بازبین، بازبینی امنیتی و حقوقی و مجوز مشخص مالک، انتشار عمومی ممنوع می‌ماند.
