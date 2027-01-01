# درخواست شواهد مالک برای پیش‌نمایش دادیار
تاریخ: 2026-12-20
شاخه مبنا: dadyar/ai-chat-private-20261101
هدف: جمع‌آوری شواهد لازم برای تصمیم انتشار؛ این سند مجوز استقرار نیست.

## اقدام اپراتور مجاز ایران‌هاست
1. یک محیط آزمایشی ایزوله با Document Root و حساب/کاربر دیتابیس مستقل ایجاد کنید؛ هیچ مسیر یا credential تولید را به اشتراک نگذارید.
2. بکاپ ۱۴۰٫۳۸ مگابایتی را فقط در محیط ایزوله بازیابی کنید. نام ابزار، نسخه، زمان شروع/پایان و نتیجه را ثبت کنید.
3. با آزمون‌های فقط‌خواندنی، اتصال دیتابیس، تعداد/نام جداول مورد انتظار و سازگاری schema را ثبت کنید؛ مقادیر رکوردهای واقعی را منتشر نکنید.
4. بسته preview را از اجرای CI مشخص دریافت کنید. فقط payload عمومی را در مقصد آزمایشی قرار دهید؛ پوشه handoff و فایل‌های عملیاتی نباید در Document Root باشند.
5. SHA-256 فایل مقصد را با Manifest همان Artifact تطبیق دهید و مسیر canonical مقصد را ثبت کنید.
6. با HTTPS و origin آزمایشیِ تأییدشده، مسیر دقیق /dadyar-preview/ را بررسی کنید: پاسخ 200، بدون redirect، هدرهای امنیتی، noindex و نبود درخواست API/شبکه خارجی.
7. آزمون موبایل واقعی را در حداقل یک دستگاه یا emulation ثبت کنید؛ اسکرین‌شات بدون اطلاعات شخصی و گزارش overflow/دانلود را ضمیمه کنید.
8. Restore، مقصد و تست شبکه را اپراتور دوم بازبینی و امضا کند.

## قالب شواهد قابل تحویل
- شناسه حساب/محیط آزمایشی به‌صورت شناسه غیرمحرمانه:
- نوع پنل و ابزار/نسخه Restore:
- شناسه بکاپ و SHA-256 آرشیو:
- زمان و نتیجه Restore:
- نتیجه آزمون دیتابیس (بدون داده رکوردی):
- نام Artifact و Run ID:
- SHA-256 Manifest و فایل‌های مقصد:
- origin آزمایشی و نتیجه HTTPS:
- نتیجه Network Log و آزمون موبایل:
- نام/شناسه بازبین دوم، زمان و نتیجه:

## ممنوع
رمز، OTP، API key، cookie، DSN، محتوای موکل، dump دیتابیس یا فایل بکاپ را در Git، PR یا گفتگو قرار ندهید. برای تحویل شواهد فقط از کانال امن و مورد تأیید مالک/میزبان استفاده کنید.

## وضعیت تا زمان تکمیل
restore_proven=false
destination_validated=false
reviewer_authentication=not_verified
deployment_authorized=false
public_api_enabled=false

این چک‌لیست و هر نتیجه ساختاری، جایگزین Restore واقعی، آزمون مقصد یا مجوز صریح مالک نیست.

## کنترل انقضای Artifact (افزوده‌شده در 2026-12-21)
- Artifactهای GitHub Actions ممکن است طبق retention-days منقضی شوند؛ اجرای موفق CI به معنی در دسترس‌بودن همیشگی بسته نیست.
- پیش از شروع پنجره استقرار، Artifact را از Run دقیق همان SHA دریافت کنید و نام، Artifact ID، Run ID، SHA-256 فایل ZIP و SHA-256 فایل‌های استخراج‌شده را در گزارش امن ثبت کنید.
- اگر فهرست Artifactهای Run خالی است یا دانلود به علت انقضا/حذف ممکن نیست، از بسته‌ای با SHA حدسی یا Run دیگری استفاده نکنید؛ ابتدا همان Commit را دوباره build کنید، CI و round-trip verifier را کامل اجرا کنید و فقط Artifact تازه همان SHA را تحویل بگیرید.
- پس از انقضای Artifact، لینک قدیمی را شاهد اعتبار بسته مقصد تلقی نکنید. فایل مقصد باید دوباره با Manifest همان Artifact تازه تطبیق داده شود.
- هیچ ZIP، dump، credential یا داده موکل در Git یا گفتگو بارگذاری نشود.

## بسته بازبینی تأییدشده، 2026-12-21
- سرشاخه مورد آزمون در اجرای Push: `06cfe1438bb74e55feaa5fee60bddf723463eb8b` روی `dadyar/ai-chat-private-20261101`.
- Stage-0: Run `50695957323` موفق؛ مرحله `Create public preview payload artifact` در این Workflow عمداً Skip شده است.
- Public Preview Build: Run `50695957337` موفق؛ مراحل Chromium/mobile، سرو زیرمسیر محلی، ساخت ZIP، upload و round-trip verification همگی موفق‌اند.
- تنها Artifact قابل تحویل: ID `17394537146`، نام `dadyar-public-preview-review-06cfe1438bb74e55feaa5fee60bddf723463eb8b`، اندازه 19,912 bytes، digest `sha256:324d1023032ad21de5143b3cb12c60fd0beba9fb7eddb7e4bd72554eb3a5ce909`، انقضا `2026-12-27T23:41:11Z`.
- PR event روی همان SHA: Run `50695962592` موفق؛ فهرست Artifact آن خالی است. از آن به‌عنوان منبع بسته استقرار استفاده نشود.
- این بسته صرفاً payload عمومی برای بازبینی است. وجود آن هیچ‌یک از شروط Restore، اعتبارسنجی مقصد، احراز هویت بازبین یا مجوز استقرار را تأمین نمی‌کند. پیش از انقضا، اپراتور باید بسته را از Run دقیق بالا دریافت کند؛ پس از انقضا، همان SHA دوباره build و Artifact تازه با round-trip موفق تولید شود.


## بسته بازبینی تازه، 2026-12-21 (Commit 6230886)
- اجرای Push روی شاخه `dadyar/ai-chat-private-20261101`، SHA دقیق `6230886a051e6a0dbd55e9ddcb41b744bf1eed21`:
  - Stage-0 Run `50715683254`: SUCCESS؛ آزمون Syntax، ممیزی تاریخچه اسرار، همه آزمون‌های قراردادی و auditهای release اجرا شدند؛ مرحله artifact در این Workflow عمداً Skip شد.
  - Public Preview Run `50715683294`: SUCCESS؛ Chromium/mobile، آزمون مسیر HTTP زیرشاخه، ساخت payload عمومی، upload و round-trip verification همگی SUCCESS.
- Artifact دقیق همین SHA: ID `17401753886`، نام `dadyar-public-preview-review-6230886a051e6a0dbd55e9ddcb41b744bf1eed21`، حجم 19,911 bytes، digest `sha256:c3541313595abc6d9a3634ba057b7aa2606342d19f56262886ab233cc05f03d5`، انقضا `2026-12-28T02:39:45Z`.
- منبع بسته فقط اجرای Public Preview بالا است؛ Stage-0 artifact تولید نمی‌کند. Artifact برای بازبینی است و مجوز استقرار محسوب نمی‌شود.
- `restore_proven=false`، `destination_validated=false`، `reviewer_authentication=not_verified` و `deployment_authorized=false` بدون تغییر باقی می‌مانند.


## بسته بازبینی تازه، 2026-12-21 (Commit ef9fbff)
- Push روی شاخه `dadyar/ai-chat-private-20261101`، SHA دقیق `ef9fbffb720b09b3f2728f95a956f3c852246720`:
  - Stage-0 Run `50729656111`: SUCCESS؛ syntax، ممیزی اسرار، آزمون‌های قراردادی، auditهای release و مرورگر موفق؛ مرحله upload در این Workflow عمداً Skip شد.
  - Public Preview Run `50729655782`: SUCCESS؛ Chromium/mobile، سرو زیرمسیر محلی، ساخت payload عمومی، upload و round-trip verification موفق.
- Artifact دقیق Public Preview: ID `17408001039`، نام `dadyar-public-preview-review-ef9fbffb720b09b3f2728f95a956f3c852246720`، اندازه 19,913 bytes، digest `sha256:5d33530fe41aab9ceebf320c831458ab0475b8e3f718326f4c162c3baad6c2fb`، انقضا `2026-12-28T04:41:08Z`.
- فهرست Artifact اجرای Stage-0 خالی است؛ منبع تحویل فقط Run مستقل Public Preview است. این Artifact برای بازبینی است، نه مجوز استقرار.
- در زمان ثبت این یادداشت، Restore مستقل بکاپ، اعتبارسنجی مقصد، احراز هویت بازبین و مجوز انتشار همچنان اثبات نشده‌اند.


## تصحیح راستی‌آزمایی سرشاخه و بسته، 2026-12-21
- یادداشت PR17 در آخرین به‌روزرسانی، HEAD شاخه را `88ad95552113e62cb9e95beff99404f7c7fc2d09` اعلام می‌کند. این SHA در متن آخرین گزارش وضعیت PR ثبت شده است؛ جست‌وجوی branch connector فقط نام شاخه را برگرداند و SHA مستقیم Ref را ارائه نکرد، بنابراین پیش از هر تحویل جدید باید Ref از GitHub مجدداً resolve شود.
- برای SHA اعلام‌شده، Push CIهای Stage-0 و Public Preview به‌ترتیب Runهای `49011576628` و `49011576606` هر دو SUCCESS هستند؛ سه PR CI با Runهای `49011582505`، `49011582709` و `49011582433` نیز SUCCESS هستند.
- فهرست Artifact اجرای Public Preview `49011576606` در بررسی مستقیم خالی برگشت. پس برخلاف Runهای قدیمی‌تر که Artifact قابل دریافت داشتند، برای SHA فعلی هیچ بسته قابل تحویلی از این Run اثبات نشده است. از لینک Artifact قدیمی یا بسته SHA دیگر برای نصب استفاده نشود.
- PR17 در آخرین وضعیت گزارش‌شده Draft است؛ بررسی مستقیم connector نیز Reviews خالی و Review Threads خالی برگرداند.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` مجدداً خوانده شد و Run `42206234440` با conclusion=success تأیید شد.
- این به‌روزرسانی فقط مستندات است؛ Restore مستقل، مقصد، احراز هویت بازبین و مجوز استقرار را اثبات نمی‌کند. وضعیت‌ها همچنان false/not_verified باقی می‌مانند.


## راستی‌آزمایی تکمیلی 2026-12-21 (نوبت 11)
- PR17 در آخرین متن ثبت‌شده، سرشاخه را `88ad95552113e62cb9e95beff99404f7c7fc2d09` معرفی می‌کند. Commit مستقیماً دریافت شد؛ تغییر آن آزمون قراردادی تازه‌ای برای الزام هر چهار چک‌لیست بازبینی، تصمیم approved، اتصال بازبینی به همان گزارش و افشای عدم احراز هویت محلی است.
- Push CI دقیق این SHA: Stage-0 Run `49011576628` و Public Preview Run `49011576606` هر دو completed/success. سه PR CI دقیق: `49011582505`، `49011582709` و `49011582433` همگی completed/success.
- Jobهای Public Preview: syntax، secret-history audit، contract tests، Chromium/mobile، build، manifest، local subpath server، ZIP verification، upload و round-trip download/verification همگی success.
- با وجود موفقیت round-trip در زمان اجرا، فهرست فعلی Artifactهای Run `49011576606` خالی است. در این نوبت Artifact قابل دانلود برای SHA فعلی اثبات نشد؛ هیچ بسته قدیمی یا متعلق به SHA دیگر نباید نصب شود. برای تحویل تازه، همان SHA باید مجدداً build شود و Artifact تازه با round-trip تأیید گردد.
- Combined status endpoint برای SHA بالا statuses خالی برگرداند؛ نتیجه CI از فهرست Workflow Runs و Jobهای دقیق استخراج شده، نه از combined status.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` بازخوانی شد؛ Run `42206234440` و Job `verify-existing-frontend` با conclusion=success.
- PR17 هنوز Draft است؛ Reviews و Review Threads هر دو خالی‌اند.
- Restore مستقل بکاپ، اعتبارسنجی فایل مقصد، احراز هویت بازبین و مجوز استقرار اثبات نشده‌اند. این یادداشت مجوز استقرار نیست.


## راستی‌آزمایی زنده تکمیلی 2026-12-21 (نوبت 11، اصلاح مرجع HEAD)
- PR17 از GitHub بازخوانی شد: open و Draft؛ base برابر `dadyar/preview-package-layout-review-base-20261117` و head برابر شاخه `dadyar/ai-chat-private-20261101` با SHA دقیق `ba4b8f25d3fe8539778c7f6c230e1cdd6ba24f45`. این مقدار از فیلد head_sha خود PR اخذ شد؛ یادداشت‌های قدیمی‌تر داخل بدنه PR، HEAD جاری نیستند.
- Push CI دقیق همین SHA: Stage-0 Run `50772391560` و Public Preview Run `50772391766` هر دو completed/success.
- Stage-0 jobs: `verify-existing-frontend` و `audit-release-posture-after-ci` هر دو success؛ مرحله upload artifact عمداً skipped است.
- Public Preview jobs: `build-public-preview` و `roundtrip-verify` هر دو success. گام‌های contract tests، Chromium/mobile، local exact-subpath HTTP، ZIP verification، upload و download-by-exact-artifact-ID/manifest verification همگی success.
- تنها Artifact تحویلی: Run `50772391766`, ID `17425002957`, نام `dadyar-public-preview-review-ba4b8f25d3fe8539778c7f6c230e1cdd6ba24f45`, اندازه 19,908 bytes، digest `sha256:7cd50071141c126f3b9aa01e65832f7887212c0ea2f1031789b595f40aa012d2`, ایجاد `2026-12-21T09:42:56Z` و انقضا `2026-12-28T09:42:56Z`. Artifactهای Stage-0 خالی‌اند، مطابق طراحی.
- PR17 هنوز Draft است؛ GitHub review submissions خالی و inline review threads خالی‌اند.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` مجدداً خوانده شد؛ Run `42206234440` و Job `verify-existing-frontend` هر دو success.
- این شواهد CI/Artifact فقط صحت بسته عمومی بازبینی را ثابت می‌کنند. Restore مستقل بکاپ، دیتابیس بازیابی‌شده، SHA مقصد هاست، HTTPS واقعی `/dadyar-preview/`، احراز هویت بازبین و مجوز انتشار هنوز اثبات نشده‌اند. هیچ استقراری انجام نشده است.


## راستی‌آزمایی تکمیلی 2026-12-21 (Commit 8b63caa)
- اجرای Push روی شاخه آزمایشی با SHA دقیق `8b63caa9ef7751eed1600d0a141dd939146cc11f`: Stage-0 Run `50782169376` و Public Preview Run `50782169377` هر دو completed/success.
- Stage-0: jobهای `verify-existing-frontend` و `audit-release-posture-after-ci` موفق؛ ساخت/بارگذاری Artifact در این اجرا عمداً skipped است.
- Public Preview: jobهای `build-public-preview` و `roundtrip-verify` موفق. آزمون syntax، ممیزی تاریخچه اسرار، آزمون‌های قراردادی، Chromium/mobile، سرو مسیر دقیق زیرشاخه به‌صورت محلی، ساخت ZIP، upload payload عمومی و download-by-exact-ID و تطبیق Manifest همگی موفق.
- Artifact دقیق همین SHA: Run `50782169377`، ID `17429058218`، نام `dadyar-public-preview-review-8b63caa9ef7751eed1600d0a141dd939146cc11f`، اندازه 19,912 bytes، digest `sha256:ffff8b24fafafa64c279bd91db6b704f42a1ef93fd1f572d1efb75539190f8a3`، ایجاد `2026-12-21T10:39:35Z` و انقضا `2026-12-28T10:39:34Z`. Artifact در فهرست Run موجود و expired=false است.
- PR17 هنوز open و Draft است؛ بازخوانی مستقیم Review submissions و inline review threads هر دو خالی بود.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` و Run `42206234440` دوباره بررسی شدند؛ Job `verify-existing-frontend` با conclusion=success.
- Artifact فقط payload عمومی بازبینی است. Restore مستقل بکاپ، صحت دیتابیس بازیابی‌شده، SHA مقصد، HTTPS واقعی `/dadyar-preview/`، احراز هویت بازبین و مجوز انتشار همچنان اثبات نشده‌اند؛ هیچ استقراری انجام نشده است.


## راستی‌آزمایی مرجع HEAD از PR17، 2026-12-21
- PR17 در GitHub باز و Draft است؛ سرشاخه ثبت‌شده در آخرین متن PR برابر `0246d547b7ac79df308e619604e91ac0706adea0` است. Commit مستقیماً دریافت شد؛ پیام آن آزمون pin کردن SHA منبع PR جدا از SHA مصنوعی merge است.
- Push CI روی SHA بالا: Stage-0 Run `44201946638`، completed/success.
- PR CI روی همان SHA: Runهای `44201957010`، `44201954212` و `44201954123`، هر سه completed/success. شرح PR برای هر اجرا 990 آزمون قراردادی و 15 آزمون مرورگر/موبایل، مجموع 1005 موفق و صفر شکست/Skip گزارش می‌کند.
- Artifact معرفی‌شده برای اجرای PR17: Run `44201957010`، Artifact ID `14381297404`، اندازه 18,312 bytes، SHA-256 `0ce3b345600ba990048c816d61a91c05b2af8c5f184545c07c9b22852b358440`. موجودبودن فعلی و قابلیت دانلود آن در این نوبت مستقلاً تأیید نشده؛ پیش از هر تحویل، فهرست Artifact همان Run و digest باید دوباره بررسی شود.
- کد `dadyar-preview/index.html` در همین شاخه مستقیماً بازخوانی شد. CSP دارای `connect-src 'none'` و متن صریحِ آفلاین/عدم احراز هویت بازبین/نبود منبع رسمی احراز‌شده است. سؤال آزاد محدود به 300 نویسه است و یادداشت UI می‌گوید دسته‌بندی چندموضوعی صرفاً محلی است؛ پوشش عملی همه 27 حوزه از این فایل به‌تنهایی اثبات نمی‌شود.
- سند handoff در همین SHA تصریح می‌کند Restore واقعی، مقصد، احراز هویت بازبین و مجوز انتشار اثبات نشده‌اند. مسیر سایت روی HTTPS واقعی آزمایش نشده است.
- PR17 review submissions و inline review threads در این نوبت هر دو خالی بازگشتند. Keep Draft.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` مستقیماً fetch شد و diff آن gate تأیید پیش از دانلود را نشان می‌دهد. Run تاریخی `42206234440` در این نوبت از endpoint اجرای workflow مستقلاً بازخوانی نشد؛ نتیجه SUCCESS صرفاً سابقه گزارش‌شده باقی می‌ماند، نه شاهد تازه این نوبت.
- هیچ Restore یا استقرار میزبانی انجام نشد؛ `main`، DNS و دیتابیس تولید تغییر نکردند. API عمومی خاموش می‌ماند.

## بسته بازبینی قابل دریافت و بررسی‌شده، 2026-12-21 (Commit 743690d)
- Push SHA: `743690dddfe9ca088803f80df7b3cd0dd6fe210f` روی شاخه آزمایشی.
- Stage-0 Run `50802879368`: SUCCESS؛ jobهای `verify-existing-frontend` و `audit-release-posture-after-ci` موفق. مرحله artifact در Stage-0 عمداً Skip شده است.
- Public Preview Run `50802879660`: SUCCESS؛ jobهای `build-public-preview` و `roundtrip-verify` و تمام مراحل syntax، history-secret audit، contract tests، release-blocker audit، Chromium/mobile، local subpath HTTP، ZIP integrity، upload و exact-ID round-trip موفق.
- Artifact ID `17437822700`، اندازه `19912` بایت، منقضی‌نشده در زمان بررسی؛ نام `dadyar-public-preview-review-743690dddfe9ca088803f80df7b3cd0dd6fe210f`.
- SHA-256 آرشیو ZIP پس از دانلود واقعی: `4fc7cbfda3b6fa11722b24c343967400d836a5671d55da670f885d64222ab0ea`.
- ZIP فقط شامل `index.html` و `INTEGRITY.json` است. SHA-256 فایل HTML: `55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45`؛ SHA-256 مانیفست: `64cd38ace656ee6c5417e51d38c1e90e865ab9c6e8dc4c7f7f5d54755b2becc3`.
- مانیفست داخل ZIP، source/workflow commit را دقیقاً `743690dddfe9ca088803f80df7b3cd0dd6fe210f`، شاخه و زیرمسیر `/dadyar-preview/` را ثبت می‌کند؛ ۲۷ سرنخ موضوعی را اعلام می‌کند و صریحاً `api_enabled=false`، `public_ai_enabled=false`، `reviewer_authentication=not-configured`، `backup_restore_verified=false`، `destination_verified=false` و `deployment_authorized=false` دارد.
- دانلود ZIP و بررسی فهرست/محتوای آن در این نوبت انجام شد؛ این بررسی محلی با Restore بکاپ یا اعتبارسنجی هاست مقصد یکی نیست.
- لینک Artifact: https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50802879660/artifacts/17437822700
- اقدام اپراتور همچنان لازم است: Restore بکاپ در Sandbox ایزوله، بررسی schema، نصب فقط payload عمومی، تطبیق hash فایل‌های مقصد، آزمون HTTPS و Network Log و موبایل، سپس تأیید اپراتور دوم. تا دریافت این شواهد، استقرار مجاز نیست.


## راستی‌آزمایی CI و بسته پیش‌نمایش · 2026-12-21 13:42 UTC

- این شواهد به Commit دقیق `10a00d0806752fd1506d73f119b3a9d2a3594d1d` تعلق دارد؛ از آن به‌عنوان اثبات HEAD زنده شاخه فراتر نمی‌رویم.
- Push Stage-0: Run [50813449916](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50813449916)، نتیجه SUCCESS؛ jobهای `verify-existing-frontend` و `audit-release-posture-after-ci` موفق. آزمون syntax، ممیزی تاریخچه اسرار، همه contract tests، audit موانع انتشار، audit شکاف‌های اسناد چک و assert مسدودبودن انتشار اجرا شدند.
- Push Public Preview: Run [50813449927](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50813449927)، نتیجه SUCCESS؛ jobهای `build-public-preview` و `roundtrip-verify` موفق. مراحل Chromium/mobile، سرو HTTP زیرمسیر، ZIP integrity، upload فقط HTML و manifest و دانلود مجدد با Artifact ID دقیق موفق.
- Artifact: ID `17441944325`، اندازه 19,913 بایت، SHA-256 آرشیو `c828b008a7adbe4c651fec27fa47f43f99b2743c1cb5353b6841f23828e17fb0`؛ انقضا `2026-12-28T13:41:57Z`. Metadata آن `head_branch=dadyar/ai-chat-private-20261101` و `head_sha=10a00d0806752fd1506d73f119b3a9d2a3594d1d` را ثبت می‌کند.
- PR-triggered Stage-0 روی همین SHA نیز سه اجرا دارد: [50813464859](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50813464859)، [50813459825](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50813459825)، [50813459903](https://github.com/drmehdisehat-cloud/radyar-mvp/actions/runs/50813459903)؛ هر سه SUCCESS.
- Artifact یک بسته بازبینی عمومی است، نه استقرار. این اجرا Restore بکاپ، دیتابیس Sandbox، SHA مقصد هاست، HTTPS میزبانی‌شده، احراز هویت واقعی بازبین یا مجوز انتشار را ثابت نمی‌کند.
- PR17 در زمان بررسی Reviews و Review Threads خالی داشت؛ Draft باقی بماند.
- Commit تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` مستقیماً fetch شد؛ diff تست، قفل export تا اظهار تأیید را پوشش می‌دهد. اجرای تاریخی `42206234440` در این نوبت از endpoint اجرا مستقلاً بازیابی نشد؛ SUCCESS آن صرفاً سابقه قبلی است.
- هیچ Restore یا deployment انجام نشد؛ main، DNS و دیتابیس تولید دست‌نخورده‌اند؛ API عمومی خاموش است.


## راستی‌آزمایی مجدد اتاق اجرا — 2026-12-21 19:04 +0330

- شاخه آزمایشی با جست‌وجوی refs وجود دارد؛ جست‌وجوی اخیر commits مخزن در نمای عمومی، commitهای اکتبر را برگرداند و به‌تنهایی HEAD شاخه را تعیین نمی‌کند. برای جلوگیری از نسبت‌دادن نادرست SHA، اجرای CI و محتوای PR17 مبنای این ثبت قرار گرفت.
- PR17 در GitHub باز و Draft است؛ سرشاخه اعلام‌شده در بدنه PR: `10a00d0806752fd1506d73f119b3a9d2a3594d1d`. سه اجرای PR CI روی همین SHA: `50813464859`, `50813459825`, `50813459903`؛ هر سه SUCCESS. Push Stage-0 `50813449916` و Public Preview `50813449927` نیز SUCCESS.
- فهرست Review submissions و inline review threads برای PR17 در این نوبت هر دو خالی بازگشتند؛ بازبینی مستقل هنوز انجام نشده است.
- فایل فعال رابط در مسیر `dadyar-preview/index.html` بازخوانی شد (Git blob `8e588ee2e37fb7bd6a25a5b113b5323b89a2917a`). مسیر `public/index.html` در همین شاخه با پاسخ 404 مواجه شد؛ بنابراین نباید آن را به‌عنوان مسیر منبع موجود فرض کرد.
- HTML بازخوانی‌شده نشان می‌دهد سؤال آزاد حداکثر ۳۰۰ نویسه، سرنخ چندموضوعی صرفاً محلی، ۲۷ سرنخ اعلام‌شده، CSP با `connect-src 'none'`، سناریوی چک ساختگی و کنترل دانلود پس از ثبت اظهار محلی وجود دارد. همان صفحه صریحاً می‌گوید هویت بازبین احراز نمی‌شود و منبع رسمی حقوقی احراز‌شده در دسترس نیست. این‌ها شواهد کد هستند، نه آزمون میزبانی واقعی.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` مستقیماً fetch شد؛ diff، تأیید قبل از export را به آزمون چک اضافه می‌کند. درخواست اجرای تاریخی `42206234440` از endpoint اجرای push در این نوبت فهرست خالی برگرداند؛ نتیجه تاریخی SUCCESS را تازه‌سازی‌شده تلقی نمی‌کنیم.
- این نوبت هیچ استقرار یا Restore بکاپ انجام نشد. دسترسی cPanel/Sandbox و شواهد اپراتور ایران‌هاست در دسترس نیست. Restore مستقل، بررسی schema، hash مقصد، HTTPS/Network Log، احراز هویت بازبین و تأیید اپراتور دوم همچنان مانع انتشارند. API خاموش؛ main، DNS و دیتابیس اصلی دست‌نخورده.


## راستی‌آزمایی بسته عمومی و دروازه استقرار، 2026-12-25
- شاخه آزمایشی در جست‌وجوی refs پیدا شد. متادیتای Artifact اجرای Push شماره 51636023536، سرشاخه را دقیقاً `dadyar/ai-chat-private-20261101` و SHA را `51ef80dda13537591e6ce5a18e63b5fad4b40cde` ثبت می‌کند. Commit مستقیماً fetch شد؛ تغییر آن فقط انعطاف فاصله‌گذاری Regex آزمون اتصال دریافت گزارش به همان پیش‌نویس است.
- Push CI همان SHA: Stage-0 Run `51636023539` و Public Preview Run `51636023536` هر دو completed/success. Jobهای Stage-0 شامل بررسی syntax، ممیزی تاریخچه اسرار، همه آزمون‌های قراردادی، audit موانع و audit پس از CI موفق‌اند. در Stage-0 ساخت Artifact عمداً skipped است.
- Public Preview jobs: `build-public-preview` و `roundtrip-verify` هر دو success. مراحل contract tests، Chromium/mobile، ساخت بسته، سرو زیرمسیر محلی، ZIP verification، upload و دانلود مجدد با Artifact ID دقیق و بررسی Manifest موفق‌اند.
- Artifact دقیق: ID `17787857790`، اندازه 19,911 bytes، digest GitHub `sha256:74ff7bcce10e58a9ade22506db44f4cf63e1566cd7e383843896ae885bb2d9c2`، ایجاد `2026-12-24T17:38:51Z` و انقضا `2026-12-31T17:38:51Z`. در این نوبت ZIP واقعاً دانلود و باز شد؛ فقط `index.html` و `INTEGRITY.json` دارد. SHA-256 محلی ZIP با digest برابر است. SHA-256 فایل HTML برابر `55e7c931454e69131f5f468dfa4a62284ea8db6674f6951b29302e7669d91b45` و با Manifest مطابق است.
- Manifest: منبع/اجرای ساخت هر دو SHA بالا، شاخه صحیح و مقصد `/dadyar-preview/` را ثبت می‌کند؛ ۲۷ سرنخ موضوعی اعلام شده و `api_enabled=false`, `public_ai_enabled=false`, `reviewer_authentication=not-configured`, `backup_restore_verified=false`, `destination_verified=false`, `deployment_authorized=false` هستند.
- فایل HTML شاخه بازخوانی شد: پرسش آزاد تا ۳۰۰ نویسه، چک ساختگی، تأیید محلی پیش از دریافت، ابطال/مصرف تأیید پس از دریافت و CSP با `connect-src 'none'` وجود دارند. صفحه صریحاً هویت بازبین و منابع رسمی حقوقی را تأییدنشده اعلام می‌کند. آزمون موبایل در CI موفق است؛ آزمون موبایل روی هاست انجام نشده است.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` مستقیماً fetch شد؛ diff، کنترل selector و اظهار تأیید پیش از export را نشان می‌دهد. اجرای تاریخی `42206234440` و Job `verify-existing-frontend` در این نوبت مستقلاً بازخوانی شدند و completed/success هستند.
- Reviews و Review Threads برای PR17 در این نوبت هر دو خالی برگشتند. جست‌وجوی PRهای باز در endpoint جست‌وجوی issues نتیجه خالی داد؛ وضعیت فعلی PR از این جست‌وجو قابل اثبات نیست و نباید Draft/open را صرفاً از گزارش‌های قدیمی قطعی دانست.
- جست‌وجوی عمومی وب برای SHA فعلی نتیجه‌ای نداد و بازکردن مستقیم GitHub و مسیر سایت از ابزار وب خطای دسترسی داد. این خطا اثبات پاسخ HTTP یا وضعیت انتشار نیست. هیچ استقرار میزبانی یا Restore انجام نشد؛ دسترسی تعاملی cPanel و Sandbox مستقل در دسترس نیست. اقدام مالک: ایجاد Document Root و دیتابیس مستقل، Restore بکاپ در Sandbox، بررسی سلامت Schema، نصب فقط payload عمومی، تطبیق SHA مقصد، آزمون HTTPS/Network Log و موبایل، سپس تأیید اپراتور دوم.
- هیچ تغییر در `main`، DNS، فایل‌های اصلی یا دیتابیس تولید انجام نشد؛ API و گفت‌وگوی هوشمند عمومی خاموش می‌مانند. این یادداشت صرفاً ثبت شواهد است و مجوز انتشار نیست.


## بسته بازبینی جاری، 2026-12-27
- شاخه آزمایشی از Git ref مستقیم resolve شد: `dadyar/ai-chat-private-20261101` روی SHA دقیق `71f2eb5de797ef6885e16e25656600d9dd4ccc0c`.
- Push Stage-0 Run `52012850413`: هر دو Job یعنی `verify-existing-frontend` و `audit-release-posture-after-ci` موفق‌اند. آزمون‌های قراردادی، Chromium/headless browser و auditهای انتشار موفق شدند؛ مرحله ساخت Artifact در این Workflow عمداً Skip است.
- Push Public Preview Run `52012850408`: هر دو Job یعنی `build-public-preview` و `roundtrip-verify` موفق‌اند. ساخت payload، Manifest، سرو محلی مسیر دقیق زیرشاخه، ZIP verification، upload و دانلود مجدد با Artifact ID دقیق و تطبیق Manifest موفق شدند.
- Artifact جاری: ID `17936629325`، نام `dadyar-public-preview-review-71f2eb5de797ef6885e16e25656600d9dd4ccc0c`، اندازه 19,950 bytes، SHA-256 آرشیو `a4c5924a69601b6c6c6c0b455384e888920d72f841f1bcf040454c43b7c83333`، ایجاد `2026-12-26T21:43:31Z`، انقضا `2027-01-02T21:43:30Z`.
- Artifact فقط برای بازبینی است. پیش از استفاده، اپراتور باید ZIP را از Run دقیق بالا دریافت کند، digest آرشیو را کنترل کند، فقط فایل‌های عمومی مجاز را استخراج کند و فایل‌های مقصد را با Manifest همان بسته تطبیق دهد. پوشه `handoff/` و اسناد عملیاتی نباید در Document Root عمومی قرار گیرند.
- PR-triggered Stage-0 Run `52012857783` نیز روی همان SHA completed/success است؛ مرحله artifact در رویداد PR عمداً skipped است و این Run منبع بسته تحویلی نیست.
- این CI و Artifact هیچ Restore واقعی، سلامت دیتابیس بازیابی‌شده، مقصد هاست، HTTPS میزبانی‌شده، احراز هویت بازبین یا مجوز انتشار را اثبات نمی‌کنند. وضعیت‌های `restore_proven=false`, `destination_validated=false`, `reviewer_authentication=not_verified`, `deployment_authorized=false`, `public_api_enabled=false` پابرجا هستند.
- مسیر واقعی `https://mehdisehat.ir/dadyar-preview/` در بررسی وب این نوبت قابل دسترسی نبود؛ بنابراین URL انتشار تأییدشده نیست.
- اقدام بعدی اپراتور مجاز ایران‌هاست: ایجاد Sandbox و دیتابیس مستقل، Restore واقعی بکاپ، ثبت نتیجه Integrity/Schema بدون افشای داده رکوردی، نصب فقط payload عمومی در Document Root اختصاصی، تطبیق SHA-256 مقصد، آزمون HTTPS/هدرها/Network Log و موبایل، سپس بازبینی اپراتور دوم و ارجاع مجوز صریح مالک. رمز، OTP، cookie، DSN و API key نباید در Git یا گفتگو ثبت شوند.
- هیچ تغییر در `main`، DNS، فایل‌های تولید یا دیتابیس اصلی انجام نشده؛ API و گفت‌وگوی هوشمند عمومی خاموش‌اند.


## بسته بازبینی جاری، 2026-12-27 (SHA 4070d5f)
- Git ref زنده شاخه آزمایشی مستقیماً resolve شد: `4070d5f329b151a54cf4dc66d62d5d6f777ded48`؛ والد آن `71f2eb5de797ef6885e16e25656600d9dd4ccc0c` است.
- Stage-0 Push Run `52032487656`: هر دو Job یعنی `verify-existing-frontend` و `audit-release-posture-after-ci` completed/success. گام‌های syntax، ممیزی تاریخچه اسرار، تمام آزمون‌های قراردادی، audit موانع انتشار، audit شکاف شواهد چک، assert مسدودبودن نسخه تأییدنشده و real headless browser smoke موفق‌اند. ساخت/بارگذاری Artifact در این Workflow عمداً skipped است.
- Public Preview Push Run `52032487664`: هر دو Job یعنی `build-public-preview` و `roundtrip-verify` completed/success. گام‌های syntax، secret-history audit، contract tests، release-blocker audit، Chromium/mobile browser gates، سرو مسیر دقیق زیرشاخه در HTTP محلی، ZIP verification، upload فقط payload عمومی و دانلود مجدد با Artifact ID دقیق و بررسی Manifest موفق‌اند.
- Artifact دقیق همین SHA: ID `17945175644`، نام `dadyar-public-preview-review-4070d5f329b151a54cf4dc66d62d5d6f777ded48`، اندازه 19,950 bytes، digest آرشیو طبق GitHub `sha256:eb04740b62ab6d0a44bed9e4c34d5b6e4bc0e815e277a53e7bc75d74096d762b`، ایجاد `2026-12-27T00:38:22Z` و انقضا `2027-01-03T00:38:21Z`. فهرست Artifact همان Run آن را با `expired=false` و head SHA دقیق بالا نشان می‌دهد.
- Artifact فقط برای بازبینی است؛ digest بالا digest آرشیو ZIP است، نه SHA فایل مقصد هاست. اپراتور باید ZIP را از Run دقیق بالا دریافت کند، digest را کنترل کند، فقط payload عمومی و Manifest را استخراج کند و فایل مقصد را جداگانه با Manifest تطبیق دهد. `handoff/` نباید در Document Root قرار گیرد.
- PR17 و PR16 هر دو open/Draft و روی همین head SHA هستند؛ هرکدام بیش از 1,100 commit و بیش از 400 فایل تغییر‌یافته در metadata دارند. Reviews و review threads برای هر دو خالی‌اند؛ این حجم، بازبینی مستقل را دشوار می‌کند. PR62 یک شاخه جداگانه برای intake شواهد میزبان دارد و validator آن صریحاً Restore را اجرا نمی‌کند و همیشه `restore_proven=false`، `destination_validated=false` و `deployment_authorized=false` برمی‌گرداند.
- GitHub repository metadata: مخزن public است و branch protection برای شاخه آزمایشی غیرفعال گزارش شده است. این موضوع مانع مستقل امنیت زنجیره تغییر است؛ پیش از ادامه توسعه، مالک/ادمین باید برای همین شاخه الزام PR، required checks، منع force-push و منع حذف شاخه را در تنظیمات GitHub اعمال و نتیجه را بازخوانی کند. هیچ تنظیمی در این نوبت تغییر داده نشد.
- قالب Restore در شاخه همچنان همه فیلدهای محیط، بازیابی دیتابیس، مقصد، هویت بازبین و مجوز انتشار را null/false دارد. بکاپ ۱۴۰٫۳۸ مگابایتی فقط گزارش‌شده است؛ Restore واقعی، سلامت Schema، hash مقصد، HTTPS میزبانی‌شده، احراز هویت بازبین و مجوز انتشار اثبات نشده‌اند.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` دوباره fetch شد؛ diff آن آزمون انتخاب مدرک و اظهار تأیید پیش از export را تغییر می‌دهد. Run تاریخی `42206234440` مستقیماً fetch شد: event=push، head SHA همان Commit و Job `verify-existing-frontend` با conclusion=success.
- مسیر واقعی `https://mehdisehat.ir/dadyar-preview/` در بررسی وب 2026-12-27 قابل دسترسی نبود (ابزار پاسخ Internal Error داد)؛ این خطا اثبات وضعیت HTTP سرور نیست و هیچ لینک انتشار تأییدشده‌ای ارائه نمی‌شود.
- اقدام مالک/اپراتور: از تیکت احرازشده همان حساب ایران‌هاست، نوع پنل و امکان Sandbox را کتبی بگیرید؛ محیط ایزوله با Document Root و دیتابیس مستقل بسازید؛ بکاپ را آنجا Restore و Integrity/Schema را بدون داده رکوردی ثبت کنید؛ فقط payload عمومی را نصب و hash مقصد را با Manifest تطبیق دهید؛ HTTPS/headers/Network Log و موبایل را آزمایش کنید؛ سپس بازبین دوم و مجوز صریح مالک ثبت شوند. نشست cPanel/Sandbox در این اجرا در دسترس نبود.
- هیچ تغییر در `main`، DNS، فایل‌های تولید یا دیتابیس اصلی انجام نشد؛ API و گفت‌وگوی هوشمند عمومی خاموش می‌مانند.



## تصحیح مرجع شاخه و Artifact، 2026-12-28 06:10 +0330
- metadata زنده PR17 و PR16 هر دو head شاخه `dadyar/ai-chat-private-20261101` و head_sha برابر `a27ed887632472287edd73d9c0cd8a7329987e80` را برگرداندند. فهرست Artifact اجرای Public Preview شماره `52051710895` نیز همین head_branch و head_sha را ثبت می‌کند.
- متن snapshot قبلی `4070d5f` در commit مستنداتی `a27ed887` نباید با head فعلی اشتباه شود.
- Stage-0 Run `52051710851` و Public Preview Run `52051710895` روی SHA بالا completed/success هستند. Jobهای اصلی و roundtrip موفق‌اند؛ آزمون Chromium/mobile، سرو HTTP محلی زیرمسیر، ZIP verification و دانلود مجدد Artifact با ID دقیق موفق‌اند.
- Artifact: ID `17952841170`، اندازه 19,951 bytes، digest آرشیو `sha256:f8614d1a50b5a602583d23e3ac4f949747b84cb5c38495405cf17cc324294642`، ایجاد 2026-12-27T03:39:33Z، انقضا 2027-01-03T03:39:31Z، expired=false. Digest متعلق به ZIP است، نه فایل مقصد هاست.
- Combined status برای a27ed887 خالی بود؛ نتیجه CI از Workflow Runs و Jobهای exact-head اخذ شد.
- PR16 و PR17 open/Draft و فاقد Review submission هستند. PR8 نیز open/Draft است؛ منبع شاخص ۱۴۰۵ آن مستقلاً احراز نشده است.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` و Run `42206234440` بازخوانی شدند؛ Job `verify-existing-frontend` completed/success است.
- قالب Restore همچنان شواهد Restore، مقصد، احراز هویت بازبین و مجوز انتشار را null/false دارد. مسیر واقعی سایت در بررسی وب 2026-12-28 قابل دسترسی نبود؛ Internal Error ابزار، وضعیت HTTP سرور را اثبات نمی‌کند.
- هیچ Restore یا استقرار میزبانی انجام نشد؛ main، DNS، فایل‌های تولید و دیتابیس اصلی تغییر نکردند؛ API عمومی خاموش است.
